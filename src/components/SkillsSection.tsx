import { SKILL_CATEGORIES } from '../data/portfolioData';
import {
  CornerBrackets,
  DotGrid,
  OrbitingCodeGear,
  WireframeDiamondBox,
} from './Motifs';
import { RevealOnScroll } from './RevealOnScroll';
import { SectionHeading } from './SectionHeading';

export function SkillsSection({ paused = false }: { paused?: boolean }) {
  return (
    <section id="skills" className="border-b border-[var(--border)]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="03 // Technical Stack"
          title="skills"
          subtitle="Core languages, AI/ML frameworks, CS fundamentals, and developer tooling."
        />

        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.48fr] lg:items-center">
          {/* Left decorative geometry cluster matching reference */}
          <RevealOnScroll direction="left" paused={paused} className="hidden lg:block">
            <div className="relative mx-auto h-[320px] w-full max-w-[360px]">
              <div className="absolute top-2 left-2">
                <DotGrid rows={5} cols={5} />
              </div>

              <div className="absolute top-0 right-6">
                <WireframeDiamondBox size={86} withDiamond />
              </div>

              <div className="absolute bottom-6 left-4">
                <OrbitingCodeGear size={118} />
              </div>

              <div className="absolute top-[132px] left-[168px]">
                <DotGrid rows={5} cols={5} />
              </div>

              <div className="absolute right-8 bottom-3">
                <WireframeDiamondBox size={56} withDiamond={false} />
              </div>
            </div>
          </RevealOnScroll>

          {/* Right bento grid of sharp-cornered skill boxes */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {SKILL_CATEGORIES.map((category, idx) => (
              <RevealOnScroll
                key={category.title}
                direction="right"
                delayMs={idx * 70}
                paused={paused}
              >
                <CornerBrackets className="h-full transition-colors duration-300 hover:border-[var(--purple)]/70">
                  <div className="border-b border-[var(--border)]/60 px-3.5 py-2">
                    <h3 className="font-mono text-sm font-semibold text-[var(--tertiary)]">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 px-3.5 py-3 font-mono text-[13px] leading-relaxed text-[var(--primary)]">
                    {category.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </CornerBrackets>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
