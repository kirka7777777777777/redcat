'use client';

import React, { useRef, useEffect, useState } from 'react';
import styles from './StatsBlock.module.scss';
import { StatCard } from '@/shared/ui/StatCard/StatCard';

export const StatsBlock: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const blockTop = rect.top;
      const blockHeight = rect.height;
      let progress = 1 - blockTop / (windowHeight + blockHeight);
      progress = Math.max(0, Math.min(1, progress));

      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // НАЧАЛЬНЫЕ смещения
  const initialOffsets = [700, -300, 800];
  // КОНЕЧНЫЕ смещения
  const targetOffsets = [65, -5, 90];

  const currentOffsets = initialOffsets.map((start, i) =>
    start * (1 - scrollProgress) + targetOffsets[i] * scrollProgress
  );

  const stats = [
    {
      count: '8 проектов',
      description: 'Зарегистрированы в Минцифры',
      variant: 'black' as const,
    },
    {
      count: '13 проектов',
      description: 'Передано в инхауз',
      variant: 'red' as const,
    },
    {
      count: '23 проекта',
      description: 'Поддерживаются независимо',
      variant: 'gray' as const,
    },
  ];

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {stats.map((item, index) => (
            <StatCard
              key={index}
              count={item.count}
              description={item.description}
              variant={item.variant}
              style={{ transform: `translateY(${currentOffsets[index]}px)` }}
              className={styles.cardItem}
            />
          ))}
        </div>
      </div>
    </section>
  );
};