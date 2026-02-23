import React from "react";
import classNames from "classnames";
import styles from "./RunningItem.module.scss";

interface RunningItemProps {
  text: string;
}

export const RunningItem: React.FC<RunningItemProps> = ({ text }) => {
  return (
    <div className={classNames(styles.item, "text-body-large", "running-item")}>
      {text}
    </div>
  );
};
