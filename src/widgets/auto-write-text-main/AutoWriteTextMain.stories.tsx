import type { Meta, StoryObj } from "@storybook/react";
import { AutoWriteTextMain } from "./AutoWriteTextMain";

const meta = {
  title: "Widgets/AutoWriteTextMain",
  component: AutoWriteTextMain,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Компонент с анимацией печатания текста",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof AutoWriteTextMain>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: "Анимация печатания акцентного текста",
      },
    },
  },
};
