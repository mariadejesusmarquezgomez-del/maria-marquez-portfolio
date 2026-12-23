import { useEffect, useState, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Moon,
  RotateCcw,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  MapPin,
  Ruler,
  Languages,
} from 'lucide-react';
import { DrawingSheet } from '../data/portfolioData';

interface SheetLightboxProps {
  sheet: DrawingSheet | null;
  sheets: DrawingSheet[];
  onClose: () => void;
  onSelectSheet: (sheet: DrawingSheet) => void;
}

export function SheetLightbox({
  sheet,
  sheets,
  onClose,
  onSelectSheet,
}: SheetLightboxProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [darkBlueprint, setDarkBlueprint] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [sheet?.id]);

  useEffect(() => {
    if (!sheet) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      const idx = sheets.findIndex((s) => s.id === sheet.id);
      if (e.key === 'ArrowRight' && idx >= 0) {
        onSelectSheet(sheets[(idx + 1) % sheets.length]);
      }
      if (e.key === 'ArrowLeft' && idx >= 0) {
        onSelectSheet(sheets[(idx - 1 + sheets.length) % sheets.length]);
      }
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3.5, +(z + 0.35).toFixed(2)));
      if (e.key === '-') setZoom((z) => Math.max(1, +(z - 0.35).toFixed(2)));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sheet, sheets, onClose, onSelectSheet]);

  if (!sheet) return null;

  const currentIdx = sheets.findIndex((s) => s.id === sheet.id);
  const prevSheet = sheets[(currentIdx - 1 + sheets.length) % sheets.length];
  const nextSheet = sheets[(currentIdx + 1) % sheets.length];

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setZoom((prev) => {
      const next = Math.min(3.5, Math.max(1, +(prev + delta).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070e]/92 p-2 backdrop-blur-md sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${sheet.sheetNo} — ${sheet.title}`}
    >
      <div className="flex h-full max-h-[94vh] w-full max-w-[1440px] flex-col overflow-hidden rounded-xl border border-sky-400/30 bg-[#0a101d] shadow-2xl">
        {/* Top CAD Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#080d16] px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="rounded border border-sky-400/40 bg-sky-500/15 px-2.5 py-1 font-mono-tech text-xs font-bold text-sky-300">
              {sheet.sheetNo}
            </span>
            <div className="min-w-0">
              <h3 className="truncate font-display text-sm font-bold text-white sm:text-base">
                {sheet.title}
              </h3>
              <p className="hidden truncate font-mono-tech text-[11px] text-slate-400 sm:block">
                {sheet.projectGroup} · Sheet {currentIdx + 1} of {sheets.length}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Zoom Controls */}
            <div className="flex items-center rounded-md border border-slate-800 bg-slate-900/90 p-0.5">
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => {
                    const next = Math.max(1, +(z - 0.35).toFixed(2));
                    if (next === 1) setPan({ x: 0, y: 0 });
                    return next;
                  })
                }
                className="rounded p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
                title="Zoom Out (-)"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[46px] text-center font-mono-tech text-[11px] text-sky-300">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3.5, +(z + 0.35).toFixed(2)))}
                className="rounded p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
                title="Zoom In (+)"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                title="Reset View"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* CAD Invert Toggle */}
            <button
              type="button"
              onClick={() => setDarkBlueprint((d) => !d)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono-tech text-[11px] text-slate-200 hover:border-sky-400/50 hover:text-sky-300"
              title="Switch between original Paper Plot and Dark CAD Blueprint view"
            >
              {darkBlueprint ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                  <span className="hidden sm:inline">Paper Plot</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-sky-400" />
                  <span className="hidden sm:inline">Dark CAD</span>
                </>
              )}
            </button>

            {/* Prev / Next */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onSelectSheet(prevSheet)}
                className="rounded-md border border-slate-800 bg-slate-900 p-1.5 text-slate-300 hover:border-sky-400/40 hover:text-white"
                title="Previous Sheet (←)"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectSheet(nextSheet)}
                className="rounded-md border border-slate-800 bg-slate-900 p-1.5 text-slate-300 hover:border-sky-400/40 hover:text-white"
                title="Next Sheet (→)"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:border-rose-400/50 hover:text-rose-300"
              title="Close Viewer (Esc)"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Split: Interactive Drawing Canvas + Engineering Title Block Panel */}
        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
          {/* Interactive Drawing Canvas */}
          <div
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
            className={`relative flex min-h-[300px] items-center justify-center overflow-hidden select-none lg:col-span-8 ${
              darkBlueprint ? 'bg-[#09111f]' : 'bg-slate-200'
            } ${zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'}`}
            onDoubleClick={() =>
              zoom > 1 ? handleReset() : setZoom(2)
            }
          >
            <img
              src={sheet.imagePath}
              alt={`${sheet.sheetNo} — ${sheet.title}`}
              draggable={false}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              }}
              className={`max-h-full max-w-full object-contain p-3 transition-transform duration-100 ${
                darkBlueprint ? 'cad-blueprint-invert' : ''
              }`}
            />

            {/* Bottom hint bar */}
            <div className="pointer-events-none absolute bottom-3 left-3 rounded bg-[#080d16]/85 px-2.5 py-1 font-mono-tech text-[10px] text-slate-300 backdrop-blur-sm">
              Scroll or double-click to zoom · Drag to pan when zoomed · ← / → to browse sheets
            </div>
          </div>

          {/* Right Engineering Spec & Title Block Panel */}
          <aside className="flex min-h-0 flex-col border-t border-slate-800 bg-[#0b1322] lg:col-span-4 lg:border-t-0 lg:border-l">
            <div className="flex-1 overflow-y-auto p-5">
              <div className="flex flex-wrap gap-2">
                <span className="rounded border border-sky-400/35 bg-sky-500/15 px-2 py-0.5 font-mono-tech text-[10px] text-sky-300">
                  {sheet.software}
                </span>
                <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300">
                  {sheet.units}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {sheet.summary}
              </p>

              {/* Metadata Box */}
              <div className="mt-5 space-y-2 rounded-lg border border-slate-800 bg-[#080d16]/80 p-3.5 text-xs">
                <div className="flex items-start gap-2 text-slate-300">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span>{sheet.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Ruler className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span>Scale: {sheet.scale}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Languages className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span>Sheet Language: {sheet.language}</span>
                </div>
              </div>

              {/* Key Extracted Metrics */}
              <div className="mt-5">
                <h4 className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Extracted Schedule &amp; Design Data
                </h4>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                  {sheet.keyMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-center justify-between rounded border border-slate-800 bg-[#0d1628] px-3 py-2"
                    >
                      <span className="font-mono-tech text-[11px] text-slate-400">
                        {m.label}
                      </span>
                      <span className="font-mono-tech text-xs font-semibold text-sky-300">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Highlights */}
              <div className="mt-5">
                <h4 className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Technical Detailing Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {sheet.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Standards */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {sheet.standards.map((std) => (
                  <span
                    key={std}
                    className="rounded border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>

            {/* Pinned Actions */}
            <div className="flex shrink-0 flex-col gap-2 border-t border-slate-800 bg-[#080d16]/95 p-4">
              <a
                href={sheet.pdfPath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open Original Vector PDF
              </a>
              <a
                href={sheet.pdfPath}
                download={`${sheet.sheetNo}_${sheet.id}.pdf`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
              >
                <Download className="h-3.5 w-3.5 text-sky-400" />
                Download Sheet PDF ({sheet.sheetNo})
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
