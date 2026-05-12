"use client";

import { useEffect, useMemo, useState } from "react";
import classNames from "classnames";
import styles from "./ApproachText.module.scss";

const MAIN_TEXT =
  "Мы не используем SCRUM ради SCRUM'а. Мы не пишем документацию «для галочки». ";

const ACCENT_TEXT =
  "Всё, что мы делаем, служит одной цели: создать продукт, который будет работать, развиваться и приносить пользу — даже когда наше сотрудничество завершено.";

const FALLBACK_TYPE_SPEED_MS = 60;

const CMS_TYPE_SPEED_MS = 60;

export interface ApproachTextProps {

  heroHtml?: string | null;
}

function decodeHtmlEntities(html: string): string {
  const named: Record<string, string> = {
    "&nbsp;": " ",
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&mdash;": "—",
    "&ndash;": "–",
    "&laquo;": "«",
    "&raquo;": "»",
  };

  let s = html;
  for (const [entity, char] of Object.entries(named)) {
    s = s.split(entity).join(char);
  }

  s = s.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
  s = s.replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
    String.fromCharCode(parseInt(hex, 16))
  );

  return s;
}

function splitHeroForTypewriter(html: string): { first: string; rest: string } {
  const withoutTags = html.replace(/<[^>]+>/g, " ");
  const plain = decodeHtmlEntities(withoutTags).replace(/\s+/g, " ").trim();

  const dotIdx = plain.indexOf(".");
  if (dotIdx === -1) {
    return { first: plain, rest: "" };
  }

  return {
    first: plain.slice(0, dotIdx + 1).trim(),
    rest: plain.slice(dotIdx + 1).trim(),
  };
}

const useTypewriterOnce = (text: string, speed: number) => {
  const [length, setLength] = useState(0);

  useEffect(() => {
    setLength(0);
  }, [text]);

  useEffect(() => {
    if (length >= text.length) return undefined;
    const timer = setTimeout(() => setLength((n) => n + 1), speed);
    return () => clearTimeout(timer);
  }, [length, text, speed]);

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

function ApproachHeroFromCms({
  firstSentence,
  restText,
}: {
  firstSentence: string;
  restText: string;
}) {
  const displayedText = useTypewriterOnce(firstSentence, CMS_TYPE_SPEED_MS);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={classNames(styles.mainText, "heading-1")}>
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

function ApproachHeroFallback() {
  const displayedText = useTypewriterOnce(ACCENT_TEXT, FALLBACK_TYPE_SPEED_MS);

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
}

export const ApproachText = ({ heroHtml }: ApproachTextProps) => {
  const parts = useMemo(() => {
    const raw = heroHtml?.trim();
    return raw ? splitHeroForTypewriter(raw) : null;
  }, [heroHtml]);

  const cmsFirst = parts?.first?.trim() ?? "";
  if (cmsFirst.length > 0) {
    return (
      <ApproachHeroFromCms firstSentence={cmsFirst} restText={parts?.rest?.trim() ?? ""} />
    );
  }

  return <ApproachHeroFallback />;
};
