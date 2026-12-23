import { ArrowUpRight, Download, FileSpreadsheet, FileText, FolderDown } from 'lucide-react';
import {
  DisciplineFilter,
  PROFILE,
  ROLE_RESUMES,
  RoleResume,
} from '../data/portfolioData';

interface ResumeCenterProps {
  onFilterAndScroll: (filter: DisciplineFilter) => void;
}

const RESUME_ACCENT: Record<RoleResume['accent'], string> = {
  sky: 'border-sky-400/35 text-sky-300 bg-sky-500/10',
  emerald: 'border-emerald-400/35 text-emerald-300 bg-emerald-500/10',
  rose: 'border-rose-400/35 text-rose-300 bg-rose-500/10',
  indigo: 'border-indigo-400/35 text-indigo-300 bg-indigo-500/10',
  amber: 'border-amber-400/35 text-amber-300 bg-amber-500/10',
};

export function ResumeCenter({ onFilterAndScroll }: ResumeCenterProps) {
  return (
    <section id="resumes" className="border-b border-sky-400/15 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs tracking-[0.18em] text-sky-400 uppercase">
              // RECRUITER DOWNLOAD CENTER
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tailored Resumes by Engineering Role
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Hiring for a specific AEC discipline? Download the exact tailored resume matching your open role, or grab the complete 17-page technical portfolio packet.
            </p>
          </div>

          <a
            href={PROFILE.portfolioPdfPath}
            download="Maria_Marquez_Technical_Portfolio.pdf"
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
          >
            <FolderDown className="h-4 w-4" />
            Download Full 17-Page Portfolio (PDF)
          </a>
        </div>

        {/* 5 Tailored Role Resume Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ROLE_RESUMES.map((resume) => (
            <div
              key={resume.id}
              className="flex flex-col rounded-xl border border-slate-800 bg-[#0d1524] p-5 transition hover:border-sky-400/45"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded border px-2 py-0.5 font-mono-tech text-[10px] font-semibold ${RESUME_ACCENT[resume.accent]}`}
                >
                  {resume.shortLabel}
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-slate-900 px-2 py-0.5 font-mono-tech text-[10px] text-slate-400">
                  {resume.fileFormat === 'PDF' ? (
                    <FileText className="h-3 w-3 text-sky-400" />
                  ) : (
                    <FileSpreadsheet className="h-3 w-3 text-sky-400" />
                  )}
                  {resume.fileFormat}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-white">
                {resume.roleTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {resume.tagline}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {resume.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded border border-slate-800 bg-[#080d16] px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-800/80 pt-4 mt-5">
                <a
                  href={resume.filePath}
                  download={resume.downloadName}
                  className="inline-flex items-center gap-2 rounded-md border border-sky-400/40 bg-sky-500/15 px-3.5 py-2 text-xs font-semibold text-sky-200 transition hover:border-sky-400 hover:bg-sky-500/25 hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download {resume.fileFormat}
                </a>
                <button
                  type="button"
                  onClick={() => onFilterAndScroll(resume.recommendedFilter)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition hover:text-sky-300"
                >
                  View Sheets
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
