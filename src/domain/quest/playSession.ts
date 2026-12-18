import { allowsSavedGames, guideGames, guidePath, matchesGuide } from "./guidance";
import { QUEST_CORES_BY_ID } from "../../data/quests";
import { flexibleGameContexts } from "../../data/games/questCompatibility";
import type { GameReference } from "../../data/gameTypes";
import { isSessionActivity, type QuestActivityId } from "../../data/questTraits";
import type { LibraryGame } from "../library/model";
import type {
  GameSelection, PlaySession, QuestOffer, QuestPoolPreferences, QuestState,
} from "./model";
import { QUEST_OFFER_COUNT } from "./model";
import { matchesPoolContext } from "./pool";
import { questExclusions } from "./progress";
import {
  createQuestOffer, exactLibraryGames, handWeight, questGamesForSelection, questOfferPools, safeAdd, sampleWithoutReplacement,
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

// Only completing a quest moves past the opener. Skips, edits to filters and
// shuffles retain the choice. Switching games can clear lastQuest mid-session.
function pastStarter(session: PlaySession) {
  return Boolean(session.guide && session.guide.choice !== "game" && session.completedQuestIds.length);
}

export function sessionOfferPools(
  session: PlaySession, games: readonly LibraryGame[], preferences: QuestPoolPreferences, useLibrary = false,
) {
  const { gameFilter, guide } = session;
  const scopedGames = guideGames(session, games);
  const allowLibrary = guide ? allowsSavedGames(guide.choice) && !session.game : useLibrary;
  const available = gameFilter !== undefined ? gamesMatchingSessionFilter(gameFilter, scopedGames)
    : allowLibrary ? scopedGames : questGamesForSelection(session.game, scopedGames);
  const pools = questOfferPools(session.moodIds, available, sessionPoolPreferences(preferences, session));
  const boundOnly = gameFilter !== undefined
    ? gameFilter === "all" || gameFilter.length > 0
    : guide?.choice === "game" || Boolean(guide && session.game);
  if (!guide) return boundOnly ? { ...pools, inspiration: [], directed: [] } : pools;
  const continuing = pastStarter(session);
  const matches = (offer: QuestOffer) => {
    if (!continuing) return matchesGuide(guide.choice, offer);
    // A session already underway doesn't need another prompt to choose a title.
    const { intent, starters } = QUEST_CORES_BY_ID[offer.questId].experience;
    if (intent === "game-hunt") return false;
    // Unbound discovery-only copy asks the player to choose or reopen a title.
    // The bound version can still be useful inside an explicitly chosen game.
    if (!offer.game && starters?.length && starters.every(id => !allowsSavedGames(id))) return false;
    if (guide.choice === "together" && !offerContexts(offer).every(c => c.people === "others")) return false;
    return true;
  };
  return {
    bound: pools.bound.filter(matches),
    curated: pools.curated.filter(matches),
    inspiration: boundOnly ? [] : pools.inspiration.filter(matches),
    directed: boundOnly ? [] : pools.directed.filter(matches),
  };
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
    shuffleCountsByQuestId: {},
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
  includeHistory = false,
) {
  const scoped = session.gameFilter !== undefined;
  const moodStart = session.source === "mood" && !session.game && !session.lastQuest;
  const pools = sessionOfferPools(session, games, state.poolPreferences, moodStart);
  const excluded = questExclusions(state);
  if (!includeHistory) {
    for (const id of session.completedQuestIds) excluded.add(id);
    for (const id of session.skippedQuestIds) excluded.add(id);
  }
  const open = [...pools.inspiration, ...pools.directed];
  const candidates = scoped || moodStart ? [...pools.bound, ...open] : session.game ? pools.bound : open;
  // Keep the eligible mood variants until dealing, then use each quest ID only once.
  return candidates.filter(({ questId }) => !excluded.has(questId)).map((offer) => {
    const changesGame = Boolean(session.game || session.lastQuest)
      && !sameGame(gameSelectionFor(offer.game), session.game);
    return changesGame ? { ...offer, sessionAlternative: true as const } : offer;
  });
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

// Keep the same people and setup when exact formation or mode differs.
// Only an exact match can earn a continuation slot.
const MODE = { different: 0, people: 1, connection: 2, exact: 3 } as const;

function modeFit(previous: QuestOffer, option: QuestOffer, preferences: QuestPoolPreferences) {
  let fit: number = MODE.different;
  for (const before of offerContexts(previous)) {
    if (!matchesPoolContext(before, preferences)) continue;
    for (const after of offerContexts(option)) {
      if (before.people !== after.people || !matchesPoolContext(after, preferences)) continue;
      fit = Math.max(fit, MODE.people);
      if (before.connection !== after.connection || before.participation !== after.participation) continue;
      fit = MODE.connection;
      if (before.formation === after.formation && (!before.mode || !after.mode || before.mode === after.mode))
        return MODE.exact;
    }
  }
  return fit;
}

const FIT = {
  none: 0,
  activity: 1,
  area: 2,
  followUp: 3,
} as const;

function sessionFit(anchor: QuestOffer | null, offer: QuestOffer, preferences: QuestPoolPreferences,
  mode = anchor && modeFit(anchor, offer, preferences)) {
  if (!anchor || mode !== MODE.exact || !sameGame(gameSelectionFor(anchor.game), gameSelectionFor(offer.game)))
    return FIT.none;
  const before = QUEST_CORES_BY_ID[anchor.questId].experience;
  const after = QUEST_CORES_BY_ID[offer.questId].experience;
  if (before.followUpQuestIds?.includes(offer.questId)) return FIT.followUp;
  if (isTimed(anchor) !== isTimed(offer)) return FIT.none;
  if (before.sessionArea && after.sessionArea) return before.sessionArea === after.sessionArea ? FIT.area : FIT.none;
  if (after.activities.some((activity) => isSessionActivity(activity) && before.activities.includes(activity))) return FIT.activity;
  return FIT.none;
}

export function isSessionChangeOfPace(offer: QuestOffer, session: PlaySession | null, preferences: QuestPoolPreferences) {
  return offer.sessionAlternative === true || Boolean(session?.lastQuest
    && sessionFit(session.lastQuest, offer, preferences) === FIT.none);
}

type DeckOptions = {
  keep?: readonly QuestOffer[];
  avoid?: ReadonlySet<string>;
  shuffleCounts?: Readonly<PlaySession["shuffleCountsByQuestId"]>;
};

function leastShown<T>(
  candidates: T[], questId: (entry: T) => string, counts: DeckOptions["shuffleCounts"],
) {
  if (!counts || !candidates.length) return candidates;
  const shows = (entry: T) => counts[questId(entry)] ?? 0;
  const fewest = candidates.reduce((minimum, entry) => Math.min(minimum, shows(entry)), Infinity);
  return candidates.filter((entry) => shows(entry) === fewest);
}

const isSpecial = (questId: string) => QUEST_CORES_BY_ID[questId].rarity === "special";

function playOffers(
  state: QuestState,
  session: PlaySession,
  games: readonly LibraryGame[],
  random: () => number,
  options: DeckOptions = {},
): QuestOffer[] {
  const { keep = [], avoid, shuffleCounts } = options;
  const anchor = session.lastQuest;
  const candidates = playCandidates(state, session, games);
  const result: QuestOffer[] = [];
  const families = new Set<string>();
  const moods = new Set<QuestOffer["moodId"]>();
  const used = new Set<string>();
  const starter = pastStarter(session) ? session.guide?.choice : undefined;
  const continuationTarget = session.guide ? 2 : 1;
  const starterWeight = session.completedQuestIds.length === 1 ? 1.35
    : session.completedQuestIds.length === 2 ? 1.2 : 1.1;
  const choice = session.guide?.choice;
  const findingGame = choice && guidePath(choice) === "find" && !pastStarter(session);
  const spreadStarters = !pastStarter(session) && (choice === "find" || choice === "mix");
  const spreadTimers = choice === "timed" && !pastStarter(session);
  const covered = new Set<string>();
  const previousFamily = anchor && QUEST_CORES_BY_ID[anchor.questId].experience.family;
  let continuations = 0;

  function add(candidate: QuestOffer) {
    result.push(candidate);
    used.add(candidate.questId);
    const experience = QUEST_CORES_BY_ID[candidate.questId].experience;
    families.add(experience.family);
    if (spreadStarters) experience.starters?.forEach(id => covered.add(id));
    if (spreadTimers) covered.add(QUEST_CORES_BY_ID[candidate.questId].type);
    moods.add(candidate.moodId);
    if (sessionFit(anchor, candidate, state.poolPreferences) > FIT.none) continuations++;
  }

  for (const offer of keep) {
    if (offer.sessionAlternative && session.gameFilter === undefined) continue;
    const candidate = candidates.find((candidate) => sameSessionOffer(candidate, offer));
    if (candidate && !used.has(candidate.questId)) {
      add(candidate);
      if (result.length === QUEST_OFFER_COUNT) return result;
    }
  }

  const ties = new Map<string, number>();
  const ranked = candidates.filter((candidate) => !used.has(candidate.questId))
    .map((offer) => {
      const quest = QUEST_CORES_BY_ID[offer.questId];
      const mode = anchor ? modeFit(anchor, offer, state.poolPreferences) : MODE.different;
      const fit = sessionFit(anchor, offer, state.poolPreferences, mode);
      const gentle = ["low-energy", "overwhelmed", "relax"].includes(offer.moodId);
      const tie = ties.get(offer.questId) ?? random();
      ties.set(offer.questId, tie);
      return {
        offer, fit, tie, gentle, quest,
        starterMatch: starter && starter !== "mix" && starter !== "find" && matchesGuide(starter, offer),
        mode,
        gameSwitch: Boolean(anchor && offer.sessionAlternative),
        inPreviousHand: Boolean(avoid?.has(offer.questId)),
        family: quest.experience.family,
        game: gameSelectionFor(offer.game),
      };
    });

  const preferDistinctGames = !anchor && (session.gameFilter !== undefined || Boolean(session.guide));
  const previousHadSpecial = Boolean(avoid && [...avoid].some(isSpecial));
  while (result.length < QUEST_OFFER_COUNT) {
    const remaining = ranked.filter(({ offer }) => !used.has(offer.questId));
    // A shuffle walks the deck. A completion may instead unlock an authored
    // next step, even if it appeared earlier in the session.
    const fresh = remaining.filter(entry => !entry.inPreviousHand);
    const available = fresh.length ? fresh : remaining;
    const linked = anchor && !shuffleCounts && continuations < continuationTarget
      ? available.filter(entry => entry.fit === FIT.followUp) : [];
    const eligible = leastShown(linked.length ? linked : available, entry => entry.offer.questId,
      shuffleCounts ?? (session.guide ? session.shuffleCountsByQuestId : undefined));
    const needsContinuation = continuations < continuationTarget && eligible.some(({ fit }) => fit > FIT.none);
    // Without a title, an approachable invitation is a better fallback than
    // assuming a specific game system, unlock or advanced save.
    const preferOpen = anchor && !anchor.game && !needsContinuation;
    // Leave room for a title-picking prompt alongside playable suggestions.
    const wantSelector = findingGame && !result.some(card =>
      QUEST_CORES_BY_ID[card.questId].experience.intent === "game-hunt");
    const wantLibrary = !anchor && !session.game && session.source === "mood"
      && !result.some(card => card.game);
    const preferStandard = previousHadSpecial || result.some(({ questId }) => isSpecial(questId));
    const first = !anchor && !result.length;
    const weighted = eligible.map(entry => {
      const { quest, offer, family } = entry;
      const weight = handWeight(quest, result)
        * (first && entry.gentle ? 1.5 : 1)
        * (first && isTimed(offer) ? 0.4 : 1)
        * (entry.starterMatch ? starterWeight : 1)
        * (anchor?.moodId === offer.moodId ? 1.1 : 1)
        * (anchor && !anchor.game && entry.fit > FIT.none ? 2 : 1)
        * (family === previousFamily ? 0.35 : 1)
        * (quest.curated ? 1.5 : 1);
      // Prefer both timer formats within the least-shown candidates.
      const addsVariety = spreadTimers ? !covered.has(quest.type)
        : spreadStarters && quest.experience.starters?.some(id => guidePath(id) === choice && !covered.has(id));
      return {
        ...entry,
        approachable: preferOpen && quest.type === "inspiration"
          && !quest.experience.prerequisites.some(item => item.critical)
          ? (entry.fit > FIT.none ? 2 : 1) : 0,
        addsVariety: Boolean(addsVariety),
        repeatGame: preferDistinctGames && offer.game && result.some(card =>
          sameGame(entry.game, gameSelectionFor(card.game))),
        priority: -Math.log(1 - entry.tie) / weight,
      };
    });
    const [best] = weighted.sort((a, b) =>
      (needsContinuation ? Number(b.fit === FIT.followUp) - Number(a.fit === FIT.followUp) : 0)
      || (needsContinuation ? Number(b.fit > FIT.none) - Number(a.fit > FIT.none) : 0)
      || Number(a.gameSwitch) - Number(b.gameSwitch)
      || b.mode - a.mode
      || Number(families.has(a.family)) - Number(families.has(b.family))
      || (preferStandard ? Number(isSpecial(a.offer.questId)) - Number(isSpecial(b.offer.questId)) : 0)
      || (needsContinuation ? b.fit - a.fit : 0)
      || b.approachable - a.approachable
      || (wantSelector ? Number(b.quest.experience.intent === "game-hunt") - Number(a.quest.experience.intent === "game-hunt") : 0)
      || Number(b.addsVariety) - Number(a.addsVariety)
      || (wantLibrary ? Number(Boolean(b.game)) - Number(Boolean(a.game)) : 0)
      || Number(a.repeatGame) - Number(b.repeatGame)
      || Number(moods.has(a.offer.moodId)) - Number(moods.has(b.offer.moodId))
      || a.priority - b.priority);
    if (!best) break;
    const { offer } = best;
    add(offer);
  }

  // An early card may be the only quest with an unused mood. Rebalance its
  // label after the deal while keeping saved cards and the session follow-up.
  for (const [index, offer] of result.entries()) {
    if (result.every((card, slot) => slot === index || card.moodId !== offer.moodId)) continue;
    const game = gameSelectionFor(offer.game);
    const variant = ranked.find((entry) => entry.offer.questId === offer.questId
      && sameGame(entry.game, game) && !moods.has(entry.offer.moodId));
    // Starter membership and continuation fit belong to the quest, not its mood variant.
    if (!variant) continue;
    result[index] = variant.offer;
    moods.add(variant.offer.moodId);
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
    const eligible = leastShown(unseen.length ? unseen : remaining, ({ offer }) => offer.questId, options?.shuffleCounts);
    const fresh = eligible.filter(({ offer }) => !options?.avoid?.has(offer.questId));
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
      const leastSeen = leastShown(available, ({ questId }) => questId, options?.shuffleCounts);
      const fresh = leastSeen.filter((offer) => !avoid?.has(offer.questId));
      const eligible = fresh.length ? fresh : leastSeen;
      const saved = options?.keep?.find((offer) => eligible.some((candidate) => sameSessionOffer(candidate, offer)));
      const kept = saved && eligible.find((candidate) => sameSessionOffer(candidate, saved));
      const inCurrentGame = eligible.filter((offer) => !offer.sessionAlternative);
      const fits = (offer: QuestOffer) => sessionFit(session.lastQuest, offer, state.poolPreferences) > FIT.none;
      const continuations = hand.some(fits) ? [] : inCurrentGame.filter(fits);
      const named = eligible.filter((offer) => offer.game);
      const preferred = [continuations, inCurrentGame, named].find((choices) => choices.length) ?? eligible;
      const varied = preferred.filter((offer) => hand.every((card) => card.moodId !== offer.moodId));
      const offer = kept ?? drawQuest(varied.length ? varied : preferred, random);
      if (!offer) break;
      hand.push(offer);
      used.add(offer.questId);
    }
  }

  fill(alternatives.filter((offer) => !history.has(offer.questId)), options?.avoid);
  if (hand.length < limit) {
    // History is a preference when the filtered pool is thin. Permanent exclusions still apply.
    const sameGameReplay = playCandidates(state, session, games, true);
    const recent = new Set(options?.avoid);
    const lastQuest = session.lastQuest;
    if (lastQuest) recent.add(lastQuest.questId);
    fill([...sameGameReplay, ...alternatives], recent);
  }
  return hand;
}

function differentActivityHand(
  state: QuestState, session: PlaySession, games: readonly LibraryGame[], random: () => number,
  avoid: ReadonlySet<string>, counts: PlaySession["shuffleCountsByQuestId"],
) {
  const history = new Set([...session.completedQuestIds, ...session.skippedQuestIds]);
  const surprise = isSurpriseHand(session);
  const candidates = surprise ? [] : playCandidates(state, session, games, true);
  if (surprise || session.gameFilter === undefined) {
    const pools = randomCandidates(state, games, session);
    for (const offer of [...pools.named, ...pools.open]) {
      if (surprise) candidates.push(offer);
      else if (!sameGame(gameSelectionFor(offer.game), session.game)) {
        candidates.push({ ...offer, sessionAlternative: true });
      }
    }
  }

  const previous = [...state.offeredQuests];
  if (session.lastQuest) previous.push(session.lastQuest);
  const families = new Set(previous.map(({ questId }) => QUEST_CORES_BY_ID[questId].experience.family));
  // A first play is shared by almost every unplayed selector. In that case
  // the family (gift, bundle, developer, etc.) is the useful distinction.
  const activities = new Set<QuestActivityId>(previous.flatMap(({ questId }) =>
    QUEST_CORES_BY_ID[questId].experience.activities.filter(tag => tag !== "first-impressions")));
  const ties = new Map<string, number>();
  const ranked = candidates.map((offer) => {
    const { questId } = offer;
    const quest = QUEST_CORES_BY_ID[questId];
    const { family } = quest.experience;
    const tags = quest.experience.activities.filter(isSessionActivity);
    const overlap = tags.some((tag) => activities.has(tag));
    const similarity = (overlap ? 4 : 0) + (families.has(family) ? 2 : 0) + (tags.length ? 0 : 1);
    const tie = ties.get(questId) ?? random();
    ties.set(questId, tie);
    return { offer, family, tags, tie, similarity,
      recent: avoid.has(questId) ? 2 : history.has(questId) ? 1 : 0,
      fallback: Number(session.gameFilter === undefined && Boolean(offer.sessionAlternative)),
      shows: counts[questId] ?? 0 };
  });

  const hand: QuestOffer[] = [];
  const used = new Set<string>();
  const chosenFamilies = new Set<string>();
  const chosenTags = new Set<QuestActivityId>();
  while (hand.length < QUEST_OFFER_COUNT) {
    const remaining = ranked.filter(({ offer }) => !used.has(offer.questId));
    const repeats = (item: typeof ranked[number]) => Number(chosenFamilies.has(item.family))
      + Number(item.tags.some((tag) => chosenTags.has(tag)));
    const preferStandard = state.offeredQuests.some(o => isSpecial(o.questId)) || hand.some(o => isSpecial(o.questId));
    const [best] = remaining.sort((a, b) => a.recent - b.recent || a.fallback - b.fallback
      || a.similarity - b.similarity || a.shows - b.shows
      || (preferStandard ? Number(isSpecial(a.offer.questId)) - Number(isSpecial(b.offer.questId)) : 0)
      || repeats(a) - repeats(b) || a.tie - b.tie);
    if (!best) break;
    hand.push(best.offer);
    used.add(best.offer.questId);
    chosenFamilies.add(best.family);
    best.tags.forEach((tag) => chosenTags.add(tag));
  }
  return hand;
}

// Count deals by quest identity, independent of mood, title and card order.
// Preserving a hand through filters, a skip or a reload is not a new draw.
export function recordSessionHand(session: PlaySession, offeredQuests: QuestOffer[], kept: readonly QuestOffer[] = []) {
  const counts = { ...session.shuffleCountsByQuestId };
  for (const { questId } of offeredQuests) {
    if (kept.some(card => card.questId === questId)) counts[questId] ||= 1;
    else counts[questId] = safeAdd(counts[questId] ?? 0, 1);
  }
  return { playSession: { ...session, shuffleCountsByQuestId: counts }, offeredQuests };
}

export function shuffleSessionDeck(
  state: QuestState, session: PlaySession, games: readonly LibraryGame[], random: () => number,
  preference?: "different",
) {
  const avoid = new Set(state.offeredQuests.map(({ questId }) => questId));
  const shuffleCounts = { ...session.shuffleCountsByQuestId };
  // The opening hand and cards dealt by filter changes can be new to the rotation.
  for (const id of avoid) shuffleCounts[id] ||= 1;
  const hand = preference === "different"
    ? differentActivityHand(state, session, games, random, avoid, shuffleCounts)
    : sessionDeck(state, session, games, random, { avoid, shuffleCounts });
  return recordSessionHand({ ...session, shuffleCountsByQuestId: shuffleCounts },
    sampleWithoutReplacement(hand, hand.length, random));
}

export function sessionOfferForQuest(session: Pick<QuestOffer, "questId" | "moodId" | "game" | "sessionAlternative">) {
  const offer = createQuestOffer(session.moodId, session.questId, session.game);
  return session.sessionAlternative ? { ...offer, sessionAlternative: true as const } : offer;
}
