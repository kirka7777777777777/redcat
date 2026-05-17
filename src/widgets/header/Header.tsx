"use client";

import React, { useEffect } from "react";
import classNames from "classnames";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBurgerMenuStore, useDiscussModalStore } from "@/shared/lib";
import { ArrowRightIcon, BurgerIcon, CloseIcon, LogoAnimation } from "@/shared/ui";
import { NAV_LINKS, SOCIAL_LINKS } from "./config";
import { useBodyScrollLock } from "./useBodyScrollLock";
import { useHeaderFullState } from "./useHeaderFullState";
import styles from "./Header.module.scss";

type HeaderProps = {
  /** Всегда показывать CTA и полное состояние шапки (например, на 404) */
  forceFull?: boolean;
};

export const Header: React.FC<HeaderProps> = ({ forceFull = false }) => {
  const pathname = usePathname();
  const openDiscussModal = useDiscussModalStore((s) => s.open);
  const isServicesPage =
    pathname.startsWith("/services") || pathname === "/contacts" || pathname === "/about";
  const isCasesPage = pathname.startsWith("/cases");

  const isFull = forceFull || useHeaderFullState(pathname);
  const isBurgerOpen = useBurgerMenuStore((s) => s.isOpen);
  const setBurgerOpen = useBurgerMenuStore((s) => s.setOpen);
  const toggleBurger = useBurgerMenuStore((s) => s.toggle);

  useBodyScrollLock(isBurgerOpen);

  // При смене страницы автоматически закрываем бургер-меню,
  // чтобы состояние стора не оставалось «висеть» при навигации.
  useEffect(() => {
    setBurgerOpen(false);
  }, [pathname, setBurgerOpen]);

  const handleNavClick = () => {
    setBurgerOpen(false);
  };

  return (
    <>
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
                onClick={handleNavClick}
              >
                {label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className={classNames(styles.cta, "text-button text-white bg-accent")}
            onClick={openDiscussModal}
          >
            обсудить проект <ArrowRightIcon size={20} className={styles.ctaIcon} />
          </button>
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

      <div
        className={classNames(styles.burgerMenu, {
          [styles.burgerMenuOpen]: isBurgerOpen,
        })}
      >
        <div className={styles.burgerMenuContent}>
          <div className={styles.burgerLeft}>
            <button
              type="button"
              className={classNames(styles.burgerDiscussButton, "text-button")}
              onClick={() => {
                handleNavClick();
                openDiscussModal();
              }}
            >
              обсудить проект <ArrowRightIcon size={20} className={styles.burgerDiscussIcon} />
            </button>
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

          <div className={styles.burgerRight}>
            <nav className={styles.burgerNav}>
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className={classNames(styles.burgerNavLink, "text-nav")}
                  onClick={handleNavClick}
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
