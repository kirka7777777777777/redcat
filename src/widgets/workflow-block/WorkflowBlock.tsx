'use client';

import { useState } from 'react';
import styles from './WorkflowBlock.module.scss';
import conveyorImage from '@/shared/assets/images/redcat-factory.svg?url';
import tabletAnalytics from '@/shared/assets/images/analytics.svg?url';
import tabletArchitecture from '@/shared/assets/images/architecture.svg?url';
import tabletDocumentation from '@/shared/assets/images/documentation.svg?url';
import tabletDevelopment from '@/shared/assets/images/development.svg?url';
import tabletTransfer from '@/shared/assets/images/transfer.svg?url';

const stages = [
  { id: 'analytics', label: 'Анализ', icon: tabletAnalytics },
  { id: 'architecture', label: 'Архитектура', icon: tabletArchitecture },
  { id: 'documentation', label: 'Документация', icon: tabletDocumentation },
  { id: 'development', label: 'Разработка', icon: tabletDevelopment },
  { id: 'transfer', label: 'Передача', icon: tabletTransfer },
];

const tabletPositions: Record<string, number> = {
  analytics: 6,
  architecture: 23,
  documentation: 41,
  development: 60,
  transfer: 79,
};


const glowPositions: Record<string, { left: string; bottom: string }> = {
  analytics: { left: '5%', bottom: '22%' },      
  architecture: { left: '22%', bottom: '25%' },  
  documentation: { left: '39%', bottom: '23%' }, 
  development: { left: '56%', bottom: '25%' },   
  transfer: { left: '80%', bottom: '22%' },      
};

const stageOrder = ['analytics', 'architecture', 'documentation', 'development', 'transfer'];

export const WorkflowBlock = () => {
  const [activeStage, setActiveStage] = useState<string | null>(null);

  const getDescription = (id: string) => {
    const descriptions: Record<string, string> = {
      analytics: 'Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.',
      architecture: 'Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.',
      documentation: 'Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.',
      development: 'Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.',
      transfer: 'Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.',
    };
    return descriptions[id] || 'Описание отсутствует.';
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Цикл работы в REDCAT</h2>

        {}
        <div className={styles.stages}>
          {stages.map((stage, index) => (
            <>
              <button
                key={stage.id}
                className={`${styles.stage} ${activeStage === stage.id ? styles.active : ''}`}
                onMouseEnter={() => setActiveStage(stage.id)}
                onMouseLeave={() => setActiveStage(null)}
              >
                {stage.label}
              </button>
              {index < stages.length - 1 && (
                <div className={styles.arrow}>
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </>
          ))}
        </div>

        {}
        <div className={styles.conveyor}>
          <img src={conveyorImage} alt="Конвейер" className={styles.conveyorImage} />

          {}
          {stageOrder.map((stageId) => (
            <div
              key={`glow-${stageId}`}
              className={`${styles.blockGlow} ${activeStage === stageId ? styles.active : ''}`}
              style={{ 
                left: glowPositions[stageId].left,
                bottom: glowPositions[stageId].bottom,
              }}
            />
          ))}

          {}
          {stageOrder.map((stageId) => {
            const stage = stages.find(s => s.id === stageId);
            if (!stage) return null;
            
            return (
              <div
                key={stage.id}
                className={`${styles.tabletWrapper} ${activeStage === stage.id ? styles.activeTablet : ''}`}
                style={{ left: `${tabletPositions[stage.id]}%` }}
              >
                <img src={stage.icon} alt={stage.label} className={styles.tabletIcon} />
              </div>
            );
          })}
        </div>

        {}
        {activeStage && (
          <div
            className={styles.infoBox}
            style={{ left: `${tabletPositions[activeStage]}%` }}
          >
            <p className={styles.infoText}>{getDescription(activeStage)}</p>
          </div>
        )}
      </div>
    </section>
  );
};