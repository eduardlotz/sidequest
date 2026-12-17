import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
} from "motion/react";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useTranslation } from "react-i18next";
import { gamesMatchingSessionFilter, isSurpriseHand } from "../../../../domain/quest/playSession";
import type { MoodDefinition } from "../../../../data/moods";
import type { Guide } from "../../../../domain/quest/guidance";
import { guideGames } from "../../../../domain/quest/guidance";
import { GuidedPicker } from "../GuidedPicker/GuidedPicker";
import type { CompletedSession, GameSelection, PlaySession, Quest, QuestSession } from "../../../../domain/quest/model";
import { QUEST_OFFER_COUNT } from "../../../../domain/quest/model";
import type { LibraryGame } from "../../../../domain/library/model";
import { ActiveQuestCard } from "../../../active-quest/components/ActiveQuestCard/ActiveQuestCard";
import type { CoinReward } from "../../../active-quest/components/FlyingCoin/FlyingCoin";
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
import { questOfferId, questGamesForSelection } from "../../../../domain/quest/rules";
import { playSound } from "../../../../lib/sound";
import type { CardReturnPose } from "../../../../lib/cardMotion";
import {
  QuestGallery,
  type QuestGalleryView,
} from "../../../quest-gallery/QuestGallery";
import { controlFade } from "../SelectionLayer/selectionMotion";
import { SelectionLayer } from "../SelectionLayer/SelectionLayer";
import unknownIllustration from "../../../quest-gallery/assets/unknown-quest.svg";
import { InfoIcon, ShuffleIcon, SlidersHorizontalIcon } from "@phosphor-icons/react";
import { QuestPoolSettings } from "../../../profile/components/QuestPoolSettings/QuestPoolSettings";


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
  onDeal: (guide: Guide, game?: GameSelection) => boolean;
  onEditGame: () => boolean;
  onEditMood: () => void;
  onRevealQuest: (offerId: string) => boolean;
  onRepeatQuest: (questId: string) => boolean;
  onReturnToSelection: () => boolean;
  canShuffle: boolean;
  onShuffle: (preference?: "different") => boolean;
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
  onDeal,
  onEditGame,
  onEditMood,
  onRevealQuest,
  onRepeatQuest,
  onReturnToSelection,
  canShuffle,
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
  const { t } = useTranslation();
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
  const dealing = shuffle.outgoingOffers !== undefined;
  const shortHand = offeredQuests.length > 0 && offeredQuests.length < QUEST_OFFER_COUNT;
  const gameFilter = playSession?.gameFilter;
  const sessionGame = questGamesForSelection(
    playSession ? playSession.game : gameSelection,
    guideGames(playSession, libraryGames),
  )[0];
  const selectedGame = gameFilter === undefined
    ? sessionGame
    : Array.isArray(gameFilter) && gameFilter.length === 1
      ? gamesMatchingSessionFilter(gameFilter, libraryGames)[0]
      : undefined;
  const optionsTriggerRef = useRef<HTMLButtonElement>(null);
  const isActive = Boolean(currentQuest && currentSession);
  const gameReady = Boolean(gameSelection);
  const surpriseHand = isSurpriseHand(playSession);
  const emptyQuestMessage = !playSession?.guide && !activeFilterCount && playSession && !surpriseHand
    ? (selectedGame ? "ui.session.freePlay" : "ui.session.pickPlayedGame")
    : "ui.task.noMatchingQuestsBody";
  const questReady = Boolean(selectedMood || gameReady || playSession);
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
  const questEntryMotion = selectionReturn ? "return" : "bottom";
  const [editingSelection, setEditingSelection] = useState(false);
  const [questDeckGeneration, setQuestDeckGeneration] = useState(0);
  const [questSelectionClosing, setQuestSelectionClosing] = useState(false);
  const [activeHandoffStarted, setActiveHandoffStarted] = useState(isActive);
  const [activeEntryRotation, setActiveEntryRotation] = useState(0);
  const questLayoutSessionId = `${layoutSessionIdRef.current}-quests-${questDeckGeneration}`;
  const galleryLayoutSessionId = `${questLayoutSessionId}-gallery`;
  const handoffFrameRef = useRef<number | null>(null);
  useEffect(() => {
    wasActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    if (questReady) setEditingSelection(false);
  }, [questReady]);

  useEffect(() => {
    if (!isActive && questReady) setQuestSelectionClosing(false);
  }, [isActive, questReady]);

  useEffect(
    () => () => {
      if (handoffFrameRef.current !== null) {
        window.cancelAnimationFrame(handoffFrameRef.current);
      }
    },
    [],
  );

  function shuffleQuests(preference?: "different") {
    if (dealing || isReturning || !onShuffle(preference)) return;
    setReturnTransition(null);
    playSound("newCards");
    if (reduceMotion) return;

    setShuffle(({ generation }) => ({
      generation: generation + 1,
      outgoingOffers: offeredQuests,
    }));
  }

  const finishShuffle = useCallback(() => {
    setShuffle(({ generation }) => ({ generation }));
  }, []);

  useEffect(() => {
    if (!dealing) return;
    // Let the shuffle complete if the animation is interrupted or disabled.
    const timer = window.setTimeout(
      finishShuffle,
      reduceMotion ? 0 : QUEST_SHUFFLE_DURATION_MS + 80,
    );
    return () => window.clearTimeout(timer);
  }, [dealing, finishShuffle, reduceMotion]);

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

  function editSelection() {
    if (editingSelection || dealing || isReturning || questSelectionClosing) return false;
    if (playSession) {
      if (!onEndSession()) return false;
    } else if (gameReady) {
      if (!onEditGame()) return false;
    } else {
      onEditMood();
    }
    setEditingSelection(true);
    setReturnTransition(null);
    setQuestDeckGeneration((generation) => generation + 1);
    return true;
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
  const showSkipSuggestions = canShuffle && offeredQuests.length > 0 && (playSession?.consecutiveSkips ?? 0) >= 2;

  function closeGallery() {
    if (isReturning) return;
    setGalleryView((view) => ({ ...view, focusedId: null }));
    setReturnTransition(null);
    onGalleryOpenChange(false);
  }

  return (
    <PlayLayout
      className={styles.screen}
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
              ? (selectedGame ? t("ui.task.chooseGameQuest", { game: selectedGame.name || t("ui.library.customGame") }) : surpriseHand ? t("ui.session.surpriseHand") : t("ui.session.options"))
              : selectedMood
                ? t("ui.task.chooseMoodQuest", { mood: selectedMood.title })
                : gameReady
                  ? t("ui.task.chooseGameQuest", { game: selectedGame?.name ?? "" })
                  : t("ui.task.pickerIntro")}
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
              initial={false}
              exit={questSelectionClosing ? {
                // Keep the offer mounted for the existing active-card handoff.
                opacity: 0.999,
                pointerEvents: "none",
                transition: { duration: reduceMotion ? 0 : QUEST_CARD_PRESENCE_DURATION },
              } : undefined}
            >
              <GuidedPicker
                animateInitial={!questReady || lastActiveSessionIdRef.current === "initial" || Boolean(selectionReturn)}
                games={libraryGames}
                session={playSession}
                selectedGame={sessionGame}
                ready={questReady}
                reduceMotion={reduceMotion}
                disabled={dealing || isReturning || questSelectionClosing}
                onEdit={editSelection}
                onDeal={(guide, game) => {
                  const selected = onDeal(guide, game);
                  if (selected) resetSelectionTransition();
                  return selected;
                }}
                onRandom={() => {
                  const selected = onRandom();
                  if (selected) resetSelectionTransition();
                  return selected;
                }}
              >
                {({ sessionLabel, sessionSticker, onBack, onEditSession }) => (
                  <SelectionLayer
                    className={playSession ? styles.sessionScreen : styles.questSelectionScreen}
                    key={`quests-${questDeckGeneration}`}
                    hidden={selectionControlsExiting}
                  >
                    {(present) => (
                      <>
                        {playSession && (
                          <motion.header {...controlFade(reduceMotion)} className={styles.sessionHeading}
                            animate={{ opacity: selectionControlsExiting || isReturning || !present ? 0 : 1 }}>
                            <h2>
                              {sessionSticker && <img src={sessionSticker} alt="" draggable={false} width={34} height={26} />}
                              <span>{sessionLabel ?? selectedGame?.name ?? selectedMood?.title ?? t("ui.session.random")}</span>
                            </h2>
                            <button className={styles.quietAction} type="button" onClick={onBack} disabled={dealing || isReturning}>
                              {t("ui.session.end")}
                            </button>
                          </motion.header>
                        )}
                        <div className={styles.questDeckGroup}>
                          <div className={styles.questDeckArea}>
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
                              returningToMoods={editingSelection || !present}
                              onSelectionStart={(rotation) =>
                                prepareSelection(rotation, "selection")
                              }
                              onSelect={(questId) =>
                                revealSelection(questId, "selection")
                              }
                              onShuffleComplete={finishShuffle}
                            /> : (
                              <motion.div {...controlFade(reduceMotion)} className={styles.emptyQuestDeck}>
                                <img
                                  className={styles.emptyQuestIllustration}
                                  src={unknownIllustration}
                                  alt=""
                                />
                                <p data-main-focus tabIndex={-1} className={emptyQuestMessage === "ui.task.noMatchingQuestsBody" ? styles.emptyQuestFilterMessage : undefined}>
                                  {t(emptyQuestMessage)}
                                </p>
                              </motion.div>
                            )}
                          </div>

                          <motion.div
                            className={styles.questControls}
                            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                            animate={{
                              opacity: selectionControlsExiting || !present ? 0 : 1,
                              y: selectionControlsExiting || !present ? 8 : 0,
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
                            <div className={styles.questControlRow}>
                              <SolidButton
                                size="medium"
                                variant="primary"
                                iconLeft={<ShuffleIcon aria-hidden="true" weight="bold" />}
                                onClick={() => shuffleQuests()}
                                disabled={!canShuffle || !offeredQuests.length || isReturning || dealing}
                              >
                                {t("ui.session.shuffle")}
                              </SolidButton>
                              {showSkipSuggestions && (
                                <SolidButton size="small" variant="soft" disabled={dealing} onClick={() => shuffleQuests("different")}>
                                  {t("ui.session.different")}
                                </SolidButton>
                              )}
                            </div>
                            <div className={styles.questControlRow}>
                              {(onEditSession || !playSession) && (
                                <SolidButton size="medium" variant="secondary" disabled={dealing || isReturning}
                                  onClick={onEditSession ?? onBack}>
                                  {t(onEditSession ? "ui.session.edit" : gameReady ? "ui.task.changeGame" : "ui.task.changeMood")}
                                </SolidButton>
                              )}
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
                                    variant="ghost"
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
                          </motion.div>
                        </div>
                      </>
                    )}
                  </SelectionLayer>
                )}
              </GuidedPicker>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </LayoutGroup>
    </PlayLayout>
  );
}
