"use client";

import { NotificationsPortal } from "../NotificationsPortal";
import { Toast } from "../Toast";
import { useErrorStore } from "@/shared/lib/errorStore";

export function ErrorNotifications() {
  const { notifications, removeError } = useErrorStore();

  if (notifications.length === 0) return null;

  return (
    <NotificationsPortal>
      {notifications.map((n) => (
        <Toast
          key={n.id}
          id={n.id}
          message={n.message}
          type="error"
          onClose={() => removeError(n.id)}
        />
      ))}
    </NotificationsPortal>
  );
}
