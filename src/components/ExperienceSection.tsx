import { useMemo, useState } from 'react';
import { EXPERIENCES, type ExperienceCategory } from '../data/cvData';

type FilterValue = 'all' | ExperienceCategory;

const FILTER_TABS: { label: string; value: FilterValue }[] = [
  { label: 'All Experience', value: 'all' },
  { label: 'Engineering & AI', value: 'engineering' },
  { label: 'Finance & Advisory', value: 'finance' },
  { label: 'Community', value: 'community' },
];

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const filteredExperiences = useMemo(() => {
    if (filter === 'all') return EXPERIENCES;
    return EXPERIENCES.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section id="experience" className="py-20 md:py-28 bg-[#FAFAFA] border-b border-zinc-200">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header + Segmented Filter Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-zinc-200">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-medium text-[#2563EB]">
              Professional &amp; Volunteer History
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 [text-wrap:balance]">
              Career progression across software, AI, and corporate insurance.
            </h2>
          </div>

          {/* Interactive Filter Tabs (Button Group) */}
          <div
            role="tablist"
            aria-label="Filter experience by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg border border-zinc-200 self-start lg:self-auto no-print"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.value)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-Separated Editorial Timeline */}
        <div className="divide-y divide-zinc-200">
          {filteredExperiences.map((exp) => (
            <article
              key={exp.id}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Column: Timeframe & Context */}
              <div className="lg:col-span-4 space-y-2">
                <div className="font-mono-tabular text-sm font-medium text-zinc-950">
                  {exp.period}
                </div>
                <div className="text-sm font-semibold text-zinc-800">{exp.organization}</div>
                <div className="text-xs text-zinc-500">
                  <span>{exp.mode}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{exp.location}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{exp.kind}</span>
                </div>
              </div>

              {/* Right Column: Role, Highlights, Tools */}
              <div className="lg:col-span-8 space-y-4">
                <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-zinc-950">
                  {exp.role}
                </h3>

                <ul className="space-y-2.5">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="text-[15px] text-zinc-600 leading-relaxed flex items-start gap-3"
                    >
                      <span className="text-zinc-400 font-medium select-none" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 text-xs text-zinc-500">
                  <span className="font-medium text-zinc-700">Tools &amp; Domain:</span>{' '}
                  {exp.stack.join(' · ')}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
