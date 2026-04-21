"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { publicImages } from "@/shared/assets";
import { ArrowRightIcon } from "@/shared/ui";
import styles from "./HeroImage.module.scss";

export const HeroImage = () => {
  return (
    <section
      className={styles.heroImage}
      style={
        {
          ["--hero-overlay-image" as string]: `url(${publicImages.catInHand})`,
        } as CSSProperties
      }
    >
      <div className={styles.overlay}>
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
