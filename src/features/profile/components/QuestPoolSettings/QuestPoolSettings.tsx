import { useMemo, useState } from "react";
import {
  BookOpenIcon, FlaskIcon, GameControllerIcon, HandshakeIcon, LightbulbIcon,
  PaintBrushIcon, PlugsIcon, ShuffleIcon, SpeedometerIcon, TargetIcon, TimerIcon,
  TrophyIcon, UserIcon, UsersIcon, UsersThreeIcon, WifiHighIcon,
} from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";
import { Drawer } from "vaul";
import { useShallow } from "zustand/react/shallow";
import { GAME_GENRES, type GameGenreId } from "../../../../data/gameGenres";
import { MOODS, type MoodId } from "../../../../data/moods";
import { QUEST_TYPES } from "../../../../data/questTraits";
import { QUEST_CONNECTION_MODES } from "../../../../data/questPoolTraits";
import { QUEST_ORIGINS, QUEST_PEOPLE, QUEST_PARTICIPATION, QUEST_FORMATIONS } from "../../../../data/questContexts";
import { useQuestStore } from "../../../../stores/useQuestStore";
import { useLibraryStore } from "../../../../stores/useLibraryStore";
import { libraryGamesFromState } from "../../../../domain/library/rules";
import { POOL_OPTIONS, defaultPoolPreferences, invalidPoolGroups, type PoolGroup } from "../../../../domain/quest/pool";
import { questExclusions } from "../../../../domain/quest/progress";
import { gameSelectionFor, sameGame, SESSION_GAME_LIMIT } from "../../../../domain/quest/playSession";
import { exactLibraryGames, preparePoolPreview, questGamesForSelection } from "../../../../domain/quest/rules";
import type { GameSelection, QuestPoolPreferences } from "../../../../domain/quest/model";
import { normalizeLanguage } from "../../../../localization/i18n";
import { localizeMood } from "../../../../localization/catalog";
import { SettingToggle } from "../../../../shared/ui/SettingToggle/SettingToggle";
import { SelectionRow } from "../../../../shared/ui/SelectionRow/SelectionRow";
import { CountBadge } from "../../../../shared/ui/CountBadge/CountBadge";
import { FilterAccordion } from "../../../../shared/ui/FilterAccordion/FilterAccordion";
import { GameGenreIcon } from "../../../../shared/ui/Icons/GameGenreIcon";
import { GameVisual } from "../../../../shared/ui/GameVisual/GameVisual";
import { SolidButton } from "../../../../shared/ui/SolidButton/SolidButton";
import { FlowFrame } from "../../../../shared/ui/FlowFrame/FlowFrame";
import { LibraryStep } from "../../../library/components/LibraryStep";
import { LibraryDrawerFrame } from "../../../library/components/LibraryDrawerFrame/LibraryDrawerFrame";
import styles from "./QuestPoolSettings.module.css";

const GROUP_LABELS: Record<PoolGroup, string> = {
  originIds: "questSource", genreIds: "genres", typeIds: "types", connectionModeIds: "connectionModes",
  peopleIds: "people", participationIds: "participation", formationIds: "formation",
};
const GROUP_HINTS: Record<PoolGroup, string> = {
  originIds: "sourceHint", genreIds: "genreHint", typeIds: "typeHint", connectionModeIds: "connectionModeHint",
  peopleIds: "peopleHint", participationIds: "participationHint", formationIds: "formationHint",
};
const CONTENT_GROUPS: readonly PoolGroup[] = ["typeIds", "originIds", "genreIds"];
const PLAY_GROUPS: readonly PoolGroup[] = ["connectionModeIds", "peopleIds", "participationIds", "formationIds"];

function optionIcon(group: PoolGroup, id: string) {
  if (group === "genreIds") return <GameGenreIcon genre={id as GameGenreId} />;
  const icons = {
    curated: BookOpenIcon, flexible: ShuffleIcon, online: WifiHighIcon, offline: PlugsIcon,
    alone: UserIcon, others: UsersIcon, solo: GameControllerIcon, "co-op": HandshakeIcon,
    none: UserIcon, squad: UsersThreeIcon, team: UsersIcon,
    countdown: TimerIcon, speedrun: SpeedometerIcon, inspiration: LightbulbIcon,
    objective: TargetIcon, experiment: FlaskIcon, creation: PaintBrushIcon, challenge: TrophyIcon,
  };
  const Icon = icons[id as keyof typeof icons];
  return <Icon weight="bold" aria-hidden />;
}

export function QuestPoolSettings() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const state = useQuestStore(useShallow((state) => ({
    preferences: state.poolPreferences, save: state.savePoolPreferences,
    initialMood: state.selectedMoodId, session: state.playSession, active: Boolean(state.currentSession),
    setGame: state.setSessionGame, setMood: state.setSessionMood,
    blacklistedQuestIds: state.blacklistedQuestIds, stats: state.stats, questProgressById: state.questProgressById,
  })));
  const library = useLibraryStore(useShallow(({ selectedCuratedGameIds, curatedGamePreferences, customGames }) =>
    ({ selectedCuratedGameIds, curatedGamePreferences, customGames })));
  const [draft, setDraft] = useState<QuestPoolPreferences>(() => structuredClone(state.preferences));
  const [game, setGame] = useState<GameSelection | null>(state.session?.game ?? null);
  const [mood, setMood] = useState<MoodId | null>(state.session?.moodId ?? null);
  const allGames = useMemo(() => libraryGamesFromState(library), [library]);
  const selection = state.active ? state.session?.game ?? null : game;
  const games = useMemo(() => selection ? questGamesForSelection(selection, allGames) : allGames, [selection, allGames]);
  const bans = useMemo(() => questExclusions(state), [state.blacklistedQuestIds, state.stats, state.questProgressById]);
  const initialMood = state.session ? null : state.initialMood;
  const count = useMemo(() => preparePoolPreview(games, initialMood, bans, Boolean(selection)), [games, initialMood, bans, selection]);
  const totals = useMemo(() => count(draft), [count, draft]);
  const invalid = invalidPoolGroups(draft);
  const availableGames = exactLibraryGames(allGames).filter((entry) =>
    !state.session || state.session.visitedGames.length < SESSION_GAME_LIMIT
    || state.session.visitedGames.some((seen) => sameGame(seen, gameSelectionFor(entry))));
  const selectedGame = availableGames.find((entry) => sameGame(gameSelectionFor(entry), game));
  const selectedMood = mood ? localizeMood(mood, language) : null;

  function apply() {
    state.save(draft);
    if (!state.active && state.session) {
      if (game && !sameGame(state.session.game, game)) state.setGame(game.gameId, game.installmentId ?? undefined);
      if (mood !== state.session.moodId) state.setMood(mood);
    }
  }

  function change(group: PoolGroup, ids: string[]) {
    setDraft((current) => ({
      ...current, [group]: ids,
      allGroups: ids.length === POOL_OPTIONS[group].length ? [...new Set([...current.allGroups, group])] : current.allGroups.filter((id) => id !== group),
      ...(group === "peopleIds" || group === "participationIds" || group === "formationIds" ? { legacyStyleIds: undefined } : {}),
    }));
  }

  function optionLabel(group: PoolGroup, id: string) {
    switch (group) {
      case "originIds": return QUEST_ORIGINS[id as keyof typeof QUEST_ORIGINS][language];
      case "genreIds": return GAME_GENRES[id as keyof typeof GAME_GENRES].title[language];
      case "typeIds": return QUEST_TYPES[id as keyof typeof QUEST_TYPES].title[language];
      case "connectionModeIds": return QUEST_CONNECTION_MODES[id as keyof typeof QUEST_CONNECTION_MODES][language];
      case "peopleIds": return QUEST_PEOPLE[id as keyof typeof QUEST_PEOPLE][language];
      case "participationIds": return QUEST_PARTICIPATION[id as keyof typeof QUEST_PARTICIPATION][language];
      case "formationIds": return QUEST_FORMATIONS[id as keyof typeof QUEST_FORMATIONS][language];
    }
  }

  function filterGroup(group: PoolGroup) {
    const title = t(`ui.pool.${GROUP_LABELS[group]}`);
    const options = POOL_OPTIONS[group];
    const selected = draft[group] as string[];
    const all = selected.length === options.length;
    return (
      <FilterAccordion key={group} title={title} hint={t(`ui.pool.${GROUP_HINTS[group]}`)}
        summary={all ? t("ui.pool.all") : `${selected.length} / ${options.length}`}
        forceOpen={invalid.includes(group)}>
        {(group === "genreIds" || group === "typeIds") && (
          <div className={styles.selectAll}>
            <span>{t("ui.pool.selectAll")}</span>
            <SettingToggle checked={all} label={`${t("ui.pool.selectAll")} · ${title}`}
              onChange={(checked) => change(group, checked ? [...options] : [])} />
          </div>
        )}
        <div className={styles.choices}>
          {options.map((id) => (
            <SelectionRow key={id} selected={selected.includes(id)} icon={optionIcon(group, id)}
              onClick={() => change(group, selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id])}>
              {optionLabel(group, id)}
              {group === "typeIds" && <small>{t(`ui.pool.typeDescription.${id}`)}</small>}
            </SelectionRow>
          ))}
        </div>
        {invalid.includes(group) && <p className={styles.message} role="alert">{t("ui.pool.required", { group: title })}</p>}
      </FilterAccordion>
    );
  }

  return (
    <LibraryDrawerFrame title={t("ui.nav.options")}>
      <LibraryStep>
        <FlowFrame footer={
          <>
            <Drawer.Close asChild>
              <SolidButton size="large" variant="highlighted" disabled={invalid.length > 0} onClick={apply}>
                {t("ui.pool.apply")} <CountBadge label={t("ui.library.questCount", { count: totals.quests })} />
              </SolidButton>
            </Drawer.Close>
            <Drawer.Close asChild><SolidButton size="large" variant="ghost">{t("ui.pool.cancel")}</SolidButton></Drawer.Close>
          </>
        }>
          <div className={styles.fields}>
            {state.session && !state.active && (
              <section className={styles.section} aria-labelledby="options-session">
                <h2 id="options-session">{t("ui.pool.session")}</h2>
                <div className={styles.group}>
                  {availableGames.length > 0 && (
                    <FilterAccordion title={t("ui.task.game")} summary={selectedGame?.name ?? t("ui.session.nameGame")}>
                      <div className={styles.choices}>
                        {availableGames.map((entry) => {
                          const choice = gameSelectionFor(entry);
                          return <SelectionRow key={entry.installmentId ?? entry.id} selected={sameGame(choice, game)}
                            icon={<GameVisual game={entry} />} onClick={() => setGame(choice)}>{entry.name}</SelectionRow>;
                        })}
                      </div>
                    </FilterAccordion>
                  )}
                  <FilterAccordion title={t("ui.task.mood")} summary={selectedMood?.title ?? t("ui.pool.anyMood")}>
                    <div className={styles.choices}>
                      <SelectionRow selected={!mood} onClick={() => setMood(null)}>{t("ui.pool.anyMood")}</SelectionRow>
                      {MOODS.map(({ id }) =>
                        <SelectionRow key={id} selected={mood === id} onClick={() => setMood(id)}>
                          {localizeMood(id, language)?.title}
                        </SelectionRow>)}
                    </div>
                  </FilterAccordion>
                </div>
              </section>
            )}
            <section className={styles.section} aria-labelledby="options-content">
              <h2 id="options-content">{t("ui.pool.questFilters")}</h2>
              <div className={styles.group}>{CONTENT_GROUPS.map(filterGroup)}</div>
            </section>
            <section className={styles.section} aria-labelledby="options-play">
              <h2 id="options-play">{t("ui.pool.playSetup")}</h2>
              <div className={styles.group}>{PLAY_GROUPS.map(filterGroup)}</div>
            </section>
            {draft.legacyStyleIds && <p className={styles.message}>{t("ui.pool.legacyContext")}</p>}
            {!totals.quests && !invalid.length && <p className={styles.message} role="status">{t("ui.pool.zeroHelp")}</p>}
            <SolidButton className={styles.reset} size="medium" variant="soft"
              onClick={() => setDraft(defaultPoolPreferences())}>{t("ui.pool.reset")}</SolidButton>
          </div>
        </FlowFrame>
      </LibraryStep>
    </LibraryDrawerFrame>
  );
}
