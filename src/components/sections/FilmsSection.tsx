"use client";

import { useState } from "react";
import { Clapperboard, Clock, Play, Sparkles } from "lucide-react";
import { films } from "@/data/films";
import type { FilmItem } from "@/data/types";
import { ThemeLabel } from "@/components/ui/ThemeLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { TiltCard } from "@/components/ui/TiltCard";
import { VideoModal } from "@/components/ui/VideoModal";
import { SectionHeader } from "./SectionHeader";

export function FilmsSection() {
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);

  return (
    <section id="films" aria-labelledby="films-heading" className="py-10 sm:py-14">
      <SectionHeader
        headingId="films-heading"
        eyebrow="03 · Director's Cut Cinema"
        eyebrowKey="filmsEyebrow"
        title="AI Films"
        subtitle="Click any film card to open the cinema player modal."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {films.map((film, idx) => {
          const isComingSoon = film.status === "coming-soon";
          const hasPreview = Boolean(film.videoSrc);

          return (
            <RevealOnScroll key={film.id} delay={idx * 0.06} className="h-full">
              <TiltCard className="h-full">
                <article className="theme-card flex h-full flex-col justify-between overflow-hidden">
                  {/* Clickable Widescreen Film Poster Frame */}
                  <button
                    type="button"
                    onClick={() => setActiveFilm(film)}
                    aria-label={`Play ${film.title} video modal`}
                    className="theme-film-preview group relative flex aspect-video w-full items-center justify-center border-b border-border-theme bg-bg-secondary p-4 text-center transition-colors hover:bg-bg-surface-alt"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent-primary/60 bg-bg-primary/90 text-accent-primary shadow-md transition-transform group-hover:scale-110">
                        <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
                        <ThemeLabel field="filmsHint" />
                      </span>
                    </div>

                    <span className="absolute top-3 left-3 rounded border border-border-theme bg-bg-primary/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-text-primary">
                      {film.genre}
                    </span>

                    {isComingSoon && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded border border-accent-primary/60 bg-accent-primary px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-primary-fg">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {hasPreview ? "Teaser Cut" : "Coming Soon"}
                      </span>
                    )}

                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded border border-border-theme bg-bg-primary/90 px-2.5 py-1 font-mono text-[11px] text-text-primary">
                      <Clock className="h-3 w-3 text-accent-primary" aria-hidden="true" />
                      {film.duration}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-fluid-h3 font-bold text-text-primary">
                          {film.title}
                        </h3>
                        <span className="font-mono text-xs text-text-muted">
                          {film.year}
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                        {film.logline}
                      </p>

                      <ul
                        className="mt-4 flex flex-wrap gap-1.5"
                        aria-label="AI tools used"
                      >
                        {film.tools.map((tool) => (
                          <li
                            key={tool}
                            className="rounded border border-border-theme bg-bg-secondary/70 px-2 py-0.5 font-mono text-[11px] text-text-primary"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveFilm(film)}
                      className="theme-button-primary mt-5 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold transition-transform active:scale-95"
                    >
                      <Clapperboard className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {hasPreview ? "Watch Preview in Modal" : "View Film Details"}
                      </span>
                    </button>
                  </div>
                </article>
              </TiltCard>
            </RevealOnScroll>
          );
        })}
      </div>

      <VideoModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </section>
  );
}
