"use client";

import { useState, Fragment } from "react";
import styles from "./WorkflowBlock.module.scss";
import conveyorImage from "@/shared/assets/images/redcat-factory.svg?url";
import tabletAnalytics from "@/shared/assets/images/analytics.svg?url";
import tabletArchitecture from "@/shared/assets/images/architecture.svg?url";
import tabletDocumentation from "@/shared/assets/images/documentation.svg?url";
import tabletDevelopment from "@/shared/assets/images/development.svg?url";
import tabletTransfer from "@/shared/assets/images/transfer.svg?url";

const STAGES = [
  { id: "analytics", label: "Анализ", icon: tabletAnalytics },
  { id: "architecture", label: "Архитектура", icon: tabletArchitecture },
  { id: "documentation", label: "Документация", icon: tabletDocumentation },
  { id: "development", label: "Разработка", icon: tabletDevelopment },
  { id: "transfer", label: "Передача", icon: tabletTransfer },
] as const;

const TABLET_POSITIONS: Record<string, number> = {
  analytics: 6,
  architecture: 23,
  documentation: 41,
  development: 60,
  transfer: 79,
};

const GLOW_POSITIONS: Record<string, { left: string; bottom: string; width: string; height: string }> = {
  analytics: { left: "4%", bottom: "50%", width: "20%", height: "40%" },
  architecture: { left: "22%", bottom: "50%", width: "20%", height: "40%" },
  documentation: { left: "40.5%", bottom: "50%", width: "20%", height: "40%" },
  development: { left: "60%", bottom: "50%", width: "17%", height: "40%" },
  transfer: { left: "81%", bottom: "20%", width: "14%", height: "25%" },
};

const STAGE_ORDER = ["analytics", "architecture", "documentation", "development", "transfer"] as const;

const STAGE_DESCRIPTIONS: Record<string, string> = {
  analytics:
    "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.",
  architecture:
    "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.",
  documentation:
    "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.",
  development:
    "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.",
  transfer:
    "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.",
};

const DEFAULT_DESCRIPTION = "Описание отсутствует.";

const getStageDescription = (id: string): string =>
  STAGE_DESCRIPTIONS[id] ?? DEFAULT_DESCRIPTION;

export const WorkflowBlock = () => {
  const [activeStage, setActiveStage] = useState<string | null>(null);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Цикл работы в REDCAT</h2>

        {/* Этапы со стрелками */}
        <div className={styles.stages}>
          {STAGES.map((stage, index) => (
            <Fragment key={stage.id}>
              <StageButton
                stage={stage}
                isActive={activeStage === stage.id}
                onActivate={setActiveStage}
              />
              {index < STAGES.length - 1 && <ArrowIcon />}
            </Fragment>
          ))}
        </div>

        {/* Конвейер */}
        <div className={styles.conveyor}>
          <img src={conveyorImage} alt="Конвейер" className={styles.conveyorImage} />

          {/* Свечение под платформами */}
          {STAGE_ORDER.map((stageId) => (
            <GlowElement
              key={`glow-${stageId}`}
              stageId={stageId}
              isActive={activeStage === stageId}
              positions={GLOW_POSITIONS}
            />
          ))}

          {/* Планшеты на конвейере */}
          {STAGE_ORDER.map((stageId) => {
            const stage = STAGES.find((s) => s.id === stageId);
            if (!stage) return null;

            return (
              <TabletElement
                key={`tablet-${stage.id}`}
                stage={stage}
                isActive={activeStage === stage.id}
                position={TABLET_POSITIONS[stage.id]}
              />
            );
          })}
        </div>

        {/* Информационный блок */}
        {activeStage && (
          <InfoBubble
            stageId={activeStage}
            description={getStageDescription(activeStage)}
            position={TABLET_POSITIONS[activeStage]}
          />
        )}
      </div>
    </section>
  );
};


type StageButtonProps = {
  stage: typeof STAGES[0];
  isActive: boolean;
  onActivate: (id: string) => void;
};

const StageButton = ({ stage, isActive, onActivate }: StageButtonProps) => (
  <button
    className={`${styles.stage} ${isActive ? styles.active : ""}`}
    onMouseEnter={() => onActivate(stage.id)}
    onMouseLeave={() => onActivate(null)}
  >
    {stage.label}
  </button>
);

const ArrowIcon = () => (
  <div className={styles.arrow}>
    <svg viewBox="0 0 24 24">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </div>
);

type GlowElementProps = {
  stageId: string;
  isActive: boolean;
  positions: typeof GLOW_POSITIONS;
};

const GlowElement = ({ stageId, isActive, positions }: GlowElementProps) => {
  const pos = positions[stageId];
  return (
    <div
      className={`${styles.blockGlow} ${isActive ? styles.active : ""}`}
      style={{
        left: pos.left,
        bottom: pos.bottom,
        width: pos.width,
        height: pos.height,
      }}
    />
  );
};

type TabletElementProps = {
  stage: typeof STAGES[0];
  isActive: boolean;
  position: number;
};

const TabletElement = ({ stage, isActive, position }: TabletElementProps) => (
  <div
    className={`${styles.tabletWrapper} ${isActive ? styles.activeTablet : ""}`}
    style={{ left: `${position}%` }}
  >
    <img src={stage.icon} alt={stage.label} className={styles.tabletIcon} />
  </div>
);

type InfoBubbleProps = {
  stageId: string;
  description: string;
  position: number;
};

const InfoBubble = ({ stageId, description, position }: InfoBubbleProps) => (
  <div className={styles.infoBox} style={{ left: `${position}%` }}>
    <p className={styles.infoText}>{description}</p>
  </div>
);