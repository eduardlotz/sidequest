import {
  AnimatePresence,
  motion,
  type PanInfo,
  type Variants,
  useIsPresent,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useTranslation } from "react-i18next";
import {
  type CompletedSession,
  type QuestCoinVariant,
  type Quest,
  type QuestSession,
} from "../../../../domain/quest/model";
import {
  questTimeLimitMs,
} from "../../../../domain/quest/rules";
import { questCoinVariant } from "../../../../domain/quest/progress";
import { useQuestStore } from "../../../../stores/useQuestStore";
import { InfoText } from "../../../../shared/ui/InfoText/InfoText";
import { getMoodAccentStyle } from "../../../../data/questColors";
import {
  CARD_DISPLAY_TRANSITION,
  CARD_LAYOUT_TRANSITION,
  CARD_RETURN_TRANSITION,
  questCardLayoutId,
  type CardReturnPose,
} from "../../../../lib/cardMotion";
import { playSound } from "../../../../lib/sound";
import {
  isDownwardActivationPull,
} from "../../../../lib/timerRopeRules";
import { AnimatedElapsedTime } from "../AnimatedElapsedTime/AnimatedElapsedTime";
import { InfoIcon } from "../../../../shared/ui/Icons/Icons";
import { SolidButton } from "../../../../shared/ui/SolidButton/SolidButton";
import { CardFocusBackdrop } from "../../../../shared/ui/CardFocusBackdrop/CardFocusBackdrop";
import { useCardFocus } from "../../../../shared/hooks/useCardFocus";
import {
  InteractiveQuestCard,
  COMPLETION_FLIP_DURATION_MS,
  type InteractiveQuestCardHandle,
} from "../../../../shared/quest-card/InteractiveQuestCard/InteractiveQuestCard";
import { QuestCard } from "../../../../shared/quest-card/QuestCard/QuestCard";
import { plainObjectiveText } from "../../../../shared/quest-card/QuestObjectiveText/QuestObjectiveText";
import { VisuallyHidden } from "../../../../shared/ui/VisuallyHidden/VisuallyHidden";
import { preloadQuestCoinReverse, QuestCoin } from "../../../../shared/quest-card/QuestCoin/QuestCoin";
import coinStyles from "../../../../shared/quest-card/QuestCoin/QuestCoin.module.css";
import { useCardSpringDrag } from "../../../../shared/quest-card/useCardSpringDrag";
import cardStyles from "../../../../shared/quest-card/QuestCard/QuestCard.module.css";
import { FlyingCoin, type CoinFlightPath, type CoinReward } from "../FlyingCoin/FlyingCoin";
import { QuestHint } from "../QuestHint/QuestHint";
import {
  MOBILE_PAUSED_TIMER_TOP_RATIO,
  MOBILE_READY_TIMER_TOP_RATIO,
  MOBILE_RUNNING_TIMER_TOP_RATIO,
  PAUSED_TIMER_TOP_RATIO,
  PhysicsRope,
  READY_TIMER_TOP_RATIO,
  RESUME_PULLBACK_TIMER_TOP_RATIO,
  RUNNING_TIMER_TOP_RATIO,
  type RopeCut,
  type RopeMode,
  type RopePoint,
  type RopeRelease,
  type TimerPose,
} from "../PhysicsRope/PhysicsRope";
import styles from "./ActiveQuestCard.module.css";
import { usePlayLayout } from "../../../quest-flow/usePlayLayout";
import { QUICK_FADE_DURATION, SELECTION_HANDOFF_EASE } from "../../../../shared/motion/transitions";
import {
  appendTrailPoint,
  constrainTimerOffset,
  cutTrailShape,
  elapsedForSession,
  initialTimerOffset,
  segmentCutsRope,
  timerPullExtension,
  type Point,
} from "../../model/activeQuestMath";
import { questOfferId } from "../../../../domain/quest/rules";

type Props = {
  quest: Quest;
  session: QuestSession;
  layoutSessionId: string;
  entryRotation: number;
  returnLabel: string;
  reduceMotion: boolean;
  onDiscard: () => boolean;
  onRequestBan: (trigger: HTMLButtonElement) => void;
  onReturnToSelection: (
    pose: CardReturnPose,
    action: "back" | "cancel",
  ) => boolean;
  onStart: (startedAt: number) => void;
  onPause: (pausedAt: number) => void;
  onResume: (resumedAt: number) => void;
  onComplete: () => CompletedSession | null;
  onCelebrated?: () => void;
  onCoinCelebrationStart: () => void;
  onCoinCelebrationSettle: (reward: CoinReward) => void;
  onLayoutHandoffStart: () => void;
};

type Phase = "ready" | "running" | "paused" | "cutting" | "completed";
type CompletionCoin = {
  variant: QuestCoinVariant;
  flight: CoinFlightPath | "landed" | null;
};
const PAUSE_PULL_DISTANCE = 44;
const COIN_REVEAL_DURATION = 0.8;
const COLLECTED_COIN_HINT_DURATION_MS = 1_800;
const COMPLETION_HOLD_DURATION_MS = 280;
const CUT_TRAIL_CLEAR_DELAY_MS = 210;
const CUT_TRAIL_FADE_DURATION_MS = 60;

const pausePanelVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.035,
      duration: 0.16,
      staggerChildren: 0.075,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.14,
      staggerChildren: 0.045,
      staggerDirection: -1,
    },
  },
};

const pausePanelItemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    transition: { duration: 0.18, ease: "easeOut" },
    y: 0,
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.14, ease: "easeOut" },
    y: 6,
  },
};

// TODO: fix, refactor and simplify this mess
export function ActiveQuestCard({
  quest,
  session,
  layoutSessionId,
  entryRotation,
  returnLabel,
  reduceMotion,
  onDiscard,
  onRequestBan,
  onReturnToSelection,
  onStart,
  onPause,
  onResume,
  onComplete,
  onCelebrated,
  onCoinCelebrationStart,
  onCoinCelebrationSettle,
  onLayoutHandoffStart,
}: Props) {
  const { t } = useTranslation();
  const objectiveDescriptionId = useId();
  const isPresent = useIsPresent();
  const countdown = quest.type === "countdown";
  const timed = countdown || quest.type === "speedrun";
  const timeLimitMs = questTimeLimitMs(quest.id, quest);
  const restartCurrentQuest = useQuestStore(
    (state) => state.restartCurrentQuest,
  );
  const personalBest = useQuestStore(
    (state) => state.questProgressById[quest.id]?.bestTimeMs,
  );
  const favorite = useQuestStore((state) => state.questProgressById[quest.id]?.favorite ?? false);
  const toggleFavorite = useQuestStore((state) => state.toggleQuestFavorite);
  const initiallyReady = session.startedAt === null;
  const initiallyPaused =
    session.startedAt !== null && session.pausedAt !== null;
  const [phase, setPhase] = useState<Phase>(
    initiallyReady ? "ready" : initiallyPaused ? "paused" : "running",
  );
  const { isCompact: isMobileViewport } = usePlayLayout();
  const rewardVariant = questCoinVariant(quest);

  useEffect(() => {
    if (!reduceMotion) preloadQuestCoinReverse(rewardVariant);
  }, [reduceMotion, rewardVariant]);

  const [cardHoverArmed, setCardHoverArmed] = useState(false);
  const [ropeMode, setRopeMode] = useState<RopeMode>(
    initiallyReady ? "ready" : initiallyPaused ? "paused" : "running",
  );
  const readyEntranceDropRef = useRef(
    initiallyReady && !reduceMotion && Date.now() - session.revealedAt < 2_500,
  );
  const [timerSettling, setTimerSettling] = useState(
    readyEntranceDropRef.current,
  );
  const [timerDragging, setTimerDragging] = useState(false);
  const [revealedHints, setRevealedHints] = useState(0);
  useEffect(() => setRevealedHints(0), [layoutSessionId]);
  const [timerEntranceSettling, setTimerEntranceSettling] = useState(
    readyEntranceDropRef.current,
  );
  const [cut, setCut] = useState<RopeCut | null>(null);
  const [showFinishedFace, setShowFinishedFace] = useState(false);
  const [finishedFaceVisible, setFinishedFaceVisible] = useState(false);
  const [completionRigHidden, setCompletionRigHidden] = useState(false);
  const [completionCoin, setCompletionCoin] = useState<CompletionCoin | null>(null);
  const [completionOffset, setCompletionOffset] = useState<Point>({
    x: 0,
    y: 0,
  });
  const [elapsedMs, setElapsedMs] = useState(() =>
    elapsedForSession(session, Date.now()),
  );
  const [animateReveal] = useState(
    () => !reduceMotion && Date.now() - session.revealedAt < 1_500,
  );
  const [revealFinished, setRevealFinished] = useState(!animateReveal);
  const [cutTrail, setCutTrail] = useState<Point[] | null>(null);
  const dropOnStartRef = useRef(
    readyEntranceDropRef.current ||
      (!initiallyReady &&
        !initiallyPaused &&
        !reduceMotion &&
        session.startedAt !== null &&
        Date.now() - session.startedAt < 2500),
  );
  const initialTimerOffsetRef = useRef<RopePoint>(
    initialTimerOffset(
      dropOnStartRef.current,
      initiallyReady
        ? isMobileViewport
          ? MOBILE_READY_TIMER_TOP_RATIO
          : READY_TIMER_TOP_RATIO
        : initiallyPaused
          ? isMobileViewport
            ? MOBILE_PAUSED_TIMER_TOP_RATIO
            : PAUSED_TIMER_TOP_RATIO
          : isMobileViewport
            ? MOBILE_RUNNING_TIMER_TOP_RATIO
            : RUNNING_TIMER_TOP_RATIO,
      initiallyReady || initiallyPaused,
    ),
  );
  const rigRef = useRef<HTMLDivElement>(null);
  const cardProjectionRef = useRef<HTMLDivElement>(null);
  const cardHitAreaRef = useRef<HTMLElement>(null);
  const rewardCoinRef = useRef<HTMLSpanElement>(null);
  const ropePointsRef = useRef<RopePoint[]>([]);
  const ropeTargetRef = useRef<RopePoint>(initialTimerOffsetRef.current);
  const timerDraggingRef = useRef(false);
  const ropeReleaseRef = useRef<RopeRelease | null>(null);
  const ropeReleaseSequenceRef = useRef(0);
  const dragOriginRef = useRef<RopePoint>(initialTimerOffsetRef.current);
  const dragTargetRef = useRef<RopePoint>(initialTimerOffsetRef.current);
  const timerReturningRef = useRef(false);
  const timerReturnModeRef = useRef<RopeMode>(
    initiallyReady ? "ready" : initiallyPaused ? "paused" : "running",
  );
  const timerReturnStartedAtRef = useRef(0);
  const timerEntranceStartedAtRef = useRef(0);
  const resumePendingRef = useRef(false);
  const startPendingRef = useRef(false);
  const startedAtRef = useRef<number | null>(session.startedAt);
  const pausedAtRef = useRef<number | null>(session.pausedAt);
  const pausedTotalRef = useRef(session.pausedTotalMs);
  const cutGestureRef = useRef(false);
  const exitStartedRef = useRef(false);
  const cutGestureStartRef = useRef<Point | null>(null);
  const lastCutPointRef = useRef<Point | null>(null);
  const trailClearTimeoutRef = useRef<number | null>(null);
  const exitTimeoutRef = useRef<number | null>(null);
  const completionFinalizeTimeoutRef = useRef<number | null>(null);
  const celebrationFinishedRef = useRef(false);
  const cardInteractionRef = useRef<InteractiveQuestCardHandle>(null);
  const cardDisplayRotation = useMotionValue(
    reduceMotion ? -3.5 : entryRotation,
  );
  const x = useMotionValue(initialTimerOffsetRef.current.x);
  const y = useMotionValue(initialTimerOffsetRef.current.y);
  const timerRotationTarget = useMotionValue(0);
  const timerRotation = useSpring(timerRotationTarget, {
    stiffness: 230,
    damping: 17,
    mass: 0.72,
  });

  useEffect(() => {
    if (!animateReveal || revealFinished) return;
    const frame = window.requestAnimationFrame(() => {
      onLayoutHandoffStart();
      if (readyEntranceDropRef.current) {
        timerEntranceStartedAtRef.current = performance.now();
      }
      setRevealFinished(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [animateReveal, onLayoutHandoffStart, revealFinished]);

  const readElapsed = useCallback(() => {
    if (startedAtRef.current === null) return 0;
    const now = Date.now();
    const openPause =
      pausedAtRef.current === null ? 0 : now - pausedAtRef.current;
    return Math.min(
      timeLimitMs,
      Math.max(
        0,
        now - startedAtRef.current - pausedTotalRef.current - openPause,
      ),
    );
  }, [timeLimitMs]);

  useEffect(() => {
    if (phase === "ready" || phase === "completed") {
      return;
    }
    const update = () => {
      const elapsed = readElapsed();
      setElapsedMs(elapsed);
      if (
        phase === "running" &&
        elapsed >= timeLimitMs &&
        startedAtRef.current !== null &&
        pausedAtRef.current === null
      ) {
        const endedAt =
          startedAtRef.current + pausedTotalRef.current + timeLimitMs;
        pausedAtRef.current = endedAt;
        onPause(endedAt);
        setRopeMode("paused");
        setPhase("paused");
      }
    };
    update();
    const interval = window.setInterval(update, 250);
    return () => window.clearInterval(interval);
  }, [phase, readElapsed, timeLimitMs, onPause]);

  useEffect(() => {
    if (cardHoverArmed) return;

    function armHoverOutsideCard(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const card = cardHitAreaRef.current;
      const target = event.target;
      if (card && target instanceof Node && card.contains(target)) return;
      setCardHoverArmed(true);
    }

    window.addEventListener("pointermove", armHoverOutsideCard, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", armHoverOutsideCard);
  }, [cardHoverArmed]);

  useEffect(
    () => () => {
      if (trailClearTimeoutRef.current !== null) {
        window.clearTimeout(trailClearTimeoutRef.current);
      }
      if (exitTimeoutRef.current !== null) {
        window.clearTimeout(exitTimeoutRef.current);
      }
      if (completionFinalizeTimeoutRef.current !== null) {
        window.clearTimeout(completionFinalizeTimeoutRef.current);
      }
    },
    [],
  );

  function queueRopeRelease(mode: RopeMode, velocity: RopePoint) {
    ropeReleaseSequenceRef.current += 1;
    ropeReleaseRef.current = {
      mode,
      sequence: ropeReleaseSequenceRef.current,
      velocity,
    };
  }

  function beginPhysicalReturn(mode: RopeMode, velocity: RopePoint) {
    const now = performance.now();
    timerReturningRef.current = true;
    timerReturnModeRef.current = mode;
    timerReturnStartedAtRef.current = now;
    timerDraggingRef.current = false;
    setTimerSettling(true);
    queueRopeRelease(mode, velocity);
  }

  function pause() {
    if (pausedAtRef.current !== null || phase !== "running") return;
    playSound("toggleOff");
    const pausedAt = Date.now();
    pausedAtRef.current = pausedAt;
    onPause(pausedAt);
    setElapsedMs(readElapsed());
    setRopeMode("paused");
    setPhase("paused");
  }

  function resume() {
    if (pausedAtRef.current === null || phase !== "paused") return false;
    if (readElapsed() >= timeLimitMs) return false;
    playSound("toggleOn");
    const resumedAt = Date.now();
    pausedTotalRef.current += resumedAt - pausedAtRef.current;
    pausedAtRef.current = null;
    onResume(resumedAt);
    setPhase("running");
    return true;
  }

  function toggleTimerFromKeyboard() {
    if (
      exitStartedRef.current ||
      timerSettling ||
      timerEntranceSettling ||
      phase === "cutting" ||
      phase === "completed" ||
      ropeMode === "resumePullback"
    ) {
      return;
    }

    if (phase === "running") {
      pause();
      return;
    }

    if (phase === "ready") {
      playSound("toggleOn");
      const startedAt = Date.now();
      startedAtRef.current = startedAt;
      onStart(startedAt);
      setPhase("running");
    } else if (!resume()) {
      return;
    }

    setRopeMode("running");
  }

  function finishPullback(pose: TimerPose) {
    if (!resumePendingRef.current && !startPendingRef.current) return;
    const starting = startPendingRef.current;
    const capturedStartedAt = starting ? startedAtRef.current : null;
    resumePendingRef.current = false;
    startPendingRef.current = false;
    if (starting) playSound("toggleOn");
    ropeTargetRef.current = { x: pose.x, y: pose.y };
    timerDraggingRef.current = false;
    setTimerDragging(false);
    timerReturningRef.current = true;
    timerReturnModeRef.current = "running";
    timerReturnStartedAtRef.current = performance.now();
    setTimerSettling(true);
    queueRopeRelease("running", pose.velocity);
    setRopeMode("running");
    setPhase("running");
    if (capturedStartedAt !== null) onStart(capturedStartedAt);
  }

  function beginExit(next: "cutting", ropeCut?: RopeCut) {
    if (exitStartedRef.current || phase === "cutting" || phase === "completed")
      return;
    if (next === "cutting" && !ropeCut) return;
    if (next === "cutting") playSound("cut");
    timerReturningRef.current = false;
    timerDraggingRef.current = false;
    setTimerDragging(false);
    setTimerSettling(false);
    exitStartedRef.current = true;
    if (startedAtRef.current !== null) {
      if (pausedAtRef.current === null) pausedAtRef.current = Date.now();
      onPause(pausedAtRef.current);
    }
    const duration = readElapsed();
    if (next === "cutting") {
      setCut(ropeCut ?? null);
    }
    setElapsedMs(duration);
    setPhase(next);
    exitTimeoutRef.current = window.setTimeout(
      () => {
        onDiscard();
      },
      reduceMotion ? 80 : 1200,
    );
  }

  function completeQuest() {
    if (exitStartedRef.current || phase !== "paused" || readElapsed() >= timeLimitMs) return;

    const completion = onComplete();
    if (!completion) return;
    exitStartedRef.current = true;
    timerReturningRef.current = false;
    timerDraggingRef.current = false;
    setTimerDragging(false);
    setTimerSettling(false);
    cardFocus.close();
    setElapsedMs(completion.durationMs);

    const cardRect = cardProjectionRef.current?.getBoundingClientRect();
    if (cardRect) {
      setCompletionOffset({
        x: window.innerWidth / 2 - (cardRect.left + cardRect.width / 2),
        y: window.innerHeight / 2 + 25 - (cardRect.top + cardRect.height / 2),
      });
    }
    const variant = completion.coin;
    const reward = variant ? { variant, rarity: quest.rarity } : undefined;
    if (reward) {
      setCompletionCoin({ variant: reward.variant, flight: null });
      onCoinCelebrationStart();
    }
    setPhase("completed");
    completionFinalizeTimeoutRef.current = window.setTimeout(
      () => finishCelebration(reward && !reduceMotion
        ? { ...reward, impact: { xVelocity: 0, yVelocity: 0 } }
        : reward),
      reward && reduceMotion ? 420 : 4_000,
    );

    const revealResult = () => {
      setFinishedFaceVisible(true);
      playSound("completion");
      if (variant && !reduceMotion) cardInteractionRef.current?.wobble();
      if (!reward) {
        window.clearTimeout(completionFinalizeTimeoutRef.current ?? undefined);
        completionFinalizeTimeoutRef.current = window.setTimeout(
          finishCelebration,
          COLLECTED_COIN_HINT_DURATION_MS,
        );
      }
    };

    const card = cardInteractionRef.current;
    if (!card) {
      setShowFinishedFace(true);
      revealResult();
      return;
    }

    card.complete({
      onHidden: () => setShowFinishedFace(true),
      onReveal: revealResult,
    });
  }

  function launchRewardCoin(variant: QuestCoinVariant) {
    if (reduceMotion || celebrationFinishedRef.current) return;
    const from = rewardCoinRef.current?.getBoundingClientRect();
    const to = document.querySelector<HTMLElement>("[data-profile-coin-target]")?.getBoundingClientRect();
    if (!from?.width || !to?.width) {
      finishCelebration({ variant, rarity: quest.rarity, impact: { xVelocity: 0, yVelocity: 0 } });
      return;
    }
    setCompletionCoin({ variant, flight: { from, to } });
  }

  function finishCelebration(reward?: CoinReward) {
    if (celebrationFinishedRef.current) return;
    celebrationFinishedRef.current = true;
    if (completionFinalizeTimeoutRef.current !== null) window.clearTimeout(completionFinalizeTimeoutRef.current);
    if (reward?.impact) setCompletionCoin({ variant: reward.variant, flight: "landed" });
    if (reward) onCoinCelebrationSettle(reward);
    completionFinalizeTimeoutRef.current = window.setTimeout(() => {
      onCelebrated?.();
      completionFinalizeTimeoutRef.current = null;
    }, reduceMotion ? 0 : COMPLETION_HOLD_DURATION_MS);
  }

  function returnToSelection(action: "back" | "cancel" = "back") {
    if (
      exitStartedRef.current ||
      (action === "back" ? phase !== "ready"
        : phase !== "paused")
    )
      return;
    const surface = cardInteractionRef.current?.capturePose();
    if (!surface) return;

    exitStartedRef.current = true;
    if (
      !onReturnToSelection(
        {
          scale: 1,
          rotate: cardDisplayRotation.get(),
          surface,
        },
        action,
      )
    ) {
      exitStartedRef.current = false;
      return;
    }
    cardFocus.close();
    timerReturningRef.current = false;
    timerDraggingRef.current = false;
    resumePendingRef.current = false;
    startPendingRef.current = false;
    setTimerDragging(false);
  }

  function onTimerDrag(
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) {
    if (!timerDraggingRef.current) return;
    const requestedX = dragOriginRef.current.x + info.offset.x;
    const requestedY = dragOriginRef.current.y + info.offset.y;
    const constrained = constrainTimerOffset(
      requestedX,
      requestedY,
      rigRef.current?.clientHeight ?? window.innerHeight,
      dragOriginRef.current,
    );
    dragTargetRef.current = constrained;
    ropeTargetRef.current = constrained;
  }

  function startTimerDrag() {
    if (
      exitStartedRef.current ||
      readElapsed() >= timeLimitMs ||
      timerEntranceSettling ||
      phase === "cutting" ||
      phase === "completed" ||
      ropeMode === "resumePullback"
    ) {
      return;
    }
    playSound("timerGrab");
    timerReturningRef.current = false;
    setTimerSettling(true);
    timerDraggingRef.current = true;
    setTimerDragging(true);
    ropeReleaseRef.current = null;
    dragOriginRef.current = { x: x.get(), y: y.get() };
    dragTargetRef.current = dragOriginRef.current;
    ropeTargetRef.current = dragOriginRef.current;
  }

  function settleTimerPull(
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) {
    if (!timerDraggingRef.current) return;
    const rigHeight = rigRef.current?.clientHeight ?? window.innerHeight;
    const requested = dragTargetRef.current;
    const pullDistance = timerPullExtension(
      dragOriginRef.current,
      requested,
      rigHeight,
    );
    const inActivationSector = isDownwardActivationPull(info.offset);
    const shouldPause =
      phase === "running" &&
      inActivationSector &&
      pullDistance >= PAUSE_PULL_DISTANCE;
    const shouldResume =
      readElapsed() < timeLimitMs &&
      phase === "paused" &&
      inActivationSector &&
      pullDistance >= PAUSE_PULL_DISTANCE;
    const shouldStart =
      phase === "ready" &&
      inActivationSector &&
      pullDistance >= PAUSE_PULL_DISTANCE;
    const destinationMode: RopeMode =
      shouldResume || shouldStart
        ? "resumePullback"
        : shouldPause
          ? "paused"
          : ropeMode;
    if (shouldPause) pause();
    if (shouldResume && resume()) {
      resumePendingRef.current = true;
      setRopeMode("resumePullback");
    }
    if (shouldStart) {
      const startedAt = Date.now();
      startedAtRef.current = startedAt;
      startPendingRef.current = true;
      setRopeMode("resumePullback");
    }

    timerDraggingRef.current = false;
    beginPhysicalReturn(destinationMode, info.velocity);
    setTimerDragging(false);
  }

  function pointerInRig(event: ReactPointerEvent<HTMLDivElement>): Point {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function startCut(event: ReactPointerEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (
      exitStartedRef.current ||
      target.closest("button") ||
      target.closest("[data-cut-ignore]") ||
      target.closest("[data-timer-drag]")
    )
      return;
    if (trailClearTimeoutRef.current !== null) {
      window.clearTimeout(trailClearTimeoutRef.current);
      trailClearTimeoutRef.current = null;
    }
    cutGestureRef.current = true;
    const point = pointerInRig(event);
    cutGestureStartRef.current = point;
    lastCutPointRef.current = point;
    setCutTrail([point]);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveCut(event: ReactPointerEvent<HTMLDivElement>) {
    if (!cutGestureRef.current || !lastCutPointRef.current) return;
    const point = pointerInRig(event);
    const previous = lastCutPointRef.current;
    lastCutPointRef.current = point;
    setCutTrail((trail) => appendTrailPoint(trail ?? [previous], point));
    const ropeCut = exitStartedRef.current
      ? null
      : segmentCutsRope(previous, point, ropePointsRef.current);
    if (ropeCut) {
      beginExit("cutting", ropeCut);
    }
  }

  function endCut(event: ReactPointerEvent<HTMLDivElement>) {
    const start = cutGestureStartRef.current;
    const end = pointerInRig(event);
    const cardRect = cardProjectionRef.current?.getBoundingClientRect();
    const tappedPausedCard =
      event.type === "pointerup" &&
      cutGestureRef.current &&
      start !== null &&
      phase === "paused" &&
      isMobileViewport &&
      cardRect !== undefined &&
      Math.hypot(end.x - start.x, end.y - start.y) < 8 &&
      event.clientX >= cardRect.left &&
      event.clientX <= cardRect.right &&
      event.clientY >= cardRect.top &&
      event.clientY <= cardRect.bottom;

    cutGestureRef.current = false;
    cutGestureStartRef.current = null;
    lastCutPointRef.current = null;
    clearCutTrailAfter(CUT_TRAIL_CLEAR_DELAY_MS);
    if (tappedPausedCard) cardFocus.open();
  }

  function clearCutTrailAfter(delay: number) {
    if (trailClearTimeoutRef.current !== null) {
      window.clearTimeout(trailClearTimeoutRef.current);
    }
    trailClearTimeoutRef.current = window.setTimeout(() => {
      setCutTrail(null);
      trailClearTimeoutRef.current = null;
    }, delay);
  }

  const syncTimerToPhysics = useCallback(
    (pose: TimerPose) => {
      timerRotationTarget.set(reduceMotion ? 0 : pose.rotation);
      x.set(pose.x);
      y.set(pose.y);

      if (timerEntranceSettling && pose.mode === "ready") {
        const now = performance.now();
        if (timerEntranceStartedAtRef.current === 0) {
          timerEntranceStartedAtRef.current = now;
        }
        const elapsed = now - timerEntranceStartedAtRef.current;
        const rigHeight = rigRef.current?.clientHeight ?? window.innerHeight;
        const readyTopRatio = isMobileViewport
          ? MOBILE_READY_TIMER_TOP_RATIO
          : READY_TIMER_TOP_RATIO;
        const restingY = -rigHeight * (RUNNING_TIMER_TOP_RATIO - readyTopRatio);
        const distanceFromRest = Math.hypot(pose.x, pose.y - restingY);
        const speed = Math.hypot(pose.velocity.x, pose.velocity.y);
        const settled = elapsed > 480 && distanceFromRest < 22 && speed < 130;
        const timedOut = elapsed > 2_400;

        if (settled || timedOut) {
          readyEntranceDropRef.current = false;
          setTimerEntranceSettling(false);
          setTimerSettling(false);
        }
      }

      if (
        timerReturningRef.current &&
        pose.mode === timerReturnModeRef.current
      ) {
        const elapsed = performance.now() - timerReturnStartedAtRef.current;
        const activating = resumePendingRef.current || startPendingRef.current;
        const rigHeight = rigRef.current?.clientHeight ?? window.innerHeight;
        const pullbackY =
          -rigHeight *
          (RUNNING_TIMER_TOP_RATIO - RESUME_PULLBACK_TIMER_TOP_RATIO);
        const reachedActivationApex =
          activating &&
          elapsed > 120 &&
          pose.y <= pullbackY + Math.max(14, rigHeight * 0.02);
        const readyToAdvance =
          reachedActivationApex || (pose.settled && elapsed > 180);
        const timedOut = elapsed > (activating ? 700 : 2_400);
        if (readyToAdvance || timedOut) {
          if (resumePendingRef.current || startPendingRef.current) {
            finishPullback(pose);
          } else {
            timerReturningRef.current = false;
            timerDraggingRef.current = false;
            setTimerSettling(false);
          }
        }
        return;
      }
    },
    [
      isMobileViewport,
      reduceMotion,
      timerEntranceSettling,
      timerRotationTarget,
      x,
      y,
    ],
  );

  const exiting = !isPresent || phase === "cutting" || phase === "completed";
  const completed = phase === "completed";
  const countdownExpired = countdown && elapsedMs >= timeLimitMs;
  const canComplete = !countdownExpired;
  const cardFocusAvailable = isMobileViewport && revealFinished && !exiting;
  const cardFocus = useCardFocus(cardFocusAvailable);
  const canFavoriteCard = !exiting && (!isMobileViewport || cardFocus.focused);
  const cardDrag = useCardSpringDrag(reduceMotion, cardFocus.dismissFromDrag);
  const timerInteractionUiVisible =
    !exiting && !timerDragging && ropeMode !== "resumePullback";
  const readyUiVisible =
    phase === "ready" && revealFinished && timerInteractionUiVisible;
  return (
    <div
      className={styles.activeQuest}
      inert={!isPresent}
      style={getMoodAccentStyle(quest.mood.id)}
      data-card-focused={cardFocus.focused ? "true" : undefined}
      data-phase={phase}
      data-reveal-complete={revealFinished ? "true" : undefined}
      data-rope-mode={ropeMode}
    >
      {completed && (
        <motion.div
          className={styles.completionCelebration}
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            ease: [0.22, 0.72, 0.2, 1],
          }}
        />
      )}
      {completionCoin?.flight && completionCoin.flight !== "landed" && (
        <FlyingCoin
          {...completionCoin.flight}
          variant={completionCoin.variant}
          rarity={quest.rarity}
          isMobileViewport={isMobileViewport}
          onComplete={finishCelebration}
        />
      )}
      {cardFocus.focused && (
        <CardFocusBackdrop
          ref={cardFocus.backdropRef}
          label={t("ui.quest.closeFocusedCard")}
          onClose={cardFocus.close}
        />
      )}

      <div
        className={`${cardStyles.questCardFrame} ${styles.activeCardStage}`}
        style={getMoodAccentStyle(quest.mood.id)}
      >
        <VisuallyHidden id={objectiveDescriptionId}>{plainObjectiveText(quest.objective)}</VisuallyHidden>
        <motion.div
          ref={cardProjectionRef}
          className={styles.activeCardProjection}
          layoutId={questCardLayoutId(
            layoutSessionId,
            questOfferId(session.moodId, quest.id, session.game?.id ?? null),
          )}
          layoutCrossfade={false}
          onLayoutAnimationStart={() => {
            onLayoutHandoffStart();
            if (revealFinished) return;
            if (readyEntranceDropRef.current) {
              timerEntranceStartedAtRef.current = performance.now();
            }
            setRevealFinished(true);
          }}
          {...cardDrag}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  type: "spring",
                  stiffness: 220,
                  damping: 23,
                  mass: 0.96,
                  layout: CARD_LAYOUT_TRANSITION,
                  x: {
                    duration: 0.62,
                    ease: SELECTION_HANDOFF_EASE,
                  },
                  y: {
                    duration: 0.62,
                    ease: SELECTION_HANDOFF_EASE,
                  },
                }
          }
          initial={false}
          animate={{
            x: completed ? completionOffset.x : 0,
            y: completed ? completionOffset.y : 0,
          }}
        >
          <motion.div
            className={styles.activeCardDisplay}
            style={{ rotate: cardDisplayRotation }}
            initial={reduceMotion ? false : { rotate: entryRotation }}
            animate={{
              scale: completed ? 0.96 : 1,
              rotate:
                cardFocus.focused || completed || !revealFinished ? 0 : -3.5,
            }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    ...CARD_DISPLAY_TRANSITION,
                    scale: completed
                      ? {
                          duration: COMPLETION_FLIP_DURATION_MS / 1000,
                          ease: [0.42, 0, 0.18, 1],
                        }
                      : CARD_DISPLAY_TRANSITION.scale,
                  }
            }
          >
            <InteractiveQuestCard
              ref={cardInteractionRef}
              hitAreaRef={cardHitAreaRef}
              mainFocus={!exiting && revealFinished}
              describedBy={objectiveDescriptionId}
              flipOnClick="triple"
              onDoubleActivate={canFavoriteCard ? () => toggleFavorite(quest.id) : undefined}
              pressed={canFavoriteCard ? favorite : undefined}
              reduceMotion={reduceMotion}
              dragEnabled
              disabled={exiting || !revealFinished}
              hoverEnabled={cardHoverArmed}
              floating={revealFinished}
              floatPaused={cardFocus.focused || exiting}
              showBack={revealFinished}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setCardHoverArmed(true);
              }}
              label={t(canFavoriteCard ? "ui.quest.favoriteCardLabel" : "ui.quest.activeLabel", {
                mood: quest.mood.title,
                title: quest.name,
                game: quest.game?.name ?? "",
              })}
              overlay={showFinishedFace && (
                <motion.div
                  className={`${styles.completedCardResult} ${coinStyles.rewardPalette}`}
                  data-rarity={quest.rarity}
                  data-coin-variant={completionCoin?.variant}
                  role="status"
                  initial={false}
                  animate={{ opacity: finishedFaceVisible ? 1 : 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2 }}
                >
                  {finishedFaceVisible && (
                    <>
                      <span className={styles.completionOutline} aria-hidden="true" />
                      {completionCoin && !completionCoin.flight && (
                        <motion.span
                          ref={rewardCoinRef}
                          className={styles.completionCoin}
                          initial={reduceMotion ? false : { opacity: 0, scale: 0.16 }}
                          animate={{ opacity: 1, scale: reduceMotion ? 1 : [0.16, 1.14, 0.94, 1.025, 1, 1] }}
                          transition={reduceMotion ? { duration: 0 } : {
                            opacity: { duration: 0.16 },
                            scale: {
                              duration: COIN_REVEAL_DURATION,
                              times: [0, 0.27, 0.41, 0.54, 0.67, 1],
                              ease: ["easeOut", "easeInOut", "easeInOut", "easeInOut", "linear"],
                            },
                          }}
                          onAnimationComplete={() => launchRewardCoin(completionCoin.variant)}
                        >
                          <QuestCoin variant={completionCoin.variant} rarity={quest.rarity} />
                        </motion.span>
                      )}
                      {!completionCoin && (
                        <span className={styles.completionCoinHint}>
                          {t("ui.session.coinAlreadyCollected")}
                        </span>
                      )}
                      <span
                        className={styles.completionLabel}
                        data-coin-slot={completionCoin ? "reward" : "hint"}
                      >
                        {t("ui.session.completed")}
                      </span>
                    </>
                  )}
                </motion.div>
              )}
              controls={
                cardFocusAvailable &&
                !cardFocus.focused && (
                  <button
                    ref={cardFocus.triggerRef}
                    className={styles.cardFocusTrigger}
                    type="button"
                    aria-label={t("ui.quest.focusCard", {
                      title: quest.name,
                    })}
                    onClick={cardFocus.open}
                  />
                )
              }
            >
              <QuestCard
                preserveTextLayout
                rarity={quest.rarity}
                foilReveal={animateReveal && revealFinished && !completed}
                repeatability={quest.repeatability}
                bestTimeMs={personalBest}
                className={styles.activeQuestCard}
                completed={showFinishedFace}
                favorite={favorite}
                favoriteInteraction
                experience={quest.experience}
                type={quest.type}
                game={quest.game}
                minimumDurationMinutes={quest.minimumDurationMinutes}
                moodTitle={quest.mood.title}
                name={quest.name}
                objective={quest.objective}
                suggestedDurationMinutes={quest.suggestedDurationMinutes}
                  maximumDurationMinutes={quest.maximumDurationMinutes}
              />
            </InteractiveQuestCard>
          </motion.div>
        </motion.div>
        {!exiting && revealFinished && (!isMobileViewport || cardFocus.focused) && (
          <SolidButton
            className={styles.banControl}
            size="small"
            variant="soft"
            aria-label={t("ui.gallery.excludeQuest")}
            onClick={(event) => {
              if (phase === "running") pause();
              cardFocus.close();
              onRequestBan(event.currentTarget);
            }}
          >
            {t("ui.gallery.excludeQuest")}
          </SolidButton>
        )}
      </div>

      <motion.div
        className={styles.timerRig}
        ref={rigRef}
        animate={{
          opacity: completed || !revealFinished ? 0 : 1,
          y: "0%",
          scale: completed || !revealFinished ? 0.9 : 1,
        }}
        exit="exit"
        variants={{
          exit: (reason: string | undefined) =>
            reason === "return"
              ? {
                  // y: "-100%",
                  scale: 1,
                  y: ["40px", "-100%"],
                  opacity: 1,
                  transition: {
                    duration: reduceMotion
                      ? 0
                      : // : CARD_RETURN_TRANSITION.duration,
                        0.9,
                    // ease: [0.6, 0, 0.85, 0.4],
                    // type: "spring",
                    ease: "anticipate",
                  },
                }
              : {},
        }}
        transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
        onAnimationComplete={() => {
          if (completed) setCompletionRigHidden(true);
        }}
        style={{
          pointerEvents:
            exiting || !revealFinished || timerEntranceSettling
              ? "none"
              : "auto",
        }}
        onPointerDown={startCut}
        onPointerMove={moveCut}
        onPointerUp={endCut}
        onPointerCancel={endCut}
      >
        {revealFinished && !completionRigHidden && (
          <PhysicsRope
            cut={phase === "cutting" ? cut : null}
            draggingRef={timerDraggingRef}
            isMobileViewport={isMobileViewport}
            mode={ropeMode}
            onTimerMove={syncTimerToPhysics}
            reduceMotion={reduceMotion}
            releaseRef={ropeReleaseRef}
            screenPointsRef={ropePointsRef}
            targetRef={ropeTargetRef}
          />
        )}
        <svg className={styles.cutSvg} aria-hidden="true">
          <AnimatePresence>
            {cutTrail && cutTrail.length > 1 && (
              <motion.path
                className={styles.cutTrail}
                d={cutTrailShape(cutTrail)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduceMotion
                    ? 0
                    : CUT_TRAIL_FADE_DURATION_MS / 1000,
                }}
              />
            )}
          </AnimatePresence>
        </svg>

        <motion.div
          className={styles.timerPosition}
          data-timer-drag
          role="button"
          tabIndex={0}
          aria-disabled={
            timerSettling ||
            timerEntranceSettling ||
            exiting ||
            ropeMode === "resumePullback"
          }
          aria-label={
            phase === "ready"
              ? t("ui.timer.start")
              : phase === "paused"
                ? t("ui.timer.resume")
                : phase === "running"
                  ? t("ui.timer.pause")
                  : t("ui.timer.unavailable")
          }
          style={{ x, y }}
          onPanStart={startTimerDrag}
          onPan={onTimerDrag}
          onPanEnd={settleTimerPull}
          aria-keyshortcuts="Delete"
          onKeyDown={(event) => {
            if (event.key === "Delete") {
              event.preventDefault();
              const points = ropePointsRef.current;
              const middle = Math.floor(points.length / 2);
              if (middle > 0 && middle + 1 < points.length) {
                const { x, y } = points[middle];
                const before = points[middle - 1];
                const after = points[middle + 1];
                const dx = after.x - before.x;
                const dy = after.y - before.y;
                const length = Math.hypot(dx, dy) || 1;
                const normal = { x: -dy * 16 / length, y: dx * 16 / length };
                const cut = segmentCutsRope(
                  { x: x - normal.x, y: y - normal.y },
                  { x: x + normal.x, y: y + normal.y },
                  points,
                );
                if (cut) beginExit("cutting", cut);
              }
              return;
            }
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            toggleTimerFromKeyboard();
          }}
          whileTap={{ scale: 1.025, cursor: "grabbing" }}
        >
          <motion.div
            className={styles.timerCapsule}
            animate={{ opacity: phase === "cutting" && reduceMotion ? 0 : 1 }}
            style={{ rotate: timerRotation }}
            transition={{ duration: reduceMotion ? 0.08 : 0.16 }}
          >
            <span className={styles.grabDots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <AnimatedElapsedTime
              elapsedMs={
                countdown
                  ? Math.ceil(Math.max(0, timeLimitMs - elapsedMs) / 1000) *
                    1000
                  : elapsedMs
              }
              reduceMotion={reduceMotion}
            />
          </motion.div>
          <AnimatePresence>
            {(readyUiVisible ||
              (phase === "paused" && timerInteractionUiVisible)) && (
                <motion.span
                  className={styles.timerStatus}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.12 }}
                >
                  {phase === "ready"
                    ? t("ui.timer.ready")
                    : t("ui.timer.paused")}
                </motion.span>
              )}
          </AnimatePresence>
        </motion.div>

        <div className={styles.timerActionArea}>
          <AnimatePresence>
            {phase === "paused" && timerInteractionUiVisible && (
              <motion.form
                className={styles.pausePanel}
                data-cut-ignore
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!canComplete) return;
                  completeQuest();
                }}
                initial={reduceMotion ? false : "hidden"}
                animate="visible"
                exit={reduceMotion ? { opacity: 0 } : "exit"}
                variants={pausePanelVariants}
              >
                {canComplete ? (
                  <>
                    <motion.div
                      className={styles.saveAction}
                      variants={pausePanelItemVariants}
                    >
                      <SolidButton size="large" type="submit" variant="shimmer">
                        {t("ui.timer.completeQuest")}
                      </SolidButton>
                    </motion.div>
                  </>
                ) : (
                  <InfoText>{t("ui.timer.countdownExpired")}</InfoText>
                )}
                {countdown && (
                  <motion.div
                    className={styles.countdownActions}
                    variants={pausePanelItemVariants}
                  >
                    <SolidButton
                      size="medium"
                      variant="secondary"
                      onClick={() => restartCurrentQuest()}
                    >
                      {t("ui.timer.repeatCountdown")}
                    </SolidButton>
                  </motion.div>
                )}
              </motion.form>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {readyUiVisible && !exiting && (
              <motion.span
                className={styles.timerReturnControl}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -3 }}
                transition={{ duration: reduceMotion ? 0 : 0.16 }}
              >
                <SolidButton
                  size="small"
                  type="button"
                  variant="secondary"
                  onClick={() => returnToSelection()}
                >
                  <span>{returnLabel}</span>
                </SolidButton>
              </motion.span>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {!exiting &&
              timerInteractionUiVisible &&
              (phase !== "ready" || readyUiVisible) && (
                <motion.div
                  className={styles.timerHint}
                  data-cut-ignore
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -3 }}
                  transition={{
                    duration: reduceMotion ? 0 : QUICK_FADE_DURATION,
                    ease: "easeOut",
                  }}
                >
                  {(quest.hint || quest.hints?.length || quest.sourceUrl) ? (
                    <QuestHint
                      key={layoutSessionId}
                      compact={isMobileViewport}
                      reduceMotion={reduceMotion}
                      hint={quest.hint}
                      hints={quest.hints}
                      sourceUrl={quest.sourceUrl}
                      revealed={revealedHints}
                      onReveal={setRevealedHints}
                    />
                  ) : null}
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.div
                      className={styles.timerInstructions}
                      key={phase}
                      initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: reduceMotion ? 0 : -3 }}
                      transition={{ duration: reduceMotion ? 0 : QUICK_FADE_DURATION, ease: "easeOut" }}
                    >
                      {!countdownExpired && (
                        <span>
                          {t(
                            phase === "ready"
                              ? "ui.timer.pullStart"
                              : phase === "paused"
                                ? "ui.timer.pullResume"
                                : "ui.timer.pullPause",
                          )}
                        </span>
                      )}
                      <span>{t("ui.timer.cutToCancel")}</span>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
