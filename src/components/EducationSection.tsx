import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-zinc-800 bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="02 · Academic Background"
          title="EDUCATION"
          subtitle="Formal foundation in Computer Science Engineering with specialization in Artificial Intelligence & Machine Learning."
        />

        <div className="space-y-4">
          {EDUCATION.map((edu, index) => (
            <article
              key={`${edu.institution}-${edu.degree}`}
              className="group border border-zinc-800 bg-[#0b0b0f] p-6 transition-colors hover:border-purple-500/50 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center border border-purple-500/40 bg-purple-500/10 text-purple-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-zinc-400">{edu.period}</p>
                    <h3 className="font-editorial mt-1 text-lg font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-300">{edu.institution}</p>
                    {edu.details && (
                      <p className="mt-2.5 text-sm text-zinc-400">{edu.details}</p>
                    )}
                  </div>
                </div>

                <div className="shrink-0 border border-zinc-800 bg-black px-4 py-2.5 text-left sm:text-right">
                  <p className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                    {edu.scoreLabel}
                  </p>
                  <p
                    className={`font-editorial mt-0.5 text-xl font-bold ${
                      index === 0 ? 'text-purple-400' : 'text-white'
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
