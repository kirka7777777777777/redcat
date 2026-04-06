"use client";

import React from "react";
import styles from "./AboutInfo.module.scss";

export const AboutInfo: React.FC = () => {
  return (
    <section className={styles.aboutInfo}>
      <div className={styles.container}>
        {/* Секция "Кто мы?" */}
        <div className={styles.section}>
          <h2 className={styles.title}>Кто мы?</h2>
          <div className={styles.content}>
            <p className={styles.text}>
              Мы — небольшая, но глубоко экспертизная команда предпринимателей, 
              инженеров и аналитиков. Мы не берёмся за «сайтики за 3 дня». 
              Мы выбираем сложные, осмысленные проекты, где можно применить 
              нашу дисциплину и оставить после себя настоящий цифровой актив. 
              Наши клиенты — такие же предприниматели: с капиталом, опытом 
              и нетерпением к хаосу.
            </p>
          </div>
        </div>

        {/* Секция "Почему именно так?" */}
        <div className={styles.section}>
          <h2 className={styles.title}>Почему именно так?</h2>
          <div className={styles.content}>
            <p className={styles.intro}>Я прошла через:</p>
            <ul className={styles.list}>
              <li>проекты, которые «умирали» через год после запуска,</li>
              <li>команды, которые оставляли после себя «чёрные ящики»</li>
              <li>клиентов, которые боялись передавать продукт в инхауз.</li>
            </ul>
            <p className={styles.conclusion}>
              Поэтому в REDCAT мы меняем правила игры.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};