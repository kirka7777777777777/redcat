import React from 'react';
import styles from './Textarea.module.css';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  placeholder?: string;
  helperText?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
                                                    label,
                                                    error,
                                                    placeholder = 'Введите текст...',
                                                    helperText,
                                                    className = '',
                                                    id,
                                                    rows = 4,
                                                    ...props
                                                  }) => {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={styles.container}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        className={`${styles.textarea} ${error ? styles.error : ''} ${className}`}
        placeholder={placeholder}
        {...props}
      />
      {error && <span className={styles.errorMessage}>{error}</span>}
      {helperText && !error && <span className={styles.helperText}>{helperText}</span>}
    </div>
  );
};