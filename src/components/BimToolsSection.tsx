import { Box, Cpu, FileCode2, Wrench } from 'lucide-react';
import { BIM_TOOLS_ASSETS } from '../data/portfolioData';

export function BimToolsSection() {
  return (
    <section id="bim-tools" className="border-b border-sky-400/15 bg-[#0a101d]/75 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs tracking-[0.18em] text-sky-400 uppercase">
            // BEYOND 2D DRAFTING — PARAMETRIC BIM ARCHITECTURE
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Linked Revit Models &amp; Custom BIM Families
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Every Revit sheet in this portfolio is generated from coordinated, linked multi-discipline{' '}
            <code className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono-tech text-xs text-sky-300">.rvt</code>{' '}
            models paired with custom parametric{' '}
            <code className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono-tech text-xs text-emerald-300">.rfa</code>{' '}
            office standards and rebar annotation families.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Linked .RVT Models */}
          <div className="rounded-xl border border-slate-800 bg-[#0d1524] p-6">
            <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/15 text-sky-400">
                  <Box className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Coordinated Revit Project Models
                  </h3>
                  <p className="font-mono-tech text-[11px] text-slate-400">
                    NATIVE .RVT MULTI-DISCIPLINE WORKFLOW
                  </p>
                </div>
              </div>
              <span className="rounded border border-sky-400/30 bg-sky-500/10 px-2 py-0.5 font-mono-tech text-[11px] text-sky-300">
                4 Models
              </span>
            </div>

            <div className="space-y-3">
              {BIM_TOOLS_ASSETS.models.map((model) => (
                <div
                  key={model.name}
                  className="rounded-lg border border-slate-800/90 bg-[#080d16]/75 p-4 transition hover:border-sky-400/35"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-sky-300">
                      <Cpu className="h-3.5 w-3.5 text-sky-400" />
                      {model.name}
                    </span>
                    <div className="flex items-center gap-2 font-mono-tech text-[10px]">
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                        {model.discipline}
                      </span>
                      <span className="text-slate-500">{model.size}</span>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {model.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Custom .RFA Families */}
          <div className="rounded-xl border border-slate-800 bg-[#0d1524] p-6">
            <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                  <Wrench className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Custom Revit Families &amp; Standards
                  </h3>
                  <p className="font-mono-tech text-[11px] text-slate-400">
                    AUTHORED .RFA ANNOTATIONS &amp; TITLE BLOCKS
                  </p>
                </div>
              </div>
              <span className="rounded border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono-tech text-[11px] text-emerald-300">
                4 Families
              </span>
            </div>

            <div className="space-y-3">
              {BIM_TOOLS_ASSETS.families.map((fam) => (
                <div
                  key={fam.name}
                  className="rounded-lg border border-slate-800/90 bg-[#080d16]/75 p-4 transition hover:border-emerald-400/35"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-emerald-300">
                      <FileCode2 className="h-3.5 w-3.5 text-emerald-400" />
                      {fam.name}
                    </span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300">
                      {fam.category}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {fam.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
