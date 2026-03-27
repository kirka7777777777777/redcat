import React from 'react';
import styles from './StatCard.module.scss';
import redPattern from '@/shared/assets/images/pattern-1.svg?url';
import grayPattern from '@/shared/assets/images/pattern-2.svg?url';

interface StatCardProps {
  count: string;
  description: string;
  variant?: 'black' | 'red' | 'gray';
  bgImage?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const StatCard: React.FC<StatCardProps> = ({
  count,
  description,
  variant = 'gray',
  bgImage,
  className,
  style,
}) => {
  // Определяем URL узора в зависимости от варианта
  const patternUrl = variant === 'red' ? redPattern : variant === 'gray' ? grayPattern : undefined;

  return (
    <div
      className={`${styles.card} ${styles[variant]} ${className || ''}`}
      style={{
        ...(bgImage ? { backgroundImage: `url(${bgImage})` } : {}),
        // Передаём URL узора через CSS-переменную
        ...(patternUrl ? { '--pattern-url': `url(${patternUrl})` } : {}),
        ...style,
      } as React.CSSProperties}
    >
      <div className={styles.cardContent}>
        <div className={styles.count}>{count}</div>
        <div className={styles.description}>{description}</div>
      </div>
    </div>
  );
};