export const CARD_ENTER = {
  duration: 0.26,
  ease: [0.2, 1.65, 0.42, 1],
  opacity: { duration: 0.12 },
} as const;

export const CARD_EXIT = {
  opacity: 0,
  scale: 0.9,
  transition: {
    duration: 0.14,
    ease: [0.55, -0.5, 0.8, 0.6],
    opacity: { duration: 0.14 },
  },
} as const;

export function controlFade(reduceMotion: boolean) {
  return {
    initial: reduceMotion ? false as const : { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: reduceMotion ? 0 : 0.14 },
  };
}
