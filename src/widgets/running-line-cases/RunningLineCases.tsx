"use client";

import React from "react";
import classNames from "classnames";
import styles from "./RunningLineCases.module.scss";
import { RunningItem } from "@/shared/ui/RunningItem/RunningItem";

interface RunningLineCasesProps {
  direction?: "left" | "right";
  speed?: number;
}

export const RunningLineCases: React.FC<RunningLineCasesProps> = ({
  direction = "right",
  speed = 70,
}) => {
  const items = ["все кейсы →"];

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
      <div className={styles.runningLineWrapper}>
        <div className={styles.runningLine}>
          <div
            className={classNames(styles.track, styles[direction])}
            style={{ "--speed": `${speed}s` } as React.CSSProperties}
          >
            {duplicatedItems.map((item, index) => (
              <RunningItem key={`first-${index}`} text={item} href="/cases" />
            ))}

            {duplicatedItems.map((item, index) => (
              <RunningItem key={`second-${index}`} text={item} href="/cases" />
            ))}

            {duplicatedItems.map((item, index) => (
              <RunningItem key={`third-${index}`} text={item} href="/cases" />
            ))}

            {duplicatedItems.map((item, index) => (
              <RunningItem key={`fourth-${index}`} text={item} href="/cases" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
