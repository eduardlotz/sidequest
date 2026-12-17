import { MOODS_BY_ID, type MoodId } from "../../data/moods";
import { CURATED_GAMES_BY_ID } from "../../data/games";
import { GAME_ICON_IDS } from "../../data/gameTypes";
import type { GameReference } from "../../data/gameTypes";
import { GAME_COLOR_IDS } from "../../data/gameVisuals";
import { QUEST_CORES_BY_ID } from "../../data/quests";
import { historicalQuest, refreshActiveQuestTiming, sanitizeSnapshot, snapshotQuest } from "./snapshot";
import { sanitizePoolPreferences } from "./pool";
import { createDefaultQuestState } from "./rules";
import { questCoinVariant } from "./progress";
import { readGuide, TEMP_GAME_ID, temporaryGameName } from "./guidance";
import { SESSION_GAME_LIMIT, sameGame } from "./playSession";
import {
  AVATAR_THEMES,
  QUEST_OFFER_COUNT,
  QUEST_COIN_VARIANTS,
  type QuestCoinVariant,
  type GameSelection,
  type PlaySession,
  STORED_COMPLETION_LIMIT,
  type CompletedSession,
  type PersistedQuestState,
  type QuestOffer,
  type QuestProgress,
  type QuestSession,
} from "./model";

const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const count = (value: unknown, fallback = 0) =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value : fallback;
const nullableCount = (value: unknown) => count(value, -1) >= 0 ? value as number : null;
const mood = (value: unknown): value is MoodId =>
  typeof value === "string" && Object.hasOwn(MOODS_BY_ID, value);
const quest = (value: unknown): value is string =>
  typeof value === "string" && Object.hasOwn(QUEST_CORES_BY_ID, value);

function validGameName(value: Record<string, unknown>): value is Record<string, unknown> & { name: string } {
  return typeof value.name === "string" && (!!value.name || (value.id === TEMP_GAME_ID && value.source === "custom"));
}

function gameReference(value: unknown) {
  if (value === null) return true;
  return record(value) && typeof value.id === "string" && !!value.id
    && validGameName(value)
    && (value.source === "curated" || value.source === "custom")
    && (value.iconId === undefined || GAME_ICON_IDS.includes(value.iconId as typeof GAME_ICON_IDS[number]))
    && (value.colorId === undefined || GAME_COLOR_IDS.includes(value.colorId as typeof GAME_COLOR_IDS[number]));
}

function liveGameReference(value: unknown) {
  return gameReference(value) && (value === null || !record(value)
    || value.source !== "curated" || Object.hasOwn(CURATED_GAMES_BY_ID, value.id as string));
}

function offer(value: unknown): value is QuestOffer {
  if (!record(value) || !mood(value.moodId) || !quest(value.questId)
      || !liveGameReference(value.game) || typeof value.id !== "string" || !value.id
      || (value.role !== "library" && value.role !== "inspiration" && value.role !== "directed")) return false;
  const definition = QUEST_CORES_BY_ID[value.questId];
  return definition.moodIds.includes(value.moodId)
    && (value.game === null ? definition.universal : definition.gameBindable);
}

function session(value: unknown): value is QuestSession {
  return record(value) && typeof value.sessionId === "string" && !!value.sessionId
    && mood(value.moodId) && typeof value.questId === "string" && Boolean(QUEST_CORES_BY_ID[value.questId] || historicalQuest(value.questId) || sanitizeSnapshot(value.snapshot, value.questId)) && gameReference(value.game)
    && count(value.revealedAt, -1) >= 0
    && (value.startedAt === null || count(value.startedAt, -1) >= 0)
    && (value.pausedAt === null || count(value.pausedAt, -1) >= 0)
    && count(value.pausedTotalMs, -1) >= 0
    ;
}

function archivedGame(value: unknown): GameReference | null {
  if (!record(value) || typeof value.id !== "string" || !value.id
      || !validGameName(value)
      || (value.source !== "curated" && value.source !== "custom")) return null;
  const exactId = typeof value.installmentId === "string" && value.installmentId
    ? value.installmentId : CURATED_GAMES_BY_ID[value.id]?.installments.find(entry => entry.name === value.name)?.id;
  return {
    id: value.id,
    name: value.id === TEMP_GAME_ID ? temporaryGameName(value.name) : value.name,
    source: value.source,
    ...(exactId ? { installmentId: exactId } : {}),
    ...(Array.isArray(value.installmentIds)
      ? { installmentIds: [...new Set(value.installmentIds.filter((id): id is string => typeof id === "string" && !!id))] } : {}),
    ...(GAME_ICON_IDS.includes(value.iconId as typeof GAME_ICON_IDS[number])
      ? { iconId: value.iconId as typeof GAME_ICON_IDS[number] } : {}),
    ...(GAME_COLOR_IDS.includes(value.colorId as typeof GAME_COLOR_IDS[number])
      ? { colorId: value.colorId as typeof GAME_COLOR_IDS[number] } : {}),
  };
}

function coin(value: unknown, questId: string, snapshot?: CompletedSession["snapshot"]): QuestCoinVariant | undefined {
  // Retain every earned coin when migrating the three old colorways.
  if (value === "quest" || value === "discovery" || value === "timed") {
    return questCoinVariant(QUEST_CORES_BY_ID[questId] ?? snapshot?.definition ?? historicalQuest(questId)?.definition);
  }
  return QUEST_COIN_VARIANTS.find((variant) => variant === value);
}

function normalizedSelection(value: unknown): GameSelection | null {
  if (!record(value) || typeof value.gameId !== "string" || !value.gameId
    || (value.installmentId !== null && typeof value.installmentId !== "string")) return null;
  return { gameId: value.gameId, installmentId: value.installmentId as string | null };
}

function playSession(value: unknown): PlaySession | null {
  if (!record(value) || (value.source !== "game" && value.source !== "mood" && value.source !== "random")) return null;
  const game = normalizedSelection(value.game);
  const visitedGames: GameSelection[] = game ? [game] : [];
  if (Array.isArray(value.visitedGames)) {
    for (const entry of value.visitedGames) {
      const selection = normalizedSelection(entry);
      if (selection && !visitedGames.some((visited) => sameGame(selection, visited)) && visitedGames.length < SESSION_GAME_LIMIT) {
        visitedGames.push(selection);
      }
    }
  }
  const questIds = (ids: unknown) => Array.isArray(ids) ? [...new Set(ids.filter(quest))] : [];
  const gameFilter: GameSelection[] = [];
  if (Array.isArray(value.gameFilter)) {
    for (const entry of value.gameFilter) {
      const selection = normalizedSelection(entry);
      if (selection && !gameFilter.some((game) => sameGame(selection, game))) gameFilter.push(selection);
    }
  }
  return {
    source: value.source, game, visitedGames, guide: readGuide(value.guide),
    gameFilter: value.gameFilter === "all" ? "all" : Array.isArray(value.gameFilter) ? gameFilter : undefined,
    originIds: Array.isArray(value.originIds)
      ? sanitizePoolPreferences({ originIds: value.originIds }).originIds : undefined,
    moodIds: Array.isArray(value.moodIds)
      ? [...new Set(value.moodIds.filter(mood))]
      : mood(value.moodId) ? [value.moodId] : [],
    lastQuest: offer(value.lastQuest) ? value.lastQuest : null,
    completedQuestIds: questIds(value.completedQuestIds),
    skippedQuestIds: questIds(value.skippedQuestIds),
    shuffleCountsByQuestId: countsByKey(value.shuffleCountsByQuestId, quest),
    consecutiveSkips: count(value.consecutiveSkips),
  };
}

// Preserve historical sessions, including retired quests.
function completion(value: unknown): CompletedSession | null {
  if (!(record(value) && typeof value.id === "string" && !!value.id
    && mood(value.moodId) && typeof value.questId === "string" && !!value.questId
    && count(value.durationMs, -1) >= 0
    && count(value.completedAt, -1) >= 0)) return null;
  const game = archivedGame(value.game);
  const snapshot = sanitizeSnapshot(value.snapshot, value.questId, game) ?? historicalQuest(value.questId, game);
  return {
    id: value.id,
    moodId: value.moodId,
    questId: value.questId,
    game,
    durationMs: value.durationMs as number,
    coin: coin(value.coin, value.questId, snapshot),
    completedAt: value.completedAt as number,
    snapshot,
  };
}

function progress(value: unknown, questId: string): QuestProgress | null {
  if (!record(value)) return null;
  const lastCompletion = completion(value.lastCompletion);
  return {
    seenOffer: offer(value.seenOffer) ? value.seenOffer : null,
    seenAt: count(value.seenAt),
    favorite: value.favorite === true,
    totalPlayedMs: count(value.totalPlayedMs),
    coin: coin(value.coin, questId, lastCompletion?.snapshot),
    longestSessionMs: count(value.longestSessionMs),
    bestTimeMs: nullableCount(value.bestTimeMs),
    lastCompletion,
  };
}

function countsByKey(value: unknown, validKey: (key: string) => boolean): Record<string, number> {
  const result: Record<string, number> = {};
  if (!record(value)) return result;
  for (const [key, total] of Object.entries(value)) {
    if (validKey(key) && /^[a-z0-9][a-z0-9-]*$/.test(key) && count(total, -1) >= 0) result[key] = total as number;
  }
  return result;
}

function uniqueOffers(value: unknown): QuestOffer[] {
  if (!Array.isArray(value)) return [];
  const ids = new Set<string>();
  return value.filter((entry): entry is QuestOffer => {
    if (!offer(entry) || ids.has(entry.id) || ids.size >= QUEST_OFFER_COUNT) return false;
    ids.add(entry.id);
    return true;
  });
}

/**
 * Use this on both version changes and same-version hydration. Add future
 * fields from defaults, retain preferences/history, and invalidate
 * only live cards or sessions whose catalogue identities disappeared.
 */
export function migrateQuestState(value: unknown): PersistedQuestState {
  const defaults = createDefaultQuestState();
  if (!record(value)) return defaults;
  const savedProfile = record(value.profile) ? value.profile : {};
  const savedStats = record(value.stats) ? value.stats : {};
  const savedSelection = normalizedSelection(value.gameSelection);
  // New Horizons is now the standalone Animal Crossing entry. Keep a saved
  // selection of that installment instead of clearing it during hydration.
  const selection = savedSelection?.gameId === "animal-crossing"
    && savedSelection.installmentId === "new-horizons"
    ? { ...savedSelection, installmentId: null } : savedSelection;
  const blacklistedQuestIds = Array.isArray(value.blacklistedQuestIds)
    ? [...new Set(value.blacklistedQuestIds.filter((id): id is string => typeof id === "string" && !!id))] : [];
  const blacklist = new Set(blacklistedQuestIds);
  const liveOffers = (value: unknown) => uniqueOffers(value)
    .filter((offer) => !blacklist.has(offer.questId));
  const offeredQuests = liveOffers(value.offeredQuests);
  const offerSetsByMoodId: PersistedQuestState["offerSetsByMoodId"] = {};
  if (record(value.offerSetsByMoodId)) {
    for (const [id, offers] of Object.entries(value.offerSetsByMoodId)) {
      if (mood(id)) offerSetsByMoodId[id] = liveOffers(offers);
    }
  }
  const skippedOffersByMoodId: PersistedQuestState["skippedOffersByMoodId"] = {};
  if (record(value.skippedOffersByMoodId)) {
    for (const [id, skipped] of Object.entries(value.skippedOffersByMoodId)) {
      if (mood(id) && Array.isArray(skipped)) skippedOffersByMoodId[id] = [...new Set(skipped.filter(quest))];
    }
  }
  const questProgressById: PersistedQuestState["questProgressById"] = {};
  if (record(value.questProgressById)) {
    for (const [id, saved] of Object.entries(value.questProgressById)) {
      const normalized = progress(saved, id);
      if (normalized) questProgressById[id] = normalized;
    }
  }
  const completedSessions = Array.isArray(value.completedSessions)
    ? value.completedSessions.map(completion)
      .filter((entry): entry is CompletedSession => entry !== null)
      .slice(0, STORED_COMPLETION_LIMIT) : [];
  const completionCountsByQuestId = countsByKey(savedStats.completionCountsByQuestId, () => true);
  const records = new Map<string, CompletedSession>();
  for (const finished of completedSessions) if (!records.has(finished.questId)) records.set(finished.questId, finished);
  for (const [id, progress] of Object.entries(questProgressById)) {
    if (progress.lastCompletion) records.set(id, progress.lastCompletion);
  }
  for (const id of records.keys()) completionCountsByQuestId[id] = Math.max(1, completionCountsByQuestId[id] ?? 0);
  for (const [id, total] of Object.entries(completionCountsByQuestId)) {
    if (!total) continue;
    const finished = records.get(id) ?? null;
    const saved = questProgressById[id];
    const variant = saved?.coin ?? finished?.coin ?? questCoinVariant(QUEST_CORES_BY_ID[id] ?? finished?.snapshot?.definition ?? historicalQuest(id)?.definition);
    questProgressById[id] = saved ? { ...saved, coin: variant } : {
      coin: variant, favorite: false, seenOffer: null, seenAt: finished?.completedAt ?? 0,
      totalPlayedMs: finished?.durationMs ?? 0, longestSessionMs: finished?.durationMs ?? 0,
      bestTimeMs: null, lastCompletion: finished,
    };
  }
  const savedSession = session(value.currentSession) ? value.currentSession : null;
  const savedGame = archivedGame(savedSession?.game);
  return {
    playSession: playSession(value.playSession),
    blacklistedQuestIds,
    gameSelection: selection,
    poolPreferences: sanitizePoolPreferences(value.poolPreferences),
    profile: {
      avatarTheme: AVATAR_THEMES.includes(savedProfile.avatarTheme as typeof AVATAR_THEMES[number])
        ? savedProfile.avatarTheme as typeof AVATAR_THEMES[number]
        : defaults.profile.avatarTheme,
      debugMode: typeof savedProfile.debugMode === "boolean"
        ? savedProfile.debugMode : defaults.profile.debugMode,
    },
    selectedMoodId: selection ? null : mood(value.selectedMoodId) ? value.selectedMoodId : null,
    offeredQuests,
    offerSetsByMoodId,
    skippedOffersByMoodId,
    offerLibraryRevision: count(value.offerLibraryRevision),
    currentSession: savedSession ? {
      sessionId: savedSession.sessionId,
      questId: savedSession.questId,
      moodId: savedSession.moodId,
      game: savedGame,
      sessionAlternative: savedSession.sessionAlternative === true ? true : undefined,
      recovery: savedSession.recovery === true ? true : undefined,
      revealedAt: savedSession.revealedAt,
      startedAt: savedSession.startedAt,
      pausedAt: savedSession.pausedAt,
      pausedTotalMs: savedSession.pausedTotalMs,
      snapshot: refreshActiveQuestTiming(sanitizeSnapshot(savedSession.snapshot, savedSession.questId, savedGame)
        ?? historicalQuest(savedSession.questId, savedGame)
        ?? snapshotQuest(savedSession.questId, savedGame)),
    } : null,
    completedSessions,
    questProgressById,
    stats: {
      completedQuestCount: count(savedStats.completedQuestCount),
      uniqueCompletedQuestCount: count(savedStats.uniqueCompletedQuestCount),
      totalPlayedMs: count(savedStats.totalPlayedMs),
      totalCoinsCollected: Object.values(questProgressById).filter((entry) => entry.coin).length,
      cancelledQuestCount: count(savedStats.cancelledQuestCount),
      repeatedCompletionCount: count(savedStats.repeatedCompletionCount),
      completionCountsByQuestId,
      completionCountsByMoodId: countsByKey(savedStats.completionCountsByMoodId, mood),
      latestCompletionAtByMoodId: countsByKey(savedStats.latestCompletionAtByMoodId, mood),
      favoriteMoodId: mood(savedStats.favoriteMoodId) ? savedStats.favoriteMoodId : null,
    },
  };
}
