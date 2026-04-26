"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const MODAL_ROOT_ID = "modal-root";

/**
 * Портал для модалок. Root-элемент захватывается через useState + useEffect:
 *  1) устраняет hydration mismatch — SSR и первый клиентский рендер
 *     одинаково возвращают null до коммита эффекта;
 *  2) при HMR/Fast Refresh берёт актуальный DOM-узел заново и не оставляет
 *     stale-ссылку на удалённый root → починка
 *     "Cannot read properties of null (reading 'removeChild')".
 */
export function ModalPortal({ children }: { children: ReactNode }) {
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRoot(document.getElementById(MODAL_ROOT_ID));
  }, []);

  if (!root) return null;
  return createPortal(children, root);
}
