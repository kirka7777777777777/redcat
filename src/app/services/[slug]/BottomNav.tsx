'use client';

import { useState, useEffect, useRef, useMemo } from "react";
import { useBurgerMenuStore, toSectionNavItems, type ContentSection } from "@/shared/lib";
import styles from "./page.module.scss";

type BottomNavProps = {
  sections?: ContentSection[];
};

export const BottomNav = ({ sections = [] }: BottomNavProps) => {
  const navRef = useRef<HTMLDivElement>(null);
  const shareButtonRef = useRef<HTMLButtonElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showCopiedToast, setShowCopiedToast] = useState(false);
  const isScrolling = useRef(false);
  const isBurgerOpen = useBurgerMenuStore((s) => s.isOpen);

  const navItems = useMemo(() => toSectionNavItems(sections), [sections]);

  useEffect(() => {
    if (navItems.length === 0) return;

    const handleScroll = () => {
      if (isScrolling.current) return;

      const scrollPosition = window.scrollY + 300;
      let newIndex = 0;

      navItems.forEach((item, index) => {
        const element = document.getElementById(item.id);
        if (element && scrollPosition >= element.getBoundingClientRect().top + window.scrollY) {
          newIndex = index;
        }
      });

      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
        scrollToNavItem(newIndex);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems, activeIndex]);

  useEffect(() => {
    const checkWidth = () => {
      const isMobileOrTablet = window.innerWidth <= 1024;
      setIsVisible(isMobileOrTablet);
    };

    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (showShareMenu && 
          !target.closest(`.${styles.shareButton}`) && 
          !target.closest(`.${styles.shareMenu}`)) {
        setShowShareMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showShareMenu]);

  const scrollToNavItem = (index: number) => {
    if (!navRef.current) return;
    const container = navRef.current;
    const target = container.children[index] as HTMLElement;
    if (!target) return;

    isScrolling.current = true;
    const left = target.offsetLeft - (container.clientWidth / 2) + (target.clientWidth / 2);
    container.scrollTo({ left, behavior: 'smooth' });
    setTimeout(() => { isScrolling.current = false; }, 400);
  };

  const handleItemClick = (id: string, index: number) => {
    setActiveIndex(index);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const getCurrentUrl = () => {
    return window.location.href;
  };

  const shareViaTelegram = () => {
    const url = getCurrentUrl();
    window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(document.title)}`, '_blank');
    setShowShareMenu(false);
  };

  const shareViaWhatsApp = () => {
    const url = getCurrentUrl();
    window.open(`https://wa.me/?text=${encodeURIComponent(document.title + ' ' + url)}`, '_blank');
    setShowShareMenu(false);
  };

  const shareViaVK = () => {
    const url = getCurrentUrl();
    window.open(`https://vk.com/share.php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(document.title)}`, '_blank');
    setShowShareMenu(false);
  };

  const copyLink = async () => {
    const url = getCurrentUrl();
    try {
      await navigator.clipboard.writeText(url);
      setShowCopiedToast(true);
      setTimeout(() => setShowCopiedToast(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
    setShowShareMenu(false);
  };

  if (navItems.length === 0) {
    return null;
  }

  return (
    <>
      <div className={`${styles.bottomNavWrapper} ${isVisible && !isBurgerOpen ? styles.visible : ''}`}>
        <div className={styles.shareBlock}>
          <button 
            ref={shareButtonRef}
            className={styles.shareButton}
            onClick={(e) => {
              e.stopPropagation();
              setShowShareMenu(!showShareMenu);
            }}
          >
            <svg width="24" height="24" viewBox="0 0 28 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M27.7074 11.7083L17.7074 21.7083C17.5676 21.8483 17.3893 21.9437 17.1952 21.9823C17.0011 22.021 16.8 22.0012 16.6171 21.9254C16.4343 21.8497 16.2781 21.7214 16.1682 21.5568C16.0583 21.3922 15.9998 21.1987 15.9999 21.0008V16.0295C8.86242 16.4345 3.96867 21.0633 2.59492 22.5295C2.37921 22.7599 2.09634 22.9164 1.78655 22.9767C1.47677 23.0369 1.15586 22.998 0.869495 22.8653C0.583132 22.7327 0.345907 22.5131 0.191579 22.2378C0.0372509 21.9625 -0.0263163 21.6455 0.00992401 21.332C0.473674 17.2995 2.68242 13.4208 6.22992 10.4108C9.17617 7.91079 12.7574 6.32454 15.9999 6.04704V1.00079C15.9998 0.802892 16.0583 0.609399 16.1682 0.444805C16.2781 0.280212 16.4343 0.151917 16.6171 0.076165C16.8 0.000412494 17.0011 -0.0193921 17.1952 0.0192583C17.3893 0.0579087 17.5676 0.153276 17.7074 0.293288L27.7074 10.2933C27.8004 10.3862 27.8742 10.4964 27.9245 10.6178C27.9748 10.7392 28.0007 10.8694 28.0007 11.0008C28.0007 11.1322 27.9748 11.2623 27.9245 11.3837C27.8742 11.5051 27.8004 11.6154 27.7074 11.7083Z" fill="white"/>
            </svg>
          </button>
        </div>

        <nav className={styles.bottomNav} ref={navRef}>
          {navItems.map((item, index) => (
            <div
              key={item.id}
              className={`${styles.bottomNavItem} ${index === activeIndex ? styles.active : ''}`}
              onClick={() => handleItemClick(item.id, index)}
            >
              <span className={styles.label}>{item.label}</span>
              <span className={styles.time}>{item.time}</span>
            </div>
          ))}
        </nav>
      </div>

      {showShareMenu && !isBurgerOpen && (
        <div className={styles.shareMenu}>
          <button onClick={shareViaTelegram} className={styles.shareMenuItem}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Telegram
          </button>
          <button onClick={shareViaWhatsApp} className={styles.shareMenuItem}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 11.5C21 16.1944 17.1944 20 12.5 20C10.7414 20 9.09689 19.4964 7.68338 18.6125L3 20L4.91858 15.4859C4.3396 14.3086 4 12.9623 4 11.5C4 6.80558 7.80558 3 12.5 3C17.1944 3 21 6.80558 21 11.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            WhatsApp
          </button>
          <button onClick={shareViaVK} className={styles.shareMenuItem}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 19H10C6 19 4 17 4 13V11C4 7 6 5 10 5H14C18 5 20 7 20 11V13C20 17 18 19 14 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15 9H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M15 15H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            VK
          </button>
          <button onClick={copyLink} className={styles.shareMenuItem}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 13C10.4295 13.5741 10.9774 14.0491 11.6066 14.3929C12.2357 14.7367 12.9315 14.9411 13.6467 14.9923C14.3618 15.0435 15.0796 14.9403 15.7513 14.6897C16.4231 14.4392 17.0331 14.047 17.54 13.54L20.54 10.54C21.4508 9.59695 21.9547 8.33394 21.9434 7.02296C21.9321 5.71198 21.4065 4.45791 20.4793 3.53073C19.5521 2.60356 18.298 2.07799 16.987 2.06668C15.6761 2.05537 14.4131 2.55923 13.47 3.47L11.75 5.18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 11C13.5705 10.4259 13.0226 9.95093 12.3934 9.60707C11.7643 9.26321 11.0685 9.05886 10.3533 9.00768C9.63818 8.9565 8.92036 9.05975 8.24865 9.31028C7.57694 9.56081 6.96694 9.95299 6.46 10.46L3.46 13.46C2.54918 14.4031 2.04532 15.6661 2.05663 16.977C2.06794 18.288 2.59351 19.5421 3.52069 20.4693C4.44787 21.3964 5.70194 21.922 7.01292 21.9333C8.3239 21.9446 9.58691 21.4408 10.53 20.53L12.24 18.82" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Копировать ссылку
          </button>
        </div>
      )}

      {showCopiedToast && !isBurgerOpen && (
        <div className={styles.copiedToast}>
          <span className={styles.copiedToastIcon}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="9" stroke="#0F8000" strokeWidth="2" fill="#D8FBD3"/>
              <path d="M6 10L9 13L14 7" stroke="#0F8000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span>Ссылка скопирована</span>
        </div>
      )}
    </>
  );
};
