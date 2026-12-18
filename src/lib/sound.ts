import {
  defineSound,
  ensureReady,
  setMasterVolume,
  type Layer,
  type PlayOptions,
} from "@web-kits/audio";
import { core } from "../../.web-kits";

const SOUND_ENABLED_STORAGE_KEY = "sidequest.sound.enabled.v1";
const HOVER_GAP_MS = 110;
const MASTER_VOLUME = 1.2;

// Short pitched transients give the paper and rope sounds some body on phones.
function tone(
  frequency: number | { start: number; end: number },
  gain: number,
  decay: number,
  delay = 0,
): Layer {
  return {
    source: { type: "sine", frequency },
    envelope: { attack: 0.002, decay },
    gain,
    delay,
  };
}

function brush(
  from: number,
  to: number,
  gain: number,
  attack: number,
  decay: number,
  delay = 0,
): Layer {
  return {
    source: { type: "noise", color: "white" },
    filter: {
      type: "bandpass",
      frequency: to,
      resonance: 0.85,
      envelope: { peak: from, decay: attack + decay * 0.55 },
    },
    envelope: { attack, decay },
    gain,
    delay,
  };
}

// A bright strike with a rounder, longer fundamental.
function chime(frequency: number, gain: number, decay: number, delay: number): Layer[] {
  return [
    tone(frequency, gain, decay, delay),
    tone(frequency * 2.01, gain * 0.26, decay * 0.32, delay),
  ];
}

// The high C lands on the first bounce of the revealed coin (~216 ms).
const flourish = [
  tone({ start: 290, end: 96 }, 0.14, 0.13),
  tone(196, 0.065, 0.42),
  ...chime(392, 0.1, 0.23, 0),
  ...chime(523.25, 0.09, 0.29, 0.055),
  ...chime(659.25, 0.077, 0.36, 0.105),
  ...chime(784, 0.072, 0.38, 0.15),
  ...chime(1046.5, 0.082, 0.58, 0.216),
  tone(261.63, 0.064, 0.48, 0.216),
  tone(1568, 0.032, 0.32, 0.31),
];

// Resolve the upper melody to C7 before the coin takes off.
function resolution(at: number): Layer[] {
  return [
    tone(1975.53, 0.022, 0.17, at),
    ...chime(2093, 0.031, 0.44, at + 0.065),
  ];
}

const tap = defineSound(tone(392, 0.085, 0.037));

const sounds = {
  accordionClose: defineSound(core.collapse),
  accordionOpen: defineSound(core.expand),
  buttonClick: defineSound({
    source: { type: "sine", frequency: 800 },
    envelope: { decay: 0.015, release: 0.005 },
    gain: 0.1,
  }),
  buttonHover: defineSound(core.blur),
  cardHover: defineSound(core.hover),
  moodSelect: defineSound({
    layers: [tone(440, 0.069, 0.042), tone(659.25, 0.06, 0.06, 0.054)],
  }),
  moodBack: defineSound({
    layers: [tone(659.25, 0.06, 0.042), tone(440, 0.069, 0.06, 0.054)],
  }),
  stickerSelect: defineSound(tone({ start: 1080, end: 540 }, 0.072, 0.085)),
  // Vary by at most one semitone, independent of the spin gesture's tap count.
  cardTap: () => tap({ detune: Math.random() * 200 - 100 }),
  gameSelect: defineSound({
    layers: [
      tone({ start: 720, end: 860 }, 0.05, 0.055),
      tone({ start: 320, end: 200 }, 0.049, 0.078),
      tone(1046.5, 0.018, 0.14, 0.051),
    ],
  }),
  cardSelect: defineSound({
    layers: [
      {
        source: { type: "sine", frequency: { start: 550, end: 750 } },
        envelope: { attack: 0.04, decay: 0.2, sustain: 0, release: 0.04 },
        gain: 0.01,
        delay: 0.1,
      },
      {
        source: { type: "sine", frequency: { start: 720, end: 860 } },
        envelope: { attack: 0.003, decay: 0.05, sustain: 0, release: 0.018 },
        gain: 0.05,
      },
    ],
    effects: [
      {
        type: "delay",
        time: 0.17,
        feedback: 0.05,
        feedbackFilter: { type: "lowpass", frequency: 2500 },
        mix: 0.05,
      },
    ],
  }),
  cardLift: defineSound({
    layers: [
      brush(700, 2250, 0.052, 0.026, 0.115),
      tone({ start: 360, end: 520 }, 0.028, 0.058),
    ],
  }),
  cardReturn: defineSound({
    layers: [
      brush(2300, 550, 0.067, 0.04, 0.105),
      tone({ start: 275, end: 135 }, 0.062, 0.08, 0.105),
      brush(3100, 950, 0.072, 0.002, 0.038, 0.105),
    ],
  }),
  cardSwipe: defineSound({
    layers: [
      brush(800, 2450, 0.075, 0.042, 0.122),
      brush(2200, 650, 0.045, 0.018, 0.092, 0.055),
      tone({ start: 420, end: 220 }, 0.042, 0.064, 0.072),
    ],
  }),
  cardFlip: defineSound({
    layers: [
      brush(750, 3050, 0.085, 0.06, 0.15),
      brush(2650, 510, 0.07, 0.02, 0.18, 0.12),
      tone({ start: 280, end: 160 }, 0.055, 0.074, 0.205),
    ],
  }),
  newCards: defineSound({
    layers: [
      brush(550, 2400, 0.085, 0.062, 0.15),
      tone({ start: 280, end: 420 }, 0.035, 0.068),
    ],
  }),
  cardDeal: defineSound({
    layers: [
      brush(3300, 800, 0.094, 0.003, 0.062),
      tone({ start: 490, end: 260 }, 0.048, 0.056),
    ],
  }),
  completion: defineSound({ layers: [...flourish, ...resolution(0.39)] }),
  specialCompletion: defineSound({
    layers: [
      ...flourish,
      { ...tone(1318.5, 0.032, 0.36, 0.39), pan: -0.32 },
      { ...tone(1568, 0.03, 0.32, 0.46), pan: 0.32 },
      ...resolution(0.54),
    ],
  }),
  coinFlight: defineSound({
    layers: [
      tone(784, 0.033, 0.14),
      tone(1568, 0.024, 0.19, 0.08),
      tone(2093, 0.016, 0.22, 0.32),
      tone(1568, 0.011, 0.22, 0.61),
    ],
  }),
  coinHit: defineSound({
    layers: [
      tone({ start: 330, end: 140 }, 0.098, 0.095),
      tone(1046.5, 0.081, 0.29),
      tone(2610, 0.024, 0.14),
      tone(1568, 0.043, 0.26, 0.056),
      tone(3136, 0.011, 0.13, 0.056),
      tone(2093, 0.033, 0.36, 0.126),
    ],
  }),
  coinTurn: defineSound({
    layers: [tone(1046.5, 0.043, 0.13), tone(2610, 0.013, 0.08)],
  }),
  cut: defineSound({
    layers: [
      tone(988, 0.04, 0.026),
      tone(330, 0.075, 0.075, 0.008),
      tone(196, 0.073, 0.145, 0.078),
      tone(392, 0.023, 0.072, 0.078),
    ],
  }),
  drawerClose: defineSound(core.drawerClose),
  drawerOpen: defineSound(core.drawerOpen),
  dropdownClose: defineSound(core.dropdownClose),
  dropdownOpen: defineSound(core.dropdownOpen),
  favorite: defineSound({
    layers: [tone(659.25, 0.053, 0.084), ...chime(988, 0.047, 0.17, 0.055)],
  }),
  unfavorite: defineSound({
    layers: [tone(784, 0.04, 0.064), tone(523.25, 0.043, 0.092, 0.04)],
  }),
  inputFocus: defineSound(core.focus),
  modalClose: defineSound(core.modalClose),
  modalOpen: defineSound(core.modalOpen),
  moodStep: defineSound({ ...core.hover, gain: 0.022 }),
  slide: defineSound(core.slide),
  tabSwitch: defineSound(core.tabSwitch),
  timerGrab: defineSound(tone(659.25, 0.048, 0.036)),
  toggleOff: defineSound({
    layers: [tone(784, 0.053, 0.062), tone(523.25, 0.065, 0.084, 0.04)],
  }),
  toggleOn: defineSound({
    layers: [tone(523.25, 0.061, 0.062), tone(784, 0.056, 0.095, 0.04)],
  }),
};

export type SoundName = keyof typeof sounds;
const SOUND_COOLDOWN_MS: Partial<Record<SoundName, number>> = {
  cardLift: 75,
  cardReturn: 90,
  cardSwipe: 85,
  coinTurn: 90,
  moodStep: 110,
};

let enabled = true;
let bound = false;
let masterVolumeSet = false;
let lastHoverAt = -Infinity;
const lastSoundRequestAt = new Map<SoundName, number>();

export function readSoundEnabled() {
  try {
    return window.localStorage.getItem(SOUND_ENABLED_STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

export function bindSounds() {
  if (bound || typeof document === "undefined") return;
  bound = true;

  document.addEventListener(
    "pointerover",
    (event) => {
      if (
        !(event instanceof PointerEvent) ||
        event.pointerType !== "mouse" ||
        event.buttons !== 0 ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      const card = target?.closest<HTMLElement>("[data-sound-card]");
      const button = target?.closest<HTMLButtonElement>("button");
      const soundTarget = card ?? button;
      if (
        !soundTarget ||
        soundTarget.closest("[data-sound-skip]") ||
        (button?.disabled ?? false) ||
        (event.relatedTarget instanceof Node &&
          soundTarget.contains(event.relatedTarget))
      ) {
        return;
      }

      const now = performance.now();
      if (now - lastHoverAt < HOVER_GAP_MS) return;
      lastHoverAt = now;
      playSound(card ? "cardHover" : "buttonHover");
    },
    true,
  );

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const button = target?.closest<HTMLButtonElement>("button");
      if (
        !button ||
        button.disabled ||
        button.closest(
          "[data-sound-card], [data-sound-skip], [data-sound-click-skip]",
        )
      ) {
        return;
      }
      playSound("buttonClick");
    },
    true,
  );

  document.addEventListener(
    "focusin",
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const input = target?.closest<HTMLInputElement>(
        'input:not([type]), input[type="text"], input[type="search"]',
      );
      if (input && !input.disabled && !input.closest("[data-sound-skip]")) {
        playSound("inputFocus");
      }
    },
    true,
  );
}

export function applySoundEnabled(value: boolean) {
  enabled = value;
  if (masterVolumeSet) setMasterVolume(value ? MASTER_VOLUME : 0);
  try {
    window.localStorage.setItem(SOUND_ENABLED_STORAGE_KEY, String(value));
  } catch {
    // Sound still works when storage is unavailable.
  }
}

export function playSound(sound: SoundName, options?: PlayOptions) {
  if (
    !enabled ||
    typeof window === "undefined" ||
    navigator.userActivation?.hasBeenActive === false
  ) {
    return;
  }

  const now = performance.now();
  const cooldown = SOUND_COOLDOWN_MS[sound] ?? 0;
  const lastRequest = lastSoundRequestAt.get(sound) ?? -Infinity;
  if (now - lastRequest < cooldown) return;
  lastSoundRequestAt.set(sound, now);

  void ensureReady().then(
    () => {
      if (!enabled) return;
      if (!masterVolumeSet) {
        setMasterVolume(MASTER_VOLUME);
        masterVolumeSet = true;
      }
      sounds[sound](options);
    },
    () => undefined,
  );
}
