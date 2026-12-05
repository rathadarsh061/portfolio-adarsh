import { ExternalLink, ScrollText } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ThemeLabel } from "@/components/ui/ThemeLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { TiltCard } from "@/components/ui/TiltCard";
import { projects } from "@/data/projects";
import { SectionHeader } from "./SectionHeader";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-10 sm:py-14"
    >
      <SectionHeader
        headingId="projects-heading"
        eyebrow="02 · Championship Builds"
        eyebrowKey="projectsEyebrow"
        title="Projects & GitHub Repos"
        subtitle="Original builds, full-stack apps, and interactive web tools."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, idx) => (
          <RevealOnScroll key={project.id} delay={idx * 0.06} className="h-full">
            <TiltCard className="h-full">
              <article className="theme-card theme-project-card flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2 border-b border-dashed border-border-strong pb-3">
                    <span className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-accent-primary">
                      <ScrollText className="h-4 w-4" aria-hidden="true" />
                      <ThemeLabel field="projectStamp" />
                    </span>
                    <span className="rounded border border-border-theme bg-bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-semibold text-text-primary">
                      {project.statusTag}
                    </span>
                  </div>

                  <h3 className="font-display text-fluid-h3 font-bold text-text-primary">
                    {project.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent-highlight">
                    {project.bountyLabel}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {project.summary}
                  </p>

                  <ul
                    className="mt-4 flex flex-wrap gap-2"
                    aria-label="Technologies used"
                  >
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border-theme bg-bg-secondary/80 px-2.5 py-1 font-mono text-xs text-text-primary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-border-theme pt-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-button-primary inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold transition-transform active:scale-95"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repo</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="theme-button-secondary inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-accent-primary active:scale-95"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </article>
            </TiltCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
