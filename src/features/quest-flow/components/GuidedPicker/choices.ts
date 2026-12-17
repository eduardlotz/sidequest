import type { MoodId } from "../../../../data/moods";
import { FIND_STARTERS, MIX_STARTERS } from "../../../../data/questTypes";
import type { GuideChoice, GuidePath } from "../../../../domain/quest/guidance";
import favorite from "../../../../assets/mood-stickers/nostalgic.svg";
import explore from "../../../../assets/mood-stickers/explore.svg";
import progress from "../../../../assets/mood-stickers/progress.svg";
import challenge from "../../../../assets/mood-stickers/challenge.svg";
import differentPlay from "../../../../assets/mood-stickers/different-play.svg";
import create from "../../../../assets/mood-stickers/create.svg";
import unexpected from "../../../../assets/mood-stickers/mix.svg";
import curious from "../../../../assets/mood-stickers/curious.svg";
import together from "../../../../assets/mood-stickers/connect.svg";
import unwind from "../../../../assets/mood-stickers/low-energy.svg";
import quick from "../../../../assets/mood-stickers/relax.svg";
import timed from "../../../../assets/mood-stickers/restless.svg";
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
  unplayed: { sticker: explore, title: ["Try a new game", "Ein neues Spiel"],
    subtitle: ["Pick one you own but haven’t started.", "Starte eins, das du noch nie gespielt hast."] },
  resume: { sticker: progress, title: ["Continue a game", "Weiterspielen"],
    subtitle: ["Load a save and pick up where you left off.", "Lad einen Spielstand und mach dort weiter."] },
  unexpected: { sticker: unexpected, title: ["Something unexpected", "Etwas Unerwartetes"],
    subtitle: ["Let a cover, a screenshot or a simple rule pick the game.", "Lass ein Cover, einen Screenshot oder eine einfache Regel entscheiden."] },
  challenge: { sticker: challenge, title: ["Set a rule", "Setz dir eine Regel"],
    subtitle: ["See what happens when you play with one restriction.", "Schau, was sich ändert, wenn du dir eine Sache verbietest."] },
  "different-play": { sticker: differentPlay, title: ["Try another approach", "Anders vorgehen"],
    subtitle: ["Try a different approach or see how a mechanic works.", "Probier einen anderen Weg aus oder finde heraus, wie etwas funktioniert."] },
  project: { sticker: create, title: ["Make something", "Etwas gestalten"],
    subtitle: ["Build, decorate or take a photo.", "Bau, dekorier oder mach ein Foto."] },
  explore: { sticker: curious, title: ["Explore a world", "In eine Welt eintauchen"],
    subtitle: ["Follow a path or look for a place you’ve never seen.", "Folg einem Weg oder such dir einen Ort, an dem du noch nie warst."] },
  together: { sticker: together, title: ["Play together", "Zusammen spielen"],
    subtitle: ["Team up online or take turns on the couch.", "Spielt online zusammen oder wechselt euch auf dem Sofa ab."] },
  progress: { sticker: progress, title: ["Work toward a goal", "Auf ein Ziel hinarbeiten"],
    subtitle: ["Take the next step on a mission, an upgrade or a save.", "Bring eine Mission, ein Upgrade oder einen Spielstand voran."] },
  unwind: { sticker: unwind, title: ["Something relaxing", "Etwas zum Abschalten"],
    subtitle: ["Pick a game where you can take it easy.", "Such dir ein Spiel, bei dem du zur Ruhe kommst."] },
  "jump-in": { sticker: quick, title: ["Jump right in", "Direkt loslegen"],
    subtitle: ["Pick a game you can start playing with little setup.", "Wähl ein Spiel, bei dem du ohne viel Vorbereitung loslegen kannst."] },
  skill: { sticker: focused, title: ["Test your skills", "Zeig, was du kannst"],
    subtitle: ["Land a trick, nail a combo or beat your best.", "Lande einen Trick, schaff eine Kombo oder knack deinen Rekord."] },
  timed: { sticker: timed, title: ["Race the clock", "Gegen die Uhr"],
    subtitle: ["Beat a countdown or time a speedrun.", "Schlag den Countdown oder stopp deine Zeit beim Speedrun."] },
};
export const groups = {
  home: ["find", "game", "mix"],
  find: FIND_STARTERS,
  mix: MIX_STARTERS,
} satisfies { home: GuidePath[] } & Record<Exclude<GuidePath, "game">, readonly Starter[]>;
export const prompts = {
  home: ["Where should we start?", "Womit fangen wir an?"],
  find: ["What sounds good?", "Wonach ist dir?"],
  game: ["What are you playing?", "Was spielst du?"],
  custom: ["What can you do in it?", "Was kannst du darin machen?"],
  mix: ["What do you want to do?", "Was möchtest du machen?"],
} as const;
