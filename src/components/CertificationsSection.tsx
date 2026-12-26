import { useEffect, useState } from 'react';
import { Award, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="border-b border-[var(--border)]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="06 // Credentials"
          title="certifications"
          subtitle="Verified industry certifications and virtual internship training across ServiceNow, Cisco Networking Academy, and Infosys Springboard."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.title}
              className="flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-all hover:border-[var(--purple)]/70"
            >
              <div>
                {/* Preview Area */}
                {cert.imageSrc ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)]/70 bg-black/30 text-left"
                  >
                    <img
                      src={cert.imageSrc}
                      alt={`${cert.title} certificate`}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <span className="font-mono absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded border border-[var(--purple)]/70 bg-[var(--background)]/90 px-2.5 py-1 text-[11px] text-[var(--tertiary)] backdrop-blur-sm">
                      <Maximize2 className="h-3 w-3 text-[var(--purple)]" />
                      Enlarge
                    </span>
                  </button>
                ) : cert.pdfSrc ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)]/70 bg-[#14171d]">
                    <iframe
                      src={`${cert.pdfSrc}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                      title={`${cert.title} certificate preview`}
                      className="h-full w-full border-0"
                    />
                  </div>
                ) : null}

                {/* Details */}
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono inline-flex items-center gap-1.5 text-xs text-[var(--purple)]">
                      <Award className="h-3.5 w-3.5" />
                      {cert.issuer}
                    </span>
                    {cert.issuedDate && (
                      <span className="font-mono text-[11px] text-[var(--primary)]">
                        {cert.issuedDate}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-2.5 text-lg font-bold text-[var(--tertiary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)] sm:text-sm">
                    {cert.focus}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)]/60 px-5 py-3.5 sm:px-6">
                {cert.credentialId ? (
                  <span className="font-mono text-[11px] text-[var(--primary)]">
                    ID: <span className="text-[var(--tertiary)]">{cert.credentialId}</span>
                  </span>
                ) : (
                  <span className="font-mono text-[11px] text-[var(--primary)]">
                    Verified Credential
                  </span>
                )}

                {cert.imageSrc && (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="font-mono inline-flex items-center gap-1.5 rounded border border-[var(--purple)] px-3 py-1 text-xs font-medium text-[var(--tertiary)] transition-colors hover:bg-[var(--accent-soft)]"
                  >
                    <Maximize2 className="h-3 w-3" />
                    View Certificate
                  </button>
                )}

                {cert.pdfSrc && (
                  <a
                    href={cert.pdfSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono inline-flex items-center gap-1.5 rounded border border-[var(--purple)] px-3 py-1 text-xs font-medium text-[var(--tertiary)] transition-colors hover:bg-[var(--accent-soft)]"
                  >
                    <FileText className="h-3 w-3" />
                    Open PDF
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Image Lightbox */}
      {selectedCert?.imageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCert.title} certificate viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-sm font-semibold text-[var(--tertiary)]">
                  {selectedCert.title}
                </p>
                <p className="font-mono text-xs text-[var(--primary)]">
                  {selectedCert.issuer}
                  {selectedCert.issuedDate ? ` · ${selectedCert.issuedDate}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate viewer"
                className="rounded border border-[var(--border)] p-1.5 text-[var(--tertiary)] hover:border-[var(--purple)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-center bg-black">
              <img
                src={selectedCert.imageSrc}
                alt={`${selectedCert.title} certificate`}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
