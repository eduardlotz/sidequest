import { CaretLeftIcon } from "@phosphor-icons/react";
import { arc, motion, type MotionValue } from "motion/react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { CARD_LAYOUT_TRANSITION, CARD_RETURN_LAYOUT_TRANSITION } from "../../../../lib/cardMotion";
import type { MoodId } from "../../../../data/moods";
import { getMoodCardStyle } from "../../../../data/questColors";
import { playSound } from "../../../../lib/sound";
import { VisuallyHidden } from "../../../../shared/ui/VisuallyHidden/VisuallyHidden";
import { usePlayLayout } from "../../usePlayLayout";
import { useCardStackDrag } from "../CardStack/useCardStackDrag";
import stackStyles from "../CardStack/CardStack.module.css";
import { MoodIllustration } from "../MoodIllustration/MoodIllustration";
import { SelectionCardBody } from "../SelectionCard/SelectionCard";
import { useCardEffects } from "./ArcCarousel";
import { ArcCardButton, type ArcCardBodyProps } from "./ArcCard";
import styles from "./ArcDeck.module.css";

// The compact deck travels vertically across most of the viewport.
const compactDockPath = arc({ strength: 0.1, peak: 0.52, direction: "cw" });
const compactReturnPath = arc({ strength: 0.1, peak: 0.48, direction: "ccw" });

export type ArcDeckItem<Id extends string = string> = {
  id: Id;
  moodId: MoodId;
  title: string;
  subtitle: string;
};

type Props<Id extends string> = {
  items: readonly ArcDeckItem<Id>[];
  initialItemId?: Id;
  backLabel?: string;
  label: string;
  layerPresent: boolean;
  reduceMotion: boolean;
  onSelect: (id: Id, focusNext: boolean) => void;
};

export function ArcDeck<Id extends string>({
  items, initialItemId, backLabel, label, layerPresent, reduceMotion, onSelect,
}: Props<Id>) {
  const { t } = useTranslation();
  const { isCompact } = usePlayLayout();
  const { tiltEffects, carouselDepth, richEffects } = useCardEffects("landscape", reduceMotion);
  const docked = backLabel !== undefined;
  const stacked = isCompact && !docked && items.length > 1;
  const [frontIndex, setFrontIndex] = useState(() => {
    const preferred = items.findIndex((item) => item.id === initialItemId);
    if (preferred >= 0) return preferred;
    return isCompact ? 0 : Math.floor(items.length / 2);
  });
  const deckRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  const helpId = useId();
  const front = items[frontIndex];

  useLayoutEffect(() => {
    if (!restoreFocus.current) return;
    restoreFocus.current = false;
    deckRef.current?.querySelector<HTMLButtonElement>("[data-main-focus]")?.focus({ preventScroll: true });
  }, [frontIndex]);

  function cycle(direction: -1 | 1, focusNext = false) {
    if (!layerPresent || items.length < 2) return;
    restoreFocus.current = focusNext;
    playSound("cardHover");
    setFrontIndex((current) => (current + direction + items.length) % items.length);
  }

  return (
    <div className={`${styles.arcDeck} ${styles.choiceDeck}`} data-card-shape="landscape" data-docked={docked || undefined} data-reduced={reduceMotion || undefined}
      data-flat-carousel={isCompact || !carouselDepth || undefined} data-rich-effects={richEffects || undefined}
      role={stacked ? "group" : undefined} aria-label={stacked ? label : undefined}
      aria-describedby={stacked ? helpId : undefined} ref={deckRef}>
      <div className={styles.choiceCards}>
        {items.map((item, index) => {
          const offset = (index - frontIndex + items.length) % items.length;
          const center = isCompact || docked ? offset === 0 : index === Math.floor(items.length / 2);
          const mainFocus = !docked && index === frontIndex;
          return (
            <ChoiceCard key={item.id} item={item} center={center} mainFocus={mainFocus} backLabel={backLabel}
              layerPresent={layerPresent} reduceMotion={reduceMotion} isCompact={isCompact}
              tiltEffects={!docked && !isCompact && tiltEffects} stackPosition={offset === 0 ? "front" : offset === 1 ? "middle" : "back"}
              canSwipe={!docked && items.length > 1}
              onCycle={cycle} onSelect={(id, keyboard) => {
                setFrontIndex(index);
                onSelect(id, keyboard);
              }}
              onSwipe={() => cycle(1, deckRef.current?.querySelector("[data-main-focus]") === document.activeElement)} />
          );
        })}
      </div>
      {stacked && front && (
        <>
          <VisuallyHidden id={helpId}>{t("ui.arc.useArrowKeys")}</VisuallyHidden>
          <VisuallyHidden aria-live="polite">
            {t("ui.arc.status", { current: frontIndex + 1, total: items.length, title: front.title, subtitle: front.subtitle })}
          </VisuallyHidden>
        </>
      )}
    </div>
  );
}

function ChoiceCard<Id extends string>({
  item, center, mainFocus, backLabel, isCompact, tiltEffects, layerPresent, reduceMotion,
  stackPosition, canSwipe, onSwipe, onCycle, onSelect,
}: Pick<Props<Id>, "layerPresent" | "reduceMotion" | "onSelect"> & {
  item: ArcDeckItem<Id>;
  center: boolean;
  mainFocus: boolean;
  backLabel?: string;
  isCompact: boolean;
  tiltEffects: boolean;
  stackPosition: "front" | "middle" | "back";
  canSwipe: boolean;
  onSwipe: () => void;
  onCycle: (direction: -1 | 1, focusNext?: boolean) => void;
}) {
  const { t } = useTranslation();
  const docked = backLabel !== undefined;
  const interactive = layerPresent && (center || (!isCompact && !docked));
  const [swipe, setSwipe] = useState<"exiting" | "returning" | null>(null);
  const drag = useCardStackDrag({
    reduceMotion,
    onCycle: onSwipe,
    onExit: () => setSwipe("exiting"),
    onReturn: () => setSwipe("returning"),
    onComplete: () => setSwipe(null),
  });
  return (
    <motion.div className={`${styles.arcCardSlot} ${stackStyles.stackSlot}`}
      layout={!reduceMotion}
      layoutDependency={docked}
      transition={{ layout: {
        ...(docked
          ? { ...CARD_LAYOUT_TRANSITION, stiffness: 190, damping: 26 }
          : { ...CARD_RETURN_LAYOUT_TRANSITION, duration: 0.55 }),
        ...(isCompact && { path: docked ? compactDockPath : compactReturnPath }),
      } }}
      data-center={center || undefined} data-visible
      data-stack-position={stackPosition} data-tilt-effects={tiltEffects || undefined}
      data-swipe-exiting={swipe === "exiting" || undefined}
      data-swipe-returning={swipe === "returning" || undefined}
      aria-hidden={!interactive || undefined} inert={!interactive}>
      {docked && interactive && (
        <span className={styles.backCue} aria-hidden>
          <CaretLeftIcon weight="bold" />{t("ui.library.back")}
        </span>
      )}
      <div className={styles.choicePose}>
        <motion.div className={styles.choiceDrag}
          drag={isCompact && center && layerPresent && canSwipe && !swipe}
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={1} dragMomentum={false}
          onPointerDown={drag.onPointerDown}
          onDragStart={drag.onDragStart} onDragEnd={drag.onDragEnd}
          style={isCompact ? { x: drag.x, y: drag.y, rotate: drag.rotate } : undefined}>
          <ArcCardButton
            item={item} center={!isCompact && !docked} visible
            layerPresent={layerPresent} reduceMotion={reduceMotion}
            centeredTiltEffects={tiltEffects} renderBody={renderMoodCard}
            tabIndex={interactive ? 0 : -1}
            aria-label={docked && center ? `${backLabel} · ${item.title}` : undefined}
            data-main-focus={(layerPresent && mainFocus) || undefined}
            data-sound-card
            style={getMoodCardStyle(item.moodId)}
            onClick={(event) => {
              if (!interactive || (isCompact && drag.isDragClick(event))) return;
              playSound("cardSelect");
              onSelect(item.id, event.detail === 0);
            }}
            onKeyDown={(event) => {
              if (!isCompact || !canSwipe || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                onCycle(event.key === "ArrowRight" ? 1 : -1, true);
              }
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function renderMoodCard({
  centeredTiltEffects, illustrationX, illustrationY, ...body
}: ArcCardBodyProps<ArcDeckItem>) {
  return <MoodCardBody {...body} illustrationMotion={centeredTiltEffects
    ? { x: illustrationX, y: illustrationY }
    : undefined} />;
}

function MoodCardBody({
  item, contentOpacity, illustrationMotion,
}: { item: ArcDeckItem; contentOpacity?: MotionValue<number> }
  & { illustrationMotion?: { x: MotionValue<number>; y: MotionValue<number> } }) {
  return (
    <SelectionCardBody
      className={styles.moodSelectionCardBody}
      contentClassName={styles.moodSelectionCardContent}
    >
      <motion.span
        className={styles.moodCardVisual}
        style={{
          opacity: contentOpacity,
        }}
      >
        <span className={styles.compactTitle} aria-hidden>{item.title}</span>
        <span className={styles.arcCardContent}>
          <strong className={styles.arcCardTitle}>{item.title}</strong>
          <span className={styles.arcCardDescription}>{item.subtitle}</span>
        </span>

        <motion.span
          className={styles.moodIllustrationLayer}
          style={illustrationMotion}
        >
          <MoodIllustration
            className={styles.moodIllustration}
            moodId={item.moodId}
          />
        </motion.span>
      </motion.span>
    </SelectionCardBody>
  );
}
