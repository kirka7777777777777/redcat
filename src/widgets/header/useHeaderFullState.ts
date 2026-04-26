"use client";

import { useEffect, useState } from "react";
import { HEADER_SCROLL_THRESHOLD } from "./config";

const DEFAULT_FULL_STATE_PATH_PREFIXES = [
  "/services",
  "/cases",
  "/contacts",
  "/about",
  "/approach",
];

export function useHeaderFullState(pathname: string): boolean {
  const [isFull, setIsFull] = useState(false);
  const isDiscussPage = pathname === "/discuss";

  useEffect(() => {
    if (isDiscussPage) {
      setIsFull(true);
      return;
    }

    const isAlwaysFull = DEFAULT_FULL_STATE_PATH_PREFIXES.some((prefix) =>
      pathname.startsWith(prefix)
    );

    if (isAlwaysFull) {
      setIsFull(true);
      return;
    }

    let frameId = 0;
    const handleScroll = () => {
      if (frameId) {
        return;
      }

      frameId = window.requestAnimationFrame(() => {
        setIsFull(window.scrollY >= HEADER_SCROLL_THRESHOLD);
        frameId = 0;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [isDiscussPage, pathname]);

  return isFull;
}
