"use client";

import classNames from "classnames";
import { useDiscussModalStore } from "@/shared/lib";
import { publicImages } from "@/shared/assets";
import { buildStorageUrl } from "@/shared/config";
import styles from "./ContactFooterText.module.scss";

export interface ContactFooterTextProps {
  /** Кнопка «работать с REDCAT» — на странице контактов включена, на подходе можно скрыть */
  showButton?: boolean;
  quoteImageUrl?: string | null;
  quoteCaption?: string | null;
  quoteHtml?: string | null;
}

const AVATAR_FALLBACK = {
  src: publicImages.irina,
  alt: "Ирина",
  name: "Ирина",
  title: "Основатель REDCAT",
};

const FOOTER_TEXT_FALLBACK =
  "ㅤㅤㅤㅤㅤㅤДаже если задача выходит за рамки наших услуг — всё равно напишите. Мы либо возьмёмся, либо честно скажем «нет» и посоветуем, куда обратиться.";

const BUTTON_TEXT = "работать с REDCAT";

function splitQuoteCaption(caption: string): { name: string; title: string } {
  const trimmed = caption.trim();
  const openIdx = trimmed.lastIndexOf("(");
  const closeIdx = trimmed.lastIndexOf(")");
  if (openIdx > 0 && closeIdx > openIdx) {
    return {
      name: trimmed.slice(0, openIdx).trim(),
      title: trimmed.slice(openIdx + 1, closeIdx).trim(),
    };
  }
  return { name: trimmed, title: "" };
}

const QuoteIcon = ({ className }: { className?: string }) => (
  // Базовый класс `styles.comma` задаёт размеры и цвет (#ffeae6) — он должен
  // применяться ВСЕГДА. Доп. `className` (например, `commaSecond` с отступом)
  // лишь дополняет его, а не заменяет — иначе `fill="currentColor"` берёт
  // унаследованный чёрный текстовый цвет, и декорация чернеет.
  <svg
    className={[styles.comma, className].filter(Boolean).join(" ")}
    width="45"
    height="77"
    viewBox="0 0 45 77"
    fill="none"
  >
    <path
      d="M45 77L0 77L3.53627e-06 36.5498L15.4286 -2.58522e-06L45 0L29.5714 36.5498L45 36.5498L45 77Z"
      fill="currentColor"
    />
  </svg>
);

const Decoration = ({ position }: { position: "top" | "bottom" }) => (
  <div className={position === "top" ? styles.decorationTop : styles.decorationBottom}>
    <QuoteIcon />
    <QuoteIcon className={styles.commaSecond} />
  </div>
);

export const ContactFooterText = ({
  showButton = true,
  quoteImageUrl,
  quoteCaption,
  quoteHtml,
}: ContactFooterTextProps) => {
  const openDiscussModal = useDiscussModalStore((s) => s.open);
  const rawImg = quoteImageUrl?.trim();
  const avatarSrc = rawImg ? buildStorageUrl(rawImg) : AVATAR_FALLBACK.src;

  const captionTrimmed = quoteCaption?.trim();
  const { name: captionName, title: captionTitle } = captionTrimmed
    ? splitQuoteCaption(captionTrimmed)
    : { name: "", title: "" };

  const avatarName = captionTrimmed ? captionName || captionTrimmed : AVATAR_FALLBACK.name;
  const avatarTitle = captionTrimmed ? captionTitle : AVATAR_FALLBACK.title;

  const quoteTrimmed = quoteHtml?.trim();

  return (
    <section className={classNames(styles.contactFooterText, !showButton && styles.withoutButton)}>
      <div className={styles.avatarSection}>
        <div className={styles.avatarCircle}>
          <div className={styles.avatarImage}>
            <img src={avatarSrc} alt={captionTrimmed || AVATAR_FALLBACK.alt} />
          </div>
        </div>
        <p className={styles.avatarName}>{avatarName}</p>
        {avatarTitle ? <p className={styles.avatarTitle}>{avatarTitle}</p> : null}
      </div>

      <div className={styles.textBlock}>
        <Decoration position="top" />
        {quoteTrimmed ? (
          <div
            className={classNames(styles.text, styles.quoteRichHtml)}
            dangerouslySetInnerHTML={{ __html: quoteTrimmed }}
          />
        ) : (
          <p className={styles.text}>{FOOTER_TEXT_FALLBACK}</p>
        )}
        <Decoration position="bottom" />
      </div>

      {showButton ? (
        <div className={styles.buttonWrapper}>
          <button type="button" className={styles.button} onClick={openDiscussModal}>
            {BUTTON_TEXT}
          </button>
        </div>
      ) : null}
    </section>
  );
};
