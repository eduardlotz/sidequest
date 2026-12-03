import { QUEST_CORES_BY_ID } from "../../data/quests";
import { flexibleGameContexts } from "../../data/games/questCompatibility";
import type { GameReference } from "../../data/gameTypes";
import type { LibraryGame } from "../library/model";
import type {
  GameSelection, PlaySession, QuestOffer, QuestPoolPreferences, QuestSkipPreference, QuestState,
} from "./model";
import { QUEST_OFFER_COUNT } from "./model";
import { matchesPoolContext } from "./pool";
import { questExclusions } from "./progress";
import {
  createQuestOffer, questGamesForSelection, questOfferPools,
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
  if (offer.sessionAlternative) {
    return createPlaySession("random", gameSelectionFor(offer.game), state.playSession?.moodIds);
  }
  const game = gameSelectionFor(offer.game) ?? state.gameSelection;
  if (state.playSession) {
    return !state.playSession.game && game
      ? updateSessionGame(state.playSession, game) ?? state.playSession
      : state.playSession;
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
  const pools = questOfferPools(session.moodIds, questGamesForSelection(session.game, games), state.poolPreferences);
  const excluded = questExclusions(state);
  for (const id of [...session.completedQuestIds, ...session.skippedQuestIds]) excluded.add(id);
  const candidates = session.game ? pools.bound : [...pools.inspiration, ...pools.directed];
  const keptByQuest = new Map(keep.filter((offer) => !offer.sessionAlternative)
    .map((offer) => [offer.questId, offer]));
  const byQuest = new Map<string, QuestOffer>();
  for (const candidate of candidates) {
    if (excluded.has(candidate.questId)) continue;
    if (!byQuest.has(candidate.questId) || keptByQuest.get(candidate.questId)?.moodId === candidate.moodId) {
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

function fitModes(previous: QuestOffer, option: QuestOffer, preferences: QuestPoolPreferences) {
  const previousContexts = offerContexts(previous).filter((context) => matchesPoolContext(context, preferences));
  return offerContexts(option).some((context) =>
    matchesPoolContext(context, preferences)
    && previousContexts.some((previousContext) => context.people === previousContext.people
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
  const { keep = [], avoid, skipPreference, previousOffer, limit = QUEST_OFFER_COUNT } = options;
  const anchor = previousOffer ?? session.lastQuest;
  const previous = anchor ? QUEST_CORES_BY_ID[anchor.questId] : undefined;
  const candidates = playCandidates(state, session, games, keep);
  const sameGameAnchor = anchor && sameGame(gameSelectionFor(anchor.game), session.game)
    ? anchor : undefined;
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
      const sameMode = !sameGameAnchor || fitModes(sameGameAnchor, offer, state.poolPreferences);
      let score = 0;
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
      return { offer, sameMode, score, tie: random() };
    })
    .sort((a, b) => Number(b.sameMode) - Number(a.sameMode) || b.score - a.score || a.tie - b.tie);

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

function randomCandidates(state: QuestState, games: readonly LibraryGame[], moodIds: PlaySession["moodIds"] = []) {
  const pools = questOfferPools(moodIds, games, state.poolPreferences);
  const excluded = questExclusions(state);
  return {
    named: pools.bound.filter((offer) => !excluded.has(offer.questId)),
    open: [...pools.inspiration, ...pools.directed].filter((offer) => !excluded.has(offer.questId)),
  };
}

export function isSurpriseHand(session: PlaySession | null) {
  return session?.source === "random" && !session.game && !session.lastQuest;
}

type DeckOptions = Parameters<typeof playOffers>[4];

function dealSurpriseHand(
  state: QuestState, session: PlaySession, games: readonly LibraryGame[],
  random: () => number, options?: DeckOptions,
): QuestOffer[] {
  const pools = randomCandidates(state, games, session.moodIds);
  const history = new Set([...session.completedQuestIds, ...session.skippedQuestIds]);
  const used = new Set<string>();
  const candidates = [...pools.named, ...pools.open];
  const limit = options?.limit ?? QUEST_OFFER_COUNT;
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
    const kept = !unseen.length && pool.find(({ offer }) =>
      options?.keep?.some((saved) => sameSessionOffer(saved, offer)));
    const slot = hand.length;
    const best = kept || pool.reduce((a, b) => score(b.offer, slot) + b.tie * 8 > score(a.offer, slot) + a.tie * 8 ? b : a);
    add(best.offer);
  }
  return hand;
}

export function sessionDeck(
  state: QuestState, session: PlaySession, games: readonly LibraryGame[],
  random: () => number, options?: DeckOptions,
): QuestOffer[] {
  if (isSurpriseHand(session)) return dealSurpriseHand(state, session, games, random, options);
  const limit = options?.limit ?? QUEST_OFFER_COUNT;
  const hand = playOffers(state, session, games, random, options);
  if (hand.length >= limit) return hand;

  const history = new Set([...session.skippedQuestIds, ...session.completedQuestIds]);
  const used = new Set(hand.map((offer) => offer.questId));
  const candidates = randomCandidates(state, games, session.moodIds);
  const alternatives = [...candidates.named, ...candidates.open]
    .filter((offer) => !sameGame(gameSelectionFor(offer.game), session.game))
    .map((offer) => ({ ...offer, sessionAlternative: true as const }));

  function fill(pool: readonly QuestOffer[], avoid?: ReadonlySet<string>) {
    while (hand.length < limit) {
      const available = pool.filter((offer) => !used.has(offer.questId));
      if (!available.length) break;
      const fresh = available.filter((offer) => !avoid?.has(offer.questId));
      const eligible = fresh.length ? fresh : available;
      const saved = options?.keep?.find((offer) => eligible.some((candidate) => sameSessionOffer(candidate, offer)));
      const kept = saved && eligible.find((candidate) => sameSessionOffer(candidate, saved));
      const inCurrentGame = eligible.filter((offer) => !offer.sessionAlternative);
      const named = eligible.filter((offer) => offer.game);
      const offer = kept ?? drawQuest(inCurrentGame.length ? inCurrentGame : named.length ? named : eligible, random);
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
