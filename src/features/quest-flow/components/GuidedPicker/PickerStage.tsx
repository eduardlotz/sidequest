import { AnimatePresence, motion, useIsPresent } from "motion/react";
import type { ReactNode } from "react";
import { usePickerStagger } from "./usePickerStagger";
import { FlowFrame } from "../../../../shared/ui/FlowFrame/FlowFrame";
import layout from "../../QuestFlowLayout.module.css";
import { controlFade } from "../SelectionLayer/selectionMotion";
import type { prompts } from "./choices";
import styles from "./GuidedPicker.module.css";

type Props = {
  step: keyof typeof prompts;
  deck: ReactNode;
  prompt: string;
  reduceMotion: boolean;
  search?: ReactNode;
  query?: string;
  children?: ReactNode;
  footer: ReactNode;
};

export function PickerStage({ deck, ...props }: Props) {
  const present = useIsPresent();
  return (
    <>
      <div className={styles.deck} data-docked={props.step !== "home" || undefined}>
        {deck}
      </div>
      <AnimatePresence propagate>
        {/* Stop submitting the panel as an entering child while its parent exits. */}
        {present && <PickerPanel key={props.step} {...props} />}
      </AnimatePresence>
    </>
  );
}

function PickerPanel({ step, prompt, reduceMotion, search, query, children, footer }: Omit<Props, "deck">) {
  const gamePicker = step === "game" || step === "custom";
  const { present, scrollRef } = usePickerStagger(gamePicker, reduceMotion);
  const fade = controlFade(reduceMotion);
  if (step === "home") {
    return (
      <div inert={!present} className={styles.home}>
        <header className={layout.selectionHeader}>
          <motion.h2 {...fade}>{prompt}</motion.h2>
        </header>
        <motion.div {...fade} className={layout.pickerToggle}>{footer}</motion.div>
      </div>
    );
  }

  return (
    <div className={styles.panel} data-step={step} inert={!present}>
      <motion.header {...fade} className={layout.selectionHeader}>
        <h2>{prompt}</h2>
        {search}
      </motion.header>
      <FlowFrame scrollElementRef={scrollRef} scrollKey={query} showScrollButton={false}
        initialScrollTop={query ? 0 : currentChoiceOffset}
        footer={gamePicker ? footer : <motion.div {...fade}>{footer}</motion.div>}>
        {children}
      </FlowFrame>
    </div>
  );
}

function currentChoiceOffset(viewport: HTMLDivElement) {
  const current = viewport.querySelector<HTMLElement>("[data-current]");
  return current ? current.offsetTop - (viewport.clientHeight - current.offsetHeight) / 2 : 0;
}
