import { Film, PlayCircle, Sparkles } from "lucide-react";
import { reels } from "@/data/reels";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { TiltCard } from "@/components/ui/TiltCard";
import { SpatialObserver } from "@/components/spatial/SpatialObserver";
import { SectionHeader } from "./SectionHeader";

export function ReelsSection() {
  return (
    <SpatialObserver sectionId="reels">
      <section
        id="reels"
        aria-labelledby="reels-heading"
        className="py-12 sm:py-16"
      >
        <SectionHeader
          headingId="reels-heading"
          command="ls ./reels"
          title="AI Influencer Reels"
          subtitle="Vertical AI character storytelling for Instagram Reels & YouTube Shorts."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reels.map((reel, idx) => {
            const isComingSoon = reel.status === "coming-soon" || !reel.watchUrl;

            return (
              <RevealOnScroll key={reel.id} delay={idx * 0.05} className="h-full">
                <TiltCard className="h-full">
                  <article className="theme-card flex h-full flex-col justify-between overflow-hidden">
                    <div className="relative flex aspect-[4/5] flex-col items-center justify-center border-b border-white/10 bg-[#1a110a]/75 p-5 text-center">
                      <Sparkles
                        className="h-7 w-7 text-amber-300"
                        aria-hidden="true"
                      />
                      <p className="mt-3 font-display text-lg font-bold text-text-primary">
                        {reel.title}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-text-muted">
                        {reel.persona}
                      </p>

                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded border border-white/10 bg-[#150d07]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-text-primary">
                        <Film className="h-3 w-3 text-amber-400" aria-hidden="true" />
                        {reel.platform}
                      </span>

                      {isComingSoon && (
                        <span className="absolute top-3 right-3 rounded border border-amber-400/50 bg-amber-400/90 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#150d07]">
                          Soon
                        </span>
                      )}

                      <span className="absolute bottom-3 left-3 rounded border border-white/10 bg-[#150d07]/85 px-2.5 py-1 font-mono text-[10px] text-text-secondary">
                        {reel.metricPlaceholder}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {reel.hook}
                      </p>

                      {isComingSoon ? (
                        <div className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-md border border-dashed border-amber-500/30 bg-white/[0.02] px-3 py-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                          In Production
                        </div>
                      ) : (
                        <a
                          href={reel.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="theme-button-secondary mt-4 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-amber-400"
                        >
                          <PlayCircle
                            className="h-4 w-4 text-amber-400"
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
    </SpatialObserver>
  );
}
