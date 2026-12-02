import { CheckIcon, CompassIcon, TimerIcon } from "@phosphor-icons/react";
import type { QuestCoinVariant } from "../../../domain/quest/model";
import { CoinIcon } from "../../ui/Icons/Icons";
import styles from "./QuestCoin.module.css";

const symbols = {
  quest: CheckIcon,
  discovery: CompassIcon,
  timed: TimerIcon,
};

export function QuestCoin({ variant, depth = false }: { variant: QuestCoinVariant; depth?: boolean }) {
  const Symbol = symbols[variant];
  return (
    <span className={styles.coin} data-variant={variant} data-depth={depth || undefined} aria-hidden="true">
      {depth && <>
        <span className={styles.rim} />
        <span className={styles.back}><Symbol weight="bold" /></span>
      </>}
      <span className={styles.front}><CoinIcon /></span>
    </span>
  );
}
