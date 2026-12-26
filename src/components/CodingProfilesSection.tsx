import { ArrowUpRight, Code } from 'lucide-react';
import { CODING_PROFILES } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { CornerBrackets } from './Motifs';
import { SectionHeading } from './SectionHeading';

const PROFILE_ICON = {
  GitHub: GithubIcon,
  LeetCode: Code,
  LinkedIn: LinkedinIcon,
} as const;

export function CodingProfilesSection() {
  return (
    <section id="coding-profiles" className="mx-auto max-w-[1024px] px-4 py-12 sm:px-6">
      <SectionHeading title="coding-profiles" />

      <div className="grid gap-5 md:grid-cols-3">
        {CODING_PROFILES.map((profile) => {
          const Icon =
            PROFILE_ICON[profile.name as keyof typeof PROFILE_ICON] ?? Code;
          return (
            <a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block transition-transform hover:-translate-y-0.5"
            >
              <CornerBrackets className="flex h-full flex-col justify-between p-5 transition-colors group-hover:border-[var(--purple)]">
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[var(--purple)]" />
                    <ArrowUpRight className="h-4 w-4 text-[var(--primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--purple)]" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[var(--tertiary)]">
                    {profile.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--purple)]">{profile.handle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--primary)]">
                    {profile.description}
                  </p>
                </div>
              </CornerBrackets>
            </a>
          );
        })}
      </div>
    </section>
  );
}
