import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-b border-[var(--border)]/70 bg-[var(--secondary)]/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="06 // Verified Credentials"
          title="certifications"
          subtitle="Industry virtual internships and technical credentials."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--purple)]/70"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--purple)]/40 bg-[var(--accent-soft)] text-[var(--purple)]">
                  <Award className="h-4 w-4" />
                </div>
                <span className="font-mono rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-xs text-[var(--primary)]">
                  {cert.issuer}
                </span>
              </div>

              <h3 className="font-display mt-4 text-base font-bold text-[var(--tertiary)]">
                {cert.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)]">
                {cert.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
