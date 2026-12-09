import { ArrowUpRight, Layers, TrendingUp, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/cvData';

export function SelectedProjectsBento() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const featured = PROJECTS[0];
  const standardTop = PROJECTS[1];
  const standardBottom = PROJECTS[2];
  const secondaryCards = PROJECTS.slice(3);

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#0A0A0B] text-zinc-100 border-b border-zinc-800">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-zinc-800">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-medium text-blue-400">
              Selected Projects &amp; Domain Engagements
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Built across AI engineering, Go systems, and financial advisory.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
            Select any showcase card to inspect the technical stack, team structure, and delivered outcomes.
          </p>
        </div>

        {/* Dynamic Bento Box Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured Wide Showcase Card (col-span-2 row-span-2) */}
          <button
            type="button"
            onClick={() => setSelectedProject(featured)}
            className="group lg:col-span-2 lg:row-span-2 text-left rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/70 hover:border-zinc-600 transition-colors duration-200 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950">
              {featured.image && !failedImages[featured.id] ? (
                <img
                  src={featured.image}
                  alt={featured.imageAlt || featured.title}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(featured.id)}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-900 to-blue-950 p-8">
                  <Layers className="w-10 h-10 text-blue-400" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between gap-4">
                <div className="text-xs text-zinc-200 font-medium">
                  <span>{featured.organization}</span>
                  <span aria-hidden="true" className="mx-2 text-zinc-500">·</span>
                  <span className="font-mono-tabular">{featured.year}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-white whitespace-nowrap shrink-0">
                  Inspect Case
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>

            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="text-xs text-blue-400 font-medium">{featured.discipline}</div>
                <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                  {featured.title}
                </h3>
                <p className="text-sm md:text-[15px] text-zinc-300 leading-relaxed max-w-2xl">
                  {featured.summary}
                </p>
              </div>
              <div className="text-xs text-zinc-400 pt-4 border-t border-zinc-800/80">
                {featured.tools.join(' · ')}
              </div>
            </div>
          </button>

          {/* Compact Right Column Project 1 */}
          {[standardTop, standardBottom].map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group text-left rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/70 hover:border-zinc-600 transition-colors duration-200 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                {project.image && !failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(project.id)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-800 p-6">
                    <Layers className="w-8 h-8 text-blue-400" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-zinc-200">
                  <span className="font-mono-tabular">{project.year}</span>
                  <ArrowUpRight className="w-4 h-4 text-white opacity-80 group-hover:opacity-100" />
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs text-blue-400 font-medium">{project.organization}</div>
                  <h3 className="font-display text-lg font-bold text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>
                </div>
                <div className="text-xs text-zinc-500 truncate">
                  {project.tools.slice(0, 4).join(' · ')}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Secondary Architectural Typographic Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryCards.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group text-left rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-zinc-600 p-6 md:p-8 transition-colors duration-200 flex flex-col justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-zinc-400 font-medium">
                    {project.organization} <span aria-hidden="true" className="mx-1.5">·</span>{' '}
                    <span className="font-mono-tabular">{project.year}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 whitespace-nowrap shrink-0">
                    View Details
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Custom Inline Architectural Vector Motif (Slots beyond generated media) */}
                <div className="flex items-center justify-between py-4 px-5 rounded-xl bg-zinc-950/90 border border-zinc-800/80">
                  <div className="space-y-1">
                    <div className="font-mono-tabular text-xs text-blue-400">
                      0{idx + 4}. {project.accentTag}
                    </div>
                    <div className="text-xs text-zinc-400">{project.discipline}</div>
                  </div>
                  {idx === 0 ? (
                    <svg
                      viewBox="0 0 88 32"
                      className="w-20 h-8 text-blue-500 shrink-0"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect x="2" y="6" width="22" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M24 16H36" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="36" y="3" width="22" height="26" rx="3" stroke="#e4e4e7" strokeWidth="1.5" />
                      <path d="M58 16H68" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="68" y="8" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  ) : (
                    <TrendingUp className="w-7 h-7 text-blue-400 shrink-0" />
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{project.summary}</p>
              </div>

              <div className="text-xs text-zinc-500 pt-4 border-t border-zinc-800/80">
                {project.tools.join(' · ')}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox / Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-zinc-950 border border-zinc-800 text-zinc-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-zinc-950/95 backdrop-blur border-b border-zinc-800">
              <div className="text-xs text-zinc-400 truncate pr-4">
                <span>{selectedProject.organization}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="font-mono-tabular">{selectedProject.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project detail"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedProject.image && !failedImages[selectedProject.id] && (
              <div className="aspect-[16/9] w-full bg-zinc-900 overflow-hidden border-b border-zinc-800">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt || selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-medium text-blue-400">{selectedProject.discipline}</div>
                <h3 id="project-modal-title" className="font-display text-2xl md:text-3xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-[15px] text-zinc-300 leading-relaxed pt-1">
                  {selectedProject.summary}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-800">
                <h4 className="text-xs font-semibold text-zinc-400">Key Deliverables &amp; Execution</h4>
                <ul className="space-y-2.5">
                  {selectedProject.outcomes.map((item, index) => (
                    <li key={item} className="text-sm text-zinc-200 leading-relaxed flex items-start gap-3">
                      <span className="font-mono-tabular text-xs text-blue-400 mt-0.5 shrink-0">
                        0{index + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-4 border-t border-zinc-800">
                <h4 className="text-xs font-semibold text-zinc-400">Technologies &amp; Systems</h4>
                <p className="text-sm text-zinc-300">{selectedProject.tools.join(' · ')}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
