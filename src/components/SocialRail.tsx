import { Code, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export function SocialRail() {
  return (
    <aside
      aria-label="Social links"
      className="fixed top-0 left-4 z-40 hidden flex-col items-center gap-3 xl:flex"
    >
      <div className="h-36 w-px bg-[var(--primary)]/50" />
      <a
        href={PERSONAL_INFO.github}
        target="_blank"
        rel="noopener noreferrer"
        title="GitHub"
        aria-label="GitHub"
        className="text-[var(--primary)] transition-colors hover:text-[var(--purple)]"
      >
        <GithubIcon className="h-5 w-5" />
      </a>
      <a
        href={PERSONAL_INFO.leetcode}
        target="_blank"
        rel="noopener noreferrer"
        title="LeetCode"
        aria-label="LeetCode"
        className="text-[var(--primary)] transition-colors hover:text-[var(--purple)]"
      >
        <Code className="h-5 w-5" />
      </a>
      <a
        href={PERSONAL_INFO.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        title="LinkedIn"
        aria-label="LinkedIn"
        className="text-[var(--primary)] transition-colors hover:text-[var(--purple)]"
      >
        <LinkedinIcon className="h-5 w-5" />
      </a>
      <a
        href={`mailto:${PERSONAL_INFO.email}`}
        title="Email"
        aria-label="Email"
        className="text-[var(--primary)] transition-colors hover:text-[var(--purple)]"
      >
        <Mail className="h-5 w-5" />
      </a>
    </aside>
  );
}
