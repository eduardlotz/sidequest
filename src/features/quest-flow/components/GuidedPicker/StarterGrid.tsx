import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { playSound } from "../../../../lib/sound";
import type { GuideChoice } from "../../../../domain/quest/guidance";
import { cards, type Starter } from "./choices";
import styles from "./GuidedPicker.module.css";

type Props = {
  choices: readonly Starter[];
  initialChoice?: GuideChoice;
  lang: 0 | 1;
  label: string;
  reduceMotion: boolean;
  onSelect: (id: Starter, keyboard: boolean) => boolean;
};

export function StarterGrid({ choices, initialChoice, lang, label, reduceMotion, onSelect }: Props) {
  const focused = choices.find((id) => id === initialChoice) ?? choices[0];
  return (
    <motion.div className={styles.starters} role="group" aria-label={label}
      data-reduced={reduceMotion || undefined}
      initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.12, ease: "easeOut" }}>
      {choices.map((id, index) => {
        const { sticker, title, subtitle } = cards[id];
        return (
          <button key={id} type="button" className={styles.sticker}
            data-current={id === initialChoice || undefined}
            data-main-focus={id === focused || undefined} aria-description={subtitle[lang]}
            style={{ "--stagger": index } as CSSProperties}
            onClick={(event) => {
              if (onSelect(id, event.detail === 0)) playSound("cardSelect");
            }}>
            <img className={styles.art} src={sticker} alt="" draggable={false} width={445} height={302} />
            <span>{title[lang]}</span>
          </button>
        );
      })}
    </motion.div>
  );
}
