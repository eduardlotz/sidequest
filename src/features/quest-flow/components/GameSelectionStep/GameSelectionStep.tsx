import { useTranslation } from "react-i18next";
import type { LibraryGame } from "../../../../domain/library/model";
import type { GameSelection } from "../../../../domain/quest/model";
import { playSound } from "../../../../lib/sound";
import { ArcCardButton } from "../ArcDeck/ArcCard";
import { useCardEffects } from "../ArcDeck/ArcCarousel";
import { GameCard } from "../GameCard/GameCard";
import styles from "./GameSelectionStep.module.css";

export function GameSelectionStep({
  games, onSelect, layerPresent, initialItemId, reduceMotion,
}: {
  games: readonly LibraryGame[];
  onSelect: (game: GameSelection, keyboard: boolean) => boolean;
  layerPresent: boolean;
  initialItemId?: string;
  reduceMotion: boolean;
}) {
  const { t } = useTranslation();
  const { carouselDepth, tiltEffects } = useCardEffects("portrait", reduceMotion);
  return (
    <ul className={styles.results} aria-label={t("ui.arc.gameList")}>
      {games.map((game) => {
        const id = gamePickerItemId(game.id, game.installmentId);
        const current = id === initialItemId;
        return (
          <li key={id} data-current={current || undefined}>
            <ArcCardButton item={game} center visible layerPresent={layerPresent} reduceMotion={reduceMotion}
              centeredTiltEffects={carouselDepth && tiltEffects} renderBody={GameCard}
              lift={false}
              aria-current={current || undefined}
              onClick={(event) => {
                if (!layerPresent) return;
                const selected = onSelect({ gameId: game.id, installmentId: game.installmentId ?? null }, event.detail === 0);
                if (selected) playSound("cardSelect");
              }} />
          </li>
        );
      })}
    </ul>
  );
}

export function gamePickerItemId(gameId: string, installmentId?: string | null) {
  return JSON.stringify([gameId, installmentId ?? null]);
}
