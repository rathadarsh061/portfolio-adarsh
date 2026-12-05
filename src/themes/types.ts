export type ThemeId = "arena";

export interface ThemeCopy {
  heroStageBadge: string;
  heroStageTitle: string;
  heroStageSubtitle: string;
  aboutEyebrow: string;
  skillsHeading: string;
  projectsEyebrow: string;
  projectStamp: string;
  filmsEyebrow: string;
  filmsHint: string;
  reelsEyebrow: string;
  educationEyebrow: string;
  certificationsEyebrow: string;
  achievementsEyebrow: string;
  achievementsHint: string;
  resumeEyebrow: string;
  contactEyebrow: string;
}

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  shortLabel: string;
  tagline: string;
  polarity: "dark" | "light";
  copy: ThemeCopy;
}
