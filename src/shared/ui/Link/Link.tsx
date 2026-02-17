import React from 'react';
import styles from './Link.module.css';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'default' | 'nav' | 'footer' | 'button';
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  children: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Link: React.FC<LinkProps> = ({
                                            variant = 'default',
                                            size = 'md',
                                            active = false,
                                            children,
                                            href = '#',
                                            icon,
                                            iconPosition = 'left',
                                            className = '',
                                            ...props
                                          }) => {
  return (
    <a
      href={href}
      className={`
        ${styles.link} 
        ${styles[variant]} 
        ${styles[size]} 
        ${active ? styles.active : ''} 
        ${className}
      `}
      {...props}
    >
      {icon && iconPosition === 'left' && (
        <span className={styles.iconLeft}>{icon}</span>
      )}
      <span className={styles.text}>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className={styles.iconRight}>{icon}</span>
      )}
    </a>
  );
};