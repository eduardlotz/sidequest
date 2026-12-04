import { FloatingFocusManager, useClick, useDismiss, useFloating, useInteractions } from "@floating-ui/react";
import { ArrowUpRightIcon, LightbulbIcon, XIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "./QuestHint.module.css";

type Props = {
  hint?: string;
  sourceUrl?: string;
  reduceMotion: boolean;
};

const surfaceSpring = { type: "spring", stiffness: 420, damping: 34, mass: 0.8 } as const;

export function QuestHint({ hint, sourceUrl, reduceMotion }: Props) {
  const { t } = useTranslation();
  const id = useId();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { refs, context } = useFloating({ open, onOpenChange: setOpen });
  const click = useClick(context);
  const dismiss = useDismiss(context, { outsidePressEvent: "click" });
  const { getReferenceProps, getFloatingProps } = useInteractions([click, dismiss]);
  const title = t(hint ? "ui.session.hintTitle" : "ui.session.community");

  return (
    <div className={styles.slot} data-hint-open={open || undefined}>
      <div className={styles.anchor}>
        <motion.div
          className={styles.surface}
          data-open={open || undefined}
          layout={!reduceMotion}
          initial={false}
          animate={{ borderRadius: open ? 18 : 16 }}
          transition={reduceMotion ? { duration: 0 } : {
            layout: surfaceSpring,
            borderRadius: { duration: 0.22, ease: "easeOut" },
          }}
        >
          <motion.button
            ref={refs.setReference}
            className={styles.trigger}
            type="button"
            hidden={open}
            initial={false}
            animate={{ opacity: open ? 0 : 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.15, delay: reduceMotion || open ? 0 : 0.06 }}
            {...getReferenceProps({
              "aria-expanded": open,
              "aria-controls": open ? id : undefined,
              "aria-haspopup": "dialog",
            })}
          >
            <LightbulbIcon weight="bold" aria-hidden="true" />
            {t(hint ? "ui.session.hint" : "ui.session.community")}
          </motion.button>
          {open && (
            <FloatingFocusManager context={context} initialFocus={closeRef} modal={false}>
              <motion.div
                ref={refs.setFloating}
                id={id}
                className={styles.dialog}
                role="dialog"
                aria-labelledby={`${id}-title`}
                layout={reduceMotion ? false : "position"}
                initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
                {...getFloatingProps()}
              >
                <header className={styles.header}>
                  <strong id={`${id}-title`}>{title}</strong>
                  <button
                    ref={closeRef}
                    className={styles.close}
                    type="button"
                    aria-label={t("ui.session.closeHint")}
                    onClick={() => setOpen(false)}
                  >
                    <XIcon weight="bold" aria-hidden="true" />
                  </button>
                </header>
                <div className={styles.body}>
                  {hint && <p>{hint}</p>}
                  {sourceUrl && (
                    <a href={sourceUrl} target="_blank" rel="noreferrer">
                      {t("ui.session.communitySource")}
                      <ArrowUpRightIcon weight="bold" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.div>
            </FloatingFocusManager>
          )}
        </motion.div>
      </div>
    </div>
  );
}
