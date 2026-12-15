import { AnimatePresence, animate, motion } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";
import { Logo } from "../assets/logo";
import { formatScore } from "../lib/format";
import { normalizeLanguage } from "../localization/i18n";
import { ProfileDrawer } from "../features/profile/components/ProfileDrawer/ProfileDrawer";
import { useQuestStore } from "../stores/useQuestStore";
import { NAV_ENTRY_SPRING } from "../shared/motion/transitions";
import { QuestCoin } from "../shared/quest-card/QuestCoin/QuestCoin";
import coinStyles from "../shared/quest-card/QuestCoin/QuestCoin.module.css";
import { SolidButton } from "../shared/ui/SolidButton/SolidButton";
import {
  ResponsiveDrawer,
  ResponsiveDrawerContainer,
} from "../shared/ui/ResponsiveDrawer/ResponsiveDrawer";
import styles from "./AppHeader.module.css";
import { AboutPanel } from "./AboutPanel";
import type { CoinReward } from "../features/active-quest/components/FlyingCoin/FlyingCoin";
import type { ThemeChoice } from "../lib/theme";
import { loadLocalQuestEditor } from "../dev/localQuestEditor";
import { TableIcon, BookBookmarkIcon, InfoIcon, UserIcon } from "@phosphor-icons/react";
import { FullscreenDialog } from "../shared/ui/FullscreenDialog/FullscreenDialog";
import { COIN_LANDING_SPIN_SECONDS } from "./hooks/useCoinBalanceAnimation";

const PROFILE_ICON_FADE_SECONDS = 0.18;

type Props = {
  coinReward: CoinReward | null;
  displayedCoins: number;
  showCoinCounter: boolean;
  profileTriggerRef: RefObject<HTMLButtonElement | null>;
  reduceMotion: boolean;
  setup: boolean;
  themeChoice: ThemeChoice;
  onThemeChange: (choice: ThemeChoice) => void;
  onOpenGallery: (trigger: HTMLButtonElement) => void;
};

export function AppHeader({
  coinReward,
  displayedCoins,
  showCoinCounter,
  profileTriggerRef,
  reduceMotion,
  setup,
  themeChoice,
  onThemeChange,
  onOpenGallery,
}: Props) {
  const { i18n, t } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const { profile, setDebugMode, stats } =
    useQuestStore(
      useShallow((state) => ({
        profile: state.profile,
        setDebugMode: state.setDebugMode,
        stats: state.stats,
      })),
    );
  const [mobileDrawerContainer, setMobileDrawerContainer] =
    useState<HTMLDivElement | null>(null);
  const [informationOpen, setInformationOpen] = useState(false);
  const informationTriggerRef = useRef<HTMLButtonElement>(null);
  const [brandRotation, setBrandRotation] = useState(0);
  const totalCoinsCollected = stats.totalCoinsCollected;
  const formattedPoints = formatScore(displayedCoins, language);
  const coinImpact = coinReward?.impact;
  const animateCoinImpact = Boolean(coinImpact) && !reduceMotion;

  useEffect(() => {
    const trigger = profileTriggerRef.current;
    if (!trigger || !coinImpact || reduceMotion) return;
    const controls = animate(
      trigger,
      { rotate: 0, x: 0, y: 0 },
      {
        type: "spring",
        stiffness: 500,
        damping: 12,
        x: { velocity: coinImpact.xVelocity * 0.045 },
        y: { velocity: coinImpact.yVelocity * 0.045 },
        rotate: { velocity: coinImpact.xVelocity * 0.012 },
      },
    );
    return () => controls.stop();
  }, [coinImpact, profileTriggerRef, reduceMotion]);

  return (
    <>
      <header
        className={styles.topNavigation}
        data-setup={setup}
        aria-label={t("ui.nav.mainNavigation")}
      >
        <motion.div
          className={styles.navActionSlot}
          initial={reduceMotion ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { ...NAV_ENTRY_SPRING, delay: 0.04 }
          }
        >
          <div className={styles.navActionGroup}>
            <SolidButton
              ref={informationTriggerRef}
              className={styles.navIconButton}
              iconLeft={<InfoIcon weight="fill" />}
              aria-label={t("ui.nav.about")}
              size="medium"
              type="button"
              variant="navigation"
              onClick={() => setInformationOpen(true)}
            >
              <span className={styles.navButtonLabel}>{t("ui.nav.about")}</span>
            </SolidButton>
            {loadLocalQuestEditor && (
              <SolidButton className={styles.navIconButton} iconLeft={<TableIcon weight="fill" />}
                aria-label="Quest editor" title="Quest editor" size="medium" variant="navigation"
                onClick={() => location.assign("?editor")}>
                <span className={styles.navButtonLabel}>Editor</span>
              </SolidButton>
            )}
          </div>
        </motion.div>

        <motion.div
          className={styles.navActionSlot}
          initial={reduceMotion ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduceMotion ? { duration: 0 } : { ...NAV_ENTRY_SPRING, delay: 0.1 }
          }
        >
          <div className={styles.navActionGroup}>
            <SolidButton
              className={styles.navIconButton}
              iconLeft={<BookBookmarkIcon weight="fill" />}
              aria-label={t("ui.gallery.navigation")}
              size="medium"
              variant="navigation"
              onClick={(event) => onOpenGallery(event.currentTarget)}
            >
              <span className={styles.navButtonLabel}>
                {t("ui.gallery.navigation")}
              </span>
            </SolidButton>
            <ResponsiveDrawer
              desktopDirection="right"
              mobileContainer={mobileDrawerContainer}
              mobileSnapPoints={null}
              variant="profile"
              trigger={
                <SolidButton
                  ref={profileTriggerRef}
                  className={`${styles.profileTrigger} ${styles.navIconButton}`}
                  data-profile-trigger
                  data-sound-click-skip
                  size="medium"
                  type="button"
                  variant="navigation"
                  aria-label={t("ui.nav.profileLabel", {
                    count: displayedCoins,
                    points: formattedPoints,
                  })}
                  iconLeft={
                    <span className={styles.profileIconSlot} data-profile-coin-target>
                      <motion.span
                        className={styles.profileIcon}
                        initial={false}
                        animate={{ opacity: coinReward ? 0 : 1 }}
                        transition={{ duration: coinReward || reduceMotion ? 0 : PROFILE_ICON_FADE_SECONDS }}
                      >
                        <UserIcon weight="fill" />
                      </motion.span>
                      <AnimatePresence>
                        {coinReward && (
                          <motion.span
                            className={`${styles.profileReward} ${coinStyles.rewardPalette}`}
                            data-coin-variant={coinReward.variant}
                            initial={false}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : PROFILE_ICON_FADE_SECONDS }}
                          >
                            <motion.span
                              className={styles.profileRewardSpin}
                              initial={{ rotateY: 0, scale: 1 }}
                              animate={animateCoinImpact
                                ? { rotateY: 720, scale: [1, 1.26, 0.92, 1.08, 1] }
                                : { rotateY: 0, scale: 1 }}
                              transition={{
                                rotateY: { duration: COIN_LANDING_SPIN_SECONDS, ease: [0.26, 0.29, 0.6, 1] },
                                scale: { duration: 0.48 },
                              }}
                            >
                              <QuestCoin variant={coinReward.variant} depth={animateCoinImpact} />
                            </motion.span>
                            {!reduceMotion && <span className={styles.coinTriggerFlash} />}
                          </motion.span>
                        )}
                      </AnimatePresence>
                      <AnimatePresence>
                        {showCoinCounter && (
                          <motion.span
                            className={styles.coinTriggerBadge}
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.35, y: 5 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={reduceMotion ? { opacity: 0 } : {
                              opacity: [1, 1, 0],
                              scale: [1, 1.18, 0.28],
                              y: [0, -3, 5],
                              transition: { duration: 0.24, times: [0, 0.3, 1], ease: ["easeOut", "easeIn"] },
                            }}
                            transition={reduceMotion ? { duration: 0 } : {
                              type: "spring", duration: 0.38, bounce: 0.5,
                              opacity: { duration: 0.13 },
                            }}
                          >
                            <motion.strong
                              className={styles.coinTriggerCount}
                              initial={false}
                              animate={animateCoinImpact ? {
                                scale: [1, 1.3, 0.93, 1],
                                y: [0, -3, 1, 0],
                              } : { scale: 1, y: 0 }}
                              transition={{ duration: animateCoinImpact ? 0.32 : 0 }}
                            >
                              {formattedPoints}
                            </motion.strong>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  }
                >
                  <span className={styles.navButtonLabel}>{t("ui.nav.profile")}</span>
                </SolidButton>
              }
            >
              <ProfileDrawer
                onDebugModeChange={setDebugMode}
                onThemeChange={onThemeChange}
                profile={profile}
                stats={stats}
                totalCoinsCollected={totalCoinsCollected}
                themeChoice={themeChoice}
              />
            </ResponsiveDrawer>
          </div>
        </motion.div>
      </header>
      <button
        className={styles.brandMark}
        data-sound-click-skip
        type="button"
        aria-label={t("ui.nav.spinLogo")}
        title={t("ui.nav.spinLogo")}
        onClick={() => setBrandRotation((rotation) => rotation + 360)}
      >
        <motion.div
          animate={{ rotate: brandRotation }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  type: "spring",
                  stiffness: 190,
                  damping: 18,
                  mass: 0.72,
                }
          }
        >
          <Logo />
        </motion.div>
      </button>
      <ResponsiveDrawerContainer setContainer={setMobileDrawerContainer} />
      <FullscreenDialog
        closeLabel={t("ui.library.closeInformation")}
        label={t("ui.about.title")}
        onOpenChange={setInformationOpen}
        open={informationOpen}
        reduceMotion={reduceMotion}
        triggerRef={informationTriggerRef}
      >
        <AboutPanel reduceMotion={reduceMotion} />
      </FullscreenDialog>
    </>
  );
}
