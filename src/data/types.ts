export interface SocialLink {
  id: string;
  platform: "GitHub" | "LinkedIn" | "YouTube" | "Instagram" | "X";
  handle: string;
  url: string;
}

export interface SkillItem {
  name: string;
  category: "Engineering" | "AI & Creative" | "Tools";
  level: number; // 0 to 100 (used in tactical HUD bars & skill meters)
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  avatarSrc: string;
  avatarAlt: string;
  aboutParagraphs: string[];
  highlights: { label: string; value: string }[];
  skills: SkillItem[];
  email: string;
  resumeUrl: string;
  resumeUpdatedLabel: string;
  socialLinks: SocialLink[];
}

export interface ProjectItem {
  id: string;
  title: string;
  bountyLabel: string;
  statusTag: string;
  summary: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export type ContentStatus = "released" | "coming-soon";

export interface FilmItem {
  id: string;
  title: string;
  genre: string;
  duration: string;
  year: string;
  status: ContentStatus;
  logline: string;
  tools: string[];
  videoSrc?: string;
  watchUrl?: string;
  thumbnailAlt: string;
}

export interface ReelItem {
  id: string;
  title: string;
  persona: string;
  platform: "Instagram Reels" | "YouTube Shorts";
  status: ContentStatus;
  hook: string;
  metricPlaceholder: string;
  watchUrl?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
  skills: string[];
}

export type AchievementCategory = "tech" | "film" | "sports" | "milestone";

export interface AchievementItem {
  id: string;
  date: string;
  isoDate: string;
  category: AchievementCategory;
  title: string;
  description: string;
  badge: string;
}
