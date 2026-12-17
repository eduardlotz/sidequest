import { motion, useTransform, type HTMLMotionProps, type MotionValue } from "motion/react";
import { useEffect, type CSSProperties, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useTiltEffect } from "../../../../hooks/useTiltEffect";
import { CARD_ENTER, CARD_EXIT } from "../SelectionLayer/selectionMotion";
import styles from "./ArcDeck.module.css";
import type { ArcCarouselItem } from "./ArcCarousel";
import { loopDistance } from "./arcDeckMath";
import type { ArcCardShape, ArcGeometry } from "./arcDeckGeometry";

export type ArcCardBodyProps<Item> = {
  item: Item;
  centeredTiltEffects: boolean;
  contentOpacity?: MotionValue<number>;
  illustrationX: MotionValue<number>;
  illustrationY: MotionValue<number>;
};

type Props<Item extends ArcCarouselItem> = {
  arc: ArcGeometry;
  cardShape: ArcCardShape;
  cardStyle?: CSSProperties;
  renderBody: (props: ArcCardBodyProps<Item>) => ReactNode;
  activeIndex: number;
  index: number;
  item: Item;
  itemCount: number;
  layerPresent: boolean;
  position: MotionValue<number>;
  reduceMotion: boolean;
  richEffects: boolean;
  carouselDepth: boolean;
  tiltEffects: boolean;
  tabStop: boolean;
  onCenter: (index: number) => void;
  onFocus: (index: number, event: FocusEvent<HTMLButtonElement>) => void;
  onKeyDown: (index: number, event: KeyboardEvent<HTMLButtonElement>) => void;
  onSelect: (id: Item["id"], focusNext?: boolean) => void;
};

const TILT_VARIANTS = {
  rest: {
    scale: 1,
    y: 0,
  },
  hover: {
    scale: 1.035,
    y: -8,
  },
  focus: {
    scale: 1.025,
    y: -5,
  },
  pressed: {
    scale: 0.985,
    y: 2,
  },
};

const TILT_TRANSITION = {
  type: "spring" as const,
  stiffness: 300,
  damping: 24,
  mass: 0.74,
};

export function ArcCard<Item extends ArcCarouselItem>({
  arc,
  cardShape,
  cardStyle,
  renderBody,
  activeIndex,
  index,
  item,
  itemCount,
  layerPresent,
  position,
  reduceMotion,
  richEffects,
  carouselDepth,
  tiltEffects,
  tabStop,
  onCenter,
  onFocus,
  onKeyDown,
  onSelect,
}: Props<Item>) {
  const { t } = useTranslation();

  /*
   * Continuous arc position.
   *
   * These values move while the deck itself rotates.
   * They have nothing to do with entering/exiting the mood screen.
   */
  const distance = useTransform(position, (latest) =>
    loopDistance(index - latest, itemCount),
  );

  const angle = useTransform(distance, (value) => value * arc.angle);

  const x = useTransform(angle, (degrees) => {
    const radians = (degrees * Math.PI) / 180;
    return Math.sin(radians) * arc.radiusX;
  });

  const y = useTransform(angle, (degrees) => {
    const radians = (degrees * Math.PI) / 180;
    return (1 - Math.cos(radians)) * arc.radiusY - 42;
  });

  const rotate = useTransform(angle, (degrees) => degrees);

  // Actual 3D carousel rotation.
  // Left cards turn right, right cards turn left.
  const rotateYOuter = useTransform(distance, (value) => -value * arc.sideTilt);

  // Push cards farther away from the viewer as they leave the center.
  const z = useTransform(distance, (value) => -Math.abs(value) * 15);

  const scale = useTransform(distance, (value) =>
    Math.max(0.4, 1 - Math.abs(value) * 0.15),
  );

  const contentOpacity = useTransform(distance, (value) =>
    Math.max(0.1, 1 - Math.abs(value) * 0.7),
  );

  const zIndex = useTransform(distance, (value) =>
    Math.round(30 - Math.abs(value) * 5),
  );

  /*
   * Discrete card state.
   *
   * This represents the card's current logical position relative
   * to activeIndex rather than its animated MotionValue position.
   */
  const discreteDistance = loopDistance(index - activeIndex, itemCount);

  const center = discreteDistance === 0;
  const visible = Math.abs(discreteDistance) <= 2;
  const interactive = Math.abs(discreteDistance) <= 1;

  const centeredTiltEffects = tiltEffects && center;
  return (
    <motion.div
      className={styles.arcCardSlot}
      data-center={center || undefined}
      data-shaded={(cardShape === "portrait" && richEffects) || undefined}
      data-tilt-effects={centeredTiltEffects || undefined}
      data-visible={visible || undefined}
      style={{
        pointerEvents:
          interactive && layerPresent
            ? "auto"
            : "none",

        x,
        y,
        rotate,
        scale,
        zIndex,
        ...(carouselDepth
          ? {
              z,
              rotateY: rotateYOuter,
              transformStyle: "preserve-3d" as const,
            }
          : {}),
      }}
    >
      <ArcCardButton
        item={item}
        center={center}
        visible={visible}
        layerPresent={layerPresent}
        reduceMotion={reduceMotion}
        centeredTiltEffects={centeredTiltEffects}
        renderBody={renderBody}
        contentOpacity={contentOpacity}
        style={cardStyle}
        data-arc-index={index}
        data-main-focus={(layerPresent && tabStop) || undefined}
        data-sound-card={center || undefined}
        data-sound-skip={!center || undefined}
        tabIndex={tabStop ? 0 : -1}
        aria-current={tabStop ? "true" : undefined}
        aria-label={t("ui.arc.cardLabel", {
          action: t(center || tabStop ? "ui.arc.choose" : "ui.arc.center"),
          title: item.title,
          subtitle: item.subtitle,
        })}
        onClick={(event) => {
          const keyboardClick = event.detail === 0;

          if (center || (keyboardClick && tabStop)) {
            onSelect(item.id, keyboardClick);

            return;
          }

          onCenter(index);
        }}
        onFocus={(event) => onFocus(index, event)}
        onKeyDown={(event) => onKeyDown(index, event)}
      />
    </motion.div>
  );
}

type ButtonProps<Item> = {
  item: Item;
  layerPresent: boolean;
  reduceMotion: boolean;
  renderBody: (props: ArcCardBodyProps<Item>) => ReactNode;
}
  & Pick<ArcCardBodyProps<Item>, "centeredTiltEffects" | "contentOpacity">
  & Omit<HTMLMotionProps<"button">, "children" | "item">
  & { center: boolean; visible: boolean; lift?: boolean; animatePresence?: boolean };

export function ArcCardButton<Item>({
  item, center, visible, layerPresent, reduceMotion, centeredTiltEffects, lift = true,
  renderBody, contentOpacity, animatePresence = true, ...button
}: ButtonProps<Item>) {
  const canHover = center && !reduceMotion && layerPresent;
  const canTilt = centeredTiltEffects && canHover;
  const canLift = canHover && lift;

  const {
    handlePointerEnter,
    handlePointerDown,
    handlePointerUp,
    handlePointerLeave,
    handlePointerMove,
    resetTilt,
    rotateX,
    rotateY,
  } = useTiltEffect({
    maxGlare: 0,
    maxTilt: 14,
    press: {
      maxTilt: 30,
      scale: 1,
    },
    reduceMotion: !centeredTiltEffects || reduceMotion,
  });

  const illustrationX = useTransform(rotateY, (value) => value * -1.7);

  const illustrationY = useTransform(rotateX, (value) => value * 1.35);

  useEffect(() => {
    if (!center || !layerPresent) {
      resetTilt();
    }
  }, [center, resetTilt, layerPresent]);

  return (
    <motion.div
      className={styles.moodCardExit}
      initial={!animatePresence || reduceMotion || !visible ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: visible ? 1 : 0, scale: 1 }}
      transition={reduceMotion ? { duration: 0 } : CARD_ENTER}
      exit={animatePresence && visible && !reduceMotion ? CARD_EXIT : undefined}
    >
      <motion.button
        {...button}
        type="button"
        className={styles.arcCardHitArea}
        animate="rest"
        whileHover={canLift ? "hover" : undefined}
        whileFocus={canLift ? "focus" : undefined}
        whileTap={reduceMotion || !center || !lift ? undefined : "pressed"}
        onPointerEnter={canTilt ? handlePointerEnter : undefined}
        onPointerDown={canTilt ? handlePointerDown : undefined}
        onPointerUp={canTilt ? handlePointerUp : undefined}
        onPointerCancel={canTilt ? handlePointerLeave : undefined}
        onPointerMove={canTilt ? handlePointerMove : undefined}
        onPointerLeave={canTilt ? handlePointerLeave : undefined}
      >
        <motion.span
          className={styles.moodCardTiltSurface}
          style={
            centeredTiltEffects
              ? {
                  rotateX,
                  rotateY,
                  transformPerspective: 1_000,
                }
              : undefined
          }
          variants={TILT_VARIANTS}
          transition={TILT_TRANSITION}
        >
          {visible && renderBody({
            item, centeredTiltEffects, contentOpacity, illustrationX, illustrationY,
          })}
        </motion.span>
      </motion.button>
    </motion.div>
  );
}
