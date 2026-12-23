import { useState } from 'react';
import {
  ArrowDownRight,
  Download,
  Eye,
  FileText,
  Layers,
  MapPin,
  Sun,
  Moon,
} from 'lucide-react';
import {
  DisciplineFilter,
  HERO_RENDERS,
  KPI_STATS,
  PROFILE,
} from '../data/portfolioData';

interface HeroProps {
  onSelectDiscipline: (filter: DisciplineFilter) => void;
}

export function Hero({ onSelectDiscipline }: HeroProps) {
  const [activeRenderIdx, setActiveRenderIdx] = useState(0);
  const [blueprintMode, setBlueprintMode] = useState(true);

  const activeRender = HERO_RENDERS[activeRenderIdx];

  const handleQuickJump = (filter: DisciplineFilter) => {
    onSelectDiscipline(filter);
    const el = document.getElementById('projects');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-sky-400/15 pt-10 pb-16 sm:pt-16 sm:pb-20"
    >
      {/* Subtle Blueprint Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[520px] rounded-full bg-sky-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[420px] rounded-full bg-indigo-500/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CAD Sheet Header Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4 font-mono-tech text-[11px] tracking-wider text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              AVAILABLE FOR AEC &amp; BIM ROLES
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {PROFILE.location.toUpperCase()}
            </span>
          </div>
          <div className="hidden text-slate-500 sm:block">
            SHEET 00 // REV. 2026 // {PROFILE.standardsSummary}
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity & CTAs */}
          <div className="lg:col-span-6">
            <p className="mb-3 font-mono-tech text-xs font-medium tracking-[0.18em] text-sky-400 uppercase">
              Technical Drafting &amp; BIM Engineering Portfolio
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PROFILE.displayName}
            </h1>
            <p className="mt-3 font-display text-lg font-medium text-sky-300 sm:text-xl">
              {PROFILE.headline}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.subheadline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
              >
                <Layers className="h-4 w-4" />
                Explore 14 Drawing Sheets
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#resumes"
                className="inline-flex items-center gap-2 rounded-md border border-sky-400/35 bg-sky-500/10 px-5 py-3 text-sm font-semibold text-sky-200 transition hover:border-sky-400 hover:bg-sky-500/20 hover:text-white"
              >
                <FileText className="h-4 w-4" />
                5 Tailored Resumes
              </a>
              <a
                href={PROFILE.portfolioPdfPath}
                download="Maria_Marquez_Technical_Portfolio.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <Download className="h-4 w-4 text-sky-400" />
                Full PDF
              </a>
            </div>

            {/* Discipline Quick Filters */}
            <div className="mt-8">
              <p className="mb-2.5 font-mono-tech text-[11px] tracking-wider text-slate-400 uppercase">
                Jump directly by discipline:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'revit-structural' as const, label: 'Revit Structural', dot: 'bg-sky-400' },
                  { id: 'revit-plumbing' as const, label: 'Revit MEP Plumbing', dot: 'bg-emerald-400' },
                  { id: 'autocad' as const, label: 'Fire Protection & Hydraulics', dot: 'bg-rose-400' },
                  { id: 'civil-3d' as const, label: 'Civil 3D Infrastructure', dot: 'bg-indigo-400' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickJump(item.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-[#0d1524] px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                  >
                    <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Interactive CAD Blueprint Viewport */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-sky-400/25 bg-[#0c1424] shadow-2xl shadow-black/60">
              {/* Viewport Top HUD */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#0a101d] px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] text-sky-300">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span>{activeRender.sheetTag}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setBlueprintMode((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono-tech text-[10px] text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300"
                    title="Toggle between Dark CAD Blueprint View and Paper Plot View"
                  >
                    {blueprintMode ? (
                      <>
                        <Sun className="h-3 w-3 text-amber-300" />
                        Paper Plot
                      </>
                    ) : (
                      <>
                        <Moon className="h-3 w-3 text-sky-400" />
                        CAD Dark
                      </>
                    )}
                  </button>
                  <span className="hidden rounded bg-slate-800/80 px-2 py-1 font-mono-tech text-[10px] text-slate-400 sm:inline-block">
                    {activeRender.scale}
                  </span>
                </div>
              </div>

              {/* Viewport Stage */}
              <div
                className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden p-4 transition-colors duration-300 ${
                  blueprintMode ? 'bg-[#0b1322]' : 'bg-white'
                }`}
              >
                {/* CAD Crosshair corners */}
                <span className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-sky-400/40" />
                <span className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-sky-400/40" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-sky-400/40" />
                <span className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-sky-400/40" />

                <img
                  src={activeRender.image}
                  alt={activeRender.caption}
                  className={`max-h-full max-w-full object-contain transition-all duration-500 ${
                    blueprintMode ? 'cad-blueprint-cyan mix-blend-screen' : ''
                  }`}
                />
              </div>

              {/* Caption + Switcher Bar */}
              <div className="border-t border-slate-800 bg-[#0a101d] p-3.5">
                <div className="mb-3 flex items-center justify-between gap-2 text-xs text-slate-300">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Eye className="h-3.5 w-3.5 text-sky-400" />
                    {activeRender.caption}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {HERO_RENDERS.map((render, idx) => (
                    <button
                      key={render.id}
                      type="button"
                      onClick={() => setActiveRenderIdx(idx)}
                      className={`rounded-md border px-2.5 py-2 text-left font-mono-tech text-[11px] transition ${
                        idx === activeRenderIdx
                          ? 'border-sky-400/60 bg-sky-500/15 text-sky-200'
                          : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <span className="block text-[9px] text-slate-500">VIEW 0{idx + 1}</span>
                      <span className="line-clamp-1 font-medium">{render.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Engineering Metric Strip */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {KPI_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-slate-800/90 bg-[#0d1524]/85 p-4 transition hover:border-sky-400/35"
            >
              <div className="font-display text-2xl font-bold text-sky-400">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-200">
                {stat.label}
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] text-slate-500">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
