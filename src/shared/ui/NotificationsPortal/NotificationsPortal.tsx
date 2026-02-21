"use client";

import { type ReactNode } from "react";
import { createPortal } from "react-dom";

const NOTIFICATIONS_ROOT_ID = "notifications-root";

/**
 * Рендерит children (тосты, нотификации) в div#notifications-root.
 * Позиционируется в правом верхнем углу. Для тостов при API ошибках и т.п.
 */
export function NotificationsPortal({ children }: { children: ReactNode }) {
  if (typeof document === "undefined") return null;
  const root = document.getElementById(NOTIFICATIONS_ROOT_ID);
  if (!root) return null;
  return createPortal(children, root);
}
