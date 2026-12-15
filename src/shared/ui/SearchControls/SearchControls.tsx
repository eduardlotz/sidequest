import { forwardRef, useRef, type ButtonHTMLAttributes } from "react";
import {
  MagnifyingGlassIcon,
  SlidersHorizontalIcon,
  XIcon,
} from "@phosphor-icons/react";
import { SolidButton } from "../SolidButton/SolidButton";
import buttonStyles from "../SolidButton/SolidButton.module.css";
import styles from "./SearchControls.module.css";

export function SearchField({
  label,
  clearLabel,
  mainFocus,
  value,
  onChange,
}: {
  label: string;
  clearLabel: string;
  mainFocus?: boolean;
  value: string;
  onChange: (value: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div
      className={`${buttonStyles.button} ${styles.search}`}
      data-size="medium"
      data-variant="secondary"
    >
      <MagnifyingGlassIcon aria-hidden weight="bold" />
      <input
        ref={input}
        data-main-focus={mainFocus || undefined}
        type="search"
        value={value}
        placeholder={label}
        aria-label={label}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <SolidButton
          size="small"
          variant="soft"
          className={styles.clearSearch}
          aria-label={clearLabel}
          iconLeft={<XIcon weight="bold" />}
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
        />
      )}
    </div>
  );
}

export const FilterButton = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & { count: number }
>(function FilterButton({ count, children, ...props }, ref) {
  return (
    <SolidButton
      {...props}
      ref={ref}
      size="medium"
      variant="secondary"
      iconLeft={<SlidersHorizontalIcon aria-hidden weight="fill" />}
    >
      {children}
      {count > 0 && <span className={styles.count}>{count}</span>}
    </SolidButton>
  );
});
