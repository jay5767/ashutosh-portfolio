import { Brain, Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  brain: Brain,
  cpu: Cpu,
  database: Database,
  globe: Globe,
  wrench: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[var(--border)]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="03 // Technical Stack"
          title="skills"
          subtitle="Core languages, AI/ML frameworks, CS fundamentals, and developer tooling."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.iconName] ?? Code2;
            return (
              <div
                key={category.title}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--purple)]/70"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--purple)]/40 bg-[var(--accent-soft)] text-[var(--purple)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--tertiary)]">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--foreground)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
