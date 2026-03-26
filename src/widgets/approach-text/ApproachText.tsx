"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./ApproachText.module.scss";
const mainText =
  "Мы не используем SCRUM ради SCRUM’а. Мы не пишем документацию «для галочки». ";
const accentPhrases = [
  "Всё, что мы делаем, служит одной цели: создать продукт, который будет работать, развиваться и приносить пользу — даже когда наше сотрудничество завершено.",
];

export const ApproachText: React.FC = () => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentPhrase = accentPhrases[currentPhraseIndex];
    let timeout: NodeJS.Timeout;

    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting) {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, 50);
      } else {
        setIsDeleting(false);
        setCurrentPhraseIndex((prev) => (prev + 1) % accentPhrases.length);
      }
    } else {
      if (displayedText.length < currentPhrase.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        }, 100);
      } else {
        setIsPaused(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, isPaused, currentPhraseIndex]);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={classNames(styles.mainText, "heading-1")}>
          {mainText}

          <span className={styles.accentText}>
            <span className={classNames(styles.stick, styles.stickLeft)} />
            {displayedText}
            <span className={classNames(styles.stick, styles.stickRight)} />
          </span>
        </h1>
      </div>
    </section>
  );
};