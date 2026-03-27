"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { ErrorBoundary } from "./ErrorBoundary";

const meta = {
  title: "Shared/UI/ErrorBoundary",
  component: ErrorBoundary,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ErrorBoundary>;

export default meta;
type Story = StoryObj<typeof meta>;

function BuggyComponent() {
  throw new Error("Тестовая ошибка");
}

export const CatchesError: Story = {
  render: () => (
    <ErrorBoundary>
      <BuggyComponent />
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: "Перехватывает ошибку и показывает fallback",
      },
    },
  },
};

export const WithCustomFallback: Story = {
  render: () => (
    <ErrorBoundary fallback={<div>Кастомный fallback при ошибке</div>}>
      <BuggyComponent />
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: "Кастомный fallback при ошибке",
      },
    },
  },
};

export const NoError: Story = {
  render: () => (
    <ErrorBoundary>
      <p>Всё ок, ошибок нет</p>
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: "Когда ошибок нет, рендерит children",
      },
    },
  },
};
