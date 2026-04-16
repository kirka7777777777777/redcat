"use client";

import React from "react";
import styles from "./DisciplineCards.module.scss";

export const DisciplineCards: React.FC = () => {
  return (
    <section className={styles.disciplineSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Мы не верим в случайную удачу</h2>
        <p className={styles.subtitle}>Мы верим в удачу, построенную на дисциплине</p>

        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={`${styles.cardDecorationLeft} ${styles.cardDecorationLeftFlipped}`} />
            <div className={`${styles.cardDecorationRight} ${styles.cardDecorationRightFlipped}`} />
            <div className={styles.cardContent}>
              <p className={styles.cardMainText}>в чистом коде</p>
              <p className={styles.cardSecondaryText}>вместо «быстро сдать»</p>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardDecorationLeft} />
            <div className={styles.cardDecorationRight} />
            <div className={styles.cardContent}>
              <p className={styles.cardMainText}>в живой документации</p>
              <p className={styles.cardSecondaryText}>вместо «PDF в архиве»</p>
            </div>
          </div>

          <div className={styles.card}>
  <div className={`${styles.cardDecorationLeft} ${styles.cardDecorationLeftReverse}`} />
  <div className={`${styles.cardDecorationRight} ${styles.cardDecorationRightReverse}`} />
  <div className={styles.cardContent}>
    <p className={styles.cardMainText}>в глубоком анализе</p>
    <p className={styles.cardSecondaryText}>
      вместо «сделаем<br />как все»
    </p>
  </div>
</div>
        </div>
      </div>
    </section>
  );
};