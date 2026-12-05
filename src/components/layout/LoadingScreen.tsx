"use client";

import { useEffect, useState } from "react";
import { useThemeStore } from "@/store/useThemeStore";
import { THEMES } from "@/themes";

function FilmReelSpinner({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${className} animate-spin`}
      style={{ animationDuration: "2s" }}
    >
      <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="32" cy="32" r="7" fill="currentColor" />
      <circle cx="32" cy="14" r="5" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="32" cy="50" r="5" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="14" cy="32" r="5" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="50" cy="32" r="5" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function LoadingScreen() {
  const theme = useThemeStore((state) => state.theme);
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const fadeTimer = setTimeout(() => setFading(true), reduced ? 10 : 120);
    const hideTimer = setTimeout(() => setMounted(false), reduced ? 40 : 380);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!mounted) return null;

  const meta = THEMES[theme];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-primary/80 backdrop-blur-sm transition-opacity duration-250 ease-out ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-amber-500/35 bg-bg-secondary/95 px-6 py-5 text-center shadow-xl">
        <div className="flex h-13 w-13 items-center justify-center rounded-full border-2 border-accent-primary bg-bg-primary text-accent-primary">
          <FilmReelSpinner className="h-7 w-7" />
        </div>
        <p className="font-display text-xl font-bold tracking-widest text-text-primary">
          ADARSH RATH
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-muted">
          {meta.name} · Rolling Film
        </p>
      </div>
    </div>
  );
}
