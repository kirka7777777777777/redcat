"use client";

import classNames from "classnames";
import { Header } from "@/widgets/header/Header";
import { ArrowRightIcon } from "@/shared//ui/icons";
import { LogoAnimation} from "@/shared/ui/LogoAnimation";
import { RunningLine } from "@/widgets/running-line/RunningLine";
import { CasesGrid } from "@/widgets/cases-grid/CasesGrid";
import { CasesSlider } from "@/widgets/cases-slider/CasesSlider";
import { StatsBlock } from "@/widgets/stats-block/StatsBlock";
import { Advantages } from "@/widgets/advantages/Advantages";
import styles from "./page.module.scss";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="page-container" style={{ minHeight: "2500px" }}>
        <section className={styles.heroLogo}>
          <div className={styles.heroLogoAnimation}>
            <LogoAnimation animate />
          </div>
        </section>

        <section className={styles.ctaBlock}>
          <p className={classNames(styles.ctaText, "heading-hero")}>
            Создаём цифровые продукты,<br />
            которые работают, когда мы уходим
          </p>
          <a href="#обсудить-проект" className={classNames(styles.ctaButton, "text-button")}>
            обсудить проект <ArrowRightIcon size={22} className={styles.ctaIcon} />
          </a>
        </section>
        <section className={styles.runningSection}>
          <RunningLine />
          <StatsBlock />
          <Advantages />
        </section>
        <CasesSlider />
        <CasesGrid />
      </main>
    </>
  );
}
