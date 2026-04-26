"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const NOTIFICATIONS_ROOT_ID = "notifications-root";

/**
 * Портал для тостов/нотификаций. Root-элемент захватывается через
 * useState + useEffect — это:
 *  1) устраняет hydration mismatch (SSR и первый клиентский рендер
 *     одинаково возвращают null до коммита эффекта);
 *  2) при HMR/Fast Refresh заново берёт актуальный DOM-узел, не
 *     оставляя stale-ссылку на удалённый root → починка
 *     "Cannot read properties of null (reading 'removeChild')".
 */
export function NotificationsPortal({ children }: { children: ReactNode }) {
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRoot(document.getElementById(NOTIFICATIONS_ROOT_ID));
  }, []);

  if (!root) return null;
  return createPortal(children, root);
}
