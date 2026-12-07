import { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import type { QuestTypeId } from "../../../data/questTraits";
import styles from "../QuestCard/QuestCard.module.css";
import { WordmarkLogo } from "../../../assets/wordmark";
import { QuestCardMeta } from "../QuestCardMeta/QuestCardMeta";
import { QuestObjectiveText } from "../QuestObjectiveText/QuestObjectiveText";
import type { GameReference } from "../../../data/gameTypes";
import { formatRunningDuration } from "../../../lib/format";
import type { QuestExperience, QuestRepeatability } from "../../../data/questTypes";
import { QuestMetadataChips } from "../QuestMetadataChips";

type Props = {
  experience?: QuestExperience;
  favorite?: boolean;
  favoriteInteraction?: boolean;
  unknown?: boolean;
  special?: boolean;
  repeatability?: QuestRepeatability;
  bestTimeMs?: number | null;
  game: GameReference | null;
  type: QuestTypeId;
  minimumDurationMinutes: number;
  durationPresentation?: "estimate" | "range";
  moodTitle: string;
  name: string;
  objective: string;
  suggestedDurationMinutes: number;
  maximumDurationMinutes?: number;
  showWordmarkLogo?: boolean;
  preserveTextLayout?: boolean;
};

export function QuestCardFront({
  experience,
  favorite = false,
  favoriteInteraction = false,
  unknown = false,
  special = false,
  repeatability,
  bestTimeMs,
  game,
  type,
  minimumDurationMinutes,
  durationPresentation,
  moodTitle,
  name,
  objective,
  suggestedDurationMinutes,
  maximumDurationMinutes,
  showWordmarkLogo = true,
  preserveTextLayout = false,
}: Props) {
  const { t } = useTranslation();
  const contentRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const content = contentRef.current;
    const surface = content?.parentElement;
    if (!preserveTextLayout || !content || !surface) return;

    const layoutWidth = parseFloat(getComputedStyle(content).width);
    const syncScale = (innerWidth: number) => {
      if (innerWidth > 0) {
        content.style.setProperty("--quest-card-face-scale", String(innerWidth / layoutWidth));
      }
    };

    // Measure the layout box before the FLIP and tilt transforms are applied.
    const { width, borderLeftWidth, borderRightWidth } = getComputedStyle(surface);
    syncScale(parseFloat(width) - parseFloat(borderLeftWidth) - parseFloat(borderRightWidth));

    const observer = new ResizeObserver(([entry]) => syncScale(entry.contentRect.width));
    observer.observe(surface);
    return () => {
      observer.disconnect();
      content.style.removeProperty("--quest-card-face-scale");
    };
  }, [preserveTextLayout, special]);

  return (
    <>
      <span
        ref={contentRef}
        className={preserveTextLayout
          ? `${styles.questCardFrontContent} ${styles.stableFrontContent}`
          : styles.questCardFrontContent}
      >
        {unknown ? (
          <>
            <span className={styles.questCardMood}>
              {t("ui.gallery.unknown")}
            </span>
            <span className={styles.questCardDivider} />
          </>
        ) : (
          <QuestCardMeta
            favorite={favorite}
            favoriteInteraction={favoriteInteraction}
            durationLabel={
              type === "countdown"
                ? t("ui.timer.countdownLimit", {
                    minutes: maximumDurationMinutes ?? suggestedDurationMinutes,
                  })
                : type === "speedrun"
                  ? t("ui.timer.stopwatch")
                  : undefined
            }
            game={game}
            minimumDurationMinutes={minimumDurationMinutes}
            durationPresentation={durationPresentation}
            moodTitle={moodTitle}
            special={special}
            suggestedDurationMinutes={suggestedDurationMinutes}
            maximumDurationMinutes={maximumDurationMinutes}
          />
        )}
        <span className={styles.questCardFrontCopy}>
          <strong className={styles.questCardFrontName}>
            {unknown ? t("ui.gallery.unknown") : name}
          </strong>
          <span className={styles.questCardFrontObjective}>
            {unknown ? (
              t("ui.gallery.unknownCard")
            ) : (
              <QuestObjectiveText objective={objective} />
            )}
          </span>
          {!unknown && (experience || repeatability === "one-time" || bestTimeMs != null) && (
            <span className={styles.questCardDetails}>
              <span className={styles.questCardDetailsRow}>
                <QuestMetadataChips experience={experience} />
                {repeatability === "one-time" && (
                  <span className={styles.oneTimeBadge}>{t("ui.session.oneTime")}</span>
                )}
              </span>
              {bestTimeMs != null && (
                <span className={styles.questCardRecord}>
                  {t("ui.gallery.personalBest")}{" "}
                  <strong>{formatRunningDuration(bestTimeMs)}</strong>
                </span>
              )}
            </span>
          )}
        </span>
      </span>
      {showWordmarkLogo && (
        <span className={styles.cardBrand} aria-hidden="true">
          <WordmarkLogo />
        </span>
      )}
    </>
  );
}
