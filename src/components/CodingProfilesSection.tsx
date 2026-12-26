import { ArrowUpRight, Code } from 'lucide-react';
import { CODING_PROFILES } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { SectionHeading } from './SectionHeading';

const PROFILE_ICON = {
  GitHub: GithubIcon,
  LeetCode: Code,
  LinkedIn: LinkedinIcon,
} as const;

export function CodingProfilesSection() {
  return (
    <section id="coding-profiles" className="border-b border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 · Coding Profiles"
          title="Repositories, DSA &amp; Network"
          subtitle="Follow my code, problem-solving practice, and professional updates."
        />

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
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#101017] p-6 transition-all hover:-translate-y-0.5 hover:border-purple-500/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {profile.name}
                  </h3>
                  <p className="font-mono text-xs text-purple-300">{profile.handle}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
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
