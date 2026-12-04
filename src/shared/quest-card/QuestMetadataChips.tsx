import { useTranslation } from "react-i18next";
import { GAME_GENRES } from "../../data/gameGenres";
import { GAME_PLATFORMS } from "../../data/gamePlatforms";
import { QUEST_PARTICIPATION } from "../../data/questContexts";
import { QUEST_TAGS } from "../../data/questTraits";
import type { QuestExperience } from "../../data/questTypes";
import styles from "./QuestMetadataChips.module.css";

export function QuestMetadataChips({
  experience,
}: {
  experience?: QuestExperience;
}) {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage?.startsWith("de") ? "de" : "en";
  const contexts = experience?.contexts ?? [];
  const { genreIds = [], platformIds = [] } = experience?.cardMetadata ?? {};

  const playModes = (["alone", "others"] as const).flatMap((people) => {
    const options = contexts.filter((context) => context.people === people);
    if (!options.length) return [];

    // Summarize connectivity within each group so mixed alternatives stay paired.
    const allOffline = options.every(({ connection }) => connection === "offline");
    const allOnline = options.every(({ connection }) => connection === "online");
    const coOp = people === "others" && options.every(
      ({ participation }) => participation === "co-op",
    );

    if (people === "others" && allOffline && !coOp) {
      return [QUEST_TAGS["local-play"][language]];
    }

    const connection = allOffline ? "Offline" : allOnline ? "Online" : null;
    const peopleLabel = people === "alone"
      ? QUEST_PARTICIPATION.solo[language]
      : coOp
        ? QUEST_PARTICIPATION["co-op"][language]
        : t("ui.quest.multiplayer");

    return [connection ? `${connection} · ${peopleLabel}` : peopleLabel];
  });

  const gameHint = platformIds.length
    ? platformIds.map((id) => GAME_PLATFORMS[id][language]).join(" / ")
    : genreIds.length === 1
      ? GAME_GENRES[genreIds[0]].title[language]
      : null;

  if (!playModes.length && !gameHint) return null;

  return (
    <span className={styles.metadata}>
      {playModes.map((label) => (
        <span className={styles.mode} key={label}>{label}</span>
      ))}
      {gameHint && <span className={styles.hint}>{gameHint}</span>}
    </span>
  );
}
