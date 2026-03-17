"use client";

import { ArrowRightIcon } from "@/shared/ui";
import styles from "./HeroImage.module.scss";

export const HeroImage = () => {
  return (
    <section className={styles.heroImage}>
      <div 
        className={styles.overlay}
        style={{ backgroundImage: "url('/images/cat_in_heand.png')" }}
      >
        <div className={styles.content}>
          {/* Левая часть с текстом */}
          <div className={styles.leftSection}>
            <h1 className={styles.heading}>
              Берём на себя весь цикл — от идеи до
              <br />
              передачи в инхауз. Без чёрных ящиков
            </h1>
          </div>

          {/* Правая часть с кнопкой */}
          <div className={styles.rightSection}>
            <a href="#как-это-работает" className={styles.button}>
              <span className={styles.buttonText}>как это работает в REDCAT</span>
              <ArrowRightIcon size={22} className={styles.buttonIcon} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
