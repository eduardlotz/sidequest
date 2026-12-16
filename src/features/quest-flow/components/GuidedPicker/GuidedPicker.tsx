import { useCallback, useLayoutEffect, useMemo, useRef, useState, type KeyboardEventHandler, type MouseEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { CaretRightIcon } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";
import { sortGamesByName } from "../../../../data/games/sort";
import type { GameCapabilityId } from "../../../../data/gameTypes";
import { normalizeLanguage } from "../../../../localization/i18n";
import type { LibraryGame } from "../../../../domain/library/model";
import type { GameSelection, PlaySession } from "../../../../domain/quest/model";
import { exactLibraryGames } from "../../../../domain/quest/rules";
import { browseGames, guidePath, type Guide, type GuideChoice, type GuidePath } from "../../../../domain/quest/guidance";
import { FilterChoiceGroup } from "../../../../shared/ui/FilterChoiceGroup/FilterChoiceGroup";
import { SearchField } from "../../../../shared/ui/SearchControls/SearchControls";
import { SolidButton } from "../../../../shared/ui/SolidButton/SolidButton";
import layout from "../../QuestFlowLayout.module.css";
import { ArcDeck, type ArcDeckItem } from "../ArcDeck/ArcDeck";
import { GameSelectionStep, gamePickerItemId } from "../GameSelectionStep/GameSelectionStep";
import { controlFade } from "../SelectionLayer/selectionMotion";
import { SelectionLayer } from "../SelectionLayer/SelectionLayer";
import { PickerStage } from "./PickerStage";
import { StarterGrid } from "./StarterGrid";
import { activities, cards, groups, prompts } from "./choices";
import styles from "./GuidedPicker.module.css";

type Step = keyof typeof prompts;
type Props = {
  children: (actions: {
    sessionLabel?: string;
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

const VISIBLE_ACTIVITIES = 9;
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
  const [caps, setCaps] = useState<GameCapabilityId[]>([]);
  const [expanded, setExpanded] = useState(false);
  const focusSource = useRef<Element | null>(null);
  const guide = session?.guide;
  const selectedPath = step === "custom" ? "game" : step === "home" ? undefined : step;
  const path = ready ? guide && guidePath(guide.choice) : selectedPath;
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
    setInitialChoice(next === "home" ? path : guide?.choice);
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

  function moodItem(id: GuidePath): ArcDeckItem<GuideChoice> {
    const { moodId, title, subtitle } = cards[id];
    return { id, moodId, title: title[lang], subtitle: subtitle[lang] };
  }

  const fade = controlFade(reduceMotion);
  const previousStep = step === "custom" ? "game" : "home";
  const prompt = prompts[step][lang];
  const sessionLabel = guide?.choice === "game"
    ? selectedGame?.name ?? guide.temporary?.name ?? cards.game.title[lang]
    : guide && cards[guide.choice].title[lang];
  const editStep = guide?.temporary ? "custom" : path;
  const decideLabel = de ? "Entscheide für mich" : "You decide";
  const alternativeLabel = query.trim()
    ? (de ? "Flexible Quests nutzen" : "Use flexible quests")
    : (de ? "Anderes Spiel" : "Another game");

  return (
    <AnimatePresence initial={animateInitial}>
      <PickerPage key={ready ? "quests" : "picker"} step={step} focusPage={focusPage} onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented || ready || step === "home") return;
        if (step === "game" && event.target instanceof HTMLInputElement && query) return;
        event.preventDefault();
        change(previousStep, true);
      }}>
        {ready ? children({
          sessionLabel,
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
                    onSelect={(id, keyboard) => change(selectedPath ? previousStep : guidePath(id), keyboard)} />
                }
                query={step === "game" ? query : undefined}
                search={step === "game" && (
                  <div className={styles.search}>
                    <SearchField mainFocus value={query} onChange={(value) => {
                      setQuery(value.slice(0, 80));
                      setCaps([]);
                      setExpanded(false);
                    }} label={de ? "Spiel suchen oder eingeben" : "Search or type any game"}
                      clearLabel={de ? "Löschen" : "Clear"} />
                  </div>
                )}
                footer={step === "home" ? (
                  <SolidButton variant="shimmerBlue" size="medium" onClick={random}>
                    {t("ui.session.random")}
                  </SolidButton>
                ) : step === "game" ? (
                  <SolidButton variant="secondary" size="medium" iconRight={<CaretRightIcon weight="bold" />}
                    onClick={(event) => change("custom", event.detail === 0)}>
                    {alternativeLabel}
                  </SolidButton>
                ) : step === "custom" ? (
                  <SolidButton variant="primary" size="medium" disabled={!caps.length}
                    onClick={(event) => deal({ choice: "game", temporary: { name, capabilities: caps } }, event.detail === 0)}>
                    {de ? "Quests zeigen" : "Show quests"}
                  </SolidButton>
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
