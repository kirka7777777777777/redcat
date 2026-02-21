"use client";

import { type ReactNode } from "react";
import { createPortal } from "react-dom";

const MODAL_ROOT_ID = "modal-root";

/**
 * Рендерит children в div#modal-root (вне основного дерева React).
 * Нужно для модалок чтобы они были поверх всего и не обрезались overflow.
 */
export function ModalPortal({ children }: { children: ReactNode }) {
  if (typeof document === "undefined") return null;
  const root = document.getElementById(MODAL_ROOT_ID);
  if (!root) return null;
  return createPortal(children, root);
}
