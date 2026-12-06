import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";
import { isFocusable } from "tabbable";
import { AppHeader } from "./app/AppHeader";
import { useThemeChoice } from "./app/hooks/useThemeChoice";
import { useViewportHeight } from "./app/hooks/useViewportHeight";
import { useCoinBalanceAnimation } from "./app/hooks/useCoinBalanceAnimation";
import { QuestScreen } from "./features/quest-flow/QuestScreen";
import { LibrarySetup } from "./features/library/LibrarySetup";
import { InteractiveDotBackground } from "./shared/ui/InteractiveDotBackground/InteractiveDotBackground";
import { useQuestStore } from "./stores/useQuestStore";
import { useLibraryStore } from "./stores/useLibraryStore";
import { ResponsiveDrawerContainer } from "./shared/ui/ResponsiveDrawer/ResponsiveDrawer";
import styles from "./App.module.css";

export function App() {
  useViewportHeight();
  const { t } = useTranslation();
  const reduceMotion = Boolean(useReducedMotion());
  const mainRef = useRef<HTMLElement>(null);
  const profileTriggerRef = useRef<HTMLButtonElement>(null);
  const galleryTriggerRef = useRef<HTMLButtonElement>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [questPoolContainer, setQuestPoolContainer] =
    useState<HTMLDivElement | null>(null);
  const { currentSession, gameSelection, playSession, coins, selectedMoodId } = useQuestStore(
    useShallow((state) => ({
      currentSession: state.currentSession,
      gameSelection: state.gameSelection,
      coins: state.stats.totalCoinsCollected,
      playSession: state.playSession,
      selectedMoodId: state.selectedMoodId,
    })),
  );
  const coinBalanceAnimation = useCoinBalanceAnimation(coins, reduceMotion);
  const setupCompleted = useLibraryStore((state) => state.setupCompleted);
  const { changeTheme, themeChoice } = useThemeChoice();
  const showSetup = !setupCompleted;
  const mainView = showSetup ? "setup" : "play";

  function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const main = mainRef.current;
    if (!main) return;
    event.preventDefault();
    const view = main.querySelector(`[data-main-view="${mainView}"]`);
    const target = Array.from(view?.querySelectorAll<HTMLElement>("[data-main-focus]") ?? [])
      .find((element) => !element.closest('[aria-hidden="true"]') && isFocusable(element));
    (target ?? main).focus();
  }

  return (
    <div
      className={styles.app}
      data-screen={
        showSetup
          ? "setup"
          : galleryOpen
            ? "gallery"
            : currentSession
              ? "active"
              : selectedMoodId || gameSelection || playSession
                ? "quests"
                : "moods"
      }
    >
      <InteractiveDotBackground />

      <a className={styles.skipLink} href="#main-content" onClick={skipToContent}>
        {t("ui.nav.skipToContent")}
      </a>

      <AppHeader
        coinReward={coinBalanceAnimation.reward}
        displayedCoins={coinBalanceAnimation.displayedBalance}
        showCoinCounter={coinBalanceAnimation.showCounter}
        profileTriggerRef={profileTriggerRef}
        reduceMotion={reduceMotion}
        setup={showSetup}
        themeChoice={themeChoice}
        onThemeChange={changeTheme}
        onOpenGallery={(trigger) => {
          galleryTriggerRef.current = trigger;
          setGalleryOpen(true);
        }}
      />

      <main ref={mainRef} className={styles.main} id="main-content" tabIndex={-1}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={mainView}
            data-main-view={mainView}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            {!showSetup ? (
              <QuestScreen
                galleryOpen={galleryOpen}
                galleryTriggerRef={galleryTriggerRef}
                onGalleryOpenChange={setGalleryOpen}
                onOpenLibrary={() => profileTriggerRef.current?.click()}
                optionsDrawerContainer={questPoolContainer}
                reduceMotion={reduceMotion}
                onCoinCelebrationStart={coinBalanceAnimation.start}
                onCoinCelebrationSettle={coinBalanceAnimation.settle}
              />
            ) : (
              <LibrarySetup
                reduceMotion={reduceMotion}
                themeChoice={themeChoice}
                onThemeChange={changeTheme}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <ResponsiveDrawerContainer setContainer={setQuestPoolContainer} />
    </div>
  );
}
