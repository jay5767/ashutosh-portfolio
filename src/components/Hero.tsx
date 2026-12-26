import { useEffect, useState } from 'react';
import { ArrowRight, Code2, Pause, Play, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';

const FOCUS_CARDS = [
  {
    id: 'ai-ml',
    tag: 'AI / ML & GenAI',
    file: 'vision_agent.py',
    summary:
      'Building privacy-preserving, edge-native computer vision and multimodal AI systems using Python, OpenCV, MediaPipe, InsightFace, and ONNX Runtime.',
    meta: 'B.Tech CSE (AI & ML) · 5th Sem',
    sub: 'LNCT Bhopal · CGPA 8.32',
  },
  {
    id: 'dsa',
    tag: 'DSA & Problem Solving',
    file: 'Solution.java',
    summary:
      'Practicing Data Structures & Algorithms in Java—focusing on core intuition, dry runs, and time/space complexity over rote memorization.',
    meta: 'Java · OOP · DBMS · OS',
    sub: `LeetCode: ${PERSONAL_INFO.leetcodeHandle}`,
  },
  {
    id: 'fullstack',
    tag: 'Full-Stack & Real-Time',
    file: 'roomEngine.ts',
    summary:
      'Shipping live browser applications including RAGNAROK (9 real-time multiplayer party games with Socket.IO) and OmniVision AI.',
    meta: 'React · TypeScript · Socket.IO',
    sub: `GitHub: @${PERSONAL_INFO.githubHandle}`,
  },
  {
    id: 'applied-ai',
    tag: 'Applied AI & Systems',
    file: 'pipeline.py',
    summary:
      'Designing deterministic verification pipelines, local LLM integrations with Ollama, and clean developer interfaces in Figma and React.',
    meta: 'Python · Ollama · Figma',
    sub: `Class of ${PERSONAL_INFO.graduationYear}`,
  },
];

const TYPEWRITER_ROLES = [
  'AI/ML Engineer',
  'Software Developer',
  'Java DSA Problem Solver',
  'Python Backend Builder',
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
            setTimeout(() => setDeleting(true), 1300);
          }
        } else if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % TYPEWRITER_ROLES.length);
        }
      },
      deleting ? 40 : 75,
    );
    return () => clearTimeout(timeout);
  }, [animationsPaused, charCount, deleting, roleIdx]);

  useEffect(() => {
    if (animationsPaused || cardsPaused) return;
    const interval = setInterval(() => {
      setCardIndex((i) => (i + 1) % FOCUS_CARDS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [animationsPaused, cardsPaused]);

  const activeCard = FOCUS_CARDS[cardIndex];
  const typedText = TYPEWRITER_ROLES[roleIdx].slice(0, charCount);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border)]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--primary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--emerald)]" />
              <span className="font-mono">
                B.Tech CSE (AI &amp; ML) · Open to Internships
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--tertiary)] sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
              {PERSONAL_INFO.name}
            </h1>

            <div className="mt-3 flex items-center gap-2 font-mono text-base font-medium text-[var(--purple)] sm:text-lg">
              <Terminal className="h-4 w-4 shrink-0" />
              <span>&gt; {typedText}</span>
              <span className="animate-cursor inline-block h-5 w-2 bg-[var(--purple)]" />
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--foreground)] sm:text-[17px]">
              Computer Science Engineering student at{' '}
              <span className="font-medium text-[var(--tertiary)]">LNCT Bhopal</span>{' '}
              building privacy-preserving AI/ML systems, real-time full-stack web apps,
              and solving Data Structures &amp; Algorithms in{' '}
              <span className="font-mono text-[var(--purple)]">Java</span>.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--purple)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#leetcode"
                className="font-mono inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--tertiary)] transition-colors hover:border-[var(--purple)]"
              >
                <Code2 className="h-4 w-4 text-[var(--amber)]" />
                LeetCode DSA
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
              >
                <GithubIcon className="h-4 w-4" />
                @{PERSONAL_INFO.githubHandle}
              </a>
            </div>

            {/* Quick technical metrics strip */}
            <div className="mt-9 grid grid-cols-3 gap-3 border-t border-[var(--border)]/70 pt-6 sm:max-w-lg">
              <div>
                <p className="font-mono text-xl font-bold text-[var(--tertiary)] sm:text-2xl">
                  {PERSONAL_INFO.cgpa}
                </p>
                <p className="text-xs text-[var(--primary)]">CGPA · 5th Sem</p>
              </div>
              <div>
                <p className="font-mono text-xl font-bold text-[var(--tertiary)] sm:text-2xl">
                  5+
                </p>
                <p className="text-xs text-[var(--primary)]">Shipped Systems</p>
              </div>
              <div>
                <p className="font-mono text-xl font-bold text-[var(--tertiary)] sm:text-2xl">
                  Java
                </p>
                <p className="text-xs text-[var(--primary)]">Primary DSA Lang</p>
              </div>
            </div>
          </div>

          {/* Right column: IDE / Terminal Focus Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-xl">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--secondary)] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="font-mono ml-2 text-xs text-[var(--primary)]">
                    {activeCard.file}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCardsPaused((p) => !p)}
                  aria-label={cardsPaused ? 'Resume focus cycle' : 'Pause focus cycle'}
                  className="inline-flex h-6 w-6 items-center justify-center rounded border border-[var(--border)] text-[var(--primary)] hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
                >
                  {cardsPaused ? (
                    <Play className="h-3 w-3" />
                  ) : (
                    <Pause className="h-3 w-3" />
                  )}
                </button>
              </div>

              {/* Tab selector */}
              <div className="no-scrollbar flex flex-wrap border-b border-[var(--border)] bg-[var(--surface-elevated)] px-2 pt-2">
                {FOCUS_CARDS.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setCardIndex(idx)}
                    className={`font-mono shrink-0 border-b-2 px-3 py-2 text-[11px] transition-colors ${
                      idx === cardIndex
                        ? 'border-[var(--purple)] font-semibold text-[var(--tertiary)]'
                        : 'border-transparent text-[var(--primary)] hover:text-[var(--tertiary)]'
                    }`}
                  >
                    {card.tag}
                  </button>
                ))}
              </div>

              {/* Card body */}
              <div key={activeCard.id} className="animate-tab-in p-5 sm:p-6">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--purple)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeCard.tag}
                </div>

                <p className="min-h-[84px] text-sm leading-relaxed text-[var(--foreground)]">
                  {activeCard.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)]/70 pt-4 font-mono text-xs">
                  <span className="text-[var(--tertiary)]">{activeCard.meta}</span>
                  <span className="text-[var(--purple)]">{activeCard.sub}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Quote Box (with non-overlapping attribution) */}
        <div className="mx-auto mt-14 max-w-[680px]">
          <div className="relative rounded-md border border-[var(--border)] bg-[var(--surface)] px-6 py-5 sm:px-8">
            <span
              aria-hidden="true"
              className="font-mono absolute -top-3.5 left-4 bg-[var(--background)] px-2 text-xl font-bold text-[var(--purple)]"
            >
              &ldquo;
            </span>
            <p className="text-center font-mono text-sm font-medium text-[var(--tertiary)] sm:text-base">
              First, solve the problem. Then, write the code.
            </p>
            <span
              aria-hidden="true"
              className="font-mono absolute right-4 -bottom-3.5 bg-[var(--background)] px-2 text-xl font-bold text-[var(--purple)]"
            >
              &rdquo;
            </span>
          </div>
          <div className="flex justify-end pr-14">
            <div className="rounded-b-md border border-t-0 border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 font-mono text-xs text-[var(--tertiary)]">
              — John Johnson
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
