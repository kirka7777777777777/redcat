import { create } from "zustand";

interface DiscussModalState {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export const useDiscussModalStore = create<DiscussModalState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
