import classNames from "classnames";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer";
import { DiscussForm } from "@/widgets/discuss-form";
import { HeroImage } from "@/widgets/hero-image";
import { WorkStages } from "@/widgets/work-stages";
import { RunningLine } from "@/widgets/running-line/RunningLine";
import { RunningLineCases } from "@/widgets/running-line-cases/RunningLineCases";
import { AutoWriteTextMain } from "@/widgets/auto-write-text-main/AutoWriteTextMain";
import { CasesGrid } from "@/widgets/cases-grid/CasesGrid";
import { CasesSlider } from "@/widgets/cases-slider/CasesSlider";
import { StatsBlock } from "@/widgets/stats-block/StatsBlock";
import { Advantages } from "@/widgets/advantages/Advantages";
import { AboutCard } from "@/shared/ui";
import { ArrowRightIcon, LogoAnimation } from "@/shared/ui";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "REDCAT - цифровые продукты",
  description: "Создаем цифровые продукты, которые масштабируют и поддерживают бизнес.",
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main className={classNames("page-container", styles.main)}>
        {}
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
          <Link href="/discuss" className={classNames(styles.ctaButton, "text-button")}>
            обсудить проект <ArrowRightIcon size={22} className={styles.ctaIcon} />
          </Link>
        </section>

        <section className={styles.runningSection}>
          <RunningLine />
          <AutoWriteTextMain />
          <StatsBlock />
          <Advantages />
        </section>

        <CasesSlider />
        <CasesGrid limit={5} />

        {}
        <RunningLineCases />
        <WorkStages />
        <HeroImage />

        <div id="discuss-form" className={styles.discussAnchor}>
          <DiscussForm />
        </div>

        <AboutCard />
      </main>
      <Footer />
    </>
  );
}
