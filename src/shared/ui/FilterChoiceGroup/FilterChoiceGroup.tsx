import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { SelectionRow } from "../SelectionRow/SelectionRow";
import { SolidButton } from "../SolidButton/SolidButton";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden";

type Choice<Id extends string> = {
  id: Id;
  label: string;
  selected: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  description?: string;
};

export function FilterChoiceGroup<Id extends string>({
  label,
  choices,
  mode,
  className,
  mainFocus,
  onChange,
}: {
  label: string;
  choices: readonly Choice<Id>[];
  mode: "radio" | "toggle" | "checkbox";
  className?: string;
  mainFocus?: boolean;
  onChange: (id: Id) => void;
}) {
  const { t } = useTranslation();
  const helpId = useId();
  const [lastFocusedId, setLastFocusedId] = useState<Id>();
  const radio = mode === "radio";
  const composite = radio || choices.length > 5;
  const enabled = choices.filter((choice) => !choice.disabled);
  const selected = enabled.find((choice) => choice.selected);
  const remembered = radio ? undefined : enabled.find((choice) => choice.id === lastFocusedId);
  const tabStop = (remembered ?? selected ?? enabled[0])?.id;

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const index = enabled.findIndex((choice) => choice.id === target.dataset.filterChoice);
    if (index < 0) return;

    let nextIndex: number;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + enabled.length) % enabled.length;
        break;
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % enabled.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = enabled.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const next = enabled[nextIndex];
    event.currentTarget
      .querySelector<HTMLButtonElement>(`[data-filter-choice="${CSS.escape(next.id)}"]`)
      ?.focus();
    if (radio && !next.selected) onChange(next.id);
  }

  if (!choices.length) return null;

  return (
    <div
      className={className}
      role={radio ? "radiogroup" : composite ? "toolbar" : "group"}
      aria-label={label}
      aria-orientation={composite && mode === "checkbox" ? "vertical" : undefined}
      aria-describedby={composite ? helpId : undefined}
      onKeyDown={composite ? navigate : undefined}
    >
      {composite && (
        <VisuallyHidden id={helpId}>
          {t(radio ? "ui.pool.radioKeyboardHelp" : "ui.pool.toggleKeyboardHelp")}
        </VisuallyHidden>
      )}
      {choices.map((choice) => {
        const buttonProps = {
          "data-filter-choice": choice.id,
          "data-main-focus": (mainFocus && choice.id === tabStop) || undefined,
          disabled: choice.disabled,
          tabIndex: composite ? (choice.id === tabStop ? 0 : -1) : undefined,
          onFocus: composite && !radio ? () => setLastFocusedId(choice.id) : undefined,
          onClick: () => {
            if (!radio || !choice.selected) onChange(choice.id);
          },
        };
        return mode === "checkbox" ? (
          <SelectionRow key={choice.id} {...buttonProps} selected={choice.selected} icon={choice.icon} outline>
            {choice.label}
            {choice.description && <small>{choice.description}</small>}
          </SelectionRow>
        ) : (
          <SolidButton
            key={choice.id}
            {...buttonProps}
            iconLeft={choice.icon}
            title={choice.description}
            aria-description={choice.description}
            size="medium"
            variant={choice.selected ? "primary" : "soft"}
            role={radio ? "radio" : undefined}
            aria-checked={radio ? choice.selected : undefined}
            aria-pressed={radio ? undefined : choice.selected}
          >
            {choice.label}
          </SolidButton>
        );
      })}
    </div>
  );
}
