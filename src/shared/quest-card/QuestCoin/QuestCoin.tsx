import type { CSSProperties } from "react";
import { CheckIcon, CompassIcon, TimerIcon } from "@phosphor-icons/react";
import type { QuestCoinVariant } from "../../../domain/quest/model";
import { CoinIcon } from "../../ui/Icons/Icons";
import styles from "./QuestCoin.module.css";

const symbols = {
  quest: CheckIcon,
  discovery: CompassIcon,
  timed: TimerIcon,
};
const rimAngles = Array.from({ length: 32 }, (_, index) => `${index * 360 / 32}deg`);

export function QuestCoin({ variant, depth = false, faceImage }: {
  variant: QuestCoinVariant;
  depth?: boolean;
  faceImage?: string;
}) {
  const Symbol = symbols[variant];
  return (
    <span className={styles.coin} data-variant={variant} data-depth={depth || undefined} aria-hidden="true">
      {depth && <>
        <span className={styles.rim}>
          {rimAngles.map((angle) => (
            <span className={styles.rimSegment} key={angle} style={{ "--rim-angle": angle } as CSSProperties} />
          ))}
        </span>
        <span className={styles.back}><Symbol weight="bold" /></span>
      </>}
      <span className={styles.front} data-illustrated={faceImage ? true : undefined}>
        {faceImage ? <img src={faceImage} alt="" draggable={false} /> : <CoinIcon />}
      </span>
    </span>
  );
}
