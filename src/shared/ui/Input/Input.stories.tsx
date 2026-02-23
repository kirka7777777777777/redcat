import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta = {
  title: "UI/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["text", "password", "email", "number"],
      description: "Тип поля",
    },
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
    disabled: {
      control: "boolean",
      description: "Отключено",
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Введите текст...",
  },
  parameters: {
    docs: {
      description: {
        story: "Базовое поле ввода",
      },
    },
  },
};

export const WithLabel: Story = {
  args: {
    label: "Имя пользователя",
    placeholder: "Введите имя",
  },
  parameters: {
    docs: {
      description: {
        story: "Поле ввода с заголовком",
      },
    },
  },
};

export const WithError: Story = {
  args: {
    label: "Электронная почта",
    placeholder: "example@mail.ru",
    error: "Неверный формат email",
    value: "неправильный-email",
  },
  parameters: {
    docs: {
      description: {
        story: "Поле ввода с ошибкой",
      },
    },
  },
};

export const Password: Story = {
  args: {
    type: "password",
    label: "Пароль",
    placeholder: "Введите пароль",
  },
  parameters: {
    docs: {
      description: {
        story: "Поле для ввода пароля",
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: "Отключенное поле",
    placeholder: "Недоступно для ввода",
    disabled: true,
    value: "Заблокировано",
  },
  parameters: {
    docs: {
      description: {
        story: "Отключенное поле ввода",
      },
    },
  },
};

export const Email: Story = {
  args: {
    type: "email",
    label: "Email",
    placeholder: "example@domain.com",
  },
  parameters: {
    docs: {
      description: {
        story: "Поле для ввода email",
      },
    },
  },
};
