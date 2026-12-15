import { CURATED_GAMES, GAME_CAPABILITY_IDS, type GameCapabilityId } from "../../data/games";
import { QUEST_CORES_BY_ID } from "../../data/quests";
import { libraryGamesFromState, customGameQuestIds } from "../library/rules";
import type { LibraryGame } from "../library/model";
import type { GameSelection, PlaySession, QuestOffer } from "./model";

const discoveries = {
  familiar: ["title-music", "homecoming", "back-then", "hand-me-down", "nostalgic-save-date"],
  unplayed: ["overwhelmed-defaults-only", "break-the-seal", "forgotten-install", "curious-neglected-demo"],
  resume: ["oldest-unfinished", "second-session", "last-achievement", "ten-minute-save", "chapter-left-open", "second-chance"],
};
const twists = ["challenge", "different-play", "project"] as const;
export type GuidePath = "find" | "game" | "mix";
export type GuideChoice = GuidePath | keyof typeof discoveries | typeof twists[number];
export type Guide = {
  choice: GuideChoice;
  temporary?: { name: string; capabilities: GameCapabilityId[] };
};
export const TEMP_GAME_ID = "session-only";
export function guidePath(choice: GuideChoice): GuidePath {
  if (choice === "game") return "game";
  return choice === "find" || Object.hasOwn(discoveries, choice) ? "find" : "mix";
}

export function readGuide(raw: unknown): Guide | undefined {
  if (!raw || typeof raw !== "object" || !("choice" in raw)) return;
  const choice = raw.choice;
  if (typeof choice !== "string" ||
    !["find", "game", "mix", ...Object.keys(discoveries), ...twists].includes(choice)) return;
  if (choice === "game" && "temporary" in raw) {
    const value = raw.temporary;
    if (!value || typeof value !== "object" || !("name" in value) || typeof value.name !== "string"
      || !value.name.trim() || !("capabilities" in value) || !Array.isArray(value.capabilities)) return;
    const selected = new Set(value.capabilities);
    const capabilities = GAME_CAPABILITY_IDS.filter(id => selected.has(id));
    return { choice, temporary: { name: value.name.trim().slice(0, 80), capabilities } };
  }
  return { choice: choice as GuideChoice };
}

export function matchesGuide(choice: GuideChoice, { questId }: QuestOffer) {
  const { intent } = QUEST_CORES_BY_ID[questId].experience;
  switch (choice) {
    case "game": return true;
    case "find": return intent === "game-hunt" || discoveries.resume.includes(questId);
    case "mix": return twists.some(twist => twist === intent);
    case "challenge": case "project": case "different-play": return intent === choice;
    default: return discoveries[choice].includes(questId);
  }
}

// Browsing the complete catalog never opts a title into the saved library.
export const browseGames = libraryGamesFromState({
  customGames: [],
  selectedCuratedGameIds: CURATED_GAMES.map(game => game.id),
  curatedGamePreferences: Object.fromEntries(CURATED_GAMES.map(game => [
    game.id, { questMode: "curated-and-flexible", installmentIds: game.installments.map(item => item.id) },
  ])),
});

export function guideGames(session: PlaySession | null, games: readonly LibraryGame[]): readonly LibraryGame[] {
  if (session?.guide?.choice !== "game" || !session.game) return games;
  const { temporary } = session.guide;
  const chosen: LibraryGame | undefined = temporary && session.game.gameId === TEMP_GAME_ID
    ? { id: TEMP_GAME_ID, name: temporary.name, source: "custom",
        questIds: customGameQuestIds({ capabilityIds: temporary.capabilities, genreIds: [], questOverrides: {} }) }
    : browseGames.find(game => game.id === session.game?.gameId);
  return chosen ? [chosen, ...games.filter(game => game.id !== chosen.id)] : games;
}

export function isGuidedGame(session: PlaySession | null, selection: GameSelection | null) {
  return Boolean(selection && session?.guide?.choice === "game" && selection.gameId === session.game?.gameId
    && selection.installmentId === session.game.installmentId
    && guideGames(session, []).some(game => game.id === selection.gameId &&
      (selection.installmentId ? game.installmentIds?.includes(selection.installmentId) : !game.installmentIds?.length)));
}
