import { motion, useTransform } from "motion/react";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus";
import { useId } from "react";
import { resolveGameVisual } from "../../../../data/gameVisuals";
import type { LibraryGame } from "../../../../domain/library/model";
import { GameIcon } from "../../../../shared/ui/Icons/GameIcon";
import type { ArcCardBodyProps } from "../ArcDeck/ArcCard";
import { SelectionCardBody } from "../SelectionCard/SelectionCard";
import styles from "./GameCard.module.css";

export function GameCard({
  item: game, selected,
  centeredTiltEffects, illustrationX,
}: ArcCardBodyProps<LibraryGame> & { selected?: boolean }) {
  const visual = resolveGameVisual(game, game.installmentId);
  const patternId = useId();
  const coverX = useTransform(illustrationX, (x) => x * 0.3);
  return (
    <SelectionCardBody className={styles.body}>
      <span className={styles.coverClip}>
        <motion.span className={styles.cover} style={{ x: centeredTiltEffects ? coverX : 0 }}>
          {visual.kind === "artwork" ? (
            <img src={visual.src} alt="" draggable={false} decoding="async" loading="lazy" />
          ) : (
            <svg aria-hidden="true" style={{ backgroundColor: visual.color, color: visual.foreground }}>
              <defs>
                <pattern id={patternId} width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
                  <GameIcon icon={visual.iconId} size={19} x={8} y={8} opacity={0.36} />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#${patternId})`} />
            </svg>
          )}
        </motion.span>
      </span>
      <span className={styles.gradient} />
      <span className={styles.content}>
        <strong className={styles.title}>{game.name}</strong>
      </span>
      {selected !== undefined && (
        <span className={styles.selection} aria-hidden="true">
          {selected ? <CheckIcon weight="bold" /> : <PlusIcon weight="bold" />}
        </span>
      )}
    </SelectionCardBody>
  );
}
