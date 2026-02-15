"use client";

import { Component, type ReactNode } from "react";
import { useErrorStore } from "@/shared/lib/errorStore";

interface Props {
  children: ReactNode;
  /** что показывать вместо children при ошибке */
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Ловит ошибки в дочерних компонентах при рендере.
 * При ошибке показывает fallback и добавляет сообщение в errorStore (тост).
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    useErrorStore.getState().addError(error.message || "Ошибка при отображении");
  }

  render() {
    if (this.state.hasError && this.props.fallback) {
      return this.props.fallback;
    }
    if (this.state.hasError) {
      return <div style={{ padding: 16, color: "#c00" }}>Что-то пошло не так</div>;
    }
    return this.props.children;
  }
}
