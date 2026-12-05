import type { AchievementItem } from "./types";

/**
 * EASY-TO-EXTEND ACHIEVEMENTS TIMELINE
 * --------------------------------------------------------------------------
 * How to add a new achievement (or your first hackathon later!):
 * 1. Copy one { ... } block below.
 * 2. Give it a unique `id`, update `date` (display) & `isoDate` (YYYY-MM-DD),
 *    pick `category` ("tech" | "film" | "sports" | "milestone"), and edit text.
 * 3. Save this file — the timeline updates automatically!
 * --------------------------------------------------------------------------
 */
export const achievements: AchievementItem[] = [
  {
    id: "ach-2026-portfolio",
    date: "Dec 2026",
    isoDate: "2026-12-01",
    category: "tech",
    badge: "Web Engineering",
    title: "Built Arena Night-Stadium Portfolio Architecture",
    description:
      "Designed and engineered a responsive Next.js + TypeScript portfolio with modular CSS theme architecture and mobile-first performance.",
  },
  {
    id: "ach-2026-ai-creator",
    date: "In Progress",
    isoDate: "2026-11-15",
    category: "film",
    badge: "AI Cinema & Reels",
    title: "Launching Debut AI Short Films & Virtual Reels",
    description:
      "Currently producing original AI short films and consistent AI influencer reels combining storytelling, voiceover, and visual direction.",
  },
  {
    id: "ach-2026-fitness-cricket",
    date: "Ongoing",
    isoDate: "2026-10-01",
    category: "sports",
    badge: "Cricket & Strength",
    title: "Cricket Pitch & Strength Discipline",
    description:
      "[Personalize with your real cricket/gym highlight] Consistent strength training and competitive cricket mindset carried into daily creative work.",
  },
  {
    id: "ach-next-hackathon",
    date: "Next Target",
    isoDate: "2026-12-15",
    category: "milestone",
    badge: "Upcoming Goal",
    title: "First Hackathon & Open-Source Shipping",
    description:
      "Preparing to enter upcoming developer & AI hackathons — ready to add verified hackathon builds right here as they ship.",
  },
];
