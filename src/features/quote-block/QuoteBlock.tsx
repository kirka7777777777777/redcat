"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./QuoteBlock.module.scss";

const accentText = "Строй так, чтобы осталось. Работай так, чтобы доверили снова.";

export const QuoteBlock: React.FC = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;

    let timeout: NodeJS.Timeout;

    if (displayedText.length < accentText.length) {
      timeout = setTimeout(() => {
        setDisplayedText(accentText.slice(0, displayedText.length + 1));
      }, 60);
    } else {
      setHasAnimated(true);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, hasAnimated]);

  return (
    <section className={styles.quoteBlock}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          <span className={classNames(styles.stick, styles.stickLeft)}>
            <span className={styles.dot} />
          </span>
          <span className={styles.accentText}>
            {displayedText}
          </span>
          <span className={classNames(styles.stick, styles.stickRight)}>
            <span className={styles.dot} />
          </span>
        </h2>
      </div>
    </section>
  );
};

export default QuoteBlock;