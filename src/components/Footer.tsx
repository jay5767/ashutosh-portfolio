import { Code, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { CodeGearIcon } from './Motifs';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]/40 bg-[var(--background)] py-10">
      <div className="mx-auto max-w-[1024px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <CodeGearIcon size={22} className="animate-gear" />
              <span className="font-bold text-[var(--tertiary)]">
                {PERSONAL_INFO.name}
              </span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-xs text-[var(--primary)] transition-colors hover:text-[var(--purple)]"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
            <p className="mt-3 text-sm text-[var(--tertiary)]">
              AI/ML undergraduate &amp; aspiring software engineer · LNCT Bhopal
            </p>
          </div>

          <div>
            <p className="text-base font-semibold text-[var(--tertiary)]">Media</p>
            <div className="mt-3 flex items-center gap-4">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[var(--primary)] transition-colors hover:text-[var(--purple)]"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[var(--primary)] transition-colors hover:text-[var(--purple)]"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="text-[var(--primary)] transition-colors hover:text-[var(--purple)]"
              >
                <Code className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                className="text-[var(--primary)] transition-colors hover:text-[var(--purple)]"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-[var(--primary)]/80">
          © Copyright {CURRENT_YEAR}. {PERSONAL_INFO.name}.
        </p>
      </div>
    </footer>
  );
}
