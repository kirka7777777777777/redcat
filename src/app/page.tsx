"use client";

import classNames from "classnames";
import { Header } from "@/widgets/header/Header";
import { ArrowRightIcon, LogoAnimation } from "@/shared/ui";
import { RunningLine } from "@/widgets/running-line/RunningLine";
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
        </section>
      </main>
    </>
  );
}
