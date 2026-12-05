import { Download, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ThemeLabel } from "@/components/ui/ThemeLabel";

export function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="py-8 sm:py-12"
    >
      <RevealOnScroll>
        <div className="theme-card flex flex-col items-start justify-between gap-6 border border-border-strong p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-theme bg-bg-secondary text-accent-primary">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-primary">
              <ThemeLabel field="resumeEyebrow" />
            </p>
            <h2
              id="resume-heading"
              className="mt-1 font-display text-fluid-h3 font-bold text-text-primary"
            >
              Download Resume (PDF)
            </h2>
            <p className="mt-1 text-xs text-text-muted">
              {profile.resumeUpdatedLabel}
            </p>
          </div>
        </div>

        <div className="flex w-full flex-wrap gap-3 sm:w-auto">
          <a
            href={profile.resumeUrl}
            download="Adarsh-Rath-Resume.pdf"
            className="theme-button-primary inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition-transform active:scale-95 sm:w-auto"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume PDF</span>
          </a>
        </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
