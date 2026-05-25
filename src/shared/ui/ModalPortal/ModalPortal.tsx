"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const MODAL_ROOT_ID = "modal-root";

// Portal root via useEffect: avoids hydration mismatch; re-resolves root after HMR (stale removeChild)
export function ModalPortal({ children }: { children: ReactNode }) {
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRoot(document.getElementById(MODAL_ROOT_ID));
  }, []);

  if (!root) return null;
  return createPortal(children, root);
}
