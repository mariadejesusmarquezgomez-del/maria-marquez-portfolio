import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import {
  EDUCATION_AND_PUBLICATIONS,
  EXPERIENCE_TIMELINE,
  ExperienceItem,
} from '../data/portfolioData';

const ACCENT_DOT: Record<ExperienceItem['accent'], string> = {
  sky: 'border-sky-400 bg-sky-400/20 text-sky-300',
  emerald: 'border-emerald-400 bg-emerald-400/20 text-emerald-300',
  amber: 'border-amber-400 bg-amber-400/20 text-amber-300',
  indigo: 'border-indigo-400 bg-indigo-400/20 text-indigo-300',
};

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-sky-400/15 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs tracking-[0.18em] text-sky-400 uppercase">
            // CAREER TIMELINE &amp; CREDENTIALS
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineering Experience &amp; Education
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Proven international track record collaborating with civil engineers, architects, and commercial teams across hydraulic infrastructure, solar PV engineering, fire protection, and 3D BIM modeling.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Professional Experience Timeline */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono-tech text-xs tracking-wider text-slate-400 uppercase">
              <Briefcase className="h-4 w-4 text-sky-400" />
              Professional Experience
            </div>

            <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-px before:bg-slate-800">
              {EXPERIENCE_TIMELINE.map((exp) => (
                <div key={exp.id} className="relative pl-10">
                  <span
                    className={`absolute top-5 left-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 ${ACCENT_DOT[exp.accent]}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  </span>

                  <div className="rounded-xl border border-slate-800 bg-[#0d1524] p-5 transition hover:border-sky-400/35 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="inline-block rounded border border-slate-700/90 bg-slate-900 px-2 py-0.5 font-mono-tech text-[10px] text-sky-300">
                          {exp.tag}
                        </span>
                        <h3 className="mt-2 font-display text-lg font-bold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-sky-300">
                          {exp.company}
                        </p>
                      </div>
                      <div className="space-y-1 text-right font-mono-tech text-[11px] text-slate-400">
                        <div className="flex items-center gap-1.5 sm:justify-end">
                          <Calendar className="h-3.5 w-3.5 text-slate-500" />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-1.5 sm:justify-end">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-3.5">
                      {exp.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded bg-[#080d16] px-2 py-0.5 font-mono-tech text-[10px] text-slate-400"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education, Continuing Ed & Peer-Reviewed Publication */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono-tech text-xs tracking-wider text-slate-400 uppercase">
              <GraduationCap className="h-4 w-4 text-sky-400" />
              Education &amp; Research
            </div>

            {/* B.S. Degree */}
            <div className="rounded-xl border border-sky-400/25 bg-[#0d1524] p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-sky-300">
                  ENGINEERING DEGREE
                </span>
                <span className="font-mono-tech text-[11px] text-slate-400">
                  {EDUCATION_AND_PUBLICATIONS.degree.period}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-white">
                {EDUCATION_AND_PUBLICATIONS.degree.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-sky-300">
                {EDUCATION_AND_PUBLICATIONS.degree.focus}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                {EDUCATION_AND_PUBLICATIONS.degree.institution}
              </p>
            </div>

            {/* Continuing Education */}
            <div className="rounded-xl border border-slate-800 bg-[#0d1524] p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-emerald-300">
                  <Award className="h-3.5 w-3.5" />
                  {EDUCATION_AND_PUBLICATIONS.continuingEd.provider.toUpperCase()}
                </span>
                <span className="font-mono-tech text-[11px] text-slate-400">
                  {EDUCATION_AND_PUBLICATIONS.continuingEd.period}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-white">
                {EDUCATION_AND_PUBLICATIONS.continuingEd.title}
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                {EDUCATION_AND_PUBLICATIONS.continuingEd.courses.map((course) => (
                  <li key={course} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Peer-Reviewed Publication */}
            <div className="rounded-xl border border-indigo-400/25 bg-gradient-to-br from-[#0d1524] to-[#111936] p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded border border-indigo-400/35 bg-indigo-500/15 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-indigo-300">
                  <BookOpen className="h-3 w-3" />
                  PEER-REVIEWED PUBLICATION
                </span>
                <span className="font-mono-tech text-[11px] text-slate-400">
                  {EDUCATION_AND_PUBLICATIONS.publication.date}
                </span>
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-white">
                “{EDUCATION_AND_PUBLICATIONS.publication.title}”
              </h3>
              <p className="mt-1 font-mono-tech text-xs text-indigo-300">
                {EDUCATION_AND_PUBLICATIONS.publication.journal} ·{' '}
                {EDUCATION_AND_PUBLICATIONS.publication.platform}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                {EDUCATION_AND_PUBLICATIONS.publication.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
