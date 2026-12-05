import type { ProjectItem } from "./types";

/**
 * PLACEHOLDER GITHUB PROJECTS
 * Replace with your actual GitHub repositories, descriptions, and live links.
 */
export const projects: ProjectItem[] = [
  {
    id: "arena-portfolio-engine",
    title: "Arena Cinematic Portfolio",
    bountyLabel: "Featured Build · v1.0",
    statusTag: "Next.js / TS",
    summary:
      "[Placeholder] Responsive night-stadium personal showcase built with modular theme architecture, Zustand state, and accessible UI.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/adarsh-rath-placeholder/arena-portfolio",
    liveUrl: "https://github.com/adarsh-rath-placeholder/arena-portfolio",
    featured: true,
  },
  {
    id: "ai-storyboard-studio",
    title: "AI Storyboard & Shot Planner",
    bountyLabel: "AI Tooling · Open Source",
    statusTag: "Next.js / AI API",
    summary:
      "[Placeholder] Web workspace for planning AI short-film camera angles, lighting prompts, and consistent character sheets scene by scene.",
    techStack: ["React", "Next.js", "Zustand", "REST API"],
    githubUrl: "https://github.com/adarsh-rath-placeholder/ai-storyboard",
    featured: true,
  },
  {
    id: "cricket-match-analytics",
    title: "PitchPulse Match Tracker",
    bountyLabel: "Sports App · Full Stack",
    statusTag: "Data Viz",
    summary:
      "[Placeholder] Mobile-first cricket scoring and wagon-wheel analytics dashboard built for local tournament teams and weekend leagues.",
    techStack: ["TypeScript", "Tailwind CSS", "Charts", "Node.js"],
    githubUrl: "https://github.com/adarsh-rath-placeholder/pitchpulse",
    liveUrl: "https://github.com/adarsh-rath-placeholder/pitchpulse",
    featured: false,
  },
  {
    id: "rep-vault-workout-log",
    title: "RepVault Strength Tracker",
    bountyLabel: "Fitness · PWA",
    statusTag: "Offline Ready",
    summary:
      "[Placeholder] Fast gym progressive-overload tracker with 1-tap set logging, rest timers, and weekly volume insights.",
    techStack: ["React", "TypeScript", "LocalStorage", "Framer Motion"],
    githubUrl: "https://github.com/adarsh-rath-placeholder/repvault",
    featured: false,
  },
];
