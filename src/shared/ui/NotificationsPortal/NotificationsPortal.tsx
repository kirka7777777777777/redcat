"use client";

import { type ReactNode } from "react";
import { createPortal } from "react-dom";

const NOTIFICATIONS_ROOT_ID = "notifications-root";


export function NotificationsPortal({ children }: { children: ReactNode }) {
  if (typeof document === "undefined") return null;
  const root = document.getElementById(NOTIFICATIONS_ROOT_ID);
  if (!root) return null;
  return createPortal(children, root);
}
