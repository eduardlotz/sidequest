import { useTranslation } from "react-i18next";
import { GAME_CAPABILITY_IDS, type GameCapabilityId } from "../../../../data/gameTypes";
import { GAME_GENRES, type GameGenreId } from "../../../../data/gameGenres";
import { getMoodAccentStyle } from "../../../../data/questColors";
import { matchesGameCapabilities } from "../../../../data/gameCompatibility";
import { AUTOMATIC_CUSTOM_GAME_QUESTS } from "../../../../domain/library/rules";
import type { AppLanguage } from "../../../../localization/i18n";
import { FilterChoiceGroup } from "../../../../shared/ui/FilterChoiceGroup/FilterChoiceGroup";
import { GameActivityIcon } from "../../../../shared/ui/Icons/GameActivityIcon";
import { GameGenreIcon } from "../../../../shared/ui/Icons/GameGenreIcon";
import styles from "./GuidedPicker.module.css";

const sections = {
  play: ["Ways to play", "Spielmodi", "progress"],
  world: ["World & story", "Welt & Story", "curious"],
  combat: ["Combat & equipment", "Kampf & Ausrüstung", "challenge"],
  stealth: ["Stealth & tactics", "Schleichen & Taktik", "nostalgic"],
  create: ["Building & design", "Bauen & Gestalten", "create"],
  supplies: ["Resources & trading", "Rohstoffe & Handel", "connect"],
  movement: ["Movement & sports", "Bewegung & Sport", "overwhelmed"],
  strategy: ["Cards & strategy", "Karten & Strategie", "focused"],
} as const;

const labels = {
  "open-world": ["world", "Free exploration", "Freies Erkunden"],
  "missions-or-levels": ["play", "Missions & levels", "Missionen & Level"],
  "rounds-or-matches": ["play", "Short rounds", "Kurze Runden"],
  "whole-matches": ["play", "Full matches", "Ganze Matches"],
  "online-teamplay": ["play", "Online team play", "Online-Teamspiel"],
  "local-multiplayer": ["play", "Take turns locally", "Lokal abwechseln"],
  "bot-modes": ["play", "Solo vs. bots", "Solo gegen Bots"],
  "replayable-tutorials": ["play", "Replay tutorials", "Tutorials wiederholen"],
  "replayable-encounters": ["play", "Replay encounters", "Begegnungen wiederholen"],
  puzzles: ["play", "Puzzles", "Rätsel"],
  "rhythm-play": ["play", "Rhythm games", "Songs nachspielen"],
  "combat-loadouts": ["combat", "Weapon selection", "Waffenwahl"],
  "weapon-pickups": ["combat", "Weapon pickups", "Waffen aufheben"],
  "equipment-upgrades": ["combat", "Gear upgrades", "Ausrüstung verbessern"],
  "combat-spells": ["combat", "Damage spells", "Schadenszauber"],
  "practice-ranges": ["combat", "Target practice", "Schießstand"],
  "boss-fights": ["combat", "Boss rematches", "Bosskämpfe wiederholen"],
  "character-abilities": ["combat", "Character abilities", "Charakterfähigkeiten"],
  "animal-companions": ["combat", "Command pets", "Tierbegleiter befehligen"],
  "space-exploration": ["world", "Explore planets", "Planeten erkunden"],
  "free-space-flight": ["world", "Space flight", "Freier Raumflug"],
  "dynamic-weather": ["world", "Changing weather", "Wetterwechsel"],
  swimming: ["movement", "Swimming", "Schwimmen"],
  diving: ["movement", "Diving", "Tauchen"],
  "moving-patrols": ["stealth", "Moving patrols", "Patrouillen"],
  "stealth-takedowns": ["stealth", "Silent takedowns", "Lautlos ausschalten"],
  "theft-or-loot": ["stealth", "Steal or loot", "Stehlen oder plündern"],
  "placeable-gadgets": ["stealth", "Place gadgets", "Gadgets platzieren"],
  stealth: ["stealth", "Sneak past guards", "An Wachen vorbeischleichen"],
  "tactical-gadgets": ["stealth", "Tactical gadgets", "Taktische Gadgets"],
  "scouting-tools": ["stealth", "Scout with tools", "Aufklärung mit Hilfsmitteln"],
  "remote-scouting": ["stealth", "Control cameras or drones", "Kameras oder Drohnen steuern"],
  "extraction-runs": ["stealth", "Solo extraction", "Solo-Extraktion"],
  decoration: ["create", "Decorate", "Einrichten"],
  "level-editors": ["create", "Level editor", "Leveleditor"],
  "inventory-storage": ["supplies", "Storage", "Gegenstände einlagern"],
  "material-gathering": ["supplies", "Gather materials", "Rohstoffe sammeln"],
  building: ["create", "Build structures", "Gebäude bauen"],
  crafting: ["supplies", "Craft from recipes", "Nach Rezept herstellen"],
  fishing: ["supplies", "Fishing", "Angeln"],
  cooking: ["supplies", "Cooking", "Kochen"],
  "grow-crops": ["supplies", "Grow crops", "Pflanzen anbauen"],
  "animal-care": ["supplies", "Care for animals", "Tiere versorgen"],
  "free-driving": ["movement", "Free driving", "Frei fahren"],
  racing: ["movement", "Racing", "Rennen fahren"],
  "advanced-traversal": ["movement", "Climbing & parkour", "Klettern & Parkour"],
  customization: ["create", "Outfits", "Outfits anpassen"],
  "photo-mode": ["create", "Photo mode", "Fotomodus"],
  collectibles: ["world", "Collectibles", "Sammelobjekte"],
  "choices-or-lore": ["world", "Lore or dialogue", "Lore oder Dialoge"],
  "optional-dialogue": ["world", "Optional conversations", "Optionale Gespräche"],
  "readable-journal": ["world", "Journal or codex", "Tagebuch oder Kodex"],
  trading: ["supplies", "Sell to merchants", "An Händler verkaufen"],
  hunting: ["supplies", "Hunting", "Jagen"],
  "skate-tricks": ["movement", "Skate tricks", "Skate-Tricks"],
  "sports-goals": ["movement", "Score against bots", "Tore gegen Bots"],
  platforming: ["movement", "Platforming", "Jump ’n’ Run"],
  "time-trials": ["movement", "Time trials", "Zeitrennen"],
  "lanes-and-towers": ["strategy", "Lanes & towers", "Lanes & Türme"],
  "card-decks": ["strategy", "Deck building", "Decks bearbeiten"],
  "card-mulligan": ["strategy", "Mulligan", "Starthand tauschen"],
  "unit-command": ["strategy", "Command units", "Einheiten befehligen"],
  automation: ["create", "Automation", "Automatisierung"],
} as const satisfies Record<GameCapabilityId, readonly [keyof typeof sections, string, string]>;

const groups = Object.entries(sections).map(([key, [en, de, mood]]) => ({
  key, en, de, style: getMoodAccentStyle(mood), ids: GAME_CAPABILITY_IDS.filter(id => labels[id][0] === key),
}));
const genreRequirements = AUTOMATIC_CUSTOM_GAME_QUESTS.flatMap(quest =>
  quest.customGameCompatibility?.genreIds?.length ? [quest.customGameCompatibility] : []);

type Props = {
  language: AppLanguage;
  query: string;
  capabilities: GameCapabilityId[];
  genres: GameGenreId[];
  onCapabilities: (ids: GameCapabilityId[]) => void;
  onGenres: (ids: GameGenreId[]) => void;
};

function toggle<T>(values: T[], id: T) {
  return values.includes(id) ? values.filter(value => value !== id) : [...values, id];
}

export function GameActivities({ language, query, capabilities, genres, onCapabilities, onGenres }: Props) {
  const { t } = useTranslation();
  const de = language === "de";
  const selected = new Set(capabilities);
  const relevantGenres = new Set(genreRequirements.flatMap(rule =>
    matchesGameCapabilities(selected, rule) ? rule.genreIds ?? [] : []));
  const genreLabel = de ? "Passende Genres (optional)" : "Matching genres (optional)";
  const search = query.trim().toLocaleLowerCase(language);
  const matches = (text: string) => text.toLocaleLowerCase(language).includes(search);
  const visibleGroups = groups.map(group => {
    const label = group[language];
    const choices = group.ids.map(id => ({
      id, label: labels[id][de ? 2 : 1], selected: selected.has(id),
      description: t(`ui.library.capabilityLabels.${id}`), icon: <GameActivityIcon capability={id} />,
    })).filter(choice => matches(label) || matches(choice.label) || matches(choice.description));
    return { ...group, label, choices };
  }).filter(group => group.choices.length);
  const genreChoices = [...new Set([...relevantGenres, ...genres])]
    .map(id => ({
      id, label: GAME_GENRES[id].title[language], selected: genres.includes(id), icon: <GameGenreIcon genre={id} />,
    })).filter(choice => matches(genreLabel) || matches(choice.label));

  if (!visibleGroups.length && !genreChoices.length) {
    return <p className={styles.noGames} role="status">{t("ui.library.noActivityResults")}</p>;
  }
  return (
    <>
      {visibleGroups.map(({ key, style, label, choices }) => (
        <section key={key} style={style}>
          <h3>{label}</h3>
          <FilterChoiceGroup className={styles.activities} label={label} mode="toggle"
            choices={choices} onChange={id => onCapabilities(toggle(capabilities, id))} />
        </section>
      ))}
      {genreChoices.length > 0 && (
        <section style={getMoodAccentStyle("explore")}>
          <h3>{genreLabel}</h3>
          <FilterChoiceGroup className={styles.activities} label={genreLabel} mode="toggle"
            choices={genreChoices} onChange={id => onGenres(toggle(genres, id))} />
        </section>
      )}
    </>
  );
}
