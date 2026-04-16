"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./ServiceText.module.scss";

const staticText = "ㅤㅤㅤㅤㅤㅤㅤМы не продаем отдельные этапы.";
const accentText =
  "Мы берём на себя полный цикл — потому что знаем: разрывы между аналитикой, дизайном и разработкой убивают продукт.";
const remainingText =
  "Каждая услуга — часть единой системы. Но если вам нужен только один модуль — обсудим";

const ServiceText: React.FC = () => {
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
    <section className={styles.serviceText}>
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

export default ServiceText;
