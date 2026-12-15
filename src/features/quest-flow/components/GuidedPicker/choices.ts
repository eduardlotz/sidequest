import type { MoodId } from "../../../../data/moods";
import type { GameCapabilityId } from "../../../../data/gameTypes";
import type { GuideChoice, GuidePath } from "../../../../domain/quest/guidance";

type Label = readonly [en: string, de: string];
type Card = { art: MoodId; title: Label; subtitle: Label };
export const cards: Record<GuideChoice, Card> = {
  find: { art: "curious", title: ["Find me a game", "Spiel finden"],
    subtitle: ["Not sure what to play? Start here.", "Keine Ahnung, was du spielen sollst?"] },
  game: { art: "focused", title: ["I have a game", "Ich hab schon ein Spiel"],
    subtitle: ["Got a game in mind but don’t know what to do?", "Du weißt schon, was du spielst, aber noch nicht, was du darin machen willst?"] },
  mix: { art: "create", title: ["Mix it up", "Mal anders spielen"],
    subtitle: ["Try a new way to play a game you know.", "Probier was Neues in einem Spiel, das du schon kennst."] },
  familiar: { art: "nostalgic", title: ["Revisit a favorite", "Zurück zum Lieblingsspiel"],
    subtitle: ["Open a game you used to play a lot.", "Starte eins, das du früher oft gespielt hast."] },
  unplayed: { art: "explore", title: ["Try something new", "Ein neues Spiel"],
    subtitle: ["Pick one you own but haven’t started.", "Starte eins, das du noch nie gespielt hast."] },
  resume: { art: "progress", title: ["Continue a game", "Weiterspielen"],
    subtitle: ["Load a save and pick up where you left off.", "Lad einen Spielstand und mach dort weiter."] },
  challenge: { art: "challenge", title: ["Set a rule", "Setz dir eine Regel"],
    subtitle: ["See what happens when you play with one restriction.", "Schau, was sich ändert, wenn du dir eine Sache verbietest."] },
  "different-play": { art: "restless", title: ["Try another approach", "Mal was anderes ausprobieren"],
    subtitle: ["Use a character, route or move you usually skip.", "Nimm eine Figur, einen Weg oder einen Trick, den du sonst links liegen lässt."] },
  project: { art: "connect", title: ["Make something", "Etwas gestalten"],
    subtitle: ["Build, decorate or take a photo.", "Bau, dekorier oder mach ein Foto."] },
};
export const groups: Record<"home" | Exclude<GuidePath, "game">, GuideChoice[]> = {
  home: ["find", "game", "mix"],
  find: ["familiar", "unplayed", "resume"],
  mix: ["challenge", "different-play", "project"],
};
export const prompts = {
  home: ["Where should we start?", "Womit fangen wir an?"],
  find: ["What kind of game?", "Was für ein Spiel?"],
  game: ["What are you playing?", "Was spielst du?"],
  custom: ["What can you do in it?", "Was kannst du darin machen?"],
  mix: ["What would you like to try?", "Was möchtest du ausprobieren?"],
} as const;
export const activities: readonly [GameCapabilityId, string, string][] = [
  ["open-world", "Explore", "Erkunden"],
  ["missions-or-levels", "Missions & levels", "Missionen & Level"],
  ["rounds-or-matches", "Short rounds", "Kurze Runden"],
  ["free-driving", "Free driving", "Frei fahren"],
  ["building", "Build", "Bauen"],
  ["racing", "Race", "Rennen fahren"],
  ["photo-mode", "Photo mode", "Fotomodus"],
  ["fishing", "Fish", "Angeln"],
  ["puzzles", "Puzzles", "Rätsel"],
  ["cooking", "Cook", "Kochen"],
  ["automation", "Automate", "Automatisieren"],
  ["rhythm-play", "Play songs", "Songs spielen"],
  ["advanced-traversal", "Parkour", "Parkour"],
  ["customization", "Customize", "Anpassen"],
  ["decoration", "Decorate", "Dekorieren"],
  ["platforming", "Platforming", "Jump ’n’ Run"],
  ["local-multiplayer", "Couch multiplayer", "Lokaler Multiplayer"],
  ["character-abilities", "Character abilities", "Charakterfähigkeiten"],
];
