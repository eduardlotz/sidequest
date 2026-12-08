import { useTranslation } from "react-i18next";
import type { CompletedSession } from "../../../../domain/quest/model";
import {
  formatCompletedAt,
  formatRunningDuration,
  formatScore,
} from "../../../../lib/format";
import { hydrateQuest, localizeMood } from "../../../../localization/catalog";
import { normalizeLanguage } from "../../../../localization/i18n";
import { GameVisual } from "../../../../shared/ui/GameVisual/GameVisual";
import { ProfilePanel } from "../ProfileDrawer/ProfilePanel";
import styles from "./QuestHistoryDrawer.module.css";
import { QuestCoin } from "../../../../shared/quest-card/QuestCoin/QuestCoin";

export function QuestHistoryDrawer({
  completedSessions,
}: {
  completedSessions: readonly CompletedSession[];
}) {
  const { i18n, t } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);

  return (
    <ProfilePanel
      description={t("ui.history.description")}
      showBack
      title={t("ui.history.title")}
      titleId="quest-history-title"
    >
      {completedSessions.length === 0 ? (
        <div className={styles.emptyState}>
          <strong>{t("ui.history.emptyTitle")}</strong>
          <p>{t("ui.history.emptyBody")}</p>
        </div>
      ) : (
        <ol className={styles.historyList}>
          {completedSessions.map((completion) => {
            const quest = hydrateQuest(
              completion.questId,
              completion.moodId,
              completion.game,
              language,
              completion.snapshot,
            );
            const mood = quest?.mood ?? localizeMood(completion.moodId, language);
            return (
              <li key={completion.id}>
                <div className={styles.historyIdentity}>
                  {/* {completion.game ? (
                    <GameVisual game={completion.game} />
                  ) : (
                    <span className={styles.universalMark} aria-hidden="true">
                      {quest.mood.title.charAt(0)}
                    </span>
                  )} */}
                  <div>
                    <strong>{quest?.name ?? (language === "de" ? "Archivierte Quest" : "Archived quest")}</strong>
                    <span>
                      {completion.game?.name ?? t("ui.history.anyGame")}
                    </span>
                  </div>
                  <time
                    dateTime={new Date(completion.completedAt).toISOString()}
                  >
                    {formatCompletedAt(completion.completedAt, language)}
                  </time>
                </div>
                <dl className={styles.historyMeta}>
                  <div>
                    <dt>{t("ui.history.mood")}</dt>
                    <dd>{mood?.title ?? completion.moodId}</dd>
                  </div>
                  <div>
                    <dt>{t("ui.history.duration")}</dt>
                    <dd>{formatRunningDuration(completion.durationMs)} min</dd>
                  </div>
                  {completion.coin && <div>
                    <dt>{t(`ui.session.coins.${completion.coin}`)}</dt>
                    <dd><QuestCoin variant={completion.coin} rarity={quest?.rarity ?? "standard"} /></dd>
                  </div>}
                </dl>
              </li>
            );
          })}
        </ol>
      )}
    </ProfilePanel>
  );
}
