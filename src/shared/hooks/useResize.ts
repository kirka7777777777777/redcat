"use client";

import { useState, useEffect } from "react";

/**
 * Хук для отслеживания размера окна при ресайзе.
 * Возвращает width и height при каждом изменении размера.
 * Можно юзать для адаптивки или чтобы что-то перерисовывать.
 */
export function useResize() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // сразу ставим текущий размер
    setSize({
      width: typeof window !== "undefined" ? window.innerWidth : 0,
      height: typeof window !== "undefined" ? window.innerHeight : 0,
    });

    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}
