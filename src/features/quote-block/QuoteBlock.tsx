"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./QuoteBlock.module.scss";

const ANIMATION_DELAY = 60;

export type QuoteBlockProps = {
  quoteText: string;
};

export const QuoteBlock = ({ quoteText }: QuoteBlockProps) => {
  const [displayedText, setDisplayedText] = useState("");
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    setDisplayedText("");
    setHasAnimated(false);
  }, [quoteText]);

  useEffect(() => {
    if (hasAnimated || !quoteText) return undefined;

    if (displayedText.length < quoteText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(quoteText.slice(0, displayedText.length + 1));
      }, ANIMATION_DELAY);
      return () => clearTimeout(timeout);
    }

    setHasAnimated(true);
    return undefined;
  }, [displayedText, hasAnimated, quoteText]);

  if (!quoteText.trim()) return null;

  return (
    <section className={styles.quoteBlock}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          <span
            className={classNames(styles.decorRail, styles.decorRailLeft)}
            aria-hidden
          />
          <span className={styles.accentText}>{displayedText}</span>
          <span
            className={classNames(styles.decorRail, styles.decorRailRight)}
            aria-hidden
          />
        </h2>
      </div>
    </section>
  );
};
