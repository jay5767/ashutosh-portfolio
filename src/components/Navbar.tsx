import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Pause, Play, Sun, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { CodeGearIcon } from './Motifs';

const NAV_LINKS = [
  { label: 'home', href: '#home' },
  { label: 'works', href: '#projects' },
  { label: 'skills', href: '#skills' },
  { label: 'about-me', href: '#about' },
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
        if (el && el.getBoundingClientRect().top <= 140) {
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
    <header className="sticky top-0 z-50 border-b border-[var(--border)]/30 bg-[var(--background)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1024px] items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-base font-bold text-[var(--tertiary)] transition-opacity hover:opacity-85"
        >
          <CodeGearIcon size={24} className="animate-gear" />
          <span>{PERSONAL_INFO.firstName}</span>
        </a>

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition-colors hover:text-[var(--tertiary)] ${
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
                download
                className="inline-flex items-center gap-1.5 border border-[var(--purple)] px-3 py-1 text-xs font-medium text-[var(--tertiary)] transition-colors hover:bg-[var(--purple)]/15"
              >
                <Download className="h-3.5 w-3.5" />
                resume
              </a>
            )}
          </nav>

          {/* Pause ambient animations & Theme switcher buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleAnimations}
              title={animationsPaused ? 'Resume animations' : 'Pause background animations'}
              aria-label={animationsPaused ? 'Resume animations' : 'Pause background animations'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)]/50 text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)]/50 text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border)]/50 text-[var(--tertiary)] md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll progress bar along bottom edge of sticky header */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[var(--purple)] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[var(--border)]/30 bg-[var(--secondary)] px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-base text-[var(--primary)] hover:text-[var(--tertiary)]"
              >
                <span className="text-[var(--purple)]">#</span>
                {item.label}
              </a>
            ))}
            {PERSONAL_INFO.resumeUrl && (
              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-fit items-center gap-2 border border-[var(--purple)] px-3 py-1.5 text-sm text-[var(--tertiary)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
