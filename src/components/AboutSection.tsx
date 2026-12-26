import { ABOUT_TEXT, PERSONAL_INFO } from '../data/portfolioData';
import { CornerBrackets, DotGrid, OrbitingCodeGear } from './Motifs';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-[1024px] px-4 py-12 sm:px-6">
      <SectionHeading title="about-me" />

      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left Column: Intro + Soft Skills */}
        <div className="space-y-5 text-sm leading-relaxed text-[var(--primary)] lg:col-span-7">
          <p>Hello, I&apos;m {PERSONAL_INFO.name}!</p>
          <p>{ABOUT_TEXT.intro}</p>
          <p>{ABOUT_TEXT.approach}</p>

          <div className="pt-2">
            <p className="mb-3 text-xs font-semibold tracking-wider text-[var(--purple)] uppercase">
              #soft-skills &amp; #interests
            </p>
            <div className="flex flex-wrap gap-2">
              {ABOUT_TEXT.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="border border-[var(--border)]/50 bg-[var(--secondary)] px-3 py-1 text-xs text-[var(--tertiary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Geometric Developer Card + Status Bar */}
        <div className="lg:col-span-5">
          <div className="relative">
            <DotGrid
              rows={5}
              cols={5}
              className="pointer-events-none absolute -top-3 -left-3 z-0 opacity-75"
            />
            <CornerBrackets className="relative z-10 p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--purple)]">identity.ts</span>
                <OrbitingCodeGear size={64} />
              </div>

              <pre className="mt-4 overflow-x-auto text-xs leading-relaxed text-[var(--primary)]">
                <code>
                  <span className="text-[var(--purple)]">const</span>{' '}
                  <span className="text-[var(--tertiary)]">ashutosh</span> = {'{\n'}
                  {'  '}branch: <span className="text-[var(--tertiary)]">&quot;CSE (AI &amp; ML)&quot;</span>,{'\n'}
                  {'  '}college: <span className="text-[var(--tertiary)]">&quot;LNCT Bhopal&quot;</span>,{'\n'}
                  {'  '}dsaLang: <span className="text-[var(--tertiary)]">&quot;Java&quot;</span>,{'\n'}
                  {'  '}focus: [<span className="text-[var(--tertiary)]">&quot;AI/ML&quot;</span>, <span className="text-[var(--tertiary)]">&quot;GenAI&quot;</span>, <span className="text-[var(--tertiary)]">&quot;Python&quot;</span>]{'\n'}
                  {'}'};
                </code>
              </pre>
            </CornerBrackets>

            {/* Bordered Status Bar matching Praises Tula's "Currently working on..." */}
            <div className="mt-3 flex items-center gap-2.5 border border-[var(--border)]/60 bg-[var(--secondary)] px-4 py-2.5 text-xs text-[var(--primary)]">
              <span className="h-3 w-3 shrink-0 bg-[var(--purple)]" />
              <span>
                Currently building{' '}
                <strong className="text-[var(--tertiary)]">RAGNAROK &amp; AI/ML</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
