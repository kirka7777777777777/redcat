"use client";

import React from "react";
import classNames from "classnames";
import { LogoAnimation } from "@/shared/ui";
import styles from "./Footer.module.scss";

interface FooterProps {
  className?: string;
}

const NAV_LINKS = [
  { label: "услуги", href: "#услуги" },
  { label: "кейсы", href: "#кейсы" },
  { label: "подход", href: "#подход" },
  { label: "о компании", href: "#о-компании" },
  { label: "контакты", href: "#контакты" },
] as const;

const SOCIAL_LINKS = [
  { label: "ДЗЕН", href: "#" },
  { label: "ТЕЛЕГРАМ", href: "#" },
  { label: "ВКОНТАКТЕ", href: "#" },
  { label: "WORKSPACE", href: "#" },
  { label: "DPROFILE", href: "#" },
] as const;

export const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <footer className={classNames(styles.footer, className)}>
      <div className={styles.topSection}>
        {/* Левая часть */}
        <div className={styles.leftColumn}>
          <div className={styles.logoWrapper}>
            <div className={styles.logo}>
              <LogoAnimation animate={true} />
            </div>
            <span className={styles.dash}></span>
            <div className={styles.tagline}>
              <span className={styles.taglineText}>Продукты, которые живут<br />после нас</span>
            </div>
          </div>
          <nav className={styles.nav}>
            {NAV_LINKS.map(({ label, href }) => (
              <a key={label} href={href} className={styles.navLink}>
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Правая часть */}
        <div className={styles.rightColumn}>
          <div className={styles.contacts}>
            <a href="tel:+79539120552" className={styles.contactLink}>
              +7 953 912 0552
            </a>
            <a href="mailto:hello@proredcat.com" className={styles.contactLink}>
              hello@proredcat.com
            </a>
          </div>
        </div>
      </div>

      {/* Средняя секция с соцсетями */}
      <div className={styles.socialSection}>
        <div className={styles.socialLinks}>
          {SOCIAL_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className={styles.socialLink}>
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Нижняя секция */}
      <div className={styles.bottomSection}>
        <div className={styles.legalLinks}>
          <a href="/privacy-policy" className={styles.legalLink}>
            Политика конфиденциальности
          </a>
          <span className={styles.dot}>•</span>
          <a href="/offer" className={styles.legalLink}>
            Оферта
          </a>
        </div>
        <p className={styles.copyright}>© 2026 REDCAT. Все права защищены.</p>
      </div>
    </footer>
  );
};
