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
import { POOL_OPTIONS, defaultPoolPreferences, type PoolGroup } from "../../../../domain/quest/pool";
import { gameSelectionFor, sameGame, SESSION_GAME_LIMIT } from "../../../../domain/quest/playSession";
import { exactLibraryGames, questGamesForSelection, questOfferPools } from "../../../../domain/quest/rules";
import { normalizeLanguage } from "../../../../localization/i18n";
import { localizeMood } from "../../../../localization/catalog";
import { SettingToggle } from "../../../../shared/ui/SettingToggle/SettingToggle";
import { SelectionRow } from "../../../../shared/ui/SelectionRow/SelectionRow";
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
  const { preferences, save, session, active, hasOffers } = useQuestStore(useShallow((state) => ({
    preferences: state.poolPreferences, save: state.savePoolPreferences,
    session: state.playSession, active: Boolean(state.currentSession), hasOffers: state.offeredQuests.length > 0,
  })));
  const library = useLibraryStore(useShallow(({ selectedCuratedGameIds, curatedGamePreferences, customGames }) =>
    ({ selectedCuratedGameIds, curatedGamePreferences, customGames })));
  const game = session?.game ?? null;
  const moodIds = session?.moodIds ?? ANY_MOOD;
  const allGames = useMemo(() => libraryGamesFromState(library), [library]);
  const gameMoods = useMemo(() => game
    ? new Set(questOfferPools(null, questGamesForSelection(game, allGames), defaultPoolPreferences())
      .bound.map((offer) => offer.moodId))
    : null, [allGames, game]);
  const moodOptions = MOODS.filter(({ id }) => !gameMoods || gameMoods.has(id) || moodIds.includes(id));
  const availableGames = exactLibraryGames(allGames).filter((entry) =>
    !session || session.visitedGames.length < SESSION_GAME_LIMIT
    || session.visitedGames.some((seen) => sameGame(seen, gameSelectionFor(entry))));
  const selectedGame = availableGames.find((entry) => sameGame(gameSelectionFor(entry), game));
  const moodSummary = moodIds.length === 0 ? t("ui.pool.anyMood")
    : moodIds.length === 1 ? localizeMood(moodIds[0], language)?.title
    : `${moodIds.length} / ${moodOptions.length}`;

  function setMoodIds(nextMoodIds: MoodId[]) {
    save(preferences, { game, moodIds: nextMoodIds });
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
    const selected: readonly string[] = preferences[group];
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
        <div className={styles.choices}>
          {options.map((id) => (
            <SelectionRow key={id} selected={selected.includes(id)} icon={optionIcon(group, id)} outline
              onClick={() => change(group, selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id])}>
              {optionLabel(group, id)}
              {group === "typeIds" && <small>{t(`ui.pool.typeDescription.${id}`)}</small>}
            </SelectionRow>
          ))}
        </div>
      </FilterAccordion>
    );
  }

  return (
    <LibraryDrawerFrame title={t("ui.nav.options")}>
      <LibraryStep>
        <FlowFrame footer={
          <div className={styles.actions}>
            <p className={styles.message} role="status">{hasOffers ? null : t("ui.pool.zeroHelp")}</p>
            <SolidButton size="medium" variant="soft"
              onClick={() => save(defaultPoolPreferences(), session && !active ? { game, moodIds: [] } : undefined)}>
              {t("ui.pool.reset")}
            </SolidButton>
          </div>
        }>
          <div className={styles.fields}>
            {session && !active && (
              <section className={styles.section} aria-labelledby="options-session">
                <h2 id="options-session">{t("ui.pool.session")}</h2>
                <div className={styles.group}>
                  {availableGames.length > 0 && (
                    <FilterAccordion title={t("ui.task.game")} summary={selectedGame?.name ?? t("ui.session.nameGame")}>
                      <div className={styles.choices}>
                        {availableGames.map((entry) => {
                          const choice = gameSelectionFor(entry);
                          return <SelectionRow key={entry.installmentId ?? entry.id} selected={sameGame(choice, game)} outline
                            icon={<GameVisual game={entry} />} onClick={() => {
                              if (!sameGame(choice, game)) save(preferences, { game: choice, moodIds });
                            }}>{entry.name}</SelectionRow>;
                        })}
                      </div>
                    </FilterAccordion>
                  )}
                  <FilterAccordion title={t("ui.task.mood")} summary={moodSummary}>
                    <div className={styles.choices}>
                      <SelectionRow selected={!moodIds.length} outline onClick={() => {
                        if (moodIds.length) setMoodIds([]);
                      }}>{t("ui.pool.anyMood")}</SelectionRow>
                      {moodOptions.map(({ id }) =>
                        <SelectionRow key={id} selected={moodIds.includes(id)} outline onClick={() => setMoodIds(
                          moodIds.includes(id) ? moodIds.filter((moodId) => moodId !== id) : [...moodIds, id],
                        )}>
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
            {preferences.legacyStyleIds && <p className={styles.message}>{t("ui.pool.legacyContext")}</p>}
          </div>
        </FlowFrame>
      </LibraryStep>
    </LibraryDrawerFrame>
  );
}
