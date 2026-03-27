import { create } from "zustand";
import { generateId } from "./generateId";


export interface ErrorNotification {
  id: string;
  message: string;
  type?: "error" | "info";
}

interface ErrorState {
  notifications: ErrorNotification[];
  addError: (message: string, type?: "error" | "info") => void;
  removeError: (id: string) => void;
}

export const useErrorStore = create<ErrorState>((set) => ({
  notifications: [],
  addError: (message, type = "error") => {
    const id = generateId("err");
    set((s) => ({
      notifications: [...s.notifications, { id, message, type }],
    }));
  },
  removeError: (id) =>
    set((s) => ({
      notifications: s.notifications.filter((n) => n.id !== id),
    })),
}));
