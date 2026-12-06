import { useStore } from "zustand";
import {
  createJSONStorage,
  persist,
  type PersistStorage,
} from "zustand/middleware";
import { createStore, type StateCreator } from "zustand/vanilla";
import { MOODS_BY_ID, type MoodId } from "../data/moods";
import { defaultPoolPreferences, sanitizePoolPreferences } from "../domain/quest/pool";
import { snapshotQuest } from "../domain/quest/snapshot";
import { QUEST_CORES_BY_ID } from "../data/quests";
import { libraryGamesFromState } from "../domain/library/rules";
import type { CuratedGamePreferences } from "../domain/library/model";
import { libraryStore } from "./useLibraryStore";
import {
  createQuestProgress,
  progressAfterCompletion,
  questCoinVariant,
  questExclusions,
  questWasCompleted,
} from "../domain/quest/progress";
import {
  STORED_COMPLETION_LIMIT,
  STORE_KEY,
  STORE_VERSION,
  type CompletedSession,
  type PersistedQuestState,
  type QuestState,
  type QuestOffer,
  type PlaySession,
  type QuestStore,
} from "../domain/quest/model";
import { migrateQuestState } from "../domain/quest/persistence";
import {
  activeSessionDurationMs,
  canCompleteQuest,
  createDefaultQuestState,
  galleryOfferForQuest,
  generateQuestOffers,
  isGameSelectionAvailable,
  refreshMoodQuestOffers,
  questGamesForSelection,
  rotateSessionOffer,
  safeAdd,
  questTimeLimitMs,
  questOfferPools,
  isSessionEligible,
  statsAfterCompletion,
} from "../domain/quest/rules";
import {
  advancePlaySession, createPlaySession, gameSelectionFor, playSessionForOffer,
  gamesMatchingSessionFilter, sameGame, sameSessionOffer, sessionDeck, sessionOfferForQuest,
  sessionOfferPools, shuffleSessionDeck, updateSessionGame,
} from "../domain/quest/playSession";

export * from "../domain/quest/model";
export {
  activeSessionDurationMs,
  canCompleteQuest,
  generateQuestOffers,
} from "../domain/quest/rules";

type StoreOptions = {
  random?: () => number;
  now?: () => number;
  createSessionId?: () => string;
  getLibraryGames?: () => ReturnType<typeof libraryGamesFromState>;
  getLibraryRevision?: () => number;
  getCuratedGamePreferences?: () => Record<string, CuratedGamePreferences>;
};

function createDefaultState(): QuestState {
  return createDefaultQuestState();
}

function moodExclusions(state: QuestState, moodId: MoodId) {
  return new Set([...questExclusions(state), ...(state.skippedOffersByMoodId[moodId] ?? [])]);
}

// Local editorial preview: stage only already-eligible offers.
const QUEST_PILOT_HANDS = {
  curious: [
    ["library", "stardew-valley-secret-note-ground-clue"],
    ["directed", "curious-shark-in-frame"],
    ["inspiration", "least-used-character"],
  ],
  relax: [
    ["library", "stardew-valley-mill-to-kitchen"],
    ["inspiration", "scenic-drive"],
    ["directed", "platform-next-checkpoint"],
  ],
} as const;

function questPilotOffers(
  moodId: MoodId,
  games: ReturnType<typeof libraryGamesFromState>,
  preferences: QuestState["poolPreferences"],
): QuestOffer[] | undefined {
  if (!import.meta.env.DEV || typeof window === "undefined"
    || new URLSearchParams(window.location.search).get("questPilot") !== "1"
    || (moodId !== "curious" && moodId !== "relax")) return;
  const pools = questOfferPools(moodId, games, preferences);
  return QUEST_PILOT_HANDS[moodId].flatMap(([role, questId]) => {
    const pool = role === "library" ? pools.curated : [...pools.inspiration, ...pools.directed];
    const offer = pool.find((entry) => entry.questId === questId);
    return offer ? [{ ...offer, role }] : [];
  });
}

function moodOfferState(state: QuestState, moodId: MoodId, options: Required<StoreOptions>, allowPilot = false) {
  const games = options.getLibraryGames();
  const savedOffers = (allowPilot ? questPilotOffers(moodId, games, state.poolPreferences) : undefined)
    ?? state.offerSetsByMoodId[moodId]
    ?? (state.selectedMoodId === moodId ? state.offeredQuests : []);
  const offeredQuests = refreshMoodQuestOffers(
    moodId,
    savedOffers,
    games,
    options.random,
    state.poolPreferences,
    moodExclusions(state, moodId),
  );
  return {
    offeredQuests,
    offerSetsByMoodId: { ...state.offerSetsByMoodId, [moodId]: offeredQuests },
  };
}

function createQuestState(
  options: Required<StoreOptions>,
): StateCreator<QuestStore> {
  function sessionOffers(state: QuestState, playSession: PlaySession, keep?: readonly QuestOffer[]) {
    return sessionDeck(state, playSession, options.getLibraryGames(), options.random, { keep });
  }

  function refreshSelectionOffers(state: QuestState) {
    if (state.playSession) return { offeredQuests: sessionOffers(state, state.playSession, state.offeredQuests) };
    return state.selectedMoodId ? moodOfferState(state, state.selectedMoodId, options) : { offeredQuests: [] };
  }

  return (set, get) => ({
    ...createDefaultState(),
    setQuestBlacklisted: (questId, blacklisted) => {
      const state = get();
      if (!Object.hasOwn(QUEST_CORES_BY_ID, questId)) return false;
      if (state.blacklistedQuestIds.includes(questId) === blacklisted) return true;
      const blacklistedQuestIds = blacklisted
        ? [...state.blacklistedQuestIds, questId]
        : state.blacklistedQuestIds.filter((id) => id !== questId);
      const next = { ...state, blacklistedQuestIds };
      set({
        blacklistedQuestIds,
        ...refreshSelectionOffers(next),
      });
      return true;
    },
    excludeCurrentQuest: () => {
      const state = get();
      const session = state.currentSession;
      if (!session) return false;
      state.setQuestBlacklisted(session.questId, true);
      if (session.startedAt === null) return get().returnCurrentSessionToSelection();
      set({ currentSession: null, stats: {
        ...get().stats,
        cancelledQuestCount: safeAdd(get().stats.cancelledQuestCount, 1),
      } });
      return true;
    },
    chooseGame: (gameId, installmentId) => {
      const state = get();
      if (state.playSession) return state.setSessionGame(gameId, installmentId);
      const gameSelection = { gameId, installmentId: installmentId ?? null };
      if (state.currentSession || !isGameSelectionAvailable(
        gameSelection, options.getLibraryGames(), options.getCuratedGamePreferences(),
      )) return false;
      const playSession = createPlaySession("game", gameSelection);
      set({
        gameSelection,
        playSession,
        selectedMoodId: null,
        offeredQuests: sessionOffers(state, playSession),
        offerLibraryRevision: options.getLibraryRevision(),
      });
      return true;
    },
    editGame: () => get().endPlaySession(),
    startRandomSession: () => {
      const state = get();
      if (state.currentSession || state.playSession) return false;
      const playSession = createPlaySession("random", null);
      const offeredQuests = sessionOffers(state, playSession);
      set({
        gameSelection: null, selectedMoodId: null, playSession, offeredQuests,
        offerLibraryRevision: options.getLibraryRevision(),
      });
      return true;
    },
    setSessionGame: (gameId, installmentId) => {
      const state = get();
      const game = { gameId, installmentId: installmentId ?? null };
      if (!state.playSession || sameGame(state.playSession.game, game)) return false;
      return state.savePoolPreferences(state.poolPreferences, { game, moodIds: state.playSession.moodIds });
    },
    endPlaySession: () => {
      if (get().currentSession) return false;
      set({ playSession: null, gameSelection: null, selectedMoodId: null, offeredQuests: [] });
      return true;
    },
    savePoolPreferences: (preferences, sessionOptions) => {
      const state = get();
      const poolPreferences = sanitizePoolPreferences(preferences);
      const session = state.currentSession;
      let playSession = state.playSession;
      let offeredQuests = state.offeredQuests;
      if (sessionOptions) {
        if (session) return false;
        if (!playSession) {
          if (!state.selectedMoodId) return false;
          playSession = {
            ...createPlaySession("mood", null, [state.selectedMoodId]),
            skippedQuestIds: state.skippedOffersByMoodId[state.selectedMoodId] ?? [],
          };
        }
        const { game, moodIds } = sessionOptions;
        if (game && !sameGame(playSession.game, game)) {
          if (!isGameSelectionAvailable(game, options.getLibraryGames(), options.getCuratedGamePreferences())) return false;
          playSession = updateSessionGame(playSession, game);
          if (!playSession) return false;
          offeredQuests = [];
        }
        playSession = { ...playSession };
        if (moodIds) {
          const previousMoodIds = playSession.moodIds;
          const nextMoodIds = [...new Set(moodIds.filter((id) => Object.hasOwn(MOODS_BY_ID, id)))];
          if (nextMoodIds.length !== previousMoodIds.length
            || nextMoodIds.some((id) => !previousMoodIds.includes(id))) offeredQuests = [];
          playSession.moodIds = nextMoodIds;
        }
        if ("gameFilter" in sessionOptions) {
          const filter = sessionOptions.gameFilter;
          if (filter !== playSession.gameFilter) offeredQuests = [];
          playSession.gameFilter = Array.isArray(filter)
            ? gamesMatchingSessionFilter(filter, options.getLibraryGames()).map((entry) => ({
              gameId: entry.id, installmentId: entry.installmentId ?? null,
            }))
            : filter;
        }
        if ("originIds" in sessionOptions) {
          const { originIds } = sessionOptions;
          playSession.originIds = originIds && sanitizePoolPreferences({ originIds }).originIds;
        }
      }
      const gameSelection = playSession?.source === "game" ? playSession.game : state.gameSelection;
      const nextState = { ...state, poolPreferences, playSession, gameSelection, offeredQuests };
      set({
        poolPreferences,
        playSession,
        gameSelection,
        ...refreshSelectionOffers(nextState),
      });
      return true;
    },
    recoverCurrentSession: () => {
      const state = get();
      if (!state.currentSession?.recovery) return false;
      const selectionAvailable = !state.gameSelection || isGameSelectionAvailable(
        state.gameSelection, options.getLibraryGames(), options.getCuratedGamePreferences(),
      );
      const gameSelection = selectionAvailable ? state.gameSelection : null;
      set({
        currentSession: null,
        gameSelection,
        ...refreshSelectionOffers({ ...state, gameSelection }),
      });
      return true;
    },
    restartCurrentQuest: () => {
      const state = get();
      const session = state.currentSession;
      if (
        !session ||
        (session.snapshot?.definition ?? QUEST_CORES_BY_ID[session.questId])?.type !== "countdown" || session.recovery ||
        session.pausedAt === null
      )
        return false;
      set({
        currentSession: {
          ...session,
          sessionId: options.createSessionId(),
          revealedAt: options.now(),
          startedAt: null,
          pausedAt: null,
          pausedTotalMs: 0,
        },
      });
      return true;
    },
    toggleQuestFavorite: (questId) => {
      const state = get();
      const progress = state.questProgressById[questId];
      if (!progress || !Object.hasOwn(QUEST_CORES_BY_ID, questId)) return;
      set({
        questProgressById: {
          ...state.questProgressById,
          [questId]: { ...progress, favorite: !progress.favorite },
        },
      });
    },
    repeatQuest: (questId) => {
      const state = get();
      if (state.currentSession || questExclusions(state).has(questId)) return false;
      const offer = galleryOfferForQuest(questId, state.questProgressById[questId], options.getLibraryGames());
      if (!offer) return false;

      const now = options.now();
      const game = gameSelectionFor(offer.game);
      const existingSession = state.playSession;
      const playSession = existingSession && sameGame(existingSession.game, game)
        ? existingSession
        : createPlaySession(game ? "game" : "mood", game);
      const selection = playSession === existingSession ? {} : {
        gameSelection: game,
        selectedMoodId: null,
        offeredQuests: sessionOffers(state, playSession),
      };
      set({
        ...selection,
        playSession,
        questProgressById: {
          ...state.questProgressById,
          [questId]: { ...state.questProgressById[questId], seenOffer: offer },
        },
        currentSession: {
          sessionId: options.createSessionId(),
          moodId: offer.moodId,
          questId,
          snapshot: snapshotQuest(questId, offer.game),
          game: offer.game,
          revealedAt: now,
          startedAt: now,
          pausedAt: null,
          pausedTotalMs: 0,
        },
      });
      return true;
    },
    markQuestsSeen: (questIds) => {
      const state = get();
      const unseenIds = questIds.filter(
        (id) =>
          Object.hasOwn(QUEST_CORES_BY_ID, id) &&
          (!state.questProgressById[id] ||
            state.questProgressById[id].seenOffer?.id !==
              state.offeredQuests.find((offer) => offer.questId === id)?.id),
      );
      if (!unseenIds.length) return;
      const seenAt = options.now();
      set({
        questProgressById: {
          ...state.questProgressById,
          ...Object.fromEntries(
            unseenIds.map((id) => [
              id,
              {
                ...(state.questProgressById[id] ?? createQuestProgress(seenAt)),
                seenOffer:
                  state.offeredQuests.find((offer) => offer.questId === id) ??
                  null,
              },
            ]),
          ),
        },
      });
    },
    selectMood: (moodId) => {
      const state = get();
      if (state.currentSession || !Object.hasOwn(MOODS_BY_ID, moodId)) return false;
      if (state.playSession) {
        const { game, moodIds } = state.playSession;
        if (moodIds.length === 1 && moodIds[0] === moodId) return false;
        return state.savePoolPreferences(state.poolPreferences, { game, moodIds: [moodId] });
      }
      if (state.gameSelection) return false;

      set({
        selectedMoodId: moodId,
        offerLibraryRevision: options.getLibraryRevision(),
        ...moodOfferState(state, moodId, options, true),
      });
      return true;
    },
    editMood: () => {
      if (get().currentSession || get().playSession) return false;
      set({
        selectedMoodId: null,
        offeredQuests: [],
      });
      return true;
    },
    refreshLibraryOffers: () => {
      const state = get();
      const offerLibraryRevision = options.getLibraryRevision();
      if (state.offerLibraryRevision === offerLibraryRevision) return;
      const games = options.getLibraryGames();
      const available = (selection: QuestState["gameSelection"]) =>
        selection && isGameSelectionAvailable(selection, games, options.getCuratedGamePreferences()) ? selection : null;
      const gameSelection = available(state.gameSelection);
      const playSession = state.playSession ? { ...state.playSession, game: available(state.playSession.game) } : null;
      const session = state.currentSession;
      const eligible = !session || isSessionEligible(session,
        session.game && !session.sessionAlternative ? playSession?.game ?? gameSelection : null,
        games, defaultPoolPreferences(), questExclusions(state));
      const nextState = { ...state, gameSelection, playSession };
      set({
        offerLibraryRevision, gameSelection, playSession,
        ...refreshSelectionOffers(nextState),
        ...(session && !eligible ? { currentSession: { ...session, recovery: true,
          pausedAt: session.startedAt === null ? null : session.pausedAt ?? options.now() } }
          : {}),
      });
    },
    shuffleOffers: () => {
      const state = get();
      const moodId = state.selectedMoodId;
      if (state.currentSession || !state.offeredQuests.length) return false;

      const games = options.getLibraryGames();
      const before = state.offeredQuests;
      let playSession = state.playSession;
      let offeredQuests: QuestOffer[];
      if (playSession) {
        const next = shuffleSessionDeck(state, playSession, games, options.random);
        playSession = next.playSession;
        offeredQuests = next.offeredQuests;
      } else if (moodId) {
        const avoid = new Set(before.map((offer) => offer.questId));
        const excluded = moodExclusions(state, moodId);
        const fresh = generateQuestOffers(moodId, games, options.random, undefined,
          undefined, new Set([...excluded, ...avoid]), state.poolPreferences);
        const byRole = new Map(fresh.map((offer) => [offer.role, offer]));
        const currentRoles = before.map((offer) => byRole.get(offer.role) ?? offer);
        const addedRoles = fresh.filter((offer) => !before.some((old) => old.role === offer.role));
        offeredQuests = refreshMoodQuestOffers(moodId, [...currentRoles, ...addedRoles],
          games, options.random, state.poolPreferences, excluded);
      } else {
        return false;
      }

      if (offeredQuests.length === before.length
        && offeredQuests.every((offer) => before.some((previous) => sameSessionOffer(previous, offer)))) return false;
      set({
        playSession,
        offeredQuests,
        ...(!playSession && moodId
          ? { offerSetsByMoodId: { ...state.offerSetsByMoodId, [moodId]: offeredQuests } }
          : {}),
      });
      return true;
    },
    dealNewCards: (offerId, preference) => {
      const state = get();
      const index = offerId ? state.offeredQuests.findIndex((offer) => offer.id === offerId) : 0;
      const offer = state.offeredQuests[index >= 0 ? index : 0];
      if (state.currentSession || !offer) return false;
      if (state.playSession) {
        const playSession = advancePlaySession(state.playSession, offer, "skip");
        const keep = state.offeredQuests.filter((item) => item.id !== offer.id);
        const replacements = sessionDeck(state, playSession, options.getLibraryGames(), options.random, {
          keep, avoid: new Set([offer.questId]), skipPreference: preference,
          ...(preference ? { previousOffer: offer } : {}),
        });
        const nextIndex = replacements.findIndex((entry) => !entry.sessionAlternative && !keep.some((kept) => sameSessionOffer(kept, entry)));
        if (nextIndex >= 0 && !offer.sessionAlternative) {
          const [replacement] = replacements.splice(nextIndex, 1);
          replacements.splice(preference ? 0 : Math.max(0, index), 0, replacement);
        }
        set({ playSession, offeredQuests: replacements });
        return true;
      }
      const skipped = [...new Set([...(state.skippedOffersByMoodId[offer.moodId] ?? []), offer.questId])];
      set({
        ...rotateSessionOffer(state, offer, options.getLibraryGames(), options.random, moodExclusions(state, offer.moodId)),
        skippedOffersByMoodId: { ...state.skippedOffersByMoodId, [offer.moodId]: skipped },
      });
      return true;
    },
    revealQuest: (offerId) => {
      const state = get();
      const now = options.now();
      if (state.currentSession || (!state.selectedMoodId && !state.gameSelection && !state.playSession)) return false;

      const offer = state.offeredQuests.find(
        (candidate) => candidate.id === offerId,
      );
      if (!offer || questExclusions(state).has(offer.questId)) return false;
      const games = options.getLibraryGames();
      const session = state.playSession;
      const pools = session
        ? sessionOfferPools(session, games, state.poolPreferences, Boolean(offer.sessionAlternative || !session.game))
        : questOfferPools(state.selectedMoodId, state.gameSelection && !offer.sessionAlternative
          ? questGamesForSelection(state.gameSelection, games) : games, state.poolPreferences);
      const candidates = offer.game ? pools.bound : [...pools.directed, ...pools.inspiration];
      if (!candidates.some((candidate) => sameSessionOffer(candidate, offer))) return false;

      set({
        questProgressById: {
          ...state.questProgressById,
          [offer.questId]: {
            ...(state.questProgressById[offer.questId] ??
              createQuestProgress(now)),
            seenOffer: offer,
          },
        },
        currentSession: {
          sessionId: options.createSessionId(),
          moodId: offer.moodId,
          questId: offer.questId,
          snapshot: snapshotQuest(offer.questId, offer.game),
          game: offer.game,
          sessionAlternative: offer.sessionAlternative,
          revealedAt: now,
          startedAt: null,
          pausedAt: null,
          pausedTotalMs: 0,
        },
      });
      return true;
    },
    startQuest: (startedAt) => {
      set((state) => {
        const session = state.currentSession;
        if (!session || session.recovery || session.startedAt !== null) return state;
        const offer = sessionOfferForQuest(session);
        const playSession = playSessionForOffer(state, offer);
        return {
          playSession,
          ...(session.sessionAlternative ? {
            gameSelection: playSession.source === "game" ? playSession.game : null,
            selectedMoodId: null,
            offeredQuests: sessionOffers(state, playSession, [offer]),
          } : {}),
          currentSession: {
            ...session,
            sessionAlternative: undefined,
            startedAt: Math.max(session.revealedAt, startedAt),
          },
        };
      });
    },
    pauseQuest: (pausedAt) => {
      set((state) => {
        const session = state.currentSession;
        if (
          !session || session.recovery ||
          session.startedAt === null ||
          session.pausedAt !== null
        ) {
          return state;
        }
        return {
          currentSession: {
            ...session,
            pausedAt: Math.min(
              Math.max(session.startedAt, pausedAt),
              session.startedAt +
                session.pausedTotalMs +
                questTimeLimitMs(session.questId, session.snapshot?.definition),
            ),
          },
        };
      });
    },
    resumeQuest: (resumedAt) => {
      set((state) => {
        const session = state.currentSession;
        if (
          !session || session.recovery ||
          session.startedAt === null ||
          session.pausedAt === null
        ) {
          return state;
        }
        if (
          activeSessionDurationMs(session, resumedAt) >=
          questTimeLimitMs(session.questId, session.snapshot?.definition)
        )
          return state;
        return {
          currentSession: {
            ...session,
            pausedAt: null,
            pausedTotalMs:
              session.pausedTotalMs + Math.max(0, resumedAt - session.pausedAt),
          },
        };
      });
    },
    returnCurrentSessionToSelection: () => {
      const state = get();
      const session = state.currentSession;
      if (!session || session.startedAt !== null) return false;

      set({ currentSession: null });
      return true;
    },
    discardCurrentSession: () => {
      const state = get();
      const session = state.currentSession;
      if (!session || session.recovery) return false;
      const offer = sessionOfferForQuest(session);
      const playSession = state.playSession ? advancePlaySession(state.playSession, offer, "skip") : null;
      const rotatedOffers = playSession ? {
        offeredQuests: sessionDeck(state, playSession, options.getLibraryGames(), options.random, {
          keep: state.offeredQuests.filter((item) => !sameSessionOffer(item, offer)),
          avoid: new Set([offer.questId]),
        }),
      } : {
        ...rotateSessionOffer(state, offer, options.getLibraryGames(), options.random, moodExclusions(state, offer.moodId)),
        skippedOffersByMoodId: { ...state.skippedOffersByMoodId, [offer.moodId]:
          [...new Set([...(state.skippedOffersByMoodId[offer.moodId] ?? []), offer.questId])] },
      };
      set({
        ...rotatedOffers,
        playSession,
        currentSession: null,
        stats: {
          ...state.stats,
          cancelledQuestCount: safeAdd(state.stats.cancelledQuestCount, 1),
        },
      });
      return true;
    },
    setDebugMode: (enabled) => {
      set((state) => ({
        profile: {
          ...state.profile,
          debugMode: enabled,
        },
      }));
    },
    completeQuest: () => {
      const state = get();
      const session = state.currentSession;
      if (!session) return null;
      const quest = session.snapshot?.definition ?? QUEST_CORES_BY_ID[session.questId];
      const completedAt = options.now();
      if (!quest || !quest.moodIds.includes(session.moodId) || !canCompleteQuest(session, completedAt)) return null;

      const alreadyCompleted = questWasCompleted(state, session.questId);
      if (alreadyCompleted && (QUEST_CORES_BY_ID[session.questId] ?? quest).repeatability === "one-time") return null;
      const completedSession: CompletedSession = {
        snapshot: session.snapshot,
        id: session.sessionId,
        moodId: session.moodId,
        questId: session.questId,
        game: session.game,
        durationMs: activeSessionDurationMs(session, completedAt),
        coin: alreadyCompleted ? undefined : questCoinVariant(quest),
        completedAt,
      };
      const offer = sessionOfferForQuest(session);
      const playSession = advancePlaySession(playSessionForOffer(state, offer), offer, "complete");
      const questProgressById = {
        ...state.questProgressById,
        [session.questId]: progressAfterCompletion(state.questProgressById[session.questId], completedSession),
      };
      const stats = statsAfterCompletion(state.stats, completedSession);
      set({
        playSession,
        offeredQuests: sessionOffers({ ...state, questProgressById, stats }, playSession),
        currentSession: null,
        completedSessions: [
          completedSession,
          ...state.completedSessions.filter(
            (completion) => completion.id !== completedSession.id,
          ),
        ].slice(0, STORED_COMPLETION_LIMIT),
        questProgressById,
        stats,
      });
      return completedSession;
    },
  });
}

export function createQuestStore(
  storage?: PersistStorage<PersistedQuestState>,
  storeOptions: StoreOptions = {},
) {
  const options: Required<StoreOptions> = {
    random: storeOptions.random ?? Math.random,
    now: storeOptions.now ?? Date.now,
    createSessionId:
      storeOptions.createSessionId ?? (() => crypto.randomUUID()),
    getCuratedGamePreferences:
      storeOptions.getCuratedGamePreferences ??
      (() => libraryStore.getState().curatedGamePreferences),
    getLibraryGames:
      storeOptions.getLibraryGames ??
      (() => libraryGamesFromState(libraryStore.getState())),
    getLibraryRevision:
      storeOptions.getLibraryRevision ??
      (() => libraryStore.getState().revision),
  };
  const stateCreator = createQuestState(options);
  if (!storage) return createStore<QuestStore>()(stateCreator);

  return createStore<QuestStore>()(
    persist(stateCreator, {
      name: STORE_KEY,
      storage,
      version: STORE_VERSION,
      migrate: (persisted) => migrateQuestState(persisted),
      merge: (persisted, current) => {
        const migrated = migrateQuestState(persisted);
        const state = {
          ...current,
          ...migrated,
        };
        // Library edits can invalidate a selection without invalidating progress.
        const games = options.getLibraryGames();
        const valid = (game: QuestState["gameSelection"]) =>
          game && isGameSelectionAvailable(game, games, options.getCuratedGamePreferences())
            ? game : null;
        state.gameSelection = valid(state.gameSelection);
        if (state.playSession) {
          state.playSession = { ...state.playSession, game: valid(state.playSession.game) };
        } else if (state.gameSelection) {
          state.playSession = createPlaySession("game", state.gameSelection);
        } else if (!state.selectedMoodId) {
          state.offeredQuests = [];
        }
        const blacklist = questExclusions(state);
        if (state.currentSession) {
          const session = state.currentSession;
          const selection = session.game && !session.sessionAlternative ? state.playSession?.game ?? state.gameSelection : null;
          if (!isSessionEligible(session, selection, games, defaultPoolPreferences(), blacklist)) {
            state.currentSession = { ...session, recovery: true, pausedAt: session.startedAt === null ? null : session.pausedAt ?? options.now() };
          }
        }
        if (state.playSession) {
          state.offeredQuests = sessionDeck(state, state.playSession, games, options.random, { keep: state.offeredQuests });
        } else if (state.selectedMoodId) {
          return { ...state, ...moodOfferState(state, state.selectedMoodId, options) };
        }
        return state;
      },
      partialize: ({
        playSession,
        blacklistedQuestIds,
        gameSelection,
        poolPreferences,
        profile,
        selectedMoodId,
        offeredQuests,
        offerSetsByMoodId,
        skippedOffersByMoodId,
        offerLibraryRevision,
        currentSession,
        completedSessions,
        questProgressById,
        stats,
      }) => ({
        playSession,
        blacklistedQuestIds,
        gameSelection,
        poolPreferences,
        profile,
        selectedMoodId,
        offeredQuests,
        offerSetsByMoodId,
        skippedOffersByMoodId,
        offerLibraryRevision,
        currentSession,
        completedSessions,
        questProgressById,
        stats,
      }),
    }),
  );
}

const browserStorage =
  typeof window === "undefined"
    ? undefined
    : createJSONStorage<PersistedQuestState>(() => window.localStorage);

export const questStore = createQuestStore(browserStorage);

export function useQuestStore<T>(selector: (state: QuestStore) => T) {
  return useStore(questStore, selector);
}
