"use client";

import { useEffect, type RefObject } from "react";

/**
 * Хук для отслеживания клика вне элемента.
 * Принимает ref на элемент и callback который вызывается при клике снаружи.
 * Полезно для дропдаунов, модалок, popover и т.д.
 */
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  callback: () => void,
  /** если true то callback не будет вызываться */
  enabled = true
) {
  useEffect(() => {
    if (!enabled) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      // если клик был внутри ref - не делаем ничего
      if (ref.current && !ref.current.contains(target)) {
        callback();
      }
    };

    // ставим с задержкой чтобы текущий клик не сработал сразу
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [ref, callback, enabled]);
}
