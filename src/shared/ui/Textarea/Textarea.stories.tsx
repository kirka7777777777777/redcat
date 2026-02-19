import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./Textarea";

const meta = {
  title: "UI/Textarea",
  component: Textarea,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    placeholder: {
      control: "text",
      description: "Подсказка в поле",
    },
    label: {
      control: "text",
      description: "Заголовок поля",
    },
    error: {
      control: "text",
      description: "Текст ошибки",
    },
    helperText: {
      control: "text",
      description: "Вспомогательный текст",
    },
    disabled: {
      control: "boolean",
      description: "Отключено",
    },
    rows: {
      control: "number",
      description: "Количество строк",
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Введите текст...",
  },
  parameters: {
    docs: {
      description: {
        story: "Базовое текстовое поле",
      },
    },
  },
};

export const WithLabel: Story = {
  args: {
    label: "Описание",
    placeholder: "Введите описание...",
  },
  parameters: {
    docs: {
      description: {
        story: "Текстовое поле с заголовком",
      },
    },
  },
};

export const WithError: Story = {
  args: {
    label: "Комментарий",
    placeholder: "Напишите комментарий...",
    error: "Минимум 10 символов",
    value: "Коротко",
  },
  parameters: {
    docs: {
      description: {
        story: "Текстовое поле с ошибкой",
      },
    },
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Сообщение",
    placeholder: "Введите сообщение...",
    helperText: "Максимум 500 символов",
  },
  parameters: {
    docs: {
      description: {
        story: "Текстовое поле с вспомогательным текстом",
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: "Заблокировано",
    placeholder: "Недоступно",
    disabled: true,
    value: "Это поле отключено",
  },
  parameters: {
    docs: {
      description: {
        story: "Отключенное текстовое поле",
      },
    },
  },
};

export const LargeText: Story = {
  args: {
    label: "Большой текст",
    placeholder: "Введите длинный текст...",
    rows: 10,
  },
  parameters: {
    docs: {
      description: {
        story: "Текстовое поле с увеличенным количеством строк",
      },
    },
  },
};

export const WithPresetValue: Story = {
  args: {
    label: "Отзыв",
    value: "Отличный сервис! Очень доволен работой. Быстро и качественно.",
    rows: 6,
  },
  parameters: {
    docs: {
      description: {
        story: "Текстовое поле с предустановленным значением",
      },
    },
  },
};
