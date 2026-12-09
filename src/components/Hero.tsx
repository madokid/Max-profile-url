import { ArrowUpRight, Check, Copy, Link2, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CAREER_METRICS, PROFILE } from '../data/cvData';

export function Hero() {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [portfolioUrl, setPortfolioUrl] = useState<string>(
    'https://ais-pre-yv3w5m3t7jblku26dmc6m5-714857521669.europe-west3.run.app'
  );
  const [imgError, setImgError] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location?.href) {
      setPortfolioUrl(window.location.href.split('#')[0]);
    }
  }, []);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="top" className="pt-10 pb-16 md:pt-14 md:pb-24 border-b border-zinc-200 bg-[#FAFAFA]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Top Portrait Photo Box + Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Top-of-Homepage Portrait Photo Box + Identity Lockup */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm shrink-0">
                  {!portraitError ? (
                    <img
                      src={PROFILE.portraitImage}
                      alt={PROFILE.portraitImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-zinc-100 text-zinc-700 font-display text-2xl font-bold">
                      MA
                    </div>
                  )}
                </div>

                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                    <span className="text-[#2563EB] font-semibold">Portfolio &amp; Curriculum Vitae</span>
                    <span aria-hidden="true">·</span>
                    <span>{PROFILE.location}</span>
                  </div>
                  <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold tracking-tight leading-[1.06] text-zinc-950 [text-wrap:balance]">
                    {PROFILE.fullName}
                  </h1>
                </div>
              </div>

              <p className="font-editorial text-2xl md:text-[1.75rem] leading-snug text-zinc-700 max-w-2xl">
                {PROFILE.headline}
              </p>

              <p className="text-[15px] md:text-base leading-relaxed text-zinc-600 max-w-[65ch]">
                {PROFILE.subheadline} Combining practical software and AI engineering across Python,
                Golang, and React Native with five years of corporate insurance advisory, PAS/CRM
                enablement, and multimedia design.
              </p>

              {/* Unboxed Discipline Summary */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-zinc-600 pt-1">
                <span className="font-medium text-zinc-900">AI Engineering</span>
                <span aria-hidden="true" className="text-zinc-300">/</span>
                <span className="font-medium text-zinc-900">Golang &amp; Python</span>
                <span aria-hidden="true" className="text-zinc-300">/</span>
                <span className="font-medium text-zinc-900">Graphics &amp; Multimedia</span>
                <span aria-hidden="true" className="text-zinc-300">/</span>
                <span className="font-medium text-zinc-900">Insurance &amp; Wealth Protection</span>
              </div>
            </div>

            {/* Action Strip & Shareable Portfolio URL */}
            <div className="space-y-4 pt-2 no-print">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <span>Email Maxwell</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="w-4 h-4 text-[#2563EB]" />
                      <span>Portfolio URL Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-zinc-500" />
                      <span>Copy Portfolio URL</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-700 bg-transparent hover:bg-zinc-100 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Printer className="w-4 h-4 text-zinc-500" />
                  <span>Print CV</span>
                </button>
              </div>

              {/* Clean Live URL Reference Row */}
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 bg-white border border-zinc-200 rounded-lg max-w-xl">
                <Link2 className="w-4 h-4 text-zinc-400 shrink-0" />
                <span className="font-mono-tabular text-xs text-zinc-600 truncate select-all">
                  {portfolioUrl}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Full-height Visual Container */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-900">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col justify-end p-8 bg-gradient-to-br from-zinc-900 via-zinc-800 to-blue-950 text-white">
                  <span className="font-mono-tabular text-xs text-blue-300 mb-2">
                    PORT HARCOURT · NIGERIA
                  </span>
                  <p className="font-display text-2xl font-bold">{PROFILE.fullName}</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-xs font-medium text-zinc-200">
                  {PROFILE.phoneDisplay} <span aria-hidden="true" className="mx-1.5">·</span> {PROFILE.email}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metrics Row Below Hero Split */}
        <div className="mt-12 pt-10 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CAREER_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="font-display font-mono-tabular text-2xl md:text-3xl font-bold tracking-tight text-zinc-950">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-zinc-900">{metric.label}</div>
              <div className="text-xs text-zinc-500">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
