import React from 'react';
import styles from './Logo.module.css';

interface LogoProps {
  src?: string;
  text?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'horizontal' | 'vertical' | 'icon';
  href?: string;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
                                            src,
                                            text = 'Логотип',
                                            size = 'md',
                                            variant = 'horizontal',
                                            href,
                                            className = '',
                                          }) => {
  // Используем надежный источник для тестового изображения
  const defaultSrc = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'48\' height=\'48\' viewBox=\'0 0 48 48\'%3E%3Crect width=\'48\' height=\'48\' fill=\'%233b82f6\'/%3E%3Ctext x=\'10\' y=\'30\' fill=\'white\' font-size=\'20\'%3ELogo%3C/text%3E%3C/svg%3E';

  const imageSrc = src || defaultSrc;

  const content = (
    <>
      <img
        src={imageSrc}
        alt={text}
        className={styles.image}
        onError={(e) => {
          console.log('Error loading image, using fallback');
          e.currentTarget.src = defaultSrc;
        }}
      />
      {variant !== 'icon' && text && (
        <span className={styles.text}>{text}</span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${styles.logo} ${styles[variant]} ${styles[size]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <div className={`${styles.logo} ${styles[variant]} ${styles[size]} ${className}`}>
      {content}
    </div>
  );
};