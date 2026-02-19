"use client";

import { useState } from "react";
import { Button, Modal, Toast, NotificationsPortal } from "@/shared/ui";
import { RunningLine } from "@/widgets/running-line/RunningLine";

type ToastItem = { id: number; message: string };

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = (message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <main>
      <div style={{ padding: "40px 20px", textAlign: "center" }}>
        <h1 style={{ color: "#333", marginBottom: "10px" }}>REDCAT</h1>
        <p style={{ color: "#666", marginBottom: "20px" }}>Корпоративный сайт</p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <Button onClick={() => setIsModalOpen(true)}>Открыть модалку</Button>
          <Button variant="secondary" onClick={() => showToast("Это уведомление!")}>
            Показать уведомление
          </Button>
        </div>
      </div>

      <RunningLine />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Пример модального окна"
      >
        <p>Здесь может быть любой контент.</p>
      </Modal>

      <NotificationsPortal>
        {toasts.map((t) => (
          <Toast key={t.id} message={t.message} onClose={() => removeToast(t.id)} />
        ))}
      </NotificationsPortal>
    </main>
  );
}
