"use client";

import { create } from "zustand";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  type ThemeId,
  isValidTheme,
} from "@/themes";

interface ThemeState {
  theme: ThemeId;
  hydrated: boolean;
  initTheme: () => void;
  setTheme: (nextTheme: ThemeId) => void;
}

function applyThemeToDom(theme: ThemeId) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: DEFAULT_THEME,
  hydrated: false,

  initTheme: () => {
    if (typeof window === "undefined") return;

    let resolved: ThemeId = DEFAULT_THEME;
    const domAttr = document.documentElement.getAttribute("data-theme");
    if (isValidTheme(domAttr)) {
      resolved = domAttr;
    } else {
      try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (isValidTheme(stored)) {
          resolved = stored;
        }
      } catch {
        // Ignore storage restrictions
      }
    }

    applyThemeToDom(resolved);
    set({ theme: resolved, hydrated: true });
  },

  setTheme: (nextTheme: ThemeId) => {
    if (!isValidTheme(nextTheme)) return;
    applyThemeToDom(nextTheme);
    set({ theme: nextTheme });
  },
}));
