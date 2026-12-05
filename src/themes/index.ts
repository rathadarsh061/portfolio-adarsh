import { arenaTheme } from "./arena";
import type { ThemeCopy, ThemeId, ThemeMeta } from "./types";

export type { ThemeCopy, ThemeId, ThemeMeta };

export const DEFAULT_THEME: ThemeId = "arena";
export const THEME_STORAGE_KEY = "adarsh-portfolio-theme";

export const THEMES: Record<ThemeId, ThemeMeta> = {
  arena: arenaTheme,
};

export const THEME_LIST: ThemeMeta[] = [arenaTheme];

export function isValidTheme(value: unknown): value is ThemeId {
  return value === "arena";
}

export function getThemeCopy(theme: ThemeId): ThemeCopy {
  return THEMES[theme].copy;
}
