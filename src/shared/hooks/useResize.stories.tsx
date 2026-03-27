"use client";

import { useResize } from "./useResize";

export default {
  title: "Shared/Hooks/useResize",
};


function ResizeDemo() {
  const { width, height } = useResize();
  return (
    <div style={{ padding: 16, border: "1px solid #ccc", borderRadius: 8 }}>
      <p>Меняй размер окна - значения обновляются</p>
      <p>
        width: <strong>{width}</strong>
      </p>
      <p>
        height: <strong>{height}</strong>
      </p>
    </div>
  );
}

export const Default = () => <ResizeDemo />;
