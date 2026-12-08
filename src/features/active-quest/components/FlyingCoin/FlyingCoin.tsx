import { motion } from "motion/react";
import { createPortal } from "react-dom";
import type { QuestRarity } from "../../../../data/questRarity";
import type { QuestCoinVariant } from "../../../../domain/quest/model";
import { QuestCoin } from "../../../../shared/quest-card/QuestCoin/QuestCoin";
import coinStyles from "../../../../shared/quest-card/QuestCoin/QuestCoin.module.css";
import styles from "./FlyingCoin.module.css";

export type CoinFlightPath = { from: DOMRectReadOnly; to: DOMRectReadOnly };
export type CoinReward = {
  variant: QuestCoinVariant;
  rarity: QuestRarity;
  impact?: { xVelocity: number; yVelocity: number };
};

type Props = CoinFlightPath & {
  variant: QuestCoinVariant;
  rarity: QuestRarity;
  isMobileViewport: boolean;
  onComplete: (reward: CoinReward) => void;
};

const FLIGHT_COIN_SIZE = 58;
const FLIGHT_DURATION = 1.18;
const PATH_SEGMENTS = 24;
const flightTimes = Array.from({ length: PATH_SEGMENTS + 1 }, (_, index) => index / PATH_SEGMENTS);
const sparks = [14, 58, 103, 148, 213, 268, 317];

export function FlyingCoin({ from, to, variant, rarity, isMobileViewport, onComplete }: Props) {
  const start = { x: from.left + from.width / 2, y: from.top + from.height / 2 };
  const end = { x: to.left + to.width / 2, y: to.top + to.height / 2 };
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const startScale = from.width / FLIGHT_COIN_SIZE;
  const endScale = to.width / FLIGHT_COIN_SIZE;
  const lift = Math.min(isMobileViewport ? 104 : 144, Math.max(52, start.y - 36));
  const sidewaysLift = 40 * Math.max(0, 1 - Math.abs(dx) / 180);
  const launch = { x: dx * 0.08 - sidewaysLift, y: -lift };
  const approach = { x: dx * 0.64, y: dy + Math.min(115, Math.max(50, Math.abs(dy) * 0.24)) };
  const pathAcceleration = 0.48;
  const arc = flightTimes.map((time) => {
    const progress = time * (1 - pathAcceleration + pathAcceleration * time);
    const remaining = 1 - progress;
    const launchWeight = 3 * remaining ** 2 * progress;
    const approachWeight = 3 * remaining * progress ** 2;
    const endWeight = progress ** 3;
    return {
      // The portal is laid out at the destination and starts inverted to the card's coin.
      x: launch.x * launchWeight + approach.x * approachWeight + dx * (endWeight - 1),
      y: launch.y * launchWeight + approach.y * approachWeight + dy * (endWeight - 1),
    };
  });
  const landingSpeed = 3 * (1 + pathAcceleration) / FLIGHT_DURATION;
  const pathTransition = { duration: FLIGHT_DURATION, times: flightTimes, ease: "linear" } as const;
  return createPortal(
    <div
      className={`${styles.destination} ${coinStyles.rewardPalette}`}
      style={{ left: end.x, top: end.y, fontSize: FLIGHT_COIN_SIZE }}
      data-coin-variant={variant}
      data-rarity={rarity}
      aria-hidden="true"
    >
      <div className={styles.launch} style={{ left: -dx, top: -dy }}>
        <motion.span
          className={styles.ring}
          initial={{ scale: startScale, opacity: 0.65 }}
          animate={{ scale: startScale * 1.6, opacity: 0 }}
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
      </div>
      <motion.span
        className={styles.flight}
        initial={{ x: -dx, y: -dy, scale: startScale }}
        animate={{
          x: arc.map((point) => point.x),
          y: arc.map((point) => point.y),
          scale: [startScale, Math.max(startScale, 1.52), isMobileViewport ? 1.78 : 2.18, 1.4, endScale],
        }}
        transition={{
          x: pathTransition,
          y: pathTransition,
          scale: {
            duration: FLIGHT_DURATION,
            times: [0, 0.15, 0.34, 0.66, 1],
            ease: ["easeOut", "easeOut", "easeInOut", "easeIn"],
          },
        }}
        onAnimationComplete={() => onComplete({
          variant,
          rarity,
          impact: {
            xVelocity: (dx - approach.x) * landingSpeed,
            yVelocity: (dy - approach.y) * landingSpeed,
          },
        })}
      >
        <motion.span
          className={styles.tumble}
          initial={{ rotateY: 0, rotateX: 0, rotateZ: 0 }}
          animate={{
            rotateY: [0, -8, 177, 202, 447, 720],
            rotateX: [0, -17, 12, -8, 0],
            rotateZ: [0, -5, 14, 0],
          }}
          transition={{
            duration: FLIGHT_DURATION,
            ease: "easeInOut",
            rotateY: {
              duration: FLIGHT_DURATION,
              times: [0, 0.14, 0.35, 0.47, 0.77, 1],
              ease: ["easeOut", "easeInOut", "easeIn", "linear", "linear"],
            },
          }}
        >
          <QuestCoin variant={variant} rarity={rarity} depth />
        </motion.span>
      </motion.span>
    </div>,
    document.body,
  );
}
