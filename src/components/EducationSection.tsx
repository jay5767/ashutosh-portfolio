import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-[var(--border)]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="05 // Academic Timeline"
          title="education"
          subtitle="Formal computer science education and academic milestones."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {EDUCATION.map((edu, index) => (
            <div
              key={`${edu.institution}-${edu.degree}`}
              className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--purple)]/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--purple)]/40 bg-[var(--accent-soft)] text-[var(--purple)]">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-xs text-[var(--primary)]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-base font-bold text-[var(--tertiary)]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--purple)]">
                  {edu.institution}
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--primary)]">
                  {edu.period}
                </p>

                {edu.details && (
                  <p className="mt-3 text-xs leading-relaxed text-[var(--foreground)]">
                    {edu.details}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)]/70 pt-3 font-mono text-xs">
                <span className="text-[var(--primary)]">{edu.scoreLabel}</span>
                <span className="font-bold text-[var(--tertiary)]">
                  {edu.scoreValue}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
