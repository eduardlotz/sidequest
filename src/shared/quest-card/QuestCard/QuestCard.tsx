import type { QuestTypeId } from "../../../data/questTraits";
import { motion, type HTMLMotionProps } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import styles from "./QuestCard.module.css";
import { QuestCardFront } from "../QuestCardFront/QuestCardFront";
import type { GameReference } from "../../../data/gameTypes";
import type { QuestRarity } from "../../../data/questRarity";
import type { QuestExperience, QuestRepeatability } from "../../../data/questTypes";

const FOIL_SPARKLES = [
  [9, 8, 2.4], [85, 12, 3.6], [31, 20, 1.6], [92, 33, 2.5],
  [12, 42, 2], [76, 48, 3], [23, 58, 2.4], [87, 64, 1.8],
  [49, 69, 3.8], [8, 76, 2.8], [69, 80, 2], [33, 87, 3],
  [91, 91, 3.6], [56, 95, 2],
] as const;

type Props = {
  experience?: QuestExperience;
  children?: ReactNode;
  className?: string;
  completed?: boolean;
  favorite?: boolean;
  favoriteInteraction?: boolean;
  unknown?: boolean;
  rarity?: QuestRarity;
  repeatability?: QuestRepeatability;
  sessionAlternative?: boolean;
  bestTimeMs?: number | null;
  game?: GameReference | null;
  type: QuestTypeId;
  minimumDurationMinutes: number;
  durationPresentation?: "estimate" | "range";
  moodTitle: string;
  name: string;
  objective: string;
  style?: HTMLMotionProps<"span">["style"];
  suggestedDurationMinutes: number;
  maximumDurationMinutes?: number;
  showWordmarkLogo?: boolean;
};

export function QuestCard({
  experience,
  children,
  className,
  completed = false,
  favorite = false,
  favoriteInteraction = false,
  unknown = false,
  rarity = "standard",
  repeatability,
  sessionAlternative,
  bestTimeMs,
  game = null,
  type,
  minimumDurationMinutes,
  durationPresentation,
  moodTitle,
  name,
  objective,
  style,
  suggestedDurationMinutes,
  maximumDurationMinutes,
  showWordmarkLogo = true,
}: Props) {
  return (
    <motion.span
      className={[styles.questCardSurface, !unknown && rarity === "special" && styles.specialCard, className].filter(Boolean).join(" ")}
      data-rarity={unknown ? undefined : rarity}
      data-completed={completed || undefined}
      data-session-alternative={sessionAlternative || undefined}
      data-unknown={unknown || undefined}
      style={style}
    >
      <span className={styles.cardShimmer} aria-hidden="true">
        {!unknown && rarity === "special" && (
          <>
            <span className={styles.foilCorner} data-foil-corner="top-left" />
            <span className={styles.foilCorner} data-foil-corner="top-right" />
            <span className={styles.foilCorner} data-foil-corner="bottom-right" />
            <span className={styles.foilCorner} data-foil-corner="bottom-left" />
          </>
        )}
      </span>
      {!unknown && rarity === "special" && (
        <span className={styles.foilSparkles} aria-hidden="true">
          {FOIL_SPARKLES.map(([x, y, size], index) => (
            <span
              className={styles.foilSparkle}
              key={index}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                "--sparkle-size": `${size}cqw`,
                "--sparkle-delay": `${-index * 0.47}s`,
              } as CSSProperties}
            />
          ))}
        </span>
      )}
      <QuestCardFront
        experience={experience}
        favorite={favorite}
        favoriteInteraction={favoriteInteraction}
        unknown={unknown}
        repeatability={repeatability}
        sessionAlternative={sessionAlternative}
        bestTimeMs={bestTimeMs}
        game={game}
        type={type}
        minimumDurationMinutes={minimumDurationMinutes}
        durationPresentation={durationPresentation}
        moodTitle={moodTitle}
        name={name}
        objective={objective}
        suggestedDurationMinutes={suggestedDurationMinutes}
        maximumDurationMinutes={maximumDurationMinutes}
        showWordmarkLogo={showWordmarkLogo}
      />
      {children}
    </motion.span>
  );
}
