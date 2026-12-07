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
import { SELECTION_HANDOFF_EASE } from "../../../../shared/motion/transitions";
import { usePlayLayout } from "../../usePlayLayout";
import { useQuestCardDrag } from "./useQuestCardDrag";
import { useQuestStore } from "../../../../stores/useQuestStore";

export type QuestOfferItem = Quest & { offerId: string; sessionAlternative?: true; changeOfPace: boolean };
type QuestDealPhase = "idle" | "outgoing" | "incoming";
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
  onPointedOffer: (id: string | undefined) => void;
  onSelectionStart: (previewRotation: number) => void;
  onSelect: (questId: string) => boolean;
  onShuffleComplete: () => void;
};

type CardProps = {
  entryMotion: QuestEntryMotion;
  item: QuestOfferItem;
  dealPhase: QuestDealPhase;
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
const REEL_DURATION_MS = 600;
const REEL_STAGGER_MS = 56;
export const QUEST_SHUFFLE_DURATION_MS =
  REEL_DURATION_MS + (QUEST_OFFER_COUNT - 1) * REEL_STAGGER_MS;
export const QUEST_CARD_PRESENCE_DURATION = 0.42;

export function questHandLayoutSessionId(sessionId: string, generation: number) {
  return `${sessionId}-hand-${generation}`;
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
  onPointedOffer,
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
  const pointedOffer = dealing ? undefined : items[activeCardIndex]?.offerId;
  useEffect(() => onPointedOffer(pointedOffer), [pointedOffer, onPointedOffer]);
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
    playSound("cardHover");
    const next = (activeCardIndex + direction + items.length) % items.length;
    setActiveCardIndex(next);
    if (focusNext) {
      deckRef.current
        ?.querySelectorAll<HTMLButtonElement>("button[data-offer-id]")
        .item(next)?.focus({ preventScroll: true });
    }
  }

  function renderHand(
    handItems: readonly QuestOfferItem[],
    generation: number,
    dealPhase: QuestDealPhase,
    frontIndex: number,
  ) {
    const handSize = handItems.length;
    const handLayoutSessionId = questHandLayoutSessionId(layoutSessionId, generation);
    return (
      <div
        className={`${styles.hand} ${layoutStyles.questHand}`}
        data-deal-phase={dealPhase}
        data-short-hand={handSize < QUEST_OFFER_COUNT || undefined}
        data-direction-labels={handItems.some((item) => item.changeOfPace) || undefined}
        inert={dealing}
        key={generation}
      >
        {handItems.map((item, index) => {
          const displayIndex =
            handSize === 1 ? 1 : handSize === 2 ? index * 2 : index;
          const stackOffset = (index - frontIndex + handSize) % handSize;
          const stackPosition =
            stackOffset === 0 ? "front" : stackOffset === 1 ? "middle" : "back";
          const reelIndex = isCompact ? stackOffset : index;
          return (
            <motion.div
              className={`${cardStyles.questCardFrame} ${styles.previewCardSlot}`}
              data-position={
                displayIndex === 0
                  ? "left"
                  : displayIndex === 2
                    ? "right"
                    : "center"
              }
              data-stack-position={stackPosition}
              data-swipe-exiting={(!dealing && swipingIds.has(item.offerId)) || undefined}
              data-swipe-returning={
                (!dealing && returningSwipeIds.has(item.offerId)) || undefined
              }
              style={dealing
                ? { "--reel-delay": `${reelIndex * REEL_STAGGER_MS}ms` } as CSSProperties
                : undefined}
              key={item.offerId}
            >
              <QuestOfferCard
                entryMotion={entryMotion}
                item={item}
                dealPhase={dealPhase}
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
                onShuffleComplete={dealPhase === "incoming" && reelIndex === handSize - 1
                  ? onShuffleComplete
                  : undefined}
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
      role="group"
      aria-label={t("ui.offers.deckLabel")}
      aria-describedby={items.length > 1 ? keyboardHelpId : undefined}
      aria-busy={dealing || undefined}
      ref={deckRef}
      style={{ "--reel-duration": `${REEL_DURATION_MS}ms` } as CSSProperties}
    >
      {outgoingItems && renderHand(
        outgoingItems,
        shuffleGeneration - 1,
        "outgoing",
        previousActiveCardIndex.current,
      )}
      {renderHand(
        items,
        shuffleGeneration,
        dealing ? "incoming" : "idle",
        dealing ? 0 : activeCardIndex,
      )}
      <VisuallyHidden id={keyboardHelpId}>{t("ui.arc.useArrowKeys")}</VisuallyHidden>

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
  dealPhase,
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
  const personalBest = useQuestStore(
    (state) => state.questProgressById[item.id]?.bestTimeMs,
  );
  const favorite = useQuestStore(
    (state) => state.questProgressById[item.id]?.favorite ?? false,
  );
  const { isCompact } = usePlayLayout();
  const drag = useQuestCardDrag({
    reduceMotion,
    onCycle: () => onCycle(1),
    onExit: () => onSwipeStart(item.offerId),
    onReturn: () => onSwipeReturnStart(item.offerId),
    onComplete: () => onSwipeComplete(item.offerId),
  });

  const suppressClickRef = useRef(false);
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
    if (selectionStarted || dealPhase !== "idle") resetTilt();
  }, [dealPhase, resetTilt, selectionStarted]);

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
      layout
      layoutId={questCardLayoutId(layoutSessionId, item.offerId)}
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
        onAnimationEnd={onShuffleComplete ? (event) => {
          if (event.target === event.currentTarget) onShuffleComplete();
        } : undefined}
        initial={
          reduceMotion || returnPose || dealPhase === "incoming"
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
            ? hiddenSiblingPose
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
            : {
                duration: QUEST_CARD_PRESENCE_DURATION,
                ease: CARD_FADE_EASE,
              }
        }
      >
        <button
          className={styles.previewCardHitArea}
          data-main-focus={(mainFocus && !returning && !returningToMoods && dealPhase === "idle") || undefined}
          data-sound-card
          data-quest-id={item.id}
          data-offer-id={item.offerId}
          data-selected={selected || undefined}
          data-returning={(returning && returnPose !== undefined) || undefined}
          type="button"
          disabled={returning || dealPhase !== "idle"}
          tabIndex={isTopCard ? 0 : -1}
          style={getMoodAccentStyle(item.mood.id)}
          onFocus={onFocus}
          onClick={() => {
            if (suppressClickRef.current || (isCompact && !isTopCard)) return;
            resetTilt();
            onSelect(
              item.offerId,
              isCompact ? 0 : (CARD_ROTATIONS[index] ?? 0),
            );
          }}
          onKeyDown={(event) => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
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
                dealPhase === "idle"
              }
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={1}
              dragMomentum={false}
              onPointerDown={() => {
                suppressClickRef.current = false;
              }}
              onDrag={(event, info) => {
                if (Math.hypot(info.offset.x, info.offset.y) > 8) {
                  suppressClickRef.current = true;
                }
                drag.onDrag(event, info);
              }}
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
                {item.changeOfPace && (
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
                  rarity={item.rarity}
                  repeatability={item.repeatability}
                  bestTimeMs={personalBest}
                  favorite={favorite}
                  className={styles.questSelectionCard}
                  experience={item.experience}
                  type={item.type}
                  game={item.game}
                  minimumDurationMinutes={item.minimumDurationMinutes}
                  moodTitle={item.mood.title}
                  name={item.name}
                  objective={item.objective}
                  suggestedDurationMinutes={item.suggestedDurationMinutes}
                  maximumDurationMinutes={item.maximumDurationMinutes}
                >
                  {dealPhase === "incoming" && <span className={styles.dealShimmer} aria-hidden="true" />}
                </QuestCard>
              </motion.span>
            </motion.span>
          </motion.span>
        </button>
      </motion.div>
    </motion.div>
  );
}
