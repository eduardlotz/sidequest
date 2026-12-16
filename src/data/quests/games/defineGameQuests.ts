import type { GameGenreId } from "../../gameGenres";
import type { QuestPlayContext } from "../../questContexts";
import type { QuestActivityId, QuestTagId } from "../../questTraits";
import type { AuthoredQuestDefinition, QuestPrerequisite } from "../../questTypes";
import { defineQuests } from "../defineQuests";

type Bilingual = readonly [en: string, de: string];
type Entry = Pick<AuthoredQuestDefinition, "id" | "type" | "moodIds" | "repeatability" | "sourceUrl" | "rarity"> & {
  starters: NonNullable<AuthoredQuestDefinition["experience"]["starters"]>;
  intent: AuthoredQuestDefinition["experience"]["intent"];
  title: Bilingual;
  objective: Bilingual;
  hint?: Bilingual;
  hints?: readonly [Bilingual, Bilingual?, Bilingual?];
  area: string;
  tags: readonly QuestTagId[];
  activities?: readonly QuestActivityId[];
  minutes: number;
  setup?: QuestPrerequisite;
  context?: QuestPlayContext;
  followUps?: readonly string[];
};

export const soloOffline = { connection: "offline", people: "alone", participation: "solo", formation: "none" } as const;

export function questSetup(text: Bilingual, ...chips: Bilingual[]): QuestPrerequisite {
  return {
    en: text[0], de: text[1], critical: true,
    chips: { en: chips.map(([en]) => en), de: chips.map(([, de]) => de) },
  };
}

export function defineGameQuests(
  gameId: string,
  genres: readonly GameGenreId[],
  context: QuestPlayContext,
  entries: readonly (Entry | AuthoredQuestDefinition)[],
  installmentId?: string,
) {
  const prefix = installmentId ?? gameId;
  return defineQuests(entries.map((entry) => "translations" in entry ? entry : ({
    id: `${prefix}-${entry.id}`,
    gameGenreIds: genres,
    moodIds: entry.moodIds,
    type: entry.type,
    tags: entry.tags,
    minimumDurationMinutes: 0,
    suggestedDurationMinutes: entry.minutes,
    repeatability: entry.repeatability,
    ...(entry.rarity ? { rarity: entry.rarity } : {}),
    sourceUrl: entry.sourceUrl,
    universal: false,
    curated: { gameId, installmentIds: installmentId ? [installmentId] : [] },
    translations: {
      en: {
        name: entry.title[0], objective: entry.objective[0], gameObjective: entry.objective[0],
        hint: entry.hint?.[0],
        hints: entry.hints?.flatMap((step) => step ? [step[0]] : []),
      },
      de: {
        name: entry.title[1], objective: entry.objective[1], gameObjective: entry.objective[1],
        hint: entry.hint?.[1],
        hints: entry.hints?.flatMap((step) => step ? [step[1]] : []),
      },
    },
    experience: {
      starters: entry.starters,
      intent: entry.intent,
      family: `${prefix}-${entry.id}`,
      sessionArea: entry.area,
      followUpQuestIds: entry.followUps?.map((id) => `${prefix}-${id}`),
      finish: entry.type === "inspiration" ? "open" : entry.type === "challenge" ? "attempt" : "outcome",
      activities: entry.activities ?? entry.tags,
      rules: [],
      prerequisites: entry.setup ? [entry.setup] : [],
      contexts: [entry.context ?? context],
      cardMetadata: { genreIds: genres, playStyleIds: [] },
    },
  })));
}
