import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 · Education"
          title="Academic Background"
          subtitle="Formal foundation in Computer Science Engineering with specialization in Artificial Intelligence & Machine Learning."
        />

        <div className="space-y-4">
          {EDUCATION.map((edu, index) => (
            <article
              key={`${edu.institution}-${edu.degree}`}
              className="group relative rounded-2xl border border-zinc-800/90 bg-[#101017] p-6 transition-colors hover:border-purple-500/40 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-zinc-400">{edu.period}</p>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-300">{edu.institution}</p>
                    {edu.details && (
                      <p className="mt-2.5 text-sm text-zinc-400">{edu.details}</p>
                    )}
                  </div>
                </div>

                <div className="shrink-0 rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-left sm:text-right">
                  <p className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                    {edu.scoreLabel}
                  </p>
                  <p
                    className={`mt-0.5 text-xl font-bold ${
                      index === 0 ? 'text-purple-300' : 'text-white'
                    }`}
                  >
                    {edu.scoreValue}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
