import Image from "next/image";
import { profile } from "@/data/profile";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SpatialObserver } from "@/components/spatial/SpatialObserver";
import { SectionHeader } from "./SectionHeader";

export function AboutSection() {
  return (
    <SpatialObserver sectionId="about">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="py-12 sm:py-16"
      >
        <SectionHeader
          headingId="about-heading"
          command="whoami"
          title="About Me"
          subtitle="Engineering precision meets generative cinema and athletic discipline."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Editorial Bio + Portrait */}
          <RevealOnScroll className="lg:col-span-7">
            <div className="theme-card flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="w-20 shrink-0 overflow-hidden rounded-full border border-amber-500/50 bg-bg-secondary p-1 sm:w-24">
                  <Image
                    src={profile.avatarSrc}
                    alt={profile.avatarAlt}
                    width={120}
                    height={120}
                    className="h-auto w-full rounded-full object-cover"
                  />
                </div>

                <div className="space-y-4 text-fluid-body text-text-secondary">
                  {profile.aboutParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <dl className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                {profile.highlights.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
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

          {/* Skills & Stack Meters */}
          <RevealOnScroll delay={0.08} className="lg:col-span-5">
            <div className="theme-card h-full p-6 sm:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                cat ./skills
              </h3>

              <ul className="mt-5 space-y-4">
                {profile.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-text-primary">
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
    </SpatialObserver>
  );
}
