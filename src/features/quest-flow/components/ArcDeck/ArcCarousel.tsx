import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
} from "motion/react";
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type CSSProperties,
  type ReactNode,
  type WheelEvent,
} from "react";
import { useTranslation } from "react-i18next";
import { playSound } from "../../../../lib/sound";
import {
  DESKTOP_VIEWPORT_QUERY,
  useMediaQuery,
} from "../../../../shared/hooks/useMediaQuery";
import { VisuallyHidden } from "../../../../shared/ui/VisuallyHidden/VisuallyHidden";
import { usePlayLayout } from "../../usePlayLayout";
import { controlFade } from "../SelectionLayer/selectionMotion";
import styles from "./ArcDeck.module.css";
import { ArcCard, type ArcCardBodyProps } from "./ArcCard";
import { clamp, loopDistance, modulo } from "./arcDeckMath";
import { getArcGeometry, moodArcProgress, type ArcCardShape } from "./arcDeckGeometry";

export type ArcCarouselItem = {
  id: string;
  title: string;
  subtitle: string;
};

export type ArcCarouselProps<Item extends ArcCarouselItem> = {
  items: readonly Item[];
  initialItemId?: Item["id"];
  cardShape?: ArcCardShape;
  cardStyle?: (item: Item) => CSSProperties;
  renderCardBody: (props: ArcCardBodyProps<Item>) => ReactNode;
  label: string;
  layerPresent: boolean;
  reduceMotion: boolean;
  onSelect: (id: Item["id"], keyboard: boolean) => boolean;
};

type DragState = {
  pointerId: number;
  startX: number;
  startPosition: number;
  startTarget: number;
  lastAt: number;
  samples: { x: number; at: number }[];
  moved: boolean;
};

const WHEEL_SETTLE_MS = 90;
const DRAG_SNAP_DISTANCE_PX = 70;
const FLICK_MIN_DISTANCE_PX = 18;
const FLICK_VELOCITY_PX_PER_MS = 0.65;
const FLICK_WINDOW_MS = 100;

function isSafariBrowser() {
  if (typeof navigator === "undefined") return false;
  const { userAgent, vendor } = navigator;
  return (
    /Safari/i.test(userAgent) &&
    /Apple/i.test(vendor) &&
    !/(Chrome|Chromium|CriOS|FxiOS|EdgiOS|OPiOS|Android)/i.test(userAgent)
  );
}

export function useCardEffects(cardShape: ArcCardShape, reduceMotion: boolean) {
  const richEffects = useMediaQuery(
    `${DESKTOP_VIEWPORT_QUERY} and (hover: hover) and (pointer: fine)`,
  );
  const flatDesktop = richEffects && isSafariBrowser();
  const carouselDepth = richEffects && !flatDesktop;
  const tiltEffects = !reduceMotion && (carouselDepth || (cardShape === "portrait" && !flatDesktop));
  return { richEffects, carouselDepth, tiltEffects };
}

export function ArcCarousel<Item extends ArcCarouselItem>({
  cardShape = "landscape",
  cardStyle,
  renderCardBody,
  items,
  initialItemId,
  label,
  layerPresent,
  reduceMotion,
  onSelect,
}: ArcCarouselProps<Item>) {
  const { t } = useTranslation();
  const keyboardHelpId = useId();
  const initialIndex = Math.max(
    0,
    items.findIndex((item) => item.id === initialItemId),
  );
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [keyboardIndex, setKeyboardIndex] = useState<number | null>(null);
  const activeIndexRef = useRef(initialIndex);
  const position = useMotionValue(initialIndex);
  const targetRef = useRef(initialIndex);
  const animationRef = useRef<{ stop: () => void } | null>(null);
  const wheelTimeoutRef = useRef<number | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const clickTimeoutRef = useRef<number | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const { mode } = usePlayLayout();
  const [moodWidth, setMoodWidth] = useState(0);
  const { richEffects, carouselDepth, tiltEffects } = useCardEffects(cardShape, reduceMotion);
  const itemKey = items.map((item) => item.id).join("|");
  const arc = getArcGeometry(cardShape, mode, moodArcProgress(moodWidth), moodWidth);
  const { cardGap } = arc;

  useLayoutEffect(() => {
    const deck = deckRef.current;
    if (!deck || cardShape === "portrait") return;

    setMoodWidth(deck.clientWidth);
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setMoodWidth(entry.contentRect.width);
    });
    observer.observe(deck);
    return () => observer.disconnect();
  }, [cardShape]);

  useLayoutEffect(() => {
    animationRef.current?.stop();
    position.jump(initialIndex);
    targetRef.current = initialIndex;
    activeIndexRef.current = initialIndex;
    setActiveIndex(initialIndex);
    setKeyboardIndex(null);
  }, [initialIndex, itemKey, position]);

  useLayoutEffect(() => {
    return () => {
      dragRef.current = null;
      suppressClickRef.current = false;
      if (clickTimeoutRef.current !== null) window.clearTimeout(clickTimeoutRef.current);
      animationRef.current?.stop();
      if (wheelTimeoutRef.current !== null) {
        window.clearTimeout(wheelTimeoutRef.current);
      }
    };
  }, [itemKey, layerPresent]);

  useMotionValueEvent(position, "change", (latest) => {
    if (items.length === 0) return;
    const nextIndex = modulo(Math.round(latest), items.length);
    if (activeIndexRef.current === nextIndex) return;
    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
    if (layerPresent) playSound("moodStep");
  });

  function moveTo(next: number) {
    if (!layerPresent || items.length < 2) return;
    animationRef.current?.stop();
    targetRef.current = next;
    if (reduceMotion) {
      position.set(next);
      return;
    }
    animationRef.current = animate(position, next, {
      type: "spring",
      stiffness: 300,
      damping: 32,
      mass: 0.74,
      restDelta: 0.002,
      restSpeed: 0.002,
      onComplete: () => {
        animationRef.current = null;
      },
    });
  }

  function centerIndex(index: number) {
    const current = Math.round(targetRef.current);
    const currentIndex = modulo(current, items.length);
    const distance = loopDistance(index - currentIndex, items.length);
    moveTo(current + distance);
  }

  function centerFocusedCard(index: number) {
    if (!layerPresent || dragRef.current) return;
    if (wheelTimeoutRef.current !== null) {
      window.clearTimeout(wheelTimeoutRef.current);
      wheelTimeoutRef.current = null;
    }
    setKeyboardIndex(index);
    const alreadyCentered = modulo(targetRef.current, items.length) === index
      && (animationRef.current !== null || position.get() === targetRef.current);
    if (!alreadyCentered) centerIndex(index);
  }

  function handleCardFocus(index: number, event: FocusEvent<HTMLButtonElement>) {
    if (event.currentTarget.matches(":focus-visible")) centerFocusedCard(index);
  }

  function handleCardKeyDown(index: number, event: KeyboardEvent<HTMLButtonElement>) {
    if (!layerPresent || event.altKey || event.ctrlKey || event.metaKey) return;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = modulo(index - 1, items.length); break;
      case "ArrowRight": next = modulo(index + 1, items.length); break;
      case "Home": next = 0; break;
      case "End": next = items.length - 1; break;
      default: return;
    }
    event.preventDefault();
    if (next === index) {
      centerFocusedCard(index);
      return;
    }
    centerFocusedCard(next);
    deckRef.current
      ?.querySelector<HTMLButtonElement>(`[data-arc-index="${next}"]`)
      ?.focus({ preventScroll: true });
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>) {
    if (!layerPresent || items.length < 2 || dragRef.current) return;
    const raw =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;
    const pixels = event.deltaMode === 1 ? raw * 16 : raw;
    const advance = clamp(pixels / (cardGap * 0.5), -1.25, 1.25);
    if (Math.abs(advance) < 0.01) return;
    setKeyboardIndex(null);
    moveTo(targetRef.current + advance);
    if (wheelTimeoutRef.current !== null) {
      window.clearTimeout(wheelTimeoutRef.current);
    }
    wheelTimeoutRef.current = window.setTimeout(() => {
      wheelTimeoutRef.current = null;
      moveTo(Math.round(targetRef.current));
    }, WHEEL_SETTLE_MS);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!layerPresent || items.length < 2 || event.button !== 0 || dragRef.current)
      return;
    setKeyboardIndex(null);
    animationRef.current?.stop();
    animationRef.current = null;
    if (wheelTimeoutRef.current !== null) {
      window.clearTimeout(wheelTimeoutRef.current);
      wheelTimeoutRef.current = null;
    }
    const now = performance.now();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: position.get(),
      startTarget: Math.round(targetRef.current),
      lastAt: now,
      samples: [{ x: event.clientX, at: now }],
      moved: false,
    };
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const now = performance.now();
    const movement = event.clientX - drag.startX;
    drag.lastAt = now;
    drag.samples.push({ x: event.clientX, at: now });
    while (
      drag.samples.length > 2 &&
      drag.samples[1].at < now - FLICK_WINDOW_MS
    ) {
      drag.samples.shift();
    }

    if (Math.abs(movement) > 7 && !drag.moved) {
      drag.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (!drag.moved) return;

    const next = drag.startPosition - movement / cardGap;
    position.set(next);
  }

  function finishPointer(
    event: ReactPointerEvent<HTMLDivElement>,
    cancelled = false,
  ) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const now = performance.now();
    const releaseX = cancelled
      ? drag.samples[drag.samples.length - 1].x
      : event.clientX;
    const movement = releaseX - drag.startX;
    const recentSample = drag.samples.find(
      (sample) => sample.at >= now - FLICK_WINDOW_MS,
    );
    const recentMovement = recentSample ? releaseX - recentSample.x : 0;
    const recentDuration = recentSample ? Math.max(1, now - recentSample.at) : 1;
    const quickFlick =
      !cancelled &&
      now - drag.lastAt <= FLICK_WINDOW_MS &&
      Math.abs(movement) >= FLICK_MIN_DISTANCE_PX &&
      Math.sign(recentMovement) === Math.sign(movement) &&
      Math.abs(recentMovement / recentDuration) >= FLICK_VELOCITY_PX_PER_MS;
    const shouldAdvance =
      !cancelled && (Math.abs(movement) >= DRAG_SNAP_DISTANCE_PX || quickFlick);
    const steps = shouldAdvance
      ? Math.max(1, Math.round(Math.abs(movement) / cardGap))
      : 0;
    const next = drag.startTarget - Math.sign(movement) * steps;
    suppressClickRef.current = drag.moved || Math.abs(movement) > 7;
    if (suppressClickRef.current) {
      clickTimeoutRef.current = window.setTimeout(() => {
        clickTimeoutRef.current = null;
        suppressClickRef.current = false;
      }, 0);
    }
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    moveTo(next);
  }

  function select(itemId: Item["id"], focusNext = false) {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    if (!layerPresent) return;
    if (focusNext && keyboardIndex !== null) {
      animationRef.current?.stop();
      animationRef.current = null;
      position.jump(targetRef.current);
    }
    playSound("cardSelect");
    onSelect(itemId, focusNext);
  }

  return (
    <div
      className={styles.arcDeck}
      data-card-shape={cardShape}
      data-flat-carousel={!carouselDepth || undefined}
      data-rich-effects={richEffects || undefined}
      ref={deckRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      aria-describedby={items.length > 1 ? keyboardHelpId : undefined}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={(event) => finishPointer(event, true)}
    >
      <div className={styles.arcDeckTrack}>
        {items.map((item, index) => (
          <ArcCard
            arc={arc}
            cardShape={cardShape}
            cardStyle={cardStyle?.(item)}
            renderBody={renderCardBody}
            activeIndex={activeIndex}
            index={index}
            item={item}
            itemCount={items.length}
            key={item.id}
            layerPresent={layerPresent}
            position={position}
            reduceMotion={reduceMotion}
            richEffects={richEffects}
            carouselDepth={carouselDepth}
            tiltEffects={tiltEffects}
            tabStop={index === (keyboardIndex ?? activeIndex)}
            onCenter={centerIndex}
            onFocus={handleCardFocus}
            onKeyDown={handleCardKeyDown}
            onSelect={select}
          />
        ))}
      </div>

      {items.length > 1 && <motion.div {...controlFade(reduceMotion)} className={styles.moodDeckControls} aria-hidden="true">
        <MoodArrow />
        <span className={styles.pointerHelp}>{t("ui.arc.dragOrScroll")}</span>
        <span className={styles.keyboardHelp}>{t("ui.arc.useArrowKeys")}</span>
        <MoodArrow right />
      </motion.div>}

      <VisuallyHidden id={keyboardHelpId}>{t("ui.arc.useArrowKeys")}</VisuallyHidden>
      <VisuallyHidden aria-live="polite">
        {items[activeIndex]
          ? t("ui.arc.status", {
              current: activeIndex + 1,
              total: items.length,
              title: items[activeIndex].title,
              subtitle: items[activeIndex].subtitle,
            })
          : t("ui.arc.noCards")}
      </VisuallyHidden>
    </div>
  );
}

function MoodArrow({ right = false }: { right?: boolean }) {
  return (
    <svg
      className={styles.moodArrow}
      data-right={right || undefined}
      focusable="false"
      viewBox="0 0 59 35"
    >
      <path
        d="M51.6755 13.9379C48.4719 13.2713 31.8891 14.3571 24.4896 16.7861C17.0901 19.2152 11.5636 21.9061 10.09 23.088M13.6143 11.3061C12.261 13.6443 9.60736 18.8428 8.89146 22.1563C9.03014 23.5733 10.188 24.4533 11.9153 25.1972C13.6426 25.9412 15.9043 26.5224 20.9361 27.6298"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}
