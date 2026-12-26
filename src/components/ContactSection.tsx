import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { SectionHeading } from './SectionHeading';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; user can click mailto directly
    }
  };

  const handleMailtoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${senderName ? ` from ${senderName}` : ''}`,
    );
    const body = encodeURIComponent(message || 'Hi Ashutosh,\n\n');
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="border-b border-[var(--border)]/70 bg-[var(--secondary)]/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="08 // Get In Touch"
          title="contact"
          subtitle="Open to AI/ML internships, software engineering roles, and open-source collaborations."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-[var(--tertiary)]">
              Direct Channels
            </h3>
            <p className="text-sm leading-relaxed text-[var(--foreground)]">
              Prefer email or social links? Reach out directly and I will respond promptly.
            </p>

            <div className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] p-3.5">
              <p className="font-mono text-[11px] text-[var(--primary)] uppercase">
                Email
              </p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono truncate text-xs font-medium text-[var(--tertiary)] hover:text-[var(--purple)] sm:text-sm"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="font-mono inline-flex shrink-0 items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--primary)] hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--emerald)]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs text-[var(--tertiary)] transition-colors hover:border-[var(--purple)]"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs text-[var(--tertiary)] transition-colors hover:border-[var(--purple)]"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="font-mono inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs text-[var(--tertiary)] transition-colors hover:border-[var(--purple)]"
              >
                <Mail className="h-4 w-4" />
                Mail
              </a>
            </div>
          </div>

          {/* Quick Message Composer */}
          <form
            onSubmit={handleMailtoSubmit}
            className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-7"
          >
            <h3 className="font-display text-lg font-bold text-[var(--tertiary)]">
              Send a Quick Message
            </h3>

            <div>
              <label
                htmlFor="contact-name"
                className="font-mono mb-1.5 block text-xs text-[var(--primary)]"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g. Recruiter / Collaborator"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-sm text-[var(--tertiary)] placeholder:text-[var(--primary)]/60 focus:border-[var(--purple)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="font-mono mb-1.5 block text-xs text-[var(--primary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about a role, project, or collaboration..."
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-sm text-[var(--tertiary)] placeholder:text-[var(--primary)]/60 focus:border-[var(--purple)] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="font-mono inline-flex items-center gap-2 rounded-md bg-[var(--purple)] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Send className="h-3.5 w-3.5" />
              Open in Email Client
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
