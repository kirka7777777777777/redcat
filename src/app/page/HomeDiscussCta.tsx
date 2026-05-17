"use client";

import classNames from "classnames";
import { ArrowRightIcon } from "@/shared/ui";
import { OpenDiscussButton } from "@/widgets/discuss-modal/OpenDiscussButton";
import styles from "../page.module.scss";

export function HomeDiscussCta() {
  return (
    <OpenDiscussButton className={classNames(styles.ctaButton, "text-button")}>
      обсудить проект <ArrowRightIcon size={22} className={styles.ctaIcon} />
    </OpenDiscussButton>
  );
}
