import { useState } from 'react';
import { Compass, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Drawings', href: '#projects' },
  { label: 'BIM Assets', href: '#bim-tools' },
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Resumes', href: '#resumes' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sky-400/15 bg-[#080d16]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-sky-400/35 bg-sky-500/10 text-sky-400 transition group-hover:border-sky-400 group-hover:bg-sky-400/20">
            <Compass className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-wide text-slate-100 sm:text-base">
                MARÍA MÁRQUEZ
              </span>
              <span className="hidden rounded border border-sky-400/25 bg-sky-400/10 px-1.5 py-0.5 font-mono-tech text-[10px] text-sky-300 sm:inline-block">
                CAD·BIM·CIVIL
              </span>
            </div>
            <p className="font-mono-tech text-[11px] text-slate-400">
              HYDRAULIC ENGINEER // BAY AREA, CA
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-sky-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.portfolioPdfPath}
            download="Maria_Marquez_Technical_Portfolio.pdf"
            className="inline-flex items-center gap-2 rounded-md border border-sky-400/40 bg-sky-500/15 px-3.5 py-2 text-xs font-semibold tracking-wide text-sky-200 transition hover:border-sky-400 hover:bg-sky-500/25 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            Portfolio PDF
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-md border border-slate-700 bg-slate-900/70 p-2 text-slate-300 hover:border-sky-400/40 hover:text-sky-300 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0b1220] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded px-2 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-800/70 hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.portfolioPdfPath}
              download="Maria_Marquez_Technical_Portfolio.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-md border border-sky-400/40 bg-sky-500/15 px-4 py-2.5 text-xs font-semibold text-sky-200"
            >
              <Download className="h-4 w-4" />
              Download Complete 17-Page Portfolio PDF
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
