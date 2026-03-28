import { create } from "zustand";

export interface ErrorNotification {
  id: number;
  message: string;
  type?: "error" | "info";
}

interface ErrorState {
  notifications: ErrorNotification[];
  addError: (message: string, type?: "error" | "info") => void;
  removeError: (id: number) => void;
}

export const useErrorStore = create<ErrorState>((set) => ({
  notifications: [],
  addError: (message, type = "error") => {
    const id = Date.now();
    set((s) => ({
      notifications: [...s.notifications, { id, message, type }],
    }));
  },
  removeError: (id) =>
    set((s) => ({
      notifications: s.notifications.filter((n) => n.id !== id),
    })),
}));
