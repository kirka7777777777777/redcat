"use client";

import React from "react";
import styles from "./ContactQuestions.module.scss";

export const ContactQuestions: React.FC = () => {
  return (
    <section className={styles.contactQuestions}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Что писать?</h2>
        <p className={styles.description}>Чтобы мы могли дать полезный ответ, расскажите:</p>

        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={`${styles.cardDecorationLeft} ${styles.cardDecorationLeftFlipped}`} />
            <div className={`${styles.cardDecorationRight} ${styles.cardDecorationRightFlipped}`} />
            <p className={styles.cardText}>Есть ли у вас готовое ТЗ или прототип?</p>
          </div>
          <div className={styles.card}>
            <div className={styles.cardDecorationLeft} />
            <div className={styles.cardDecorationRight} />
            <p className={styles.cardText}>Какую бизнес-проблему вы решаете?</p>
          </div>
          <div className={styles.card}>
            <div className={`${styles.cardDecorationLeft} ${styles.cardDecorationLeftReverse}`} />
            <div className={`${styles.cardDecorationRight} ${styles.cardDecorationRightReverse}`} />
            <p className={styles.cardText}>Какой бюджет вы рассматриваете?</p>
          </div>
        </div>
      </div>
    </section>
  );
};
