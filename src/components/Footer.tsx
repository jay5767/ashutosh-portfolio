import { PERSONAL_INFO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090d] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {CURRENT_YEAR} {PERSONAL_INFO.name}. Built with React, TypeScript &amp;
          Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-purple-300"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-purple-300"
          >
            LeetCode
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-purple-300"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
