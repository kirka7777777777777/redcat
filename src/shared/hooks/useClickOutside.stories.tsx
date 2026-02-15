"use client";

import { useState, useRef } from "react";
import { useClickOutside } from "./useClickOutside";

export default {
  title: "Shared/Hooks/useClickOutside",
};

// дропдаун который закрывается по клику снаружи
function ClickOutsideDemo() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => setOpen(false), open);

  return (
    <div>
      <button type="button" onClick={() => setOpen(!open)}>
        {open ? "Закрыть" : "Открыть"} меню
      </button>
      {open && (
        <div
          ref={ref}
          style={{
            marginTop: 8,
            padding: 12,
            background: "#f0f0f0",
            borderRadius: 8,
            width: 200,
          }}
        >
          <p>Кликни снаружи - закроется</p>
        </div>
      )}
    </div>
  );
}

export const Default = () => <ClickOutsideDemo />;
