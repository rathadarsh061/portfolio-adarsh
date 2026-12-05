import Image from "next/image";
import {
  ArrowDownRight,
  Download,
  MapPin,
  RotateCcw,
  Trophy,
} from "lucide-react";
import { profile } from "@/data/profile";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-18"
    >
      <RevealOnScroll>
        <div className="theme-card relative overflow-hidden p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-amber-500/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-amber-100/8 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border-theme bg-bg-secondary px-3.5 py-1.5 text-xs font-semibold text-text-primary">
                <Trophy
                  className="h-3.5 w-3.5 text-accent-primary"
                  aria-hidden="true"
                />
                <span className="font-mono uppercase tracking-wider">
                  {profile.availability}
                </span>
              </div>

              <h1
                id="hero-heading"
                className="mt-5 font-display text-fluid-hero font-bold text-text-primary"
              >
                {profile.name}
              </h1>

              <p className="mt-2 font-display text-lg font-semibold tracking-wide text-accent-primary sm:text-2xl">
                {profile.role}
              </p>

              <p className="mt-4 max-w-2xl text-fluid-body text-text-secondary">
                {profile.tagline}
              </p>

              <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                <MapPin
                  className="h-3.5 w-3.5 text-accent-highlight"
                  aria-hidden="true"
                />
                <span>{profile.location}</span>
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="theme-button-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold transition-transform active:scale-95"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={profile.resumeUrl}
                  download="Adarsh-Rath-Resume.pdf"
                  className="theme-button-secondary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold transition-colors hover:border-accent-primary active:scale-95"
                >
                  <Download
                    className="h-4 w-4 text-accent-primary"
                    aria-hidden="true"
                  />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#top"
                  className="theme-button-secondary inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold transition-colors hover:border-accent-primary active:scale-95"
                >
                  <RotateCcw
                    className="h-4 w-4 text-accent-highlight"
                    aria-hidden="true"
                  />
                  <span>Replay Video Intro</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center lg:col-span-4">
              <div className="w-40 overflow-hidden rounded-full border-2 border-accent-primary/80 bg-bg-secondary p-1.5 shadow-xl shadow-amber-500/10 sm:w-48">
                <Image
                  src={profile.avatarSrc}
                  alt={profile.avatarAlt}
                  width={220}
                  height={220}
                  className="h-auto w-full rounded-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-xs uppercase tracking-widest text-text-muted">
                Cricket · Strength · AI Cinema
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
