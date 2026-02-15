"use client";

import { useErrorStore } from "./errorStore";

export default {
  title: "Shared/Lib/errorStore",
};

// кнопки чтобы вручную добавить ошибку в store
function ErrorStoreDemo() {
  const addError = useErrorStore((s) => s.addError);

  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <button type="button" onClick={() => addError("Ошибка из кнопки")}>
        Показать ошибку
      </button>
      <button type="button" onClick={() => addError("Инфо", "info")}>
        Показать info
      </button>
    </div>
  );
}

export const ManualAdd = () => <ErrorStoreDemo />;
