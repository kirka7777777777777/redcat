import styles from "./DescriptionBlock.module.scss";

export const DescriptionBlock = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          {/* Первая строка */}
          <span className={styles.line1}>Полный цикл R&D-разработки — от идеи до регистрации</span>
          {/* Вторая строка (самая длинная) */}
          <span className={styles.line2}>
            в Минцифры и передачи в инхауз. Без технического мусора. С чистым
          </span>
          {/* Третья строка */}
          <span className={styles.line3}>кодом и живой документацией.</span>
        </h2>
      </div>
    </section>
  );
};
