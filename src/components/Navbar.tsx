import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/40 bg-gradient-to-r from-white from-50% to-black to-50% max-md:bg-black max-md:from-black max-md:to-black">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10">
        {/* Left side (sits on white on desktop, black on mobile) */}
        <a
          href="#home"
          className="font-display text-lg tracking-tight text-white transition-opacity hover:opacity-80 md:text-black md:text-2xl"
        >
          {PERSONAL_INFO.name}
        </a>

        {/* Right side (sits on black) */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-editorial text-lg font-medium tracking-tight text-white transition-colors hover:text-purple-400"
            >
              {item.label}
            </a>
          ))}
          {PERSONAL_INFO.resumeUrl && (
            <a
              href={PERSONAL_INFO.resumeUrl}
              download
              className="font-editorial inline-flex items-center gap-2 border border-white/40 bg-white px-4 py-1.5 text-sm font-semibold text-black transition-colors hover:bg-purple-400 hover:text-black"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-700 p-2 text-white hover:border-purple-400 md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-zinc-800 bg-black px-6 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-editorial py-1.5 text-base font-medium text-zinc-200 hover:text-purple-400"
              >
                {item.label}
              </a>
            ))}
            {PERSONAL_INFO.resumeUrl && (
              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                onClick={() => setMobileOpen(false)}
                className="font-editorial inline-flex w-fit items-center gap-2 bg-white px-4 py-2 text-sm font-semibold text-black"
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
