"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./AutoWriteTextMain.module.scss";

const DEFAULT_MAIN_TEXT =
  "Полный цикл R&D-разработки — от идеи до регистрации в Минцифры и передачи в инхауз. ";
const DEFAULT_ACCENT_PHRASES = ["Без технического мусора. С чистым  кодом и живой документацией."] as const;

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

  useEffect(() => {
    if (phrases.length === 0) return;

    const currentPhrase = phrases[state.phraseIndex % phrases.length];
    let timeout: NodeJS.Timeout;

    if (state.isPaused) {
      timeout = setTimeout(() => {
        setState((prev) => ({ ...prev, isPaused: false, isDeleting: true }));
      }, PAUSE_DURATION);
    } else if (state.isDeleting) {
      if (state.displayedText.length > 0) {
        timeout = setTimeout(() => {
          setState((prev) => ({ ...prev, displayedText: prev.displayedText.slice(0, -1) }));
        }, DELETE_SPEED);
      } else {
        setState((prev) => ({ ...prev, isDeleting: false, phraseIndex: (prev.phraseIndex + 1) % phrases.length }));
      }
    } else {
      if (state.displayedText.length < currentPhrase.length) {
        timeout = setTimeout(() => {
          setState((prev) => ({ ...prev, displayedText: currentPhrase.slice(0, prev.displayedText.length + 1) }));
        }, TYPE_SPEED);
      } else {
        setState((prev) => ({ ...prev, isPaused: true }));
      }
    }

    return () => clearTimeout(timeout);
  }, [state, phrases]);

  return phrases.length === 0 ? "" : state.displayedText;
};

const DecorativeStick = ({ position }: { position: "left" | "right" }) => {
  const className = position === "left" ? styles.stickLeft : styles.stickRight;
  return (
    <span className={classNames(styles.stick, className)}>
      <span className={styles.dot} />
    </span>
  );
};

export type AutoWriteTextMainProps = {
  /** Статическая часть заголовка (обычно первое предложение с пробелом после точки). */
  staticText?: string;
  /** Если не передано — используются фразы по умолчанию; передайте `[]`, чтобы отключить блок с печатью. */
  typewriterPhrases?: readonly string[];
};

export const AutoWriteTextMain = ({
  staticText = DEFAULT_MAIN_TEXT,
  typewriterPhrases,
}: AutoWriteTextMainProps) => {
  const resolvedPhrases = typewriterPhrases ?? DEFAULT_ACCENT_PHRASES;
  const displayedText = useTypewriter(resolvedPhrases);
  const showAccent = resolvedPhrases.length > 0;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={classNames(styles.mainText, "heading-1")}>
          <span className={styles.desktopIndent} aria-hidden="true">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          </span>
          {staticText}
          {showAccent ? (
            <span className={styles.accentText}>
              <DecorativeStick position="left" />
              {displayedText}
              <DecorativeStick position="right" />
            </span>
          ) : null}
        </h1>
      </div>
    </section>
  );
};