import type { MoodId } from "../../../../data/moods";
import type { GameCapabilityId } from "../../../../data/gameTypes";
import { mixStarters, type GuideChoice, type GuidePath } from "../../../../domain/quest/guidance";
import favorite from "../../../../assets/mood-stickers/nostalgic.svg";
import explore from "../../../../assets/mood-stickers/explore.svg";
import progress from "../../../../assets/mood-stickers/progress.svg";
import challenge from "../../../../assets/mood-stickers/challenge.svg";
import differentPlay from "../../../../assets/mood-stickers/different-play.svg";
import create from "../../../../assets/mood-stickers/create.svg";
import unexpected from "../../../../assets/mood-stickers/mix.svg";
import curious from "../../../../assets/mood-stickers/curious.svg";
import together from "../../../../assets/mood-stickers/connect.svg";
import focused from "../../../../assets/mood-stickers/focused.svg";

type Label = readonly [en: string, de: string];
type Card = { title: Label; subtitle: Label };
export type Starter = Exclude<GuideChoice, GuidePath>;
type Cards = Record<GuidePath, Card & { moodId: MoodId }>
  & Record<Starter, Card & { sticker: string }>;

export const cards: Cards = {
  find: { moodId: "curious", title: ["Find me a game", "Spiel finden"],
    subtitle: ["Not sure what to play? Start here.", "Keine Ahnung, was du spielen sollst?"] },
  game: { moodId: "focused", title: ["I have a game", "Ich hab schon ein Spiel"],
    subtitle: ["Got a game in mind but don’t know what to do?", "Du weißt schon, was du spielst, aber noch nicht, was du darin machen willst?"] },
  mix: { moodId: "create", title: ["Mix it up", "Mal anders spielen"],
    subtitle: ["Try a new way to play a game you know.", "Probier was Neues in einem Spiel, das du schon kennst."] },
  familiar: { sticker: favorite, title: ["Revisit a favorite", "Zurück zum Lieblingsspiel"],
    subtitle: ["Open a game you used to play a lot.", "Starte eins, das du früher oft gespielt hast."] },
  unplayed: { sticker: explore, title: ["Try something new", "Ein neues Spiel"],
    subtitle: ["Pick one you own but haven’t started.", "Starte eins, das du noch nie gespielt hast."] },
  resume: { sticker: progress, title: ["Continue a game", "Weiterspielen"],
    subtitle: ["Load a save and pick up where you left off.", "Lad einen Spielstand und mach dort weiter."] },
  unexpected: { sticker: unexpected, title: ["Pick something unexpected", "Etwas Unerwartetes"],
    subtitle: ["Let a cover, a screenshot or a simple rule pick the game.", "Lass ein Cover, einen Screenshot oder eine einfache Regel entscheiden."] },
  challenge: { sticker: challenge, title: ["Set a rule", "Setz dir eine Regel"],
    subtitle: ["See what happens when you play with one restriction.", "Schau, was sich ändert, wenn du dir eine Sache verbietest."] },
  "different-play": { sticker: differentPlay, title: ["Try another approach", "Mal was anderes ausprobieren"],
    subtitle: ["Use a character, route or move you usually skip.", "Nimm eine Figur, einen Weg oder einen Trick, den du sonst links liegen lässt."] },
  project: { sticker: create, title: ["Make something", "Etwas gestalten"],
    subtitle: ["Build, decorate or take a photo.", "Bau, dekorier oder mach ein Foto."] },
  explore: { sticker: curious, title: ["Explore a world", "In eine Welt eintauchen"],
    subtitle: ["Follow a path or look for a place you’ve never seen.", "Folg einem Weg oder such dir einen Ort, an dem du noch nie warst."] },
  together: { sticker: together, title: ["Play together", "Zusammen spielen"],
    subtitle: ["Team up online or take turns on the couch.", "Spielt online zusammen oder wechselt euch auf dem Sofa ab."] },
  progress: { sticker: focused, title: ["Work toward a goal", "Auf ein Ziel hinarbeiten"],
    subtitle: ["Take the next step on a mission, an upgrade or a save.", "Bring eine Mission, ein Upgrade oder einen Spielstand voran."] },
};
export const groups = {
  home: ["find", "game", "mix"],
  find: ["familiar", "unplayed", "resume", "unexpected"],
  mix: mixStarters,
} satisfies { home: GuidePath[] } & Record<Exclude<GuidePath, "game">, readonly Starter[]>;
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
