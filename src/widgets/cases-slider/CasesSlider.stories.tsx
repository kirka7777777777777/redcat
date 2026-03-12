import type { Meta, StoryObj } from "@storybook/react";
import { CasesSlider } from "./CasesSlider";

const meta: Meta<typeof CasesSlider> = {
  title: "Widgets/CasesSlider",
  component: CasesSlider,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof CasesSlider>;

export const Default: Story = {};

