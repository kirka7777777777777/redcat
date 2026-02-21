import React from "react";
import classNames from "classnames";
import { generateId } from "@/shared/lib";
import styles from "./Input.module.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  placeholder?: string;
}

export const Input: React.FC<InputProps> = ({
  label = "Введите текст",
  error,
  placeholder = "Введите значение...",
  className = "",
  id,
  ...props
}) => {
  const inputId = id || generateId("input");

  return (
    <div className={styles.container}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={classNames(styles.input, { [styles.error]: error }, className)}
        placeholder={placeholder}
        {...props}
      />
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};
