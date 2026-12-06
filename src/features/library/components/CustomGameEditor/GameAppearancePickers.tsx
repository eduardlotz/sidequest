import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { GAME_ICON_IDS, type GameColorId, type GameIconId } from "../../../../data/gameTypes";
import { GAME_PICKER_COLOR_IDS, gameColor } from "../../../../data/gameVisuals";
import { LIBRARY_SELECTION_SPRING } from "../../../../shared/motion/transitions";
import { GameVisual } from "../../../../shared/ui/GameVisual/GameVisual";
import { SolidButton } from "../../../../shared/ui/SolidButton/SolidButton";
import { VisuallyHidden } from "../../../../shared/ui/VisuallyHidden/VisuallyHidden";
import { ChevronIcon } from "../LibraryIcons";
import styles from "./CustomGameEditor.module.css";

const ICONS_PER_ROW = 5;
const ICON_ROWS_PER_PAGE = 2;
const ICONS_PER_PAGE = ICONS_PER_ROW * ICON_ROWS_PER_PAGE;
const ICON_PAGE_COUNT = Math.ceil(GAME_ICON_IDS.length / ICONS_PER_PAGE);

type Props = {
  iconId: GameIconId;
  colorId: GameColorId;
  reduceMotion: boolean;
  onIconChange: (icon: GameIconId) => void;
  onColorChange: (color: GameColorId) => void;
};

export function GameAppearancePickers({ iconId, colorId, reduceMotion, onIconChange, onColorChange }: Props) {
  const { t } = useTranslation();
  const id = useId();
  const iconViewportRef = useRef<HTMLDivElement>(null);
  const colorScrollRef = useRef<HTMLFieldSetElement>(null);
  const [iconPage, setIconPage] = useState(() => Math.floor(GAME_ICON_IDS.indexOf(iconId) / ICONS_PER_PAGE));
  const [focusedIcon, setFocusedIcon] = useState<GameIconId | null>(null);
  const [colors] = useState(() => GAME_PICKER_COLOR_IDS.includes(colorId)
    ? GAME_PICKER_COLOR_IDS
    : [...GAME_PICKER_COLOR_IDS, colorId]);
  const [colorEdges, setColorEdges] = useState({ left: false, right: false });
  const transition = reduceMotion ? { duration: 0 } : LIBRARY_SELECTION_SPRING;
  const scrollBehavior = reduceMotion ? "instant" : "smooth";

  const showIconPage = useCallback((page: number, behavior: ScrollBehavior) => {
    const viewport = iconViewportRef.current;
    if (!viewport) return;
    const nextPage = Math.max(0, Math.min(ICON_PAGE_COUNT - 1, page));
    setIconPage(nextPage);
    viewport.scrollTo({ left: nextPage * viewport.clientWidth, behavior });
  }, []);

  useLayoutEffect(() => {
    showIconPage(Math.floor(GAME_ICON_IDS.indexOf(iconId) / ICONS_PER_PAGE), "instant");
  }, [iconId, showIconPage]);

  useEffect(() => {
    const viewport = colorScrollRef.current;
    if (!viewport) return;
    const updateEdges = () => {
      setColorEdges({
        left: viewport.scrollLeft > 4,
        right: viewport.scrollWidth - viewport.clientWidth - viewport.scrollLeft > 4,
      });
    };
    const resize = new ResizeObserver(updateEdges);
    resize.observe(viewport);
    viewport.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();
    return () => {
      resize.disconnect();
      viewport.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function moveIconFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.metaKey || event.shiftKey) return;
    if (event.ctrlKey && event.key !== "Home" && event.key !== "End") return;
    const last = GAME_ICON_IDS.length - 1;
    const rowStart = index - index % ICONS_PER_ROW;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = Math.max(0, index - 1); break;
      case "ArrowRight": next = Math.min(last, index + 1); break;
      case "ArrowUp": next = rowStart === 0 ? index : index - ICONS_PER_ROW; break;
      case "ArrowDown": next = rowStart + ICONS_PER_ROW > last ? index : Math.min(last, index + ICONS_PER_ROW); break;
      case "Home": next = event.ctrlKey ? 0 : rowStart; break;
      case "End": next = event.ctrlKey ? last : Math.min(last, rowStart + ICONS_PER_ROW - 1); break;
      default: return;
    }
    event.preventDefault();
    iconViewportRef.current?.querySelector<HTMLButtonElement>(
      `[data-icon="${GAME_ICON_IDS[next]}"]`,
    )?.focus({ preventScroll: true });
  }

  function changeColorWithArrows(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowUp": next = (index - 1 + colors.length) % colors.length; break;
      case "ArrowRight":
      case "ArrowDown": next = (index + 1) % colors.length; break;
      default: return;
    }
    event.preventDefault();
    onColorChange(colors[next]);
    colorScrollRef.current?.querySelector<HTMLButtonElement>(
      `[data-color="${colors[next]}"]`,
    )?.focus();
  }

  return (
    <>
      <fieldset className={styles.picker}>
        <legend id={`${id}-icon`}>{t("ui.library.gameIcon")}</legend>
        <VisuallyHidden id={`${id}-icon-help`}>{t("ui.library.iconKeyboardHelp")}</VisuallyHidden>
        <div
          className={styles.iconViewport}
          ref={iconViewportRef}
          role="grid"
          tabIndex={-1}
          aria-labelledby={`${id}-icon`}
          aria-describedby={`${id}-icon-help`}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocusedIcon(null);
          }}
          onScroll={(event) => {
            const viewport = event.currentTarget;
            if (viewport.clientWidth > 0) {
              const page = Math.round(viewport.scrollLeft / viewport.clientWidth);
              setIconPage(Math.max(0, Math.min(ICON_PAGE_COUNT - 1, page)));
            }
          }}
        >
          <div className={styles.iconGrid} role="presentation" style={{ "--picker-columns": ICONS_PER_ROW } as CSSProperties}>
            {Array.from({ length: ICON_PAGE_COUNT }, (_, page) => {
              const pageIcons = GAME_ICON_IDS.slice(page * ICONS_PER_PAGE, (page + 1) * ICONS_PER_PAGE);
              return (
                <div className={styles.iconPage} role="presentation" key={page}>
                  {Array.from({ length: Math.ceil(pageIcons.length / ICONS_PER_ROW) }, (_, row) => (
                    <div className={styles.iconRow} role="row" key={row}>
                      {pageIcons.slice(row * ICONS_PER_ROW, (row + 1) * ICONS_PER_ROW).map((icon, column) => (
                        <div role="gridcell" key={icon}>
                          <button
                            data-icon={icon}
                            type="button"
                            tabIndex={(focusedIcon ?? iconId) === icon ? 0 : -1}
                            aria-label={t("ui.library.iconChoice", { icon: t(`ui.library.icons.${icon}`) })}
                            aria-pressed={iconId === icon}
                            onClick={() => onIconChange(icon)}
                            onFocus={() => {
                              setFocusedIcon(icon);
                              showIconPage(page, "instant");
                            }}
                            onKeyDown={(event) => moveIconFocus(event, page * ICONS_PER_PAGE + row * ICONS_PER_ROW + column)}
                          >
                            <motion.span
                              className={styles.iconChoiceVisual}
                              initial={false}
                              animate={{ scale: iconId === icon ? 0.82 : 1 }}
                              transition={transition}
                            >
                              <GameVisual size="picker" game={{ id: "preview", name: "", source: "custom", iconId: icon, colorId }} />
                            </motion.span>
                          </button>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
        <nav className={styles.pagination} aria-label={t("ui.library.gameIcon")}>
          <SolidButton
            data-direction="previous"
            tabIndex={-1}
            disabled={iconPage === 0}
            aria-label={t("ui.library.previousIcons")}
            iconLeft={<ChevronIcon className={styles.previous} />}
            size="small"
            variant="soft"
            onClick={() => showIconPage(iconPage - 1, scrollBehavior)}
          />
          {Array.from({ length: ICON_PAGE_COUNT }, (_, page) => (
            <button
              type="button"
              key={page}
              tabIndex={-1}
              aria-label={t("ui.library.iconPage", { page: page + 1 })}
              aria-current={page === iconPage ? "page" : undefined}
              onClick={() => showIconPage(page, scrollBehavior)}
            />
          ))}
          <SolidButton
            data-direction="next"
            tabIndex={-1}
            disabled={iconPage === ICON_PAGE_COUNT - 1}
            aria-label={t("ui.library.nextIcons")}
            iconLeft={<ChevronIcon />}
            size="small"
            variant="soft"
            onClick={() => showIconPage(iconPage + 1, scrollBehavior)}
          />
        </nav>
      </fieldset>
      <div className={styles.colorPicker}>
        <fieldset className={styles.colors} ref={colorScrollRef} role="radiogroup" aria-labelledby={`${id}-color`}>
          <legend id={`${id}-color`}>{t("ui.library.gameColor")}</legend>
          {colors.map((color, index) => (
            <button
              key={color}
              data-color={color}
              type="button"
              role="radio"
              tabIndex={colorId === color ? 0 : -1}
              style={{ "--swatch": gameColor(color).color } as CSSProperties}
              aria-label={t(`ui.library.colorNames.${color}`)}
              aria-checked={colorId === color}
              onClick={() => onColorChange(color)}
              onKeyDown={(event) => changeColorWithArrows(event, index)}
            >
              <motion.span
                className={styles.colorChoiceVisual}
                initial={false}
                animate={{ scale: colorId === color ? 0.84 : 1 }}
                transition={transition}
              />
            </button>
          ))}
        </fieldset>
        {colorEdges.left && (
          <SolidButton
            className={styles.moreColors}
            data-direction="previous"
            tabIndex={-1}
            size="small"
            variant="soft"
            aria-label={t("ui.library.previousColors")}
            iconLeft={<ChevronIcon className={styles.previous} />}
            onClick={() => colorScrollRef.current?.scrollBy({ left: -192, behavior: scrollBehavior })}
          />
        )}
        {colorEdges.right && (
          <SolidButton
            className={styles.moreColors}
            data-direction="next"
            tabIndex={-1}
            size="small"
            variant="soft"
            aria-label={t("ui.library.moreColors")}
            iconLeft={<ChevronIcon />}
            onClick={() => colorScrollRef.current?.scrollBy({ left: 192, behavior: scrollBehavior })}
          />
        )}
      </div>
    </>
  );
}
