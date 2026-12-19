interface SectionHeaderProps {
  command: string;
  title: string;
  subtitle?: string;
  headingId: string;
}

export function SectionHeader({
  command,
  title,
  subtitle,
  headingId,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-2 border-b border-amber-500/15 pb-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="inline-block rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-xs font-medium text-amber-300">
          {command}
        </span>
        <h2
          id={headingId}
          className="mt-3 font-display text-fluid-h2 font-bold tracking-wide text-text-primary"
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-md text-sm text-text-muted sm:text-right">
          {subtitle}
        </p>
      )}
    </div>
  );
}
