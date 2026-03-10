"use client";

import { Header } from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer";
import { DiscussForm } from "@/widgets/discuss-form";
import { HeroImage } from "@/widgets/hero-image";
import { WorkStages } from "@/widgets/work-stages";
import { RunningLineRight } from "@/widgets/running-line-right";
import { AboutCard } from "@/shared/ui";
import { ArrowRightIcon, LogoAnimation } from "@/shared/ui";
import { RunningLine } from "@/widgets/running-line/RunningLine";
import { RunningLineText } from "@/widgets/running-line-text/RunningLineText";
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
          <p className={styles.ctaText}>
            Создаём цифровые продукты,<br />
            которые работают, когда мы уходим
          </p>
          <a
            href="/discuss"
            className={styles.ctaButton}
          >
            обсудить проект <ArrowRightIcon size={22} className={styles.ctaIcon} />
          </a>
        </section>
        <section className={styles.runningSection}>
          <RunningLine />
          <RunningLineText />
        </section>
      </main>
      <RunningLineRight />
      <WorkStages />
      <HeroImage />
      <div id="discuss-form" style={{ scrollMarginTop: "120px" }}>
        <DiscussForm />
      </div>
      <AboutCard />
      <Footer />
    </>
  );
}
