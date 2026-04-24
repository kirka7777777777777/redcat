"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./ContactText.module.scss";

const STATIC_TEXT = "ㅤㅤㅤㅤㅤㅤ";
const ACCENT_TEXT =
  "Мы не используем чат-боты и не передаём первые запросы стажёрам. Ваше письмо прочитает либо аналитик, либо технический директор — и ответим в течение 24 часов.";
const REMAINING_TEXT = "Мы не используем чат-боты и не передаём первые запросы стажёрам.";
const TYPE_SPEED = 60;

const useTypewriter = (text: string) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (displayed.length < text.length) {
      const timer = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length + 1));
      }, TYPE_SPEED);
      return () => clearTimeout(timer);
    }
    setDone(true);
  }, [displayed, done, text]);

  return displayed;
};

const DecorativeStick = ({ position }: { position: "left" | "right" }) => {
  const className = position === "left" ? styles.stickLeft : styles.stickRight;
  return (
    <span className={classNames(styles.stick, className)}>
      <span className={styles.dot} />
    </span>
  );
};

const ContactText = () => {
  const displayedText = useTypewriter(ACCENT_TEXT);

  return (
    <section className={styles.contactText}>
      <div className={styles.container}>
        <h1 className={styles.heading}>
          {STATIC_TEXT}
          <span className={styles.accentText}>
            <DecorativeStick position="left" />
            {displayedText}
            <DecorativeStick position="right" />
          </span>
          <span className={styles.remainingText}>{REMAINING_TEXT}</span>
        </h1>
      </div>
    </section>
  );
};

export default ContactText;