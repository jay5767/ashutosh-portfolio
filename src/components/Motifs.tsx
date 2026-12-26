import type { ReactNode } from 'react';

export function CodeGearIcon({
  size = 24,
  variant = 'solid',
  className = '',
}: {
  size?: number;
  variant?: 'solid' | 'outline';
  className?: string;
}) {
  const isSolid = variant === 'solid';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15.3 3.2h5.4l1.1 3.5c.9.3 1.8.6 2.6 1.1l3.3-1.6 3.8 3.8-1.6 3.3c.5.8.8 1.7 1.1 2.6l3.5 1.1v5.4l-3.5 1.1c-.3.9-.6 1.8-1.1 2.6l1.6 3.3-3.8 3.8-3.3-1.6c-.8.5-1.7.8-2.6 1.1l-1.1 3.5h-5.4l-1.1-3.5c-.9-.3-1.8-.6-2.6-1.1l-3.3 1.6-3.8-3.8 1.6-3.3c-.5-.8-.8-1.7-1.1-2.6L1.5 20.7v-5.4L5 14.2c.3-.9.6-1.8 1.1-2.6L4.5 8.3l3.8-3.8 3.3 1.6c.8-.5 1.7-.8 2.6-1.1l1.1-3.5Z"
        fill={isSolid ? 'var(--purple)' : 'none'}
        stroke="var(--purple)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <text
        x="18"
        y="21.5"
        textAnchor="middle"
        fill={isSolid ? 'var(--background)' : 'var(--tertiary)'}
        fontSize="10.5"
        fontWeight="700"
        fontFamily="Fira Code, monospace"
      >
        &lt;/&gt;
      </text>
    </svg>
  );
}

export function OrbitingCodeGear({ size = 108 }: { size?: number }) {
  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div className="animate-orbit absolute inset-0 rounded-full border border-dashed border-[var(--border)]/60">
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--purple)]" />
      </div>
      <CodeGearIcon size={Math.round(size * 0.62)} variant="solid" className="animate-gear" />
    </div>
  );
}

export function WireframeDiamondBox({
  size = 84,
  withDiamond = true,
  className = '',
}: {
  size?: number;
  withDiamond?: boolean;
  className?: string;
}) {
  return (
    <CornerBrackets
      className={`flex items-center justify-center bg-transparent ${className}`}
    >
      <div
        className="flex items-center justify-center"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        {withDiamond && (
          <div className="animate-gear-reverse h-1/2 w-1/2 rotate-45 border border-dashed border-[var(--border)]/65" />
        )}
      </div>
    </CornerBrackets>
  );
}

export function DotGrid({
  rows = 5,
  cols = 5,
  className = '',
}: {
  rows?: number;
  cols?: number;
  className?: string;
}) {
  const dots = Array.from({ length: rows * cols });
  return (
    <div
      className={`grid gap-2.5 ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {dots.map((_, idx) => {
        const isPurple = idx % 6 === 0 || idx === rows * cols - 1 || idx === Math.floor((rows * cols) / 2);
        return (
          <span
            key={idx}
            className="animate-dot-pulse h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: isPurple ? 'var(--purple)' : 'var(--primary)',
              opacity: isPurple ? 0.95 : 0.45,
              animationDelay: `${(idx % 5) * 0.25}s`,
            }}
          />
        );
      })}
    </div>
  );
}

export function CornerBrackets({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative border border-[var(--border)]/60 bg-[var(--secondary)]/75 ${className}`}>
      {/* Top-left purple L-bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[var(--purple)]"
      />
      {/* Bottom-right purple L-bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-[var(--purple)]"
      />
      {children}
    </div>
  );
}

export function MacWindowChrome({
  title,
  children,
  className = '',
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <CornerBrackets className={className}>
      <div className="flex items-center justify-between border-b border-[var(--border)]/50 px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--purple)]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--border)]/70" />
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--border)]/70" />
        </div>
        <span className="truncate text-xs text-[var(--primary)]/80">{title}</span>
      </div>
      {children}
    </CornerBrackets>
  );
}

export function DiamondDivider() {
  return (
    <div className="mx-auto my-2 flex max-w-[1024px] items-center justify-center gap-3 px-4 py-4" aria-hidden="true">
      <div className="h-px flex-1 bg-[var(--border)]/25" />
      <span className="h-1 w-1 rounded-full bg-[var(--purple)]/70" />
      <span className="h-2.5 w-2.5 rotate-45 border border-[var(--purple)]" />
      <span className="h-1 w-1 rounded-full bg-[var(--purple)]/70" />
      <div className="h-px flex-1 bg-[var(--border)]/25" />
    </div>
  );
}
