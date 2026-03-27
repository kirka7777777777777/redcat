import styles from './HeritageGrid.module.scss';
import circlesIcon from '@/shared/assets/images/approach/circles.svg?url';
import flashIcon from '@/shared/assets/images/approach/flash-icon.svg?url';
import flowerIcon from '@/shared/assets/images/approach/flower-icon.svg?url';
import plateIcon from '@/shared/assets/images/approach/plate.svg?url';
import squaresIcon from '@/shared/assets/images/approach/squares.svg?url';

const heritageData = [
  {
    title: 'ПРОДУКТ КАК НАСЛЕДИЕ',
    mainText: 'Мы проектируем не для демо, а для передачи.',
    secondaryText: 'Архитектура, выбор стека, структура репозитория — всё продумывается так, чтобы инженер клиента, когда будет готов, мог разобраться без нас.',
    variant: 'dark',
    icon: plateIcon,        // например, circles.svg
  },
  {
    title: 'ЧЕСТНОСТЬ ВМЕСТО ОБЕЩАНИЙ',
    mainText: 'Если задача рискованна — мы скажем. Если срок нереалистичен — мы предложим альтернативу. Если что-то выходит за наш профиль — мы честно об этом предупредим.',
    secondaryText: 'Но если мы взялись — гарантируем результат, а не просто «сдачу проекта».',
    variant: 'light',
    icon: flowerIcon,          // flash-icon.svg
  },
  {
    title: 'ЖИВАЯ ДОКУМЕНТАЦИЯ',
    mainText: 'Документация — не PDF в архиве, а часть кодовой базы. Мы ведём её в согласованном формате и обновляем при каждом изменении.',
    secondaryText: 'Это не «отчёт для заказчика» — это инструмент поддержки.',
    variant: 'light',
    icon: flashIcon,         // flower-icon.svg
  },
  {
    title: 'ОТВЕТСТВЕННОСТЬ ЗА ЦЕЛОЕ',
    mainText: 'Мы не передаём «готовый фронтенд» аналитику и «бэкенд» дизайнеру. У нас — единый поток ответственности: от бизнес-аналитика до девопса.',
    secondaryText: 'Это исключает разрывы, дублирование и «а кто за это отвечает?».',
    variant: 'light',
    icon: circlesIcon,          // plate.svg
  },
  {
    title: 'АНАЛИЗ ДО ПЕРВОЙ СТРОЧКИ КОДА',
    mainText: 'Мы не начинаем разработку, пока не ответим на 3 вопроса:',
    listItems: [
      'Как это повлияет на бизнес-метрики?',
      'Кто будет поддерживать это через год?',
      'Что будет, если мы исчезнем завтра?',
    ],
    secondaryText: 'Только после этого — архитектура, дизайн, код.',
    variant: 'red',
    icon: squaresIcon,        // squares.svg
  },
];

export const HeritageGrid = () => {
  const leftCards = heritageData.slice(0, 2);
  const centerCards = heritageData.slice(2, 4);
  const rightCard = heritageData[4];

  const getLeftCardVariant = (index: number) => {
    return index === 0 ? 'dark' : 'light';
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Левая колонка */}
          <div className={styles.column}>
            {leftCards.map((card, idx) => (
              <div key={idx} className={`${styles.card} ${styles[card.variant]}`}>
                <div className={styles.cardHeader}>
                  {card.icon && (
                    <img src={card.icon} alt="" className={styles.cardIcon} />
                  )}
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                </div>
                <div className={styles.cardContent}>
                  <p className={styles.cardMainText}>{card.mainText}</p>
                  {card.secondaryText && (
                    <p className={styles.cardSecondaryText}>{card.secondaryText}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Центральная колонка (светлые) */}
          <div className={styles.column}>
            {centerCards.map((card, idx) => (
              <div key={idx} className={`${styles.card} ${styles.light}`}>
                <div className={styles.cardHeader}>
                  {card.icon && (
                    <img src={card.icon} alt="" className={styles.cardIcon} />
                  )}
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                </div>
                <div className={styles.cardContent}>
                  <p className={styles.cardMainText}>{card.mainText}</p>
                  {card.secondaryText && (
                    <p className={styles.cardSecondaryText}>{card.secondaryText}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Правая колонка (красная, большая) */}
          <div className={styles.column}>
            {rightCard && (
              <div className={`${styles.card} ${styles.red} ${styles.largeCard}`}>
                <div className={styles.cardHeader}>
                  {rightCard.icon && (
                    <img src={rightCard.icon} alt="" className={styles.cardIcon} />
                  )}
                  <h3 className={styles.cardTitle}>{rightCard.title}</h3>
                </div>
                <div className={styles.cardContent}>
                  <p className={styles.cardMainText}>{rightCard.mainText}</p>
                  {rightCard.listItems && (
                    <ul className={styles.cardList}>
                      {rightCard.listItems.map((li, i) => (
                        <li key={i}>{li}</li>
                      ))}
                    </ul>
                  )}
                  {rightCard.secondaryText && (
                    <p className={styles.cardSecondaryText}>{rightCard.secondaryText}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};