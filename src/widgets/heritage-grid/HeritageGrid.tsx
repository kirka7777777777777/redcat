"use client";

import styles from "./HeritageGrid.module.scss";
import circlesIcon from "@/shared/assets/images/approach/circles.svg?url";
import flashIcon from "@/shared/assets/images/approach/flash-icon.svg?url";
import flowerIcon from "@/shared/assets/images/approach/flower-icon.svg?url";
import plateIcon from "@/shared/assets/images/approach/plate.svg?url";
import squaresIcon from "@/shared/assets/images/approach/squares.svg?url";
import type { HeritageCardData } from "./types";

const DEFAULT_HERITAGE_CARDS: HeritageCardData[] = [
  {
    id: "legacy",
    title: "ПРОДУКТ КАК НАСЛЕДИЕ",
    mainText: "Мы проектируем не для демо, а для передачи.",
    secondaryText:
      "Архитектура, выбор стека, структура репозитория — всё продумывается так, чтобы инженер клиента, когда будет готов, мог разобраться без нас.",
    variant: "dark",
    icon: plateIcon,
    column: "left",
  },
  {
    id: "honesty",
    title: "ЧЕСТНОСТЬ ВМЕСТО ОБЕЩАНИЙ",
    mainText:
      "Если задача рискованна — мы скажем. Если срок нереалистичен — мы предложим альтернативу. Если что-то выходит за наш профиль — мы честно об этом предупредим.",
    secondaryText: "Но если мы взялись — гарантируем результат, а не просто «сдачу проекта».",
    variant: "light",
    icon: flowerIcon,
    column: "left",
  },
  {
    id: "docs",
    title: "ЖИВАЯ ДОКУМЕНТАЦИЯ",
    mainText:
      "Документация — не PDF в архиве, а часть кодовой базы. Мы ведём её в согласованном формате и обновляем при каждом изменении.",
    secondaryText: "Это не «отчёт для заказчика» — это инструмент поддержки.",
    variant: "light",
    icon: flashIcon,
    column: "center",
  },
  {
    id: "responsibility",
    title: "ОТВЕТСТВЕННОСТЬ ЗА ЦЕЛОЕ",
    mainText:
      "Мы не передаём «готовый фронтенд» аналитику и «бэкенд» дизайнеру. У нас — единый поток ответственности: от бизнес-аналитика до девопса.",
    secondaryText: "Это исключает разрывы, дублирование и «а кто за это отвечает?».",
    variant: "light",
    icon: circlesIcon,
    column: "center",
  },
  {
    id: "analysis",
    title: "АНАЛИЗ ДО ПЕРВОЙ СТРОЧКИ КОДА",
    mainText: "Мы не начинаем разработку, пока не ответим на 3 вопроса:",
    listItems: [
      "Как это повлияет на бизнес-метрики?",
      "Кто будет поддерживать это через год?",
      "Что будет, если мы исчезнем завтра?",
    ],
    secondaryText: "Только после этого — архитектура, дизайн, код.",
    variant: "red",
    icon: squaresIcon,
    column: "right",
    isLarge: true,
  },
];

const COLUMNS = ["left", "center", "right"] as const;
type ColumnType = (typeof COLUMNS)[number];

export type { HeritageCardData } from "./types";

export interface HeritageGridProps {
  cards?: HeritageCardData[] | null;
}

export const HeritageGrid = ({ cards }: HeritageGridProps) => {
  const resolved = cards?.length ? cards : DEFAULT_HERITAGE_CARDS;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {COLUMNS.map((column) => (
            <Column key={column} column={column} cards={resolved} />
          ))}
        </div>
      </div>
    </section>
  );
};

type ColumnProps = {
  column: ColumnType;
  cards: HeritageCardData[];
};

const Column = ({ column, cards }: ColumnProps) => {
  const columnCards = cards.filter((card) => card.column === column);

  return (
    <div className={styles.column}>
      {columnCards.map((card) => (
        <HeritageCard key={card.id} card={card} />
      ))}
    </div>
  );
};

type HeritageCardProps = {
  card: HeritageCardData;
};

const HeritageCard = ({ card }: HeritageCardProps) => {
  const isLarge = Boolean(card.isLarge);
  const listItems = card.listItems;
  const cardClass = `${styles.card} ${styles[card.variant]} ${isLarge ? styles.largeCard : ""}`;

  return (
    <div className={cardClass}>
      <CardHeader title={card.title} icon={card.icon} variant={card.variant} />
      <CardContent
        mainText={card.mainText}
        secondaryText={card.secondaryText}
        listItems={listItems}
      />
    </div>
  );
};

type CardHeaderProps = {
  title: string;
  icon: string;
  variant: string;
};

const CardHeader = ({ title, icon, variant }: CardHeaderProps) => (
  <div className={`${styles.cardHeader} ${variant === "red" ? styles.red : ""}`}>
    {icon && <img src={icon} alt="" className={styles.cardIcon} />}
    <h3 className={styles.cardTitle}>{title}</h3>
  </div>
);

type CardContentProps = {
  mainText: string;
  secondaryText?: string;
  listItems?: readonly string[];
};

const CardContent = ({ mainText, secondaryText, listItems }: CardContentProps) => (
  <div className={styles.cardContent}>
    <p className={styles.cardMainText}>{mainText}</p>

    {listItems && (
      <ul className={styles.cardList}>
        {listItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    )}

    {secondaryText ? <p className={styles.cardSecondaryText}>{secondaryText}</p> : null}
  </div>
);
