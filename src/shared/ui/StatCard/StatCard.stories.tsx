import type { Meta, StoryObj } from "@storybook/react";
import { StatCard } from "./StatCard";

const meta = {
  title: "UI/StatCard",
  component: StatCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Карточка статистики для отображения числовых данных и достижений компании",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["black", "red", "gray"],
      description: "Цветовой вариант карточки",
    },
    count: {
      control: "text",
      description: "Число или статистика",
    },
    description: {
      control: "text",
      description: "Описание статистики",
    },
    bgImage: {
      control: "text",
      description: "URL фонового изображения",
    },
  },
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gray: Story = {
  args: {
    variant: "gray",
    count: "150+",
    description: "Успешных проектов",
  },
  parameters: {
    docs: {
      description: {
        story: "Серая карточка статистики (по умолчанию)",
      },
    },
  },
};

export const Red: Story = {
  args: {
    variant: "red",
    count: "98%",
    description: "Довольных клиентов",
  },
  parameters: {
    docs: {
      description: {
        story: "Красная карточка статистики с узором",
      },
    },
  },
};

export const Black: Story = {
  args: {
    variant: "black",
    count: "5 лет",
    description: "Опыта работы",
  },
  parameters: {
    docs: {
      description: {
        story: "Чёрная карточка статистики",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
      <StatCard count="150+" description="Успешных проектов" variant="gray" />
      <StatCard count="98%" description="Довольных клиентов" variant="red" />
      <StatCard count="5 лет" description="Опыта работы" variant="black" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Все варианты карточек статистики",
      },
    },
  },
};

export const WithCustomBackground: Story = {
  args: {
    variant: "gray",
    count: "24/7",
    description: "Поддержка",
    bgImage: "https://picsum.photos/400/300",
  },
  parameters: {
    docs: {
      description: {
        story: "Карточка с кастомным фоновым изображением",
      },
    },
  },
};
