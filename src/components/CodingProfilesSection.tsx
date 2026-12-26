import { ArrowUpRight, Code2 } from 'lucide-react';
import { CODING_PROFILES } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { SectionHeading } from './SectionHeading';

const PROFILE_ICON = {
  GitHub: GithubIcon,
  LeetCode: Code2,
  GeeksforGeeks: Code2,
  LinkedIn: LinkedinIcon,
} as const;

export function CodingProfilesSection() {
  return (
    <section id="coding-profiles" className="border-b border-[var(--border)]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="07 // Repositories & Network"
          title="profiles"
          subtitle="Connect across GitHub, LeetCode, GeeksforGeeks, and LinkedIn."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CODING_PROFILES.map((profile) => {
            const Icon =
              PROFILE_ICON[profile.name as keyof typeof PROFILE_ICON] ?? Code2;
            return (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--purple)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--purple)]/40 bg-[var(--accent-soft)] text-[var(--purple)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[var(--primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--purple)]" />
                  </div>

                  <h3 className="font-display mt-5 text-lg font-bold text-[var(--tertiary)]">
                    {profile.name}
                  </h3>
                  <p className="font-mono text-xs text-[var(--purple)]">
                    {profile.handle}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--foreground)] sm:text-sm">
                    {profile.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
