import { useIsPresent } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: (present: boolean) => ReactNode;
  className: string;
  hidden: boolean;
  picker?: boolean;
};

export function SelectionLayer({ children, className, hidden, picker }: Props) {
  const present = useIsPresent();
  return (
    <div
      className={className}
      aria-hidden={hidden || !present || undefined}
      inert={hidden || !present}
      style={{ pointerEvents: present ? undefined : "none", zIndex: picker ? 2 : 1 }}
    >
      {children(present)}
    </div>
  );
}
