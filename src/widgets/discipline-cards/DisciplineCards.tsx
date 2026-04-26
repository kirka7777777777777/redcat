import React from "react";
import styles from "./DisciplineCards.module.scss";

const CARDS = [
  {
    id: 1,
    mainText: "в чистом коде",
    secondaryText: "вместо «быстро сдать»",
    decorations: { left: "flipped", right: "flipped" },
  },
  {
    id: 2,
    mainText: "в живой документации",
    secondaryText: "вместо «PDF в архиве»",
    decorations: { left: null, right: null },
  },
  {
    id: 3,
    mainText: "в глубоком анализе",
    secondaryText: "вместо «сделаем как все»",
    decorations: { left: "reverse", right: "reverse" },
  },
] as const;

const TITLE = "Мы не верим в случайную удачу";
const SUBTITLE = "Мы верим в удачу, построенную на дисциплине";

export const DisciplineCards: React.FC = () => {
  return (
    <section className={styles.disciplineSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>{TITLE}</h2>
        <p className={styles.subtitle}>{SUBTITLE}</p>

        <div className={styles.cards}>
          {CARDS.map((card) => (
            <DisciplineCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};

type DisciplineCardData = (typeof CARDS)[number];

type DisciplineCardProps = {
  card: DisciplineCardData;
};

const DisciplineCard = ({ card }: DisciplineCardProps) => {
  const leftClass = card.decorations.left
    ? `${styles.cardDecorationLeft} ${styles[`cardDecorationLeft${capitalize(card.decorations.left)}`]}`
    : styles.cardDecorationLeft;

  const rightClass = card.decorations.right
    ? `${styles.cardDecorationRight} ${styles[`cardDecorationRight${capitalize(card.decorations.right)}`]}`
    : styles.cardDecorationRight;

  return (
    <div className={styles.card}>
      <div className={leftClass} />
      <div className={rightClass} />
      <div className={styles.cardContent}>
        <p className={styles.cardMainText}>{card.mainText}</p>
        <p className={styles.cardSecondaryText}>{card.secondaryText}</p>
      </div>
    </div>
  );
};

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);