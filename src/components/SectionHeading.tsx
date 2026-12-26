interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeading({
  title,
  eyebrow,
  subtitle,
  actionLabel,
  actionHref,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      {eyebrow && (
        <span className="font-mono text-xs font-medium tracking-widest text-[var(--purple)] uppercase">
          {eyebrow}
        </span>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <h2 className="font-display shrink-0 text-2xl font-bold tracking-tight text-[var(--tertiary)] sm:text-[32px]">
            <span className="font-mono text-[var(--purple)]">#</span>
            {title}
          </h2>
          <div className="hidden h-px max-w-[360px] flex-1 bg-gradient-to-r from-[var(--purple)]/70 to-transparent sm:block" />
        </div>

        {actionLabel && actionHref && (
          <a
            href={actionHref}
            target={actionHref.startsWith('http') ? '_blank' : undefined}
            rel={actionHref.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="font-mono shrink-0 text-xs font-medium text-[var(--primary)] transition-colors hover:text-[var(--purple)] sm:text-sm"
          >
            {actionLabel} <span className="text-[var(--purple)]">~~&gt;</span>
          </a>
        )}
      </div>

      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--primary)] sm:text-[15px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
