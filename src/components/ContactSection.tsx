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
    <section id="contact" className="bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="07 · Get In Touch"
          title="CONTACT"
          subtitle="Open to software engineering internships, AI/ML collaborations, and meaningful technical conversations."
        />

        <div className="grid overflow-hidden border border-zinc-800 md:grid-cols-12">
          <div className="bg-white p-8 text-black sm:p-10 md:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-purple-700 uppercase">
              <Mail className="h-4 w-4" />
              <span>Direct Email</span>
            </div>
            <p className="font-mono mt-3 text-lg font-semibold text-black sm:text-2xl">
              {PERSONAL_INFO.email}
            </p>
            <p className="font-editorial mt-3 max-w-md text-sm text-zinc-700">
              {PERSONAL_INFO.college} · B.Tech CSE (AI &amp; ML), Class of{' '}
              {PERSONAL_INFO.graduationYear}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 bg-[#0b0b0f] p-8 sm:p-10 md:col-span-5 md:justify-end">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="font-editorial inline-flex items-center gap-2 bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
            >
              <Send className="h-4 w-4" />
              Send Email
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="font-editorial inline-flex items-center gap-2 border border-zinc-700 bg-black px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-purple-500"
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
