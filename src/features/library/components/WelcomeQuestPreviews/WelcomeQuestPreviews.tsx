import { motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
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
import { useCardFocus } from "../../../../shared/hooks/useCardFocus";
import {
  DESKTOP_VIEWPORT_QUERY,
  useMediaQuery,
} from "../../../../shared/hooks/useMediaQuery";
import { SELECTION_HANDOFF_EASE } from "../../../../shared/motion/transitions";
import { CardFocusBackdrop } from "../../../../shared/ui/CardFocusBackdrop/CardFocusBackdrop";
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
  const mobile = !useMediaQuery(DESKTOP_VIEWPORT_QUERY);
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
            mobile={mobile}
            reduceMotion={reduceMotion}
          />
        );
      })}
    </motion.div>
  );
}

function WelcomeQuestPreview({
  quest,
  mobile,
  reduceMotion,
}: {
  quest: Quest;
  mobile: boolean;
  reduceMotion: boolean;
}) {
  const { t } = useTranslation();
  const [favorite, setFavorite] = useState(false);
  const cardFocus = useCardFocus(mobile);
  const { focused, backdropRef, close } = cardFocus;
  const cardDrag = useCardSpringDrag(reduceMotion, cardFocus.dismissFromDrag);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dragged = useRef(false);
  const canFavorite = !mobile || focused;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (focused && dialog && !dialog.open) dialog.showModal();
  }, [focused]);

  const card = (
    <motion.div
      {...cardDrag}
      className={styles.previewDrag}
      onPointerDownCapture={() => {
        dragged.current = false;
      }}
      onDragStart={() => {
        dragged.current = true;
      }}
      onClickCapture={(event) => {
        if (event.detail > 0 && dragged.current) event.stopPropagation();
      }}
    >
      <InteractiveQuestCard
        flipOnClick={canFavorite ? "triple" : false}
        reduceMotion={reduceMotion}
        label={t(
          canFavorite ? "ui.quest.favoriteCardLabel" : "ui.quest.activeLabel",
          { mood: quest.mood.title, title: quest.name },
        )}
        pressed={canFavorite ? favorite : undefined}
        onDoubleActivate={
          canFavorite ? () => setFavorite((value) => !value) : undefined
        }
        controls={mobile && !focused && (
          <button
            ref={cardFocus.triggerRef}
            className={styles.focusTrigger}
            type="button"
            aria-label={t("ui.quest.focusCard", { title: quest.name })}
            onClick={cardFocus.open}
          />
        )}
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
  );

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
        {!focused && card}
      </motion.div>
      {focused && (
        <dialog
          ref={dialogRef}
          className={styles.focusDialog}
          aria-label={quest.name}
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
        >
          <CardFocusBackdrop
            ref={backdropRef}
            label={t("ui.quest.closeFocusedCard")}
            onClose={close}
            variant="dim"
          />
          <div className={`${cardStyles.questCardFrame} ${styles.focusedCard}`}>
            {card}
          </div>
        </dialog>
      )}
    </div>
  );
}
