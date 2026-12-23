import { Download, Eye, Layers, Maximize2, Ruler } from 'lucide-react';
import {
  DISCIPLINE_TABS,
  DRAWING_SHEETS,
  DisciplineFilter,
  DrawingSheet,
} from '../data/portfolioData';

interface PortfolioGalleryProps {
  activeFilter: DisciplineFilter;
  onFilterChange: (filter: DisciplineFilter) => void;
  onOpenSheet: (sheet: DrawingSheet) => void;
}

const ACCENT_STYLES: Record<
  DrawingSheet['accent'],
  { badge: string; borderHover: string; dot: string; text: string }
> = {
  sky: {
    badge: 'border-sky-400/35 bg-sky-500/15 text-sky-300',
    borderHover: 'hover:border-sky-400/50',
    dot: 'bg-sky-400',
    text: 'text-sky-400',
  },
  emerald: {
    badge: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
    borderHover: 'hover:border-emerald-400/50',
    dot: 'bg-emerald-400',
    text: 'text-emerald-400',
  },
  rose: {
    badge: 'border-rose-400/35 bg-rose-500/15 text-rose-300',
    borderHover: 'hover:border-rose-400/50',
    dot: 'bg-rose-400',
    text: 'text-rose-400',
  },
  teal: {
    badge: 'border-teal-400/35 bg-teal-500/15 text-teal-300',
    borderHover: 'hover:border-teal-400/50',
    dot: 'bg-teal-400',
    text: 'text-teal-400',
  },
  indigo: {
    badge: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-300',
    borderHover: 'hover:border-indigo-400/50',
    dot: 'bg-indigo-400',
    text: 'text-indigo-400',
  },
};

const GROUP_DESCRIPTIONS: Record<DisciplineFilter, { heading: string; note: string }> = {
  all: {
    heading: 'Complete 14-Sheet Technical Portfolio',
    note: 'Click any drawing sheet to launch the high-resolution CAD Viewport with zoom, pan, blueprint mode toggle, technical specs, and original vector PDF download.',
  },
  'revit-structural': {
    heading: '01A. Revit BIM — Structural Engineering & Detailing (Imperial)',
    note: 'Personal multi-discipline residential BIM demonstration project featuring foundation schedules, Type V wood framing, and ACI 318-19 seismic rebar detailing.',
  },
  'revit-plumbing': {
    heading: '01B. Revit MEP — Plumbing Systems & Coordination (Imperial)',
    note: 'Clash-free 4-system residential plumbing design (DCW, DHW, Sanitary DWV, Vent) with 3D isometrics, fixture schedules, and automated pipe takeoffs.',
  },
  autocad: {
    heading: '02. AutoCAD 2D & 3D — Fire Protection & Hydraulic Details (Metric)',
    note: 'Real-world freelance fire suppression design (Uruguay, English) and municipal hydraulic curb inlet details (EPOT Cuba, original Spanish title blocks).',
  },
  'civil-3d': {
    heading: '03. AutoCAD Civil 3D — ZEDM Mariel Roadway & Stormwater Infrastructure (Metric)',
    note: 'Real-world major infrastructure project (Intersección Vial Cabañas – Vial Bellamar, Sector A9, Cuba) with corridors, profiles, earthwork tables, and precast box culvert details.',
  },
};

export function PortfolioGallery({
  activeFilter,
  onFilterChange,
  onOpenSheet,
}: PortfolioGalleryProps) {
  const filteredSheets =
    activeFilter === 'all'
      ? DRAWING_SHEETS
      : DRAWING_SHEETS.filter((s) => s.category === activeFilter);

  const groupInfo = GROUP_DESCRIPTIONS[activeFilter];

  return (
    <section id="projects" className="border-b border-sky-400/15 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.18em] text-sky-400 uppercase">
              // SHEET INDEX 01 – 14
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technical Drawing Portfolio
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Inspect every sheet in full CAD detail — spanning Revit Structural, Revit MEP Plumbing, AutoCAD Fire Protection &amp; Hydraulics, and Civil 3D Infrastructure.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono-tech text-xs text-slate-400">
            <Layers className="h-4 w-4 text-sky-400" />
            <span>
              Showing <strong className="text-white">{filteredSheets.length}</strong> of{' '}
              {DRAWING_SHEETS.length} sheets
            </span>
          </div>
        </div>

        {/* Discipline Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {DISCIPLINE_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`group inline-flex items-center gap-2.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'border-sky-400 bg-sky-500/15 text-white shadow-md shadow-sky-500/10'
                    : 'border-slate-800 bg-[#0d1524] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono-tech text-[11px] ${
                    isActive
                      ? 'bg-sky-400/20 text-sky-200'
                      : 'bg-slate-800 text-slate-400 group-hover:text-slate-300'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Context Banner */}
        <div className="mt-6 rounded-lg border border-slate-800/90 bg-[#0c1423]/90 px-5 py-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-sm font-semibold text-sky-300 sm:text-base">
              {groupInfo.heading}
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-500">
              CLICK ANY SHEET FOR ZOOMABLE VIEWPORT + VECTOR PDF
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
            {groupInfo.note}
          </p>
        </div>

        {/* Drawing Sheets Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSheets.map((sheet) => {
            const styles = ACCENT_STYLES[sheet.accent];
            return (
              <article
                key={sheet.id}
                className={`group flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0d1524] transition duration-300 ${styles.borderHover} hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/50`}
              >
                {/* Sheet Thumbnail Preview */}
                <button
                  type="button"
                  onClick={() => onOpenSheet(sheet)}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-800 bg-white text-left focus:outline-none focus:ring-2 focus:ring-sky-400"
                  aria-label={`Inspect ${sheet.sheetNo} — ${sheet.title}`}
                >
                  <img
                    src={sheet.imagePath}
                    alt={`${sheet.sheetNo} — ${sheet.title}`}
                    loading="lazy"
                    className="h-full w-full object-contain p-1.5 transition duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Top overlay badges */}
                  <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="rounded bg-[#080d16]/90 px-2 py-0.5 font-mono-tech text-xs font-semibold text-white backdrop-blur-sm">
                      {sheet.sheetNo}
                    </span>
                    <span className="rounded bg-[#080d16]/85 px-2 py-0.5 font-mono-tech text-[10px] text-slate-200 backdrop-blur-sm">
                      {sheet.units}
                    </span>
                  </div>

                  {/* Hover inspect pill */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#080d16]/55 opacity-0 backdrop-blur-[1px] transition duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-md border border-sky-400/60 bg-[#080d16]/90 px-3.5 py-2 font-mono-tech text-xs font-semibold text-sky-200 shadow-lg">
                      <Maximize2 className="h-3.5 w-3.5 text-sky-400" />
                      Inspect Full Sheet
                    </span>
                  </div>
                </button>

                {/* Sheet Technical Info */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-medium ${styles.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                      {sheet.discipline}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-slate-500">
                      <Ruler className="h-3 w-3" />
                      {sheet.scale}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-white transition group-hover:text-sky-300">
                    {sheet.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {sheet.subtitle}
                  </p>

                  {/* Key Metrics Mini-Table */}
                  <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-lg border border-slate-800/80 bg-[#080d16]/75 p-2.5">
                    {sheet.keyMetrics.map((m) => (
                      <div key={m.label} className="min-w-0">
                        <div className="truncate font-mono-tech text-[9px] text-slate-500 uppercase">
                          {m.label}
                        </div>
                        <div className="truncate font-mono-tech text-[11px] font-semibold text-slate-200">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Footer Actions */}
                  <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenSheet(sheet)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition hover:text-sky-300"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Open CAD Viewer
                    </button>
                    <a
                      href={sheet.pdfPath}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 font-mono-tech text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                    >
                      <Download className="h-3 w-3 text-sky-400" />
                      PDF
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
