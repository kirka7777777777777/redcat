"use client";

import React from "react";
import Link from "next/link";
import classNames from "classnames";
import { LogoAnimation } from "@/shared/ui";
import styles from "./Footer.module.scss";

interface FooterProps {
  className?: string;
}

const NAV_LINKS = [
  { label: "услуги", href: "/services" },
  { label: "кейсы", href: "/cases" },
  { label: "подход", href: "/approach" },
  { label: "о компании", href: "/about" },
  { label: "контакты", href: "/contacts" },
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
        {}
        <div className={styles.leftColumn}>
          <div className={styles.logoWrapper}>
            <div className={styles.logo}>
              <LogoAnimation animate={true} />
            </div>
            <span className={styles.dash}></span>
            <div className={styles.tagline}>
              <span className={styles.taglineText}>Продукты, которые живут после нас</span>
            </div>
          </div>
          <nav className={styles.nav}>
            {NAV_LINKS.map(({ label, href }) => (
              <Link key={label} href={href} className={styles.navLink}>
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {}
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

      {}
      <div className={styles.socialSection}>
        <div className={styles.socialLinks}>
          {SOCIAL_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className={styles.socialLink}>
              {label}
            </a>
          ))}
        </div>
      </div>

      {}
      <div className={styles.bottomSection}>
        <div className={styles.legalLinks}>
          <Link href="/privacy-policy" className={styles.legalLink}>
            Политика конфиденциальности
          </Link>
          <span className={styles.dot}>•</span>
          <Link href="/offer" className={styles.legalLink}>
            Оферта
          </Link>
        </div>
        <p className={styles.copyright}>© 2026 REDCAT. Все права защищены.</p>
      </div>
    </footer>
  );
};
