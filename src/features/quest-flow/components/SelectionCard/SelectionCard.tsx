import type { ReactNode } from "react";
import styles from "./SelectionCard.module.css";

export function SelectionCardBody({ children, className, contentClassName }: {
  children: ReactNode;
  className: string;
  contentClassName?: string;
}) {
  return (
    <span className={`${styles.selectionCardBody} ${className}`}>
      <span className={[styles.selectionCardContent, contentClassName].filter(Boolean).join(" ")}>
        {children}
      </span>
    </span>
  );
}
