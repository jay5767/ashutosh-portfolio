import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { CodeGearIcon, CornerBrackets, DotGrid } from './Motifs';

const FOCUS_CARDS = [
  {
    tag: 'AI / ML & GenAI',
    summary:
      'Building privacy-preserving, edge-native computer vision and multimodal AI systems using Python, OpenCV, MediaPipe, InsightFace, and ONNX Runtime.',
    meta: 'B.Tech CSE (AI & ML) · 5th Sem',
    sub: 'LNCT Bhopal · CGPA 8.32',
  },
  {
    tag: 'DSA & Problem Solving',
    summary:
      'Practicing Data Structures & Algorithms in Java—focusing on core intuition, dry runs, and time/space complexity over rote memorization.',
    meta: 'Java · OOP · DBMS · OS',
    sub: 'LeetCode: jaypandey2025',
  },
  {
    tag: 'Full-Stack & Real-Time',
    summary:
      'Shipping live browser applications including RAGNAROK (9 real-time multiplayer party games with Socket.IO) and OmniVision AI.',
    meta: 'React · TypeScript · Socket.IO',
    sub: 'GitHub: @jay5767',
  },
  {
    tag: 'Applied AI & UI/UX',
    summary:
      'Combining deterministic rule checks with human-in-the-loop AI diagnostics (NetSage AI) and Figma interface design (DhartiOne).',
    meta: 'Applied AI · Cisco Packet Tracer · Figma',
    sub: 'Class of 2028',
  },
];

const TYPEWRITER_ROLES = [
  'AI/ML engineer',
  'software developer',
  'Python backend builder',
];

export function Hero({ animationsPaused }: { animationsPaused: boolean }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charCount, setCharCount] = useState(TYPEWRITER_ROLES[0].length);
  const [deleting, setDeleting] = useState(false);

  const [cardIndex, setCardIndex] = useState(0);
  const [cardsPaused, setCardsPaused] = useState(false);

  useEffect(() => {
    if (animationsPaused) return;
    const currentWord = TYPEWRITER_ROLES[roleIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (charCount < currentWord.length) {
            setCharCount((c) => c + 1);
          } else {
            setTimeout(() => setDeleting(true), 1200);
          }
        } else if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % TYPEWRITER_ROLES.length);
        }
      },
      deleting ? 40 : 75
    );
    return () => clearTimeout(timeout);
  }, [charCount, deleting, roleIdx, animationsPaused]);

  useEffect(() => {
    if (animationsPaused || cardsPaused) return;
    const interval = setInterval(() => {
      setCardIndex((prev) => (prev + 1) % FOCUS_CARDS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [animationsPaused, cardsPaused]);

  const activeRole = TYPEWRITER_ROLES[roleIdx].slice(0, charCount);
  const activeCard = FOCUS_CARDS[cardIndex];

  return (
    <section id="home" className="mx-auto max-w-[1024px] px-4 pt-12 pb-10 sm:px-6 sm:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Typewriter H1 + Bio + CTAs */}
        <div className="lg:col-span-7">
          <h1 className="text-2xl leading-snug font-semibold text-[var(--tertiary)] sm:text-[32px]">
            {PERSONAL_INFO.firstName} is an{' '}
            <span className="text-[var(--purple)]">{activeRole}</span>
            <span
              aria-hidden="true"
              className="animate-cursor ml-1 inline-block h-7 w-3 translate-y-1 bg-[var(--purple)]"
            />{' '}
            building practical AI &amp; software systems
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--primary)] sm:text-base">
            B.Tech CSE (AI &amp; ML) undergraduate at LNCT Bhopal (2028) focused on
            Artificial Intelligence, Generative AI, Python backend development, and
            Data Structures &amp; Algorithms in Java.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 border border-[var(--purple)] bg-[var(--purple)]/15 px-5 py-2.5 text-sm font-medium text-[var(--tertiary)] transition-colors hover:bg-[var(--purple)]/30"
            >
              View Projects ~~&gt;
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[var(--border)]/60 px-5 py-2.5 text-sm font-medium text-[var(--tertiary)] transition-colors hover:border-[var(--purple)]"
            >
              Contact me!!
            </a>
          </div>
        </div>

        {/* Right Column: Stacked Focus/Highlight Card Carousel */}
        <div className="relative lg:col-span-5">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              {/* Decorative floating gear & dot grid */}
              <div className="pointer-events-none absolute -top-5 -left-4 z-10 bg-[var(--background)] p-1">
                <CodeGearIcon size={32} className="animate-gear" />
              </div>
              <DotGrid
                rows={4}
                cols={5}
                className="pointer-events-none absolute -right-3 -bottom-4 z-0 opacity-70"
              />

              {/* Stacked card shadow layer */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2 translate-y-2 border border-[var(--purple)]/40 bg-[var(--secondary)]/50"
              />

              <CornerBrackets className="relative z-10 p-6">
                <p className="text-xs font-semibold tracking-wider text-[var(--purple)] uppercase">
                  {activeCard.tag}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--tertiary)]">
                  <span className="mr-1 text-lg text-[var(--purple)]">&ldquo;</span>
                  {activeCard.summary}
                  <span className="ml-1 text-lg text-[var(--purple)]">&rdquo;</span>
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border)]/30 pt-4">
                  <div>
                    <p className="text-xs font-semibold text-[var(--tertiary)]">
                      {activeCard.meta}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--primary)]">
                      {activeCard.sub}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--purple)] bg-[var(--purple)]/15 text-xs font-bold text-[var(--tertiary)]">
                    0{cardIndex + 1}
                  </div>
                </div>
              </CornerBrackets>
            </div>

            {/* Vertical Pagination Dots + Pause */}
            <div className="flex flex-col items-center gap-2.5">
              {FOCUS_CARDS.map((card, idx) => (
                <button
                  key={card.tag}
                  type="button"
                  onClick={() => setCardIndex(idx)}
                  aria-label={`Show ${card.tag}`}
                  className={`h-2.5 w-2.5 rounded-full border transition-all ${
                    idx === cardIndex
                      ? 'scale-110 border-[var(--purple)] bg-[var(--purple)]'
                      : 'border-[var(--border)]/60 bg-transparent hover:border-[var(--purple)]'
                  }`}
                />
              ))}
              <button
                type="button"
                onClick={() => setCardsPaused((p) => !p)}
                aria-label={cardsPaused ? 'Play focus carousel' : 'Pause focus carousel'}
                className="mt-1 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)]/50 text-[var(--primary)] hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
              >
                {cardsPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom: Signature Centered Bordered Quote Box */}
      <div className="mx-auto mt-16 max-w-[680px]">
        <div className="relative border border-[var(--border)]/60 bg-[var(--secondary)]/50 px-6 py-5 sm:px-8">
          <span
            aria-hidden="true"
            className="absolute -top-4 left-4 bg-[var(--background)] px-2 text-2xl font-bold text-[var(--purple)]"
          >
            &ldquo;
          </span>
          <p className="text-center text-sm font-medium text-[var(--tertiary)] sm:text-base">
            First, understand the intuition and complexity. Then, write clean code that solves a real problem.
          </p>
          <span
            aria-hidden="true"
            className="absolute right-4 -bottom-5 bg-[var(--background)] px-2 text-2xl font-bold text-[var(--purple)]"
          >
            &rdquo;
          </span>
        </div>
        <div className="flex justify-end">
          <div className="border border-t-0 border-[var(--border)]/60 bg-[var(--secondary)]/50 px-4 py-2 text-xs text-[var(--tertiary)]">
            — {PERSONAL_INFO.name}
          </div>
        </div>
      </div>
    </section>
  );
}
