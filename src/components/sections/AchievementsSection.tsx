import { Clapperboard, Code2, Flag, Trophy } from "lucide-react";
import { achievements } from "@/data/achievements";
import type { AchievementCategory } from "@/data/types";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ThemeLabel } from "@/components/ui/ThemeLabel";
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
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-10 sm:py-14"
    >
      <SectionHeader
        headingId="achievements-heading"
        eyebrow="07 · Stadium Scoreboard"
        eyebrowKey="achievementsEyebrow"
        title="Achievements Timeline"
        subtitle="Key wins across engineering, AI cinema, and athletics."
      />

      <div className="mb-5 flex justify-end">
        <span className="rounded-full border border-border-theme bg-bg-secondary px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-text-muted">
          <ThemeLabel field="achievementsHint" />
        </span>
      </div>

      <ol className="relative space-y-6 border-l-2 border-border-strong pl-6 sm:ml-4 sm:pl-8">
        {achievements.map((item, idx) => (
          <li key={item.id} className="relative">
            {/* Timeline Node */}
            <span className="absolute -left-[2.15rem] top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent-primary bg-bg-secondary text-accent-primary shadow sm:-left-[2.65rem]">
              <CategoryIcon category={item.category} />
            </span>

            <RevealOnScroll delay={idx * 0.05}>
              <article className="theme-card p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-border-theme bg-bg-secondary px-3 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent-primary">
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
  );
}
