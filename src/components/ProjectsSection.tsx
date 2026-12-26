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
  Completed: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  Ongoing: 'border-purple-500/40 bg-purple-500/15 text-purple-200',
  'Concept & UI/UX': 'border-sky-500/40 bg-sky-500/10 text-sky-300',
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
    <section id="projects" className="border-b border-zinc-800 bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Figma-faithful centered "GET STARTED" / "PROJECTS" header */}
        <div className="mb-14 text-center">
          <p className="font-editorial text-lg tracking-[0.25em] text-purple-400 uppercase sm:text-2xl">
            GET STARTED
          </p>
          <h2 className="font-display mt-2 text-5xl leading-none tracking-tight text-white sm:text-8xl lg:text-[130px]">
            PROJECTS
          </h2>
        </div>

        {/* Carousel Navigation Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project selector">
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`font-editorial border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isActive
                      ? 'border-purple-500 bg-purple-600 text-white'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-white'
                  }`}
                >
                  <span className="font-mono mr-2 text-[11px] opacity-75">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {project.title.split('–')[0].split('—')[0].trim()}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-400">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="inline-flex h-11 w-11 items-center justify-center border border-zinc-700 bg-zinc-950 text-white transition-colors hover:border-purple-500 hover:bg-purple-600"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="inline-flex h-11 w-11 items-center justify-center border border-zinc-700 bg-zinc-950 text-white transition-colors hover:border-purple-500 hover:bg-purple-600"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Full-bleed Figma-style Showcase Carousel Card */}
        <article className="overflow-hidden border border-zinc-800 bg-[#0c0c10]">
          <div className="grid lg:grid-cols-12">
            {/* Left: Screenshot Cover + Gallery */}
            <div className="border-b border-zinc-800 bg-gradient-to-br from-[#171026] via-[#0e0b16] to-black p-6 sm:p-10 lg:col-span-6 lg:border-r lg:border-b-0">
              {activeProject.screenshots.length > 0 ? (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        projectTitle: activeProject.title,
                        screenshots: activeProject.screenshots,
                        index: 0,
                      })
                    }
                    className="group relative block w-full overflow-hidden border border-zinc-700 bg-black text-left"
                  >
                    <img
                      src={activeProject.screenshots[0].src}
                      alt={activeProject.screenshots[0].alt}
                      className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-black/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5 text-purple-300" />
                      Enlarge
                    </span>
                  </button>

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
                          className="group relative overflow-hidden border border-zinc-800 bg-black"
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
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center border border-dashed border-zinc-700 bg-black/40 p-8 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center border border-purple-500/40 bg-purple-500/10 text-purple-300">
                    <ImagePlus className="h-6 w-6" />
                  </div>
                  <p className="font-editorial text-base font-medium text-white">
                    Project Screenshot Gallery
                  </p>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-zinc-400">
                    {activeProject.screenshotNote}
                  </p>
                </div>
              )}
            </div>

            {/* Right: Project Details */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-purple-400">
                    {activeProject.category}
                  </span>
                  <span className="text-zinc-600">·</span>
                  <span
                    className={`border px-2.5 py-0.5 text-xs font-medium ${
                      STATUS_STYLES[activeProject.status]
                    }`}
                  >
                    {activeProject.status}
                  </span>
                </div>

                <h3 className="font-editorial mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {activeProject.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-zinc-400">
                  {activeProject.subtitle}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {activeProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Key Features
                  </h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {activeProject.implementedFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-purple-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeProject.plannedFeatures && activeProject.plannedFeatures.length > 0 && (
                  <div className="mt-5 border border-zinc-800 bg-zinc-950 p-4">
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

              <div className="mt-8 border-t border-zinc-800 pt-6">
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(activeProject.githubUrl || activeProject.liveUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-editorial inline-flex items-center gap-2 bg-purple-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-purple-500 sm:text-sm"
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
                        className="font-editorial inline-flex items-center gap-2 border border-zinc-700 bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-purple-500 sm:text-sm"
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
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden border border-zinc-800 bg-black p-4"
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
                className="border border-zinc-800 p-2 text-zinc-300 hover:border-purple-500 hover:text-white"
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
                    className="absolute left-3 border border-zinc-700 bg-black/80 p-2 text-white hover:border-purple-400"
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
                    className="absolute right-3 border border-zinc-700 bg-black/80 p-2 text-white hover:border-purple-400"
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
