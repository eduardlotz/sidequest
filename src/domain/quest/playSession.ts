import { QUEST_CORES_BY_ID } from "../../data/quests";
import { flexibleGameContexts } from "../../data/games/questCompatibility";
import type { GameReference } from "../../data/gameTypes";
import type { LibraryGame } from "../library/model";
import type {
  GameSelection, PlaySession, QuestOffer, QuestSkipPreference, QuestState,
} from "./model";
import { questExclusions } from "./progress";
import {
  createQuestOffer, experienceKey, questGamesForSelection, questOfferPools,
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

export function createPlaySession(
  source: PlaySession["source"],
  game: GameSelection | null,
  moodId: PlaySession["moodId"],
): PlaySession {
  return {
    source,
    game,
    visitedGames: game ? [game] : [],
    moodId,
    lastQuest: null,
    completedQuestIds: [],
    skippedQuestIds: [],
    consecutiveSkips: 0,
  };
}

export function playSessionForOffer(state: QuestState, offer: QuestOffer) {
  if (offer.sessionAlternative) return createPlaySession("random", gameSelectionFor(offer.game), null);
  const game = gameSelectionFor(offer.game) ?? state.gameSelection;
  if (state.playSession) {
    return !state.playSession.game && game
      ? updateSessionGame(state.playSession, game) ?? state.playSession
      : state.playSession;
  }
  const session = createPlaySession(state.gameSelection ? "game" : "mood", game, state.selectedMoodId);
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

function playCandidates(state: QuestState, session: PlaySession, games: readonly LibraryGame[]) {
  const pools = questOfferPools(null, questGamesForSelection(session.game, games), state.poolPreferences);
  const excluded = questExclusions(state);
  for (const id of [...session.completedQuestIds, ...session.skippedQuestIds]) excluded.add(id);
  const candidates = session.game ? pools.bound
    : session.lastQuest ? [] : [...pools.inspiration, ...pools.directed];
  const byQuest = new Map<string, QuestOffer>();
  for (const candidate of candidates) {
    if (excluded.has(candidate.questId)) continue;
    if (!byQuest.has(candidate.questId) || candidate.moodId === session.moodId) {
      byQuest.set(candidate.questId, candidate);
    }
  }
  return [...byQuest.values()];
}

const isTimed = (offer: QuestOffer) =>
  ["countdown", "speedrun"].includes(QUEST_CORES_BY_ID[offer.questId].type);

function offerContexts(offer: QuestOffer) {
  const definition = QUEST_CORES_BY_ID[offer.questId];
  const game = offer.game;
  return game?.source === "curated" && !definition.curated
    ? flexibleGameContexts(game.id, offer.questId, game.installmentIds ?? [])
    : definition.experience.contexts;
}

function fitModes(previous: QuestOffer, option: QuestOffer) {
  const previousContexts = offerContexts(previous);
  return offerContexts(option).some((context) =>
    previousContexts.some((previousContext) => context.people === previousContext.people
      && context.connection === previousContext.connection
      && (!context.mode || !previousContext.mode || context.mode === previousContext.mode)));
}

export function playOffers(
  state: QuestState,
  session: PlaySession,
  games: readonly LibraryGame[],
  random: () => number,
  options: {
    keep?: readonly QuestOffer[];
    avoid?: ReadonlySet<string>;
    skipPreference?: QuestSkipPreference;
    previousOffer?: QuestOffer;
    limit?: number;
  } = {},
): QuestOffer[] {
  const { keep = [], avoid, skipPreference, previousOffer, limit = 3 } = options;
  const anchor = previousOffer ?? session.lastQuest;
  const previous = anchor ? QUEST_CORES_BY_ID[anchor.questId] : undefined;
  const candidates = playCandidates(state, session, games).filter((candidate) =>
    !anchor || !sameGame(gameSelectionFor(anchor.game), session.game) || fitModes(anchor, candidate));
  const result: QuestOffer[] = [];
  const families = new Set<string>();

  function add(candidate: QuestOffer) {
    result.push(candidate);
    families.add(QUEST_CORES_BY_ID[candidate.questId].experience.family);
  }

  for (const offer of keep) {
    if (offer.sessionAlternative) continue;
    const candidate = candidates.find((candidate) => candidate.questId === offer.questId
      && sameGame(gameSelectionFor(candidate.game), gameSelectionFor(offer.game)));
    if (candidate && result.length < limit && !result.some((item) => item.questId === candidate.questId)) {
      add(candidate);
    }
  }

  if (result.length >= limit) return result;

  const ranked = candidates.filter((candidate) => !result.some((item) => item.questId === candidate.questId))
    .map((offer) => {
      const quest = QUEST_CORES_BY_ID[offer.questId];
      const { sessionArea, activities } = quest.experience;
      const sharedActivity = activities.some((activity) => previous?.experience.activities.includes(activity));
      const sameArea = Boolean(sessionArea && sessionArea === previous?.experience.sessionArea);
      const short = quest.suggestedDurationMinutes <= 5 && !isTimed(offer);
      const setup = quest.experience.prerequisites.filter((condition) => condition.critical).length;
      const opening = !previous;
      let score = offer.moodId === session.moodId ? 5 : 0;
      if (previous?.experience.followUpQuestIds?.includes(offer.questId)) score += 24;
      if (sameArea) score += 12;
      if (sharedActivity) score += 8;
      if (quest.curated) score += 1;
      if (opening) {
        const gentle = quest.moodIds.some((mood) => ["low-energy", "overwhelmed", "relax"].includes(mood));
        score += (short ? 12 : 0) + (gentle ? 6 : 0) - setup * 2 - (isTimed(offer) ? 10 : 0);
      }
      if (skipPreference === "easier") {
        score += (short ? 28 : 0) - setup * 6 - quest.suggestedDurationMinutes * 2;
      }
      if (skipPreference === "different" && !sharedActivity) score += sameArea ? 48 : 55;
      return { offer, score, tie: random() };
    })
    .sort((a, b) => b.score - a.score || a.tie - b.tie);

  while (result.length < limit && ranked.length) {
    const differentFamily = ({ offer }: (typeof ranked)[number]) =>
      !families.has(QUEST_CORES_BY_ID[offer.questId].experience.family);
    const fresh = avoid ? ranked.findIndex((entry) => !avoid.has(entry.offer.questId) && differentFamily(entry)) : -1;
    const fallbackFresh = avoid && fresh < 0 ? ranked.findIndex(({ offer }) => !avoid.has(offer.questId)) : -1;
    const distinct = ranked.findIndex(differentFamily);
    const index = [fresh, fallbackFresh, distinct, 0].find((candidate) => candidate >= 0)!;
    const [{ offer }] = ranked.splice(index, 1);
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

function randomCandidates(state: QuestState, games: readonly LibraryGame[]) {
  const pools = questOfferPools(null, games, state.poolPreferences);
  const excluded = questExclusions(state);
  return {
    named: pools.bound.filter((offer) => !excluded.has(offer.questId)),
    open: [...pools.inspiration, ...pools.directed].filter((offer) => !excluded.has(offer.questId)),
  };
}

export function randomQuestOffer(state: QuestState, games: readonly LibraryGame[], random: () => number) {
  const candidates = randomCandidates(state, games);
  const named = candidates.named;
  const byGame = new Map<string, QuestOffer[]>();
  for (const offer of named) {
    const key = offer.game!.installmentId ?? offer.game!.id;
    const group = byGame.get(key) ?? [];
    group.push(offer);
    byGame.set(key, group);
  }
  const deep = named.filter((offer) => {
    const group = byGame.get(offer.game!.installmentId ?? offer.game!.id)!;
    return new Set(group.filter((item) => fitModes(offer, item)).map((item) => experienceKey(item.questId))).size >= 3;
  });
  return drawQuest(deep.length ? deep : named.length ? named : candidates.open, random);
}

type DeckOptions = Parameters<typeof playOffers>[4];

export function sessionDeck(
  state: QuestState, session: PlaySession, games: readonly LibraryGame[],
  random: () => number, options?: DeckOptions,
): QuestOffer[] {
  const sameGameOffers = playOffers(state, session, games, random, options);
  if (sameGameOffers.length >= 3) return sameGameOffers;

  const used = new Set([
    ...session.skippedQuestIds, ...session.completedQuestIds,
    ...sameGameOffers.map((offer) => offer.questId),
  ]);
  const candidates = randomCandidates(state, games);
  const alternatives = [...candidates.named, ...candidates.open].filter((offer) =>
    !used.has(offer.questId) && !sameGame(gameSelectionFor(offer.game), session.game));
  const kept = options?.keep?.find((offer) => offer.sessionAlternative
    && alternatives.some((candidate) => sameSessionOffer(candidate, offer)));
  const fresh = alternatives.filter((offer) => !options?.avoid?.has(offer.questId));
  const eligible = fresh.length ? fresh : alternatives;
  const named = eligible.filter((offer) => offer.game);
  const alternative = kept ?? drawQuest(named.length ? named : eligible, random);
  if (alternative) sameGameOffers.push({ ...alternative, sessionAlternative: true });
  return sameGameOffers;
}

export function sessionOfferForQuest(session: Pick<QuestOffer, "questId" | "moodId" | "game" | "sessionAlternative">) {
  const offer = createQuestOffer(session.moodId, session.questId, session.game);
  return session.sessionAlternative ? { ...offer, sessionAlternative: true as const } : offer;
}
