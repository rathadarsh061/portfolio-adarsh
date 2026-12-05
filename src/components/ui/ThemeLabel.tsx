"use client";

import { useThemeStore } from "@/store/useThemeStore";
import { getThemeCopy, type ThemeCopy } from "@/themes";

export function ThemeLabel({
  field,
  className,
}: {
  field: keyof ThemeCopy;
  className?: string;
}) {
  const theme = useThemeStore((state) => state.theme);
  return <span className={className}>{getThemeCopy(theme)[field]}</span>;
}
