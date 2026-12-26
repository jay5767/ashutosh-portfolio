import { CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { ABOUT_TEXT } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 · About Me"
          title="Engineering with Intuition & Purpose"
          subtitle="Focused on AI/ML, Generative AI, and Python backend systems—grounded in strong computer science fundamentals."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-zinc-800/90 bg-[#101017] p-6 sm:p-8 lg:col-span-7">
            <p className="text-base leading-relaxed text-zinc-300">{ABOUT_TEXT.intro}</p>
            <p className="text-base leading-relaxed text-zinc-400">{ABOUT_TEXT.approach}</p>

            <div className="pt-2">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-300 uppercase">
                <Compass className="h-4 w-4 text-purple-400" />
                <span>Primary Engineering Interests</span>
              </div>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {ABOUT_TEXT.interests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#101017] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-300 uppercase">
                <Sparkles className="h-4 w-4 text-purple-400" />
                <span>Core Soft Skills</span>
              </div>
              <p className="mb-5 text-sm text-zinc-400">
                Attributes I bring to collaborative engineering teams, hackathons, and continuous technical learning.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {ABOUT_TEXT.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/90 px-3.5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-purple-500/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
              <p className="font-mono text-xs text-purple-300">DSA &amp; Problem-Solving Philosophy</p>
              <p className="mt-1.5 text-sm text-zinc-400">
                Primary DSA language: <span className="font-medium text-zinc-200">Java</span> — emphasizing intuition, step-by-step dry runs, and time/space complexity analysis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
