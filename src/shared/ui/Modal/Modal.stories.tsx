import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "./Modal";

const meta = {
  title: "UI/Modal",
  component: Modal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Модальное окно для отображения диалогов и форм",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: {
      control: "boolean",
      description: "Состояние открытия/закрытия",
    },
    onClose: {
      description: "Обработчик закрытия",
    },
    title: {
      control: "text",
      description: "Заголовок модального окна",
    },
    children: {
      control: "text",
      description: "Содержимое модального окна",
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

function ModalController({ title, children }: { title: string; children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setIsOpen(true)} style={{ padding: "12px 24px" }}>
        Открыть модальное окно
      </button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={title}>
        {children}
      </Modal>
    </div>
  );
}

export const Default: Story = {
  render: () => (
    <ModalController title="Модальное окно">
      <p>Это содержимое модального окна</p>
      <button type="button" onClick={() => alert("Действие выполнено")}>
        Действие
      </button>
    </ModalController>
  ),
  parameters: {
    docs: {
      description: {
        story: "Базовое модальное окно с заголовком и кнопкой закрытия",
      },
    },
  },
};

export const WithLongContent: Story = {
  render: () => (
    <ModalController title="Длинное содержимое">
      <p>
        Это модальное окно с длинным содержимым. Здесь может быть форма, текст или любой другой
        контент. Модальное окно автоматически подстраивается под содержимое.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua.
      </p>
      <p>
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
    </ModalController>
  ),
  parameters: {
    docs: {
      description: {
        story: "Модальное окно с длинным содержимым",
      },
    },
  },
};

export const CustomTitle: Story = {
  render: () => (
    <ModalController title="Обсудить проект">
      <p>Заполните форму и мы свяжемся с вами в ближайшее время</p>
    </ModalController>
  ),
  parameters: {
    docs: {
      description: {
        story: "Модальное окно с кастомным заголовком",
      },
    },
  },
};
