import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Drawer } from "vaul";
import { SlidersHorizontalIcon } from "@phosphor-icons/react";
import { MOODS } from "../../data/moods";
import { GAME_GENRES, GAME_GENRE_IDS, type GameGenreId } from "../../data/gameGenres";
import { QUEST_TAGS, QUEST_TYPES, type QuestTagId, type QuestTypeId } from "../../data/questTraits";
import {
  QUEST_CONNECTION_MODES,
  QUEST_CONNECTION_MODE_IDS,
  QUEST_PLAY_STYLES,
  QUEST_PLAY_STYLE_IDS,
} from "../../data/questPoolTraits";
import { localizeMood } from "../../localization/catalog";
import { normalizeLanguage } from "../../localization/i18n";
import { LibraryDrawerFrame } from "../library/components/LibraryDrawerFrame/LibraryDrawerFrame";
import { LibraryStep } from "../library/components/LibraryStep";
import { FlowFrame } from "../../shared/ui/FlowFrame/FlowFrame";
import { FilterChoiceGroup } from "../../shared/ui/FilterChoiceGroup/FilterChoiceGroup";
import { InfoLabel } from "../../shared/ui/InfoLabel/InfoLabel";
import {
  ResponsiveDrawer,
  ResponsiveDrawerContainer,
} from "../../shared/ui/ResponsiveDrawer/ResponsiveDrawer";
import { SolidButton } from "../../shared/ui/SolidButton/SolidButton";
import type { GalleryFilter, QuestGalleryView } from "./QuestGallery";
import styles from "./QuestGalleryFilters.module.css";

export type GalleryGameOption = { id: string; name: string };

const MOOD_IDS = MOODS.map((mood) => mood.id);
const TAG_IDS = Object.keys(QUEST_TAGS) as QuestTagId[];
const TYPE_IDS = Object.keys(QUEST_TYPES) as QuestTypeId[];
const STATUS_FILTERS: readonly GalleryFilter[] = [
  "all",
  "found",
  "favorites",
  "completed",
  "uncompleted",
  "banned",
];

export function QuestGalleryFilters({
  games,
  view,
  onApply,
}: {
  games: readonly GalleryGameOption[];
  view: QuestGalleryView;
  onApply: (filters: Omit<QuestGalleryView, "query" | "focusedId">) => void;
}) {
  const { i18n, t } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const [mobileContainer, setMobileContainer] =
    useState<HTMLDivElement | null>(null);
  const [draft, setDraft] = useState(() => filterDraft(view));

  useEffect(() => setDraft(filterDraft(view)), [view]);

  const activeCount =
    Number(view.filter !== "all") +
    Number(view.questSource !== "all") +
    Number(view.rarity !== "all") +
    view.moodIds.length +
    view.genreIds.length +
    view.connectionModeIds.length +
    view.playStyleIds.length +
    view.typeIds.length +
    view.tagIds.length +
    Number(Boolean(view.gameId));

  function clear() {
    setDraft({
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
    });
  }

  return (
    <>
      <ResponsiveDrawer
        desktopDirection="right"
        mobileContainer={mobileContainer}
        variant="profile"
        trigger={
          <SolidButton
            className={styles.trigger}
            size="medium"
            type="button"
            variant="secondary"
            iconLeft={<SlidersHorizontalIcon aria-hidden="true" weight="fill" />}
            onClick={() => setDraft(filterDraft(view))}
          >
            {t("ui.gallery.filters")}
            {activeCount > 0 ? (
              <span className={styles.count}>{activeCount}</span>
            ) : null}
          </SolidButton>
        }
      >
        <LibraryDrawerFrame title={t("ui.gallery.filtersTitle")}>
          <LibraryStep>
            <FlowFrame
              titleInContent
              title={t("ui.gallery.filtersDescription")}
              footer={
                <>
                  <Drawer.Close asChild>
                    <SolidButton
                      size="large"
                      variant="highlighted"
                      onClick={() => onApply(draft)}
                    >
                      {t("ui.gallery.applyFilters")}
                    </SolidButton>
                  </Drawer.Close>
                  <SolidButton size="large" variant="ghost" onClick={clear}>
                    {t("ui.gallery.clearFilters")}
                  </SolidButton>
                </>
              }
            >
              <div className={styles.groups}>
                <FilterGroup
                  title={t("ui.pool.questSource")}
                  ids={["all", "curated", "flexible"] as const}
                  getLabel={(id) => t(`ui.pool.${id}`)}
                  isSelected={(id) => draft.questSource === id}
                  onChange={(questSource) => setDraft((current) => ({ ...current, questSource }))}
                  radio
                />
                <FilterGroup
                  title={t("ui.gallery.statusFilter")}
                  ids={STATUS_FILTERS}
                  getLabel={(id) => t(`ui.gallery.${id}`)}
                  isSelected={(id) => draft.filter === id}
                  onChange={(filter) => setDraft((current) => ({ ...current, filter }))}
                  radio
                />
                <FilterGroup
                  title={t("ui.gallery.rarityFilter")}
                  ids={["all", "standard", "special"] as const}
                  getLabel={(id) => t(`ui.gallery.${id}`)}
                  isSelected={(id) => draft.rarity === id}
                  onChange={(rarity) => setDraft((current) => ({ ...current, rarity }))}
                  radio
                />
                <FilterGroup
                  title={t("ui.gallery.moodFilter")}
                  ids={MOOD_IDS}
                  getLabel={(id) => localizeMood(id, language)?.title ?? id}
                  isSelected={(id) => draft.moodIds.includes(id)}
                  onChange={(id) =>
                    setDraft((current) => ({ ...current, moodIds: toggle(current.moodIds, id) }))
                  }
                />
                <FilterGroup
                  title={t("ui.gallery.genreFilter")}
                  ids={GAME_GENRE_IDS}
                  getLabel={(id) => GAME_GENRES[id].title[language]}
                  isSelected={(id) => draft.genreIds.includes(id)}
                  onChange={(id) =>
                    setDraft((current) => ({ ...current, genreIds: toggle(current.genreIds, id) }))
                  }
                />
                <FilterGroup
                  title={t("ui.gallery.connectionModeFilter")}
                  ids={QUEST_CONNECTION_MODE_IDS}
                  getLabel={(id) => QUEST_CONNECTION_MODES[id][language]}
                  isSelected={(id) => draft.connectionModeIds.includes(id)}
                  onChange={(id) =>
                    setDraft((current) => ({ ...current, connectionModeIds: toggle(current.connectionModeIds, id) }))
                  }
                />
                <FilterGroup
                  title={t("ui.gallery.playStyleFilter")}
                  ids={QUEST_PLAY_STYLE_IDS}
                  getLabel={(id) => QUEST_PLAY_STYLES[id][language]}
                  isSelected={(id) => draft.playStyleIds.includes(id)}
                  onChange={(id) =>
                    setDraft((current) => ({ ...current, playStyleIds: toggle(current.playStyleIds, id) }))
                  }
                />
                <FilterGroup
                  title={t("ui.gallery.typeFilter")}
                  ids={TYPE_IDS}
                  getLabel={(id) => QUEST_TYPES[id].title[language]}
                  isSelected={(id) => draft.typeIds.includes(id)}
                  onChange={(id) =>
                    setDraft((current) => ({ ...current, typeIds: toggle(current.typeIds, id) }))
                  }
                />
                {games.length > 0 && (
                  <section className={styles.group}>
                    <InfoLabel label={t("ui.gallery.gameFilter")} />
                    <FilterChoiceGroup
                      label={t("ui.gallery.gameFilter")}
                      className={styles.choices}
                      mode="toggle"
                      choices={[
                        { id: "", label: t("ui.gallery.anyGameFilter"), selected: draft.gameId === null },
                        ...games.map((game) => ({ id: game.id, label: game.name, selected: draft.gameId === game.id })),
                      ]}
                      onChange={(id) =>
                        setDraft((current) => ({ ...current, gameId: !id || current.gameId === id ? null : id }))
                      }
                    />
                  </section>
                )}
                <FilterGroup
                  title={t("ui.gallery.tagFilter")}
                  ids={TAG_IDS}
                  getLabel={(id) => QUEST_TAGS[id][language]}
                  isSelected={(id) => draft.tagIds.includes(id)}
                  onChange={(id) =>
                    setDraft((current) => ({ ...current, tagIds: toggle(current.tagIds, id) }))
                  }
                />
              </div>
            </FlowFrame>
          </LibraryStep>
        </LibraryDrawerFrame>
      </ResponsiveDrawer>
      <ResponsiveDrawerContainer setContainer={setMobileContainer} />
    </>
  );
}

function filterDraft(view: QuestGalleryView) {
  return {
    filter: view.filter,
    questSource: view.questSource,
    rarity: view.rarity,
    moodIds: [...view.moodIds],
    genreIds: [...view.genreIds],
    connectionModeIds: [...view.connectionModeIds],
    playStyleIds: [...view.playStyleIds],
    typeIds: [...view.typeIds],
    gameId: view.gameId,
    tagIds: [...view.tagIds],
  };
}

function toggle<T>(values: readonly T[], value: T): T[] {
  return values.includes(value)
    ? values.filter((candidate) => candidate !== value)
    : [...values, value];
}

function FilterGroup<Id extends string>({
  title,
  ids,
  getLabel,
  isSelected,
  onChange,
  radio = false,
}: {
  title: string;
  ids: readonly Id[];
  getLabel: (id: Id) => string;
  isSelected: (id: Id) => boolean;
  onChange: (id: Id) => void;
  radio?: boolean;
}) {
  return (
    <section className={styles.group}>
      <InfoLabel label={title} />
      <FilterChoiceGroup
        label={title}
        className={styles.choices}
        mode={radio ? "radio" : "toggle"}
        choices={ids.map((id) => ({ id, label: getLabel(id), selected: isSelected(id) }))}
        onChange={onChange}
      />
    </section>
  );
}
