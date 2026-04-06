"use client";

import Link from "next/link";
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
          {}
          <div className={styles.leftSection}>
            <h1 className={styles.heading}>
              Берём на себя весь цикл — от идеи до
              <br />
              передачи в инхауз. Без чёрных ящиков
            </h1>
          </div>

          {}
          <div className={styles.rightSection}>
            <Link href="#как-это-работает" className={styles.button}>
              <span className={styles.buttonText}>как это работает в REDCAT</span>
              <ArrowRightIcon size={22} className={styles.buttonIcon} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
