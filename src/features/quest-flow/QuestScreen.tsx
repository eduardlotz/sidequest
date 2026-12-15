import { SolidButton } from "../../shared/ui/SolidButton/SolidButton";
import { DESKTOP_VIEWPORT_QUERY, useMediaQuery } from "../../shared/hooks/useMediaQuery";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";
import { QuestScreenContent } from "./components/QuestScreenContent/QuestScreenContent";
import { QuestExclusionDialog } from "./components/QuestExclusionDialog/QuestExclusionDialog";
import { hydrateQuest, localizeMood } from "../../localization/catalog";
import { normalizeLanguage } from "../../localization/i18n";
import { useQuestStore } from "../../stores/useQuestStore";
import styles from "./QuestFlowLayout.module.css";
import { useIntroReady } from "../../app/hooks/useIntroReady";
import type { CoinReward } from "../active-quest/components/FlyingCoin/FlyingCoin";

import { useLibraryStore } from "../../stores/useLibraryStore";
import { libraryStore } from "../../stores/useLibraryStore";
import { libraryGamesFromState } from "../../domain/library/rules";
import { activePoolFilterCount, matchesPoolContext } from "../../domain/quest/pool";
import { questExclusions } from "../../domain/quest/progress";
import { isSessionChangeOfPace, sessionOfferPools, sessionPoolPreferences } from "../../domain/quest/playSession";
import type { Quest, QuestPoolPreferences } from "../../domain/quest/model";

function filterPlayContexts(quest: Quest, preferences: QuestPoolPreferences): Quest {
  const contexts = quest.experience.contexts.filter((context) => matchesPoolContext(context, preferences));
  if (!contexts.length || contexts.length === quest.experience.contexts.length) return quest;
  return { ...quest, experience: { ...quest.experience, contexts } };
}

type Props = {
  galleryOpen: boolean;
  galleryTriggerRef: RefObject<HTMLButtonElement | null>;
  onGalleryOpenChange: (open: boolean) => void;
  optionsDrawerContainer: HTMLDivElement | null;
  reduceMotion: boolean;
  onCoinCelebrationStart: () => void;
  onCoinCelebrationSettle: (reward: CoinReward) => void;
};

export function QuestScreen({
  galleryOpen,
  galleryTriggerRef,
  onGalleryOpenChange,
  optionsDrawerContainer,
  reduceMotion,
  onCoinCelebrationStart,
  onCoinCelebrationSettle,
}: Props) {
  const { i18n, t } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const desktop = useMediaQuery(DESKTOP_VIEWPORT_QUERY);
  const {
    completeQuest,
    recoverCurrentSession,
    startGuidedSession,
    currentSession,
    discardCurrentSession,
    playSession, startRandomSession, endPlaySession,
    excludeCurrentQuest,
    editMood,
    editGame,
    gameSelection,
    offeredQuests,
    blacklistedQuestIds, questProgressById, stats,
    poolPreferences,
    pauseQuest,
    refreshLibraryOffers,
    revealQuest,
    repeatQuest,
    returnCurrentSessionToSelection,
    resumeQuest,
    selectedMoodId,
    shuffleOffers,
    startQuest,
  } = useQuestStore(
    useShallow((state) => ({
      completeQuest: state.completeQuest,
      recoverCurrentSession: state.recoverCurrentSession,
      startGuidedSession: state.startGuidedSession,
      currentSession: state.currentSession,
      discardCurrentSession: state.discardCurrentSession,
      playSession: state.playSession,
      startRandomSession: state.startRandomSession,
      endPlaySession: state.endPlaySession,
      excludeCurrentQuest: state.excludeCurrentQuest,
      editMood: state.editMood,
      editGame: state.editGame,
      gameSelection: state.gameSelection,
      offeredQuests: state.offeredQuests,
      blacklistedQuestIds: state.blacklistedQuestIds,
      questProgressById: state.questProgressById,
      stats: state.stats,
      poolPreferences: state.poolPreferences,
      pauseQuest: state.pauseQuest,
      refreshLibraryOffers: state.refreshLibraryOffers,
      revealQuest: state.revealQuest,
      repeatQuest: state.repeatQuest,
      returnCurrentSessionToSelection: state.returnCurrentSessionToSelection,
      resumeQuest: state.resumeQuest,
      selectedMoodId: state.selectedMoodId,
      shuffleOffers: state.shuffleOffers,
      startQuest: state.startQuest,
    })),
  );
  const introReady = useIntroReady(reduceMotion);
  const banTriggerRef = useRef<HTMLButtonElement>(null);
  const [banPrompt, setBanPrompt] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const libraryRevision = useLibraryStore((state) => state.revision);
  const libraryGames = useMemo(() => libraryGamesFromState(libraryStore.getState()), [libraryRevision]);
  const canShuffle = useMemo(() => {
    if (!playSession?.guide) return true;
    const pools = sessionOfferPools(playSession, libraryGames, poolPreferences);
    const unavailable = questExclusions({ blacklistedQuestIds, questProgressById, stats });
    for (const offer of offeredQuests) unavailable.add(offer.questId);
    return [...pools.bound, ...pools.inspiration, ...pools.directed]
      .some(offer => !unavailable.has(offer.questId));
  }, [playSession, libraryGames, poolPreferences, blacklistedQuestIds, questProgressById, stats, offeredQuests]);
  const hasCurrentSession = Boolean(currentSession);
  useEffect(() => {
    refreshLibraryOffers();
  }, [hasCurrentSession, libraryRevision, refreshLibraryOffers]);

  const hydratedQuest = currentSession
    ? hydrateQuest(
        currentSession.questId,
        currentSession.moodId,
        currentSession.game,
        language,
        currentSession.snapshot,
      )
    : null;
  const currentQuest = hydratedQuest && filterPlayContexts(hydratedQuest, poolPreferences);
  const selectedMood = selectedMoodId
    ? localizeMood(selectedMoodId, language)
    : null;
  const offeredQuestItems = useMemo(
    () =>
      offeredQuests.flatMap((offer) => {
        const quest = hydrateQuest(
          offer.questId,
          offer.moodId,
          offer.game,
          language,
        );
        return quest
          ? [
              {
                ...filterPlayContexts(quest, poolPreferences),
                offerId: offer.id,
                sessionAlternative: offer.sessionAlternative,
                changeOfPace: isSessionChangeOfPace(offer, playSession, poolPreferences),
              },
            ]
          : [];
      }),
    [language, offeredQuests, playSession, poolPreferences],
  );
  return (
    <div className={styles.questScreen}>
      {currentSession?.recovery && !galleryOpen ? (
        <div className={styles.sessionRecovery}>
          <div className={styles.sessionRecoveryCopy}>
            <h2 data-main-focus tabIndex={-1}>{t("ui.recovery.title")}</h2>
            <p>{t("ui.recovery.description")}</p>
          </div>
          <SolidButton size={desktop ? "medium" : "large"} variant="highlighted" onClick={recoverCurrentSession}>{t("ui.recovery.returnToSelection")}</SolidButton>
        </div>
      ) : <QuestScreenContent
        galleryOpen={galleryOpen}
        galleryTriggerRef={galleryTriggerRef}
        onGalleryOpenChange={onGalleryOpenChange}
        optionsDrawerContainer={optionsDrawerContainer}
        libraryGames={libraryGames}
        gameSelection={gameSelection}
        currentQuest={currentQuest}
        currentSession={currentSession}
        selectedMood={selectedMood}
        offeredQuests={offeredQuestItems}
        activeFilterCount={activePoolFilterCount(sessionPoolPreferences(poolPreferences, playSession))
          + Number(Boolean(playSession?.moodIds.length)) + Number(playSession?.gameFilter !== undefined)}
        playSession={playSession}
        onRandom={startRandomSession}
        onEndSession={endPlaySession}
        animateEntrance={!introReady}
        reduceMotion={reduceMotion}
        onDeal={startGuidedSession}
        onEditGame={editGame}
        onEditMood={editMood}
        onRevealQuest={revealQuest}
        onRepeatQuest={repeatQuest}
        onReturnToSelection={returnCurrentSessionToSelection}
        canShuffle={canShuffle}
        onShuffle={shuffleOffers}
        onDiscard={discardCurrentSession}
        onRequestBan={(trigger) => {
          if (!currentQuest || !currentSession) return;
          banTriggerRef.current = trigger;
          setBanPrompt({ id: currentQuest.id, name: currentQuest.name });
        }}
        onCancelViaRope={discardCurrentSession}
        onStart={startQuest}
        onPause={pauseQuest}
        onResume={resumeQuest}
        onComplete={completeQuest}
        onCoinCelebrationStart={onCoinCelebrationStart}
        onCoinCelebrationSettle={onCoinCelebrationSettle}
      />
      }
      <QuestExclusionDialog
        questName={banPrompt?.name ?? null}
        reduceMotion={reduceMotion}
        triggerRef={banTriggerRef}
        onClose={() => setBanPrompt(null)}
        onExclude={() => {
          if (!banPrompt) return;
          excludeCurrentQuest();
          setBanPrompt(null);
        }}
      />
    </div>
  );
}
