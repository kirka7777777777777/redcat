import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "./Avatar";

const meta = {
  title: "UI/Avatar",
  component: Avatar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
      description: "Размер аватара",
    },
    src: {
      control: "text",
      description: "URL изображения",
    },
    name: {
      control: "text",
      description: "Имя для инициалов",
    },
    alt: {
      control: "text",
      description: "Альтернативный текст",
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithImage: Story = {
  args: {
    src: "https://i.pravatar.cc/300",
    alt: "пользователь",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story: "Аватар с фотографией",
      },
    },
  },
};

export const WithInitials: Story = {
  args: {
    name: "Иван Петров",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story: "Аватар с инициалами (если нет фото)",
      },
    },
  },
};

export const Placeholder: Story = {
  args: {
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story: "Аватар-заглушка",
      },
    },
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
      <Avatar size="xs" name="XS" />
      <Avatar size="sm" name="Small" />
      <Avatar size="md" name="Medium" />
      <Avatar size="lg" name="Large" />
      <Avatar size="xl" name="X Large" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Все доступные размеры аватаров",
      },
    },
  },
};

export const WithLongName: Story = {
  args: {
    name: "Александр Сергеевич Пушкин",
    size: "lg",
  },
  parameters: {
    docs: {
      description: {
        story: "Аватар с длинным именем (будут первые две буквы)",
      },
    },
  },
};
