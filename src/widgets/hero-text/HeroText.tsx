import React from "react";
import styles from "./HeroText.module.scss";

export const HeroText: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroLeft}>
          <h1 className={styles.heroTitle}>
            Полный цикл R&D-разработки — от идеи до регистрации
            <br />
            в Минцифры и передачи в инхауз.
          </h1>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.highlight}>
            Без технического мусора. С чистым кодом и живой документацией.
            <span className={styles.caret}>|</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroText;
