import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { Drawer } from "vaul";
import { shallow } from "zustand/shallow";
import { useReducedMotion } from "motion/react";
import { CURATED_GAMES } from "../../../../data/games";
import { sortGamesByName } from "../../../../data/games/sort";
import { DEFAULT_CURATED_PREFERENCES } from "../../../../domain/library/model";
import { browseGames } from "../../../../domain/quest/guidance";
import { exactLibraryGames } from "../../../../domain/quest/rules";
import { normalizeLanguage } from "../../../../localization/i18n";
import { LibraryStoreContext } from "../../../../stores/useLibraryStore";
import { FlowFrame } from "../../../../shared/ui/FlowFrame/FlowFrame";
import { SolidButton } from "../../../../shared/ui/SolidButton/SolidButton";
import {
  GameSelectionStep,
  gamePickerItemId,
} from "../../../quest-flow/components/GameSelectionStep/GameSelectionStep";
import styles from "./CuratedGameEditor.module.css";

const titles = exactLibraryGames(browseGames);

export function CuratedGameEditor({
  onClose,
  presentation = "page",
}: {
  onClose: () => void;
  presentation?: "page" | "drawer";
}) {
  const { i18n, t } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const games = sortGamesByName(titles, language, (game) => game.name);
  const reduced = useReducedMotion();
  const collectionStore = useContext(LibraryStoreContext);
  const [selected, setSelected] = useState(() => {
    const { selectedCuratedGameIds, curatedGamePreferences } = collectionStore.getState();
    return new Set(titles
      .filter(({ id, installmentId }) => selectedCuratedGameIds.includes(id)
        && (!installmentId || curatedGamePreferences[id]?.installmentIds.includes(installmentId)))
      .map(({ id, installmentId }) => gamePickerItemId(id, installmentId)));
  });

  function saveSelection() {
    // The picker shows individual titles. The library stores series and their installments together.
    const saved = collectionStore.getState();
    const selectedCuratedGameIds: string[] = [];
    const curatedGamePreferences = { ...saved.curatedGamePreferences };
    for (const game of CURATED_GAMES) {
      if (!game.isSeries) {
        if (selected.has(gamePickerItemId(game.id))) selectedCuratedGameIds.push(game.id);
        continue;
      }
      const installmentIds = game.installments
        .filter(({ id }) => selected.has(gamePickerItemId(game.id, id)))
        .map(({ id }) => id);
      if (installmentIds.length) selectedCuratedGameIds.push(game.id);
      const previous = curatedGamePreferences[game.id] ?? DEFAULT_CURATED_PREFERENCES;
      if (!shallow(new Set(previous.installmentIds), new Set(installmentIds))) {
        curatedGamePreferences[game.id] = { ...previous, installmentIds };
      }
    }
    if (!shallow(new Set(selectedCuratedGameIds), new Set(saved.selectedCuratedGameIds))
      || !shallow(curatedGamePreferences, saved.curatedGamePreferences)) {
      collectionStore.setState({
        selectedCuratedGameIds,
        curatedGamePreferences,
        revision: saved.revision + 1,
      });
    }
    onClose();
  }

  const saveButton = (
    <SolidButton size="large" variant="highlighted" onClick={saveSelection}>
      {t("ui.library.saveSelection")}
    </SolidButton>
  );
  const cancelButton = (
    <SolidButton size="large" variant="ghost" onClick={onClose}>
      {t("ui.library.cancel")}
    </SolidButton>
  );
  const drawer = presentation === "drawer";

  return (
    <div className={styles.editor} data-presentation={presentation}>
      <FlowFrame
        titleInContent
        title={t("ui.library.collectionHint")}
        footer={
          <>
            {drawer ? <Drawer.Close asChild>{saveButton}</Drawer.Close> : saveButton}
            {drawer ? <Drawer.Close asChild>{cancelButton}</Drawer.Close> : cancelButton}
          </>
        }
      >
        <div className={styles.sectionHeader}>
          <h3 data-main-focus={!drawer || undefined} tabIndex={drawer ? undefined : -1}>
            {t("ui.library.supportedGames")}
          </h3>
          <span className={styles.count} aria-live="polite">
            {selected.size}/{games.length}
          </span>
        </div>
        <GameSelectionStep
          games={games}
          layerPresent
          reduceMotion={!!reduced}
          multiSelect={{ columns: drawer ? 2 : 4, selected }}
          onSelect={({ gameId, installmentId }) => {
            const id = gamePickerItemId(gameId, installmentId);
            setSelected((previous) => {
              const next = new Set(previous);
              if (next.has(id)) next.delete(id);
              else next.add(id);
              return next;
            });
            return true;
          }}
        />
      </FlowFrame>
    </div>
  );
}
