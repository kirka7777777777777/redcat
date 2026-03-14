"use client";
import classNames from "classnames";
import { Header } from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer";
import { DiscussForm } from "@/widgets/discuss-form";
import { HeroImage } from "@/widgets/hero-image";
import { WorkStages } from "@/widgets/work-stages";
import { RunningLine } from "@/widgets/running-line/RunningLine";
import { RunningLineRight } from "@/widgets/running-line-right";
import { RunningLineText } from "@/widgets/running-line-text/RunningLineText";
import { CasesGrid } from "@/widgets/cases-grid/CasesGrid";
import { CasesSlider } from "@/widgets/cases-slider/CasesSlider";
import { StatsBlock } from "@/widgets/stats-block/StatsBlock";
import { Advantages } from "@/widgets/advantages/Advantages";
import { AboutCard } from "@/shared/ui";
import { ArrowRightIcon, LogoAnimation } from "@/shared/ui";
import styles from "./page.module.scss";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="page-container" style={{ minHeight: "2500px" }}>
        {/* Первая часть блоков */}
        <section className={styles.heroLogo}>
          <div className={styles.heroLogoAnimation}>
            <LogoAnimation animate />
          </div>
        </section>

        <section className={styles.ctaBlock}>
          <p className={classNames(styles.ctaText, "heading-hero")}>
            Создаём цифровые продукты,
            <br />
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

        {/* Вторая часть блоков (из версии коллеги) */}
        <section className={styles.runningSection}>
          <RunningLineText />
        </section>

        <RunningLineRight />
        <WorkStages />
        <HeroImage />

        <div id="discuss-form" style={{ scrollMarginTop: "120px" }}>
          <DiscussForm />
        </div>

        <AboutCard />
      </main>
      <Footer />
    </>
  );
}
