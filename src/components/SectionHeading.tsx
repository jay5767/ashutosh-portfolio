interface SectionHeadingProps {
  title: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeading({
  title,
  actionLabel,
  actionHref,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex items-center justify-between gap-4">
      <div className="flex flex-1 items-center gap-4">
        <h2 className="shrink-0 text-2xl font-medium text-[var(--tertiary)] sm:text-[32px]">
          <span className="text-[var(--purple)]">#</span>
          {title}
        </h2>
        <div className="h-px max-w-[420px] flex-1 bg-[var(--purple)]" />
      </div>

      {actionLabel && actionHref && (
        <a
          href={actionHref}
          className="shrink-0 text-sm font-medium text-[var(--tertiary)] transition-colors hover:text-[var(--purple)]"
        >
          {actionLabel} <span className="text-[var(--purple)]">~~&gt;</span>
        </a>
      )}
    </div>
  );
}
