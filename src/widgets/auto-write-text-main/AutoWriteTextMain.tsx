"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./AutoWriteTextMain.module.scss";

const mainText =
  "Полный цикл R&D-разработки — от идеи до регистрации в Минцифры и передачи в инхауз. ";
const accentPhrases = ["Без технического мусора. С чистым \n кодом и живой документацией."];

export const AutoWriteTextMain: React.FC = () => {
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
          <span className={styles.desktopIndent} aria-hidden="true">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          </span>
          {mainText}

          <span className={styles.accentText}>
            {}
            <span className={classNames(styles.stick, styles.stickLeft)} />

            {displayedText}

            {}
            <span className={classNames(styles.stick, styles.stickRight)} />
          </span>
        </h1>
      </div>
    </section>
  );
};
