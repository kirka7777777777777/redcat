"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ModalPortal } from "./ModalPortal";

const meta = {
  title: "Shared/UI/ModalPortal",
  component: ModalPortal,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ModalPortal>;

export default meta;
type Story = StoryObj<typeof meta>;

function ModalPortalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        Открыть модалку в портале
      </button>
      {open && (
        <ModalPortal>
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => setOpen(false)}
            role="presentation"
          >
            <div
              style={{
                background: "#fff",
                padding: 24,
                borderRadius: 8,
              }}
              onClick={(e) => e.stopPropagation()}
              role="presentation"
            >
              <p>Контент рендерится в modal-root через createPortal</p>
              <button type="button" onClick={() => setOpen(false)}>
                Закрыть
              </button>
            </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}

export const Default: Story = {
  render: () => <ModalPortalDemo />,
  parameters: {
    docs: {
      description: {
        story: "Модальное окно рендерится в портале (modal-root)",
      },
    },
  },
};
