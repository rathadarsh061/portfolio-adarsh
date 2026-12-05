import { getPersonJsonLd } from "@/lib/seo";
import { CinematicHero } from "@/components/hero/CinematicHero";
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

      <CinematicHero />

      <div
        id="portfolio-content"
        tabIndex={-1}
        className="mx-auto max-w-[1440px] scroll-mt-16 px-4 outline-none sm:px-6 lg:px-10"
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
    </>
  );
}
