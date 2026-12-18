import { useMemo } from "react";
import {
  BookOpenIcon, FlaskIcon, GameControllerIcon, HandshakeIcon, LightbulbIcon,
  PaintBrushIcon, PlugsIcon, ShuffleIcon, SpeedometerIcon, TargetIcon, TimerIcon,
  TrophyIcon, UserIcon, UsersIcon, UsersThreeIcon, WifiHighIcon,
} from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";
import { GAME_GENRES, type GameGenreId } from "../../../../data/gameGenres";
import { MOODS, type MoodId } from "../../../../data/moods";
import { QUEST_TYPES } from "../../../../data/questTraits";
import { QUEST_CONNECTION_MODES } from "../../../../data/questPoolTraits";
import { QUEST_ORIGINS, QUEST_PEOPLE, QUEST_PARTICIPATION, QUEST_FORMATIONS } from "../../../../data/questContexts";
import { useQuestStore } from "../../../../stores/useQuestStore";
import { useLibraryStore } from "../../../../stores/useLibraryStore";
import { libraryGamesFromState } from "../../../../domain/library/rules";
import type { PlaySession } from "../../../../domain/quest/model";
import { POOL_OPTIONS, defaultPoolPreferences, type PoolGroup } from "../../../../domain/quest/pool";
import { allowsSavedGames, guideGames } from "../../../../domain/quest/guidance";
import { gameSelectionFor, sameGame, sessionOfferPools } from "../../../../domain/quest/playSession";
import { exactLibraryGames } from "../../../../domain/quest/rules";
import { normalizeLanguage } from "../../../../localization/i18n";
import { localizeMood } from "../../../../localization/catalog";
import { SettingToggle } from "../../../../shared/ui/SettingToggle/SettingToggle";
import { FilterAccordion } from "../../../../shared/ui/FilterAccordion/FilterAccordion";
import { FilterChoiceGroup } from "../../../../shared/ui/FilterChoiceGroup/FilterChoiceGroup";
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
const CONTENT_GROUPS: readonly PoolGroup[] = ["originIds", "typeIds", "genreIds"];
const PLAY_GROUPS: readonly PoolGroup[] = ["connectionModeIds", "peopleIds", "participationIds", "formationIds"];
const ANY_MOOD: MoodId[] = [];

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
  const { preferences, save, session, selectedMoodId, offeredMoodId, active } = useQuestStore(useShallow((state) => ({
    preferences: state.poolPreferences, save: state.savePoolPreferences,
    session: state.playSession, selectedMoodId: state.selectedMoodId,
    offeredMoodId: state.offeredQuests[0]?.moodId, active: Boolean(state.currentSession),
  })));
  const library = useLibraryStore(useShallow(({ selectedCuratedGameIds, curatedGamePreferences, customGames }) =>
    ({ selectedCuratedGameIds, curatedGamePreferences, customGames })));
  const game = session?.game ?? null;
  const gameFilter = session?.gameFilter;
  const moodIds = session?.moodIds ?? (selectedMoodId ? [selectedMoodId] : ANY_MOOD);
  const allGames = useMemo(() => guideGames(session, libraryGamesFromState(library)), [library, session]);
  const allowGameFilter = !session?.guide || allowsSavedGames(session.guide.choice);
  const gameMoods = useMemo(() => {
    if (!session || (!session.guide && !session.game && session.gameFilter === undefined)) return null;
    const pools = sessionOfferPools({ ...session, moodIds: [], originIds: undefined }, allGames, defaultPoolPreferences());
    return new Set([...pools.bound, ...pools.inspiration, ...pools.directed].map((offer) => offer.moodId));
  }, [allGames, session]);
  const moodOptions = MOODS.filter(({ id }) => !gameMoods?.size || gameMoods.has(id) || moodIds.includes(id));
  const availableMoodIds = moodOptions.map(({ id }) => id);
  const checkedMoodIds = moodIds.length ? moodIds : availableMoodIds;
  const allMoodsChecked = checkedMoodIds.length === availableMoodIds.length;
  const lastCheckedMood = moodIds.at(-1) ?? (
    offeredMoodId && availableMoodIds.includes(offeredMoodId) ? offeredMoodId : availableMoodIds[0]
  );
  const availableGames = useMemo(() => exactLibraryGames(allGames), [allGames]);
  const selectedGames = availableGames.filter((entry) => {
    const choice = gameSelectionFor(entry);
    if (gameFilter === "all") return true;
    if (gameFilter === undefined) return !game || sameGame(choice, game);
    return gameFilter.some((selection) => sameGame(choice, selection));
  });
  const gameSummary = gameFilter === "all" || (gameFilter === undefined && !game)
    ? t("ui.pool.allGames")
    : selectedGames.length === 0 ? t("ui.pool.noGames")
    : selectedGames.length === 1 ? selectedGames[0].name
    : `${selectedGames.length} / ${availableGames.length}`;
  const moodSummary = checkedMoodIds.length === 1 ? localizeMood(checkedMoodIds[0], language)?.title
    : allMoodsChecked ? t("ui.pool.all")
    : `${checkedMoodIds.length} / ${moodOptions.length}`;

  function setMoodIds(nextMoodIds: MoodId[]) {
    save(preferences, { moodIds: nextMoodIds });
  }

  function toggleMood(id: MoodId) {
    const next = checkedMoodIds.includes(id)
      ? checkedMoodIds.filter((moodId) => moodId !== id)
      : [...checkedMoodIds, id];
    if (next.length) setMoodIds(next);
  }

  function setGameFilter(next: PlaySession["gameFilter"]) {
    save(preferences, { gameFilter: next });
  }

  function toggleGame(entry: (typeof availableGames)[number]) {
    const next = new Set(selectedGames);
    if (next.has(entry)) next.delete(entry);
    else next.add(entry);
    setGameFilter(next.size === availableGames.length ? "all" : [...next].map((game) => ({
      gameId: game.id, installmentId: game.installmentId ?? null,
    })));
  }

  function change(group: PoolGroup, ids: string[]) {
    const allGroups = preferences.allGroups.filter((id) => id !== group);
    if (ids.length === POOL_OPTIONS[group].length) allGroups.push(group);
    save({
      ...preferences, [group]: ids, allGroups,
      ...(group === "peopleIds" || group === "participationIds" || group === "formationIds" ? { legacyStyleIds: undefined } : {}),
    });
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
    const selected: readonly string[] = group === "originIds" ? session?.originIds ?? preferences.originIds : preferences[group];
    const all = selected.length === options.length;
    return (
      <FilterAccordion key={group} title={title} hint={t(`ui.pool.${GROUP_HINTS[group]}`)}
        summary={all ? t("ui.pool.all") : `${selected.length} / ${options.length}`}>
        {(group === "genreIds" || group === "typeIds") && (
          <div className={styles.selectAll}>
            <span>{t("ui.pool.selectAll")}</span>
            <SettingToggle checked={all} label={`${t("ui.pool.selectAll")} · ${title}`}
              onChange={(checked) => change(group, checked ? [...options] : [])} />
          </div>
        )}
        <FilterChoiceGroup
          label={title}
          className={styles.choices}
          mode="checkbox"
          choices={options.map((id) => ({
            id,
            label: optionLabel(group, id),
            selected: selected.includes(id),
            icon: optionIcon(group, id),
            description: group === "typeIds" ? t(`ui.pool.typeDescription.${id}`) : undefined,
          }))}
          onChange={(id) => {
            if (group === "originIds") {
              const originIds = POOL_OPTIONS.originIds.filter((option) =>
                option === id ? !selected.includes(option) : selected.includes(option));
              save(preferences, { originIds });
            } else {
              change(group, selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);
            }
          }}
        />
      </FilterAccordion>
    );
  }

  return (
    <LibraryDrawerFrame title={t("ui.nav.options")}>
      <LibraryStep>
        <FlowFrame footer={
          <div className={styles.actions}>
            <p className={styles.message} role="status">{offeredMoodId ? null : t("ui.pool.zeroHelp")}</p>
            <SolidButton size="medium" variant="soft"
              onClick={() => save(defaultPoolPreferences(), session && !active
                ? { moodIds: [], gameFilter: undefined, originIds: undefined } : undefined)}>
              {t("ui.pool.reset")}
            </SolidButton>
          </div>
        }>
          <div className={styles.fields}>
            {(session || selectedMoodId) && !active && (
              <section className={styles.section} aria-labelledby="options-session">
                <h2 id="options-session">{t("ui.pool.session")}</h2>
                <div className={styles.group}>
                  <FilterAccordion title={t("ui.task.mood")} summary={moodSummary}>
                    <div className={styles.filterActions}>
                      <SolidButton variant="soft" disabled={!moodIds.length} onClick={() => setMoodIds([])}>
                        {t("ui.pool.includeAll")}
                      </SolidButton>
                      <SolidButton variant="soft" disabled={checkedMoodIds.length <= 1}
                        onClick={() => setMoodIds([lastCheckedMood])}>{t("ui.pool.keepLastMood")}</SolidButton>
                    </div>
                    <FilterChoiceGroup
                      label={t("ui.task.mood")}
                      className={styles.choices}
                      mode="checkbox"
                      choices={moodOptions.map(({ id }) => ({
                        id,
                        label: localizeMood(id, language)?.title ?? id,
                        selected: checkedMoodIds.includes(id),
                        disabled: checkedMoodIds.length === 1 && checkedMoodIds[0] === id,
                      }))}
                      onChange={toggleMood}
                    />
                  </FilterAccordion>
                </div>
              </section>
            )}
            <section className={styles.section} aria-labelledby="options-content">
              <h2 id="options-content">{t("ui.pool.questFilters")}</h2>
              <div className={styles.group}>
                {allowGameFilter && <FilterAccordion title={t("ui.pool.games")} hint={t("ui.pool.gamesHint")} summary={gameSummary}>
                  <div className={styles.filterActions}>
                    <SolidButton variant="soft" disabled={gameFilter === "all" || !availableGames.length}
                      onClick={() => setGameFilter("all")}>{t("ui.pool.includeAll")}</SolidButton>
                    <SolidButton variant="soft" disabled={Array.isArray(gameFilter) && !gameFilter.length}
                      onClick={() => setGameFilter([])}>{t("ui.pool.excludeAllGames")}</SolidButton>
                  </div>
                  <FilterChoiceGroup
                    label={t("ui.pool.games")}
                    className={styles.choices}
                    mode="checkbox"
                    choices={availableGames.map((entry) => ({
                      id: entry.installmentId ?? entry.id,
                      label: entry.name,
                      selected: selectedGames.includes(entry),
                      icon: <GameVisual game={entry} />,
                    }))}
                    onChange={(id) => {
                      const entry = availableGames.find((game) => (game.installmentId ?? game.id) === id);
                      if (entry) toggleGame(entry);
                    }}
                  />
                </FilterAccordion>}
                {CONTENT_GROUPS.map(filterGroup)}
              </div>
            </section>
            <section className={styles.section} aria-labelledby="options-play">
              <h2 id="options-play">{t("ui.pool.playSetup")}</h2>
              <div className={styles.group}>{PLAY_GROUPS.map(filterGroup)}</div>
            </section>
            {preferences.legacyStyleIds && <p className={styles.message}>{t("ui.pool.legacyContext")}</p>}
          </div>
        </FlowFrame>
      </LibraryStep>
    </LibraryDrawerFrame>
  );
}
