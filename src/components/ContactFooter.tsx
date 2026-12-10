import { Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { PROFILE } from '../data/cvData';

export function ContactFooter() {
  const [portfolioUrl, setPortfolioUrl] = useState(
    'https://ais-pre-yv3w5m3t7jblku26dmc6m5-714857521669.europe-west3.run.app'
  );
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [advisoryImgError, setAdvisoryImgError] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [zipStatus, setZipStatus] = useState<string | null>(null);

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${senderName}`);
    const mailBody = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  const handleDownloadZip = async () => {
    setDownloadingZip(true);
    setZipStatus(null);
    try {
      const res = await fetch('/api/portfolio/download-zip', { cache: 'no-store' });
      if (!res.ok) {
        throw new Error('Unable to download ZIP archive.');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'adoki-maxwell-portfolio.zip';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setZipStatus('ZIP downloaded');
      setTimeout(() => setZipStatus(null), 3000);
    } catch {
      setZipStatus('Download failed');
      setTimeout(() => setZipStatus(null), 3500);
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <footer id="contact" className="bg-[#FAFAFA] pt-20 pb-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-zinc-200">
          {/* Left Column: Advisory Portrait, Direct Details & Shareable URL */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-5 items-start">
              <div className="w-32 sm:w-36 aspect-[3/4] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100 shrink-0">
                {!advisoryImgError ? (
                  <img
                    src={PROFILE.advisoryImage}
                    alt={PROFILE.advisoryImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setAdvisoryImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-white font-display text-xl font-bold">
                    MA
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <div className="text-xs font-medium text-[#2563EB]">Direct Contact &amp; URL</div>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 [text-wrap:balance]">
                  Ready for engineering, AI, and advisory opportunities.
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {PROFILE.referencesNote} Reach out directly by phone or email, or share this live
                  portfolio URL with hiring managers and teams.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-2 border-t border-zinc-200">
              <a
                href={`tel:${PROFILE.phone}`}
                className="flex items-center gap-3 text-sm text-zinc-800 hover:text-[#2563EB] transition-colors py-1"
              >
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                <span className="font-mono-tabular font-medium">{PROFILE.phoneDisplay}</span>
              </a>

              <div className="flex items-center justify-between gap-3 py-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm text-zinc-800 hover:text-[#2563EB] transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span className="font-medium truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-xs font-medium text-zinc-500 hover:text-zinc-950 whitespace-nowrap shrink-0 px-2 py-1 rounded border border-zinc-200 bg-white no-print"
                >
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-600 py-1">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            {/* Live Shareable Website URL Card */}
            <div className="p-4 rounded-xl bg-white border border-zinc-200 space-y-2.5 no-print">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-900">Portfolio Website URL</span>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-blue-800 whitespace-nowrap shrink-0"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono-tabular text-xs text-zinc-600 break-all select-all">
                {portfolioUrl}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Message Composer */}
          <div className="lg:col-span-7 no-print">
            <form
              onSubmit={handleSubmit}
              className="p-6 md:p-8 rounded-2xl bg-white border border-zinc-200 space-y-5"
            >
              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold text-zinc-950">Send a Message</h3>
                <p className="text-xs text-zinc-500">
                  Compose an inquiry to launch your default mail client addressed to {PROFILE.email}.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-700">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-700">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="recruiter@company.com"
                    className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-zinc-700">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI Engineering / Software Role or Insurance Advisory"
                  className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-zinc-700">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project scope, or consultation request..."
                  className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-zinc-950 hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Open Email Draft</span>
                </button>

                {submittedNotice && (
                  <span className="text-xs font-medium text-[#2563EB]">
                    Email draft prepared for {PROFILE.email}.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#top" className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0">
              Back to top
            </a>
            <a href="#projects" className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0">
              Projects
            </a>
            <a href="#experience" className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0">
              Experience
            </a>
            <a href="#credentials" className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0">
              Credentials
            </a>
            <a
              href="/Adoki-Maxwell-Dagogo-CV.pdf"
              download
              className="inline-flex items-center gap-1.5 font-semibold text-zinc-700 hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 no-print"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </a>
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={downloadingZip}
              className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:text-blue-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 no-print focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloadingZip ? 'Packaging ZIP...' : zipStatus || 'Download ZIP'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
