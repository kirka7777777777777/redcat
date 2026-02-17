import type { Meta, StoryObj } from '@storybook/react';
import { Logo } from './Logo';
import logoImg from '../../assets/images/logo.svg?url';

const meta = {
  title: 'UI/Logo',
  component: Logo,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Размер логотипа',
    },
    variant: {
      control: 'select',
      options: ['horizontal', 'vertical', 'icon'],
      description: 'Вариант расположения',
    },
    text: {
      control: 'text',
      description: 'Текст логотипа',
    },
    href: {
      control: 'text',
      description: 'Ссылка',
    },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const IconOnly: Story = {
  args: {
    src: logoImg,
    size: 'lg',
    variant: 'icon',
  },
};


// Логотип со ссылкой
export const WithLink: Story = {
  args: {
    src: logoImg,
    href: '#',
    size: 'lg',
    variant: 'icon',
  },
};
