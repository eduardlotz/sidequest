import { motion } from "motion/react";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { QUEST_OFFER_COUNT, type Quest } from "../../../../domain/quest/model";
import { getMoodAccentStyle } from "../../../../data/questColors";
import { useTiltEffect } from "../../../../hooks/useTiltEffect";
import {
  CARD_DISPLAY_TRANSITION,
  CARD_LAYOUT_TRANSITION,
  CARD_RETURN_LAYOUT_TRANSITION,
  CARD_RETURN_TRANSITION,
  questCardLayoutId,
  type CardReturnPose,
} from "../../../../lib/cardMotion";
import { playSound } from "../../../../lib/sound";
import { VisuallyHidden } from "../../../../shared/ui/VisuallyHidden/VisuallyHidden";
import styles from "./QuestOfferDeck.module.css";
import layoutStyles from "../../QuestFlowLayout.module.css";
import { QuestCard } from "../../../../shared/quest-card/QuestCard/QuestCard";
import cardStyles from "../../../../shared/quest-card/QuestCard/QuestCard.module.css";
import { plainObjectiveText } from "../../../../shared/quest-card/QuestObjectiveText/QuestObjectiveText";
import { CARD_ENTER, CARD_EXIT } from "../SelectionLayer/selectionMotion";
import { SELECTION_HANDOFF_EASE } from "../../../../shared/motion/transitions";
import { usePlayLayout } from "../../usePlayLayout";
import { useCardStackDrag } from "../CardStack/useCardStackDrag";
import stackStyles from "../CardStack/CardStack.module.css";
import { useQuestStore } from "../../../../stores/useQuestStore";

export type QuestOfferItem = Quest & { offerId: string; sessionAlternative?: true; changeOfPace: boolean };
type QuestEntryMotion = "bottom" | "shared" | "return";

type Props = {
  items: readonly QuestOfferItem[];
  quickScan?: boolean;
  shuffleGeneration: number;
  outgoingItems?: readonly QuestOfferItem[];
  entryMotion: QuestEntryMotion;
  layoutSessionId: string;
  reduceMotion: boolean;
  returningQuestId?: string;
  returnPose?: CardReturnPose;
  returning: boolean;
  returningToMoods: boolean;
  onSelectionStart: (previewRotation: number) => void;
  onSelect: (questId: string) => boolean;
  onShuffleComplete: () => void;
};

type CardProps = {
  entryMotion: QuestEntryMotion;
  item: QuestOfferItem;
  outgoingItem?: QuestOfferItem;
  dealing: boolean;
  shuffling: boolean;
  index: number;
  isTopCard: boolean;
  mainFocus: boolean;
  stackPosition: "front" | "middle" | "back";
  reduceMotion: boolean;
  returnPose?: CardReturnPose;
  returning: boolean;
  returningToMoods: boolean;
  selected: boolean;
  selectionStarted: boolean;
  layoutSessionId: string;
  onCycle: (direction: -1 | 1, focusNext?: boolean) => void;
  onFocus: () => void;
  onSelect: (questId: string, previewRotation: number) => void;
  onSwipeComplete: (questId: string) => void;
  onSwipeReturnStart: (questId: string) => void;
  onSwipeStart: (questId: string) => void;
  onShuffleComplete?: () => void;
};

const CARD_ROTATIONS = [-9, 0, 9];
const CARD_FADE_EASE = SELECTION_HANDOFF_EASE;
const SHUFFLE_CARD_DURATION_MS = 430;
const SHUFFLE_STAGGER_MS = 64;
export const QUEST_SHUFFLE_DURATION_MS =
  SHUFFLE_CARD_DURATION_MS + SHUFFLE_STAGGER_MS * (QUEST_OFFER_COUNT - 1);
export const QUEST_CARD_PRESENCE_DURATION = 0.42;

const SHUFFLE_PARTICLES = [
  { edge: "top", x: 24, dx: -14, dy: -20, size: 2 },
  { edge: "top", x: 42, dx: -6, dy: -27, size: 3 },
  { edge: "top", x: 59, dx: 7, dy: -19, size: 2 },
  { edge: "top", x: 75, dx: 15, dy: -23, size: 3 },
  { edge: "bottom", x: 27, dx: -14, dy: 17, size: 3 },
  { edge: "bottom", x: 45, dx: -7, dy: 24, size: 2 },
  { edge: "bottom", x: 57, dx: 4, dy: 27, size: 3 },
  { edge: "bottom", x: 74, dx: 15, dy: 18, size: 2 },
];

export function questHandLayoutSessionId(sessionId: string, generation: number) {
  return `${sessionId}-hand-${generation}`;
}

function displayIndexForCard(index: number, handSize: number) {
  return handSize === 1 ? 1 : handSize === 2 ? index * 2 : index;
}

const CARD_REST_POSE = {
  filter: "blur(0px)",
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
};

const CARD_ENTER_POSE = {
  filter: "blur(0px)",
  opacity: 0,
  x: 0,
  y: 0,
  scale: 0.94,
};

function siblingExitPose(
  index: number,
  stackPosition: CardProps["stackPosition"],
  isCompact: boolean,
  reduceMotion: boolean,
) {
  return {
    filter: reduceMotion ? "none" : "blur(8px)",
    opacity: 0,
    x:
      reduceMotion || isCompact
        ? 0
        : index === 0
          ? 64
          : index === 2
            ? -64
            : 0,
    y:
      reduceMotion || !isCompact
        ? 0
        : stackPosition === "middle"
          ? -17
          : stackPosition === "back"
            ? -33
            : 0,
    scale: reduceMotion ? 1 : 0.94,
  };
}

export function QuestOfferDeck({
  items,
  quickScan = false,
  shuffleGeneration,
  outgoingItems,
  entryMotion,
  layoutSessionId,
  reduceMotion,
  returningQuestId,
  returnPose,
  returning,
  returningToMoods,
  onSelectionStart,
  onSelect,
  onShuffleComplete,
}: Props) {
  const { t } = useTranslation();
  const keyboardHelpId = useId();
  const itemKey = items.map((item) => item.offerId).join("-");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(() =>
    returningQuestId
      ? Math.max(
          0,
          items.findIndex((item) => item.offerId === returningQuestId),
        )
      : 0,
  );
  const [swipingIds, setSwipingIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [returningSwipeIds, setReturningSwipeIds] = useState<
    ReadonlySet<string>
  >(() => new Set());
  const deckRef = useRef<HTMLDivElement>(null);
  const selectionFrameRef = useRef<number | null>(null);
  const { isCompact } = usePlayLayout();
  const dealing = outgoingItems !== undefined;
  const previousActiveCardIndex = useRef(activeCardIndex);
  const markQuestsSeen = useQuestStore((state) => state.markQuestsSeen);

  useEffect(() => {
    if (!dealing) previousActiveCardIndex.current = activeCardIndex;
  }, [activeCardIndex, dealing]);

  useEffect(() => {
    if (returningToMoods || dealing) return;
    const visibleItems = isCompact
      ? items.slice(activeCardIndex, activeCardIndex + 1)
      : items;
    markQuestsSeen(visibleItems.map((item) => item.id));
  }, [
    activeCardIndex,
    dealing,
    isCompact,
    items,
    markQuestsSeen,
    returningToMoods,
  ]);

  useEffect(() => {
    setSelectedId(null);
    setSwipingIds(new Set());
    setReturningSwipeIds(new Set());
    if (dealing) {
      setActiveCardIndex(0);
      return;
    }
    const returningIndex = items.findIndex(
      (item) => item.offerId === returningQuestId,
    );
    setActiveCardIndex((current) =>
      returningIndex >= 0
        ? returningIndex
        : returnPose
          ? Math.min(current, Math.max(0, items.length - 1))
          : 0,
    );
  }, [itemKey, shuffleGeneration]);

  useEffect(
    () => () => {
      if (selectionFrameRef.current !== null) {
        window.cancelAnimationFrame(selectionFrameRef.current);
      }
    },
    [],
  );

  function selectCard(questId: string, previewRotation: number) {
    if (selectedId || returning || dealing) return;
    playSound("cardSelect");
    onSelectionStart(previewRotation);
    setSelectedId(questId);
    const reveal = () => {
      if (!onSelect(questId)) setSelectedId(null);
    };
    if (reduceMotion) {
      reveal();
      return;
    }
    selectionFrameRef.current = window.requestAnimationFrame(() => {
      selectionFrameRef.current = window.requestAnimationFrame(() => {
        selectionFrameRef.current = null;
        reveal();
      });
    });
  }

  function cycleCard(direction: -1 | 1, focusNext = false) {
    if (selectedId || returning || dealing || items.length < 2) return;
    const next = (activeCardIndex + direction + items.length) % items.length;
    setActiveCardIndex(next);
    if (focusNext) {
      playSound("cardSwipe");
      deckRef.current
        ?.querySelectorAll<HTMLButtonElement>("button[data-offer-id]")
        .item(next)?.focus({ preventScroll: true });
    }
  }

  function renderHand() {
    const handSize = items.length;
    const frontIndex = dealing ? 0 : activeCardIndex;
    const handLayoutSessionId = questHandLayoutSessionId(layoutSessionId, shuffleGeneration);
    return (
      <div
        className={`${styles.hand} ${layoutStyles.questHand}`}
        data-short-hand={handSize < QUEST_OFFER_COUNT || undefined}
        data-direction-labels={items.some((item) => item.changeOfPace) || undefined}
        inert={dealing}
        key={shuffleGeneration}
      >
        {items.map((item, index) => {
          const displayIndex = displayIndexForCard(index, handSize);
          const stackOffset = (index - frontIndex + handSize) % handSize;
          const stackPosition =
            stackOffset === 0 ? "front" : stackOffset === 1 ? "middle" : "back";
          const shuffling = dealing && !reduceMotion;
          const shuffleIndex = isCompact ? stackOffset : index;
          const outgoingItem = shuffling && outgoingItems
            ? isCompact
              ? stackOffset < outgoingItems.length
                ? outgoingItems[(previousActiveCardIndex.current + stackOffset) % outgoingItems.length]
                : undefined
              : outgoingItems.find((_, oldIndex) =>
                  displayIndexForCard(oldIndex, outgoingItems.length) === displayIndex,
                )
            : undefined;
          return (
            <motion.div
              className={`${cardStyles.questCardFrame} ${styles.previewCardSlot} ${stackStyles.stackSlot}`}
              data-position={
                displayIndex === 0
                  ? "left"
                  : displayIndex === 2
                    ? "right"
                    : "center"
              }
              data-stack-position={stackPosition}
              data-shuffling={shuffling || undefined}
              data-swipe-exiting={(!dealing && swipingIds.has(item.offerId)) || undefined}
              data-swipe-returning={
                (!dealing && returningSwipeIds.has(item.offerId)) || undefined
              }
              key={item.offerId}
              style={shuffling ? { "--shuffle-delay": `${shuffleIndex * SHUFFLE_STAGGER_MS}ms` } as CSSProperties : undefined}
            >
              <QuestOfferCard
                entryMotion={entryMotion}
                item={item}
                outgoingItem={outgoingItem}
                dealing={dealing}
                shuffling={shuffling}
                index={displayIndex}
                isTopCard={stackOffset === 0}
                mainFocus={isCompact ? stackOffset === 0 : index === 0}
                key={handLayoutSessionId}
                layoutSessionId={handLayoutSessionId}
                stackPosition={stackPosition}
                reduceMotion={reduceMotion}
                returnPose={
                  !dealing && item.offerId === returningQuestId ? returnPose : undefined
                }
                returning={returning}
                returningToMoods={returningToMoods}
                selected={selectedId === item.offerId}
                selectionStarted={selectedId !== null}
                onCycle={cycleCard}
                onFocus={() => {
                  if (!isCompact && !dealing) setActiveCardIndex(index);
                }}
                onSelect={selectCard}
                onShuffleComplete={shuffling && shuffleIndex === handSize - 1 ? onShuffleComplete : undefined}
                onSwipeComplete={(questId) =>
                  setReturningSwipeIds((ids) => {
                    const next = new Set(ids);
                    next.delete(questId);
                    return next;
                  })
                }
                onSwipeReturnStart={(questId) => {
                  setSwipingIds((ids) => {
                    const next = new Set(ids);
                    next.delete(questId);
                    return next;
                  });
                  setReturningSwipeIds((ids) => new Set(ids).add(questId));
                }}
                onSwipeStart={(questId) =>
                  setSwipingIds((ids) => new Set(ids).add(questId))
                }
              />
            </motion.div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={styles.deck}
      data-quick-scan={quickScan || undefined}
      role={isCompact ? "group" : undefined}
      aria-label={isCompact ? t("ui.offers.deckLabel") : undefined}
      aria-describedby={isCompact && items.length > 1 ? keyboardHelpId : undefined}
      aria-busy={dealing || undefined}
      ref={deckRef}
      style={dealing ? { "--shuffle-card-duration": `${SHUFFLE_CARD_DURATION_MS}ms` } as CSSProperties : undefined}
    >
      {renderHand()}
      {isCompact && items.length > 1 && (
        <VisuallyHidden id={keyboardHelpId}>{t("ui.arc.useArrowKeys")}</VisuallyHidden>
      )}

      <VisuallyHidden aria-live="polite">
        {!dealing && isCompact && items[activeCardIndex]
          ? t("ui.offers.cardStatus", {
              current: activeCardIndex + 1,
              total: items.length,
              name: items[activeCardIndex].name,
              title: plainObjectiveText(items[activeCardIndex].objective),
            })
          : selectedId
            ? t("ui.offers.opening", {
                title:
                  items.find((item) => item.offerId === selectedId)?.name ??
                  t("ui.offers.hiddenQuest"),
              })
            : ""}
      </VisuallyHidden>
    </div>
  );
}

function QuestOfferCard({
  entryMotion,
  item,
  outgoingItem,
  dealing,
  shuffling,
  index,
  isTopCard,
  mainFocus,
  layoutSessionId,
  stackPosition,
  reduceMotion,
  returnPose,
  returning,
  returningToMoods,
  selected,
  selectionStarted,
  onCycle,
  onFocus,
  onSelect,
  onSwipeComplete,
  onSwipeReturnStart,
  onSwipeStart,
  onShuffleComplete,
}: CardProps) {
  const { t } = useTranslation();
  const [shuffled, setShuffled] = useState(false);
  const shownItem = shuffling && !shuffled ? outgoingItem ?? item : item;
  const personalBest = useQuestStore(
    (state) => state.questProgressById[shownItem.id]?.bestTimeMs,
  );
  const favorite = useQuestStore(
    (state) => state.questProgressById[shownItem.id]?.favorite ?? false,
  );
  const { isCompact } = usePlayLayout();
  const drag = useCardStackDrag({
    reduceMotion,
    onCycle: () => onCycle(1),
    onExit: () => onSwipeStart(item.offerId),
    onReturn: () => onSwipeReturnStart(item.offerId),
    onComplete: () => onSwipeComplete(item.offerId),
  });

  const {
    handlePointerEnter,
    handlePointerLeave,
    handlePointerMove,
    resetTilt,
    rotateX,
    rotateY,
  } = useTiltEffect({
    maxTilt: 18,
    reduceMotion,
  });

  useEffect(() => {
    if (selectionStarted || dealing) resetTilt();
  }, [dealing, resetTilt, selectionStarted]);

  const hiddenSiblingPose = siblingExitPose(
    index,
    stackPosition,
    isCompact,
    reduceMotion,
  );
  const exitingSibling =
    (selectionStarted && !selected) || returningToMoods;

  return (
    <motion.div
      className={styles.previewCardProjection}
      data-entry-motion={entryMotion}
      data-position={index === 0 ? "left" : index === 2 ? "right" : "center"}
      data-selected={selected || undefined}
      data-stack-position={stackPosition}
      layout={!returningToMoods}
      layoutId={returningToMoods ? undefined : questCardLayoutId(layoutSessionId, item.offerId)}
      layoutCrossfade={false}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              layout: returnPose
                ? CARD_RETURN_LAYOUT_TRANSITION
                : CARD_LAYOUT_TRANSITION,
            }
      }
    >
      <motion.div
        className={styles.previewCardPresence}
        data-exiting={exitingSibling || undefined}
        initial={
          reduceMotion || returnPose || dealing
            ? false
            : CARD_ENTER_POSE
        }
        animate={
          selectionStarted && !selected
            ? hiddenSiblingPose
            : returningToMoods
              ? hiddenSiblingPose
              : CARD_REST_POSE
        }
        exit={
          returningToMoods
            ? reduceMotion ? undefined : CARD_EXIT
            : selectionStarted
              ? selected
                ? {
                    opacity: 0,
                    transition: { opacity: { duration: 0 } },
                  }
                : hiddenSiblingPose
              : CARD_REST_POSE
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : !selectionStarted && entryMotion === "bottom"
              ? CARD_ENTER
              : { duration: QUEST_CARD_PRESENCE_DURATION, ease: CARD_FADE_EASE }
        }
      >
        <button
          className={styles.previewCardHitArea}
          data-main-focus={(mainFocus && !returning && !returningToMoods && !dealing) || undefined}
          data-sound-card
          data-quest-id={item.id}
          data-offer-id={item.offerId}
          data-selected={selected || undefined}
          data-returning={(returning && returnPose !== undefined) || undefined}
          type="button"
          disabled={returning || dealing}
          tabIndex={!isCompact || isTopCard ? 0 : -1}
          style={getMoodAccentStyle(shownItem.mood.id)}
          onAnimationEnd={onShuffleComplete ? (event) => {
            if (event.target === event.currentTarget) onShuffleComplete();
          } : undefined}
          onFocus={onFocus}
          onClick={(event) => {
            if (isCompact && (!isTopCard || drag.isDragClick(event))) return;
            resetTilt();
            onSelect(
              item.offerId,
              isCompact ? 0 : (CARD_ROTATIONS[index] ?? 0),
            );
          }}
          onKeyDown={(event) => {
            if (!isCompact || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              onCycle(event.key === "ArrowRight" ? 1 : -1, true);
            }
          }}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onPointerOut={handlePointerLeave}
          aria-label={[
            t("ui.offers.selectQuest", { name: item.name, title: plainObjectiveText(item.objective) }),
            item.rarity === "special" ? t("ui.gallery.special") : null,
            item.changeOfPace ? t(item.sessionAlternative ? "ui.session.randomAlternative" : "ui.session.directionChange") : null,
          ].filter(Boolean).join(" ")}
          aria-pressed={selected}
        >
          <motion.span
            className={styles.previewCardDisplay}
            initial={
              reduceMotion || !returnPose
                ? false
                : { scale: returnPose.scale, rotate: returnPose.rotate }
            }
            animate={{
              scale: 1,
              rotate: isCompact ? 0 : (CARD_ROTATIONS[index] ?? 0),
            }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : returnPose
                  ? CARD_RETURN_TRANSITION
                  : CARD_DISPLAY_TRANSITION
            }
          >
            <motion.span
              className={styles.previewCardTilt}
              drag={
                isCompact &&
                isTopCard &&
                !selectionStarted &&
                !returning &&
                !dealing
              }
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={1}
              dragMomentum={false}
              onPointerDown={drag.onPointerDown}
              onDragStart={drag.onDragStart}
              onDragEnd={drag.onDragEnd}
              style={{
                x: drag.x,
                y: drag.y,
                rotate: isCompact ? drag.rotate : 0,
                ...(isCompact
                  ? {}
                  : { rotateX, rotateY, transformPerspective: 1_400 }),
              }}
            >
              <motion.span
                className={styles.previewCardSurface}
                data-shuffle-face={shuffling ? (shuffled ? "incoming" : "outgoing") : undefined}
                onAnimationEnd={shuffling && !shuffled ? (event) => {
                  if (event.target !== event.currentTarget) return;
                  playSound("cardDeal", { detune: (index - 1) * 130 });
                  setShuffled(true);
                } : undefined}
                initial={
                  reduceMotion || !returnPose ? false : returnPose.surface
                }
                animate={{ y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : returnPose
                      ? CARD_RETURN_TRANSITION
                      : CARD_DISPLAY_TRANSITION.scale
                }
              >
                {shownItem.changeOfPace && (
                  <motion.span
                    className={styles.directionLabel}
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      opacity: selected || (isCompact && !isTopCard) ? 0 : 1,
                      y: selected && !reduceMotion ? -6 : 0,
                    }}
                    transition={{ duration: reduceMotion ? 0 : 0.18 }}
                  >
                    {t("ui.session.directionChange")}
                  </motion.span>
                )}
                <QuestCard
                  preserveTextLayout
                  rarity={shownItem.rarity}
                  repeatability={shownItem.repeatability}
                  bestTimeMs={personalBest}
                  favorite={favorite}
                  className={styles.questSelectionCard}
                  experience={shownItem.experience}
                  type={shownItem.type}
                  game={shownItem.game}
                  minimumDurationMinutes={shownItem.minimumDurationMinutes}
                  moodTitle={shownItem.mood.title}
                  name={shownItem.name}
                  objective={shownItem.objective}
                  suggestedDurationMinutes={shownItem.suggestedDurationMinutes}
                  maximumDurationMinutes={shownItem.maximumDurationMinutes}
                />
                {shuffling && (
                  <span className={styles.shuffleParticles} aria-hidden="true">
                    {SHUFFLE_PARTICLES.map(({ edge, x, dx, dy, size }) => (
                      <span
                        key={x}
                        className={styles.shuffleParticle}
                        data-edge={edge}
                        style={{
                          left: `${x}%`,
                          width: `${size}px`,
                          "--particle-x": `${dx}px`,
                          "--particle-y": `${dy}px`,
                        } as CSSProperties}
                      />
                    ))}
                  </span>
                )}
              </motion.span>
            </motion.span>
          </motion.span>
        </button>
      </motion.div>
    </motion.div>
  );
}
