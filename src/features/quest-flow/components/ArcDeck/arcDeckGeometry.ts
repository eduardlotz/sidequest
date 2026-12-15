import type { PlayLayoutMode } from "../../playLayoutContext";
import { clamp } from "./arcDeckMath";

export type ArcCardShape = "landscape" | "portrait";

export type ArcGeometry = {
  radiusX: number;
  radiusY: number;
  angle: number;
  cardGap: number;
  sideTilt: number;
};

const GAME_ARCS: Record<PlayLayoutMode, ArcGeometry> = {
  compact: { radiusX: 880, radiusY: 1000, angle: 20, cardGap: 300, sideTilt: 35 },
  paired: { radiusX: 1023.3, radiusY: 1000, angle: 20, cardGap: 350, sideTilt: 35 },
  wide: { radiusX: 994, radiusY: 1000, angle: 20, cardGap: 340, sideTilt: 35 },
};

const COMPACT_MOOD_WIDTH = 680;
const FLAT_MOOD_MAX_WIDTH = 820;
const WIDE_MOOD_WIDTH = 1100;

export function moodArcProgress(width: number) {
  return clamp((width - COMPACT_MOOD_WIDTH) / (WIDE_MOOD_WIDTH - COMPACT_MOOD_WIDTH), 0, 1);
}

const flatMoodProgress = moodArcProgress(FLAT_MOOD_MAX_WIDTH);

export function getArcGeometry(
  shape: ArcCardShape,
  mode: PlayLayoutMode,
  moodProgress: number,
  moodWidth: number,
): ArcGeometry {
  if (shape === "portrait") return GAME_ARCS[mode];

  const tiltProgress = clamp((moodProgress - flatMoodProgress) / (1 - flatMoodProgress), 0, 1);
  // Keep a peek of the neighboring cards even on narrow phones.
  const narrowInset = moodWidth > 0 ? clamp((440 - moodWidth) / 120, 0, 1) : 0;
  // Keep the drag and wheel distance in step with the spacing of the cards.
  return {
    radiusX: 650 + 400 * moodProgress - 120 * narrowInset,
    radiusY: 1000,
    angle: 26 + 2 * moodProgress,
    cardGap: 330 + 190 * moodProgress - 53 * narrowInset,
    sideTilt: 35 * tiltProgress,
  };
}
