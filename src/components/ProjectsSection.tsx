import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  Maximize2,
  Radio,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem, type ProjectScreenshot } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';
import { SectionHeading } from './SectionHeading';

const FILTERS = ['All', 'AI & ML', 'Full-Stack'] as const;
type FilterType = (typeof FILTERS)[number];

interface LightboxState {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  index: number;
}

function matchesFilter(project: ProjectItem, filter: FilterType): boolean {
  if (filter === 'All') return true;
  if (filter === 'AI & ML') return project.category.toLowerCase().includes('ai');
  if (filter === 'Full-Stack') return project.category.toLowerCase().includes('full-stack');
  return true;
}

const STATUS_STYLE: Record<ProjectItem['status'], string> = {
  Completed: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Ongoing: 'border-purple-500/40 bg-purple-500/10 text-purple-400',
  'Concept & UI/UX': 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  'In Documentation': 'border-zinc-500/40 bg-zinc-500/10 text-zinc-400',
};

interface ProjectCoverPreviewProps {
  project: ProjectItem;
  onEnlarge: () => void;
}

function ProjectCoverPreview({ project, onEnlarge }: ProjectCoverPreviewProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchActive, setIsTouchActive] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const holdTimerRef = useRef<number | null>(null);

  const hasLiveUrl = Boolean(project.liveUrl);
  const showLive = hasLiveUrl && (isHovered || isTouchActive);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  const clearHoldTimer = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const handleTouchStart = () => {
    if (!hasLiveUrl) return;
    clearHoldTimer();
    holdTimerRef.current = window.setTimeout(() => {
      setIsTouchActive(true);
    }, 260);
  };

  return (
    <div
      className="group relative aspect-video w-full overflow-hidden select-none"
      onMouseEnter={() => {
        if (hasLiveUrl) setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setIframeLoaded(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={clearHoldTimer}
      onTouchEnd={clearHoldTimer}
      onTouchCancel={clearHoldTimer}
      onContextMenu={(e) => {
        if (hasLiveUrl && isTouchActive) e.preventDefault();
      }}
    >
      {/* Static Screenshot (always mounted underneath as instant fallback) */}
      <button
        type="button"
        onClick={onEnlarge}
        className="block h-full w-full text-left"
        aria-label={`Enlarge ${project.title} screenshot`}
      >
        <img
          src={project.screenshots[0].src}
          alt={project.screenshots[0].alt}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </button>

      {/* Live Website Preview (mounted on desktop hover or mobile press-and-hold) */}
      {showLive && project.liveUrl && (
        <div className="absolute inset-0 z-10 overflow-hidden bg-[#090b10]">
          <iframe
            src={project.liveUrl}
            title={`${project.title} live working preview`}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            onLoad={() => setIframeLoaded(true)}
            className={`h-[200%] w-[200%] origin-top-left scale-50 border-0 transition-opacity duration-300 ${
              iframeLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {!iframeLoaded && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#090b10]/70 backdrop-blur-[2px]">
              <span className="font-mono inline-flex items-center gap-2 rounded border border-[var(--purple)]/70 bg-[var(--background)]/90 px-3 py-1.5 text-xs text-[var(--tertiary)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Loading live preview...
              </span>
            </div>
          )}
        </div>
      )}

      {/* Top-left Status / Hint Pill */}
      {hasLiveUrl && (
        <div className="pointer-events-none absolute top-3 left-3 z-20">
          {showLive ? (
            <span className="font-mono inline-flex items-center gap-1.5 rounded border border-emerald-500/60 bg-[var(--background)]/90 px-2.5 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              LIVE PREVIEW
            </span>
          ) : (
            <span className="font-mono inline-flex items-center gap-1.5 rounded border border-[var(--border)]/80 bg-[var(--background)]/85 px-2.5 py-1 text-[11px] text-[var(--primary)] backdrop-blur-sm">
              <Radio className="h-3 w-3 text-[var(--purple)]" />
              <span className="hidden sm:inline">Hover for live</span>
              <span className="sm:hidden">Hold for live</span>
            </span>
          )}
        </div>
      )}

      {/* Mobile Close Live Button */}
      {isTouchActive && (
        <button
          type="button"
          onClick={() => {
            setIsTouchActive(false);
            setIframeLoaded(false);
          }}
          className="font-mono absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded border border-[var(--purple)] bg-[var(--background)]/95 px-2.5 py-1 text-[11px] text-[var(--tertiary)] backdrop-blur-sm"
        >
          <X className="h-3 w-3 text-[var(--purple)]" />
          Exit Live
        </button>
      )}

      {/* Bottom-right Enlarge / Open Live Action */}
      <button
        type="button"
        onClick={onEnlarge}
        className="font-mono absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 rounded border border-[var(--purple)]/70 bg-[var(--background)]/90 px-2.5 py-1 text-[11px] text-[var(--tertiary)] backdrop-blur-sm transition-colors hover:border-[var(--purple)]"
      >
        <Maximize2 className="h-3 w-3 text-[var(--purple)]" />
        Enlarge
      </button>
    </div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0]?.id ?? null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const visibleProjects = PROJECTS.filter((p) => matchesFilter(p, activeFilter));

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: prev.index === 0 ? prev.screenshots.length - 1 : prev.index - 1,
              }
            : null
        );
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: prev.index === prev.screenshots.length - 1 ? 0 : prev.index + 1,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section id="projects" className="border-b border-[var(--border)]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="01 // Selected Engineering Work"
          title="projects"
          subtitle="Production-minded AI/ML pipelines, real-time multiplayer systems, and applied engineering builds."
          actionLabel="View all on GitHub"
          actionHref="https://github.com/jay5767/"
        />

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`font-mono rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--purple)] bg-[var(--accent-soft)] text-[var(--tertiary)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] hover:border-[var(--purple)]/60 hover:text-[var(--tertiary)]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Balanced Grid: when odd count (>1), first card spans 2 columns as Featured, rest form a balanced 2x2 grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const isFeaturedWide =
              visibleProjects.length % 2 === 1 && visibleProjects.length > 1 && idx === 0;

            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-all hover:border-[var(--purple)]/70 ${
                  isFeaturedWide ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                {/* Screenshot Cover + Hover/Hold Live Preview */}
                {project.screenshots.length > 0 && (
                  <div
                    className={`flex items-center justify-center border-b border-[var(--border)]/70 bg-[#090b10] ${
                      isFeaturedWide ? 'md:col-span-6 md:border-r md:border-b-0' : ''
                    }`}
                  >
                    <ProjectCoverPreview
                      project={project}
                      onEnlarge={() =>
                        setLightbox({
                          projectTitle: project.title,
                          screenshots: project.screenshots,
                          index: 0,
                        })
                      }
                    />
                  </div>
                )}

                <div
                  className={`flex flex-col justify-between p-6 ${
                    isFeaturedWide ? 'md:col-span-6' : ''
                  }`}
                >
                  <div>
                    {/* Top metadata row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono inline-flex items-center gap-1.5 text-xs text-[var(--purple)]">
                        <FolderGit2 className="h-3.5 w-3.5" />
                        {project.category}
                      </span>
                      <span
                        className={`font-mono rounded border px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLE[project.status]}`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold text-[var(--tertiary)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--primary)]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expandable implementation details */}
                    <div className="mt-4 border-t border-[var(--border)]/60 pt-3">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                        className="font-mono inline-flex items-center gap-1.5 text-xs font-medium text-[var(--purple)] hover:underline"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" />
                            Hide technical highlights
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" />
                            View {project.implementedFeatures.length} technical highlights
                          </>
                        )}
                      </button>

                      {isExpanded && (
                        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--foreground)]">
                          {project.implementedFeatures.map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <span className="font-mono mt-0.5 text-[var(--purple)]">
                                &gt;
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Action links */}
                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border)]/60 pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono inline-flex items-center gap-1.5 rounded bg-[var(--purple)] px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--tertiary)] transition-colors hover:border-[var(--purple)]"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        Source Code
                      </a>
                    )}
                    {!project.liveUrl && !project.githubUrl && (
                      <span className="font-mono text-xs text-[var(--primary)]">
                        Figma Case Study / Architecture
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Screenshot Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.projectTitle} screenshot viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-sm font-semibold text-[var(--tertiary)]">
                  {lightbox.projectTitle}
                </p>
                {lightbox.screenshots[lightbox.index]?.caption && (
                  <p className="font-mono text-xs text-[var(--primary)]">
                    {lightbox.screenshots[lightbox.index].caption}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close screenshot viewer"
                className="rounded border border-[var(--border)] p-1.5 text-[var(--tertiary)] hover:border-[var(--purple)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black">
              <img
                src={lightbox.screenshots[lightbox.index].src}
                alt={lightbox.screenshots[lightbox.index].alt}
                className="max-h-[72vh] w-auto object-contain"
              />

              {lightbox.screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                prev.index === 0
                                  ? prev.screenshots.length - 1
                                  : prev.index - 1,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 rounded border border-[var(--purple)] bg-[var(--background)]/90 p-2 text-[var(--tertiary)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                prev.index === prev.screenshots.length - 1
                                  ? 0
                                  : prev.index + 1,
                            }
                          : null
                      )
                    }
                    className="absolute right-3 rounded border border-[var(--purple)] bg-[var(--background)]/90 p-2 text-[var(--tertiary)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
