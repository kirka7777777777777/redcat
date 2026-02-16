import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';
import { useState } from 'react';

const meta = {
  title: 'UI/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Текст рядом с чекбоксом',
    },
    error: {
      control: 'text',
      description: 'Текст ошибки',
    },
    helperText: {
      control: 'text',
      description: 'Вспомогательный текст',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключено',
    },
    checked: {
      control: 'boolean',
      description: 'Состояние (для контролируемого режима)',
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Принимаю условия',
  },
  parameters: {
    docs: {
      description: {
        story: 'Базовый чекбокс',
      },
    },
  },
};

export const Checked: Story = {
  args: {
    label: 'Запомнить меня',
    checked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Чекбокс в отмеченном состоянии',
      },
    },
  },
};

export const WithError: Story = {
  args: {
    label: 'Согласен на обработку данных',
    error: 'Необходимо подтвердить согласие',
  },
  parameters: {
    docs: {
      description: {
        story: 'Чекбокс с ошибкой',
      },
    },
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Получать уведомления',
    helperText: 'Мы будем присылать важные новости',
  },
  parameters: {
    docs: {
      description: {
        story: 'Чекбокс с вспомогательным текстом',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Недоступная опция',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Отключенный чекбокс',
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Недоступная отмеченная опция',
    disabled: true,
    checked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Отключенный отмеченный чекбокс',
      },
    },
  },
};