"use client";

import { NotificationsPortal } from "./NotificationsPortal";
import { Toast } from "../Toast";

export default {
  title: "Shared/UI/NotificationsPortal",
  component: NotificationsPortal,
};

// показывает тосты в портале
export const WithToasts = () => (
  <div>
    <p>Тосты рендерятся в notifications-root (правый верхний угол)</p>
    <NotificationsPortal>
      <Toast message="Первое уведомление" onClose={() => {}} />
      <Toast message="Второе уведомление" />
    </NotificationsPortal>
  </div>
);

export const SingleToast = () => (
  <NotificationsPortal>
    <Toast message="Один тост" onClose={() => {}} />
  </NotificationsPortal>
);
