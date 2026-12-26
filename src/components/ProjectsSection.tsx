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
import { CornerBrackets, MacWindowChrome } from './Motifs';
import { SectionHeading } from './SectionHeading';

interface LightboxState {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  index: number;
}

export function ProjectsSection() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const featuredProject = PROJECTS[0];
  const otherProjects = PROJECTS.slice(1);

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

  const openGallery = (project: ProjectItem, index = 0) => {
    if (project.screenshots.length === 0) return;
    setLightbox({
      projectTitle: project.title,
      screenshots: project.screenshots,
      index,
    });
  };

  return (
    <section id="projects" className="mx-auto max-w-[1024px] px-4 py-12 sm:px-6">
      <SectionHeading
        title="projects"
        actionLabel="GitHub"
        actionHref="https://github.com/jay5767/"
      />

      {/* Featured Wide Project Card (matching Praises Tula's top featured card) */}
      <MacWindowChrome
        title={featuredProject.liveUrl ? new URL(featuredProject.liveUrl).host : featuredProject.id}
        className="mb-8"
      >
        <div className="grid lg:grid-cols-12">
          {/* Left: Cover Screenshot / Gallery Slot + Tech Stack Strip */}
          <div className="border-b border-[var(--border)]/50 lg:col-span-6 lg:border-r lg:border-b-0">
            {featuredProject.screenshots.length > 0 ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => openGallery(featuredProject, 0)}
                  className="group relative block w-full overflow-hidden bg-black/40 text-left"
                >
                  <img
                    src={featuredProject.screenshots[0].src}
                    alt={featuredProject.screenshots[0].alt}
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[var(--purple)] bg-[var(--background)]/90 px-2.5 py-1 text-xs text-[var(--tertiary)]">
                    <Maximize2 className="h-3.5 w-3.5 text-[var(--purple)]" />
                    Gallery ({featuredProject.screenshots.length})
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex min-h-[220px] flex-col items-center justify-center bg-[var(--background)]/40 p-6 text-center">
                <ImagePlus className="mb-3 h-7 w-7 text-[var(--purple)]" />
                <p className="text-xs font-medium text-[var(--tertiary)]">
                  Project Cover &amp; Gallery Ready
                </p>
                <p className="mt-1.5 max-w-xs text-[11px] leading-relaxed text-[var(--primary)]">
                  {featuredProject.screenshotNote}
                </p>
              </div>
            )}

            {/* Tech Stack Strip */}
            <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-[var(--border)]/50 px-4 py-2.5 text-xs text-[var(--primary)]">
              {featuredProject.techStack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          {/* Right: Badges, Title, Description, Features & Action Buttons */}
          <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[var(--purple)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  Featured
                </span>
                <span className="inline-flex items-center gap-1.5 border border-[var(--border)]/60 px-2.5 py-0.5 text-[11px] text-[var(--tertiary)]">
                  <span className="h-2 w-2 bg-[var(--purple)]" />
                  {featuredProject.status}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold text-[var(--tertiary)]">
                {featuredProject.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--primary)] sm:text-sm">
                {featuredProject.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-[var(--primary)]">
                {featuredProject.implementedFeatures.slice(0, 4).map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="text-[var(--purple)]">-</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {featuredProject.liveUrl && (
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--purple)] px-4 py-1.5 text-xs font-medium text-[var(--tertiary)] transition-colors hover:bg-[var(--purple)]/20"
                >
                  Live <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {featuredProject.githubUrl && (
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border)]/60 px-4 py-1.5 text-xs font-medium text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
                >
                  Code &lt;/&gt; <GithubIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </MacWindowChrome>

      {/* 3-Column Project Grid (matching Praises Tula's 3-col grid) */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((project) => (
          <CornerBrackets key={project.id} className="flex flex-col justify-between">
            <div>
              {/* Top Screenshot or Slot */}
              {project.screenshots.length > 0 ? (
                <button
                  type="button"
                  onClick={() => openGallery(project, 0)}
                  className="group relative block w-full overflow-hidden border-b border-[var(--border)]/50 bg-black/40 text-left"
                >
                  <img
                    src={project.screenshots[0].src}
                    alt={project.screenshots[0].alt}
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 border border-[var(--purple)] bg-[var(--background)]/90 px-2 py-0.5 text-[11px] text-[var(--tertiary)]">
                    <Maximize2 className="h-3 w-3 text-[var(--purple)]" />
                    {project.screenshots.length}
                  </span>
                </button>
              ) : (
                <div className="flex min-h-[135px] flex-col items-center justify-center border-b border-[var(--border)]/50 bg-[var(--background)]/40 p-4 text-center">
                  <ImagePlus className="mb-2 h-5 w-5 text-[var(--purple)]" />
                  <p className="text-[11px] text-[var(--primary)]">
                    {project.screenshotNote}
                  </p>
                </div>
              )}

              {/* Middle Tech Stack Row */}
              <div className="flex flex-wrap gap-x-2.5 gap-y-1 border-b border-[var(--border)]/50 px-4 py-2 text-[11px] text-[var(--primary)]">
                {project.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {/* Body */}
              <div className="p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[var(--purple)]">{project.category}</span>
                  <span className="border border-[var(--border)]/50 px-2 py-0.5 text-[10px] text-[var(--tertiary)]">
                    {project.status}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[var(--tertiary)]">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--primary)]">
                  {project.description}
                </p>

                <ul className="mt-3 space-y-1 text-[11px] text-[var(--primary)]">
                  {project.implementedFeatures.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-1.5">
                      <span className="text-[var(--purple)]">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {project.plannedFeatures && project.plannedFeatures.length > 0 && (
                  <div className="mt-3 border border-dashed border-[var(--border)]/40 p-2.5">
                    <p className="text-[10px] font-semibold text-[var(--purple)] uppercase">
                      Planned / Ongoing
                    </p>
                    <ul className="mt-1 space-y-0.5 text-[11px] text-[var(--primary)]">
                      {project.plannedFeatures.map((plan) => (
                        <li key={plan}>• {plan}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Action Buttons */}
            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-2.5 border-t border-[var(--border)]/30 px-4 py-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--purple)] px-3 py-1 text-xs font-medium text-[var(--tertiary)] transition-colors hover:bg-[var(--purple)]/20"
                  >
                    Live <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border)]/60 px-3 py-1 text-xs font-medium text-[var(--primary)] transition-colors hover:border-[var(--purple)] hover:text-[var(--tertiary)]"
                  >
                    Code &lt;/&gt; <GithubIcon className="h-3 w-3" />
                  </a>
                )}
              </div>
            )}
          </CornerBrackets>
        ))}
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
          <CornerBrackets
            className="max-h-[90vh] w-full max-w-4xl bg-[var(--background)] p-4"
          >
            <div onClick={(e) => e.stopPropagation()}>
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[var(--tertiary)]">
                    {lightbox.projectTitle}
                  </p>
                  {lightbox.screenshots[lightbox.index]?.caption && (
                    <p className="text-xs text-[var(--primary)]">
                      {lightbox.screenshots[lightbox.index].caption}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close screenshot viewer"
                  className="border border-[var(--border)]/60 p-1.5 text-[var(--tertiary)] hover:border-[var(--purple)]"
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
                      className="absolute left-3 border border-[var(--purple)] bg-[var(--background)]/90 p-2 text-[var(--tertiary)]"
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
                      className="absolute right-3 border border-[var(--purple)] bg-[var(--background)]/90 p-2 text-[var(--tertiary)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </CornerBrackets>
        </div>
      )}
    </section>
  );
}
