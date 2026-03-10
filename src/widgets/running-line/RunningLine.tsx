"use client";

import React from "react";
import classNames from "classnames";
import styles from "./RunningLine.module.scss";
import { RunningItem } from "@/shared/ui/RunningItem/RunningItem";

interface RunningLineProps {
  direction?: "left" | "right";
  speed?: number; // скорость в секундах
}

export const RunningLine: React.FC<RunningLineProps> = ({ direction = "left", speed = 180 }) => {
  const items = [
    "создание маркетплейсов",
    "сайты под ключ",
    "разработка мобильных приложений",
    "техническая поддержка",
    "аутстаф: аренда IT-команды",
    "разработка веб-сервисов",
  ];

  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <section className={styles.section}>
      {" "}
      <div className={styles.runningLineWrapper}>
        <div className={styles.runningLine}>
          <div
            className={classNames(styles.track, styles[direction])}
            style={{ "--speed": `${speed}s` } as React.CSSProperties}
          >
            {duplicatedItems.map((item, index) => (
              <RunningItem key={`first-${index}`} text={item} />
            ))}

            {duplicatedItems.map((item, index) => (
              <RunningItem key={`second-${index}`} text={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
