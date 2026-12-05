"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Flame, Menu, X } from "lucide-react";
import { useThemeStore } from "@/store/useThemeStore";
import { THEMES } from "@/themes";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#films", label: "AI Films" },
  { href: "#reels", label: "Reels" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certs" },
  { href: "#achievements", label: "Timeline" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const theme = useThemeStore((state) => state.theme);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const meta = THEMES[theme];

  return (
    <header
      className="sticky top-0 z-30 border-b border-border-theme bg-bg-primary/90 backdrop-blur-md"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-10">
        <Link
          href="#top"
          className="flex min-h-[44px] items-center gap-2.5 rounded-md pr-2 text-text-primary transition-colors hover:text-accent-primary"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-strong bg-bg-surface text-accent-primary">
            <Flame className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-wide sm:text-lg">
              Adarsh Rath
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
              {meta.name} · {meta.shortLabel}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-surface hover:text-accent-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile / Tablet menu button */}
        <button
          ref={toggleBtnRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-border-theme bg-bg-surface text-text-primary lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile / Tablet collapsible drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-border-theme bg-bg-secondary/95 px-4 py-3 backdrop-blur-md lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-md border border-border-theme bg-bg-surface px-3 text-sm font-medium text-text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
