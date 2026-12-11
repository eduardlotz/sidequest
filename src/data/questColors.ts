import type { CSSProperties } from "react";
import type { MoodId } from "./moods";

type QuestAccent = {
  color: string;
  rgb: `${number} ${number} ${number}`;
};

export type QuestAccentStyle = CSSProperties & {
  "--accent": string;
  "--accent-rgb": string;
};

type MoodCardStyle = CSSProperties & {
  "--mood-card-accent": string;
  "--mood-card-title": string;
  "--mood-card-light-surface": string;
};

export const QUEST_ACCENT_BY_MOOD: Record<MoodId, QuestAccent> = {
  relax: { color: "#65D6B4", rgb: "101 214 180" },
  explore: { color: "#F7B955", rgb: "247 185 85" },
  progress: { color: "#55A9FF", rgb: "85 169 255" },
  create: { color: "#FF7AD9", rgb: "255 122 217" },
  challenge: { color: "#FF626B", rgb: "255 98 107" },
  connect: { color: "#C8F04A", rgb: "200 240 74" },
  nostalgic: { color: "#C88BFF", rgb: "200 139 255" },
  overwhelmed: { color: "#FF9F6E", rgb: "255 159 110" },
  restless: { color: "#FFCF4A", rgb: "255 207 74" },
  focused: { color: "#6E8BFF", rgb: "110 139 255" },
  curious: { color: "#4FE0C1", rgb: "79 224 193" },
  "low-energy": { color: "#9BA7C9", rgb: "155 167 201" },
};

const MOOD_CARD_COLORS: Record<MoodId, { title: string; lightSurface: string }> = {
  relax: { title: "#cce7d5", lightSurface: "#15271f" },
  explore: { title: "#f0cb72", lightSurface: "#291f0e" },
  progress: { title: "#c8e0f3", lightSurface: "#101d2b" },
  create: { title: "#f3c5e3", lightSurface: "#2c1527" },
  challenge: { title: "#f2c2c7", lightSurface: "#2b1317" },
  connect: { title: "#dae9ae", lightSurface: "#1d260f" },
  nostalgic: { title: "#dcc8e9", lightSurface: "#21152d" },
  overwhelmed: { title: "#f0cbb4", lightSurface: "#2d1b12" },
  restless: { title: "#eee0ae", lightSurface: "#2b230f" },
  focused: { title: "#cbd6ef", lightSurface: "#161a2e" },
  curious: { title: "#c2e9e1", lightSurface: "#102724" },
  "low-energy": { title: "#d0d5e4", lightSurface: "#191c28" },
};

export function getMoodCardStyle(moodId: MoodId): MoodCardStyle {
  const { title, lightSurface } = MOOD_CARD_COLORS[moodId];
  return {
    "--mood-card-accent": QUEST_ACCENT_BY_MOOD[moodId].color,
    "--mood-card-title": title,
    "--mood-card-light-surface": lightSurface,
  };
}

export function getMoodAccentStyle(moodId: MoodId): QuestAccentStyle {
  const accent = QUEST_ACCENT_BY_MOOD[moodId];
  return {
    "--accent": accent.color,
    "--accent-rgb": accent.rgb,
  };
}
