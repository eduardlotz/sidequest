import { QUEST_CORES_BY_ID } from "../../data/quests";
import { flexibleGameContexts } from "../../data/games/questCompatibility";
import type { GameReference } from "../../data/gameTypes";
import type { QuestTagId } from "../../data/questTraits";
import type { LibraryGame } from "../library/model";
import type {
  GameSelection, PlaySession, QuestOffer, QuestPoolPreferences, QuestSkipPreference, QuestState,
} from "./model";
import { QUEST_OFFER_COUNT } from "./model";
import { matchesPoolContext } from "./pool";
import { questExclusions } from "./progress";
import {
  createQuestOffer, exactLibraryGames, questGamesForSelection, questOfferPools,
} from "./rules";

export const SESSION_GAME_LIMIT = 3;

export function gameSelectionFor(game: GameReference | null): GameSelection | null {
  return game ? { gameId: game.id, installmentId: game.installmentId ?? null } : null;
}

export function sameGame(a: GameSelection | null, b: GameSelection | null) {
  return a?.gameId === b?.gameId && a?.installmentId === b?.installmentId;
}

export function sameSessionOffer(a: QuestOffer, b: QuestOffer) {
  return a.id === b.id && sameGame(gameSelectionFor(a.game), gameSelectionFor(b.game));
}

export function gamesMatchingSessionFilter(filter: PlaySession["gameFilter"], games: readonly LibraryGame[]) {
  const choices = exactLibraryGames(games);
  return Array.isArray(filter)
    ? choices.filter((game) => filter.some((selection) => sameGame(selection, gameSelectionFor(game))))
    : choices;
}

export function sessionPoolPreferences(preferences: QuestPoolPreferences, session: PlaySession | null) {
  return session?.originIds === undefined ? preferences : { ...preferences, originIds: session.originIds };
}

export function sessionOfferPools(
  session: PlaySession, games: readonly LibraryGame[], preferences: QuestPoolPreferences, useLibrary = false,
) {
  const { gameFilter } = session;
  const available = gameFilter !== undefined ? gamesMatchingSessionFilter(gameFilter, games)
    : useLibrary ? games : questGamesForSelection(session.game, games);
  const pools = questOfferPools(session.moodIds, available, sessionPoolPreferences(preferences, session));
  return gameFilter === undefined || (Array.isArray(gameFilter) && gameFilter.length === 0)
    ? pools : { ...pools, inspiration: [], directed: [] };
}

export function createPlaySession(
  source: PlaySession["source"],
  game: GameSelection | null,
  moodIds: PlaySession["moodIds"] = [],
): PlaySession {
  return {
    source,
    game,
    visitedGames: game ? [game] : [],
    moodIds,
    lastQuest: null,
    completedQuestIds: [],
    skippedQuestIds: [],
    consecutiveSkips: 0,
  };
}

export function playSessionForOffer(state: QuestState, offer: QuestOffer) {
  const game = gameSelectionFor(offer.game);
  const previous = state.playSession;
  if (previous) {
    if (sameGame(previous.game, game)) return previous;
    const visitedGames = game
      ? [game, ...previous.visitedGames.filter((entry) => !sameGame(entry, game))].slice(0, SESSION_GAME_LIMIT)
      : previous.visitedGames;
    return { ...previous, game, visitedGames, lastQuest: null, consecutiveSkips: 0 };
  }
  const session = createPlaySession(
    state.gameSelection ? "game" : "mood",
    game,
    state.selectedMoodId ? [state.selectedMoodId] : [],
  );
  return state.selectedMoodId
    ? { ...session, skippedQuestIds: state.skippedOffersByMoodId[state.selectedMoodId] ?? [] }
    : session;
}

export function advancePlaySession(
  session: PlaySession, offer: QuestOffer, result: "complete" | "skip",
): PlaySession {
  if (result === "skip") {
    return {
      ...session,
      skippedQuestIds: [...new Set([...session.skippedQuestIds, offer.questId])],
      consecutiveSkips: session.consecutiveSkips + 1,
    };
  }
  return {
    ...session,
    lastQuest: offer,
    completedQuestIds: [...new Set([...session.completedQuestIds, offer.questId])],
    consecutiveSkips: 0,
  };
}

export function updateSessionGame(session: PlaySession, game: GameSelection): PlaySession | null {
  if (sameGame(session.game, game)) return session;
  const visited = session.visitedGames.some((entry) => sameGame(entry, game));
  if (!visited && session.visitedGames.length >= SESSION_GAME_LIMIT) return null;
  return {
    ...session,
    game,
    visitedGames: visited ? session.visitedGames : [...session.visitedGames, game],
    lastQuest: session.game ? null : session.lastQuest,
    consecutiveSkips: 0,
  };
}

function playCandidates(
  state: QuestState,
  session: PlaySession,
  games: readonly LibraryGame[],
  keep: readonly QuestOffer[],
) {
  const scoped = session.gameFilter !== undefined;
  const pools = sessionOfferPools(session, games, state.poolPreferences);
  const excluded = questExclusions(state);
  for (const id of [...session.completedQuestIds, ...session.skippedQuestIds]) excluded.add(id);
  const open = [...pools.inspiration, ...pools.directed];
  const candidates = scoped ? [...pools.bound, ...open] : session.game ? pools.bound : open;
  const keptOffers = new Map(keep.map((offer) => [offer.questId, offer]));
  const distinctOffers = new Map<string, QuestOffer>();
  for (const candidate of candidates) {
    if (excluded.has(candidate.questId)) continue;
    const game = gameSelectionFor(candidate.game);
    const key = scoped ? JSON.stringify([candidate.questId, game]) : candidate.questId;
    const kept = keptOffers.get(candidate.questId);
    const savedMood = kept && sameGame(gameSelectionFor(kept.game), game) ? kept.moodId : undefined;
    const preferredMood = savedMood ?? session.lastQuest?.moodId;
    const changesGame = Boolean(session.game || session.lastQuest) && !sameGame(game, session.game);
    if (!distinctOffers.has(key) || preferredMood === candidate.moodId) {
      distinctOffers.set(key, changesGame ? { ...candidate, sessionAlternative: true } : candidate);
    }
  }
  return [...distinctOffers.values()];
}

const isTimed = (offer: QuestOffer) =>
  ["countdown", "speedrun"].includes(QUEST_CORES_BY_ID[offer.questId].type);

function offerContexts(offer: QuestOffer) {
  const definition = QUEST_CORES_BY_ID[offer.questId];
  const game = offer.game;
  return game?.source === "curated" && !definition.curated
    ? flexibleGameContexts(game.id, offer.questId, game.installmentId ? [game.installmentId] : game.installmentIds ?? [])
    : definition.experience.contexts;
}

function fitModes(previous: QuestOffer, option: QuestOffer, preferences: QuestPoolPreferences) {
  const previousContexts = offerContexts(previous).filter((context) => matchesPoolContext(context, preferences));
  return offerContexts(option).some((context) =>
    matchesPoolContext(context, preferences)
    && previousContexts.some((previousContext) => context.people === previousContext.people
      && context.connection === previousContext.connection
      && context.participation === previousContext.participation
      && context.formation === previousContext.formation
      && (!context.mode || !previousContext.mode || context.mode === previousContext.mode)));
}

// Some older records put setup and rules in activities. They do not connect quests.
const nonActivityTags = new Set<QuestTagId>([
  "current-save", "first-play", "new-approach", "replay", "free-roam", "on-foot",
  "no-fast-travel", "no-timer", "full-match", "one-round", "two-rounds", "three-attempts", "one-life",
  "no-hints", "no-detection", "no-kills", "one-weapon", "no-healing", "time-trial",
  "co-op", "local-play", "vs-bots",
]);

const FIT = {
  none: 0,
  mood: 1,
  activity: 2,
  area: 3,
  followUp: 4,
} as const;

function sessionFit(anchor: QuestOffer | null, offer: QuestOffer, preferences: QuestPoolPreferences) {
  if (!anchor || !sameGame(gameSelectionFor(anchor.game), gameSelectionFor(offer.game))
    || !fitModes(anchor, offer, preferences)) return FIT.none;
  const before = QUEST_CORES_BY_ID[anchor.questId].experience;
  const after = QUEST_CORES_BY_ID[offer.questId].experience;
  if (before.followUpQuestIds?.includes(offer.questId)) return FIT.followUp;
  if (isTimed(anchor) !== isTimed(offer)) return FIT.none;
  if (before.sessionArea && after.sessionArea) return before.sessionArea === after.sessionArea ? FIT.area : FIT.none;
  if (after.activities.some((activity) => !nonActivityTags.has(activity) && before.activities.includes(activity))) return FIT.activity;
  return anchor.moodId === offer.moodId ? FIT.mood : FIT.none;
}

export function isSessionChangeOfPace(offer: QuestOffer, session: PlaySession | null, preferences: QuestPoolPreferences) {
  return offer.sessionAlternative === true || Boolean(session?.lastQuest
    && sessionFit(session.lastQuest, offer, preferences) === FIT.none);
}

type DeckOptions = {
  keep?: readonly QuestOffer[];
  avoid?: ReadonlySet<string>;
  shuffle?: boolean;
  skipPreference?: QuestSkipPreference;
  previousOffer?: QuestOffer;
};

function playOffers(
  state: QuestState,
  session: PlaySession,
  games: readonly LibraryGame[],
  random: () => number,
  options: DeckOptions = {},
): QuestOffer[] {
  const { keep = [], avoid, shuffle, skipPreference, previousOffer } = options;
  const anchor = session.lastQuest;
  const candidates = playCandidates(state, session, games, keep);
  const result: QuestOffer[] = [];
  const families = new Set<string>();
  const used = new Set<string>();

  function add(candidate: QuestOffer) {
    result.push(candidate);
    used.add(candidate.questId);
    families.add(QUEST_CORES_BY_ID[candidate.questId].experience.family);
  }

  for (const offer of keep) {
    if (offer.sessionAlternative && session.gameFilter === undefined) continue;
    const candidate = candidates.find((candidate) => candidate.questId === offer.questId
      && sameGame(gameSelectionFor(candidate.game), gameSelectionFor(offer.game)));
    if (candidate && !used.has(candidate.questId)) {
      add(candidate);
      if (result.length === QUEST_OFFER_COUNT) return result;
    }
  }

  const ranked = candidates.filter((candidate) => !used.has(candidate.questId))
    .map((offer) => {
      const quest = QUEST_CORES_BY_ID[offer.questId];
      const fit = sessionFit(anchor, offer, state.poolPreferences);
      const similarToSkip = skipPreference === "different" && previousOffer
        && sessionFit(previousOffer, offer, state.poolPreferences) >= FIT.activity;
      const short = quest.suggestedDurationMinutes <= 5 && !isTimed(offer);
      const setup = quest.experience.prerequisites.filter((condition) => condition.critical).length;
      let score = quest.curated ? 1 : 0;
      if (!anchor) {
        const gentle = ["low-energy", "overwhelmed", "relax"].includes(offer.moodId);
        score += (short ? 12 : 0) + (gentle ? 6 : 0) - setup * 2 - (isTimed(offer) ? 10 : 0);
      }
      if (skipPreference === "easier") {
        score += (short ? 28 : 0) - setup * 6 - quest.suggestedDurationMinutes * 2;
      }
      return {
        offer, fit, score, tie: random(),
        gameSwitch: Boolean(anchor && offer.sessionAlternative),
        similarToSkip: Boolean(similarToSkip),
        inPreviousHand: Boolean(avoid?.has(offer.questId)),
        family: quest.experience.family,
        game: gameSelectionFor(offer.game),
      };
    });

  const preferDistinctGames = !anchor && session.gameFilter !== undefined;
  while (result.length < QUEST_OFFER_COUNT) {
    // Keep a continuation available even when shuffling a narrow pool.
    const refreshFirst = shuffle && (result.length > 0 || !ranked.some(({ fit }) => fit > FIT.none));
    const repeatsGame = (selection: GameSelection | null) => result.some(({ game }) =>
      sameGame(selection, gameSelectionFor(game)));
    const [best] = ranked.filter(({ offer }) => !used.has(offer.questId)).sort((a, b) =>
      (refreshFirst ? Number(a.inPreviousHand) - Number(b.inPreviousHand) : 0)
      || Number(a.gameSwitch) - Number(b.gameSwitch)
      || Number(a.similarToSkip) - Number(b.similarToSkip)
      || Number(b.fit > FIT.none) - Number(a.fit > FIT.none)
      || Number(a.inPreviousHand) - Number(b.inPreviousHand)
      || (skipPreference ? 0 : Number(b.fit === FIT.followUp) - Number(a.fit === FIT.followUp))
      || Number(families.has(a.family)) - Number(families.has(b.family))
      || (preferDistinctGames ? Number(repeatsGame(a.game)) - Number(repeatsGame(b.game)) : 0)
      || (skipPreference === "easier" ? 0 : b.fit - a.fit)
      || b.score - a.score || a.tie - b.tie);
    if (!best) break;
    const { offer } = best;
    add(offer);
  }
  return result;
}

function drawQuest(offers: readonly QuestOffer[], random: () => number) {
  function pick<T>(items: readonly T[]): T | undefined {
    const draw = Math.max(0, Math.min(1, random())) || 0;
    return items[Math.min(items.length - 1, Math.floor(draw * items.length))];
  }

  const identities = new Map<string, QuestOffer[]>();
  for (const offer of offers) {
    const group = identities.get(offer.questId) ?? [];
    if (!group.some((candidate) => sameGame(gameSelectionFor(candidate.game), gameSelectionFor(offer.game)))) {
      group.push(offer);
      identities.set(offer.questId, group);
    }
  }
  const quest = pick([...identities.values()]);
  return quest ? pick(quest) : undefined;
}

function randomCandidates(state: QuestState, games: readonly LibraryGame[], session: PlaySession) {
  const pools = sessionOfferPools(session, games, state.poolPreferences, true);
  const excluded = questExclusions(state);
  return {
    named: pools.bound.filter((offer) => !excluded.has(offer.questId)),
    open: [...pools.inspiration, ...pools.directed].filter((offer) => !excluded.has(offer.questId)),
  };
}

export function isSurpriseHand(session: PlaySession | null) {
  return session?.source === "random" && !session.game && !session.lastQuest;
}

function dealSurpriseHand(
  state: QuestState, session: PlaySession, games: readonly LibraryGame[],
  random: () => number, options?: DeckOptions,
): QuestOffer[] {
  const pools = randomCandidates(state, games, session);
  const history = new Set([...session.completedQuestIds, ...session.skippedQuestIds]);
  const used = new Set<string>();
  const candidates = [...pools.named, ...pools.open];
  const limit = QUEST_OFFER_COUNT;
  const hand: QuestOffer[] = [];
  const families = new Set<string>();
  const moods = new Set<QuestOffer["moodId"]>();

  function add(offer: QuestOffer) {
    hand.push(offer);
    used.add(offer.questId);
    families.add(QUEST_CORES_BY_ID[offer.questId].experience.family);
    moods.add(offer.moodId);
  }

  // Refreshes and reloads keep viable cards. Only a deliberate shuffle rerolls the hand.
  for (const offer of options?.keep ?? []) {
    if (hand.length >= limit) break;
    const valid = candidates.find((candidate) => sameSessionOffer(candidate, offer));
    if (valid && !history.has(valid.questId) && !used.has(valid.questId)) add(valid);
  }
  if (hand.length >= limit) return hand;

  const ranked = candidates.map((offer) => ({ offer, tie: random() }));
  function score(offer: QuestOffer, slot: number) {
    const quest = QUEST_CORES_BY_ID[offer.questId];
    const short = quest.suggestedDurationMinutes <= 5 && !isTimed(offer);
    const setup = quest.experience.prerequisites.filter((condition) => condition.critical).length;
    const changeOfPace = offer.moodId === "explore" || offer.moodId === "curious" || offer.moodId === "create";
    const challenge = offer.moodId === "challenge" || quest.type === "challenge" || isTimed(offer);
    const lane = slot === 0
      ? (short ? 24 : 0) - Math.min(20, quest.suggestedDurationMinutes) / 2 - setup * 5
      : slot === 1 ? (changeOfPace ? 24 : 0) - setup * 2
      : (challenge ? 24 : 0) + (isTimed(offer) ? 4 : 0);
    return lane + (offer.game ? 14 : 0) - (families.has(quest.experience.family) ? 18 : 0)
      - (moods.has(offer.moodId) ? 4 : 0);
  }

  while (hand.length < limit) {
    const remaining = ranked.filter(({ offer }) => !used.has(offer.questId));
    if (!remaining.length) break;
    const unseen = remaining.filter(({ offer }) => !history.has(offer.questId));
    const eligible = unseen.length ? unseen : remaining;
    const fresh = eligible.filter(({ offer }) => !options?.avoid?.has(offer.questId)
      && options?.previousOffer?.questId !== offer.questId);
    const pool = fresh.length ? fresh : eligible;
    const otherGames = session.gameFilter !== undefined && hand.length
      ? pool.filter(({ offer }) => hand.every((previous) =>
        !sameGame(gameSelectionFor(offer.game), gameSelectionFor(previous.game))))
      : [];
    const kept = !unseen.length && pool.find(({ offer }) =>
      options?.keep?.some((saved) => sameSessionOffer(saved, offer)));
    const slot = hand.length;
    const best = kept || (otherGames.length ? otherGames : pool)
      .reduce((a, b) => score(b.offer, slot) + b.tie * 8 > score(a.offer, slot) + a.tie * 8 ? b : a);
    add(best.offer);
  }
  return hand;
}

export function sessionDeck(
  state: QuestState, session: PlaySession, games: readonly LibraryGame[],
  random: () => number, options?: DeckOptions,
): QuestOffer[] {
  if (isSurpriseHand(session)) return dealSurpriseHand(state, session, games, random, options);
  const limit = QUEST_OFFER_COUNT;
  const hand = playOffers(state, session, games, random, options);
  if (hand.length >= limit) return hand;

  const history = new Set([...session.skippedQuestIds, ...session.completedQuestIds]);
  const used = new Set(hand.map((offer) => offer.questId));
  const candidates = session.gameFilter === undefined ? randomCandidates(state, games, session) : null;
  const alternatives = candidates ? [...candidates.named, ...candidates.open]
    .filter((offer) => !sameGame(gameSelectionFor(offer.game), session.game))
    .map((offer) => ({ ...offer, sessionAlternative: true as const })) : [];

  function fill(pool: readonly QuestOffer[], avoid?: ReadonlySet<string>) {
    while (hand.length < limit) {
      const available = pool.filter((offer) => !used.has(offer.questId));
      if (!available.length) break;
      const fresh = available.filter((offer) => !avoid?.has(offer.questId));
      const eligible = fresh.length ? fresh : available;
      const saved = options?.keep?.find((offer) => eligible.some((candidate) => sameSessionOffer(candidate, offer)));
      const kept = saved && eligible.find((candidate) => sameSessionOffer(candidate, saved));
      const inCurrentGame = eligible.filter((offer) => !offer.sessionAlternative);
      const continuations = inCurrentGame.filter((offer) => sessionFit(session.lastQuest, offer, state.poolPreferences) > FIT.none);
      const named = eligible.filter((offer) => offer.game);
      const preferred = [continuations, inCurrentGame, named].find((choices) => choices.length) ?? eligible;
      const offer = kept ?? drawQuest(preferred, random);
      if (!offer) break;
      hand.push(offer);
      used.add(offer.questId);
    }
  }

  fill(alternatives.filter((offer) => !history.has(offer.questId)), options?.avoid);
  if (hand.length < limit) {
    // History is a preference when the filtered pool is thin. Permanent exclusions still apply.
    const sameGameReplay = playCandidates(state, {
      ...session, completedQuestIds: [], skippedQuestIds: [],
    }, games, options?.keep ?? []);
    const recent = new Set(options?.avoid);
    const lastQuest = options?.previousOffer ?? session.lastQuest;
    if (lastQuest) recent.add(lastQuest.questId);
    fill([...sameGameReplay, ...alternatives], recent);
  }
  return hand;
}

export function sessionOfferForQuest(session: Pick<QuestOffer, "questId" | "moodId" | "game" | "sessionAlternative">) {
  const offer = createQuestOffer(session.moodId, session.questId, session.game);
  return session.sessionAlternative ? { ...offer, sessionAlternative: true as const } : offer;
}
