import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
} from "motion/react";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { useTranslation } from "react-i18next";
import { gamesMatchingSessionFilter, isSurpriseHand } from "../../../../domain/quest/playSession";
import {
  MOODS,
  type MoodDefinition,
  type MoodId,
} from "../../../../data/moods";
import { localizeMood } from "../../../../localization/catalog";
import { normalizeLanguage } from "../../../../localization/i18n";
import type { CompletedSession, GameSelection, PlaySession, Quest, QuestSession, QuestSkipPreference } from "../../../../domain/quest/model";
import { QUEST_OFFER_COUNT } from "../../../../domain/quest/model";
import type { LibraryGame } from "../../../../domain/library/model";
import { ActiveQuestCard } from "../../../active-quest/components/ActiveQuestCard/ActiveQuestCard";
import type { CoinReward } from "../../../active-quest/components/FlyingCoin/FlyingCoin";
import { ArcDeck, type ArcDeckItem } from "../ArcDeck/ArcDeck";
import { SegmentedControl } from "../../../../shared/ui/SegmentedControl/SegmentedControl";
import { SolidButton } from "../../../../shared/ui/SolidButton/SolidButton";
import { FullscreenDialogSurface } from "../../../../shared/ui/FullscreenDialog/FullscreenDialog";
import { ResponsiveDrawer } from "../../../../shared/ui/ResponsiveDrawer/ResponsiveDrawer";
import {
  QuestOfferDeck,
  questHandLayoutSessionId,
  QUEST_CARD_PRESENCE_DURATION,
  QUEST_SHUFFLE_DURATION_MS,
  type QuestOfferItem,
} from "../QuestOfferDeck/QuestOfferDeck";
import { VisuallyHidden } from "../../../../shared/ui/VisuallyHidden/VisuallyHidden";
import { PlayLayout } from "../../PlayLayout";
import styles from "../../QuestFlowLayout.module.css";
import { SELECTION_HANDOFF_EASE } from "../../../../shared/motion/transitions";
import { questOfferId, questGamesForSelection } from "../../../../domain/quest/rules";
import { playSound } from "../../../../lib/sound";
import type { CardReturnPose } from "../../../../lib/cardMotion";
import {
  QuestGallery,
  type QuestGalleryView,
} from "../../../quest-gallery/QuestGallery";
import {
  SelectionLayer,
  SELECTION_LAYER_EXIT_DURATION,
} from "../SelectionLayer/SelectionLayer";
import { GameSelectionStep, gamePickerItemId } from "../GameSelectionStep/GameSelectionStep";
import unknownIllustration from "../../../quest-gallery/assets/unknown-quest.svg";
import { InfoIcon, ShuffleIcon, SlidersHorizontalIcon } from "@phosphor-icons/react";
import { QuestPoolSettings } from "../../../profile/components/QuestPoolSettings/QuestPoolSettings";

const MOOD_QUEST_HANDOFF_DURATION = 0.56;
const SELECTION_RESET_FADE_OUT_DURATION = MOOD_QUEST_HANDOFF_DURATION;
const SELECTION_RESET_FADE_IN_DURATION = MOOD_QUEST_HANDOFF_DURATION;

type ReturnTransition = {
  action: "back" | "cancel";
  destination: "selection" | "gallery";
  sessionId: string;
  offerId: string;
  pose: CardReturnPose;
  finished: boolean;
};

type Props = {
  galleryOpen: boolean;
  galleryTriggerRef: RefObject<HTMLButtonElement | null>;
  onGalleryOpenChange: (open: boolean) => void;
  onOpenLibrary: () => void;
  optionsDrawerContainer: HTMLDivElement | null;
  libraryGames: readonly LibraryGame[];
  gameSelection: GameSelection | null;
  currentQuest: Quest | null;
  currentSession: QuestSession | null;
  selectedMood: MoodDefinition | null;
  offeredQuests: readonly QuestOfferItem[];
  activeFilterCount: number;
  playSession: PlaySession | null;
  onRandom: () => boolean;
  onEndSession: () => boolean;
  animateEntrance: boolean;
  reduceMotion: boolean;
  onSelectMood: (moodId: MoodId) => boolean;
  onChooseGame: (gameId: string, installmentId?: string) => boolean;
  onEditGame: () => boolean;
  onEditMood: () => void;
  onRevealQuest: (offerId: string) => boolean;
  onRepeatQuest: (questId: string) => boolean;
  onReturnToSelection: () => boolean;
  onShuffle: () => boolean;
  onNewCards: (offerId?: string, preference?: QuestSkipPreference) => boolean;
  onDiscard: () => boolean;
  onCancelViaRope: () => boolean;
  onRequestBan: (trigger: HTMLButtonElement) => void;
  onStart: (startedAt: number) => void;
  onPause: (pausedAt: number) => void;
  onResume: (resumedAt: number) => void;
  onComplete: () => CompletedSession | null;
  onCoinCelebrationStart: () => void;
  onCoinCelebrationSettle: (reward: CoinReward) => void;
};

export function QuestScreenContent({
  galleryOpen,
  galleryTriggerRef,
  onGalleryOpenChange,
  onOpenLibrary,
  optionsDrawerContainer,
  libraryGames,
  gameSelection,
  currentQuest: liveQuest,
  currentSession: liveSession,
  selectedMood,
  offeredQuests,
  activeFilterCount,
  playSession,
  onRandom,
  onEndSession,
  animateEntrance,
  reduceMotion,
  onSelectMood,
  onChooseGame,
  onEditGame,
  onEditMood,
  onRevealQuest,
  onRepeatQuest,
  onReturnToSelection,
  onNewCards,
  onShuffle,
  onDiscard,
  onCancelViaRope,
  onRequestBan,
  onStart,
  onPause,
  onResume,
  onComplete,
  onCoinCelebrationStart,
  onCoinCelebrationSettle,
}: Props) {
  const { i18n, t } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const [galleryView, setGalleryView] = useState<QuestGalleryView>({
    filter: "all",
    questSource: "all",
    rarity: "all",
    query: "",
    focusedId: null,
    moodIds: [],
    genreIds: [],
    playStyleIds: [],
    connectionModeIds: [],
    typeIds: [],
    gameId: null,
    tagIds: [],
  });
  const galleryPosition = useMotionValue(0);
  const [activeSource, setActiveSource] = useState<"selection" | "gallery">(
    "selection",
  );
  const [celebrating, setCelebrating] = useState<{ quest: Quest; session: QuestSession } | null>(null);
  const currentQuest = liveQuest ?? celebrating?.quest ?? null;
  const currentSession = liveSession ?? celebrating?.session ?? null;
  const [shuffle, setShuffle] = useState<{
    generation: number;
    outgoingOffers?: readonly QuestOfferItem[];
  }>({ generation: 0 });
  const shuffleTimer = useRef<number | null>(null);
  const dealing = shuffle.outgoingOffers !== undefined;
  const shortHand = offeredQuests.length > 0 && offeredQuests.length < QUEST_OFFER_COUNT;
  const [pointedOffer, setPointedOffer] = useState<string>();
  const gameFilter = playSession?.gameFilter;
  const selectedGame = gameFilter === undefined
    ? questGamesForSelection(playSession ? playSession.game : gameSelection, libraryGames)[0]
    : Array.isArray(gameFilter) && gameFilter.length === 1
      ? gamesMatchingSessionFilter(gameFilter, libraryGames)[0]
      : undefined;
  const optionsTriggerRef = useRef<HTMLButtonElement>(null);
  const isActive = Boolean(currentQuest && currentSession);
  const gameReady = Boolean(gameSelection);
  const surpriseHand = isSurpriseHand(playSession);
  const emptyQuestMessage = !activeFilterCount && playSession && !surpriseHand
    ? (selectedGame ? "ui.session.freePlay" : "ui.session.pickPlayedGame")
    : "ui.task.noMatchingQuestsBody";
  const questReady = Boolean(selectedMood || gameReady || playSession);
  const [pickerMode, setPickerMode] = useState<"mood" | "game">(
    gameSelection ? "game" : "mood",
  );
  const [returnTransition, setReturnTransition] =
    useState<ReturnTransition | null>(null);
  const isReturning =
    returnTransition !== null &&
    returnTransition.sessionId === currentSession?.sessionId &&
    !returnTransition.finished;
  const selectionReturn =
    returnTransition?.destination === "selection" ? returnTransition : null;
  const galleryReturn =
    returnTransition?.destination === "gallery" ? returnTransition : null;
  const showActive = isActive && !isReturning;
  const wasActiveRef = useRef(isActive);
  const returnedFromActive = wasActiveRef.current && !isActive;
  const lastActiveSessionIdRef = useRef(currentSession?.sessionId ?? "initial");
  const currentOfferId =
    currentQuest && currentSession
      ? questOfferId(
          currentSession.moodId,
          currentSession.questId,
          currentSession.game?.id ?? null,
        )
      : undefined;
  const lastActiveQuestIdRef = useRef(currentOfferId);
  const layoutSessionIdRef = useRef(
    currentSession ? `active-${currentSession.sessionId}` : "initial",
  );
  if (currentSession?.sessionId) {
    lastActiveSessionIdRef.current = currentSession.sessionId;
  }
  if (currentOfferId) {
    lastActiveQuestIdRef.current = currentOfferId;
  }
  if (returnedFromActive && !returnTransition) {
    layoutSessionIdRef.current = `deck-after-${lastActiveSessionIdRef.current}`;
  }
  const lastSelectedMoodIdRef = useRef<MoodId | undefined>(selectedMood?.id);
  if (selectedMood) {
    lastSelectedMoodIdRef.current = selectedMood.id;
  }
  const lastSelectedGameIdRef = useRef<string | undefined>(undefined);
  if (gameSelection) {
    lastSelectedGameIdRef.current = gamePickerItemId(gameSelection.gameId, gameSelection.installmentId);
  }
  const previousSelectionModeRef = useRef<"moods" | "quests">(
    questReady ? "quests" : "moods",
  );
  const questEntryMotion = selectionReturn
    ? "return"
    : returnedFromActive || gameReady || (surpriseHand && pickerMode === "game") || previousSelectionModeRef.current === "quests"
      ? "bottom"
      : "shared";
  const [editingSelection, setEditingSelection] = useState(false);
  // Give each picker visit its own identity without dropping the outgoing layer.
  const [pickerVisit, setPickerVisit] = useState(0);
  const [questDeckGeneration, setQuestDeckGeneration] = useState(0);
  const [questSelectionClosing, setQuestSelectionClosing] = useState(false);
  const [activeHandoffStarted, setActiveHandoffStarted] = useState(isActive);
  const [activeEntryRotation, setActiveEntryRotation] = useState(0);
  const selectionLayoutSessionId = `${layoutSessionIdRef.current}-selection-${pickerVisit}`;
  const questLayoutSessionId = `${layoutSessionIdRef.current}-quests-${questDeckGeneration}`;
  const galleryLayoutSessionId = `${questLayoutSessionId}-gallery`;
  const editSelectionFrameRef = useRef<number | null>(null);
  const handoffFrameRef = useRef<number | null>(null);
  const moodItems = useMemo<ArcDeckItem[]>(
    () =>
      MOODS.flatMap((mood) => {
        const localizedMood = localizeMood(mood.id, language);
        return localizedMood
          ? [
              {
                id: localizedMood.id,
                title: localizedMood.title,
                subtitle: localizedMood.subtitle,
              },
            ]
          : [];
      }),
    [language],
  );
  useEffect(() => {
    wasActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    if (isActive) return;
    previousSelectionModeRef.current = questReady ? "quests" : "moods";
  }, [isActive, questReady]);

  useEffect(() => {
    if (questReady) setEditingSelection(false);
  }, [questReady]);

  useEffect(() => {
    if (questReady || !editingSelection) return;
    setQuestDeckGeneration((generation) => generation + 1);
  }, [editingSelection, questReady]);

  useEffect(() => {
    if (!isActive && questReady) setQuestSelectionClosing(false);
  }, [isActive, questReady]);

  useEffect(
    () => () => {
      if (editSelectionFrameRef.current !== null) {
        window.cancelAnimationFrame(editSelectionFrameRef.current);
      }
      if (handoffFrameRef.current !== null) {
        window.cancelAnimationFrame(handoffFrameRef.current);
      }
      if (shuffleTimer.current !== null) window.clearTimeout(shuffleTimer.current);
    },
    [],
  );

  function shuffleQuests() {
    if (dealing || isReturning || !onShuffle()) return;
    setReturnTransition(null);
    playSound("newCards");
    if (reduceMotion) return;

    setShuffle(({ generation }) => ({
      generation: generation + 1,
      outgoingOffers: offeredQuests,
    }));
    // The last reel normally finishes the shuffle. A timeout also covers an interrupted deck.
    shuffleTimer.current = window.setTimeout(finishShuffle, QUEST_SHUFFLE_DURATION_MS + 150);
  }

  function finishShuffle() {
    if (shuffleTimer.current === null) return;
    window.clearTimeout(shuffleTimer.current);
    shuffleTimer.current = null;
    setShuffle(({ generation }) => ({ generation }));
  }

  function skipQuest(preference?: QuestSkipPreference) {
    if (isReturning || dealing) return;
    if (onNewCards(pointedOffer, preference)) {
      setReturnTransition(null);
      playSound("newCards");
    }
  }

  function completeActiveQuest() {
    if (!liveQuest || !liveSession) return null;
    const completion = onComplete();
    if (completion) setCelebrating({ quest: liveQuest, session: liveSession });
    return completion;
  }

  function resetSelectionTransition() {
    setReturnTransition(null);
    setEditingSelection(false);
    setQuestSelectionClosing(false);
  }

  function selectMood(moodId: MoodId) {
    const selected = onSelectMood(moodId);
    if (selected) resetSelectionTransition();
    return selected;
  }

  function chooseGame(gameId: string, installmentId?: string) {
    const selected = onChooseGame(gameId, installmentId);
    if (selected) resetSelectionTransition();
    return selected;
  }

  function changePickerMode(mode: "mood" | "game") {
    if (isReturning || pickerMode === mode) return;
    setPickerVisit((visit) => visit + 1);
    setPickerMode(mode);
  }

  function editSelection() {
    if (
      editingSelection ||
      dealing ||
      isReturning ||
      editSelectionFrameRef.current !== null
    ) return;
    const edit = playSession ? onEndSession : gameReady ? onEditGame : onEditMood;
    setEditingSelection(true);
    setReturnTransition(null);
    setPickerVisit((visit) => visit + 1);
    if (reduceMotion) {
      edit();
      return;
    }
    editSelectionFrameRef.current = window.requestAnimationFrame(() => {
      editSelectionFrameRef.current = null;
      edit();
    });
  }

  function performReturn(action: ReturnTransition["action"]) {
    return action === "back" ? onReturnToSelection() : onDiscard();
  }

  function beginReturn(pose: CardReturnPose, action: ReturnTransition["action"]) {
    if (isReturning || !currentSession || !currentOfferId) return false;
    if (
      activeSource !== "gallery" &&
      (!questReady ||
        !offeredQuests.some((item) => item.offerId === currentOfferId))
    ) {
      return performReturn(action);
    }
    if (
      reduceMotion &&
      !performReturn(action)
    ) {
      return false;
    }

    setQuestSelectionClosing(false);
    setReturnTransition({
      action,
      destination: activeSource,
      sessionId: currentSession.sessionId,
      offerId: currentOfferId,
      pose,
      finished: reduceMotion,
    });
    if (activeSource === "gallery") onGalleryOpenChange(true);
    return true;
  }

  function prepareSelection(
    previewRotation: number,
    source: "selection" | "gallery",
  ) {
    if (editSelectionFrameRef.current !== null) {
      window.cancelAnimationFrame(editSelectionFrameRef.current);
      editSelectionFrameRef.current = null;
    }
    if (handoffFrameRef.current !== null) {
      window.cancelAnimationFrame(handoffFrameRef.current);
      handoffFrameRef.current = null;
    }
    setReturnTransition(null);
    setEditingSelection(false);
    setQuestSelectionClosing(true);
    setActiveHandoffStarted(false);
    setActiveEntryRotation(previewRotation);
    setActiveSource(source);
  }

  function revealSelection(id: string, source: "selection" | "gallery") {
    const revealed =
      source === "gallery" ? onRepeatQuest(id) : onRevealQuest(id);
    if (!revealed) {
      setQuestSelectionClosing(false);
      setActiveHandoffStarted(true);
      return false;
    }
    if (source === "gallery") onGalleryOpenChange(false);
    handoffFrameRef.current = window.requestAnimationFrame(() => {
      handoffFrameRef.current = null;
      setActiveHandoffStarted(true);
    });
    return true;
  }

  function finishReturn() {
    if (!returnTransition || returnTransition.finished) return;
    if (currentSession?.sessionId !== returnTransition.sessionId) return;

    // Keep the original offer in its slot until the shared card and timer exit finish.
    const returned =
      performReturn(returnTransition.action);
    setReturnTransition(
      returned ? { ...returnTransition, finished: true } : null,
    );
  }

  const selectionControlsExiting = editingSelection || questSelectionClosing;
  const showSkipSuggestions = offeredQuests.length > 0 && (playSession?.consecutiveSkips ?? 0) >= 2;

  function closeGallery() {
    if (isReturning) return;
    setGalleryView((view) => ({ ...view, focusedId: null }));
    setReturnTransition(null);
    onGalleryOpenChange(false);
  }

  return (
    <PlayLayout
      className={styles.screen}
      data-skip-suggestions={showSkipSuggestions || undefined}
      data-active-handoff={
        showActive && !reduceMotion
          ? activeHandoffStarted
            ? "started"
            : "pending"
          : undefined
      }
      aria-labelledby="task-screen-title"
    >
      <VisuallyHidden as="h1" id="task-screen-title">
        {galleryOpen
          ? t("ui.gallery.title")
          : showActive
            ? t("ui.task.currentQuest")
            : playSession
              ? (selectedGame ? t("ui.task.chooseGameQuest", { game: selectedGame.name }) : surpriseHand ? t("ui.session.surpriseHand") : t("ui.session.options"))
              : selectedMood
                ? t("ui.task.chooseMoodQuest", { mood: selectedMood.title })
                : gameReady
                  ? t("ui.task.chooseGameQuest", { game: selectedGame?.name ?? "" })
                  : pickerMode === "mood" ? t("ui.task.selectMood") : t("ui.task.selectGame")}
      </VisuallyHidden>

      <LayoutGroup id="quest-flow">
        <AnimatePresence
          initial={animateEntrance}
          custom={
            isReturning
              ? "return"
              : showActive && activeSource === "gallery"
                ? "gallery-selection"
                : undefined
          }
          mode="popLayout"
          onExitComplete={finishReturn}
        >
          {currentQuest && currentSession && showActive && (
            <motion.div
              className={styles.activeWrap}
              key={`active-${currentSession.sessionId}`}
              inert={galleryOpen}
              style={{ visibility: galleryOpen ? "hidden" : undefined }}
              initial={reduceMotion ? false : { opacity: 1 }}
              animate={{ opacity: 1 }}
              exit="exit"
              variants={{
                exit: (reason: string | undefined) => ({
                  opacity: reason === "return" ? 1 : reduceMotion ? 0.999 : 0,
                  pointerEvents: "none",
                }),
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.26,
                ease: [0.42, 0, 1, 1],
              }}
            >
              <ActiveQuestCard
                quest={currentQuest}
                session={currentSession}
                layoutSessionId={
                  activeSource === "gallery"
                    ? galleryLayoutSessionId
                    : questHandLayoutSessionId(questLayoutSessionId, shuffle.generation)
                }
                entryRotation={activeEntryRotation}
                returnLabel={t(
                  activeSource === "gallery"
                    ? "ui.gallery.overview"
                    : "ui.timer.backToSelection",
                )}
                reduceMotion={reduceMotion}
                onDiscard={onCancelViaRope}
                onRequestBan={onRequestBan}
                onReturnToSelection={beginReturn}
                onStart={onStart}
                onPause={onPause}
                onResume={onResume}
                onComplete={completeActiveQuest}
                onCelebrated={() => setCelebrating(null)}
                onCoinCelebrationStart={onCoinCelebrationStart}
                onCoinCelebrationSettle={onCoinCelebrationSettle}
                onLayoutHandoffStart={() => setActiveHandoffStarted(true)}
              />
            </motion.div>
          )}
          {galleryOpen ? (
            <FullscreenDialogSurface
              key={`gallery-${lastActiveSessionIdRef.current}`}
              label={t("ui.gallery.title")}
              closeLabel={t("ui.gallery.close")}
              contentLayout="full"
              handoffOnSelection
              showCloseButton={false}
              triggerRef={galleryTriggerRef}
              inert={isReturning}
              reduceMotion={reduceMotion}
              onClose={closeGallery}
            >
              <QuestGallery
                view={galleryView}
                onViewChange={setGalleryView}
                libraryGames={libraryGames}
                position={galleryPosition}
                layoutSessionId={
                  currentSession && !isReturning
                    ? `${galleryLayoutSessionId}-browse`
                    : galleryLayoutSessionId
                }
                returnPose={galleryReturn?.pose}
                returningQuestId={galleryReturn?.offerId}
                returning={isReturning}
                reduceMotion={reduceMotion}
                onClose={closeGallery}
                onSelectionStart={(rotation) =>
                  prepareSelection(rotation, "gallery")
                }
                onRepeat={(questId) => revealSelection(questId, "gallery")}
              />
            </FullscreenDialogSurface>
          ) : !showActive ? (
            <motion.div
              className={styles.deckWrap}
              key={`deck-session-${layoutSessionIdRef.current}-${lastActiveSessionIdRef.current}`}
              inert={isReturning}
              aria-busy={isReturning || undefined}
              initial={
                reduceMotion || selectionReturn
                  ? false
                  : { opacity: 0, scale: 0.985 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: reduceMotion
                  ? 1
                  : questSelectionClosing
                    ? 0.999
                    : 0,
                scale: 1,
                pointerEvents: "none",
                transition: {
                  duration: reduceMotion ? 0 : QUEST_CARD_PRESENCE_DURATION,
                  ease: [0.16, 1, 0.3, 1],
                },
              }}
            >
              {/* An empty title animation must not block the deck's exit. */}
              <AnimatePresence>
                {questReady && selectedGame && !selectionControlsExiting && (
                  <motion.p
                    className={styles.sessionGameName}
                    key={selectedGame.installmentId ?? selectedGame.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.24,
                      ease: SELECTION_HANDOFF_EASE,
                    }}
                  >
                    {selectedGame.name}
                  </motion.p>
                )}
              </AnimatePresence>
              <AnimatePresence
                initial={Boolean(selectionReturn)}
                mode={editingSelection ? "sync" : "popLayout"}
                presenceAffectsLayout={false}
              >
                {questReady ? (
                  <SelectionLayer
                    className={styles.questSelectionScreen}
                    exitDuration={
                      editingSelection
                        ? SELECTION_RESET_FADE_OUT_DURATION
                        : questSelectionClosing
                          ? QUEST_CARD_PRESENCE_DURATION
                          : SELECTION_LAYER_EXIT_DURATION
                    }
                    exitOpacity={questSelectionClosing ? 0.999 : 0}
                    key={`quests-${questDeckGeneration}`}
                    hidden={selectionControlsExiting}
                    reduceMotion={reduceMotion}
                    zIndex={1}
                  >
                    <div className={styles.questDeckGroup}>
                        {offeredQuests.length || dealing ? <QuestOfferDeck
                          items={offeredQuests}
                          quickScan={surpriseHand}
                          shuffleGeneration={shuffle.generation}
                          outgoingItems={shuffle.outgoingOffers}
                          entryMotion={questEntryMotion}
                          layoutSessionId={questLayoutSessionId}
                          reduceMotion={reduceMotion}
                          returningQuestId={
                            selectionReturn?.offerId ??
                            (returnedFromActive
                              ? lastActiveQuestIdRef.current
                              : undefined)
                          }
                          returnPose={selectionReturn?.pose}
                          returning={isReturning}
                          returningToMoods={editingSelection}
                          onPointedOffer={setPointedOffer}
                          onSelectionStart={(rotation) =>
                            prepareSelection(rotation, "selection")
                          }
                          onSelect={(questId) =>
                            revealSelection(questId, "selection")
                          }
                          onShuffleComplete={finishShuffle}
                        /> : (
                          <div className={styles.emptyQuestDeck}>
                            <img
                              className={styles.emptyQuestIllustration}
                              src={unknownIllustration}
                              alt=""
                            />
                            <p data-main-focus tabIndex={-1} className={emptyQuestMessage === "ui.task.noMatchingQuestsBody" ? styles.emptyQuestFilterMessage : undefined}>
                              {t(emptyQuestMessage)}
                            </p>
                          </div>
                        )}

                        <motion.div
                          className={styles.questControls}
                          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                          animate={{
                            opacity: selectionControlsExiting ? 0 : 1,
                            y: selectionControlsExiting ? 8 : 0,
                          }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.18,
                          }}
                        >
                          {shortHand && (
                            <p className={styles.questPoolNotice} role="status">
                              <InfoIcon aria-hidden="true" />
                              {t("ui.session.fewMatches", { count: offeredQuests.length })}
                            </p>
                          )}
                          {showSkipSuggestions && (
                            <div className={styles.questControlRow}>
                              <SolidButton size="small" variant="soft" disabled={dealing} onClick={() => skipQuest("easier")}>
                                {t("ui.session.easier")}
                              </SolidButton>
                              <SolidButton size="small" variant="soft" disabled={dealing} onClick={() => skipQuest("different")}>
                                {t("ui.session.different")}
                              </SolidButton>
                            </div>
                          )}
                          <div className={styles.questControlRow}>
                            <SolidButton
                              size="medium"
                              variant="primary"
                              iconLeft={<ShuffleIcon aria-hidden="true" weight="bold" />}
                              onClick={shuffleQuests}
                              disabled={!offeredQuests.length || isReturning || dealing}
                            >
                              {t("ui.session.shuffle")}
                            </SolidButton>
                            <ResponsiveDrawer
                              desktopDirection="right"
                              mobileContainer={optionsDrawerContainer}
                              mobileSnapPoints={null}
                              triggerRef={optionsTriggerRef}
                              variant="profile"
                              trigger={
                                <SolidButton
                                  ref={optionsTriggerRef}
                                  className={styles.questFiltersButton}
                                  size="medium"
                                  variant="raised"
                                  aria-label={activeFilterCount ? t("ui.pool.activeFilters", { count: activeFilterCount }) : undefined}
                                  iconLeft={<SlidersHorizontalIcon aria-hidden="true" weight="fill" />}
                                  data-sound-click-skip
                                  disabled={dealing}
                                >
                                  {t("ui.gallery.filters")}
                                  {activeFilterCount > 0 && (
                                    <span className={styles.questFilterCount} aria-hidden="true">{activeFilterCount}</span>
                                  )}
                                </SolidButton>
                              }
                            >
                              <QuestPoolSettings />
                            </ResponsiveDrawer>
                          </div>
                          <SolidButton size="medium" variant="soft" onClick={editSelection} disabled={dealing}>
                            {t(surpriseHand ? "ui.session.backToPicker" : playSession ? "ui.session.end" : gameReady ? "ui.task.changeGame" : "ui.task.changeMood")}
                          </SolidButton>
                        </motion.div>
                      </div>
                  </SelectionLayer>
                ) : pickerMode === "mood" ? (
                  <SelectionLayer
                    className={styles.selectionScreen}
                    enterDuration={SELECTION_RESET_FADE_IN_DURATION}
                    enterFromOpacity={0}
                    exitDuration={MOOD_QUEST_HANDOFF_DURATION}
                    key={`moods-${pickerVisit}`}
                    reduceMotion={reduceMotion}
                    zIndex={2}
                  >
                    {(present) => (
                      <>
                        <motion.header
                          className={styles.selectionHeader}
                          initial={reduceMotion ? false : { opacity: 0 }}
                          animate={{ opacity: present ? 1 : 0 }}
                          transition={{ duration: reduceMotion ? 0 : 0.2 }}
                        >
                          <p>{t("ui.task.pickerIntro")}</p>
                        </motion.header>

                        <ArcDeck
                          items={moodItems}
                          initialItemId={lastSelectedMoodIdRef.current}
                          label={t("ui.task.moodCards")}
                          layerPresent={present}
                          layoutSessionId={selectionLayoutSessionId}
                          reduceMotion={reduceMotion}
                          returningFromQuests={editingSelection}
                          onSelect={selectMood}
                        />
                      </>
                    )}
                  </SelectionLayer>
                ) : (
                  <SelectionLayer
                    className={styles.selectionScreen}
                    key={`games-${pickerVisit}`}
                    enterFromOpacity={0}
                    enterDuration={SELECTION_RESET_FADE_IN_DURATION}
                    exitDuration={MOOD_QUEST_HANDOFF_DURATION}
                    reduceMotion={reduceMotion}
                    zIndex={2}
                  >
                    {(present) => (
                      <>
                        <motion.header className={styles.selectionHeader}
                          initial={reduceMotion ? false : { opacity: 0 }}
                          animate={{ opacity: present ? 1 : 0 }}
                          transition={{ duration: reduceMotion ? 0 : 0.2 }}>
                          <p>{t("ui.task.pickerIntro")}</p>
                        </motion.header>
                        <GameSelectionStep games={libraryGames} onSelect={chooseGame}
                          onOpenLibrary={onOpenLibrary} layerPresent={present}
                          layoutSessionId={selectionLayoutSessionId} reduceMotion={reduceMotion}
                          returningFromQuests={editingSelection}
                          initialItemId={lastSelectedGameIdRef.current} />
                      </>
                    )}
                  </SelectionLayer>
                )}
              </AnimatePresence>
              <AnimatePresence initial={false}>
                {!questReady && (
                  <motion.div
                    className={styles.pickerToggle}
                    key="picker-toggle"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: reduceMotion ? 0 : 0.18 }}
                  >
                    <SolidButton
                      type="button"
                      size="medium"
                      variant="shimmerBlue"
                      onClick={() => {
                        if (onRandom()) resetSelectionTransition();
                      }}
                    >
                      {t("ui.session.random")}
                    </SolidButton>
                    <SegmentedControl
                      label={t("ui.task.pickerMode")}
                      value={pickerMode}
                      options={[
                        { value: "mood", label: t("ui.task.mood") },
                        { value: "game", label: t("ui.task.game") },
                      ]}
                      onChange={changePickerMode}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </LayoutGroup>
    </PlayLayout>
  );
}
