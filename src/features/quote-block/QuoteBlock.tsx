"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./QuoteBlock.module.scss";

const QUOTE_TEXT = "Строй так, чтобы осталось. Работай так, чтобы доверили снова.";
const ANIMATION_DELAY = 60;

export const QuoteBlock = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return undefined;

    if (displayedText.length < QUOTE_TEXT.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(QUOTE_TEXT.slice(0, displayedText.length + 1));
      }, ANIMATION_DELAY);
      return () => clearTimeout(timeout);
    }

    setHasAnimated(true);
    return undefined;
  }, [displayedText, hasAnimated]);

  return (
    <section className={styles.quoteBlock}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          <DecorativeStick position="left" />
          <span className={styles.accentText}>{displayedText}</span>
          <DecorativeStick position="right" />
        </h2>
      </div>
    </section>
  );
};

type StickPosition = "left" | "right";

const DecorativeStick = ({ position }: { position: StickPosition }) => {
  const stickClass = position === "left" ? styles.stickLeft : styles.stickRight;

  return (
    <span className={classNames(styles.stick, stickClass)}>
      <span className={styles.dot} />
    </span>
  );
};