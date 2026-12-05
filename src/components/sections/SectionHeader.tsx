import type { ThemeCopy } from "@/themes";
import { ThemeLabel } from "@/components/ui/ThemeLabel";

interface SectionHeaderProps {
  eyebrow: string;
  eyebrowKey?: keyof ThemeCopy;
  title: string;
  subtitle?: string;
  headingId: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowKey,
  title,
  subtitle,
  headingId,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-2 border-b border-border-theme pb-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent-primary">
          {eyebrowKey ? <ThemeLabel field={eyebrowKey} /> : eyebrow}
        </p>
        <h2
          id={headingId}
          className="mt-1.5 font-display text-fluid-h2 font-bold text-text-primary"
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-md text-sm text-text-secondary sm:text-right">
          {subtitle}
        </p>
      )}
    </div>
  );
}
