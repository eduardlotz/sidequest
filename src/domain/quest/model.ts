import type { MoodDefinition, MoodId } from "../../data/moods";
import type { QuestTranslation } from "../../data/questTypes";
import type { QuestDefinition } from "../../data/quests";
import type { GameReference } from "../../data/gameTypes";
import type { GameGenreId } from "../../data/gameGenres";
import type { QuestTypeId } from "../../data/questTraits";
import type { QuestConnectionModeId, QuestPlayStyleId } from "../../data/questPoolTraits";
import type { QuestOriginId, QuestPeopleId, QuestParticipationId, QuestFormationId } from "../../data/questContexts";

export const STORE_KEY = "sidequest.quests";
export const STORE_VERSION = 32;
export const QUEST_OFFER_COUNT = 3;
export const STORED_COMPLETION_LIMIT = 500;
export const AVATAR_THEMES = [
  "default",
  "wizard",
  "party-hat",
  "cook",
  "baseball-cap",
  "plumbob",
  "tuxedo",
  "graduation-hat",
  "crown",
  "pirate-hat",
  "cowboy-hat",
] as const;

export type AvatarTheme = (typeof AVATAR_THEMES)[number];

export type UserProfile = {
  avatarTheme: AvatarTheme;
  debugMode: boolean;
};

export type QuestSnapshot = {
  definition: QuestDefinition;
  translations: Readonly<Record<"en" | "de", QuestTranslation>>;
  catalogRevision: string;
};

export type QuestSession = {
  snapshot?: QuestSnapshot;
  recovery?: boolean;
  sessionId: string;
  moodId: MoodId;
  questId: string;
  game: GameReference | null;
  revealedAt: number;
  startedAt: number | null;
  pausedAt: number | null;
  pausedTotalMs: number;
  sessionAlternative?: true;
};

export type CompletedSession = {
  snapshot?: QuestSnapshot;
  id: string;
  moodId: MoodId;
  questId: string;
  game: GameReference | null;
  durationMs: number;
  coin?: QuestCoinVariant;
  completedAt: number;
};

export type QuestProgress = {
  seenOffer: QuestOffer | null;
  seenAt: number;
  favorite: boolean;
  totalPlayedMs: number;
  coin?: QuestCoinVariant;
  longestSessionMs: number;
  bestTimeMs: number | null;
  lastCompletion: CompletedSession | null;
};

export const QUEST_OFFER_ROLES = [
  "library",
  "inspiration",
  "directed",
] as const;
export type QuestOfferRole = (typeof QUEST_OFFER_ROLES)[number];

export type QuestOffer = {
  sessionAlternative?: true;
  role: QuestOfferRole;
  id: string;
  moodId: MoodId;
  questId: string;
  game: GameReference | null;
};

export type GameSelection = {
  gameId: string;
  installmentId: string | null;
};

export const QUEST_COIN_VARIANTS = ["gold", "special"] as const;
export type QuestCoinVariant = (typeof QUEST_COIN_VARIANTS)[number];

export type PlaySession = {
  guide?: import("./guidance").Guide;
  source: "game" | "mood" | "random";
  game: GameSelection | null;
  /** Undefined uses the usual session deck. An empty selection offers game-independent quests. */
  gameFilter?: "all" | GameSelection[];
  originIds?: QuestPoolPreferences["originIds"];
  visitedGames: GameSelection[];
  moodIds: MoodId[];
  lastQuest: QuestOffer | null;
  completedQuestIds: string[];
  skippedQuestIds: string[];
  shuffleCountsByQuestId: Record<string, number>;
  consecutiveSkips: number;
};


export type QuestStats = {
  completedQuestCount: number;
  uniqueCompletedQuestCount: number;
  totalPlayedMs: number;
  totalCoinsCollected: number;
  cancelledQuestCount: number;
  repeatedCompletionCount: number;
  completionCountsByQuestId: Record<string, number>;
  completionCountsByMoodId: Partial<Record<MoodId, number>>;
  latestCompletionAtByMoodId: Partial<Record<MoodId, number>>;
  favoriteMoodId: MoodId | null;
};

export type QuestState = {
  playSession: PlaySession | null;
  blacklistedQuestIds: string[];
  gameSelection: GameSelection | null;
  poolPreferences: QuestPoolPreferences;
  profile: UserProfile;
  selectedMoodId: MoodId | null;
  offeredQuests: QuestOffer[];
  offerSetsByMoodId: Partial<Record<MoodId, QuestOffer[]>>;
  skippedOffersByMoodId: Partial<Record<MoodId, string[]>>;
  offerLibraryRevision: number;
  currentSession: QuestSession | null;
  completedSessions: CompletedSession[];
  questProgressById: Record<string, QuestProgress>;
  stats: QuestStats;
};

export type QuestPoolPreferences = {
  originIds: QuestOriginId[];
  genreIds: GameGenreId[];
  typeIds: QuestTypeId[];
  connectionModeIds: QuestConnectionModeId[];
  peopleIds: QuestPeopleId[];
  participationIds: QuestParticipationId[];
  formationIds: QuestFormationId[];
  /** Retain the old OR restriction until the player explicitly edits contexts. */
  legacyStyleIds?: QuestPlayStyleId[];
  allGroups: string[];
};

export type QuestActions = {
  setQuestBlacklisted: (questId: string, blacklisted: boolean) => boolean;
  excludeCurrentQuest: () => boolean;
  startGuidedSession: (guide: import("./guidance").Guide, game?: GameSelection) => boolean;
  chooseGame: (gameId: string, installmentId?: string) => boolean;
  editGame: () => boolean;
  markQuestsSeen: (questIds: readonly string[]) => void;
  toggleQuestFavorite: (questId: string) => void;
  repeatQuest: (questId: string) => boolean;
  restartCurrentQuest: () => boolean;
  recoverCurrentSession: () => boolean;
  savePoolPreferences: (
    preferences: QuestPoolPreferences,
    sessionOptions?: Partial<Pick<PlaySession, "game" | "gameFilter" | "moodIds" | "originIds">>,
  ) => boolean;
  selectMood: (moodId: MoodId) => boolean;
  editMood: () => boolean;
  refreshLibraryOffers: () => void;
  shuffleOffers: (preference?: "different") => boolean;
  startRandomSession: () => boolean;
  setSessionGame: (gameId: string, installmentId?: string) => boolean;
  endPlaySession: () => boolean;
  revealQuest: (offerId: string) => boolean;
  startQuest: (startedAt: number) => void;
  pauseQuest: (pausedAt: number) => void;
  resumeQuest: (resumedAt: number) => void;
  returnCurrentSessionToSelection: () => boolean;
  discardCurrentSession: () => boolean;
  setDebugMode: (enabled: boolean) => void;
  completeQuest: () => CompletedSession | null;
};

export type QuestStore = QuestState & QuestActions;

export type PersistedQuestState = Pick<
  QuestState,
  | "playSession"
  | "gameSelection"
  | "blacklistedQuestIds"
  | "profile"
  | "selectedMoodId"
  | "offeredQuests"
  | "offerSetsByMoodId"
  | "skippedOffersByMoodId"
  | "offerLibraryRevision"
  | "currentSession"
  | "completedSessions"
  | "questProgressById"
  | "stats"
  | "poolPreferences"
>;

export type Quest = QuestDefinition & {
  mood: MoodDefinition;
  game: GameReference | null;
};

export const DEFAULT_PROFILE: UserProfile = {
  avatarTheme: "default",
  debugMode: false,
};

export const DEFAULT_QUEST_STATS: QuestStats = {
  completedQuestCount: 0,
  uniqueCompletedQuestCount: 0,
  totalPlayedMs: 0,
  totalCoinsCollected: 0,
  cancelledQuestCount: 0,
  repeatedCompletionCount: 0,
  completionCountsByQuestId: {},
  completionCountsByMoodId: {},
  latestCompletionAtByMoodId: {},
  favoriteMoodId: null,
};
