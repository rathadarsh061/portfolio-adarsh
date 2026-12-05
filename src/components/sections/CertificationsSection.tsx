import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeader } from "./SectionHeader";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-10 sm:py-14"
    >
      <SectionHeader
        headingId="certifications-heading"
        eyebrow="06 · Guild Seals"
        eyebrowKey="certificationsEyebrow"
        title="Certifications"
        subtitle="Verified technical credentials and creative specializations."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, idx) => (
          <RevealOnScroll key={cert.id} delay={idx * 0.06} className="h-full">
            <article className="theme-card flex h-full flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-theme bg-bg-secondary text-accent-highlight">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold text-text-muted">
                  {cert.date}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-text-primary">
                {cert.title}
              </h3>

              <p className="mt-1 text-sm font-medium text-accent-primary">
                {cert.issuer}
              </p>

              <p className="mt-2 font-mono text-[11px] text-text-muted">
                ID: {cert.credentialId}
              </p>

              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills covered">
                {cert.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-border-theme bg-bg-secondary/70 px-2 py-0.5 font-mono text-[11px] text-text-primary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-button-secondary mt-5 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-accent-primary active:scale-95"
            >
              <span>Verify Credential</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
