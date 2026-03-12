"use client";

import React, { useState, useEffect } from "react";
import classNames from "classnames";
import { LogoAnimation} from "@/shared/ui/LogoAnimation";
import { ArrowRightIcon } from "@/shared/ui/icons";
import styles from "./Header.module.scss";

const SCROLL_THRESHOLD = 920;

const NAV_LINKS = [
  { label: "услуги", href: "#услуги" },
  { label: "кейсы", href: "#кейсы" },
  { label: "подход", href: "#подход" },
  { label: "о компании", href: "#о-компании" },
  { label: "контакты", href: "#контакты" },
] as const;

export const Header: React.FC = () => {
  const [isFull, setIsFull] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsFull(window.scrollY >= SCROLL_THRESHOLD);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={classNames(styles.header, { [styles.full]: isFull })}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo} aria-label="REDCAT">
          <LogoAnimation animate={isFull} />
        </a>
        <nav className={styles.nav}>
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className={classNames(styles.navLink, "text-nav")}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#обсудить-проект" className={classNames(styles.cta, "text-button text-white bg-accent")}>
          обсудить проект <ArrowRightIcon size={20} className={styles.ctaIcon} />
        </a>
      </div>
    </header>
  );
};
