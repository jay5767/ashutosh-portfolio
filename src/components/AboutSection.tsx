import { CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { ABOUT_TEXT } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section id="about" className="border-y border-zinc-800 bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="01 · About Me"
          title="ABOUT"
          subtitle="Focused on AI/ML, Generative AI, and Python backend systems—grounded in strong computer science fundamentals."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 border border-zinc-800 bg-[#0b0b0f] p-6 sm:p-8 lg:col-span-7">
            <p className="font-editorial text-base leading-relaxed text-zinc-200">{ABOUT_TEXT.intro}</p>
            <p className="font-editorial text-sm leading-relaxed text-zinc-400 sm:text-base">{ABOUT_TEXT.approach}</p>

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

          <div className="flex flex-col justify-between border border-zinc-800 bg-white p-6 text-black sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-700 uppercase">
                <Sparkles className="h-4 w-4 text-purple-600" />
                <span>Core Soft Skills</span>
              </div>
              <p className="font-editorial mb-5 text-sm text-zinc-700">
                Attributes I bring to collaborative engineering teams, hackathons, and continuous technical learning.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {ABOUT_TEXT.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="font-editorial border border-zinc-300 bg-zinc-100 px-3.5 py-2 text-sm font-medium text-black"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 border border-purple-300 bg-purple-50 p-4">
              <p className="font-mono text-xs font-semibold text-purple-800">
                DSA &amp; Problem-Solving Philosophy
              </p>
              <p className="mt-1.5 text-sm text-zinc-700">
                Primary DSA language: <span className="font-semibold text-black">Java</span> — emphasizing intuition, step-by-step dry runs, and time/space complexity analysis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
