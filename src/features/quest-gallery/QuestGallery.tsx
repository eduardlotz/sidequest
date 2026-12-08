import { preloadQuestCoinReverse, QuestCoin } from "../../shared/quest-card/QuestCoin/QuestCoin";
import {
  animate,
  AnimatePresence,
  motion,
  useIsPresent,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type Dispatch,
  type SetStateAction,
} from "react";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";
import { Drawer } from "vaul";
import { EyeSlashIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { QUESTS, QUEST_CORES_BY_ID } from "../../data/quests";
import type { MoodId } from "../../data/moods";
import type { GameGenreId } from "../../data/gameGenres";
import type { QuestTagId, QuestTypeId } from "../../data/questTraits";
import type { QuestRarity } from "../../data/questRarity";
import type { QuestConnectionModeId, QuestPlayStyleId } from "../../data/questPoolTraits";
import { CURATED_GAMES_BY_ID } from "../../data/games";
import { sortGamesByName } from "../../data/games/sort";
import { getMoodAccentStyle } from "../../data/questColors";
import { normalizeLanguage } from "../../localization/i18n";
import { formatRunningDuration } from "../../lib/format";
import type { LibraryGame } from "../../domain/library/model";
import type {
  Quest,
  QuestProgress,
} from "../../domain/quest/model";
import { matchesQuestSource } from "../../domain/quest/pool";
import { questCoinVariant } from "../../domain/quest/progress";
import { galleryOfferForQuest } from "../../domain/quest/rules";
import {
  CARD_LAYOUT_TRANSITION,
  CARD_RETURN_LAYOUT_TRANSITION,
  CARD_RETURN_TRANSITION,
  questCardLayoutId,
  type CardReturnPose,
} from "../../lib/cardMotion";
import { SELECTION_HANDOFF_EASE } from "../../shared/motion/transitions";
import { playSound } from "../../lib/sound";
import { useQuestStore } from "../../stores/useQuestStore";
import { focusScopeStart } from "../../shared/hooks/useFocusTrap";
import {
  DESKTOP_VIEWPORT_QUERY,
  useMediaQuery,
} from "../../shared/hooks/useMediaQuery";
import { InteractiveQuestCard } from "../../shared/quest-card/InteractiveQuestCard/InteractiveQuestCard";
import { QuestCard } from "../../shared/quest-card/QuestCard/QuestCard";
import { QuestFavoriteButton } from "../../shared/quest-card/QuestFavoriteButton";
import { Tooltip } from "../../shared/ui/Tooltip/Tooltip";
import cardStyles from "../../shared/quest-card/QuestCard/QuestCard.module.css";
import { SolidButton } from "../../shared/ui/SolidButton/SolidButton";
import { BottomCloseButton } from "../../shared/ui/BottomCloseButton/BottomCloseButton";
import buttonStyles from "../../shared/ui/SolidButton/SolidButton.module.css";
import { InfoText } from "../../shared/ui/InfoText/InfoText";
import { visuallyHiddenClassName } from "../../shared/ui/VisuallyHidden/VisuallyHidden";
import {
  QuestGalleryFilters,
  type GalleryGameOption,
} from "./QuestGalleryFilters";
import styles from "./QuestGallery.module.css";
import { galleryQuestOfferId, hydrateGalleryQuest } from "./galleryCatalog";
import unknownIllustration from "./assets/unknown-quest.svg";
import unfinishedIllustration from "./assets/unfinished-quest.svg";

const GALLERY_FILTERS = [
  "all",
  "found",
  "favorites",
  "completed",
  "uncompleted",
  "banned",
] as const;
export type GalleryFilter = (typeof GALLERY_FILTERS)[number];
export type QuestGalleryView = {
  filter: GalleryFilter;
  questSource: "all" | "curated" | "flexible";
  rarity: QuestRarity | "all";
  query: string;
  focusedId: string | null;
  moodIds: MoodId[];
  genreIds: GameGenreId[];
  connectionModeIds: QuestConnectionModeId[];
  playStyleIds: QuestPlayStyleId[];
  typeIds: QuestTypeId[];
  gameId: string | null;
  tagIds: QuestTagId[];
};
const INFO_SNAP_POINTS = [0.24, 0.55, 1];
const INFO_DEFAULT_SNAP_POINT = INFO_SNAP_POINTS[0];
const DRAG_SLOP = 8;
const FOCUS_SWIPE_DISTANCE = 64;
const FOCUS_SWIPE_VELOCITY = 0.45;
const WHEEL_SPEED = 1.35;
const MOMENTUM_PROJECTION_MS = 240;
const RENDER_CHUNK_SIZE = 3;
const RENDER_OVERSCAN = 2;
const CARD_ASPECT_RATIO = 0.7;
const CLOSE_BUTTON_SPACE = 84;
const COIN_TURN_MS = 480;

type FilterReset = { sequence: number };

export function QuestGallery({
  view,
  onViewChange,
  libraryGames,
  position,
  layoutSessionId,
  returnPose,
  returningQuestId,
  returning,
  reduceMotion,
  onClose,
  onSelectionStart,
  onRepeat,
}: {
  view: QuestGalleryView;
  onViewChange: Dispatch<SetStateAction<QuestGalleryView>>;
  libraryGames: readonly LibraryGame[];
  position: MotionValue<number>;
  layoutSessionId: string;
  returnPose?: CardReturnPose;
  returningQuestId?: string;
  returning: boolean;
  reduceMotion: boolean;
  onClose: () => void;
  onSelectionStart: (rotation: number) => void;
  onRepeat: (questId: string) => boolean;
}) {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const desktop = useMediaQuery(DESKTOP_VIEWPORT_QUERY);
  const isPresent = useIsPresent();
  const { progress, counts, toggleFavorite, currentSession, blacklistedQuestIds, setQuestBlacklisted } = useQuestStore(
    useShallow((state) => ({
      progress: state.questProgressById,
      counts: state.stats.completionCountsByQuestId,
      toggleFavorite: state.toggleQuestFavorite,
      currentSession: state.currentSession,
      blacklistedQuestIds: state.blacklistedQuestIds,
      setQuestBlacklisted: state.setQuestBlacklisted,
    })),
  );
  const { filter, query, focusedId } = view;
  const setFocusedId = useCallback(
    (update: SetStateAction<string | null>) =>
      onViewChange((view) => ({
        ...view,
        focusedId:
          typeof update === "function" ? update(view.focusedId) : update,
      })),
    [onViewChange],
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectionFrameRef = useRef<number | null>(null);
  const [filterReset, setFilterReset] = useState<FilterReset>({ sequence: 0 });
  const [{ width, height }, setViewportSize] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));
  const viewport = useRef<HTMLDivElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const [detailsContainer, setDetailsContainer] = useState<HTMLDivElement | null>(null);
  const detailsTrigger = useRef<HTMLElement | null>(null);

  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    position: number;
    lastX: number;
    lastAt: number;
    velocityX: number;
    moved: boolean;
    axis: "x" | "y" | null;
    dismissing: boolean;
  } | null>(null);

  const suppressClick = useRef(false);
  const dismissX = useMotionValue(0);
  const dismissY = useMotionValue(0);
  const dismissAnimations = useRef<ReturnType<typeof animate>[]>([]);
  const positionAnimation = useRef<ReturnType<typeof animate> | null>(null);
  const filtering = useMotionValue(false);
  const filterFrameRef = useRef<number | null>(null);
  const wheelMomentumRef = useRef<{
    lastAt: number;
    velocity: number;
    timeout: number | null;
  }>({ lastAt: 0, velocity: 0, timeout: null });
  const [snapPoint, setSnapPoint] = useState<number | string | null>(
    INFO_DEFAULT_SNAP_POINT,
  );

  const stopDismissAnimation = useCallback(() => {
    dismissAnimations.current.forEach((controls) => controls.stop());
    dismissAnimations.current = [];
  }, []);

  const stopPositionAnimation = useCallback(() => {
    positionAnimation.current?.stop();
    positionAnimation.current = null;
  }, []);

  const resetDismissOffset = useCallback(() => {
    stopDismissAnimation();

    if (reduceMotion) {
      dismissX.jump(0);
      dismissY.jump(0);
      return;
    }

    const transition = {
      type: "spring" as const,
      stiffness: 520,
      damping: 38,
      mass: 0.55,
    };

    dismissAnimations.current = [
      animate(dismissX, 0, transition),
      animate(dismissY, 0, transition),
    ];
  }, [dismissX, dismissY, reduceMotion, stopDismissAnimation]);

  const stopFilterScroll = useCallback(() => {
    if (filterFrameRef.current !== null) {
      window.cancelAnimationFrame(filterFrameRef.current);
      filterFrameRef.current = null;
    }

    filtering.set(false);
  }, [filtering]);

  const normalizedQuery = query.trim().toLocaleLowerCase(language);

  const catalog = useMemo(
    () =>
      QUESTS.flatMap((definition) => {
        const quest = hydrateGalleryQuest(
          definition,
          progress[definition.id],
          language,
        );

        return quest ? [quest] : [];
      }),
    [language, progress],
  );
  const foundCount = useMemo(
    () => catalog.filter(({ id }) => progress[id]).length,
    [catalog, progress],
  );
  const foundProgress = t("ui.gallery.foundProgress", {
    found: foundCount,
    total: catalog.length,
  });
  const items = useMemo(
    () =>
      catalog.filter((quest) => {
        const known = progress[quest.id];
        const completed = (counts[quest.id] ?? 0) > 0;
        const banned = blacklistedQuestIds.includes(quest.id);
        const genres = quest.gameGenreIds;
        if (
          !matchesQuestSource(quest, view.questSource) ||
          (view.rarity !== "all" && quest.rarity !== view.rarity) ||
          (filter === "found" && !known) ||
          (filter === "favorites" && !known?.favorite) ||
          (filter === "completed" && !completed) ||
          (filter === "uncompleted" && completed) ||
          (filter === "all" && banned) ||
          (filter === "banned" && !banned) ||
          (view.moodIds.length > 0 &&
            !quest.moodIds.some((id) => view.moodIds.includes(id))) ||
          (view.genreIds.length > 0 &&
            genres.length > 0 &&
            !genres.some((id) => view.genreIds.includes(id))) ||
          !quest.experience.contexts.some((context) =>
            (!view.connectionModeIds.length || view.connectionModeIds.includes(context.connection)) &&
            (!view.playStyleIds.length || view.playStyleIds.some((style) =>
              style === "solo" ? context.people === "alone" :
              style === "co-op" ? context.people === "others" : context.formation === style,
            )),
          ) ||
          (view.gameId !== null &&
            (quest.game?.id ?? quest.curated?.gameId) !== view.gameId) ||
          (view.typeIds.length > 0 && !view.typeIds.includes(quest.type)) ||
          (view.tagIds.length > 0 &&
            !quest.tags.some((id) => view.tagIds.includes(id)))
        )
          return false;
        return (
          !normalizedQuery ||
          Boolean(
            known &&
            `${quest.name} ${quest.objective}`
              .toLocaleLowerCase(language)
              .includes(normalizedQuery),
          )
        );
      }),
    [blacklistedQuestIds, catalog, counts, filter, language, normalizedQuery, progress, view],
  );

  const hasActiveFilters =
    view.filter !== "all" ||
    view.questSource !== "all" ||
    view.rarity !== "all" ||
    view.moodIds.length > 0 ||
    view.genreIds.length > 0 ||
    view.connectionModeIds.length > 0 ||
    view.playStyleIds.length > 0 ||
    view.typeIds.length > 0 ||
    view.gameId !== null ||
    view.tagIds.length > 0;

  const gameOptions = useMemo<GalleryGameOption[]>(() => {
    const games = new Map<string, GalleryGameOption>();
    for (const quest of catalog) {
      if (quest.game) {
        games.set(quest.game.id, quest.game);
      } else if (quest.curated) {
        const game = CURATED_GAMES_BY_ID[quest.curated.gameId];
        if (game) games.set(game.id, { id: game.id, name: game.name });
      }
    }
    return sortGamesByName([...games.values()], language, (game) => game.name);
  }, [catalog, language]);

  const availableCardHeight = height - CLOSE_BUTTON_SPACE;
  const cardHeight = Math.max(
    100,
    availableCardHeight - 76,
    availableCardHeight * 0.8,
  );
  const cardWidth = Math.min(
    desktop ? 380 : Math.min(width * 0.84, 350),
    cardHeight * CARD_ASPECT_RATIO,
  );
  const step = cardWidth * 0.76;
  const maxPosition = Math.max(
    0,
    (items.length - 1) * step + cardWidth + 64 - width,
  );
  const focusedIndex = items.findIndex((item) => item.id === focusedId);
  const focusedQuest = items[focusedIndex];
  const focusedProgress = focusedQuest && progress[focusedQuest.id];
  const focusedOffer = useMemo(() => focusedQuest && galleryOfferForQuest(
    focusedQuest.id, focusedProgress, libraryGames,
  ), [focusedQuest, focusedProgress, libraryGames]);
  const [browseChunk, setBrowseChunk] = useState(() =>
    Math.floor(position.get() / step / RENDER_CHUNK_SIZE),
  );
  useMotionValueEvent(position, "change", (latest) => {
    const chunk = Math.floor(latest / step / RENDER_CHUNK_SIZE);
    setBrowseChunk((current) => (current === chunk ? current : chunk));
  });
  const firstRenderedIndex = Math.max(
    0,
    focusedIndex >= 0
      ? focusedIndex - RENDER_OVERSCAN
      : browseChunk * RENDER_CHUNK_SIZE - RENDER_OVERSCAN,
  );
  const lastRenderedIndex =
    focusedIndex >= 0
      ? focusedIndex + RENDER_OVERSCAN
      : (browseChunk + 1) * RENDER_CHUNK_SIZE +
        Math.ceil(width / step) +
        RENDER_OVERSCAN;
  const renderedItems = items
    .slice(firstRenderedIndex, lastRenderedIndex + 1)
    .map((quest, offset) => ({
      quest,
      index: firstRenderedIndex + offset,
    }));

  function changeFilters(update: Partial<Omit<QuestGalleryView, "focusedId">>) {
    stopFilterScroll();
    stopPositionAnimation();
    filtering.set(true);
    resetDismissOffset();

    setFilterReset((reset) => ({ sequence: reset.sequence + 1 }));
    setBrowseChunk(0);
    onViewChange((view) => ({ ...view, ...update, focusedId: null }));
  }

  function setQuery(nextQuery: string) {
    changeFilters({ query: nextQuery });
  }

  function applyFilters(
    filters: Omit<QuestGalleryView, "query" | "focusedId">,
  ) {
    changeFilters(filters);
  }

  const clampPosition = useCallback(
    (value: number) => Math.max(0, Math.min(maxPosition, value)),
    [maxPosition],
  );

  const continueWithMomentum = useCallback(
    (velocityPxPerMs: number) => {
      stopPositionAnimation();
      const target = clampPosition(
        position.get() + velocityPxPerMs * MOMENTUM_PROJECTION_MS,
      );
      if (reduceMotion) {
        position.jump(target);
        return;
      }
      positionAnimation.current = animate(position, target, {
        type: "spring",
        stiffness: 170,
        damping: 25,
        mass: 0.82,
        restDelta: 0.5,
        restSpeed: 4,
        onComplete: () => {
          positionAnimation.current = null;
        },
      });
    },
    [clampPosition, position, reduceMotion, stopPositionAnimation],
  );

  useLayoutEffect(() => {
    if (filterReset.sequence === 0) return;

    position.jump(0);
    filterFrameRef.current = window.requestAnimationFrame(() => {
      filterFrameRef.current = null;
      filtering.set(false);
    });

    return () => {
      if (filterFrameRef.current !== null) {
        window.cancelAnimationFrame(filterFrameRef.current);
        filterFrameRef.current = null;
      }
    };
  }, [filterReset.sequence, filtering, position]);

  useEffect(
    () => () => {
      if (selectionFrameRef.current !== null) {
        window.cancelAnimationFrame(selectionFrameRef.current);
      }
      if (filterFrameRef.current !== null) {
        window.cancelAnimationFrame(filterFrameRef.current);
      }
      if (wheelMomentumRef.current.timeout !== null) {
        window.clearTimeout(wheelMomentumRef.current.timeout);
      }
      dismissAnimations.current.forEach((controls) => controls.stop());
      positionAnimation.current?.stop();
    },
    [],
  );

  useLayoutEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setViewportSize({ width: contentRect.width, height: contentRect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    position.set(Math.min(position.get(), maxPosition));
    setBrowseChunk(Math.floor(position.get() / step / RENDER_CHUNK_SIZE));
  }, [maxPosition, position, step]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;

    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || !isPresent || returning || selectedId || focusedId)
        return;

      event.preventDefault();

      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;

      const pixels =
        delta *
        (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? width : 1);
      const now = performance.now();
      const elapsed = Math.max(8, now - wheelMomentumRef.current.lastAt);
      const movement = pixels * WHEEL_SPEED;
      stopPositionAnimation();
      position.set(clampPosition(position.get() + movement));
      wheelMomentumRef.current.lastAt = now;
      wheelMomentumRef.current.velocity = movement / elapsed;
      if (wheelMomentumRef.current.timeout !== null) {
        window.clearTimeout(wheelMomentumRef.current.timeout);
      }
      wheelMomentumRef.current.timeout = window.setTimeout(() => {
        wheelMomentumRef.current.timeout = null;
        continueWithMomentum(wheelMomentumRef.current.velocity);
      }, 72);
    };

    element.addEventListener("wheel", wheel, { passive: false });

    return () => element.removeEventListener("wheel", wheel);
  }, [
    focusedId,
    isPresent,
    clampPosition,
    continueWithMomentum,
    position,
    returning,
    selectedId,
    stopPositionAnimation,
    width,
  ]);

  useEffect(() => {
    if (focusedId && focusedIndex < 0) setFocusedId(null);
  }, [focusedId, focusedIndex]);

  useEffect(() => {
    if (focusedId) setSnapPoint(INFO_DEFAULT_SNAP_POINT);
  }, [focusedId]);

  useEffect(() => {
    if (isPresent) return;
    setFocusedId(null);
    stopPositionAnimation();
  }, [isPresent, setFocusedId, stopPositionAnimation]);

  useEffect(() => {
    if (!focusedId || !isPresent || returning || selectedId) return;
    const dismissOutside = (event: MouseEvent) => {
      if (suppressClick.current) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("[data-gallery-card], [data-gallery-details]"))
        return;
      setFocusedId(null);
    };
    document.addEventListener("click", dismissOutside);
    return () => document.removeEventListener("click", dismissOutside);
  }, [focusedId, isPresent, returning, selectedId, setFocusedId]);

  const focus = useCallback(
    (id: string) => {
      if (suppressClick.current || !isPresent || returning || selectedId)
        return;
      setFocusedId((current) => (current === id ? current : id));
    },
    [isPresent, returning, selectedId, setFocusedId],
  );

  function repeatFocusedQuest() {
    if (
      !focusedQuest ||
      !focusedOffer ||
      !isPresent ||
      returning ||
      selectedId ||
      blacklistedQuestIds.includes(focusedQuest.id) ||
      currentSession
    ) {
      return;
    }
    const questId = focusedQuest.id;
    playSound("cardSelect");
    onSelectionStart(-2);
    setSelectedId(questId);
    const reveal = () => {
      if (!onRepeat(questId)) setSelectedId(null);
    };
    if (reduceMotion) {
      reveal();
      return;
    }
    selectionFrameRef.current = window.requestAnimationFrame(() => {
      selectionFrameRef.current = null;
      reveal();
    });
  }

  const info = focusedQuest && (
    <QuestInfo
      key={focusedQuest.id}
      quest={focusedQuest}
      progress={focusedProgress}
      count={counts[focusedQuest.id] ?? 0}
      reduceMotion={reduceMotion}
      active={Boolean(currentSession)}
      blacklisted={blacklistedQuestIds.includes(focusedQuest.id)}
      offerAvailable={Boolean(focusedOffer)}
      onBlacklist={() => setQuestBlacklisted(focusedQuest.id, !blacklistedQuestIds.includes(focusedQuest.id))}
      onFavorite={() => toggleFavorite(focusedQuest.id)}
      onRepeat={repeatFocusedQuest}
    />
  );

  return (
    <section
      className={styles.gallery}
      data-selecting={selectedId !== null || undefined}
      inert={!isPresent || returning || selectedId !== null}
      onKeyDown={(event) => {
        if (!desktop || !focusedId || event.key !== "Escape" || event.defaultPrevented) return;
        const target = event.target;
        if (!(target instanceof Element) || !event.currentTarget.contains(target)) return;
        event.preventDefault();
        if (target.closest("[data-gallery-details]")) {
          event.currentTarget.querySelector<HTMLElement>(
            '[data-gallery-card][data-focused] [role="button"]',
          )?.focus({ preventScroll: true });
        }
        setFocusedId(null);
        resetDismissOffset();
      }}
      style={{
        "--gallery-card-width": `${cardWidth}px`,
        "--gallery-close-space": `${CLOSE_BUTTON_SPACE}px`,
      } as CSSProperties}
    >
      <header className={styles.header}>
        <h1 className={visuallyHiddenClassName}>{t("ui.gallery.title")}</h1>
        <div className={styles.filters}>
          <div
            className={`${buttonStyles.button} ${styles.search}`}
            data-size="medium"
            data-variant="secondary"
          >
            <MagnifyingGlassIcon aria-hidden weight="bold" />
            <input
              ref={searchInput}
              type="search"
              value={query}
              placeholder={t("ui.gallery.search")}
              aria-label={t("ui.gallery.search")}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query ? (
              <SolidButton
                size="small"
                variant="soft"
                className={styles.clearSearch}
                aria-label={t("ui.gallery.clearSearch")}
                iconLeft={<XIcon weight="bold" />}
                onClick={() => {
                  setQuery("");
                  searchInput.current?.focus();
                }}
              />
            ) : null}
          </div>
          <QuestGalleryFilters
            games={gameOptions}
            view={view}
            onApply={applyFilters}
          />
        </div>
        <div className={styles.results}>
          <div className={styles.collectionProgress}>
            <span aria-hidden="true">{foundProgress}</span>
            <progress
              aria-label={t("ui.gallery.collectionProgress")}
              aria-valuetext={foundProgress}
              value={foundCount}
              max={Math.max(1, catalog.length)}
            />
          </div>
          {(hasActiveFilters || normalizedQuery) && (
            <span role="status">
              {t("ui.gallery.results", { count: items.length })}
            </span>
          )}
          <SolidButton
            size="small"
            variant="soft"
            disabled={!hasActiveFilters}
            onClick={() =>
              changeFilters({
                filter: "all",
                questSource: "all",
                rarity: "all",
                moodIds: [],
                genreIds: [],
                connectionModeIds: [],
                playStyleIds: [],
                typeIds: [],
                gameId: null,
                tagIds: [],
              })
            }
          >
            {t("ui.gallery.clearFilters")}
          </SolidButton>
        </div>
      </header>
      <BottomCloseButton
        data-initial-focus
        label={t("ui.gallery.close")}
        onClick={() => {
          setFocusedId(null);
          onClose();
        }}
      />
      <div
        className={styles.viewport}
        ref={viewport}
        style={{
          touchAction: "pan-y",
        }}
        tabIndex={0}
        aria-label={t("ui.gallery.browse")}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ")
            suppressClick.current = false;
          if (
            !focusedId &&
            ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
          ) {
            event.preventDefault();
            stopFilterScroll();
            position.set(
              event.key === "Home"
                ? 0
                : event.key === "End"
                  ? maxPosition
                  : Math.max(
                      0,
                      Math.min(
                        maxPosition,
                        position.get() +
                          (event.key === "ArrowLeft" ? -step : step),
                      ),
                    ),
            );
          }
        }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          stopFilterScroll();
          stopDismissAnimation();
          stopPositionAnimation();
          if (wheelMomentumRef.current.timeout !== null) {
            window.clearTimeout(wheelMomentumRef.current.timeout);
            wheelMomentumRef.current.timeout = null;
          }

          suppressClick.current = false;

          const target = event.target instanceof Element ? event.target : null;

          const focusedCard = target?.closest('[data-focused="true"]');

          if (focusedId && focusedCard) {
            suppressClick.current = true;
            drag.current = null;

            setFocusedId(null);
            resetDismissOffset();

            return;
          }

          drag.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            position: position.get(),
            lastX: event.clientX,
            lastAt: performance.now(),
            velocityX: 0,
            moved: false,
            axis: null,
            dismissing: Boolean(focusedId && focusedCard),
          };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start || start.id !== event.pointerId) return;

          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          const distance = Math.hypot(dx, dy);
          const now = performance.now();
          const elapsed = Math.max(1, now - start.lastAt);
          start.velocityX = (event.clientX - start.lastX) / elapsed;
          start.lastX = event.clientX;
          start.lastAt = now;

          if (start.dismissing) {
            if (!start.axis && distance >= DRAG_SLOP) {
              start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
              start.moved = true;
            }
            if (start.axis !== "x") return;

            suppressClick.current = true;

            if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
              event.currentTarget.setPointerCapture(event.pointerId);
            }

            dismissX.set(dx);
            dismissY.set(0);

            return;
          }

          // A focused card is open, but the pointer started somewhere else.
          // Do not steal that gesture from native scrolling / the drawer.
          if (focusedId) return;

          if (!start.axis && distance >= DRAG_SLOP) {
            start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
            start.moved = true;

            if (start.axis === "x") {
              suppressClick.current = true;
            }
          }

          if (start.axis !== "x") return;

          if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.setPointerCapture(event.pointerId);
          }

          position.set(clampPosition(start.position - dx));
        }}
        onPointerUp={(event) => {
          const start = drag.current;
          drag.current = null;

          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }

          if (!start) return;

          if (start.dismissing) {
            const dx = dismissX.get();
            if (
              start.axis === "x" &&
              (Math.abs(dx) >= FOCUS_SWIPE_DISTANCE ||
                Math.abs(start.velocityX) >= FOCUS_SWIPE_VELOCITY)
            ) {
              const nextIndex = Math.max(
                0,
                Math.min(items.length - 1, focusedIndex + (dx < 0 ? 1 : -1)),
              );
              setFocusedId(items[nextIndex]?.id ?? null);
            }
            resetDismissOffset();
          } else if (start.axis === "x") {
            continueWithMomentum(-start.velocityX);
          }
        }}
        onPointerCancel={() => {
          drag.current = null;
          suppressClick.current = true;
          resetDismissOffset();
        }}
      >
        <AnimatePresence
          initial={Boolean(returnPose)}
          propagate={renderedItems.length > 0}
          custom={isPresent ? "filter" : "screen"}
        >
          {renderedItems.map(({ quest, index }) => (
            <GalleryCard
              key={quest.id}
              quest={quest}
              offerId={galleryQuestOfferId(quest, progress[quest.id])}
              layoutSessionId={layoutSessionId}
              selected={selectedId === quest.id}
              selecting={selectedId !== null}
              returnPose={
                galleryQuestOfferId(quest, progress[quest.id]) === returningQuestId
                  ? returnPose
                  : undefined
              }
              returning={returning}
              filtering={filtering}
              index={index}
              position={position}
              dismissY={dismissY}
              dismissX={dismissX}
              width={width}
              cardWidth={cardWidth}
              step={step}
              focusedIndex={focusedIndex}
              desktop={desktop}
              progress={progress[quest.id]}
              completed={(counts[quest.id] ?? 0) > 0}
              blacklisted={blacklistedQuestIds.includes(quest.id)}
              reduceMotion={reduceMotion}
              onActivate={() => focus(quest.id)}
            />
          ))}
        </AnimatePresence>
        {!items.length && (
          <div className={styles.empty}>
            <InfoText>{t("ui.gallery.empty")}</InfoText>
          </div>
        )}
      </div>
      {desktop && (
        <AnimatePresence initial={false}>
          {focusedQuest && (
            <motion.aside
              key={focusedQuest.id}
              className={styles.infoPanel}
              data-gallery-details
              initial={{ opacity: 0, x: reduceMotion ? 0 : 16 }}
              animate={{ opacity: selectedId ? 0 : 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : 10 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            >
              {info}
            </motion.aside>
          )}
        </AnimatePresence>
      )}
      <div ref={setDetailsContainer} />
      {!desktop && isPresent && detailsContainer && (
        <Drawer.Root
          open={isPresent && selectedId === null && Boolean(focusedQuest)}
          onOpenChange={(open) => {
            if (!isPresent || selectedId || returning) return;
            if (!open) {
              setFocusedId(null);
              resetDismissOffset();
            }
          }}
          closeThreshold={0.2}
          modal={false}
          snapPoints={INFO_SNAP_POINTS}
          activeSnapPoint={snapPoint}
          setActiveSnapPoint={setSnapPoint}
          snapToSequentialPoint
          shouldScaleBackground={false}
        >
          <Drawer.Portal container={detailsContainer}>
            <Drawer.Content
              className={styles.mobileInfo}
              data-gallery-details
              inert={returning || !isPresent || selectedId !== null}
              aria-describedby="gallery-info-description"
              onOpenAutoFocus={(event) => {
                if (!(event.target instanceof HTMLElement) || event.target.closest("[inert]")) return;
                const trigger = document.activeElement;
                detailsTrigger.current = trigger instanceof HTMLElement
                  && trigger.matches(":focus-visible") && trigger.closest("[data-gallery-card]")
                  ? trigger : null;
                if (!detailsTrigger.current) return;
                focusScopeStart(event.target);
              }}
              onCloseAutoFocus={(event) => {
                const trigger = detailsTrigger.current;
                detailsTrigger.current = null;
                if (document.activeElement !== document.body || !trigger?.isConnected) return;
                event.preventDefault();
                trigger.focus({ preventScroll: true });
              }}
            >
              <Drawer.Handle />
              <Drawer.Title className={visuallyHiddenClassName}>
                {progress[focusedId ?? ""]
                  ? focusedQuest?.name
                  : t("ui.gallery.unknown")}
              </Drawer.Title>
              <Drawer.Description
                id="gallery-info-description"
                className={visuallyHiddenClassName}
              >
                {t("ui.gallery.details")}
              </Drawer.Description>
              <div className={styles.mobileInfoBody}>{info}</div>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      )}
    </section>
  );
}

function GalleryCard({
  quest,
  offerId,
  layoutSessionId,
  selected,
  selecting,
  returnPose,
  returning,
  filtering,
  index,
  position,
  dismissY,
  dismissX,
  width,
  cardWidth,
  step,
  focusedIndex,
  desktop,
  progress,
  completed,
  blacklisted,
  reduceMotion,
  onActivate,
}: {
  quest: Quest;
  offerId: string;
  layoutSessionId: string;
  selected: boolean;
  selecting: boolean;
  returnPose?: CardReturnPose;
  returning: boolean;
  filtering: MotionValue<boolean>;
  index: number;
  position: MotionValue<number>;
  dismissY: MotionValue<number>;
  dismissX: MotionValue<number>;
  width: number;
  cardWidth: number;
  step: number;
  focusedIndex: number;
  desktop: boolean;
  progress?: QuestProgress;
  completed: boolean;
  blacklisted: boolean;
  reduceMotion: boolean;
  onActivate: () => void;
}) {
  const { t } = useTranslation();
  const isPresent = useIsPresent();
  const focused = index === focusedIndex;
  const slotPosition = useMotionValue(index * step);
  useLayoutEffect(() => {
    if (reduceMotion) {
      slotPosition.jump(index * step);
      return;
    }
    const controls = animate(slotPosition, index * step, {
      type: "spring",
      stiffness: 330,
      damping: 32,
      mass: 0.7,
    });
    return () => controls.stop();
  }, [index, reduceMotion, slotPosition, step]);
  const browseTarget = useTransform(
    () => 32 + slotPosition.get() - position.get(),
  );

  const scrollVelocity = useVelocity(position);

  const trailTarget = useTransform(() => {
    const currentPosition = position.get();
    const velocity = scrollVelocity.get();

    if (filtering.get() || Math.abs(velocity) < 20) return 0;

    const currentSlot = currentPosition / step;
    const visibleSlots = width / step + 1;

    const depth =
      velocity >= 0 ? index - currentSlot : currentSlot + visibleSlots - index;

    const clampedDepth = Math.max(0, Math.min(5, depth));

    return Math.max(-110, Math.min(110, velocity * 0.0065 * clampedDepth));
  });

  const trail = useSpring(trailTarget, {
    stiffness: 850,
    damping: 60,
    mass: 0.22,
  });

  const browseX = useTransform(() => browseTarget.get() + trail.get());

  const focusedPosition = focused
    ? desktop
      ? width / 2 - cardWidth * 0.8
      : (width - cardWidth) / 2
    : index < focusedIndex
      ? -cardWidth * 0.7 - (focusedIndex - index - 1) * step
      : width - cardWidth * 0.25 + (index - focusedIndex - 1) * step;
  const focusOffsetTarget = useMotionValue(
    focusedIndex < 0
      ? 0
      : focusedPosition - (32 + index * step - position.get()),
  );

  useLayoutEffect(() => {
    if (focusedIndex < 0) {
      focusOffsetTarget.set(0);
      return;
    }

    const browsePosition = 32 + index * step - position.get();

    focusOffsetTarget.set(focusedPosition - browsePosition);
  }, [focusOffsetTarget, focusedIndex, focusedPosition, index, position, step]);

  const focusOffset = useSpring(focusOffsetTarget, {
    stiffness: 520,
    damping: 40,
    mass: 0.55,
  });

  const x = useTransform(() => {
    return (
      browseX.get() +
      (reduceMotion ? focusOffsetTarget.get() : focusOffset.get())
    );
  });

  const wasFocused = useRef(false);

  if (focused) {
    wasFocused.current = true;
  } else if (focusedIndex >= 0) {
    wasFocused.current = false;
  }

  const ownsDismissOffset = focused || (focusedIndex < 0 && wasFocused.current);

  const draggedX = useTransform(() => {
    return x.get() + (ownsDismissOffset ? dismissX.get() : 0);
  });

  const draggedY = useTransform(() => {
    return ownsDismissOffset ? dismissY.get() : 0;
  });

  const visible = useTransform(x, (value): "visible" | "hidden" =>
    value > -cardWidth * 1.5 && value < width + cardWidth
      ? "visible"
      : "hidden",
  );
  // Removed cards finish fading from their last position while the remaining slots move.
  const departureRef = useRef<{
    x: number;
    y: number;
    visibility: "visible" | "hidden";
  } | null>(null);
  if (isPresent) {
    departureRef.current = null;
  } else if (!departureRef.current) {
    departureRef.current = {
      x: draggedX.get(),
      y: draggedY.get(),
      visibility: visible.get(),
    };
  }

  return (
    <motion.div
      className={`${cardStyles.questCardFrame} ${styles.card}`}
      data-gallery-card
      data-selected={selected || undefined}
      data-focused={focused || undefined}
      data-completed={completed || undefined}
      inert={!isPresent}
      style={{
        ...getMoodAccentStyle(quest.mood.id),
        width: cardWidth,
        x: departureRef.current?.x ?? draggedX,
        y: departureRef.current?.y ?? draggedY,
        visibility: departureRef.current?.visibility ?? visible,
        zIndex: focused ? 3 : 1,
        ...(!progress
          ? { "--accent": "#89898e", "--accent-rgb": "137 137 142" }
          : {}),
      }}
    >
      <motion.div
        className={styles.cardPresence}
        initial={
          reduceMotion || returnPose
            ? false
            : { opacity: 0, y: 10, scale: 0.985 }
        }
        animate={{ opacity: selecting && !selected ? 0 : 1, y: 0, scale: 1 }}
        exit="filterExit"
        variants={{
          filterExit: (reason: "filter" | "screen") => ({
            opacity: reason === "screen" && selected ? 1 : 0,
            y: reduceMotion || reason === "screen" ? 0 : 12,
            scale: reduceMotion || reason === "screen" ? 1 : 0.985,
          }),
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.26,
          ease: SELECTION_HANDOFF_EASE,
        }}
      >
        <motion.div
          className={styles.cardProjection}
          layoutId={questCardLayoutId(
            layoutSessionId,
            offerId,
          )}
          layoutCrossfade={false}
          initial={false}
          data-selected={selected || undefined}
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
            className={styles.cardDisplay}
            initial={
              reduceMotion || !returnPose
                ? false
                : { scale: returnPose.scale, rotate: returnPose.rotate }
            }
            animate={{
              scale: 1,
              rotate: focused ? -2 : [-4, 4, -3, 3][index % 4],
            }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : returnPose
                  ? CARD_RETURN_TRANSITION
                  : { duration: 0.24 }
            }
          >
            <motion.div
              className={styles.cardSurface}
              initial={reduceMotion || !returnPose ? false : returnPose.surface}
              animate={{ y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
              transition={
                reduceMotion ? { duration: 0 } : CARD_RETURN_TRANSITION
              }
            >
              <InteractiveQuestCard
                label={[
                  progress ? quest.name : t("ui.gallery.unknown"),
                  progress && quest.rarity === "special" ? t("ui.gallery.special") : null,
                  blacklisted ? t("ui.gallery.excludedQuest") : null,
                ].filter(Boolean).join(" · ")}
                onActivate={onActivate}
                reduceMotion={reduceMotion}
                hoverEnabled={!returning && !selected}
                disabled={returning || selected}
                showBack={false}
              >
                <QuestCard
                  className={styles.questSurface}
                  rarity={quest.rarity}
                  repeatability={QUEST_CORES_BY_ID[quest.id]?.repeatability ?? quest.repeatability}
                  unknown={!progress}
                  completed={completed}
                  favorite={progress?.favorite ?? false}
                  bestTimeMs={progress?.bestTimeMs}
                  experience={quest.experience}
                  game={quest.game}
                  type={quest.type}
                  durationPresentation="estimate"
                  minimumDurationMinutes={quest.minimumDurationMinutes}
                  suggestedDurationMinutes={quest.suggestedDurationMinutes}
                  maximumDurationMinutes={quest.maximumDurationMinutes}
                  moodTitle={quest.mood.title}
                  name={quest.name}
                  objective={quest.objective}
                  showWordmarkLogo={focused}
                >
                  {completed && progress?.coin && (
                    <span className={styles.collectibleCoin} role="img"
                      aria-label={t(`ui.session.coins.${progress.coin}`)} title={t(`ui.session.coins.${progress.coin}`)}>
                      <QuestCoin variant={progress.coin} />
                    </span>
                  )}
                  {blacklisted && (
                    <span className={styles.hiddenMarker} role="img" aria-label={t("ui.gallery.excludedQuest")}>
                      <EyeSlashIcon weight="bold" aria-hidden="true" />
                    </span>
                  )}
                </QuestCard>
              </InteractiveQuestCard>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function QuestInfo({
  quest,
  progress,
  count,
  reduceMotion,
  active,
  blacklisted,
  offerAvailable,
  onBlacklist,
  onFavorite,
  onRepeat,
}: {
  quest: Quest;
  progress?: QuestProgress;
  count: number;
  reduceMotion: boolean;
  active: boolean;
  blacklisted: boolean;
  offerAvailable: boolean;
  onBlacklist: () => void;
  onFavorite: () => void;
  onRepeat: () => void;
}) {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const canPlay = offerAvailable && !active && !blacklisted;
  const definition = QUEST_CORES_BY_ID[quest.id] ?? quest;
  const once = definition.repeatability === "one-time";
  const completed = count > 0;
  const coin = progress?.coin ?? questCoinVariant(definition);
  const placeholderIllustration = progress ? unfinishedIllustration : unknownIllustration;

  const [coinTurn, setCoinTurn] = useState({ reverse: false, turning: false });
  const turning = coinTurn.turning && !reduceMotion;

  useEffect(() => {
    if (completed) preloadQuestCoinReverse(coin);
  }, [coin, completed]);

  useEffect(() => {
    if (!coinTurn.turning) return;
    // A rapid double press can settle before the browser starts a transition.
    const timeout = window.setTimeout(
      () => setCoinTurn((current) => ({ ...current, turning: false })),
      reduceMotion ? 0 : COIN_TURN_MS + 60,
    );
    return () => window.clearTimeout(timeout);
  }, [coinTurn, reduceMotion]);
  const time = (ms: number) => {
    const minutes = Math.floor(ms / 60_000);
    return minutes >= 60
      ? t("ui.profile.timePlayedHours", {
          hours: Math.floor(minutes / 60),
          minutes: minutes % 60,
        })
      : t("ui.profile.timePlayedMinutes", { minutes });
  };
  return (
    <div className={styles.info}>
      {completed && <InfoText completed>{t("ui.gallery.questCompleted")}</InfoText>}
      <div className={styles.actions}>
        <QuestFavoriteButton
          disabled={!progress}
          favorite={progress?.favorite ?? false}
          onToggle={onFavorite}
        />
        {completed && once && (
          <span className={styles.oneTimeLabel}>{t("ui.session.oneTime")}</span>
        )}
        {completed && !once && (
          <SolidButton size="medium" variant="highlighted" disabled={!canPlay} onClick={onRepeat}>
            {t("ui.gallery.repeat")}
          </SolidButton>
        )}
      </div>
      {blacklisted ? (
        <SolidButton size="medium" variant="soft" onClick={onBlacklist}>
          {t("ui.gallery.allowQuest")}
        </SolidButton>
      ) : (
        <Tooltip content={t("ui.gallery.excludeTooltip")}>
          <SolidButton size="medium" variant="danger" disabled={!progress} onClick={onBlacklist}>
            {t("ui.gallery.excludeQuest")}
          </SolidButton>
        </Tooltip>
      )}
      {active && <InfoText>{t("ui.gallery.activeQuest")}</InfoText>}
      <div className={styles.infoData}>
        {!completed && (
          <div className={styles.statusData}>
            <p>
              {t(progress ? "ui.gallery.unfinishedDescription" : "ui.gallery.unknownCard")}
            </p>
            <SolidButton size="medium" variant="highlighted" disabled={!canPlay} onClick={onRepeat}>
              {t("ui.gallery.start")}
            </SolidButton>
          </div>
        )}
        {completed && progress && (
          <dl className={styles.metrics}>
            <Metric label={t("ui.profile.timePlayed")}>
              {time(progress.totalPlayedMs)}
            </Metric>
            {!once && (
              <Metric label={t("ui.gallery.repeated")}>{Math.max(0, count - 1)}×</Metric>
            )}
            <Metric label={t("ui.gallery.lastPlayed")}>
              {progress.lastCompletion
                ? new Intl.DateTimeFormat(language, {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  }).format(progress.lastCompletion.completedAt)
                : "—"}
            </Metric>
            <Metric label={t("ui.gallery.longest")}>
              {time(progress.longestSessionMs)}
            </Metric>
            {progress.bestTimeMs != null && (
              <Metric label={t("ui.gallery.personalBest")}>
                {formatRunningDuration(progress.bestTimeMs)}
              </Metric>
            )}
          </dl>
        )}
        <div className={styles.trophy}>
          {completed ? (
            <button
              type="button"
              className={`${styles.trophyCoin} ${styles.trophyFlip}`}
              aria-label={t("ui.gallery.flipCoin", { coin: t(`ui.session.coins.${coin}`) })}
              aria-pressed={coinTurn.reverse}
              data-vaul-no-drag
              onClick={() => setCoinTurn((current) => ({
                reverse: !current.reverse,
                turning: !reduceMotion,
              }))}
            >
              <span
                className={styles.trophyTurn}
                data-reverse={coinTurn.reverse || undefined}
                style={{ transitionDuration: reduceMotion ? "0ms" : `${COIN_TURN_MS}ms` }}
                onTransitionEnd={(event) => {
                  if (event.target === event.currentTarget && event.propertyName === "transform") {
                    setCoinTurn((current) => ({ ...current, turning: false }));
                  }
                }}
              >
                <QuestCoin variant={coin} depth showRim={turning} />
              </span>
            </button>
          ) : (
            <span className={styles.trophyCoin} data-unearned>
              <QuestCoin faceImage={placeholderIllustration} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
