import { animate, motion, useMotionValue } from "motion/react";
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import { useTiltEffect } from "../../../hooks/useTiltEffect";
import { playSound } from "../../../lib/sound";
import {
  createCardFlip,
  type CardFlipDirection,
  type CardSurfacePose,
} from "../../../lib/cardMotion";
import { CARD_CLICK_FLIP_EASE, CARD_FLIP_EASE } from "../../motion/transitions";
import { QuestCardBack } from "../QuestCardBack/QuestCardBack";
import styles from "./InteractiveQuestCard.module.css";

export const COMPLETION_FLIP_DURATION_MS = 1_200;
const CLICK_FLIP_DURATION_MS = 720;
const CARD_TRIPLE_CLICK_WINDOW_MS = 520;
// Match Motion's default drag threshold. Check the pointer before a click can fire.
const CARD_DRAG_THRESHOLD_PX = 3;

type CompletionCallbacks = { onHidden: () => void; onReveal: () => void };
export type InteractiveQuestCardHandle = {
  capturePose: () => CardSurfacePose;
  complete: (callbacks: CompletionCallbacks) => void;
  wobble: () => void;
};

type Props = {
  ref?: Ref<InteractiveQuestCardHandle>;
  hitAreaRef?: Ref<HTMLElement>;
  children: ReactNode;
  overlay?: ReactNode;
  controls?: ReactNode;
  className?: string;
  label: string;
  describedBy?: string;
  mainFocus?: boolean;
  reduceMotion: boolean;
  flipOnClick?: "single" | "triple" | false;
  press?: boolean;
  disabled?: boolean;
  dragEnabled?: boolean;
  hoverEnabled?: boolean;
  floating?: boolean;
  floatPaused?: boolean;
  showBack?: boolean;
  onPointerLeave?: (event: PointerEvent<HTMLElement>) => void;
  onActivate?: () => void;
  onDoubleActivate?: () => void;
  pressed?: boolean;
};

export function InteractiveQuestCard({
  ref,
  hitAreaRef,
  children,
  overlay,
  controls,
  className,
  label,
  describedBy,
  mainFocus,
  reduceMotion,
  flipOnClick = false,
  press = true,
  disabled = false,
  dragEnabled = false,
  hoverEnabled = true,
  floating = false,
  floatPaused = false,
  showBack = true,
  onPointerLeave,
  onActivate,
  onDoubleActivate,
  pressed,
}: Props) {
  const [cardFlipActive, setCardFlipActive] = useState(false);
  const cardClickTimesRef = useRef<number[]>([]);
  const favoriteTapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerPressRef = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressPointerClickRef = useRef(false);
  const onDoubleActivateRef = useRef(onDoubleActivate);
  const doubleActivationEnabled = Boolean(onDoubleActivate);
  const cardFlipAnimationRef = useRef<{ stop: () => void } | null>(null);
  const cardFlipDirectionRef = useRef<CardFlipDirection>(1);
  const wobbleRotation = useMotionValue(0);
  const wobbleScaleX = useMotionValue(1);
  const wobbleScaleY = useMotionValue(1);
  const wobbleAnimationsRef = useRef<Array<{ stop: () => void }>>([]);
  const floatRef = useRef<HTMLDivElement>(null);
  const {
    handlePointerEnter,
    handlePointerDown,
    handlePointerLeave,
    handlePointerMove,
    handlePointerUp,
    freezeTilt,
    unfreezeTilt,
    rotateX,
    rotateY,
    scale,
  } = useTiltEffect({
    hoverScale: 1.012,
    maxTilt: 16,
    press: press
      ? {
          maxTilt: 30,
          onStart: (direction) => {
            cardFlipDirectionRef.current = direction;
          },
          scale: 0.985,
        }
      : undefined,
    reduceMotion,
  });

  const startFlip = useCallback(
    (
      direction: CardFlipDirection,
      completion?: { onHidden: () => void; onReveal: () => void },
    ) => {
      const flipDirection = cardFlipAnimationRef.current
        ? cardFlipDirectionRef.current
        : direction;
      cardFlipDirectionRef.current = flipDirection;
      cardFlipAnimationRef.current?.stop();
      freezeTilt();
      const poseAt = createCardFlip(flipDirection, {
        rotateX: rotateX.get(),
        rotateY: rotateY.get(),
        scale: scale.get(),
      });
      let prepared = false;
      let revealed = false;
      const prepareResult = () => {
        if (!completion || prepared) return;
        prepared = true;
        completion.onHidden();
      };
      const revealResult = () => {
        if (!completion || revealed) return;
        prepareResult();
        revealed = true;
        completion.onReveal();
      };
      const finish = () => {
        rotateX.set(0);
        rotateY.set(0);
        scale.set(1);
        revealResult();
        cardFlipAnimationRef.current = null;
        setCardFlipActive(false);
        if (!completion) unfreezeTilt();
      };

      if (reduceMotion) {
        finish();
        return;
      }

      if (!completion) playSound("cardFlip");
      setCardFlipActive(true);
      cardFlipAnimationRef.current = animate(0, 1, {
        duration:
          (completion ? COMPLETION_FLIP_DURATION_MS : CLICK_FLIP_DURATION_MS) /
          1_000,
        ease: completion ? CARD_FLIP_EASE : CARD_CLICK_FLIP_EASE,
        onUpdate: (progress) => {
          const pose = poseAt(progress);
          rotateX.set(pose.rotateX);
          rotateY.set(pose.rotateY);
          scale.set(pose.scale);
          const angle = ((pose.rotateY % 360) + 360) % 360;
          const frontHidden = angle >= 90 && angle <= 270;
          if (frontHidden) prepareResult();
          else if (prepared) revealResult();
        },
        onComplete: finish,
      });
    },
    [
      scale,
      rotateX,
      rotateY,
      freezeTilt,
      reduceMotion,
      unfreezeTilt,
    ],
  );

  const resetCardClicks = useCallback(() => {
    if (favoriteTapTimerRef.current !== null) clearTimeout(favoriteTapTimerRef.current);
    favoriteTapTimerRef.current = null;
    cardClickTimesRef.current = [];
  }, []);

  function cancelPointerClick(event: PointerEvent<HTMLElement>) {
    if (pointerPressRef.current?.id !== event.pointerId) return;
    pointerPressRef.current = null;
    suppressPointerClickRef.current = true;
    resetCardClicks();
  }

  function checkPointerMovement(event: PointerEvent<HTMLElement>) {
    const press = pointerPressRef.current;
    if (press?.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) >= CARD_DRAG_THRESHOLD_PX) {
      cancelPointerClick(event);
    }
  }

  const handleCardClick = useCallback(() => {
    if (!disabled) onActivate?.();
    if (
      disabled ||
      (!flipOnClick && !onDoubleActivate) ||
      cardFlipActive
    )
      return;

    const now = performance.now();
    const recentClicks = cardClickTimesRef.current.filter(
      (clickedAt) => now - clickedAt <= CARD_TRIPLE_CLICK_WINDOW_MS,
    );
    resetCardClicks();
    recentClicks.push(now);
    if (flipOnClick) playSound("cardTap");

    if (recentClicks.length >= (flipOnClick === "single" ? 1 : 3)) {
      if (flipOnClick && !reduceMotion) startFlip(cardFlipDirectionRef.current);
      return;
    }

    cardClickTimesRef.current = recentClicks;
    if (recentClicks.length === 2 && onDoubleActivate) {
      // Wait out the existing triple-tap window so its third tap only flips.
      favoriteTapTimerRef.current = setTimeout(() => {
        favoriteTapTimerRef.current = null;
        cardClickTimesRef.current = [];
        if (onDoubleActivateRef.current) {
          playSound(pressed ? "unfavorite" : "favorite");
          onDoubleActivateRef.current();
        }
      }, Math.max(0, CARD_TRIPLE_CLICK_WINDOW_MS - (now - recentClicks[0])));
    }
  }, [
    cardFlipActive,
    disabled,
    flipOnClick,
    reduceMotion,
    resetCardClicks,
    startFlip,
    onActivate,
    onDoubleActivate,
    pressed,
  ]);

  useEffect(() => {
    onDoubleActivateRef.current = onDoubleActivate;
  }, [onDoubleActivate]);

  useEffect(() => resetCardClicks, [disabled, doubleActivationEnabled, resetCardClicks]);

  useImperativeHandle(
    ref,
    () => ({
      capturePose: () => {
        const translate = floatRef.current
          ? getComputedStyle(floatRef.current).translate.split(" ")
          : [];
        return {
          y: Number.parseFloat(translate[1] ?? "0") || 0,
          rotateX: rotateX.get(),
          // Equivalent angle, so returning during a flip takes the short way home.
          rotateY: ((rotateY.get() % 360) + 540) % 360 - 180,
          scale: scale.get(),
        };
      },
      complete: (callbacks) => startFlip(1, callbacks),
      wobble: () => {
        for (const animation of wobbleAnimationsRef.current) animation.stop();
        if (reduceMotion) {
          wobbleRotation.set(0);
          wobbleScaleX.set(1);
          wobbleScaleY.set(1);
          return;
        }
        const transition = {
          duration: 0.72,
          ease: [0.22, 0.72, 0.2, 1] as const,
          times: [0, 0.16, 0.34, 0.54, 0.76, 1],
        };
        wobbleAnimationsRef.current = [
          animate(
            wobbleRotation,
            [0, -1.5, 1.25, -0.7, 0.3, 0],
            transition,
          ),
          animate(wobbleScaleX, [1, 1.04, 0.98, 1.018, 0.995, 1], transition),
          animate(wobbleScaleY, [1, 0.965, 1.025, 0.985, 1.006, 1], transition),
        ];
      },
    }),
    [
      startFlip,
      reduceMotion,
      wobbleRotation,
      wobbleScaleX,
      wobbleScaleY,
      rotateX,
      rotateY,
      scale,
    ],
  );

  useEffect(() => () => {
    cardFlipAnimationRef.current?.stop();
    for (const animation of wobbleAnimationsRef.current) animation.stop();
  }, []);

  return (
    <article
      ref={hitAreaRef}
      className={[styles.hitArea, className].filter(Boolean).join(" ")}
      aria-label={label}
      aria-describedby={describedBy}
      aria-pressed={pressed}
      aria-disabled={onActivate || onDoubleActivate ? disabled : undefined}
      data-sound-card
      data-flow-focus
      data-main-focus={mainFocus || undefined}
      data-sound-skip={!hoverEnabled || disabled || undefined}
      data-flipping={cardFlipActive || undefined}
      data-floating={(floating && !reduceMotion) || undefined}
      data-float-paused={floatPaused || cardFlipActive || undefined}
      data-show-back={showBack || undefined}
      tabIndex={onActivate || onDoubleActivate ? 0 : -1}
      role={onActivate || onDoubleActivate ? "button" : undefined}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || event.repeat || disabled || cardFlipActive || (event.key !== "Enter" && event.key !== " ")) return;
        if (!onActivate && !onDoubleActivate) return;
        event.preventDefault();
        if (onDoubleActivate) {
          resetCardClicks();
          playSound(pressed ? "unfavorite" : "favorite");
          onDoubleActivate();
          return;
        }
        handleCardClick();
      }}
      onPointerEnter={(event) => {
        if (hoverEnabled && !disabled && !cardFlipActive)
          handlePointerEnter(event);
      }}
      onPointerDown={(event) => {
        if (dragEnabled && event.isPrimary && event.button === 0) {
          pointerPressRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          suppressPointerClickRef.current = false;
        }
        if (!disabled && !cardFlipActive) handlePointerDown(event);
      }}
      onPointerMove={(event) => {
        checkPointerMovement(event);
        if (hoverEnabled && !disabled && !cardFlipActive)
          handlePointerMove(event);
      }}
      onPointerUp={(event) => {
        checkPointerMovement(event);
        if (pointerPressRef.current?.id === event.pointerId) pointerPressRef.current = null;
        handlePointerUp(event);
      }}
      onPointerCancel={(event) => {
        cancelPointerClick(event);
        handlePointerLeave(event);
      }}
      onPointerLeave={(event) => {
        cancelPointerClick(event);
        handlePointerLeave(event);
        onPointerLeave?.(event);
      }}
      onClickCapture={(event) => {
        if (event.detail > 0 && suppressPointerClickRef.current) event.stopPropagation();
      }}
      onClick={(event) => {
        // The mobile focus button opens the card without counting as a card tap.
        if ((event.target as Element).closest("button")) return;
        handleCardClick();
      }}
    >
      <motion.div
        ref={floatRef}
        className={styles.float}
        style={{
          rotate: wobbleRotation,
          scaleX: wobbleScaleX,
          scaleY: wobbleScaleY,
        }}
      >
        <motion.div
          className={styles.surface}
          style={{ rotateX, rotateY, scale, transformPerspective: 1_400 }}
        >
          <div className={styles.front}>
            {children}
            {overlay}
          </div>
          {showBack && <QuestCardBack className={styles.back} />}
        </motion.div>
      </motion.div>
      {controls}
    </article>
  );
}
