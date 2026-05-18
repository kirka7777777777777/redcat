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

const LEGAL_LINKS = [
  { label: "Политика конфиденциальности", href: "/privacy-policy" },
  { label: "Оферта", href: "/offer" },
] as const;

const COPYRIGHT = "© 2026 REDCAT. Все права защищены.";
const TAGLINE = "Продукты, которые живут после нас";
const PHONE = "+7 953 912 0552";
const EMAIL = "hello@proredcat.com";

export const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <footer className={classNames(styles.footer, className)}>
      <div className={styles.topSection}>
        <div className={styles.leftColumn}>
          <div className={styles.logoWrapper}>
            <div className={styles.logo}>
              <LogoAnimation animate={true} />
            </div>
            <span className={styles.dash}></span>
            <div className={styles.tagline}>
              <span className={styles.taglineText}>{TAGLINE}</span>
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

        <div className={styles.rightColumn}>
          <div className={styles.contacts}>
            <a href={`tel:${PHONE}`} className={styles.contactLink}>
              {PHONE}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className={classNames(styles.contactLink, styles.contactLinkEmail)}
            >
              {EMAIL}
            </a>
          </div>
        </div>
      </div>

      <div className={styles.socialSection}>
        <div className={styles.socialLinks}>
          {SOCIAL_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className={styles.socialLink}>
              {label}
            </a>
          ))}
        </div>
      </div>

      <div className={styles.bottomSection}>
        <div className={styles.legalLinks}>
          {LEGAL_LINKS.map((link, index) => (
            <React.Fragment key={link.label}>
              <Link href={link.href} className={styles.legalLink}>
                {link.label}
              </Link>
              {index < LEGAL_LINKS.length - 1 && <span className={styles.dot}>•</span>}
            </React.Fragment>
          ))}
        </div>
        <p className={styles.copyright}>{COPYRIGHT}</p>
      </div>
    </footer>
  );
};