"use client";

import { ModalPortal } from "../ModalPortal";
import { CloseIcon } from "../icons";
import styles from "./Modal.module.scss";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title = "Модальное окно", children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <ModalPortal>
      <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
        <div className={styles.content} onClick={(e) => e.stopPropagation()}>
          <div className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть">
              <CloseIcon size={24} />
            </button>
          </div>
          <div className={styles.body}>{children}</div>
        </div>
      </div>
    </ModalPortal>
  );
}
