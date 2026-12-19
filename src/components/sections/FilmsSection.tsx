"use client";

import { useState } from "react";
import { Clapperboard, Clock, Play, Sparkles } from "lucide-react";
import { films } from "@/data/films";
import type { FilmItem } from "@/data/types";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { TiltCard } from "@/components/ui/TiltCard";
import { VideoModal } from "@/components/ui/VideoModal";
import { SpatialObserver } from "@/components/spatial/SpatialObserver";
import { SectionHeader } from "./SectionHeader";

export function FilmsSection() {
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);

  return (
    <SpatialObserver sectionId="films">
      <section
        id="films"
        aria-labelledby="films-heading"
        className="py-12 sm:py-16"
      >
        <SectionHeader
          headingId="films-heading"
          command="play ./ai-films"
          title="AI Films"
          subtitle="Click any cinema frame to launch the video player modal."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {films.map((film, idx) => {
            const isComingSoon = film.status === "coming-soon";
            const hasPreview = Boolean(film.videoSrc);

            return (
              <RevealOnScroll key={film.id} delay={idx * 0.06} className="h-full">
                <TiltCard className="h-full">
                  <article className="theme-card flex h-full flex-col justify-between overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setActiveFilm(film)}
                      aria-label={`Play ${film.title} video modal`}
                      className="theme-film-preview group relative flex aspect-video w-full items-center justify-center border-b border-white/10 bg-[#1a110a]/80 p-4 text-center transition-colors hover:bg-[#24170e]"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/60 bg-[#150d07]/90 text-amber-300 shadow-lg transition-transform group-hover:scale-110">
                        <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                      </span>

                      <span className="absolute top-3 left-3 rounded border border-white/10 bg-[#150d07]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-text-primary">
                        {film.genre}
                      </span>

                      {isComingSoon && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded border border-amber-400/40 bg-amber-400/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#150d07]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {hasPreview ? "Teaser" : "Soon"}
                        </span>
                      )}

                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded border border-white/10 bg-[#150d07]/85 px-2.5 py-1 font-mono text-[11px] text-text-secondary">
                        <Clock className="h-3 w-3 text-amber-400" aria-hidden="true" />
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
                              className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-text-secondary"
                            >
                              {tool}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveFilm(film)}
                        className="theme-button-primary mt-5 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-transform active:scale-95"
                      >
                        <Clapperboard className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {hasPreview ? "Watch Preview" : "Film Details"}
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
    </SpatialObserver>
  );
}
