"use client";

import { create } from "zustand";

export type SectionId =
  | "overview"
  | "about"
  | "projects"
  | "films"
  | "reels"
  | "education"
  | "certifications"
  | "achievements"
  | "contact";

export const ARTIFACT_STATES: Record<
  SectionId,
  { label: string; shapeLabel: string }
> = {
  overview: { label: "Overview", shapeLabel: "Liquid Core" },
  about: { label: "About", shapeLabel: "Precision Crystal" },
  projects: { label: "Projects", shapeLabel: "Matrix Lattice" },
  films: { label: "AI Films", shapeLabel: "Cinema Halo" },
  reels: { label: "Reels", shapeLabel: "Pulse Prism" },
  education: { label: "Education", shapeLabel: "Archive Spire" },
  certifications: { label: "Certs", shapeLabel: "Vault Ring" },
  achievements: { label: "Timeline", shapeLabel: "Orbit Beacon" },
  contact: { label: "Contact", shapeLabel: "Signal Orb" },
};

interface StageState {
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
}

export const useStageStore = create<StageState>((set) => ({
  activeSection: "overview",
  setActiveSection: (id) => set({ activeSection: id }),
}));
