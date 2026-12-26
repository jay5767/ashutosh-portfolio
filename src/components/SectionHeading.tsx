interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="font-editorial text-xs font-medium tracking-[0.25em] text-purple-400 uppercase sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="font-display mt-2 text-3xl tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="font-editorial mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
