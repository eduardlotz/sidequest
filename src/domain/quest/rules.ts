import { MOODS, type MoodId } from "../../data/moods";
import { flexibleGameContexts } from "../../data/games/questCompatibility";
import type { QuestCoreDefinition } from "../../data/questTypes";
import { QUEST_CORES_BY_ID, questCoresForMood } from "../../data/quests";
import { CURATED_GAMES_BY_ID } from "../../data/games";
import type { GameReference } from "../../data/gameTypes";
import type { CuratedGamePreferences, LibraryGame } from "../library/model";
import { defaultPoolPreferences, matchesPoolPreferences } from "./pool";
import {
  DEFAULT_PROFILE,
  DEFAULT_QUEST_STATS,
  QUEST_OFFER_COUNT,
  QUEST_OFFER_ROLES,
  type QuestOfferRole,
  type CompletedSession,
  type QuestOffer,
  type QuestProgress,
  type QuestSession,
  type QuestState,
  type QuestStats,
  type QuestPoolPreferences,
  type GameSelection,
} from "./model";

export function isGameSelectionAvailable(
  selection: GameSelection,
  libraryGames: readonly LibraryGame[],
  preferences: Readonly<Record<string, CuratedGamePreferences>>,
): boolean {
  const game = libraryGames.find((entry) => entry.id === selection.gameId);
  if (!game) return false;
  const installments = CURATED_GAMES_BY_ID[game.id]?.installments ?? [];
  if (!installments.length) return selection.installmentId === null;
  const { installmentId } = selection;
  return installmentId !== null
    && installments.some((entry) => entry.id === installmentId)
    && Boolean(preferences[game.id]?.installmentIds.includes(installmentId));
}

export function gameForInstallment(
  game: LibraryGame,
  installmentId: string,
): LibraryGame | null {
  const installment = CURATED_GAMES_BY_ID[game.id]?.installments.find(
    (entry) => entry.id === installmentId,
  );
  if (!installment) return null;
  return {
    ...game,
    name: installment.name,
    installmentId,
    installmentIds: [installmentId],
    questIds: game.questIds.filter((id) => {
      const curated = QUEST_CORES_BY_ID[id]?.curated;
      return curated ? curated.installmentIds.length === 0 || curated.installmentIds.includes(installmentId) : flexibleGameContexts(game.id, id, [installmentId]).length > 0;
    }),
  };
}

export function questGamesForSelection(
  selection: GameSelection | null,
  libraryGames: readonly LibraryGame[],
): LibraryGame[] {
  if (!selection) return [];
  const game = libraryGames.find((entry) => entry.id === selection.gameId);
  if (!game) return [];
  if (!CURATED_GAMES_BY_ID[game.id]?.installments.length) return [game];
  const installment = selection.installmentId && game.installmentIds?.includes(selection.installmentId)
    ? gameForInstallment(game, selection.installmentId)
    : null;
  return installment ? [installment] : [];
}

export function exactLibraryGames(libraryGames: readonly LibraryGame[]): LibraryGame[] {
  return libraryGames.flatMap((game) => {
    if (game.installmentId || !CURATED_GAMES_BY_ID[game.id]?.isSeries) return [game];
    return (game.installmentIds ?? []).flatMap((id) => {
      const exact = gameForInstallment(game, id);
      return exact ? [exact] : [];
    });
  });
}

export function createDefaultQuestState(): QuestState {
  return {
    playSession: null,
    blacklistedQuestIds: [],
    poolPreferences: defaultPoolPreferences(),
    profile: { ...DEFAULT_PROFILE },
    gameSelection: null,
    selectedMoodId: null,
    offeredQuests: [],
    offerSetsByMoodId: {},
    skippedOffersByMoodId: {},
    offerLibraryRevision: 0,
    currentSession: null,
    completedSessions: [],
    questProgressById: {},
    stats: cloneQuestStats(DEFAULT_QUEST_STATS),
  };
}

// Prefer an easy way in, then change what the player would actually do.
// These are preferences within an eligible pool, never extra requirements.
export function handWeight(quest: QuestCoreDefinition, hand: readonly QuestOffer[]) {
  const others = hand.map(card => QUEST_CORES_BY_ID[card.questId]);
  const setup = quest.experience.prerequisites.some(item => item.critical);
  const quick = quest.suggestedDurationMinutes <= 10 && !setup;
  const newIntent = others.every(other => other.experience.intent !== quest.experience.intent);
  const newActivity = others.every(other => !other.experience.activities.some(
    activity => quest.experience.activities.includes(activity),
  ));
  const newLength = others.every(other =>
    (other.suggestedDurationMinutes <= 10) !== (quest.suggestedDurationMinutes <= 10));
  if (!hand.length) return quick ? 5 : setup ? 1 : 2;
  const needsStart = !others.some(other => other.suggestedDurationMinutes <= 10
    && !other.experience.prerequisites.some(item => item.critical));
  return 1 + Number(newIntent) * 3 + Number(newActivity) * 2 + Number(newLength)
    + (needsStart && quick ? 4 : 0);
}

export function generateQuestOffers(
  moodId: MoodId | null,
  libraryGames: readonly LibraryGame[] = [],
  random: () => number = Math.random,
  excludedOfferIds: ReadonlySet<string> = new Set(),
  roles: readonly QuestOfferRole[] = QUEST_OFFER_ROLES,
  excludedQuestIds: ReadonlySet<string> = new Set(),
  preferences: QuestPoolPreferences = defaultPoolPreferences(),
  previousQuestIds: ReadonlySet<string> = new Set(),
  boundOnly = false,
  reservedExperiences: ReadonlySet<string> = new Set(),
): QuestOffer[] {
  const pools = questOfferPools(moodId, libraryGames, preferences);
  const selected: QuestOffer[] = [];
  const selectedQuestIds = new Set(excludedQuestIds);

  const selectedFamilies = new Set<string>();
  const selectedExperiences = new Set(reservedExperiences);
  function pick(pool: readonly QuestOffer[], role: QuestOfferRole) {
    const available = pool.filter((offer) => !selectedQuestIds.has(offer.questId)
      && !selectedExperiences.has(experienceKey(offer.questId)));
    const differentFamilies = available.filter((offer) => !selectedFamilies.has(QUEST_CORES_BY_ID[offer.questId].experience.family));
    const varied = differentFamilies.length ? differentFamilies : available;
    const novel = varied.filter((offer) => !excludedOfferIds.has(offer.id) && !previousQuestIds.has(offer.questId));
    const fresh = varied.filter((offer) => !excludedOfferIds.has(offer.id));
    const candidates = novel.length ? novel : fresh.length ? fresh : varied;
    // Sample a game first so large books and extra mood variants get no extra votes.
    const gameIds = Array.from(new Set(candidates.map((offer) => offer.game?.id ?? null)));
    const gameId = sampleWithoutReplacement(gameIds, 1, random)[0];
    const matches = candidates.filter((candidate) => (candidate.game?.id ?? null) === gameId);
    if (!matches.length) return false;
    const ids = [...new Set(matches.map(offer => offer.questId))];
    const weights = ids.map(id => handWeight(QUEST_CORES_BY_ID[id], selected));
    let ticket = randomIndex(weights.reduce((sum, weight) => sum + weight, 0), random);
    const questId = ids.find((_, index) => (ticket -= weights[index]) < 0);
    const offer = sampleWithoutReplacement(matches.filter(candidate => candidate.questId === questId), 1, random)[0];
    if (!offer) return false;
    selected.push({ ...offer, role });
    selectedQuestIds.add(offer.questId);
    selectedFamilies.add(QUEST_CORES_BY_ID[offer.questId].experience.family);
    selectedExperiences.add(experienceKey(offer.questId));
    return true;
  }
  function pickLibrary() {
    return pick(pools.curated, "library") || pick(pools.bound, "library");
  }

  const unfilledRoles: QuestOfferRole[] = [];
  for (const role of roles) {
    if (role === "library") {
      pickLibrary() ||
        (!boundOnly && (pick(pools.directed, role) || pick(pools.inspiration, role)));
    } else if (!pick(pools[role], role)) {
      unfilledRoles.push(role);
    }
  }
  if (!boundOnly) {
    for (const role of unfilledRoles) {
      pick(pools.bound, role) || pick(pools.directed, role) || pick(pools.inspiration, role);
    }
  }
  return sampleWithoutReplacement(selected, selected.length, random);
}

export function generateGameQuestOffers(
  moodId: MoodId | null,
  libraryGames: readonly LibraryGame[],
  random: () => number = Math.random,
  excludedOfferIds: ReadonlySet<string> = new Set(),
  excludedQuestIds: ReadonlySet<string> = new Set(),
  preferences: QuestPoolPreferences = defaultPoolPreferences(),
  previousQuestIds: ReadonlySet<string> = new Set(),
  reservedExperiences: ReadonlySet<string> = new Set(),
) {
  return generateQuestOffers(
    moodId,
    libraryGames,
    random,
    excludedOfferIds,
    Array(QUEST_OFFER_COUNT).fill("library") as QuestOfferRole[],
    excludedQuestIds,
    preferences,
    previousQuestIds,
    true,
    reservedExperiences,
  );
}

export function questOfferPools(moods: MoodId | readonly MoodId[] | null, libraryGames: readonly LibraryGame[], preferences: QuestPoolPreferences) {
  const moodIds = typeof moods === "string" ? [moods] : moods?.length ? moods : MOODS.map((mood) => mood.id);
  const eligible = moodIds.flatMap((id) =>
    questCoresForMood(id)
      .filter((quest) => matchesPoolPreferences(quest, preferences))
      .map((quest) => ({ quest, moodId: id })),
  );
  const bound = exactLibraryGames(libraryGames).flatMap(game => game.questIds.flatMap(id => {
    const quest = QUEST_CORES_BY_ID[id];
    if (!quest?.gameBindable || (quest.curated && quest.curated.gameId !== game.id)) return [];
    const contexts = game.source === "curated" && !quest.curated
      ? flexibleGameContexts(game.id, id, game.installmentId ? [game.installmentId] : game.installmentIds ?? [])
      : quest.experience.contexts;
    if (!contexts.length || !matchesPoolPreferences({ ...quest, experience: { ...quest.experience, contexts } }, preferences)) return [];
    return moodIds.filter(id => quest.moodIds.includes(id)).map(mood => createQuestOffer(mood, id, game, "library"));
  }));
  const universal = eligible.filter(({ quest }) => quest.universal);
  return {
    curated: bound.filter((offer) => QUEST_CORES_BY_ID[offer.questId].curated),
    bound,
    inspiration: universal.filter(({ quest }) => quest.type === "inspiration")
      .map(({ quest, moodId: offerMoodId }) => createQuestOffer(offerMoodId, quest.id, null, "inspiration")),
    directed: universal.filter(({ quest }) => quest.type !== "inspiration")
      .map(({ quest, moodId: offerMoodId }) => createQuestOffer(offerMoodId, quest.id, null, "directed")),
  };
}

export function galleryOfferForQuest(questId: string, progress: QuestProgress | undefined, libraryGames: readonly LibraryGame[]) {
  if (!progress) return undefined;

  const saved = progress.lastCompletion ?? progress.seenOffer;
  const game = saved?.game;
  const games = game
    ? libraryGames.filter((entry) => entry.id === game.id)
    : saved ? [] : libraryGames;
  const pools = questOfferPools(null, games, defaultPoolPreferences());
  const candidates = game ? pools.bound : [...pools.directed, ...pools.inspiration, ...pools.bound];
  const matches = candidates.filter((offer) => offer.questId === questId &&
    (!game?.installmentId || offer.game?.installmentId === game.installmentId));

  return matches.find((offer) => offer.moodId === saved?.moodId) ?? matches[0];
}

export function isSessionEligible(session: QuestSession, selection: GameSelection | null,
  libraryGames: readonly LibraryGame[], preferences: QuestPoolPreferences, banned: ReadonlySet<string>) {
  if (banned.has(session.questId)) return false;
  const available = selection ? questGamesForSelection(selection, libraryGames) : libraryGames;
  const exactId = session.game?.installmentId;
  const games = exactId ? available.flatMap(game => {
    if (game.id !== session.game?.id || !game.installmentIds?.includes(exactId)) return [];
    const exact = gameForInstallment(game, exactId);
    return exact ? [exact] : [];
  }) : available;
  const pools = questOfferPools(session.moodId, games, preferences);
  const offers = [...pools.bound, ...(!selection ? [...pools.directed, ...pools.inspiration] : [])];
  return offers.some(offer => offer.questId === session.questId
    && (offer.game?.id ?? null) === (session.game?.id ?? null)
    && (!exactId || offer.game?.installmentId === exactId));
}

export function poolPreviewCounts(preferences: QuestPoolPreferences, libraryGames: readonly LibraryGame[], moodId: MoodId | null, banned: ReadonlySet<string>, boundOnly = false) {
  return preparePoolPreview(libraryGames, moodId, banned, boundOnly)(preferences);
}

/** Build the route's candidate set once; each draft/option count only filters it. */
export function preparePoolPreview(libraryGames: readonly LibraryGame[], moods: MoodId | readonly MoodId[] | null, banned: ReadonlySet<string>, boundOnly = false) {
  const pools = questOfferPools(moods, libraryGames, defaultPoolPreferences());
  const candidates = [...pools.bound, ...(!boundOnly ? [...pools.inspiration, ...pools.directed] : [])]
    .filter(offer => !banned.has(offer.questId))
    .map(offer => {
      const original = QUEST_CORES_BY_ID[offer.questId];
      const contexts = offer.game?.source === "curated" && !original.curated
        ? flexibleGameContexts(offer.game.id, offer.questId, offer.game.installmentId ? [offer.game.installmentId] : offer.game.installmentIds ?? [])
        : original.experience.contexts;
      return { offer, quest: { ...original, experience: { ...original.experience, contexts } } };
    });
  return (preferences: QuestPoolPreferences) => {
    const eligible = candidates.filter(({ quest }) => matchesPoolPreferences(quest, preferences));
    const bound = eligible.filter(({ offer }) => offer.game);
    return {
      quests: new Set(eligible.map(({ offer }) => offer.questId)).size,
      libraryQuests: new Set(bound.map(({ offer }) => offer.questId)).size,
      games: new Set(bound.map(({ offer }) => offer.game!.id)).size,
    };
  };
}

export function experienceKey(questId: string) {
  const experience = QUEST_CORES_BY_ID[questId]?.experience;
  return experience ? `${experience.family}:${experience.finish}` : questId;
}

export function countGameQuestsBySource(
  game: LibraryGame,
  preferences: QuestPoolPreferences = defaultPoolPreferences(),
  blacklistedQuestIds: ReadonlySet<string> = new Set(),
) {
  const bound = new Set(questOfferPools(null, [game], preferences).bound
    .filter((offer) => !blacklistedQuestIds.has(offer.questId)).map((offer) => offer.questId));
  let curated = 0;
  let flexible = 0;
  for (const questId of bound) {
    if (QUEST_CORES_BY_ID[questId].curated) curated += 1;
    else flexible += 1;
  }
  return { curated, flexible };
}

export function refreshMoodQuestOffers(
  moodId: MoodId,
  offers: readonly QuestOffer[],
  libraryGames: readonly LibraryGame[],
  random: () => number,
  preferences: QuestPoolPreferences,
  blacklistedQuestIds: ReadonlySet<string>,
): QuestOffer[] {
  if (!offers.length) {
    return generateQuestOffers(moodId, libraryGames, random, undefined,
      undefined, blacklistedQuestIds, preferences);
  }

  const pools = questOfferPools(moodId, libraryGames, preferences);
  const candidates = [...pools.bound, ...pools.directed, ...pools.inspiration];
  const keptByRole = new Map<QuestOfferRole, QuestOffer>();
  const occupiedIds = new Set(blacklistedQuestIds);
  const occupiedExperiences = new Set<string>();

  for (const offer of offers) {
    const experience = experienceKey(offer.questId);
    if (keptByRole.has(offer.role) || occupiedIds.has(offer.questId) ||
      occupiedExperiences.has(experience)) continue;
    const candidate = candidates.find(
      (entry) => entry.id === offer.id && entry.questId === offer.questId
        && (!offer.game?.installmentId || entry.game?.installmentId === offer.game.installmentId),
    );
    if (!candidate) continue;

    keptByRole.set(offer.role, { ...candidate, role: offer.role });
    occupiedIds.add(offer.questId);
    occupiedExperiences.add(experience);
  }

  const missingRoles = QUEST_OFFER_ROLES.filter((role) => !keptByRole.has(role));
  if (missingRoles.length) {
    const replacements = generateQuestOffers(moodId, libraryGames, random,
      undefined, missingRoles, occupiedIds, preferences, undefined, false,
      occupiedExperiences);
    for (const offer of replacements) keptByRole.set(offer.role, offer);
  }

  const roleOrder = new Set([...offers.map((offer) => offer.role), ...QUEST_OFFER_ROLES]);
  return [...roleOrder].flatMap((role) => {
    const offer = keptByRole.get(role);
    return offer ? [offer] : [];
  });
}

export function isGameOfferSetValid(
  moodId: MoodId | null,
  offers: readonly QuestOffer[],
  libraryGames: readonly LibraryGame[],
  preferences: QuestPoolPreferences = defaultPoolPreferences(),
  blacklistedQuestIds: ReadonlySet<string> = new Set(),
) {
  const bound = questOfferPools(moodId, libraryGames, preferences).bound
    .filter((offer) => !blacklistedQuestIds.has(offer.questId));
  return offers.length === Math.min(QUEST_OFFER_COUNT, new Set(bound.map((offer) => experienceKey(offer.questId))).size) &&
    new Set(offers.map((offer) => offer.questId)).size === offers.length &&
    new Set(offers.map((offer) => experienceKey(offer.questId))).size === offers.length &&
    offers.every((offer) => bound.some((candidate) => sameOfferContext(candidate, offer)));
}

function sameOfferContext(candidate: QuestOffer, saved: QuestOffer) {
  return candidate.id === saved.id
    && candidate.game?.name === saved.game?.name
    && candidate.game?.installmentId === saved.game?.installmentId
    && candidate.game?.iconId === saved.game?.iconId
    && candidate.game?.colorId === saved.game?.colorId
    && JSON.stringify([...(candidate.game?.installmentIds ?? [])].sort())
      === JSON.stringify([...(saved.game?.installmentIds ?? [])].sort());
}

export function createQuestOffer(
  moodId: MoodId,
  questId: string,
  game: LibraryGame | GameReference | null,
  role: QuestOfferRole = game ? "library" : QUEST_CORES_BY_ID[questId]?.type === "inspiration" ? "inspiration" : "directed",
): QuestOffer {
  const gameReference = game ? gameReferenceFrom(game) : null;
  return {
    id: questOfferId(moodId, questId, gameReference?.id ?? null),
    role,
    moodId,
    questId,
    game: gameReference,
  };
}

export function questOfferId(
  moodId: MoodId,
  questId: string,
  gameId: string | null,
) {
  return `${moodId}:${questId}:${gameId ?? "universal"}`;
}

function gameReferenceFrom(game: LibraryGame | GameReference): GameReference {
  return {
    id: game.id,
    name: game.name,
    source: game.source,
    ...(game.installmentId ? { installmentId: game.installmentId } : {}),
    ...(game.installmentIds ? { installmentIds: game.installmentIds } : {}),
    ...(game.iconId ? { iconId: game.iconId } : {}),
    ...(game.colorId ? { colorId: game.colorId } : {}),
  };
}

export function activeSessionDurationMs(
  session: QuestSession,
  now: number = Date.now(),
) {
  if (session.startedAt === null) return 0;
  const endedAt = session.pausedAt ?? now;
  return Math.min(questTimeLimitMs(session.questId, session.snapshot?.definition), safeNonNegativeInteger(
    endedAt - session.startedAt - session.pausedTotalMs,
  ));
}

export function questTimeLimitMs(questId: string, definition?: QuestCoreDefinition) {
  const quest = definition ?? QUEST_CORES_BY_ID[questId];
  return quest?.type === "countdown" ? (quest.maximumDurationMinutes ?? quest.suggestedDurationMinutes) * 60_000 : Infinity;
}

export function canCompleteQuest(
  session: QuestSession | null,
  now: number = Date.now(),
) {
  if (!session || session.recovery || session.startedAt === null || session.pausedAt === null) return false;
  const quest = session.snapshot?.definition ?? QUEST_CORES_BY_ID[session.questId];
  return Boolean(quest) && activeSessionDurationMs(session, now) < questTimeLimitMs(session.questId, quest);
}

export function statsAfterCompletion(
  stats: QuestStats,
  completion: CompletedSession,
): QuestStats {
  const previousQuestCount =
    stats.completionCountsByQuestId[completion.questId] ?? 0;
  const completionCountsByQuestId = {
    ...stats.completionCountsByQuestId,
    [completion.questId]: safeAdd(previousQuestCount, 1),
  };
  const completionCountsByMoodId = {
    ...stats.completionCountsByMoodId,
    [completion.moodId]: safeAdd(
      stats.completionCountsByMoodId[completion.moodId] ?? 0,
      1,
    ),
  };
  const latestCompletionAtByMoodId = {
    ...stats.latestCompletionAtByMoodId,
    [completion.moodId]: Math.max(
      stats.latestCompletionAtByMoodId[completion.moodId] ?? 0,
      completion.completedAt,
    ),
  };

  return {
    completedQuestCount: safeAdd(stats.completedQuestCount, 1),
    uniqueCompletedQuestCount: safeAdd(
      stats.uniqueCompletedQuestCount,
      previousQuestCount === 0 ? 1 : 0,
    ),
    totalPlayedMs: safeAdd(stats.totalPlayedMs, completion.durationMs),
    totalCoinsCollected: safeAdd(stats.totalCoinsCollected, completion.coin ? 1 : 0),
    cancelledQuestCount: stats.cancelledQuestCount,
    repeatedCompletionCount: safeAdd(
      stats.repeatedCompletionCount,
      previousQuestCount > 0 ? 1 : 0,
    ),
    completionCountsByQuestId,
    completionCountsByMoodId,
    latestCompletionAtByMoodId,
    favoriteMoodId: favoriteMoodId(
      completionCountsByMoodId,
      latestCompletionAtByMoodId,
    ),
  };
}

export function rotateSessionOffer(
  state: QuestState,
  session: Pick<QuestOffer, "questId" | "moodId" | "game">,
  libraryGames: readonly LibraryGame[],
  random: () => number,
  excluded: ReadonlySet<string> = new Set(state.blacklistedQuestIds),
): Pick<QuestState, "offeredQuests" | "offerSetsByMoodId"> {
  const storedOffers = state.gameSelection
    ? state.offeredQuests
    : state.offerSetsByMoodId[session.moodId];
  const moodOffers =
    storedOffers !== undefined
      ? [...storedOffers]
      : state.selectedMoodId === session.moodId || state.gameSelection
        ? [...state.offeredQuests]
        : [];
  const slotIndex = moodOffers.findIndex(
    (offer) =>
      offer.questId === session.questId &&
      (offer.game?.id ?? null) === (session.game?.id ?? null),
  );
  if (slotIndex < 0) {
    return {
      offeredQuests: state.offeredQuests,
      offerSetsByMoodId: state.offerSetsByMoodId,
    };
  }

  const excludedIds = new Set(moodOffers.map((offer) => offer.id));
  const excludedQuestIds = new Set([...excluded, session.questId, ...moodOffers
    .filter((_, index) => index !== slotIndex).map((offer) => offer.questId)]);
  const reservedExperiences = new Set(moodOffers.filter((_, index) => index !== slotIndex).map(offer => experienceKey(offer.questId)));
  const replacement = (state.gameSelection
    ? generateGameQuestOffers(null, questGamesForSelection(state.gameSelection, libraryGames),
        random, excludedIds, excludedQuestIds, state.poolPreferences, new Set([session.questId]), reservedExperiences)
    : generateQuestOffers(session.moodId, libraryGames, random, excludedIds,
        [moodOffers[slotIndex].role], excludedQuestIds, state.poolPreferences, new Set([session.questId]), false, reservedExperiences))[0];
  if (!replacement) {
    moodOffers.splice(slotIndex, 1);
  } else {
    moodOffers[slotIndex] = replacement;
  }
  return {
    offeredQuests:
      (state.selectedMoodId === session.moodId || state.gameSelection)
        ? moodOffers
        : state.offeredQuests,
    offerSetsByMoodId: state.gameSelection
      ? state.offerSetsByMoodId
      : { ...state.offerSetsByMoodId, [session.moodId]: moodOffers },
  };
}

export function cloneQuestStats(stats: QuestStats): QuestStats {
  return {
    ...stats,
    completionCountsByQuestId: { ...stats.completionCountsByQuestId },
    completionCountsByMoodId: { ...stats.completionCountsByMoodId },
    latestCompletionAtByMoodId: { ...stats.latestCompletionAtByMoodId },
  };
}

export function favoriteMoodId(
  completionCountsByMoodId: Partial<Record<MoodId, number>>,
  latestCompletionAtByMoodId: Partial<Record<MoodId, number>>,
) {
  let favorite: MoodId | null = null;
  let favoriteCount = 0;
  let favoriteCompletedAt = 0;

  for (const mood of MOODS) {
    const count = completionCountsByMoodId[mood.id] ?? 0;
    const completedAt = latestCompletionAtByMoodId[mood.id] ?? 0;
    if (
      count > favoriteCount ||
      (count > 0 &&
        count === favoriteCount &&
        completedAt > favoriteCompletedAt)
    ) {
      favorite = mood.id;
      favoriteCount = count;
      favoriteCompletedAt = completedAt;
    }
  }

  return favorite;
}

export function sampleWithoutReplacement<T>(
  values: readonly T[],
  count: number,
  random: () => number,
) {
  const available = [...values];
  const selected: T[] = [];
  while (selected.length < count && available.length > 0) {
    const index = randomIndex(available.length, random);
    selected.push(available.splice(index, 1)[0]);
  }
  return selected;
}

function randomIndex(length: number, random: () => number) {
  if (length <= 1) return 0;
  const value = random();
  const normalized = Number.isFinite(value)
    ? Math.max(0, Math.min(0.999999999, value))
    : 0;
  return Math.floor(normalized * length);
}

export function sameQuestOffers(
  a: readonly QuestOffer[],
  b: readonly QuestOffer[],
) {
  const ids = new Set(b.map((offer) => offer.id));
  return a.length === b.length && a.every((offer) => ids.has(offer.id));
}

export function uniqueStrings(value: unknown): string[] {
  return Array.from(
    new Set(
      Array.isArray(value)
        ? value.filter((entry): entry is string => typeof entry === "string")
        : [],
    ),
  );
}

export function safeNonNegativeInteger(value: unknown) {
  const number = finiteNumber(value);
  return number === null
    ? 0
    : Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.floor(number)));
}

export function safeAdd(left: number, right: number) {
  return Math.min(
    Number.MAX_SAFE_INTEGER,
    safeNonNegativeInteger(left) + safeNonNegativeInteger(right),
  );
}

export function finiteNumber(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
