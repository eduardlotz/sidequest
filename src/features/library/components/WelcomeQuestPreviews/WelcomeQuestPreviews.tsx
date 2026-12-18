import { motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CURATED_GAMES_BY_ID } from "../../../../data/games";
import { QUEST_CORES } from "../../../../data/quests";
import { getMoodAccentStyle } from "../../../../data/questColors";
import { createQuestOffer } from "../../../../domain/quest/rules";
import type { Quest, QuestOffer } from "../../../../domain/quest/model";
import { hydrateQuest } from "../../../../localization/catalog";
import { normalizeLanguage } from "../../../../localization/i18n";
import { InteractiveQuestCard } from "../../../../shared/quest-card/InteractiveQuestCard/InteractiveQuestCard";
import { QuestCard } from "../../../../shared/quest-card/QuestCard/QuestCard";
import cardStyles from "../../../../shared/quest-card/QuestCard/QuestCard.module.css";
import { useCardSpringDrag } from "../../../../shared/quest-card/useCardSpringDrag";
import { SELECTION_HANDOFF_EASE } from "../../../../shared/motion/transitions";
import styles from "./WelcomeQuestPreviews.module.css";

// Store only the choices; hydrate their copy again when the language changes.
export function createWelcomePreviewOffers(): QuestOffer[] {
  const gameQuests = QUEST_CORES.filter(
    (quest) => quest.curated && quest.gameBindable && CURATED_GAMES_BY_ID[quest.curated.gameId],
  );
  const flexibleQuests = QUEST_CORES.filter((quest) => quest.universal && !quest.curated);
  return [pick(gameQuests), pick(flexibleQuests)].flatMap((quest) => {
    if (!quest) return [];
    const moodId = pick(quest.moodIds);
    if (!moodId) return [];
    const game = quest.curated ? CURATED_GAMES_BY_ID[quest.curated.gameId] : null;
    return [createQuestOffer(moodId, quest.id, game
      ? { id: game.id, name: game.name, source: "curated" }
      : null)];
  });
}

function pick<T>(items: readonly T[]): T | undefined {
  return items[Math.floor(Math.random() * items.length)];
}

export function WelcomeQuestPreviews({
  offers,
  reduceMotion,
}: {
  offers: readonly QuestOffer[];
  reduceMotion: boolean;
}) {
  const { i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  return (
    <motion.div
      className={styles.previews}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.09 } },
        exit: {},
      }}
    >
      {offers.map((offer) => {
        const quest = hydrateQuest(offer.questId, offer.moodId, offer.game, language);
        return quest && (
          <WelcomeQuestPreview
            key={offer.id}
            quest={quest}
            reduceMotion={reduceMotion}
          />
        );
      })}
    </motion.div>
  );
}

function WelcomeQuestPreview({
  quest,
  reduceMotion,
}: {
  quest: Quest;
  reduceMotion: boolean;
}) {
  const { t } = useTranslation();
  const [favorite, setFavorite] = useState(false);
  const cardDrag = useCardSpringDrag(reduceMotion);

  return (
    <div
      className={`${cardStyles.questCardFrame} ${styles.previewCard}`}
      style={getMoodAccentStyle(quest.mood.id)}
    >
      <motion.div
        className={styles.previewEntrance}
        variants={{
          hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 28 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: reduceMotion ? 0 : 0.46,
              ease: SELECTION_HANDOFF_EASE,
            },
          },
          exit: {
            opacity: 0,
            y: reduceMotion ? 0 : -8,
            transition: { duration: reduceMotion ? 0 : 0.18 },
          },
        }}
      >
        <motion.div {...cardDrag} className={styles.previewDrag}>
          <InteractiveQuestCard
            dragEnabled
            flipOnClick="triple"
            reduceMotion={reduceMotion}
            label={t("ui.quest.favoriteCardLabel", {
              mood: quest.mood.title,
              title: quest.name,
            })}
            pressed={favorite}
            onDoubleActivate={() => setFavorite((value) => !value)}
          >
            <QuestCard
              rarity={quest.rarity}
              game={quest.game}
              experience={quest.experience}
              type={quest.type}
              favorite={favorite}
              favoriteInteraction
              minimumDurationMinutes={quest.minimumDurationMinutes}
              suggestedDurationMinutes={quest.suggestedDurationMinutes}
              maximumDurationMinutes={quest.maximumDurationMinutes}
              moodTitle={quest.mood.title}
              name={quest.name}
              objective={quest.objective}
            />
          </InteractiveQuestCard>
        </motion.div>
      </motion.div>
    </div>
  );
}
