import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImagePlus,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem, type ProjectScreenshot } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';

interface LightboxState {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  index: number;
}

const STATUS_STYLES: Record<ProjectItem['status'], string> = {
  Completed: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  Ongoing: 'border-purple-500/30 bg-purple-500/15 text-purple-200',
  'Concept & UI/UX': 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  'In Documentation': 'border-zinc-700 bg-zinc-800/70 text-zinc-300',
};

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const activeProject = PROJECTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PROJECTS.length - 1 ? 0 : prev + 1));
  };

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
    <section id="projects" className="border-b border-zinc-800/80 bg-[#09090d] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Figma-inspired editorial Projects header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-zinc-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-editorial text-xs font-medium tracking-[0.25em] text-purple-400 uppercase">
              04 · Selected Work
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight text-white sm:text-6xl">
              PROJECTS
            </h2>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-400">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-200 transition-colors hover:border-purple-500/50 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-200 transition-colors hover:border-purple-500/50 hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Project Selector Pills */}
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Project selector">
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-all sm:text-sm ${
                  isActive
                    ? 'border-purple-500/60 bg-purple-500/15 text-purple-100 shadow-sm'
                    : 'border-zinc-800 bg-[#101017] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                <span className="font-mono mr-2 text-[11px] opacity-70">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {project.title.split('–')[0].trim()}
              </button>
            );
          })}
        </div>

        {/* Active Carousel Project Card */}
        <article className="overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#101017]">
          <div className="grid lg:grid-cols-12">
            {/* Left: Screenshot Cover + Gallery */}
            <div className="border-b border-zinc-800/80 bg-[#0b0b10] p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
              {activeProject.screenshots.length > 0 ? (
                <div className="space-y-4">
                  {/* Cover Image */}
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        projectTitle: activeProject.title,
                        screenshots: activeProject.screenshots,
                        index: 0,
                      })
                    }
                    className="group relative block w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-left"
                  >
                    <img
                      src={activeProject.screenshots[0].src}
                      alt={activeProject.screenshots[0].alt}
                      className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-black/75 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5 text-purple-300" />
                      Enlarge
                    </span>
                  </button>

                  {/* Multi-screenshot thumbnails */}
                  {activeProject.screenshots.length > 1 && (
                    <div className="grid grid-cols-3 gap-3">
                      {activeProject.screenshots.slice(1).map((shot, sIdx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              projectTitle: activeProject.title,
                              screenshots: activeProject.screenshots,
                              index: sIdx + 1,
                            })
                          }
                          className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
                        >
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            className="aspect-video w-full object-cover transition-transform duration-200 group-hover:scale-105"
                            loading="lazy"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/60 p-8 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                    <ImagePlus className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-medium text-zinc-200">
                    Project Screenshot Gallery
                  </p>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-zinc-400">
                    {activeProject.screenshotNote}
                  </p>
                </div>
              )}
            </div>

            {/* Right: Project Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-purple-400">
                    {activeProject.category}
                  </span>
                  <span className="text-zinc-600">·</span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      STATUS_STYLES[activeProject.status]
                    }`}
                  >
                    {activeProject.status}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-400">
                  {activeProject.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {activeProject.description}
                </p>

                {/* Implemented Features */}
                <div className="mt-6">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Key Features
                  </h4>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {activeProject.implementedFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Planned Features (strictly separated) */}
                {activeProject.plannedFeatures && activeProject.plannedFeatures.length > 0 && (
                  <div className="mt-5 rounded-xl border border-zinc-800 bg-zinc-900/50 p-3.5">
                    <h4 className="font-mono text-[11px] font-semibold tracking-wider text-purple-300 uppercase">
                      Planned / Ongoing Direction
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {activeProject.plannedFeatures.map((plan) => (
                        <li key={plan} className="text-xs text-zinc-400">
                          • {plan}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Tech Stack + Verified Links */}
              <div className="mt-8 border-t border-zinc-800/80 pt-5">
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(activeProject.githubUrl || activeProject.liveUrl) && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-purple-500 sm:text-sm"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-purple-500/50 hover:text-white sm:text-sm"
                      >
                        <GithubIcon className="h-4 w-4" />
                        GitHub Repository
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Screenshot Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.projectTitle} screenshot viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#101017] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">{lightbox.projectTitle}</p>
                {lightbox.screenshots[lightbox.index]?.caption && (
                  <p className="text-xs text-zinc-400">
                    {lightbox.screenshots[lightbox.index].caption}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close screenshot viewer"
                className="rounded-lg border border-zinc-800 p-2 text-zinc-300 hover:border-purple-500/50 hover:text-white"
              >
                <X className="h-5 w-5" />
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
                    className="absolute left-3 rounded-full border border-zinc-700 bg-black/70 p-2 text-white hover:border-purple-400"
                  >
                    <ChevronLeft className="h-5 w-5" />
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
                    className="absolute right-3 rounded-full border border-zinc-700 bg-black/70 p-2 text-white hover:border-purple-400"
                  >
                    <ChevronRight className="h-5 w-5" />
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
