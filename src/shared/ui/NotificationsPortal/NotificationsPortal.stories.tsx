"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { NotificationsPortal } from "./NotificationsPortal";
import { Toast } from "../Toast";

const meta = {
  title: "Shared/UI/NotificationsPortal",
  component: NotificationsPortal,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof NotificationsPortal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithToasts: Story = {
  render: () => (
    <div>
      <p>Тосты рендерятся в notifications-root (правый верхний угол)</p>
      <NotificationsPortal>
        <Toast message="Первое уведомление" onClose={() => {}} />
        <Toast message="Второе уведомление" />
      </NotificationsPortal>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Несколько уведомлений в портале",
      },
    },
  },
};

export const SingleToast: Story = {
  render: () => (
    <NotificationsPortal>
      <Toast message="Один тост" onClose={() => {}} />
    </NotificationsPortal>
  ),
  parameters: {
    docs: {
      description: {
        story: "Одно уведомление",
      },
    },
  },
};
