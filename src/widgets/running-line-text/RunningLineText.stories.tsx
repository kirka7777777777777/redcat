import type { Meta, StoryObj } from "@storybook/react";
import { RunningLineText } from "./RunningLineText";

const meta = {
  title: "Widgets/RunningLineText",
  component: RunningLineText,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof RunningLineText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
