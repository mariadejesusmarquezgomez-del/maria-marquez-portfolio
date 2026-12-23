import { Check } from 'lucide-react';
import { CAPABILITIES_MATRIX } from '../data/portfolioData';

const ACCENT_MAP = {
  sky: 'border-sky-400/30 text-sky-300 bg-sky-500/10',
  emerald: 'border-emerald-400/30 text-emerald-300 bg-emerald-500/10',
  indigo: 'border-indigo-400/30 text-indigo-300 bg-indigo-500/10',
  amber: 'border-amber-400/30 text-amber-300 bg-amber-500/10',
};

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-b border-sky-400/15 bg-[#0a101d]/75 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs tracking-[0.18em] text-sky-400 uppercase">
            // TECHNICAL SPECIFICATION MATRIX
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Software, Disciplines &amp; Engineering Standards
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            End-to-end fluency across BIM authoring, civil stormwater modeling, fire suppression drafting, and solar feasibility workflows — in both US Imperial and International Metric standards.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES_MATRIX.map((group) => (
            <div
              key={group.title}
              className="flex flex-col rounded-xl border border-slate-800 bg-[#0d1524] p-5 transition hover:border-sky-400/35"
            >
              <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-3.5 lg:min-h-[56px]">
                <h3 className="font-display text-base leading-snug font-bold text-white">
                  {group.title}
                </h3>
                <span
                  className={`shrink-0 rounded border px-2 py-0.5 font-mono-tech text-[10px] font-semibold ${ACCENT_MAP[group.accent]}`}
                >
                  {group.code}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
