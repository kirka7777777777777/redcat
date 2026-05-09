import classNames from "classnames";
import Link from "next/link";
import { publicImages } from "@/shared/assets";
import styles from "./ContactFooterText.module.scss";

export interface ContactFooterTextProps {
  /** Кнопка «работать с REDCAT» — на странице контактов включена, на подходе можно скрыть */
  showButton?: boolean;
}

const AVATAR = {
  src: publicImages.irina,
  alt: "Ирина",
  name: "Ирина",
  title: "Основатель REDCAT",
};

const FOOTER_TEXT =
  "ㅤㅤㅤㅤㅤㅤДаже если задача выходит за рамки наших услуг — всё равно напишите. Мы либо возьмёмся, либо честно скажем «нет» и посоветуем, куда обратиться.";

const BUTTON = {
  href: "/discuss",
  text: "работать с REDCAT",
};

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

export const ContactFooterText = ({ showButton = true }: ContactFooterTextProps) => {
  return (
    <section className={classNames(styles.contactFooterText, !showButton && styles.withoutButton)}>
      <div className={styles.avatarSection}>
        <div className={styles.avatarCircle}>
          <div className={styles.avatarImage}>
            <img src={AVATAR.src} alt={AVATAR.alt} />
          </div>
        </div>
        <p className={styles.avatarName}>{AVATAR.name}</p>
        <p className={styles.avatarTitle}>{AVATAR.title}</p>
      </div>

      <div className={styles.textBlock}>
        <Decoration position="top" />
        <p className={styles.text}>{FOOTER_TEXT}</p>
        <Decoration position="bottom" />
      </div>

      {showButton ? (
        <div className={styles.buttonWrapper}>
          <Link href={BUTTON.href} className={styles.button}>
            {BUTTON.text}
          </Link>
        </div>
      ) : null}
    </section>
  );
};