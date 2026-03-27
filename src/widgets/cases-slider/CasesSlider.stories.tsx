import type { Meta, StoryObj } from "@storybook/react";
import { CasesSlider } from "./CasesSlider";

const meta: Meta<typeof CasesSlider> = {
  title: "Widgets/CasesSlider",
  component: CasesSlider,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Слайдер кейсов с горизонтальной прокруткой",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof CasesSlider>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: "Слайдер кейсов с горизонтальной прокруткой",
      },
    },
  },
};
