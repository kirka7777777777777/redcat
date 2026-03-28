import type { Meta, StoryObj } from "@storybook/react";
import { CasesGrid } from "./CasesGrid";

const meta: Meta<typeof CasesGrid> = {
  title: "Widgets/CasesGrid",
  component: CasesGrid,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Сетка кейсов для отображения последних проектов компании",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof CasesGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: "Сетка кейсов по умолчанию с последними проектами",
      },
    },
  },
};
