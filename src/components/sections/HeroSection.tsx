import { ArrowUpRight, Download, RotateCcw } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { AskAdarshPrompt } from "@/components/spatial/AskAdarshPrompt";
import { SpatialObserver } from "@/components/spatial/SpatialObserver";

export function HeroSection() {
  const featured = projects.slice(0, 3);

  return (
    <SpatialObserver sectionId="overview">
      <section
        aria-labelledby="hero-heading"
        className="relative flex min-h-[82dvh] flex-col justify-between pt-10 pb-12 sm:pt-14 lg:pt-16"
      >
        {/* Open Minimalist Editorial Hero */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-amber-400">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-amber-400"
            />
            <span>{profile.availability}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-4 font-display text-fluid-hero font-bold tracking-wide text-text-primary"
          >
            {profile.name}
          </h1>

          <p className="mt-3 max-w-xl text-fluid-body leading-relaxed text-text-secondary">
            {profile.tagline}
          </p>

          <p className="mt-2 font-mono text-xs text-text-muted">
            {profile.role} · {profile.location}
          </p>

          {/* Interactive Ask Adarsh Terminal */}
          <AskAdarshPrompt />

          <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs">
            <a
              href={profile.resumeUrl}
              download="Adarsh-Rath-Resume.pdf"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-amber-500/45 bg-amber-500/15 px-4 py-2 text-amber-200 transition-colors hover:bg-amber-500/25"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>resume.pdf</span>
            </a>

            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-text-muted transition-colors hover:text-amber-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>replay video intro</span>
            </a>
          </div>
        </div>

        {/* vrun.in-inspired Bottom Hairline Selected Work Strip */}
        <div className="mt-14 pt-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
              Selected work
            </p>
            <a
              href="#projects"
              className="font-mono text-xs text-amber-300 hover:underline"
            >
              view all ↗
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-amber-500/20 pt-5 sm:grid-cols-3">
            {featured.map((item) => (
              <div key={item.id} className="group">
                <h2 className="font-body text-base font-bold text-text-primary transition-colors group-hover:text-amber-300">
                  {item.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-text-muted">
                  {item.summary.replace("[Placeholder] ", "")}
                </p>
                <div className="mt-2.5 flex items-center gap-4 font-mono text-xs text-text-secondary">
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-0.5 transition-colors hover:text-amber-300"
                  >
                    <span>code</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-0.5 transition-colors hover:text-amber-300"
                    >
                      <span>live demo</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SpatialObserver>
  );
}
