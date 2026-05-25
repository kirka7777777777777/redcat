"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const NOTIFICATIONS_ROOT_ID = "notifications-root";

// Portal root via useEffect: avoids hydration mismatch; re-resolves root after HMR (stale removeChild)
export function NotificationsPortal({ children }: { children: ReactNode }) {
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRoot(document.getElementById(NOTIFICATIONS_ROOT_ID));
  }, []);

  if (!root) return null;
  return createPortal(children, root);
}
