"use client";

import React from "react";
import styles from "./ContactFooterText.module.scss";

export const ContactFooterText: React.FC = () => {
  return (
    <section className={styles.contactFooterText}>
      {/* Аватар Ирины - выше всего */}
      <div className={styles.avatarSection}>
        <div className={styles.avatarCircle}>
          <div className={styles.avatarImage}>
            <img src="/images/Irina.png" alt="Ирина" />
          </div>
        </div>
        <p className={styles.avatarName}>Ирина</p>
        <p className={styles.avatarTitle}>Основатель REDCAT</p>
      </div>

      {/* Блок с текстом и декоративными элементами */}
      <div className={styles.textBlock}>
        {/* Декоративные элементы в начале текста (сверху) */}
        <div className={styles.decorationTop}>
          <svg
            className={styles.comma}
            width="45"
            height="77"
            viewBox="0 0 45 77"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M45 77L0 77L3.53627e-06 36.5498L15.4286 -2.58522e-06L45 0L29.5714 36.5498L45 36.5498L45 77Z"
              fill="currentColor"
            />
          </svg>
          <svg
            className={`${styles.comma} ${styles.commaSecond}`}
            width="45"
            height="77"
            viewBox="0 0 45 77"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M45 77L0 77L3.53627e-06 36.5498L15.4286 -2.58522e-06L45 0L29.5714 36.5498L45 36.5498L45 77Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <p className={styles.text}>
          ㅤㅤㅤㅤㅤㅤДаже если задача выходит за рамки наших услуг — всё равно напишите. Мы либо
          возьмёмся, либо честно скажем «нет» и посоветуем, куда обратиться.
        </p>

        {/* Декоративные элементы в конце текста (снизу) */}
        <div className={styles.decorationBottom}>
          <svg
            className={styles.comma}
            width="45"
            height="77"
            viewBox="0 0 45 77"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M45 77L0 77L3.53627e-06 36.5498L15.4286 -2.58522e-06L45 0L29.5714 36.5498L45 36.5498L45 77Z"
              fill="currentColor"
            />
          </svg>
          <svg
            className={`${styles.comma} ${styles.commaSecond}`}
            width="45"
            height="77"
            viewBox="0 0 45 77"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M45 77L0 77L3.53627e-06 36.5498L15.4286 -2.58522e-06L45 0L29.5714 36.5498L45 36.5498L45 77Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>

      <div className={styles.buttonWrapper}>
        <a href="/discuss" className={styles.button}>
          работать с REDCAT
        </a>
      </div>
    </section>
  );
};
