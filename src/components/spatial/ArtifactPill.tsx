"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import {
  ARTIFACT_STATES,
  useStageStore,
  type SectionId,
} from "@/store/useStageStore";

const OBSERVED_IDS: SectionId[] = [
  "overview",
  "about",
  "projects",
  "films",
  "reels",
  "education",
  "certifications",
  "achievements",
  "contact",
];

export function ArtifactPill() {
  const activeSection = useStageStore((s) => s.activeSection);
  const setActiveSection = useStageStore((s) => s.setActiveSection);
  const [visible, setVisible] = useState(false);

  // Single shared IntersectionObserver for all spatial sections
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute(
              "data-spatial-section"
            ) as SectionId | null;
            if (id) setActiveSection(id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    for (const id of OBSERVED_IDS) {
      const el = document.querySelector(`[data-spatial-section="${id}"]`);
      if (el) observer.observe(el);
    }

    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 2.4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [setActiveSection]);

  if (!visible) return null;

  const info = ARTIFACT_STATES[activeSection];

  return (
    <div
      className="fixed z-30 flex items-center gap-2 rounded-full border border-amber-500/30 bg-[#150d07]/90 px-3.5 py-1.5 shadow-lg"
      style={{
        bottom: "calc(1rem + env(safe-area-inset-bottom))",
        right: "calc(1rem + env(safe-area-inset-right))",
      }}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full bg-amber-400 animate-pulse"
      />
      <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
        3D · {info.shapeLabel}
      </span>
      <a
        href="#portfolio-content"
        aria-label="Jump back to overview"
        className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-text-muted transition-colors hover:border-amber-400/50 hover:text-amber-300"
      >
        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
