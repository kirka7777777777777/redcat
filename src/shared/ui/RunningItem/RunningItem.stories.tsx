import type { Meta, StoryObj } from "@storybook/react";
import { RunningItem } from "./RunningItem";

const meta = {
  title: "UI/Бегущий элемент",
  component: RunningItem,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    text: {
      control: "text",
      description: "Текст элемента",
    },
  },
} satisfies Meta<typeof RunningItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: "разработка мобильных приложений",
  },
};

export const Red: Story = {
  args: {
    text: "техническая поддержка",
  },
};
