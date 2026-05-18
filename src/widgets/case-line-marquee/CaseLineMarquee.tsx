"use client";

import {
  useRef,
  useState,
  useCallback,
  useEffect,
  useLayoutEffect,
  type CSSProperties,
} from "react";
import classNames from "classnames";
import type { CaseServiceLineItem } from "@/entities/cases";
import styles from "./CaseLineMarquee.module.scss";

export type CaseLineMarqueeProps = {
  items: CaseServiceLineItem[];
  className?: string;
};

function LineContent({
  items,
  keyPrefix,
}: {
  items: CaseServiceLineItem[];
  keyPrefix: string;
}) {
  return (
    <>
      {items.map((item, i) => (
        <span key={`${keyPrefix}-${item.id}-${i}`} className={styles.lineSegment}>
          {i > 0 ? <span className={styles.sep}> • </span> : null}
          <span className={styles.tag}>{item.label}</span>
        </span>
      ))}
    </>
  );
}

export function CaseLineMarquee({ items, className }: CaseLineMarqueeProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [marquee, setMarquee] = useState(false);
  const [duration, setDuration] = useState(45);

  const measure = useCallback(() => {
    const outer = outerRef.current;
    const inner = measureRef.current;
    if (!outer || !inner) return;
    const needsMarquee = inner.scrollWidth > outer.clientWidth + 1;
    setMarquee(needsMarquee);
    if (needsMarquee) {
      const w = inner.scrollWidth;
      setDuration(Math.min(80, Math.max(22, w / 32)));
    }
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [items, measure]);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(outer);
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [measure]);

  if (!items.length) return null;

  return (
    <div ref={outerRef} className={classNames(styles.root, className)}>
      {!marquee ? (
        <div className={styles.staticCenter}>
          <div ref={measureRef} className={styles.innerStatic}>
            <LineContent items={items} keyPrefix="s" />
          </div>
        </div>
      ) : (
        <div
          className={styles.marquee}
          style={
            {
              "--case-line-marquee-duration": `${duration}s`,
            } as CSSProperties
          }
        >
          <div ref={measureRef} className={styles.chunk}>
            <LineContent items={items} keyPrefix="a" />
          </div>
          <div className={styles.chunk} aria-hidden>
            <LineContent items={items} keyPrefix="b" />
          </div>
        </div>
      )}
    </div>
  );
}
