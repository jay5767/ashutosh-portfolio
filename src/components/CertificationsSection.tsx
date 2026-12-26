import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function CertificationsSection() {
  return (
    <section id="certifications" className="border-b border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 · Certifications"
          title="Verified Programs &amp; Credentials"
          subtitle="Structured technical training across enterprise platforms, AI applications, and data analytics."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.title}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#101017] p-6 transition-colors hover:border-purple-500/40"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-300">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{cert.focus}</p>
              </div>

              {cert.imageSrc ? (
                <div className="mt-5 overflow-hidden rounded-xl border border-zinc-800">
                  <img
                    src={cert.imageSrc}
                    alt={`${cert.title} certificate`}
                    className="h-40 w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 px-3.5 py-3 text-xs text-zinc-500">
                  Certificate image slot ready — add <code className="text-zinc-400">imageSrc</code> in{' '}
                  <code className="text-zinc-400">portfolioData.ts</code>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
