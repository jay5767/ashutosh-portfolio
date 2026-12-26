import { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, Menu, Moon, Pause, Play, Sun, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { CodeGearIcon } from './Motifs';

const NAV_LINKS = [
  { label: 'home', href: '#home' },
  { label: 'projects', href: '#projects' },
  { label: 'leetcode', href: '#leetcode' },
  { label: 'skills', href: '#skills' },
  { label: 'about', href: '#about' },
  { label: 'contact', href: '#contact' },
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: (x: number, y: number) => void;
  animationsPaused: boolean;
  onToggleAnimations: () => void;
}

export function Navbar({
  isDark,
  onToggleTheme,
  animationsPaused,
  onToggleAnimations,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));

      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveHash(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)]/70 bg-[var(--background)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-base font-bold text-[var(--tertiary)] transition-opacity hover:opacity-85"
        >
          <CodeGearIcon size={22} className="animate-gear text-[var(--purple)]" />
          <span className="font-mono tracking-tight">
            {PERSONAL_INFO.githubHandle}
            <span className="text-[var(--purple)]">.dev</span>
          </span>
        </a>

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-5 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`font-mono text-xs transition-colors hover:text-[var(--tertiary)] lg:text-sm ${
                    isActive
                      ? 'border-b-2 border-[var(--purple)] pb-0.5 font-semibold text-[var(--tertiary)]'
                      : 'text-[var(--primary)]'
                  }`}
                >
                  <span className="text-[var(--purple)]">#</span>
                  {item.label}
                </a>
              );
            })}
            {PERSONAL_INFO.resumeUrl && (
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group font-mono inline-flex items-center gap-1.5 rounded border border-[var(--purple)] px-3 py-1 text-xs font-medium text-[var(--tertiary)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-soft)] hover:shadow-[0_0_14px_rgba(199,120,221,0.28)]"
              >
                <FileText className="h-3.5 w-3.5 text-[var(--purple)] transition-transform duration-300 group-hover:scale-110" />
                resume
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--purple)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleAnimations}
              title={animationsPaused ? 'Resume animations' : 'Pause background animations'}
              aria-label={animationsPaused ? 'Resume animations' : 'Pause background animations'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
            >
              {animationsPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                onToggleTheme(rect.left + rect.width / 2, rect.top + rect.height / 2);
              }}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--tertiary)] md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll progress bar */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[var(--purple)] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[var(--border)] bg-[var(--secondary)] px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono py-1 text-sm text-[var(--primary)] hover:text-[var(--tertiary)]"
              >
                <span className="text-[var(--purple)]">#</span>
                {item.label}
              </a>
            ))}
            {PERSONAL_INFO.resumeUrl && (
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="group font-mono inline-flex w-fit items-center gap-2 rounded border border-[var(--purple)] px-3 py-1.5 text-sm text-[var(--tertiary)] transition-all duration-300 hover:bg-[var(--accent-soft)]"
              >
                <FileText className="h-4 w-4 text-[var(--purple)]" />
                View Resume
                <ArrowUpRight className="h-4 w-4 text-[var(--purple)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
