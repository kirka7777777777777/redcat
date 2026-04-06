"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import Link from "next/link";
import { ArrowRightIcon, BurgerIcon, CloseIcon, LogoAnimation } from "@/shared/ui";
import { useRouter } from "next/navigation";
import styles from "./Header.module.scss";

const SCROLL_THRESHOLD = 920;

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

interface HeaderProps {
  isDiscussPage?: boolean;
  isServicesPage?: boolean;
  isCasesPage?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  isDiscussPage = false,
  isServicesPage = false,
  isCasesPage = false,
}) => {
  const [isFull, setIsFull] = React.useState(false);
  const [isBurgerOpen, setIsBurgerOpen] = useState(false);

  useEffect(() => {
    if (!isDiscussPage && !isServicesPage && !isCasesPage) {
      const handleScroll = () => {
        setIsFull(window.scrollY >= SCROLL_THRESHOLD);
      };
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }
    return () => {};
  }, [isDiscussPage, isServicesPage, isCasesPage]);

  useEffect(() => {
    if (isBurgerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isBurgerOpen]);

  const router = useRouter();

  const handleClose = () => {
    router.push("/");
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (isDiscussPage) {
      e.preventDefault();
      router.push(href);
    }
    setIsBurgerOpen(false);
  };

  const handleDiscussClick = () => {
    router.push("/discuss");
    setIsBurgerOpen(false);
  };

  const toggleBurger = () => {
    setIsBurgerOpen(!isBurgerOpen);
  };

  return (
    <>
      {}
      <div
        className={classNames(styles.burgerMenuOverlay, {
          [styles.burgerMenuOverlayOpen]: isBurgerOpen,
        })}
        onClick={toggleBurger}
      />

      <header
        className={classNames(styles.header, {
          [styles.full]: isFull,
          [styles.services]: isServicesPage,
          [styles.discuss]: isDiscussPage,
          [styles.cases]: isCasesPage,
          [styles.burgerOpen]: isBurgerOpen,
        })}
      >
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} aria-label="REDCAT">
            <LogoAnimation animate={true} />
          </Link>
          <nav className={styles.nav}>
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={classNames(styles.navLink, "text-nav")}
                onClick={(e) => handleNavClick(e, href)}
              >
                {label}
              </Link>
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
          ) : (
            <button
              type="button"
              className={classNames(styles.cta, "text-button text-white bg-accent")}
              onClick={handleDiscussClick}
            >
              обсудить проект <ArrowRightIcon size={20} className={styles.ctaIcon} />
            </button>
          )}
          <button
            type="button"
            className={classNames(styles.burgerButton, "text-button")}
            onClick={toggleBurger}
            aria-label="Открыть меню"
          >
            {isBurgerOpen ? <CloseIcon size={24} /> : <BurgerIcon size={24} />}
            <span className={styles.burgerButtonText}>меню</span>
          </button>
        </div>
      </header>

      {}
      <div
        className={classNames(styles.burgerMenu, {
          [styles.burgerMenuOpen]: isBurgerOpen,
        })}
      >
        <div className={styles.burgerMenuContent}>
          {}
          <div className={styles.burgerLeft}>
            <div className={styles.burgerContacts}>
              <a href="tel:+79539120552" className={styles.burgerContactLink}>
                +7 953 912 0552
              </a>
              <a href="mailto:hello@proredcat.com" className={styles.burgerContactLink}>
                hello@proredcat.com
              </a>
            </div>
            <div className={styles.burgerSocial}>
              {SOCIAL_LINKS.map(({ label, href }) => (
                <a key={label} href={href} className={styles.burgerSocialLink}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {}
          <div className={styles.burgerRight}>
            <nav className={styles.burgerNav}>
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className={classNames(styles.burgerNavLink, "text-nav")}
                  onClick={(e) => handleNavClick(e, href)}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};
