import { Film, PlayCircle, Sparkles } from "lucide-react";
import { reels } from "@/data/reels";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionHeader } from "./SectionHeader";

export function ReelsSection() {
  return (
    <section id="reels" aria-labelledby="reels-heading" className="py-10 sm:py-14">
      <SectionHeader
        headingId="reels-heading"
        eyebrow="04 · Highlight Reels"
        eyebrowKey="reelsEyebrow"
        title="AI Influencer Reels"
        subtitle="Vertical AI character storytelling built for Instagram Reels & YouTube Shorts."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reels.map((reel, idx) => {
          const isComingSoon = reel.status === "coming-soon" || !reel.watchUrl;

          return (
            <RevealOnScroll key={reel.id} delay={idx * 0.05} className="h-full">
              <TiltCard className="h-full">
                <article className="theme-card flex h-full flex-col justify-between overflow-hidden">
                  {/* Vertical Reel Frame */}
                  <div className="relative flex aspect-[4/5] flex-col items-center justify-center border-b border-border-theme bg-bg-secondary/90 p-5 text-center">
                    <Sparkles
                      className="h-8 w-8 text-accent-highlight"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-base font-bold text-text-primary">
                      {reel.title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-text-muted">
                      {reel.persona}
                    </p>

                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded border border-border-theme bg-bg-primary/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-text-primary">
                      <Film className="h-3 w-3 text-accent-primary" aria-hidden="true" />
                      {reel.platform}
                    </span>

                    {isComingSoon && (
                      <span className="absolute top-3 right-3 rounded border border-accent-primary/60 bg-accent-primary px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-accent-primary-fg">
                        Soon
                      </span>
                    )}

                    <span className="absolute bottom-3 left-3 rounded border border-border-theme bg-bg-primary/90 px-2.5 py-1 font-mono text-[10px] text-text-secondary">
                      {reel.metricPlaceholder}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {reel.hook}
                    </p>

                    {isComingSoon ? (
                      <div className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-dashed border-border-strong bg-bg-secondary/60 px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                        <span>In Production</span>
                      </div>
                    ) : (
                      <a
                        href={reel.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="theme-button-secondary mt-4 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-accent-primary active:scale-95"
                      >
                        <PlayCircle
                          className="h-4 w-4 text-accent-primary"
                          aria-hidden="true"
                        />
                        <span>Open Reel</span>
                      </a>
                    )}
                  </div>
                </article>
              </TiltCard>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
