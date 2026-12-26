import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { CornerBrackets } from './Motifs';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-[1024px] px-4 py-12 sm:px-6">
      <SectionHeading title="education" />

      <div className="space-y-4">
        {EDUCATION.map((edu, index) => (
          <CornerBrackets key={`${edu.institution}-${edu.degree}`} className="p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-3.5">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[var(--purple)]" />
                <div>
                  <p className="text-xs text-[var(--purple)]">{edu.period}</p>
                  <h3 className="mt-1 text-base font-semibold text-[var(--tertiary)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--primary)] sm:text-sm">
                    {edu.institution}
                  </p>
                  {edu.details && (
                    <p className="mt-2 text-xs text-[var(--primary)]/85">{edu.details}</p>
                  )}
                </div>
              </div>

              <div className="shrink-0 border border-[var(--border)]/50 bg-[var(--background)] px-3.5 py-2 text-left sm:text-right">
                <p className="text-[10px] tracking-wider text-[var(--primary)] uppercase">
                  {edu.scoreLabel}
                </p>
                <p
                  className={`mt-0.5 text-lg font-bold ${
                    index === 0 ? 'text-[var(--purple)]' : 'text-[var(--tertiary)]'
                  }`}
                >
                  {edu.scoreValue}
                </p>
              </div>
            </div>
          </CornerBrackets>
        ))}
      </div>
    </section>
  );
}
