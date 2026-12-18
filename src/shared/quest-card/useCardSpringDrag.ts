import { useMotionValue, useSpring, type HTMLMotionProps } from "motion/react";
import { playSound } from "../../lib/sound";

export function useCardSpringDrag(
  reduceMotion: boolean,
  onDragEnd?: HTMLMotionProps<"div">["onDragEnd"],
) {
  const rotationTarget = useMotionValue(0);
  const rotate = useSpring(rotationTarget, {
    stiffness: 300,
    damping: 25,
    mass: 0.6,
  });

  return {
    style: { rotate },
    drag: true,
    dragConstraints: { top: 0, right: 0, bottom: 0, left: 0 },
    dragElastic: 0.5,
    dragMomentum: true,
    dragTransition: { bounceStiffness: 320, bounceDamping: 28 },
    whileDrag: { scale: reduceMotion ? 1 : 1.018 },
    onDragStart: () => playSound("cardLift"),
    onDrag: (_, info) => {
      if (!reduceMotion) {
        rotationTarget.set(Math.max(-7, Math.min(7, info.offset.x * 0.04)));
      }
    },
    onDragEnd: (event, info) => {
      rotationTarget.set(0);
      onDragEnd?.(event, info);
    },
  } satisfies HTMLMotionProps<"div">;
}
