import { useId, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import type { LibraryGame } from "../../../../domain/library/model";
import type { GameSelection } from "../../../../domain/quest/model";
import { playSound } from "../../../../lib/sound";
import { VisuallyHidden } from "../../../../shared/ui/VisuallyHidden/VisuallyHidden";
import { ArcCardButton } from "../ArcDeck/ArcCard";
import { useCardEffects } from "../ArcDeck/ArcCarousel";
import { GameCard } from "../GameCard/GameCard";
import styles from "./GameSelectionStep.module.css";

export function GameSelectionStep({
  games, onSelect, layerPresent, initialItemId, reduceMotion, multiSelect,
}: {
  games: readonly LibraryGame[];
  onSelect: (game: GameSelection, keyboard: boolean) => boolean;
  layerPresent: boolean;
  initialItemId?: string;
  multiSelect?: { columns: 2 | 4; selected: ReadonlySet<string> };
  reduceMotion: boolean;
}) {
  const { t } = useTranslation();
  const { carouselDepth, tiltEffects } = useCardEffects("portrait", reduceMotion);
  const helpId = useId();
  const [focusedId, setFocusedId] = useState<string>();
  const ids = games.map(game => gamePickerItemId(game.id, game.installmentId));
  const tabStop = focusedId && ids.includes(focusedId) ? focusedId
    : initialItemId && ids.includes(initialItemId) ? initialItemId : ids[0];

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.altKey || event.metaKey || event.shiftKey) return;
    if (event.ctrlKey && event.key !== "Home" && event.key !== "End") return;
    if (!(event.target instanceof HTMLButtonElement)) return;
    const index = Number(event.target.dataset.gameIndex);
    const columns = Number(getComputedStyle(event.currentTarget).getPropertyValue("--game-columns"));
    const rowStart = index - index % columns;
    const last = games.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = Math.max(0, index - 1); break;
      case "ArrowRight": next = Math.min(last, index + 1); break;
      case "ArrowUp": next = rowStart === 0 ? index : index - columns; break;
      case "ArrowDown": next = rowStart + columns > last ? index : Math.min(last, index + columns); break;
      case "Home": next = event.ctrlKey ? 0 : rowStart; break;
      case "End": next = event.ctrlKey ? last : Math.min(last, rowStart + columns - 1); break;
      default: return;
    }
    event.preventDefault();
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-game-index="${next}"]`)?.focus();
  }

  return (
    <div className={styles.results} data-columns={multiSelect?.columns} role="toolbar" aria-label={t("ui.arc.gameList")}
      aria-describedby={helpId} onKeyDown={navigate}>
      <VisuallyHidden id={helpId}>{t("ui.arc.useArrowKeys")}</VisuallyHidden>
      {games.map((game, index) => {
        const id = ids[index];
        const current = id === initialItemId;
        const pressed = multiSelect?.selected.has(id);
        return (
          <div key={id} data-game-option data-current={current || undefined}>
            <ArcCardButton item={game} center visible layerPresent={layerPresent} reduceMotion={reduceMotion}
              centeredTiltEffects={carouselDepth && tiltEffects}
              renderBody={(props) => <GameCard {...props} selected={pressed} />}
              lift={false} animatePresence={false}
              data-sound-click-skip
              data-game-index={index}
              tabIndex={layerPresent && id === tabStop ? 0 : -1}
              onFocus={() => setFocusedId(id)}
              aria-current={current || undefined}
              aria-pressed={pressed}
              onClick={(event) => {
                if (!layerPresent) return;
                const selected = onSelect({ gameId: game.id, installmentId: game.installmentId ?? null }, event.detail === 0);
                if (selected) playSound(pressed ? "cardReturn" : "gameSelect");
              }} />
          </div>
        );
      })}
    </div>
  );
}

export function gamePickerItemId(gameId: string, installmentId?: string | null) {
  return JSON.stringify([gameId, installmentId ?? null]);
}
