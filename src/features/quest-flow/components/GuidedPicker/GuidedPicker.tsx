import { useCallback, useMemo, useRef, useState, type KeyboardEventHandler, type MouseEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";
import { sortGamesByName } from "../../../../data/games/sort";
import type { GameCapabilityId } from "../../../../data/gameTypes";
import { normalizeLanguage } from "../../../../localization/i18n";
import type { LibraryGame } from "../../../../domain/library/model";
import type { GameSelection, PlaySession } from "../../../../domain/quest/model";
import { exactLibraryGames } from "../../../../domain/quest/rules";
import { browseGames, guidePath, type Guide, type GuideChoice } from "../../../../domain/quest/guidance";
import { FilterChoiceGroup } from "../../../../shared/ui/FilterChoiceGroup/FilterChoiceGroup";
import { SearchField } from "../../../../shared/ui/SearchControls/SearchControls";
import { SolidButton } from "../../../../shared/ui/SolidButton/SolidButton";
import layout from "../../QuestFlowLayout.module.css";
import { ArcDeck, type ArcDeckItem } from "../ArcDeck/ArcDeck";
import { GameSelectionStep, gamePickerItemId } from "../GameSelectionStep/GameSelectionStep";
import { controlFade } from "../SelectionLayer/selectionMotion";
import { SelectionLayer } from "../SelectionLayer/SelectionLayer";
import { activities, cards, groups, prompts } from "./choices";
import styles from "./GuidedPicker.module.css";

type Step = keyof typeof prompts;
type Props = {
  children: (onBack: (event: MouseEvent<HTMLButtonElement>) => void) => ReactNode;
  animateInitial: boolean;
  games: readonly LibraryGame[];
  session: PlaySession | null;
  selectedGame?: LibraryGame;
  ready: boolean;
  disabled: boolean;
  hideSteps: boolean;
  reduceMotion: boolean;
  onDeal: (guide: Guide, game?: GameSelection) => boolean;
  onEdit: () => boolean;
  onRandom: () => boolean;
};

const VISIBLE_ACTIVITIES = 9;
const catalog = exactLibraryGames(browseGames);
const gameKey = (game: LibraryGame) => gamePickerItemId(game.id, game.installmentId);

export function GuidedPicker({
  children, animateInitial, games, session, selectedGame, ready, disabled, hideSteps, reduceMotion, onDeal, onEdit, onRandom,
}: Props) {
  const { i18n, t } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const de = language === "de";
  const lang = de ? 1 : 0;
  const [step, setStep] = useState<Step>("home");
  const [initialChoice, setInitialChoice] = useState<GuideChoice>();
  const [initialGame, setInitialGame] = useState<string>();
  const [query, setQuery] = useState("");
  const [caps, setCaps] = useState<GameCapabilityId[]>([]);
  const [expanded, setExpanded] = useState(false);
  const focusSource = useRef<Element | null>(null);
  const guide = session?.guide;
  const path = ready ? guide && guidePath(guide.choice) : step === "custom" ? "game" : step;
  const showSummary = ready && Boolean(path && path !== "home");
  const name = query.trim() || (de ? "dein Spiel" : "your game");
  const gamesForPicker = useMemo(() => {
    if (step !== "game") return [];
    const saved = exactLibraryGames(games);
    const savedIds = new Set(saved.map(gameKey));
    const search = query.trim().toLocaleLowerCase(language);
    return [
      ...sortGamesByName(saved, language, (game) => game.name),
      ...sortGamesByName(catalog.filter((game) => !savedIds.has(gameKey(game))), language, (game) => game.name),
    ].filter((game) => game.name.toLocaleLowerCase(language).includes(search));
  }, [games, language, query, step]);

  const focusPage = useCallback((root: HTMLDivElement | null) => {
    if (!root) return;
    const source = focusSource.current;
    focusSource.current = null;
    if (!source || (document.activeElement !== source && document.activeElement !== document.body)) return;
    root.querySelector<HTMLElement>("[data-main-focus]:not([inert] *)")?.focus({ preventScroll: true });
  }, []);

  function change(next: Step, keyboard: boolean) {
    if (ready && !onEdit()) return false;
    focusSource.current = keyboard ? document.activeElement : null;
    setInitialChoice(next === "home" && path !== "home" ? path
      : guide?.choice !== next ? guide?.choice
      : undefined);
    setInitialGame(next === "game" && selectedGame ? gameKey(selectedGame) : undefined);
    if (next === "home") {
      setQuery("");
      setCaps([]);
      setExpanded(false);
    } else if (ready && guide?.temporary) {
      const temporary = guide.temporary;
      setQuery(temporary.name === "your game" || temporary.name === "dein Spiel" ? "" : temporary.name);
      setCaps(temporary.capabilities);
      setExpanded(activities.slice(VISIBLE_ACTIVITIES).some(([id]) => temporary.capabilities.includes(id)));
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
    setCaps([]);
    setExpanded(false);
    return true;
  }

  function random(event: MouseEvent<HTMLButtonElement>) {
    if (onRandom()) focusSource.current = event.detail === 0 ? document.activeElement : null;
  }

  function moodItem(id: GuideChoice): ArcDeckItem<GuideChoice> {
    const { art, title, subtitle } = cards[id];
    return { id, moodId: art, title: title[lang], subtitle: subtitle[lang] };
  }

  const fade = controlFade(reduceMotion);
  const stepFade = { ...fade, animate: { opacity: hideSteps ? 0 : 1 } };

  function stepLink(title: string, next: Step, label: string) {
    return (
      <motion.button {...stepFade} type="button" className={`${layout.quietAction} ${styles.stepLink}`}
        aria-label={label}
        title={title} disabled={disabled}
        onClick={(event) => change(next, event.detail === 0)}>
        <span>{title}</span>
      </motion.button>
    );
  }

  function backButton() {
    return (
      <SolidButton variant="ghost" size="medium" iconLeft={<CaretLeftIcon weight="bold" />}
        disabled={disabled}
        onClick={(event) => change(step === "custom" ? "game" : "home", event.detail === 0)}>
        {de ? "Zurück" : "Back"}
      </SolidButton>
    );
  }

  const prompt = prompts[step][lang];
  const directionLabel = guide && (guide.choice === path
    ? (de ? "Richtung ändern" : "Change direction")
    : moodItem(guide.choice).title);
  const gameLabel = selectedGame?.name ?? guide?.temporary?.name;
  const changeGameLabel = de ? "Spiel ändern" : "Change game";
  const decideLabel = de ? "Entscheide für mich" : "You decide";
  const alternativeLabel = query.trim()
    ? (de ? "Flexible Quests nutzen" : "Use flexible quests")
    : (de ? "Anderes Spiel" : "Another game");

  return (
    <AnimatePresence initial={animateInitial}>
      <PickerPage key={ready ? "quests" : step} focusPage={focusPage} onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented || ready || step === "home") return;
        if (step === "game" && event.target instanceof HTMLInputElement && query) return;
        event.preventDefault();
        change(step === "custom" ? "game" : "home", true);
      }}>
        {showSummary && path && path !== "home" && (
          <StepNav key="steps" label={de ? "Auswahl ändern" : "Edit choices"}
            disabled={disabled} hidden={hideSteps}>
            {ready && path !== "game" && directionLabel && stepLink(directionLabel, path,
              guide?.choice === path ? directionLabel
                : de ? `Richtung ändern: ${directionLabel}` : `Change direction: ${directionLabel}`,
            )}
            {ready && path === "game" && stepLink(gameLabel ?? changeGameLabel, "game",
              gameLabel ? `${changeGameLabel}: ${gameLabel}` : changeGameLabel,
            )}
            {ready && guide?.temporary && stepLink(
              de ? "Aktivitäten" : "Activities", "custom", de ? "Aktivitäten ändern" : "Change activities",
            )}
          </StepNav>
        )}
        {ready ? children((event) => change("home", event.detail === 0)) : (
          <SelectionLayer
            key={step}
            className={[layout.selectionScreen, showSummary && layout.selectionWithSteps,
              step === "game" && styles.gameScreen, step === "custom" && styles.activityScreen,
              step !== "game" && step !== "custom" && styles.choiceScreen].filter(Boolean).join(" ")}
            picker
            hidden={disabled}
          >
            {(layerPresent) => (
              <>
                <header className={step === "game" ? `${layout.selectionHeader} ${styles.gameHeader}` : layout.selectionHeader}>
                  <motion.h2 {...fade}>{prompt}</motion.h2>
                  {step === "game" && (
                    <motion.div {...fade} className={styles.search}>
                      <SearchField mainFocus value={query} onChange={(value) => {
                        setQuery(value.slice(0, 80));
                        setCaps([]);
                        setExpanded(false);
                      }} label={de ? "Spiel suchen oder eingeben" : "Search or type any game"}
                        clearLabel={de ? "Löschen" : "Clear"} />
                    </motion.div>
                  )}
                </header>
                {step === "game" ? (
                  <>
                    <motion.div {...fade} className={styles.gameResults}>
                      {gamesForPicker.length ? (
                        <GameSelectionStep games={gamesForPicker} initialItemId={initialGame}
                          layerPresent={layerPresent && !disabled}
                          query={query} reduceMotion={reduceMotion}
                          onSelect={(game, keyboard) => deal({ choice: "game" }, keyboard, game)} />
                      ) : (
                        <motion.p {...fade} className={styles.noGames} role="status">{de ? "Kein Spiel gefunden." : "No matching games."}</motion.p>
                      )}
                    </motion.div>
                    <motion.div {...fade} className={styles.gameFooter}>
                      {backButton()}
                      <SolidButton variant="secondary" size="medium" iconRight={<CaretRightIcon weight="bold" />}
                        onClick={(event) => change("custom", event.detail === 0)}>
                        {alternativeLabel}
                      </SolidButton>
                    </motion.div>
                  </>
                ) : step === "custom" ? (
                  <>
                    <motion.div {...fade} className={styles.activityList}>
                      <FilterChoiceGroup className={styles.activities} label={prompt} mainFocus mode="toggle"
                        choices={activities.slice(0, expanded ? activities.length : VISIBLE_ACTIVITIES)
                          .map(([id, en, german]) => ({ id, label: de ? german : en, selected: caps.includes(id) }))}
                        onChange={(id) => setCaps((current) => current.includes(id)
                          ? current.filter((entry) => entry !== id) : [...current, id])} />
                      {!expanded && <SolidButton onClick={(event) => {
                        if (event.detail === 0) {
                          event.currentTarget.parentElement?.querySelector<HTMLElement>("[data-main-focus]")?.focus();
                        }
                        setExpanded(true);
                      }}>{de ? "Mehr" : "More"}</SolidButton>}
                    </motion.div>
                    <motion.div {...fade} className={`${layout.pickerToggle} ${styles.bottomActions}`}>
                      {backButton()}
                      <SolidButton variant="primary" size="medium" disabled={!caps.length}
                        onClick={(event) => deal({ choice: "game", temporary: { name, capabilities: caps } }, event.detail === 0)}>
                        {de ? "Quests zeigen" : "Show quests"}
                      </SolidButton>
                    </motion.div>
                  </>
                ) : (
                  <>
                    <ArcDeck items={groups[step].map(moodItem)} initialItemId={initialChoice}
                      label={prompt} layerPresent={layerPresent && !disabled}
                      reduceMotion={reduceMotion}
                      onSelect={(id, keyboard) => step === "home" ? change(guidePath(id), keyboard) : deal({ choice: id }, keyboard)} />
                    <motion.div {...fade} className={`${layout.pickerToggle} ${styles.bottomActions}`}>
                      {step !== "home" && backButton()}
                      {step === "home" ? (
                        <SolidButton variant="shimmerBlue" size="medium" onClick={random}>
                          {t("ui.session.random")}
                        </SolidButton>
                      ) : (
                        <SolidButton variant="soft" size="medium" onClick={(event) => deal({ choice: step }, event.detail === 0)}>
                          {decideLabel}
                        </SolidButton>
                      )}
                    </motion.div>
                  </>
                )}
              </>
            )}
          </SelectionLayer>
        )}
      </PickerPage>
    </AnimatePresence>
  );
}

function PickerPage({ children, focusPage, onKeyDown }: {
  children: ReactNode;
  focusPage: (root: HTMLDivElement | null) => void;
  onKeyDown: KeyboardEventHandler<HTMLDivElement>;
}) {
  const present = useIsPresent();
  return <div ref={present ? focusPage : null} inert={!present} onKeyDown={onKeyDown}>{children}</div>;
}

function StepNav({ label, children, disabled, hidden }: {
  label: string;
  children: ReactNode;
  disabled: boolean;
  hidden: boolean;
}) {
  const present = useIsPresent();
  return (
    <nav className={styles.steps} aria-label={label} inert={!present || disabled || hidden}>
      {children}
    </nav>
  );
}
