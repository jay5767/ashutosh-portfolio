import { ArrowDownRight, Code2, Quote } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-76px)] overflow-hidden bg-gradient-to-r from-white from-50% to-black to-50% max-md:bg-black max-md:from-black max-md:to-black"
    >
      <div className="mx-auto flex min-h-[calc(100vh-76px)] max-w-[1440px] flex-col justify-between px-6 py-10 sm:px-10 sm:py-14">
        {/* Top / Intro */}
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="pt-4 md:pt-8">
            <p className="font-mono text-xs tracking-widest text-purple-400 uppercase md:text-purple-700">
              B.Tech CSE (AI &amp; ML) · LNCT Bhopal · {PERSONAL_INFO.graduationYear}
            </p>
            <h1 className="font-display mt-3 text-3xl leading-tight tracking-tight text-white md:text-5xl md:text-black">
              I&apos;m {PERSONAL_INFO.firstName}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4 md:justify-end">
            <a
              href="#projects"
              className="font-editorial inline-flex items-center gap-2.5 bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-purple-500"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#coding-profiles"
              className="font-editorial inline-flex items-center gap-2 border border-white/30 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-purple-400 hover:text-purple-300"
            >
              <Code2 className="h-4 w-4 text-purple-400" />
              <span>Coding Profiles</span>
            </a>
          </div>
        </div>

        {/* Centerpiece Figma Marquee with mix-blend-difference across the 50/50 split */}
        <div className="relative -mx-6 my-8 overflow-hidden py-4 sm:-mx-10 md:my-12">
          <div className="animate-marquee flex items-center gap-16 whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-16">
                <span className="font-display text-6xl leading-none tracking-tight text-white mix-blend-difference sm:text-8xl lg:text-[130px]">
                  AI / ML ENGINEER
                </span>
                <span className="font-display text-6xl leading-none tracking-tight text-white mix-blend-difference sm:text-8xl lg:text-[130px]">
                  SOFTWARE DEVELOPER
                </span>
                <span className="font-display text-6xl leading-none tracking-tight text-white mix-blend-difference sm:text-8xl lg:text-[130px]">
                  GENAI &amp; PYTHON
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Split Info (Left: Intro Quote on White, Right: Academic Highlight on Black) */}
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div className="max-w-sm space-y-4">
            <Quote className="h-8 w-8 text-purple-400 md:text-[#2f2f2f]" />
            <p className="font-editorial text-sm leading-relaxed text-zinc-300 md:text-[#2f2f2f] md:text-[15px]">
              Aspiring software engineer focused on Artificial Intelligence, Machine Learning,
              Generative AI, and Python backend systems—solving real-world problems with clean
              intuition and DSA in Java.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end md:text-right">
            <span className="font-mono text-xs tracking-widest text-purple-400 uppercase">
              Academic Focus
            </span>
            <p className="font-editorial mt-2 text-3xl leading-none font-semibold text-white sm:text-5xl">
              CGPA {PERSONAL_INFO.cgpa}
            </p>
            <p className="font-editorial mt-2 text-base text-zinc-300 sm:text-lg">
              {PERSONAL_INFO.semester} · CSE (AI &amp; ML)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
