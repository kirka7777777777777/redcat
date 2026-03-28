"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./ContactText.module.scss";

const staticText = "ㅤㅤㅤㅤㅤㅤ";
const accentText =
  "Мы не используем чат-боты и не передаём первые запросы стажёрам. Ваше письмо прочитает либо аналитик, либо технический директор — и ответим в течение 24 часов.";
const remainingText = "Мы не используем чат-боты и не передаём первые запросы стажёрам.";

const ContactText: React.FC = () => {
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
    <section className={styles.contactText}>
      <div className={styles.container}>
        <h1 className={styles.heading}>
          {staticText}
          <span className={styles.accentText}>
            <span className={classNames(styles.stick, styles.stickLeft)} />
            {displayedText}
            <span className={classNames(styles.stick, styles.stickRight)} />
          </span>
          <span className={styles.remainingText}>{remainingText}</span>
        </h1>
      </div>
    </section>
  );
};

export default ContactText;
