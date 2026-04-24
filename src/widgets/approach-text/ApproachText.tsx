"use client";

import { useEffect, useState, useCallback } from "react";
import classNames from "classnames";
import styles from "./ApproachText.module.scss";

const MAIN_TEXT = "Мы не используем SCRUM ради SCRUM'а. Мы не пишем документацию «для галочки». ";

const ACCENT_PHRASES = [
  "Всё, что мы делаем, служит одной цели: создать продукт, который будет работать, развиваться и приносить пользу — даже когда наше сотрудничество завершено.",
] as const;

const TYPE_SPEED = 100;
const DELETE_SPEED = 50;
const PAUSE_DURATION = 2000;

type TypewriterState = {
  displayedText: string;
  isDeleting: boolean;
  isPaused: boolean;
  phraseIndex: number;
};

const useTypewriter = (phrases: readonly string[]) => {
  const [state, setState] = useState<TypewriterState>({
    displayedText: "",
    isDeleting: false,
    isPaused: false,
    phraseIndex: 0,
  });

  const tick = useCallback(() => {
    const currentPhrase = phrases[state.phraseIndex];

    if (state.isPaused) {
      setTimeout(() => {
        setState((prev) => ({ ...prev, isPaused: false, isDeleting: true }));
      }, PAUSE_DURATION);
      return;
    }

    if (state.isDeleting) {
      if (state.displayedText.length > 0) {
        setTimeout(() => {
          setState((prev) => ({
            ...prev,
            displayedText: prev.displayedText.slice(0, -1),
          }));
        }, DELETE_SPEED);
      } else {
        setState((prev) => ({
          ...prev,
          isDeleting: false,
          phraseIndex: (prev.phraseIndex + 1) % phrases.length,
        }));
      }
      return;
    }

    if (state.displayedText.length < currentPhrase.length) {
      setTimeout(() => {
        setState((prev) => ({
          ...prev,
          displayedText: currentPhrase.slice(0, prev.displayedText.length + 1),
        }));
      }, TYPE_SPEED);
    } else {
      setState((prev) => ({ ...prev, isPaused: true }));
    }
  }, [state, phrases]);

  useEffect(() => {
    const timer = setTimeout(tick, state.isPaused ? PAUSE_DURATION : state.isDeleting ? DELETE_SPEED : TYPE_SPEED);
    return () => clearTimeout(timer);
  }, [tick, state.isPaused, state.isDeleting]);

  return state.displayedText;
};

const DecorativeStick = ({ position }: { position: "left" | "right" }) => {
  const stickClass = position === "left" ? styles.stickLeft : styles.stickRight;
  return (
    <span className={classNames(styles.stick, stickClass)}>
      <span className={styles.dot} />
    </span>
  );
};

export const ApproachText = () => {
  const displayedText = useTypewriter(ACCENT_PHRASES);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={classNames(styles.mainText, "heading-1")}>
          {MAIN_TEXT}
          <span className={styles.accentText}>
            <DecorativeStick position="left" />
            {displayedText}
            <DecorativeStick position="right" />
          </span>
        </h1>
      </div>
    </section>
  );
};