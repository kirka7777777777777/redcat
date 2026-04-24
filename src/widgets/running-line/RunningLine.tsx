import classNames from "classnames";
import styles from "./RunningLine.module.scss";
import { RunningItem } from "@/shared/ui/RunningItem/RunningItem";

interface RunningLineProps {
  direction?: "left" | "right";
  speed?: number;
}

const DEFAULT_ITEMS = [
  "создание маркетплейсов",
  "сайты под ключ",
  "разработка мобильных приложений",
  "техническая поддержка",
  "аутстаф: аренда IT-команды",
  "разработка веб-сервисов",
] as const;

const REPEAT_COUNT = 4;

export const RunningLine: React.FC<RunningLineProps> = ({ direction = "left", speed = 180 }) => {
  const items = Array(REPEAT_COUNT).fill(DEFAULT_ITEMS).flat();

  return (
    <section className={styles.section}>
      <div className={styles.runningLineWrapper}>
        <div className={styles.runningLine}>
          <div
            className={classNames(styles.track, styles[direction])}
            style={{ "--speed": `${speed}s` } as React.CSSProperties}
          >
            {items.map((item, index) => (
              <RunningItem key={index} text={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};