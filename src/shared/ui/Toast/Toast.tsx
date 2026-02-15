"use client";

import styles from "./Toast.module.scss";

interface ToastProps {
  message: string;
  onClose?: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
  return (
    <div className={styles.toast}>
      <span className={styles.message}>{message}</span>
      {onClose && (
        <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть">
          ×
        </button>
      )}
    </div>
  );
}
