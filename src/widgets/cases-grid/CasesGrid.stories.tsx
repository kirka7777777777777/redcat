import type { Meta, StoryObj } from "@storybook/react";
import { CasesGrid } from "./CasesGrid";

const meta: Meta<typeof CasesGrid> = {
  title: "Widgets/CasesGrid",
  component: CasesGrid,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof CasesGrid>;

export const Default: Story = {};

