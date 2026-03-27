import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "./Toast";

const meta = {
  title: "UI/Toast",
  component: Toast,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Компонент уведомления для отображения кратковременных сообщений",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    message: {
      control: "text",
      description: "Текст уведомления",
    },
    onClose: {
      description: "Обработчик закрытия",
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    message: "Это уведомление",
  },
  parameters: {
    docs: {
      description: {
        story: "Базовое уведомление без кнопки закрытия",
      },
    },
  },
};

export const WithClose: Story = {
  args: {
    message: "Уведомление с кнопкой закрытия",
    onClose: () => alert("Уведомление закрыто"),
  },
  parameters: {
    docs: {
      description: {
        story: "Уведомление с кнопкой закрытия",
      },
    },
  },
};

export const Success: Story = {
  args: {
    message: "✓ Операция успешно выполнена",
  },
  parameters: {
    docs: {
      description: {
        story: "Уведомление об успешном выполнении",
      },
    },
  },
};

export const Error: Story = {
  args: {
    message: "✗ Произошла ошибка",
  },
  parameters: {
    docs: {
      description: {
        story: "Уведомление об ошибке",
      },
    },
  },
};

export const LongMessage: Story = {
  args: {
    message: "Это очень длинное уведомление, которое содержит много важной информации и может не поместиться в одну строку",
  },
  parameters: {
    docs: {
      description: {
        story: "Уведомление с длинным текстом",
      },
    },
  },
};
