import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { CornerBrackets } from './Motifs';
import { SectionHeading } from './SectionHeading';

export function CertificationsSection() {
  return (
    <section id="certifications" className="mx-auto max-w-[1024px] px-4 py-12 sm:px-6">
      <SectionHeading title="certifications" />

      <div className="grid gap-5 md:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <CornerBrackets key={cert.title} className="flex flex-col justify-between p-5">
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <Award className="h-5 w-5 text-[var(--purple)]" />
                <span className="border border-[var(--border)]/50 px-2.5 py-0.5 text-[11px] text-[var(--tertiary)]">
                  {cert.issuer}
                </span>
              </div>

              <h3 className="text-base font-semibold text-[var(--tertiary)]">{cert.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--primary)]">{cert.focus}</p>
            </div>

            {cert.imageSrc ? (
              <div className="mt-4 overflow-hidden border border-[var(--border)]/50">
                <img
                  src={cert.imageSrc}
                  alt={`${cert.title} certificate`}
                  className="h-36 w-full object-cover"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="mt-4 border border-dashed border-[var(--border)]/40 px-3 py-2 text-[11px] text-[var(--primary)]/80">
                Certificate image slot ready (<code className="text-[var(--purple)]">imageSrc</code>)
              </div>
            )}
          </CornerBrackets>
        ))}
      </div>
    </section>
  );
}
