"use client";

import { useEffect, useState } from "react";

const DEFAULT_SCROLL_OFFSET = 160;

export function useSectionScrollSpy(
  sectionIds: string[],
  scrollOffset = DEFAULT_SCROLL_OFFSET
): string {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (!sectionIds.length) {
      setActiveId("");
      return;
    }

    const updateActiveSection = () => {
      let currentId = sectionIds[0];

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;

        if (element.getBoundingClientRect().top <= scrollOffset) {
          currentId = id;
        }
      }

      setActiveId(currentId);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [sectionIds, scrollOffset]);

  return activeId;
}
