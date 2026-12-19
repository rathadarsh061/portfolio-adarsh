import { getPersonJsonLd } from "@/lib/seo";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { MorphingArtifactLoader } from "@/components/spatial/MorphingArtifactLoader";
import { ArtifactPill } from "@/components/spatial/ArtifactPill";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { FilmsSection } from "@/components/sections/FilmsSection";
import { ReelsSection } from "@/components/sections/ReelsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  const personSchema = getPersonJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Morphing 3D Liquid-Gold & Obsidian Artifact background (activates dynamically past intro) */}
      <MorphingArtifactLoader />

      <CinematicHero />

      <div
        id="portfolio-content"
        tabIndex={-1}
        className="relative z-10 mx-auto max-w-5xl scroll-mt-16 px-4 outline-none sm:px-6 lg:px-8"
      >
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <FilmsSection />
        <ReelsSection />
        <EducationSection />
        <CertificationsSection />
        <AchievementsSection />
        <ResumeSection />
        <ContactSection />
      </div>

      <ArtifactPill />
    </>
  );
}
