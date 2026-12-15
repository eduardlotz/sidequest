import { useTranslation } from "react-i18next";
import { InfoIcon } from "@phosphor-icons/react/dist/csr/Info";
import { Tooltip } from "../Tooltip/Tooltip";
import styles from "./InfoLabel.module.css";

export function InfoLabel({ label, hint }: { label: string; hint?: string }) {
  return (
    <span className={styles.label}>
      <span>{label}</span>
      {hint && <InfoIndicator label={label} hint={hint} />}
    </span>
  );
}


export function InfoIndicator({
  label, hint, className, openOnClick = true, ariaLabel,
}: {
  label: string;
  hint: string;
  className?: string;
  openOnClick?: boolean;
  ariaLabel?: string;
}) {
  const { t } = useTranslation();
  return (
    <Tooltip content={hint} openOnClick={openOnClick}>
      <button className={[styles.trigger, className].filter(Boolean).join(" ")}
        data-vaul-no-drag type="button" aria-label={ariaLabel ?? t("ui.pool.moreAbout", { label })}>
        <InfoIcon weight="bold" aria-hidden="true" />
      </button>
    </Tooltip>
  );
}
