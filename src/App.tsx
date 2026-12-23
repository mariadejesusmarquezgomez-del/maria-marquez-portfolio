import { useState } from 'react';
import {
  DRAWING_SHEETS,
  DisciplineFilter,
  DrawingSheet,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PortfolioGallery } from './components/PortfolioGallery';
import { SheetLightbox } from './components/SheetLightbox';
import { BimToolsSection } from './components/BimToolsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ResumeCenter } from './components/ResumeCenter';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<DisciplineFilter>('all');
  const [selectedSheet, setSelectedSheet] = useState<DrawingSheet | null>(null);

  const visibleSheets =
    activeFilter === 'all'
      ? DRAWING_SHEETS
      : DRAWING_SHEETS.filter((s) => s.category === activeFilter);

  const handleFilterAndScroll = (filter: DisciplineFilter) => {
    setActiveFilter(filter);
    const el = document.getElementById('projects');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="cad-grid-bg min-h-screen text-slate-100">
      <Navbar />
      <main>
        <Hero onSelectDiscipline={setActiveFilter} />
        <PortfolioGallery
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onOpenSheet={setSelectedSheet}
        />
        <BimToolsSection />
        <ExperienceSection />
        <CapabilitiesSection />
        <ResumeCenter onFilterAndScroll={handleFilterAndScroll} />
      </main>
      <ContactFooter />

      <SheetLightbox
        sheet={selectedSheet}
        sheets={visibleSheets}
        onClose={() => setSelectedSheet(null)}
        onSelectSheet={setSelectedSheet}
      />
    </div>
  );
}
