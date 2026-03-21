"use client";
import classNames from "classnames";
import { useRouter } from "next/navigation";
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

export default function HomePage() {
  const router = useRouter();

  const handleDiscussClick = () => {
    router.push("/discuss");
  };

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
          <button
            type="button"
            className={classNames(styles.ctaButton, "text-button")}
            onClick={handleDiscussClick}
          >
            обсудить проект <ArrowRightIcon size={22} className={styles.ctaIcon} />
          </button>
        </section>

        <section className={styles.runningSection}>
          <RunningLine />
          <AutoWriteTextMain />
          <StatsBlock />
          <Advantages />
        </section>

        <CasesSlider />
        <CasesGrid />

        {/* Вторая часть блоков (из версии коллеги) */}
        <RunningLineCases />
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
