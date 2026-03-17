import React from "react";
import styles from "./StatCard.module.scss";

interface StatCardProps {
  count: string;
  description: string;
  variant?: "black" | "red" | "gray"; // цветовой вариант
  bgImage?: string;
  className?: string;
  style?: React.CSSProperties;
  patternType?: "geometric" | "stripes" | "dots" | "svg"; // тип узора
}

export const StatCard: React.FC<StatCardProps> = ({
  count,
  description,
  variant = "gray",
  bgImage,
  className,
  style,
  patternType = "geometric",
}) => {
  // Добавляем класс для узора в зависимости от типа
  const getPatternClass = () => {
    if (variant === "black" && patternType === "svg") {
      return styles.patternBlackSVG;
    }
    return "";
  };

  return (
    <div
      className={`${styles.card} ${styles[variant]} ${getPatternClass()} ${className || ""}`}
      style={{
        ...(bgImage ? { backgroundImage: `url(${bgImage})` } : {}),
        ...style,
      }}
    >
      <div className={styles.cardContent}>
        <div className={`${styles.count} heading-hero`}>{count}</div>
        <div className={`${styles.description} text-body-large`}>{description}</div>
      </div>
    </div>
  );
};
