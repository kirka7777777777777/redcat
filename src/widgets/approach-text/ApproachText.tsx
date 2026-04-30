"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./ApproachText.module.scss";

const MAIN_TEXT =
  "Мы не используем SCRUM ради SCRUM'а. Мы не пишем документацию «для галочки». ";

const ACCENT_TEXT =
  "Всё, что мы делаем, служит одной цели: создать продукт, который будет работать, развиваться и приносить пользу — даже когда наше сотрудничество завершено.";


const TYPE_SPEED_MS = 60;


const useTypewriterOnce = (text: string, speed: number = TYPE_SPEED_MS) => {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (length >= text.length) return undefined;
    const timer = setTimeout(() => setLength((n) => n + 1), speed);
    return () => clearTimeout(timer);
  }, [length, text.length, speed]);

  return text.slice(0, length);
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
  const displayedText = useTypewriterOnce(ACCENT_TEXT);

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
