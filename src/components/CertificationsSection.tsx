import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function CertificationsSection() {
  return (
    <section id="certifications" className="border-b border-zinc-800 bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="05 · Verified Credentials"
          title="CERTIFICATIONS"
          subtitle="Structured technical training across enterprise platforms, AI applications, and data analytics."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.title}
              className="flex flex-col justify-between border border-zinc-800 bg-[#0b0b0f] p-6 transition-colors hover:border-purple-500/50"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center border border-purple-500/40 bg-purple-500/10 text-purple-300">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="border border-zinc-800 bg-black px-3 py-1 font-mono text-xs text-zinc-300">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="font-editorial text-lg font-semibold text-white">{cert.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{cert.focus}</p>
              </div>

              {cert.imageSrc ? (
                <div className="mt-5 overflow-hidden border border-zinc-800">
                  <img
                    src={cert.imageSrc}
                    alt={`${cert.title} certificate`}
                    className="h-40 w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="mt-5 border border-dashed border-zinc-800 bg-black/50 px-3.5 py-3 text-xs text-zinc-500">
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
