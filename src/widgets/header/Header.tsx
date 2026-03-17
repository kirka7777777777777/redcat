"use client";

import React, { useEffect } from "react";
import classNames from "classnames";
import { ArrowRightIcon, CloseIcon, LogoAnimation } from "@/shared/ui";
import { useRouter } from "next/navigation";
import styles from "./Header.module.scss";

const SCROLL_THRESHOLD = 920;

const NAV_LINKS = [
  { label: "услуги", href: "/services" },
  { label: "кейсы", href: "/#кейсы" },
  { label: "подход", href: "/#подход" },
  { label: "о компании", href: "/#о-компании" },
  { label: "контакты", href: "/#контакты" },
] as const;

interface HeaderProps {
  isDiscussPage?: boolean;
  isServicesPage?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  isDiscussPage = false,
  isServicesPage = false,
}) => {
  const [isFull, setIsFull] = React.useState(false);

  useEffect(() => {
    if (!isDiscussPage && !isServicesPage) {
      const handleScroll = () => {
        setIsFull(window.scrollY >= SCROLL_THRESHOLD);
      };
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }
    return () => {};
  }, [isDiscussPage, isServicesPage]);

  const router = useRouter();

  const handleClose = () => {
    router.push("/");
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (isDiscussPage) {
      e.preventDefault();
      router.push(href);
    }
  };

  return (
    <header
      className={classNames(styles.header, {
        [styles.full]: isFull,
        [styles.services]: isServicesPage,
        [styles.discuss]: isDiscussPage,
      })}
    >
      <div className={styles.inner}>
        <a href="/" className={styles.logo} aria-label="REDCAT">
          <LogoAnimation animate={true} />
        </a>
        <nav className={styles.nav}>
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={classNames(styles.navLink, "text-nav")}
              onClick={(e) => handleNavClick(e, href)}
            >
              {label}
            </a>
          ))}
        </nav>
        {isDiscussPage ? (
          <button
            className={classNames(styles.cta, styles.ctaClose, "text-button")}
            onClick={handleClose}
          >
            <span>закрыть</span>
            <CloseIcon size={20} />
          </button>
        ) : isServicesPage ? (
          <a href="/discuss" className={classNames(styles.cta, "text-button text-white bg-accent")}>
            обсудить проект <ArrowRightIcon size={20} className={styles.ctaIcon} />
          </a>
        ) : (
          <a href="/discuss" className={classNames(styles.cta, "text-button text-white bg-accent")}>
            обсудить проект <ArrowRightIcon size={20} className={styles.ctaIcon} />
          </a>
        )}
      </div>
    </header>
  );
};
