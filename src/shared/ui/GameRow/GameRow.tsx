import type { MouseEventHandler, ReactNode } from "react";
import type { GameReference } from "../../../data/gameTypes";
import { GameVisual } from "../GameVisual/GameVisual";
import styles from "./GameRow.module.css";

type Props = {
  game: GameReference;
  title?: string;
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
  current?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export function GameRow({ game, title = game.name, children, actions, className, current, onClick }: Props) {
  const content = <>
    <GameVisual game={game} />
    <span className={styles.copy}>
      <strong>{title}</strong>
      {children}
    </span>
    {actions}
  </>;
  const classes = [styles.row, className].filter(Boolean).join(" ");
  return onClick ? (
    <button className={classes} type="button" aria-current={current || undefined} onClick={onClick}>{content}</button>
  ) : (
    <div className={classes}>{content}</div>
  );
}
