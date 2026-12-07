import type { QuestTypeId } from "../../../data/questTraits";
import { motion, type HTMLMotionProps } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import styles from "./QuestCard.module.css";
import { QuestCardFront } from "../QuestCardFront/QuestCardFront";
import type { GameReference } from "../../../data/gameTypes";
import type { QuestRarity } from "../../../data/questRarity";
import type { QuestExperience, QuestRepeatability } from "../../../data/questTypes";

// Keep the glint stable across renders without synchronizing different cards.
function idleFoilPeriod(key: string) {
  let hash = 0;
  for (const char of key) hash = (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0;
  return `${6000 + (hash % 3001)}ms`;
}

type Props = {
  experience?: QuestExperience;
  children?: ReactNode;
  className?: string;
  completed?: boolean;
  favorite?: boolean;
  favoriteInteraction?: boolean;
  unknown?: boolean;
  rarity?: QuestRarity;
  foilReveal?: boolean;
  repeatability?: QuestRepeatability;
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
  preserveTextLayout?: boolean;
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
  foilReveal = false,
  repeatability,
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
  preserveTextLayout = false,
}: Props) {
  const special = !unknown && rarity === "special";
  return (
    <motion.span
      className={[styles.questCardSurface, special && styles.specialCard, className].filter(Boolean).join(" ")}
      data-rarity={unknown ? undefined : rarity}
      data-completed={completed || undefined}
      data-foil-reveal={(special && foilReveal) || undefined}
      data-unknown={unknown || undefined}
      style={style}
    >
      {special ? (
        <span className={styles.foilPlane} aria-hidden="true">
          {/* Invisible reference points track the perspective of the foil. */}
          <span className={styles.foilProbe} data-foil-corner="top-left" />
          <span className={styles.foilProbe} data-foil-corner="top-right" />
          <span className={styles.foilProbe} data-foil-corner="bottom-right" />
          <span className={styles.foilProbe} data-foil-corner="bottom-left" />
          <span className={styles.foilPatch}>
            <span className={styles.foilFlash} />
            <span
              className={styles.foilIdleGlint}
              style={{ "--foil-idle-period": idleFoilPeriod(`${game?.id ?? ""}:${name}`) } as CSSProperties}
            />
          </span>
        </span>
      ) : (
        <span className={styles.cardShimmer} aria-hidden="true" />
      )}
      <QuestCardFront
        experience={experience}
        favorite={favorite}
        favoriteInteraction={favoriteInteraction}
        unknown={unknown}
        special={special}
        repeatability={repeatability}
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
        preserveTextLayout={preserveTextLayout}
      />
      {children}
    </motion.span>
  );
}
