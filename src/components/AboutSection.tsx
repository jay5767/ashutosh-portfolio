import { Compass, Layers } from 'lucide-react';
import { ABOUT_TEXT, PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border)]/70 bg-[var(--secondary)]/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="04 // Engineering Profile"
          title="about"
          subtitle={`${PERSONAL_INFO.degree} · ${PERSONAL_INFO.college}`}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative */}
          <div className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-7">
            <p className="text-sm leading-relaxed text-[var(--foreground)] sm:text-[15px]">
              {ABOUT_TEXT.intro}
            </p>
            <p className="text-sm leading-relaxed text-[var(--foreground)] sm:text-[15px]">
              {ABOUT_TEXT.approach}
            </p>

            <div className="grid grid-cols-2 gap-4 border-t border-[var(--border)]/70 pt-4 sm:grid-cols-3">
              <div>
                <p className="font-mono text-xs text-[var(--primary)]">Degree</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--tertiary)]">
                  B.Tech CSE (AI/ML)
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[var(--primary)]">Semester</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--tertiary)]">
                  {PERSONAL_INFO.semester}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[var(--primary)]">Graduation</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--tertiary)]">
                  Class of {PERSONAL_INFO.graduationYear}
                </p>
              </div>
            </div>
          </div>

          {/* Focus Areas & Soft Skills */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--purple)] uppercase">
                <Compass className="h-4 w-4" />
                Focus Areas
              </div>
              <ul className="space-y-2 text-xs text-[var(--foreground)] sm:text-sm">
                {ABOUT_TEXT.interests.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-mono text-[var(--purple)]">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--purple)] uppercase">
                <Layers className="h-4 w-4" />
                Core Strengths
              </div>
              <div className="flex flex-wrap gap-2">
                {ABOUT_TEXT.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--foreground)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
