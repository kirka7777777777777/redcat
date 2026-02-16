import React from 'react';
import styles from './Avatar.module.css';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  name?: string; // Имя для инициалов, если нет фото
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
                                                src,
                                                alt = 'аватар',
                                                size = 'md',
                                                name,
                                                className = '',
                                              }) => {
  // Функция для получения инициалов из имени
  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Генерация цвета на основе имени
  const getColorFromName = (name: string): string => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  if (src) {
    return (
      <div className={`${styles.container} ${styles[size]} ${className}`}>
        <img
          src={src}
          alt={alt}
          className={styles.image}
        />
      </div>
    );
  }

  if (name) {
    const bgColor = getColorFromName(name);
    return (
      <div
        className={`${styles.container} ${styles[size]} ${styles.initials} ${className}`}
        style={{ backgroundColor: bgColor }}
      >
        <span className={styles.text}>
          {getInitials(name)}
        </span>
      </div>
    );
  }

  // Placeholder по умолчанию
  return (
    <div className={`${styles.container} ${styles[size]} ${styles.placeholder} ${className}`}>
      <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
    </div>
  );
};