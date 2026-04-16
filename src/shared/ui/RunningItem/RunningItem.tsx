import React from "react";
import Link from "next/link";
import classNames from "classnames";
import styles from "./RunningItem.module.scss";

interface RunningItemProps {
  text: string;
  href?: string;
}

export const RunningItem: React.FC<RunningItemProps> = ({ text, href }) => {
  if (href) {
    return (
      <Link href={href} className={classNames(styles.item, "text-body-large", "running-item")}>
        {text}
      </Link>
    );
  }
  return <div className={classNames(styles.item, "text-body-large", "running-item")}>{text}</div>;
};
