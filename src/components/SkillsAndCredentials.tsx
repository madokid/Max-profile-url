import { useMemo, useState } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  SKILL_GROUPS,
  type CertificationCategory,
} from '../data/cvData';

type CertFilter = 'all' | CertificationCategory;

const CERT_FILTERS: { label: string; value: CertFilter }[] = [
  { label: 'All Credentials', value: 'all' },
  { label: 'Tech & Design', value: 'tech' },
  { label: 'Finance & Business', value: 'finance' },
  { label: 'Safety & Leadership', value: 'leadership' },
];

export function SkillsAndCredentials() {
  const [certFilter, setCertFilter] = useState<CertFilter>('all');

  const visibleCerts = useMemo(() => {
    if (certFilter === 'all') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((cert) => cert.category === certFilter);
  }, [certFilter]);

  return (
    <section id="credentials" className="py-20 md:py-28 bg-white border-b border-zinc-200">
      <div className="max-w-[1200px] mx-auto px-6 space-y-20">
        {/* Core Competencies */}
        <div className="space-y-12">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-medium text-[#2563EB]">Core Competencies</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 [text-wrap:balance]">
              Technical stack, visual craft, and operational leadership.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pt-4 border-t border-zinc-200">
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="space-y-4 pt-2">
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-zinc-950">{group.title}</h3>
                  <p className="text-sm text-zinc-500">{group.subtitle}</p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2 border-t border-zinc-100">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-zinc-700 py-1">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Professional Certifications */}
        <div className="pt-16 border-t border-zinc-200 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Education Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <div className="text-xs font-medium text-[#2563EB]">Academic Background</div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950">
                Education
              </h2>
            </div>

            <div className="divide-y divide-zinc-200 border-t border-zinc-200">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="py-5 space-y-1.5">
                  <div className="font-mono-tabular text-xs font-medium text-zinc-500">
                    {edu.period}
                  </div>
                  <h3 className="font-display text-base font-bold text-zinc-950">{edu.degree}</h3>
                  <div className="text-sm text-zinc-600">
                    {edu.institution} <span aria-hidden="true" className="mx-1">·</span>{' '}
                    <span className="text-zinc-500">{edu.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trainings & Certifications Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs font-medium text-[#2563EB]">
                  Professional Trainings
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950">
                  Certifications &amp; Honors
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter certifications"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg border border-zinc-200 no-print"
              >
                {CERT_FILTERS.map((tab) => {
                  const isActive = certFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCertFilter(tab.value)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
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

            <div className="divide-y divide-zinc-200 border-t border-zinc-200">
              {visibleCerts.map((cert) => (
                <div
                  key={cert.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-semibold text-zinc-950">{cert.title}</h3>
                    <p className="text-xs text-zinc-500">{cert.issuer}</p>
                  </div>
                  <div className="font-mono-tabular text-xs font-medium text-zinc-600 shrink-0">
                    {cert.year}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
