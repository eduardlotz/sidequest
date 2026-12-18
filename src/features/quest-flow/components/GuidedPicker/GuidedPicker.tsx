import { useCallback, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEventHandler, type MouseEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";
import { sortGamesByName } from "../../../../data/games/sort";
import type { GameGenreId } from "../../../../data/gameGenres";
import type { GameCapabilityId } from "../../../../data/gameTypes";
import { playSound } from "../../../../lib/sound";
import { normalizeLanguage } from "../../../../localization/i18n";
import type { LibraryGame } from "../../../../domain/library/model";
import type { GameSelection, PlaySession } from "../../../../domain/quest/model";
import { exactLibraryGames } from "../../../../domain/quest/rules";
import { browseGames, guidePath, type Guide, type GuideChoice, type GuidePath } from "../../../../domain/quest/guidance";
import { GameActivities } from "./GameActivities";
import { SearchField } from "../../../../shared/ui/SearchControls/SearchControls";
import { LIBRARY_LAYOUT_SPRING, LIBRARY_SELECTION_SPRING } from "../../../../shared/motion/transitions";
import { SolidButton } from "../../../../shared/ui/SolidButton/SolidButton";
import layout from "../../QuestFlowLayout.module.css";
import { ArcDeck, type ArcDeckItem } from "../ArcDeck/ArcDeck";
import { GameSelectionStep, gamePickerItemId } from "../GameSelectionStep/GameSelectionStep";
import { controlFade } from "../SelectionLayer/selectionMotion";
import { SelectionLayer } from "../SelectionLayer/SelectionLayer";
import { PickerStage } from "./PickerStage";
import { StarterGrid } from "./StarterGrid";
import { cards, groups, prompts } from "./choices";
import styles from "./GuidedPicker.module.css";

type Step = keyof typeof prompts;
type Props = {
  children: (actions: {
    sessionLabel?: string;
    sessionSticker?: string;
    onBack: (event: MouseEvent<HTMLButtonElement>) => void;
    onEditSession?: (event: MouseEvent<HTMLButtonElement>) => void;
  }) => ReactNode;
  animateInitial: boolean;
  games: readonly LibraryGame[];
  session: PlaySession | null;
  selectedGame?: LibraryGame;
  ready: boolean;
  disabled: boolean;
  reduceMotion: boolean;
  onDeal: (guide: Guide, game?: GameSelection) => boolean;
  onEdit: () => boolean;
  onRandom: () => boolean;
};

const catalog = exactLibraryGames(browseGames);
const gameKey = (game: LibraryGame) => gamePickerItemId(game.id, game.installmentId);

export function GuidedPicker({
  children, animateInitial, games, session, selectedGame, ready, disabled, reduceMotion, onDeal, onEdit, onRandom,
}: Props) {
  const { i18n, t } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const de = language === "de";
  const lang = de ? 1 : 0;
  const [step, setStep] = useState<Step>("home");
  const [initialChoice, setInitialChoice] = useState<GuideChoice>();
  const [initialGame, setInitialGame] = useState<string>();
  const [query, setQuery] = useState("");
  const [gameName, setGameName] = useState("");
  const [caps, setCaps] = useState<GameCapabilityId[]>([]);
  const [genres, setGenres] = useState<GameGenreId[]>([]);
  const pickerActionId = useId();
  const focusSource = useRef<Element | null>(null);
  const guide = session?.guide;
  const temporary = guide?.temporary;
  const selectedPath = step === "custom" ? "game" : step === "home" ? undefined : step;
  const path = ready ? guide && guidePath(guide.choice) : selectedPath;
  const name = gameName.trim();
  const sortedGames = useMemo(() => {
    const saved = exactLibraryGames(games);
    const savedIds = new Set(saved.map(gameKey));
    const combined = [...saved, ...catalog.filter(game => !savedIds.has(gameKey(game)))];
    return sortGamesByName(combined, language, game => game.name);
  }, [games, language]);
  const search = query.trim().toLocaleLowerCase(language);
  const gamesForPicker = step === "game" && search
    ? sortedGames.filter(game => game.name.toLocaleLowerCase(language).includes(search))
    : sortedGames;

  const focusPage = useCallback((root: HTMLDivElement | null) => {
    if (!root) return;
    const source = focusSource.current;
    focusSource.current = null;
    if (!source || (document.activeElement !== source && document.activeElement !== document.body)) return;
    root.querySelector<HTMLElement>("[data-main-focus]:not([inert] *)")?.focus({ preventScroll: true });
  }, []);

  function change(next: Step, keyboard: boolean) {
    if (ready && !onEdit()) return false;
    if (!ready && step !== next) {
      if (step === "home") playSound("moodSelect");
      else if (next === "home") playSound("moodBack");
    }
    focusSource.current = keyboard ? document.activeElement : null;
    setInitialChoice(next === "home" ? path : guide?.choice);
    setInitialGame(next === "game" && selectedGame ? gameKey(selectedGame) : undefined);
    setQuery("");
    if (next === "home") {
      setGameName("");
      setCaps([]);
      setGenres([]);
    } else if (ready && temporary) {
      setGameName(temporary.name);
      setCaps(temporary.capabilities);
      setGenres(temporary.genres ?? []);
    } else if (next === "custom" && query.trim() && query.trim() !== name) {
      setGameName(query.trim());
      if (name) {
        setCaps([]);
        setGenres([]);
      }
    }
    setStep(next);
    return true;
  }

  function deal(answer: Guide, keyboard: boolean, game?: GameSelection) {
    if (!onDeal(answer, game)) return false;
    focusSource.current = keyboard ? document.activeElement : null;
    setStep("home");
    setInitialChoice(undefined);
    setInitialGame(undefined);
    setQuery("");
    setGameName("");
    setCaps([]);
    setGenres([]);
    return true;
  }

  function random(event: MouseEvent<HTMLButtonElement>) {
    if (onRandom()) focusSource.current = event.detail === 0 ? document.activeElement : null;
  }

  function moodItem(id: GuidePath): ArcDeckItem<GuideChoice> {
    const { moodId, title, subtitle } = cards[id];
    return { id, moodId, title: title[lang], subtitle: subtitle[lang] };
  }

  const fade = controlFade(reduceMotion);
  const prompt = step === "custom" && name
    ? (de ? `Was kannst du in ${name} machen?` : `What can you do in ${name}?`)
    : prompts[step][lang];
  const sessionCard = guide && cards[guide.choice];
  const sessionLabel = guide?.choice === "game"
    ? (selectedGame?.name || temporary?.name || t("ui.library.customGame"))
    : sessionCard?.title[lang];
  const editStep = temporary ? "custom" : path;
  const decideLabel = de ? "Entscheide für mich" : "You decide";
  const alternativeLabel = query.trim()
    ? (de ? "Flexible Quests nutzen" : "Use flexible quests")
    : (de ? "Anderes Spiel" : "Another game");

  return (
    <AnimatePresence initial={animateInitial}>
      <PickerPage key={ready ? "quests" : "picker"} step={step} focusPage={focusPage} onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented || ready || step === "home") return;
        event.preventDefault();
        if (query) setQuery("");
        else change("home", true);
      }}>
        {ready ? children({
          sessionLabel,
          sessionSticker: sessionCard && "sticker" in sessionCard ? sessionCard.sticker : undefined,
          onBack: (event) => change("home", event.detail === 0),
          onEditSession: editStep ? (event) => change(editStep, event.detail === 0) : undefined,
        }) : (
          <SelectionLayer className={`${layout.selectionScreen} ${styles.stage}`} picker hidden={disabled}>
            {(layerPresent) => (
              <PickerStage step={step} prompt={prompt} reduceMotion={reduceMotion}
                deck={
                  <ArcDeck items={groups.home.map(moodItem)} initialItemId={selectedPath ?? initialChoice}
                    label={prompts.home[lang]} backLabel={selectedPath && t("ui.session.backToSelection")}
                    layerPresent={layerPresent && !disabled} reduceMotion={reduceMotion}
                    onSelect={(id, keyboard) => change(selectedPath ? "home" : guidePath(id), keyboard)} />
                }
                query={query}
                search={(step === "game" || step === "custom") && (
                  <div className={styles.search}>
                    <SearchField mainFocus value={query} onChange={value => setQuery(step === "game" ? value.slice(0, 80) : value)}
                      label={step === "custom" ? (de ? "Features suchen" : "Search features")
                        : (de ? "Spiel suchen oder eingeben" : "Search or type any game")}
                      clearLabel={de ? "Suche löschen" : "Clear search"} />
                  </div>
                )}
                footer={step === "home" ? (
                  <SolidButton variant="shimmerBlue" size="medium" onClick={random}>
                    {t("ui.session.random")}
                  </SolidButton>
                ) : step === "game" || step === "custom" ? (
                  <div className={styles.featureActions}>
                    <motion.div
                      layoutId={reduceMotion ? undefined : pickerActionId}
                      layout={reduceMotion ? false : "position"}
                      {...fade}
                      transition={{ ...fade.transition, layout: LIBRARY_LAYOUT_SPRING }}
                    >
                      {step === "game" ? (
                        <SolidButton variant="secondary" size="medium" iconRight={<CaretRightIcon weight="bold" />}
                          onClick={event => change("custom", event.detail === 0)}>
                          {alternativeLabel}
                        </SolidButton>
                      ) : (
                        <SolidButton variant="secondary" size="medium" iconLeft={<CaretLeftIcon weight="bold" />}
                          onClick={event => change("game", event.detail === 0)}>
                          {de ? "Kuratiertes Spiel wählen" : "Pick curated game"}
                        </SolidButton>
                      )}
                    </motion.div>
                    {step === "custom" && (
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.88, x: 18 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ ...LIBRARY_SELECTION_SPRING, delay: 0.16, opacity: { delay: 0.16, duration: 0.12 } }}
                        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.9, x: 16, transition: { duration: 0.11 } }}
                      >
                        <SolidButton variant="shimmerBlue" size="medium" disabled={!caps.length}
                          onClick={event => deal({ choice: "game", temporary: { name, capabilities: caps, genres } }, event.detail === 0)}>
                          {de ? "Quests zeigen" : "Show quests"}
                        </SolidButton>
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <SolidButton variant="soft" size="medium" onClick={(event) => deal({ choice: step }, event.detail === 0)}>
                    {decideLabel}
                  </SolidButton>
                )}>
                {step === "game" ? (
                  gamesForPicker.length ? (
                    <GameSelectionStep games={gamesForPicker} initialItemId={initialGame}
                      layerPresent={layerPresent && !disabled} reduceMotion={reduceMotion}
                      onSelect={(game, keyboard) => deal({ choice: "game" }, keyboard, game)} />
                  ) : (
                    <motion.p {...fade} className={styles.noGames} role="status">{de ? "Kein Spiel gefunden." : "No matching games."}</motion.p>
                  )
                ) : step === "custom" ? (
                  <div className={styles.activityList}>
                    <GameActivities language={language} query={query} capabilities={caps} genres={genres}
                      onCapabilities={setCaps} onGenres={setGenres} />
                  </div>
                ) : step !== "home" && (
                  <StarterGrid choices={groups[step]} initialChoice={initialChoice} lang={lang}
                    label={prompt} reduceMotion={reduceMotion}
                    onSelect={(id, keyboard) => deal({ choice: id }, keyboard)} />
                )}
              </PickerStage>
            )}
          </SelectionLayer>
        )}
      </PickerPage>
    </AnimatePresence>
  );
}

function PickerPage({ children, step, focusPage, onKeyDown }: {
  step: Step;
  children: ReactNode;
  focusPage: (root: HTMLDivElement | null) => void;
  onKeyDown: KeyboardEventHandler<HTMLDivElement>;
}) {
  const present = useIsPresent();
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (present) focusPage(root.current);
  }, [focusPage, present, step]);
  return <div ref={root} inert={!present} onKeyDown={onKeyDown}>{children}</div>;
}
