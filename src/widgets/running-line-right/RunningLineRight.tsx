"use client";

import React from "react";
import classNames from "classnames";
import styles from "./RunningLineRight.module.scss";
import { RunningItem } from "@/shared/ui/RunningItem/RunningItem";

interface RunningLineRightProps {
  direction?: "left" | "right";
  speed?: number; // скорость в секундах
}

export const RunningLineRight: React.FC<RunningLineRightProps> = ({
  direction = "right",
  speed = 60,
}) => {
  const items = ["все кейсы →"];

  // Больше дубликатов для бесшовной анимации
  const duplicatedItems = [
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
  ];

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

            {duplicatedItems.map((item, index) => (
              <RunningItem key={`third-${index}`} text={item} />
            ))}

            {duplicatedItems.map((item, index) => (
              <RunningItem key={`fourth-${index}`} text={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
