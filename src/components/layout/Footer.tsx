"use client";

import { useThemeStore } from "@/store/useThemeStore";
import { THEMES } from "@/themes";

export function Footer() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <footer
      className="mt-auto border-t border-border-theme bg-bg-secondary/80"
      style={{ paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-8 text-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div>
          <p className="font-display font-bold text-text-primary">
            Adarsh Rath
          </p>
          <p className="text-xs text-text-muted">
            Built with Next.js, TypeScript &amp; Tailwind CSS ·{" "}
            {THEMES[theme].name} ({THEMES[theme].shortLabel})
          </p>
        </div>

        <p className="font-mono text-xs text-text-muted">
          © 2026 Adarsh Rath. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
