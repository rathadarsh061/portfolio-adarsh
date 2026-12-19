"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useStageStore, type SectionId } from "@/store/useStageStore";

const NAV_LINKS: { href: string; label: string; id: SectionId }[] = [
  { href: "#about", label: "About", id: "about" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#films", label: "AI Films", id: "films" },
  { href: "#reels", label: "Reels", id: "reels" },
  { href: "#education", label: "Education", id: "education" },
  { href: "#certifications", label: "Certs", id: "certifications" },
  { href: "#achievements", label: "Timeline", id: "achievements" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function Navbar() {
  const activeSection = useStageStore((s) => s.activeSection);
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

  return (
    <header
      className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#150d07]/90 md:backdrop-blur-md"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <Link
          href="#top"
          className="flex min-h-[44px] items-center gap-2.5 rounded-md pr-2 text-text-primary transition-colors hover:text-amber-300"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#f59e0b]"
          />
          <span className="font-mono text-sm font-semibold tracking-wide">
            adarsh.dev
          </span>
        </Link>

        {/* Desktop minimalist text navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`flex min-h-[44px] items-center rounded-md px-2.5 font-mono text-xs transition-colors ${
                  isActive
                    ? "text-amber-300"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile / Tablet menu button */}
        <button
          ref={toggleBtnRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-text-primary lg:hidden"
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
          className="border-t border-white/10 bg-[#150d07]/95 px-4 py-3 backdrop-blur-md lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-md border border-white/10 bg-white/[0.03] px-3 font-mono text-xs text-text-primary transition-colors hover:border-amber-400/50 hover:text-amber-300"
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
