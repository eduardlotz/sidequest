import { usePresence } from "motion/react";
import { useEffectEvent, useLayoutEffect, useRef } from "react";

const hidden = { opacity: 0, scale: "0.86", translate: "0 8px" };
const shown = { opacity: 1, scale: "1", translate: "0 0" };

export function usePickerStagger(enabled: boolean, reduceMotion: boolean) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [present, safeToRemove] = usePresence(enabled);
  const finishExit = useEffectEvent(() => safeToRemove?.());
  const running = useRef<Animation[]>([]);

  useLayoutEffect(() => () => {
    running.current.forEach(animation => animation.cancel());
  }, []);

  // The panel is keyed by step. Searches and toggles should never restart the stagger.
  useLayoutEffect(() => {
    if (!enabled) return;
    const viewport = scrollRef.current;
    if (!viewport || reduceMotion) {
      running.current.forEach(animation => animation.cancel());
      if (!present) finishExit();
      return;
    }

    const bounds = viewport.getBoundingClientRect();
    const items = Array.from(viewport.querySelectorAll<HTMLElement>("[data-game-option], h3, [data-filter-choice]"))
      .filter(item => {
        const rect = item.getBoundingClientRect();
        return rect.bottom > bounds.top && rect.top < bounds.bottom;
      });
    if (!present) items.reverse();

    // Read interrupted entrances before cancelling them so a quick Back never flashes.
    const starts = items.map(item => {
      if (present) return hidden;
      const { opacity, scale, translate } = getComputedStyle(item);
      return { opacity, scale, translate };
    });
    running.current.forEach(animation => animation.cancel());
    const interval = Math.min(present ? 24 : 14, (present ? 200 : 105) / Math.max(1, items.length - 1));
    const animations = items.map((item, index) => item.animate(
      [starts[index], present ? shown : hidden],
      {
        delay: (present ? 80 : 0) + index * interval,
        duration: present ? 260 : 140,
        easing: present ? "cubic-bezier(0.2, 1.65, 0.42, 1)" : "ease-in",
        fill: present ? "backwards" : "both",
      },
    ));
    running.current = animations;
    if (present) return;

    let cancelled = false;
    Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
      if (!cancelled) finishExit();
    });
    return () => { cancelled = true; };
  }, [enabled, present, reduceMotion]);

  return { present, scrollRef };
}
