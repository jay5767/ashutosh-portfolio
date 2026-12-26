import { Code2, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { CodeGearIcon } from './Motifs';

export function Footer() {
  return (
    <footer className="py-10">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <CodeGearIcon size={18} className="text-[var(--purple)]" />
              <span className="font-mono text-sm font-bold text-[var(--tertiary)]">
                {PERSONAL_INFO.name}
              </span>
              <span className="font-mono text-xs text-[var(--primary)]">
                @{PERSONAL_INFO.githubHandle}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[var(--primary)]">
              AI/ML &amp; Software Engineering Portfolio · LNCT Bhopal (Class of{' '}
              {PERSONAL_INFO.graduationYear})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.gfg}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GeeksforGeeks"
              className="font-mono inline-flex h-8 px-2 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[11px] font-bold text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
            >
              GFG
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
