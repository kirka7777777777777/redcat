"use client";

import { ErrorBoundary } from "./ErrorBoundary";

export default {
  title: "Shared/UI/ErrorBoundary",
  component: ErrorBoundary,
};

// компонент который падает
function BuggyComponent() {
  throw new Error("Тестовая ошибка");
}

export const CatchesError = () => (
  <ErrorBoundary>
    <BuggyComponent />
  </ErrorBoundary>
);

export const WithCustomFallback = () => (
  <ErrorBoundary fallback={<div>Кастомный fallback при ошибке</div>}>
    <BuggyComponent />
  </ErrorBoundary>
);

export const NoError = () => (
  <ErrorBoundary>
    <p>Всё ок, ошибок нет</p>
  </ErrorBoundary>
);
