import { Button } from "./Button";

// Настройки для Storybook
export default {
  title: "Shared/UI/Button",
  component: Button,
};

// Пример основной кнопки
export const Primary = {
  args: {
    children: "Кнопка",
    variant: "primary",
  },
};

// Пример второй кнопки
export const Secondary = {
  args: {
    children: "Кнопка",
    variant: "secondary",
  },
};

// Пример отключенной кнопки
export const Disabled = {
  args: {
    children: "Отключена",
    variant: "primary",
    disabled: true,
  },
};
