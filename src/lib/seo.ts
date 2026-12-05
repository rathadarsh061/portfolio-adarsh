import { profile } from "@/data/profile";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://adarshrath.vercel.app"
).replace(/\/$/, "");

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    image: `${SITE_URL}/hero-frames/poster.webp`,
    jobTitle: profile.role,
    description: profile.tagline,
    email: `mailto:${profile.email}`,
    sameAs: profile.socialLinks.map((link) => link.url),
    knowsAbout: profile.skills.map((skill) => skill.name),
  };
}
