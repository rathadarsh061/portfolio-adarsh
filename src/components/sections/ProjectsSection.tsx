"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SpatialObserver } from "@/components/spatial/SpatialObserver";
import { projects } from "@/data/projects";
import { SectionHeader } from "./SectionHeader";

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string>(projects[0]?.id ?? "");

  return (
    <SpatialObserver sectionId="projects">
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="py-12 sm:py-16"
      >
        <SectionHeader
          headingId="projects-heading"
          command="ls ./projects"
          title="Projects & GitHub Repos"
          subtitle="Click any row to inspect the stack, summary, and source repository."
        />

        <RevealOnScroll>
          <div className="divide-y divide-amber-500/15 border-y border-amber-500/20">
            {projects.map((project) => {
              const isOpen = expandedId === project.id;

              return (
                <article key={project.id} className="group">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? "" : project.id)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 py-4 px-2 text-left transition-colors hover:bg-white/[0.02]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {isOpen ? (
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <ChevronRight
                          className="h-4 w-4 shrink-0 text-text-muted group-hover:text-amber-300"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0">
                        <h3 className="font-display text-fluid-h3 font-bold tracking-wide text-text-primary group-hover:text-amber-200">
                          {project.title}
                        </h3>
                        <p className="font-mono text-xs text-text-muted">
                          {project.bountyLabel}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] text-amber-300">
                      {project.statusTag}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pl-9 pr-2 sm:pr-4">
                      <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
                        {project.summary}
                      </p>

                      <ul
                        className="mt-4 flex flex-wrap gap-2"
                        aria-label="Technologies used"
                      >
                        {project.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-text-primary"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="theme-button-primary inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          <span>GitHub Repo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="theme-button-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider hover:border-amber-400"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </RevealOnScroll>
      </section>
    </SpatialObserver>
  );
}
