import { Brain, Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { CornerBrackets, DotGrid, OrbitingCodeGear } from './Motifs';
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
    <section id="skills" className="mx-auto max-w-[1024px] px-4 py-12 sm:px-6">
      <SectionHeading title="skills" />

      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left Column: Decorative Cluster (DotGrids, Orbiting Gear, Wireframe Square+Diamond) */}
        <div className="relative hidden min-h-[290px] lg:col-span-4 lg:block" aria-hidden="true">
          <DotGrid rows={5} cols={5} className="absolute top-2 left-2" />
          <div className="absolute top-4 right-4 flex h-20 w-20 items-center justify-center border border-[var(--border)]/50">
            <div className="h-10 w-10 rotate-45 border border-dashed border-[var(--purple)]" />
          </div>
          <div className="absolute top-28 left-16">
            <OrbitingCodeGear size={96} />
          </div>
          <div className="absolute bottom-2 left-4 flex h-16 w-16 items-center justify-center border border-[var(--purple)]/70">
            <div className="h-8 w-8 rotate-45 border border-[var(--border)]/50" />
          </div>
          <DotGrid rows={5} cols={5} className="absolute right-6 bottom-4" />
        </div>

        {/* Right Column: Bento Grid of Skill Boxes with CornerBrackets */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <CornerBrackets key={category.title} className="flex flex-col">
                <div className="flex items-center gap-2 border-b border-[var(--border)]/50 px-3.5 py-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--purple)]" />
                  <h3 className="text-sm font-semibold text-[var(--tertiary)]">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 p-3.5 text-xs leading-relaxed text-[var(--primary)]">
                  {category.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </CornerBrackets>
            );
          })}
        </div>
      </div>
    </section>
  );
}
