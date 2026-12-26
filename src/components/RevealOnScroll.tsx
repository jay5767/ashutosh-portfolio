import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealOnScrollProps {
  children: ReactNode;
  paused?: boolean;
  direction?: 'up' | 'left' | 'right';
  delayMs?: number;
  className?: string;
}

const HIDDEN_OFFSET: Record<'up' | 'left' | 'right', string> = {
  up: 'translate-y-8 opacity-0',
  left: '-translate-x-10 opacity-0',
  right: 'translate-x-10 opacity-0',
};

export function RevealOnScroll({
  children,
  paused = false,
  direction = 'up',
  delayMs = 0,
  className = '',
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (paused) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [paused]);

  const isShown = visible || paused;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isShown ? 'translate-x-0 translate-y-0 opacity-100' : HIDDEN_OFFSET[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
}
