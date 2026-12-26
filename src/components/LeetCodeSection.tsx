import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  RefreshCw,
  TerminalSquare,
  Trophy,
} from 'lucide-react';
import { LEETCODE_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface LeetCodeStats {
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  acceptanceRate: number;
  ranking: number;
}

export function LeetCodeSection() {
  const [stats, setStats] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadStats = useCallback(async (signal?: AbortSignal) => {
    try {
      const res = await fetch(
        `https://leetcode-stats-api.herokuapp.com/${LEETCODE_DATA.username}`,
        { signal },
      );
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      if (data.status === 'error' || typeof data.totalSolved !== 'number') {
        throw new Error('Invalid payload');
      }
      setStats({
        totalSolved: data.totalSolved,
        totalQuestions: data.totalQuestions ?? 3500,
        easySolved: data.easySolved ?? 0,
        totalEasy: data.totalEasy ?? 850,
        mediumSolved: data.mediumSolved ?? 0,
        totalMedium: data.totalMedium ?? 1800,
        hardSolved: data.hardSolved ?? 0,
        totalHard: data.totalHard ?? 800,
        acceptanceRate: data.acceptanceRate ?? 0,
        ranking: data.ranking ?? 0,
      });
      setError(false);
    } catch {
      if (!signal?.aborted) {
        setError(true);
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setError(false);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    void loadStats(controller.signal).finally(() => clearTimeout(timer));
  };

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    void loadStats(controller.signal).finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [loadStats]);

  const difficultyRows = [
    {
      label: 'Easy',
      solved: stats?.easySolved ?? 0,
      total: stats?.totalEasy ?? 850,
      barColor: 'bg-emerald-500',
      textColor: 'text-emerald-400',
    },
    {
      label: 'Medium',
      solved: stats?.mediumSolved ?? 0,
      total: stats?.totalMedium ?? 1800,
      barColor: 'bg-amber-500',
      textColor: 'text-amber-400',
    },
    {
      label: 'Hard',
      solved: stats?.hardSolved ?? 0,
      total: stats?.totalHard ?? 800,
      barColor: 'bg-rose-500',
      textColor: 'text-rose-400',
    },
  ];

  return (
    <section
      id="leetcode"
      className="border-b border-[var(--border)]/70 bg-[var(--secondary)]/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="02 // Data Structures & Algorithms"
          title="leetcode"
          subtitle="Algorithmic problem-solving in Java—prioritizing core intuition, manual dry runs, and optimal time/space complexity."
          actionLabel={`leetcode.com/u/${LEETCODE_DATA.username}`}
          actionHref={LEETCODE_DATA.profileUrl}
        />

        {/* Top Dashboard Row: Live Stats + Methodology */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Live LeetCode Profile Card */}
          <div className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/10 text-amber-400">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--tertiary)]">
                      @{LEETCODE_DATA.username}
                    </h3>
                    <p className="font-mono text-xs text-[var(--primary)]">
                      Primary: {LEETCODE_DATA.primaryLanguage} · Secondary:{' '}
                      {LEETCODE_DATA.secondaryLanguage}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRefresh}
                  disabled={loading}
                  title="Refresh live LeetCode stats"
                  aria-label="Refresh live LeetCode stats"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)] disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {/* Live Stats Body */}
              <div className="mt-6 rounded-md border border-[var(--border)]/80 bg-[var(--surface-elevated)] p-4">
                {loading ? (
                  <div className="space-y-3 py-2">
                    <div className="h-5 w-32 animate-pulse rounded bg-[var(--border)]" />
                    <div className="h-2.5 w-full animate-pulse rounded bg-[var(--border)]" />
                    <div className="h-2.5 w-5/6 animate-pulse rounded bg-[var(--border)]" />
                    <div className="h-2.5 w-2/3 animate-pulse rounded bg-[var(--border)]" />
                  </div>
                ) : stats && !error ? (
                  <div>
                    <div className="mb-4 flex items-baseline justify-between">
                      <div>
                        <span className="font-mono text-3xl font-bold text-[var(--tertiary)]">
                          {stats.totalSolved}
                        </span>
                        <span className="font-mono ml-1.5 text-xs text-[var(--primary)]">
                          / {stats.totalQuestions} solved
                        </span>
                      </div>
                      {stats.ranking > 0 && (
                        <span className="font-mono inline-flex items-center gap-1 rounded border border-[var(--purple)]/40 bg-[var(--accent-soft)] px-2 py-0.5 text-xs text-[var(--purple)]">
                          <Trophy className="h-3 w-3" />
                          Rank #{stats.ranking.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <div className="space-y-3">
                      {difficultyRows.map((row) => {
                        const pct =
                          row.total > 0
                            ? Math.min(100, Math.round((row.solved / row.total) * 100))
                            : 0;
                        return (
                          <div key={row.label}>
                            <div className="mb-1 flex justify-between font-mono text-xs">
                              <span className={`font-semibold ${row.textColor}`}>
                                {row.label}
                              </span>
                              <span className="text-[var(--tertiary)]">
                                {row.solved}{' '}
                                <span className="text-[var(--primary)]">/ {row.total}</span>
                              </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                              <div
                                className={`h-full rounded-full ${row.barColor}`}
                                style={{ width: `${Math.max(pct, row.solved > 0 ? 4 : 0)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {stats.acceptanceRate > 0 && (
                      <p className="mt-4 border-t border-[var(--border)]/70 pt-3 font-mono text-xs text-[var(--primary)]">
                        Acceptance Rate:{' '}
                        <span className="font-semibold text-[var(--tertiary)]">
                          {stats.acceptanceRate}%
                        </span>
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="py-2 text-xs leading-relaxed text-[var(--primary)]">
                    <p className="font-mono font-semibold text-[var(--tertiary)]">
                      Live stats endpoint unavailable
                    </p>
                    <p className="mt-1">
                      View verified submissions, contest history, and daily streak directly on LeetCode.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <a
              href={LEETCODE_DATA.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--purple)] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              Open LeetCode Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* 4-Step Problem Solving Methodology */}
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-7">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--purple)] uppercase">
              <TerminalSquare className="h-4 w-4" />
              Problem-Solving Workflow (Java)
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {LEETCODE_DATA.methodology.map((item) => (
                <div
                  key={item.step}
                  className="rounded-md border border-[var(--border)]/80 bg-[var(--surface-elevated)] p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--purple)]">
                      {item.step}
                    </span>
                    <h4 className="font-display text-sm font-bold text-[var(--tertiary)]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core DSA Topic Matrix */}
        <div className="mt-8">
          <h3 className="font-mono mb-4 text-xs font-semibold tracking-wider text-[var(--primary)] uppercase">
            Core DSA Topic &amp; Pattern Matrix
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LEETCODE_DATA.topics.map((item) => (
              <div
                key={item.topic}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--purple)]/70"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-[var(--tertiary)]">
                    {item.topic}
                  </h4>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--emerald)]" />
                </div>

                <p className="mt-1 font-mono text-[11px] text-[var(--purple)]">
                  {item.complexityFocus}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.patterns.map((pattern) => (
                    <span
                      key={pattern}
                      className="font-mono rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--foreground)]"
                    >
                      {pattern}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
