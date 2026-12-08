import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingOverlay,
  FloatingPortal,
  offset,
  shift,
  size,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useTransitionStyles,
} from "@floating-ui/react";
import { ArrowUpRightIcon, LightbulbIcon } from "@phosphor-icons/react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { QUICK_FADE_DURATION } from "../../../../shared/motion/transitions";
import styles from "./QuestHint.module.css";

type Props = {
  compact: boolean;
  reduceMotion: boolean;
  hint?: string;
  hints?: readonly string[];
  sourceUrl?: string;
  revealed: number;
  onReveal: (count: number) => void;
};

export function QuestHint({ compact, reduceMotion, hint, hints, sourceUrl, revealed, onReveal }: Props) {
  const { t } = useTranslation();
  const id = useId();
  const steps = (Array.isArray(hints) ? hints : [hint])
    .filter((step): step is string => typeof step === "string" && Boolean(step.trim()))
    .slice(0, 3);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const focusLastRef = useRef(false);
  const hasNext = revealed < steps.length;
  const title = t(steps.length ? "ui.session.hintTitle" : "ui.session.community");
  const { refs, context, floatingStyles } = useFloating({
    open,
    onOpenChange(next) {
      if (next && steps.length && revealed === 0) onReveal(1);
      setOpen(next);
    },
    placement: "top",
    strategy: "fixed",
    whileElementsMounted: compact ? undefined : autoUpdate,
    middleware: compact ? [] : [
      offset(8),
      flip({ padding: 14 }),
      shift({ padding: 14 }),
      size({
        padding: 14,
        apply({ availableHeight, elements }) {
          elements.floating.style.setProperty("--hint-available-height", `${availableHeight}px`);
        },
      }),
    ],
  });
  const click = useClick(context);
  const dismiss = useDismiss(context, { outsidePressEvent: "click" });
  const { isMounted, styles: fadeStyles } = useTransitionStyles(context, {
    duration: reduceMotion ? 0 : QUICK_FADE_DURATION * 1000,
    common: { transitionTimingFunction: "ease-out" },
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([click, dismiss]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || !open) return;
    const latest = list.querySelector<HTMLLIElement>("li:last-child");
    if (latest) list.scrollTop = latest.offsetTop;
    if (focusLastRef.current) {
      focusLastRef.current = false;
      list.focus({ preventScroll: true });
    }
  }, [open, revealed]);

  if (!steps.length && !sourceUrl) return null;

  const panel = (
    <FloatingFocusManager
      context={context}
      disabled={!open}
      initialFocus={listRef}
      modal={compact}
      visuallyHiddenDismiss={t("ui.session.closeHint")}
    >
      <section
        ref={refs.setFloating}
        id={id}
        role="dialog"
        aria-modal={compact || undefined}
        aria-label={title}
        inert={!open}
        className={styles.panel}
        data-compact={compact || undefined}
        style={compact ? undefined : { ...floatingStyles, ...fadeStyles }}
        {...getFloatingProps()}
      >
        <div ref={listRef} className={styles.clues} tabIndex={0} role="region" aria-label={title}>
          {steps.length > 0 && (
            <ol className={styles.list} data-single={steps.length === 1 || undefined} aria-live="polite">
              {steps.slice(0, revealed).map((step, index) => <li key={index}>{step}</li>)}
            </ol>
          )}
          {sourceUrl && <a className={styles.source} href={sourceUrl} target="_blank" rel="noreferrer">
            {t("ui.session.communitySource")}
            <ArrowUpRightIcon weight="bold" aria-hidden="true" />
          </a>}
        </div>
        {hasNext && (
          <button className={styles.next} type="button" onClick={(event) => {
            if (revealed + 1 === steps.length) {
              focusLastRef.current = event.currentTarget === document.activeElement;
            }
            onReveal(Math.min(revealed + 1, steps.length));
          }}>
            {t("ui.session.nextHint")}
          </button>
        )}
      </section>
    </FloatingFocusManager>
  );

  return (
    <div className={styles.slot}>
      <button
        ref={refs.setReference}
        className={styles.trigger}
        type="button"
        {...getReferenceProps({
          "aria-haspopup": "dialog",
          "aria-expanded": open,
          "aria-controls": open ? id : undefined,
        })}
      >
        <LightbulbIcon weight="bold" aria-hidden="true" />
        {t(steps.length ? "ui.session.hint" : "ui.session.community")}
      </button>
      {(reduceMotion ? open : isMounted) && <FloatingPortal>
        {compact ? (
          <FloatingOverlay
            className={styles.overlay}
            lockScroll={open}
            inert={!open}
            style={fadeStyles}
          >
            {panel}
          </FloatingOverlay>
        ) : panel}
      </FloatingPortal>}
    </div>
  );
}
