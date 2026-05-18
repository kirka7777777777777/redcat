"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./ContactText.module.scss";


const TYPE_SPEED = 60;

const FALLBACK_FIRST =
  "Мы не используем чат-боты и не передаём первые запросы стажёрам.";
const FALLBACK_REST =
  "Ваше письмо прочитает либо аналитик, либо технический директор — и ответим в течение 24 часов.";

export interface ContactTextProps {
  /** Первое предложение до точки (plain), набирается как акцент на главной */
  introFirstSentence?: string | null;
  /** Остальной текст после первого предложения (plain) */
  introRest?: string | null;
}

const useTypewriter = (text: string) => {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
  }, [text]);

  useEffect(() => {
    if (!text || displayed.length >= text.length) return undefined;
    const timer = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1));
    }, TYPE_SPEED);
    return () => clearTimeout(timer);
  }, [displayed, text]);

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

function ContactIntroTyped({
  firstSentence,
  restText,
}: {
  firstSentence: string;
  restText: string;
}) {
  const displayedText = useTypewriter(firstSentence);

  return (
    <section className={styles.contactText}>
      <div className={styles.container}>
        <h1 className={styles.heading}>
          <span className={styles.desktopIndent} aria-hidden="true">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          </span>
          <span className={styles.accentText}>
            <DecorativeStick position="left" />
            {displayedText}
            <DecorativeStick position="right" />
          </span>
          {restText ? (
            <span className={styles.remainingText}>
              {restText.startsWith(" ") ? "" : " "}
              {restText}
            </span>
          ) : null}
        </h1>
      </div>
    </section>
  );
}

const ContactText = ({ introFirstSentence, introRest }: ContactTextProps) => {
  const cmsFirst = introFirstSentence?.trim();
  const hasCms = cmsFirst != null && cmsFirst.length > 0;

  if (hasCms) {
    return (
      <ContactIntroTyped firstSentence={cmsFirst} restText={introRest?.trim() ?? ""} />
    );
  }

  return (
    <ContactIntroTyped firstSentence={FALLBACK_FIRST} restText={FALLBACK_REST} />
  );
};

export default ContactText;
