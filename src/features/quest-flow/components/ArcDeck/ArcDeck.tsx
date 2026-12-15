import { motion, type MotionValue } from "motion/react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { CaretRightIcon } from "@phosphor-icons/react";
import type { MoodId } from "../../../../data/moods";
import { getMoodCardStyle } from "../../../../data/questColors";
import { playSound } from "../../../../lib/sound";
import { VisuallyHidden } from "../../../../shared/ui/VisuallyHidden/VisuallyHidden";
import { usePlayLayout } from "../../usePlayLayout";
import layout from "../../QuestFlowLayout.module.css";
import { useCardStackDrag } from "../CardStack/useCardStackDrag";
import stackStyles from "../CardStack/CardStack.module.css";
import { MoodIllustration } from "../MoodIllustration/MoodIllustration";
import { SelectionCardBody } from "../SelectionCard/SelectionCard";
import { useCardEffects } from "./ArcCarousel";
import { ArcCardButton, type ArcCardBodyProps } from "./ArcCard";
import styles from "./ArcDeck.module.css";

export type ArcDeckItem<Id extends string = string> = {
  id: Id;
  moodId: MoodId;
  title: string;
  subtitle: string;
};

type Props<Id extends string> = {
  items: readonly ArcDeckItem<Id>[];
  initialItemId?: Id;
  label: string;
  layerPresent: boolean;
  reduceMotion: boolean;
  onSelect: (id: Id, focusNext: boolean) => void;
};

type Swipe<Id extends string> = { id: Id; returning: boolean };

export function ArcDeck<Id extends string>({
  items, initialItemId, label, layerPresent, reduceMotion, onSelect,
}: Props<Id>) {
  const { t } = useTranslation();
  const { isCompact } = usePlayLayout();
  const { tiltEffects, carouselDepth, richEffects } = useCardEffects("landscape", reduceMotion);
  const preferredIndex = items.findIndex((item) => item.id === initialItemId);
  const [frontIndex, setFrontIndex] = useState(Math.max(0, preferredIndex));
  const [swipe, setSwipe] = useState<Swipe<Id> | null>(null);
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
    if (!layerPresent || items.length < 2 || swipe) return;
    restoreFocus.current = focusNext;
    playSound("cardHover");
    setFrontIndex((current) => (current + direction + items.length) % items.length);
  }

  return (
    <div className={`${styles.arcDeck} ${styles.choiceDeck}`} data-card-shape="landscape"
      data-flat-carousel={isCompact || !carouselDepth || undefined} data-rich-effects={richEffects || undefined}
      role="group" aria-label={label} aria-describedby={isCompact ? helpId : undefined} ref={deckRef}>
      <div className={styles.choiceCards}>
        {items.map((item, index) => {
          const offset = (index - frontIndex + items.length) % items.length;
          const center = isCompact ? offset === 0 : index === Math.floor(items.length / 2);
          const mainFocus = isCompact ? center : index === (preferredIndex < 0 ? Math.floor(items.length / 2) : preferredIndex);
          return (
            <ChoiceCard key={item.id} item={item} center={center} mainFocus={mainFocus}
              layerPresent={layerPresent} reduceMotion={reduceMotion} isCompact={isCompact}
              tiltEffects={!isCompact && tiltEffects} stackPosition={offset === 0 ? "front" : offset === 1 ? "middle" : "back"}
              canSwipe={items.length > 1 && !swipe}
              swipe={swipe?.id === item.id ? swipe : null}
              onCycle={cycle} onSelect={onSelect}
              onSwipe={(phase) => {
                if (phase === "exit") {
                  restoreFocus.current = deckRef.current?.querySelector("[data-main-focus]") === document.activeElement;
                  setSwipe({ id: item.id, returning: false });
                  cycle(1, restoreFocus.current);
                } else {
                  setSwipe(phase === "return" ? { id: item.id, returning: true } : null);
                }
              }} />
          );
        })}
      </div>
      {isCompact && front && items.length > 1 && (
        <>
          <VisuallyHidden id={helpId}>{t("ui.arc.useArrowKeys")}</VisuallyHidden>
          <VisuallyHidden aria-live="polite">
            {t("ui.arc.status", { current: frontIndex + 1, total: items.length, title: front.title, subtitle: front.subtitle })}
          </VisuallyHidden>
          <button type="button" className={`${layout.quietAction} ${styles.choiceBrowse}`} disabled={!layerPresent}
            onClick={() => cycle(1)}>
            <span>{t("ui.arc.nextCard")}</span><CaretRightIcon weight="bold" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}

function ChoiceCard<Id extends string>({
  item, center, mainFocus, isCompact, tiltEffects, layerPresent, reduceMotion,
  stackPosition, canSwipe, swipe, onSwipe, onCycle, onSelect,
}: Pick<Props<Id>, "layerPresent" | "reduceMotion" | "onSelect"> & {
  item: ArcDeckItem<Id>;
  center: boolean;
  mainFocus: boolean;
  isCompact: boolean;
  tiltEffects: boolean;
  stackPosition: "front" | "middle" | "back";
  canSwipe: boolean;
  swipe: Swipe<Id> | null;
  onSwipe: (phase: "exit" | "return" | "complete") => void;
  onCycle: (direction: -1 | 1, focusNext?: boolean) => void;
}) {
  const drag = useCardStackDrag({
    reduceMotion,
    onCycle: () => onSwipe("exit"),
    onExit: () => {},
    onReturn: () => onSwipe("return"),
    onComplete: () => onSwipe("complete"),
  });
  return (
    <div className={`${styles.arcCardSlot} ${stackStyles.stackSlot}`}
      data-center={center || undefined} data-visible
      data-stack-position={stackPosition} data-tilt-effects={tiltEffects || undefined}
      data-swipe-exiting={(swipe && !swipe.returning) || undefined}
      data-swipe-returning={swipe?.returning || undefined}
      aria-hidden={(isCompact && !center) || undefined}>
      <motion.div className={styles.choiceDrag}
        drag={isCompact && center && layerPresent && canSwipe}
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={1} dragMomentum={false}
        onPointerDown={drag.onPointerDown}
        onDrag={drag.onDrag} onDragEnd={drag.onDragEnd}
        style={isCompact ? { x: drag.x, y: drag.y, rotate: drag.rotate } : undefined}>
        <ArcCardButton
          item={item} center={center || !isCompact} visible
          layerPresent={layerPresent} reduceMotion={reduceMotion}
          centeredTiltEffects={tiltEffects} renderBody={renderMoodCard}
          tabIndex={layerPresent && (center || !isCompact) ? 0 : -1}
          data-main-focus={(layerPresent && mainFocus) || undefined}
          data-sound-card
          style={getMoodCardStyle(item.moodId)}
          onClick={(event) => {
            if (!layerPresent || (isCompact && (!center || drag.suppressClick.current))) return;
            playSound("cardSelect");
            onSelect(item.id, event.detail === 0);
          }}
          onKeyDown={(event) => {
            if (!isCompact || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              onCycle(event.key === "ArrowRight" ? 1 : -1, true);
            }
          }}
        />
      </motion.div>
    </div>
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
