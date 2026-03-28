"use client";

import { useEffect } from "react";
import classNames from "classnames";
import styles from "./Toast.module.scss";

export type ToastType = "success" | "error" | "info";

interface ToastProps {
  id: number;
  message: string;
  type: ToastType;
  onClose: (id: number) => void;
  duration?: number;
}

export function Toast({ id, message, type, onClose, duration = 5000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, onClose, duration]);

  const icons = {
    success: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
        <path
          d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    error: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 9V11M12 15H12.01M5.07183 19H18.9282C20.7136 19 21.8185 17.0423 20.9798 15.4851L13.9798 2.48508C13.0909 0.835857 10.9091 0.835858 10.0202 2.48508L3.02025 15.4851C2.18151 17.0423 3.28635 19 5.07183 19Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    info: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
        <path
          d="M13 16H12V12H11M12 8H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };

  return (
    <div className={classNames(styles.toast, styles[type])} role="alert">
      <div className={styles.iconWrapper}>{icons[type]}</div>
      <p className={styles.message}>{message}</p>
      <button
        type="button"
        className={styles.closeButton}
        onClick={() => onClose(id)}
        aria-label="Закрыть"
      >
        <svg viewBox="0 0 24 24" fill="none" className={styles.closeIcon}>
          <path
            d="M6 18L18 6M6 6L18 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
