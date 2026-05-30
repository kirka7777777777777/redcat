"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { cn, type SectionNavItem } from "@/shared/lib";
import { getShareUrl, SHARE_PLATFORMS, type SharePlatform } from "@/shared/lib";
import { useToast } from "@/shared/ui";
import styles from "../CaseDetail.module.scss";

const SHARE_TEXT = "Кейс REDCAT";

type CaseSidebarProps = {
  sectionNavItems: SectionNavItem[];
  activeSectionId: string;
};

export function CaseSidebar({ sectionNavItems, activeSectionId }: CaseSidebarProps) {
  const router = useRouter();
  const toast = useToast();

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleSectionNavClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      event.preventDefault();
      const element = document.getElementById(sectionId);
      if (!element) return;

      const top = element.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top, behavior: "smooth" });
    },
    []
  );

  const handleShare = useCallback((platform: SharePlatform) => {
    const url = window.location.href;

    if (platform === "copy") {
      navigator.clipboard
        .writeText(url)
        .then(() => toast.success("Ссылка скопирована"))
        .catch(() => toast.error("Не удалось скопировать ссылку"));
      return;
    }

    window.open(getShareUrl(platform, url, SHARE_TEXT), "_blank", "noopener,noreferrer");
  }, [toast]);

  return (
    <aside className={styles.sidebar}>
      <button type="button" className={styles.navBackButton} onClick={handleBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span>НАЗАД</span>
      </button>

      {sectionNavItems.length > 0 && (
        <nav className={styles.navigation}>
          {sectionNavItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(styles.navLink, activeSectionId === item.id && styles.navLinkActive)}
              onClick={(event) => handleSectionNavClick(event, item.id)}
            >
              <span className={styles.navTitle}>{item.label}</span>
              <span className={styles.navTime}>{item.time}</span>
            </a>
          ))}
        </nav>
      )}

      <div className={styles.shareSection}>
        <span className={styles.shareLabel}>ПОДЕЛИТЬСЯ:</span>
        <div className={styles.shareButtons}>
          {SHARE_PLATFORMS.map((platform) => (
            <button
              key={platform}
              type="button"
              className={styles.shareButton}
              onClick={() => handleShare(platform)}
              aria-label={`Поделиться: ${platform}`}
            >
              <ShareIcon platform={platform} />
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

function ShareIcon({ platform }: { platform: SharePlatform }) {
  if (platform === "telegram") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0z" />
      </svg>
    );
  }

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}
