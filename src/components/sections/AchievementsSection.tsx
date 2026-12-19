import { Clapperboard, Code2, Flag, Trophy } from "lucide-react";
import { achievements } from "@/data/achievements";
import type { AchievementCategory } from "@/data/types";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SpatialObserver } from "@/components/spatial/SpatialObserver";
import { SectionHeader } from "./SectionHeader";

function CategoryIcon({ category }: { category: AchievementCategory }) {
  if (category === "tech") return <Code2 className="h-4 w-4" aria-hidden="true" />;
  if (category === "film")
    return <Clapperboard className="h-4 w-4" aria-hidden="true" />;
  if (category === "sports")
    return <Trophy className="h-4 w-4" aria-hidden="true" />;
  return <Flag className="h-4 w-4" aria-hidden="true" />;
}

export function AchievementsSection() {
  return (
    <SpatialObserver sectionId="achievements">
      <section
        id="achievements"
        aria-labelledby="achievements-heading"
        className="py-12 sm:py-16"
      >
        <SectionHeader
          headingId="achievements-heading"
          command="git log --milestones"
          title="Achievements Timeline"
          subtitle="Key wins across engineering, AI cinema, and athletics."
        />

        <ol className="relative space-y-6 border-l border-amber-500/35 pl-6 sm:ml-4 sm:pl-8">
          {achievements.map((item, idx) => (
            <li key={item.id} className="relative">
              <span className="absolute -left-[2.05rem] top-5 flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/60 bg-[#150d07] text-amber-300 shadow sm:-left-[2.55rem]">
                <CategoryIcon category={item.category} />
              </span>

              <RevealOnScroll delay={idx * 0.05}>
                <article className="theme-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                      {item.badge}
                    </span>
                    <time
                      dateTime={item.isoDate}
                      className="font-mono text-xs font-semibold text-text-muted"
                    >
                      {item.date}
                    </time>
                  </div>

                  <h3 className="mt-3 font-display text-fluid-h3 font-bold text-text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </article>
              </RevealOnScroll>
            </li>
          ))}
        </ol>
      </section>
    </SpatialObserver>
  );
}
