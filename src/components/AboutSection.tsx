import { ABOUT_TEXT, PERSONAL_INFO } from '../data/portfolioData';
import { CodeGearIcon, CornerBrackets, DotGrid } from './Motifs';
import { RevealOnScroll } from './RevealOnScroll';
import { SectionHeading } from './SectionHeading';

export function AboutSection({ paused = false }: { paused?: boolean }) {
  return (
    <section
      id="about"
      className="border-b border-[var(--border)]/70 bg-[var(--secondary)]/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="04 // Engineering Profile"
          title="about-me"
          subtitle={`${PERSONAL_INFO.degree} · ${PERSONAL_INFO.college}`}
        />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.95fr] lg:items-center">
          {/* Left narrative column */}
          <RevealOnScroll direction="left" paused={paused}>
            <div className="space-y-5 font-mono text-sm leading-relaxed text-[var(--primary)] sm:text-[15px]">
              <p className="text-[var(--tertiary)]">
                Hello, I&apos;m {PERSONAL_INFO.firstName}!
              </p>

              <p>{ABOUT_TEXT.intro}</p>
              <p>{ABOUT_TEXT.approach}</p>

              {ABOUT_TEXT.softSkills.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {ABOUT_TEXT.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[var(--border)]/70 bg-[var(--background)]/60 px-2.5 py-1 font-mono text-xs text-[var(--primary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#education"
                  className="inline-flex items-center gap-2 border border-[var(--purple)] px-5 py-2.5 font-mono text-sm font-medium text-[var(--tertiary)] transition-colors hover:bg-[var(--purple)]/15"
                >
                  Read More <span className="text-[var(--purple)]">-&gt;</span>
                </a>

                {PERSONAL_INFO.resumeUrl && (
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 border border-[var(--border)] px-5 py-2.5 font-mono text-sm font-medium text-[var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--purple)] hover:text-[var(--tertiary)] hover:shadow-[0_0_14px_rgba(199,120,221,0.2)]"
                  >
                    View Resume{' '}
                    <span className="inline-block text-[var(--purple)] transition-transform duration-300 group-hover:translate-x-1">
                      ~~&gt;
                    </span>
                  </a>
                )}
              </div>
            </div>
          </RevealOnScroll>

          {/* Right visual composition with solid purple gear, dot grid & status bar */}
          <RevealOnScroll direction="right" paused={paused}>
            <div className="relative mx-auto flex max-w-[400px] flex-col items-center">
              <div className="relative flex w-full items-center justify-center py-6">
                <div className="absolute top-1 left-4 z-0 sm:left-8">
                  <CodeGearIcon size={92} variant="solid" className="animate-gear opacity-95" />
                </div>

                <CornerBrackets className="relative z-10 w-[260px] px-5 py-6 sm:w-[290px]">
                  <div className="flex items-center gap-3 border-b border-[var(--border)]/60 pb-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--purple)]/70 bg-[var(--background)] font-mono text-lg font-bold text-[var(--purple)]">
                      AP
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-mono text-sm font-semibold text-[var(--tertiary)]">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="truncate font-mono text-xs text-[var(--primary)]">
                        CSE (AI &amp; ML) · {PERSONAL_INFO.graduationYear}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2 font-mono text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--primary)]">Focus</dt>
                      <dd className="text-right text-[var(--tertiary)]">AI/ML · GenAI · SWE</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--primary)]">DSA</dt>
                      <dd className="text-right text-[var(--tertiary)]">Java · Intuition-first</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--primary)]">CGPA</dt>
                      <dd className="text-right text-[var(--purple)]">{PERSONAL_INFO.cgpa}</dd>
                    </div>
                  </dl>
                </CornerBrackets>

                <div className="absolute right-3 bottom-4 z-20 sm:right-6">
                  <DotGrid rows={5} cols={5} />
                </div>
              </div>

              <div className="flex w-full items-center gap-3 border border-[var(--border)]/70 bg-[var(--secondary)] px-4 py-2.5 font-mono text-xs text-[var(--primary)] sm:text-sm">
                <span className="h-3.5 w-3.5 shrink-0 bg-[var(--purple)]" aria-hidden="true" />
                <span className="truncate">
                  Currently building{' '}
                  <strong className="font-semibold text-[var(--tertiary)] underline decoration-[var(--purple)]/70 underline-offset-4">
                    RAGNAROK &amp; AI/ML
                  </strong>
                </span>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
