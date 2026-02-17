import type { Meta, StoryObj } from '@storybook/react';
import { Link } from './Link';

const meta = {
  title: 'UI/Link',
  component: Link,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'nav', 'footer', 'button'],
      description: 'Вариант отображения',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Размер ссылки',
    },
    active: {
      control: 'boolean',
      description: 'Активное состояние',
    },
    href: {
      control: 'text',
      description: 'Адрес ссылки',
    },
    children: {
      control: 'text',
      description: 'Текст ссылки',
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

// Базовая ссылка
export const Default: Story = {
  args: {
    children: 'Обычная ссылка',
    href: '#',
  },
  parameters: {
    docs: {
      description: {
        story: 'Стандартная ссылка с подчеркиванием при наведении',
      },
    },
  },
};

// Навигационная ссылка (для меню)
export const Nav: Story = {
  args: {
    variant: 'nav',
    children: 'Главная',
    href: '#',
  },
  parameters: {
    docs: {
      description: {
        story: 'Ссылка для навигационного меню',
      },
    },
  },
};

// Активная навигационная ссылка
export const NavActive: Story = {
  args: {
    variant: 'nav',
    active: true,
    children: 'Текущий раздел',
    href: '#',
  },
  parameters: {
    docs: {
      description: {
        story: 'Активная ссылка в меню',
      },
    },
  },
};

// Ссылка для футера
export const Footer: Story = {
  args: {
    variant: 'footer',
    children: 'Политика конфиденциальности',
    href: '#',
  },
  parameters: {
    docs: {
      description: {
        story: 'Ссылка для подвала сайта',
      },
    },
  },
};


