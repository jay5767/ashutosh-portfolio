import { ArrowDownRight, ArrowRight, Code2, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-800/80 bg-[#09090d]"
    >
      {/* Subtle ambient purple radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8">
        {/* Top split-contrast editorial badge */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-purple-200">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>B.Tech CSE (AI &amp; ML) · LNCT Bhopal · Class of {PERSONAL_INFO.graduationYear}</span>
          </div>
          <span className="font-mono text-xs text-zinc-400">
            {PERSONAL_INFO.semester} · CGPA {PERSONAL_INFO.cgpa}
          </span>
        </div>

        {/* Figma-inspired editorial intro */}
        <div className="max-w-4xl">
          <p className="font-editorial text-xl font-medium text-zinc-300 sm:text-2xl">
            I&apos;m {PERSONAL_INFO.firstName}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Aspiring{' '}
            <span className="bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
              Software Engineer
            </span>{' '}
            focused on AI/ML &amp; GenAI.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Computer Science Engineering undergraduate specializing in Artificial Intelligence and
            Machine Learning. Passionate about Python backend development, Data Structures &amp;
            Algorithms in Java, and building practical software that solves real-world problems.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-xl bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition-all hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-[#09090d]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#coding-profiles"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/70 px-5 py-3.5 text-sm font-medium text-zinc-200 transition-colors hover:border-purple-500/50 hover:text-white"
            >
              <Code2 className="h-4 w-4 text-purple-400" />
              <span>Coding Profiles</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-purple-300"
            >
              <span>Get in touch</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Figma-inspired high-contrast split marquee strip */}
      <div
        aria-hidden="true"
        className="relative mt-4 overflow-hidden border-t border-zinc-800/80 bg-gradient-to-r from-zinc-950 via-[#120d1d] to-zinc-950 py-5"
      >
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-12">
              <span className="font-display text-3xl tracking-tight text-white/90 sm:text-5xl">
                AI / ML ENGINEER
              </span>
              <span className="text-purple-500">✦</span>
              <span className="font-display text-3xl tracking-tight text-zinc-500 sm:text-5xl">
                GENAI &amp; PYTHON
              </span>
              <span className="text-purple-500">✦</span>
              <span className="font-display text-3xl tracking-tight text-white/90 sm:text-5xl">
                DSA IN JAVA
              </span>
              <span className="text-purple-500">✦</span>
              <span className="font-display text-3xl tracking-tight text-zinc-500 sm:text-5xl">
                SOFTWARE ENGINEERING
              </span>
              <span className="text-purple-500">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
