import type { CSSProperties } from "react";
import discoveryCoinReverse from "../../../assets/quest-coin-reverse-discovery.webp";
import timedCoinReverse from "../../../assets/quest-coin-reverse-timed.webp";
import questCoinReverse from "../../../assets/quest-coin-reverse.webp";
import type { QuestRarity } from "../../../data/questRarity";
import type { QuestCoinVariant } from "../../../domain/quest/model";
import { CoinIcon } from "../../ui/Icons/Icons";
import styles from "./QuestCoin.module.css";

const reverseArtwork = {
  quest: questCoinReverse,
  discovery: discoveryCoinReverse,
  timed: timedCoinReverse,
} satisfies Record<QuestCoinVariant, string>;
const rimAngles = Array.from({ length: 32 }, (_, index) => `${index * 360 / 32}deg`);

// Keep decoded art available before the first reward animation.
const preloadedReverses = new Map<QuestCoinVariant, HTMLImageElement>();

export function preloadQuestCoinReverse(variant: QuestCoinVariant) {
  if (preloadedReverses.has(variant)) return;
  const image = new Image();
  preloadedReverses.set(variant, image);
  image.decoding = "async";
  image.src = reverseArtwork[variant];
  void image.decode().catch(() => {
    preloadedReverses.delete(variant);
  });
}

export function QuestCoin({ variant, rarity = "standard", depth = false, showRim = depth, faceImage }: {
  variant: QuestCoinVariant;
  rarity?: QuestRarity;
  depth?: boolean;
  showRim?: boolean;
  faceImage?: string;
}) {
  return (
    <span className={styles.coin} data-variant={variant} data-rarity={rarity === "special" && !faceImage ? rarity : undefined} data-depth={depth || undefined} aria-hidden="true">
      {depth && <>
        {showRim && <span className={styles.rim}>
          {rimAngles.map((angle) => (
            <span className={styles.rimSegment} key={angle} style={{ "--rim-angle": angle } as CSSProperties} />
          ))}
        </span>}
        <span className={styles.back}>
          <img className={styles.backArtwork} src={reverseArtwork[variant]} alt="" draggable={false} />
        </span>
      </>}
      <span className={styles.front} data-illustrated={faceImage ? true : undefined}>
        {faceImage ? <img src={faceImage} alt="" draggable={false} /> : <CoinIcon />}
      </span>
    </span>
  );
}
