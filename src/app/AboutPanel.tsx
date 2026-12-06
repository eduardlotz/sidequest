import { useTranslation } from "react-i18next";
import { WordmarkLogo } from "../assets/wordmark";
import { CURATED_GAMES } from "../data/games";
import { QUEST_CORES } from "../data/quests";
import { RETIRED_QUEST_IDS } from "../data/quests/retired";
import { TiltedElement } from "../shared/ui/TiltedElement/TiltedElement";
import styles from "./AboutPanel.module.css";

const questCount = QUEST_CORES.filter(({ id }) => !RETIRED_QUEST_IDS.has(id)).length;
const curatedGameCount = CURATED_GAMES.reduce((count, game) => count + (game.installments.length || 1), 0);

type Props = {
  reduceMotion: boolean;
};

export function AboutPanel({ reduceMotion }: Props) {
  const { t } = useTranslation();

  return (
    <section className={styles.aboutContent} aria-labelledby="about-title">
      <header className={styles.aboutIntro}>
        <h2 id="about-title">{t("ui.about.title")}</h2>
        <p>{t("ui.about.description")}</p>
      </header>

      <div className={styles.aboutBody}>
        <section className={styles.aboutSection}>
          <h3>{t("ui.about.stepsHeading")}</h3>
          <ol className={styles.aboutSteps}>
            <li>{t("ui.about.step1")}</li>
            <li>{t("ui.about.step2")}</li>
            <li>{t("ui.about.step3")}</li>
          </ol>
          <p>{t("ui.about.questSourcesBody", { questCount, curatedGameCount })}</p>
          <p>{t("ui.about.questFamiliesBody")}</p>
          <p>{t("ui.about.sessionBody")}</p>
        </section>

        <section className={styles.aboutSection}>
          <h3>{t("ui.about.collectionHeading")}</h3>
          <p>{t("ui.about.collectionBody")}</p>
          <p>{t("ui.about.collectionFavorites")}</p>
        </section>

        <section className={styles.aboutSection}>
          <h3>{t("ui.about.mismatchHeading")}</h3>
          <p>{t("ui.about.mismatchBody")}</p>
        </section>
      </div>

      <footer className={styles.aboutCredit}>
        <div className={styles.aboutLinks}>
          <span>
            {t("ui.about.madeBy")}{" "}
            <a href="https://eduardlotz.de" rel="noreferrer" target="_blank">
              Eduard Lotz
            </a>
          </span>
          <a href="https://github.com/eduardlotz/sidequest" rel="noreferrer" target="_blank">
            {t("ui.about.feedbackLink")}
          </a>
        </div>
        <TiltedElement
          className={styles.aboutWordmarkTilt}
          innerClassName={styles.aboutWordmarkVisual}
          reduceMotion={reduceMotion}
        >
          <WordmarkLogo width={80} />
        </TiltedElement>
      </footer>
    </section>
  );
}
