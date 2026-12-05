import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/education";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeader } from "./SectionHeader";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-10 sm:py-14"
    >
      <SectionHeader
        headingId="education-heading"
        eyebrow="05 · Academy & Training"
        eyebrowKey="educationEyebrow"
        title="Education"
        subtitle="Academic foundations fueling software craft and creative direction."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {education.map((item, idx) => (
          <RevealOnScroll key={item.id} delay={idx * 0.06} className="h-full">
            <article className="theme-card h-full p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-theme bg-bg-secondary text-accent-primary">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-fluid-h3 font-bold text-text-primary">
                    {item.degree}
                  </h3>
                  <p className="text-sm font-semibold text-accent-primary">
                    {item.institution}
                  </p>
                </div>
              </div>

              <span className="rounded-md border border-border-theme bg-bg-secondary px-2.5 py-1 font-mono text-xs font-semibold text-text-primary">
                {item.period}
              </span>
            </div>

            <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{item.location}</span>
            </p>

            <ul className="mt-4 space-y-2 border-t border-border-theme pt-4 text-sm text-text-secondary">
              {item.highlights.map((highlight, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-accent-primary" aria-hidden="true">
                    •
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
