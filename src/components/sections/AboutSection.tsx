import { Flame } from "lucide-react";
import { profile } from "@/data/profile";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ThemeLabel } from "@/components/ui/ThemeLabel";
import { SectionHeader } from "./SectionHeader";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-10 sm:py-14">
      <SectionHeader
        headingId="about-heading"
        eyebrow="01 · Athlete & Creator Profile"
        eyebrowKey="aboutEyebrow"
        title="About Me"
        subtitle="Engineering precision meets generative cinema and athletic discipline."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Bio & Highlights */}
        <RevealOnScroll className="lg:col-span-7">
          <div className="theme-card flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="space-y-4 text-fluid-body text-text-secondary">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-border-theme pt-5 sm:grid-cols-2">
              {profile.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-border-theme bg-bg-secondary/60 px-4 py-3"
                >
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-text-primary">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </RevealOnScroll>

        {/* Skills & Combine Power Meters */}
        <RevealOnScroll delay={0.08} className="lg:col-span-5">
          <div className="theme-card h-full p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2.5">
            <Flame className="h-5 w-5 text-accent-primary" aria-hidden="true" />
            <h3 className="font-display text-fluid-h3 font-bold text-text-primary">
              <ThemeLabel field="skillsHeading" />
            </h3>
          </div>

          <ul className="space-y-4">
            {profile.skills.map((skill) => (
              <li key={skill.name}>
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-text-primary">
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs text-text-muted">
                    {skill.level}%
                  </span>
                </div>
                <div
                  className="theme-skill-track"
                  role="progressbar"
                  aria-label={`${skill.name} proficiency`}
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="theme-skill-fill"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
