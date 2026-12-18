import { motion, useMotionTemplate, useTransform } from "motion/react";
import type { CSSProperties } from "react";
import { useTiltEffect } from "../../../../hooks/useTiltEffect";
import { useMediaQuery } from "../../../../shared/hooks/useMediaQuery";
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
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  return (
    <motion.div className={styles.starters} role="group" aria-label={label}
      data-reduced={reduceMotion || undefined}
      initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.12, ease: "easeOut" }}>
      {choices.map((id, index) => (
        <StarterButton key={id} id={id} index={index} lang={lang}
          current={id === initialChoice} mainFocus={id === focused}
          tilt={canHover && !reduceMotion} onSelect={onSelect} />
      ))}
    </motion.div>
  );
}

type StarterButtonProps = Pick<Props, "lang" | "onSelect"> & {
  id: Starter;
  index: number;
  current: boolean;
  mainFocus: boolean;
  tilt: boolean;
};

function StarterButton({ id, index, lang, current, mainFocus, tilt, onSelect }: StarterButtonProps) {
  const { sticker, stickerLabel, subtitle } = cards[id];
  const { handlePointerEnter, handlePointerMove, handlePointerLeave, rotateX, rotateY, scale } =
    useTiltEffect({ maxGlare: 0, maxTilt: 40, hoverScale: 1.055, reduceMotion: !tilt });
  const x = useTransform(rotateY, angle => -0.38 * angle);
  const y = useTransform(rotateX, angle => 0.075 * angle);
  // Keep the lower edge clear of the label when tilting on both axes.
  const transform = useMotionTemplate`perspective(320px) translate(${x}px, ${y}px) scale(${scale}) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;

  return (
    <button type="button" className={styles.sticker}
      data-sound-click-skip
      data-current={current || undefined}
      data-main-focus={mainFocus || undefined} aria-description={subtitle[lang]}
      style={{ "--stagger": index } as CSSProperties}
      onPointerEnter={tilt ? handlePointerEnter : undefined}
      onPointerMove={tilt ? handlePointerMove : undefined}
      onPointerLeave={tilt ? handlePointerLeave : undefined}
      onPointerCancel={tilt ? handlePointerLeave : undefined}
      onClick={(event) => {
        if (onSelect(id, event.detail === 0)) playSound("stickerSelect");
      }}>
      <motion.img className={styles.art} src={sticker} alt="" draggable={false} width={445} height={303}
        style={tilt ? { transform } : undefined} />
      <span className={styles.stickerLabel}>{stickerLabel[lang]}</span>
    </button>
  );
}
