import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <footer id="contact" className="bg-[#060a12] pt-16 pb-10 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#0d1628] via-[#0b1322] to-[#080d16] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-xs tracking-[0.18em] text-sky-400 uppercase">
                // OPEN FOR BAY AREA &amp; REMOTE OPPORTUNITIES
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s Build Together
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Available for CAD/BIM Drafter, BIM/VDC Technician, Plumbing &amp; Fire Protection Designer, Civil 3D / Water Resources Designer, and Solar PV Project Engineer opportunities.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-sky-400/40 bg-sky-500/10 px-5 py-3 text-sm font-semibold text-sky-200 transition hover:border-sky-400 hover:bg-sky-500/20 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Direct CAD Contact Title Block */}
            <div className="space-y-3 lg:col-span-6">
              <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#080d16]/90 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-sky-400" />
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] text-slate-500 uppercase">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-medium text-slate-200 hover:text-sky-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono-tech text-[11px] text-slate-300 hover:border-sky-400/50 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#080d16]/90 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Linkedin className="h-5 w-5 shrink-0 text-sky-400" />
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] text-slate-500 uppercase">
                      LinkedIn
                    </div>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="block truncate text-sm font-medium text-slate-200 hover:text-sky-300"
                    >
                      linkedin.com/in/maria-de-jesus-marquez-gomez-bim
                    </a>
                  </div>
                </div>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono-tech text-[11px] text-slate-300 hover:border-sky-400/50 hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open
                </a>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#080d16]/90 p-4">
                  <MapPin className="h-5 w-5 shrink-0 text-sky-400" />
                  <div>
                    <div className="font-mono-tech text-[10px] text-slate-500 uppercase">
                      Location
                    </div>
                    <div className="text-sm font-medium text-slate-200">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#080d16]/90 p-4">
                  <Globe className="h-5 w-5 shrink-0 text-sky-400" />
                  <div>
                    <div className="font-mono-tech text-[10px] text-slate-500 uppercase">
                      Languages
                    </div>
                    <div className="text-sm font-medium text-slate-200">
                      Spanish · English
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CAD Title-Block Footer Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 font-mono-tech text-[11px] text-slate-500 sm:flex-row">
          <div>
            © {new Date().getFullYear()} {PROFILE.fullName.toUpperCase()} · TECHNICAL DRAFTING &amp; BIM PORTFOLIO
          </div>
          <div>
            REVIT STRUCTURAL &amp; MEP · AUTOCAD CIVIL 3D · AUTOCAD 2D/3D · IMPERIAL &amp; METRIC
          </div>
        </div>
      </div>
    </footer>
  );
}
