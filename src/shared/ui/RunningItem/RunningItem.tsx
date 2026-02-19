import React from "react";
import styles from "./RunningItem.module.scss";

interface RunningItemProps {
  text: string;
}

export const RunningItem: React.FC<RunningItemProps> = ({ text }) => {
  return <div className={styles.item}>{text}</div>;
};
