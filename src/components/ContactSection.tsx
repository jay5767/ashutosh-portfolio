import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { CornerBrackets, DotGrid, MacWindowChrome, OrbitingCodeGear } from './Motifs';
import { SectionHeading } from './SectionHeading';

function getTimezoneTimes() {
  const now = new Date();
  const visitorTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const istTime = now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const todayLabel = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return { visitorTime, istTime, todayLabel };
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const { visitorTime, istTime, todayLabel } = getTimezoneTimes();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject || `Portfolio Contact from ${name || 'Visitor'}`);
    const mailBody = encodeURIComponent(
      `From: ${name || 'Visitor'} (${email || 'no-email'})\n\n${message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="mx-auto max-w-[1024px] px-4 py-12 pb-20 sm:px-6">
      <SectionHeading title="contacts" />

      {/* Top Row: Availability Copy + Message Me Card */}
      <div className="mb-10 grid items-start gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <p className="text-sm leading-relaxed text-[var(--primary)]">
            I&apos;m open to software engineering internships, AI/ML &amp; GenAI collaborations,
            and meaningful technical conversations. Feel free to reach out directly or compose
            a message below.
          </p>

          <MacWindowChrome title="right-now.ts" className="max-w-md">
            <pre className="overflow-x-auto p-3.5 text-xs leading-relaxed text-[var(--primary)]">
              <code>
                <span className="text-[var(--purple)]">const</span>{' '}
                <span className="text-[var(--tertiary)]">rightNow</span> = {'{\n'}
                {'  '}you: <span className="text-[var(--tertiary)]">&quot;{visitorTime}&quot;</span>,{'\n'}
                {'  '}ashutosh: <span className="text-[var(--tertiary)]">&quot;{istTime}&quot;</span>,{' '}
                <span className="text-[var(--primary)]/70">// IST (Bhopal, India)</span>
                {'\n}'}
              </code>
            </pre>
          </MacWindowChrome>
        </div>

        <div className="relative lg:col-span-5">
          <DotGrid
            rows={4}
            cols={5}
            className="pointer-events-none absolute -top-3 -right-2 z-0 opacity-65"
          />
          <div className="pointer-events-none absolute -bottom-6 -left-6 z-0 hidden sm:block">
            <OrbitingCodeGear size={68} />
          </div>

          <CornerBrackets className="relative z-10 p-5">
            <h3 className="text-sm font-semibold text-[var(--tertiary)]">Message me here</h3>
            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-2 truncate text-[var(--primary)] hover:text-[var(--tertiary)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--purple)]" />
                  <span className="truncate">{PERSONAL_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 border border-[var(--border)]/50 px-2 py-1 text-[10px] text-[var(--tertiary)] hover:border-[var(--purple)]"
                >
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-[var(--purple)]">
                      <Check className="h-3 w-3" /> Copied
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Copy className="h-3 w-3" /> Copy
                    </span>
                  )}
                </button>
              </div>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--primary)] hover:text-[var(--tertiary)]"
              >
                <LinkedinIcon className="h-4 w-4 shrink-0 text-[var(--purple)]" />
                <span>in/{PERSONAL_INFO.linkedinHandle}</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--primary)] hover:text-[var(--tertiary)]"
              >
                <GithubIcon className="h-4 w-4 shrink-0 text-[var(--purple)]" />
                <span>@{PERSONAL_INFO.githubHandle}</span>
              </a>
            </div>
          </CornerBrackets>
        </div>
      </div>

      {/* Bottom Row: Live message.txt Preview (Left) + Contact Form (Right) */}
      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <MacWindowChrome title="message.txt" className="flex flex-col justify-between lg:col-span-6">
          <div className="flex flex-1 flex-col justify-between p-5 text-xs">
            <div>
              <div className="text-right text-[11px] text-[var(--primary)]">
                <p className="font-semibold text-[var(--tertiary)]">
                  {name || 'Your Name'}
                </p>
                <p>{email || 'your@email.com'}</p>
                <p className="text-[var(--purple)]">{todayLabel}</p>
              </div>

              <p className="mt-4 text-center text-xs font-semibold tracking-wider text-[var(--tertiary)] uppercase underline decoration-[var(--purple)] underline-offset-4">
                {subject || 'PROJECT / INTERNSHIP INQUIRY'}
              </p>

              <p className="mt-5 min-h-[110px] whitespace-pre-wrap leading-relaxed text-[var(--primary)]">
                {message ||
                  'Start typing in the form on the right to see your message previewed live here...'}
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--border)]/40 pt-4">
              {/* Drawn purple vector signature flourish */}
              <svg
                width="110"
                height="26"
                viewBox="0 0 110 26"
                fill="none"
                aria-hidden="true"
                className="mb-1"
              >
                <path
                  d="M4 20 C 18 4, 28 24, 42 10 C 52 2, 62 22, 78 12 C 88 6, 98 16, 106 9"
                  stroke="var(--purple)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <p className="font-semibold text-[var(--tertiary)]">
                {name || 'Your Name'}
              </p>
              <p className="text-[11px] text-[var(--primary)]">
                {email || 'your@email.com'}
              </p>
            </div>
          </div>
        </MacWindowChrome>

        <form onSubmit={handleSubmit} className="flex flex-col justify-between gap-3.5 lg:col-span-6">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1 block text-[11px] text-[var(--primary)]">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border border-[var(--border)]/60 bg-[var(--secondary)] px-3 py-2 text-xs text-[var(--tertiary)] placeholder:text-[var(--primary)]/50 focus:border-[var(--purple)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1 block text-[11px] text-[var(--primary)]">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-[var(--border)]/60 bg-[var(--secondary)] px-3 py-2 text-xs text-[var(--tertiary)] placeholder:text-[var(--primary)]/50 focus:border-[var(--purple)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="mb-1 block text-[11px] text-[var(--primary)]">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Internship / Collaboration / Question"
              className="w-full border border-[var(--border)]/60 bg-[var(--secondary)] px-3 py-2 text-xs text-[var(--tertiary)] placeholder:text-[var(--primary)]/50 focus:border-[var(--purple)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1 block text-[11px] text-[var(--primary)]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="w-full resize-y border border-[var(--border)]/60 bg-[var(--secondary)] px-3 py-2 text-xs text-[var(--tertiary)] placeholder:text-[var(--primary)]/50 focus:border-[var(--purple)] focus:outline-none"
            />
          </div>

          <div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 border border-[var(--purple)] bg-[var(--purple)]/15 px-5 py-2 text-xs font-semibold text-[var(--tertiary)] transition-colors hover:bg-[var(--purple)]/30"
            >
              <Send className="h-3.5 w-3.5" />
              Send
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
