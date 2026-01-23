import styles from "./Button.module.scss";

// Простой компонент кнопки
export function Button({ children, variant = "primary", className, ...props }: any) {
  // Объединяем классы для стилей
  let buttonClass = styles.button + " " + styles[variant];
  if (className) {
    buttonClass = buttonClass + " " + className;
  }

  return (
    <button className={buttonClass} {...props}>
      {children}
    </button>
  );
}

