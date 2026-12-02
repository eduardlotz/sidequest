import { motion } from "motion/react";
import { createPortal } from "react-dom";
import type { QuestCoinVariant } from "../../../../domain/quest/model";
import { QuestCoin } from "../../../../shared/quest-card/QuestCoin/QuestCoin";
import type { Point } from "../../model/activeQuestMath";
import styles from "./FlyingCoin.module.css";

export type CoinImpact = { xVelocity: number; yVelocity: number };

type Props = {
  end: Point;
  start: Point;
  variant: QuestCoinVariant;
  isMobileViewport: boolean;
  onComplete: (impact: CoinImpact) => void;
};

const times = [0, 0.12, 0.38, 0.61, 1];
const sparks = [14, 58, 103, 148, 213, 268, 317];

export function FlyingCoin({ start, end, variant, isMobileViewport, onComplete }: Props) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const lift = isMobileViewport ? 45 : 72;
  return createPortal(
    <div className={styles.origin} style={{ left: start.x, top: start.y }} aria-hidden="true">
      <motion.span
        className={styles.ring}
        initial={{ scale: 0.2, opacity: 0.9 }}
        animate={{ scale: 2.4, opacity: 0 }}
        transition={{ duration: 0.42, ease: "easeOut" }}
      />
      {sparks.map((angle, index) => {
        const radians = angle * Math.PI / 180;
        const radius = 44 + (index % 3) * 11;
        return (
          <motion.span
            className={styles.spark}
            key={angle}
            initial={{ opacity: 1, scale: 0.5 }}
            animate={{
              opacity: [1, 1, 0],
              scale: [0.5, 1.15, 0.2],
              x: Math.cos(radians) * radius,
              y: Math.sin(radians) * radius,
              rotate: angle,
            }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        );
      })}
      <motion.span
        className={styles.flight}
        initial={{ x: 0, y: 0, scale: 0.4 }}
        animate={{
          x: [0, 0, dx * 0.06, dx * 0.35, dx],
          y: [0, -lift * 0.42, -lift, dy * 0.58 - lift * 0.42, dy],
          scale: [0.4, 1.56, isMobileViewport ? 1.65 : 2.25, 1.2, 0.25],
        }}
        transition={{ duration: 1.18, times, ease: ["easeOut", "easeOut", "easeInOut", "easeIn"] }}
        onAnimationComplete={() => onComplete({ xVelocity: dx * 4, yVelocity: dy * 3 })}
      >
        <motion.span
          className={styles.tumble}
          initial={{ rotateY: -24, rotateX: 16, rotateZ: -14 }}
          animate={{
            rotateY: [-24, -4, 177, 186, 720],
            rotateX: [16, -20, 0],
            rotateZ: [-14, 12, 0],
          }}
          transition={{
            duration: 1.18,
            ease: "easeInOut",
            rotateY: { duration: 1.18, times: [0, 0.16, 0.36, 0.55, 1], ease: "easeInOut" },
          }}
        >
          <QuestCoin variant={variant} depth />
        </motion.span>
      </motion.span>
    </div>,
    document.body,
  );
}
