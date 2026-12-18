import {
  animate,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "motion/react";
import {
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { playSound } from "../../../../lib/sound";

const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value));

type Options = {
  reduceMotion: boolean;
  onCycle: () => void;
  onExit: () => void;
  onReturn: () => void;
  onComplete: () => void;
};

export function useCardStackDrag({
  reduceMotion,
  onCycle,
  onExit,
  onReturn,
  onComplete,
}: Options) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, (value) =>
    reduceMotion ? 0 : clamp(value * 0.08, 10),
  );
  const suppressClick = useRef(false);
  const pointerStart = useRef<{ x: number; y: number; width: number; height: number } | null>(null);
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  const returnFrame = useRef<number | null>(null);

  useEffect(
    () => () => {
      animation.current?.stop();
      if (returnFrame.current !== null)
        window.cancelAnimationFrame(returnFrame.current);
    },
    [],
  );

  function moveTo(
    nextX: number,
    nextY: number,
    returning: boolean,
    onComplete: () => void,
  ) {
    animation.current?.stop();
    const fromX = x.get();
    const fromY = y.get();
    animation.current = animate(0, 1, {
      ...(returning
        ? {
            type: "spring" as const,
            stiffness: 420,
            damping: 34,
            mass: 0.58,
            restDelta: 0.5,
            restSpeed: 25,
          }
        : { duration: 0.2, ease: [0.22, 0.8, 0.24, 1] as const }),
      onUpdate: (progress) => {
        x.set(fromX + (nextX - fromX) * progress);
        y.set(fromY + (nextY - fromY) * progress);
      },
      onComplete,
    });
  }

  function finish(
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) {
    const offsetDistance = Math.hypot(info.offset.x, info.offset.y);
    const velocity = Math.hypot(info.velocity.x, info.velocity.y);

    const flicked = event.type !== "pointercancel" && (offsetDistance > 58 || velocity > 520);
    suppressClick.current = true;

    if (flicked) {
      const directionX = info.offset.x + info.velocity.x * 0.12;
      const directionY = info.offset.y + info.velocity.y * 0.12;
      const directionLength = Math.hypot(directionX, directionY) || 1;

      const unitX = directionX / directionLength;
      const unitY = directionY / directionLength;

      const { width, height } = pointerStart.current ?? { width: 0, height: 0 };
      const exitX =
        Math.abs(unitX) < 0.001
          ? Infinity
          : ((window.innerWidth + width) / 2 + 12) / Math.abs(unitX);

      const exitY =
        Math.abs(unitY) < 0.001
          ? Infinity
          : ((window.innerHeight + height) / 2 + 12) / Math.abs(unitY);

      const exitDistance = Math.max(
        Math.min(exitX, exitY),
        offsetDistance + 140,
      );

      onExit();
      onCycle();

      if (reduceMotion) {
        x.set(0);
        y.set(0);
        onReturn();
        onComplete();
      } else {
        moveTo(unitX * exitDistance, unitY * exitDistance, false, () => {
          onReturn();
          returnFrame.current = window.requestAnimationFrame(() => {
            returnFrame.current = null;
            moveTo(0, 0, true, onComplete);
          });
        });
      }
    } else {
      moveTo(0, 0, true, () => {});
    }
  }

  return {
    x,
    y,
    rotate,
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => {
      pointerStart.current = {
        x: event.clientX,
        y: event.clientY,
        width: event.currentTarget.clientWidth,
        height: event.currentTarget.clientHeight,
      };
      suppressClick.current = false;
    },
    isDragClick: (event: ReactMouseEvent) => {
      if (event.detail === 0) return false;
      const start = pointerStart.current;
      return suppressClick.current || Boolean(start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8);
    },
    onDragStart: () => {
      suppressClick.current = true;
      playSound("cardLift");
    },
    onDragEnd: finish,
  };
}
