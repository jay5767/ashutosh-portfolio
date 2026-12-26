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
    <section id="skills" className="border-b border-zinc-800 bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="03 · Technical Stack"
          title="SKILLS"
          subtitle="Core technologies and engineering tools used across coursework, problem-solving, and software projects."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <div
                key={category.title}
                className="flex flex-col border border-zinc-800 bg-[#0b0b0f] p-6 transition-colors hover:border-purple-500/50"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-purple-500/40 bg-purple-500/10 text-purple-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-editorial text-base font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-zinc-800 bg-black px-3 py-1.5 text-sm text-zinc-200"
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
