import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 · Contact"
          title="Let&apos;s Connect"
          subtitle="Open to software engineering internships, AI/ML collaborations, and meaningful technical conversations."
        />

        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-zinc-800/90 bg-gradient-to-br from-[#101017] via-[#101017] to-[#171126] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-purple-300">
              <Mail className="h-4 w-4 text-purple-400" />
              <span>Direct Email</span>
            </div>
            <p className="mt-2 font-mono text-lg font-medium text-white sm:text-xl">
              {PERSONAL_INFO.email}
            </p>
            <p className="mt-2 max-w-md text-sm text-zinc-400">
              LNCT Bhopal – Main Campus · B.Tech CSE (AI &amp; ML), Class of{' '}
              {PERSONAL_INFO.graduationYear}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
            >
              <Send className="h-4 w-4" />
              Send Email
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/90 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-purple-500/50 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-zinc-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
