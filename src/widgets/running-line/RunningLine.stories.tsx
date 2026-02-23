import type { Meta, StoryObj } from "@storybook/react";
import { RunningLine } from "./RunningLine";

const meta = {
  title: "Widgets/Бегущая строка",
  component: RunningLine,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: "select",
      options: ["left", "right"],
      description: "Направление движения",
    },
    speed: {
      control: "number",
      description: "Скорость анимации (секунды)",
    },
  },
} satisfies Meta<typeof RunningLine>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    direction: "left",
    speed: 20,
  },
};
