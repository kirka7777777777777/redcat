"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./CasesText.module.scss";

const staticText = "ㅤㅤㅤㅤㅤ";
const accentText =
  "Мы не считаем проект завершённым, пока он не передан     в инхауз и не зарегистрирован";
const remainingText =
  "Поэтому наши кейсы — это не «до/после», а то «как мы строим будущее продукта»";

const CasesText: React.FC = () => {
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
    <section className={styles.casesText}>
      <div className={styles.container}>
        <h1 className={styles.heading}>
          {staticText}
          <span className={styles.accentText}>
            <span className={classNames(styles.stick, styles.stickLeft)} />
            {displayedText}
            <span className={classNames(styles.stick, styles.stickRight)} />
          </span>
          {remainingText}
        </h1>
      </div>
    </section>
  );
};

export default CasesText;
