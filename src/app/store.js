import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export const useUIStore = create(
  subscribeWithSelector((set) => ({
    isDarkMode: false,
    toggleTheme: () =>
      set((state) => ({
        isDarkMode: !state.isDarkMode,
      })),
  })),
);

export const useDarkMode = () => useUIStore((state) => state.isDarkMode);
