import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090d]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-lg tracking-tight text-white transition-colors"
        >
          <span className="font-display text-xl text-white group-hover:text-purple-300 transition-colors">
            {PERSONAL_INFO.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-editorial text-sm font-medium text-zinc-300 transition-colors hover:text-purple-300"
            >
              {item.label}
            </a>
          ))}
          {PERSONAL_INFO.resumeUrl && (
            <a
              href={PERSONAL_INFO.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-purple-500/40 bg-purple-500/15 px-3.5 py-1.5 text-sm font-medium text-purple-200 transition-colors hover:bg-purple-500/25"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 p-2 text-zinc-300 hover:border-purple-500/50 hover:text-white md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-zinc-800/80 bg-[#0d0d14] px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-editorial rounded-md px-2 py-1.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-800/60 hover:text-purple-300"
              >
                {item.label}
              </a>
            ))}
            {PERSONAL_INFO.resumeUrl && (
              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-lg border border-purple-500/40 bg-purple-500/15 px-3 py-2 text-sm font-medium text-purple-200"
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
