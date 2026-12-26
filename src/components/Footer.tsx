import { PERSONAL_INFO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black py-8">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row sm:px-10">
        <p className="font-editorial">
          © {CURRENT_YEAR} {PERSONAL_INFO.name}. Built with React, TypeScript &amp;
          Tailwind CSS.
        </p>
        <div className="font-editorial flex items-center gap-6">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-purple-400"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-purple-400"
          >
            LeetCode
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-purple-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
