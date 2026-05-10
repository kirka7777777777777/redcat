import React from "react";
import styles from "./DisciplineCards.module.scss";

const TITLE = "Мы не верим в случайную удачу";
const SUBTITLE = "Мы верим в удачу, построенную на дисциплине";

const DECORATION_PATTERNS = [
  { left: "flipped" as const, right: "flipped" as const },
  { left: null, right: null },
  { left: "reverse" as const, right: "reverse" as const },
] as const;

export type DisciplineCardItem = {
  title: string;
  content: string;
};

export type DisciplineCardsProps = {
  items: DisciplineCardItem[];
};

export const DisciplineCards: React.FC<DisciplineCardsProps> = ({ items }) => {
  return (
    <section className={styles.disciplineSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>{TITLE}</h2>
        <p className={styles.subtitle}>{SUBTITLE}</p>

        <div className={styles.cards}>
          {items.map((card, index) => (
            <DisciplineCard
              key={`${card.title}-${index}`}
              mainText={card.title}
              secondaryText={card.content}
              decorations={DECORATION_PATTERNS[index % DECORATION_PATTERNS.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

type Decorations = (typeof DECORATION_PATTERNS)[number];

type DisciplineCardProps = {
  mainText: string;
  secondaryText: string;
  decorations: Decorations;
};

const DisciplineCard = ({
  mainText,
  secondaryText,
  decorations,
}: DisciplineCardProps) => {
  const leftClass = decorations.left
    ? `${styles.cardDecorationLeft} ${styles[`cardDecorationLeft${capitalize(decorations.left)}`]}`
    : styles.cardDecorationLeft;

  const rightClass = decorations.right
    ? `${styles.cardDecorationRight} ${styles[`cardDecorationRight${capitalize(decorations.right)}`]}`
    : styles.cardDecorationRight;

  return (
    <div className={styles.card}>
      <div className={leftClass} />
      <div className={rightClass} />
      <div className={styles.cardContent}>
        <p className={styles.cardMainText}>{mainText}</p>
        <p className={styles.cardSecondaryText}>{secondaryText}</p>
      </div>
    </div>
  );
};

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
