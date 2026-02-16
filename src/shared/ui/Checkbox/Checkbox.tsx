import React from 'react';
import styles from './Checkbox.module.css';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
                                                    label,
                                                    error,
                                                    helperText,
                                                    className = '',
                                                    id,
                                                    disabled,
                                                    checked,
                                                    ...props
                                                  }) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`${styles.container} ${disabled ? styles.disabled : ''} ${className}`}>
      <div className={styles.wrapper}>
        <input
          type="checkbox"
          id={checkboxId}
          className={styles.checkbox}
          disabled={disabled}
          checked={checked}
          {...props}
        />
        {label && (
          <label htmlFor={checkboxId} className={styles.label}>
            {label}
          </label>
        )}
      </div>
      {error && <span className={styles.errorMessage}>{error}</span>}
      {helperText && !error && <span className={styles.helperText}>{helperText}</span>}
    </div>
  );
};