"use client";

import { NotificationsPortal } from "../NotificationsPortal";
import { Toast } from "../Toast";
import { useErrorStore } from "@/shared/lib/errorStore";

/**
 * Компонент который рендерит ошибки из store в портал.
 * Вешается в layout, чтобы тосты показывались поверх всего.
 */
export function ErrorNotifications() {
  const { notifications, removeError } = useErrorStore();

  if (notifications.length === 0) return null;

  return (
    <NotificationsPortal>
      {notifications.map((n) => (
        <Toast
          key={n.id}
          message={n.message}
          onClose={() => removeError(n.id)}
        />
      ))}
    </NotificationsPortal>
  );
}
