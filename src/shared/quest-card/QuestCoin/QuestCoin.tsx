import type { CSSProperties } from "react";
import goldCoinReverse from "../../../assets/quest-coin-reverse.webp";
import specialCoinFront from "../../../assets/quest-coin-special-front.png";
import specialCoinReverse from "../../../assets/quest-coin-special-reverse.png";
import type { QuestCoinVariant } from "../../../domain/quest/model";
import { CoinIcon } from "../../ui/Icons/Icons";
import styles from "./QuestCoin.module.css";

const reverseArtwork = {
  gold: goldCoinReverse,
  special: specialCoinReverse,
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

export function QuestCoin({ variant = "gold", depth = false, showRim = depth, faceImage }: {
  variant?: QuestCoinVariant;
  depth?: boolean;
  showRim?: boolean;
  faceImage?: string;
}) {
  const special = variant === "special" && !faceImage;
  return (
    <span className={styles.coin} data-variant={special ? "special" : "gold"} data-depth={depth || undefined} aria-hidden="true">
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
        {faceImage || special
          ? <img src={faceImage ?? specialCoinFront} alt="" draggable={false} />
          : <CoinIcon />}
      </span>
    </span>
  );
}
