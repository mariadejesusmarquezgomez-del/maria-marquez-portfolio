export type DisciplineFilter =
  | 'all'
  | 'revit-structural'
  | 'revit-plumbing'
  | 'autocad'
  | 'civil-3d';

export interface DrawingSheet {
  id: string;
  sheetNo: string;
  pageNumber: string;
  title: string;
  subtitle: string;
  category: Exclude<DisciplineFilter, 'all'>;
  categoryLabel: string;
  discipline: string;
  software: string;
  units: 'Imperial' | 'Metric';
  language: 'English' | 'Spanish (Original Title Block)';
  scale: string;
  location: string;
  projectGroup: string;
  accent: 'sky' | 'emerald' | 'rose' | 'teal' | 'indigo';
  pdfPath: string;
  imagePath: string;
  summary: string;
  highlights: string[];
  standards: string[];
  keyMetrics: { label: string; value: string }[];
}

export interface RoleResume {
  id: string;
  roleTitle: string;
  shortLabel: string;
  tagline: string;
  fileFormat: 'PDF' | 'DOCX';
  filePath: string;
  downloadName: string;
  accent: 'sky' | 'emerald' | 'rose' | 'indigo' | 'amber';
  focusAreas: string[];
  recommendedFilter: DisciplineFilter;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  tag: string;
  accent: 'sky' | 'emerald' | 'amber' | 'indigo';
  bullets: string[];
  tools: string[];
}

export const PROFILE = {
  fullName: 'María de Jesús Márquez Gómez',
  displayName: 'María Márquez Gómez',
  monogram: 'MMG',
  headline: 'Hydraulic Engineer & Multi-Discipline CAD / BIM Designer',
  subheadline:
    'B.S. in Hydraulic Engineering (CUJAE) with 3+ years of international AEC experience translating hydrological calculations, field data, and 2D drawings into coordinated 3D Revit BIM models, Civil 3D infrastructure deliverables, fire protection layouts, and solar PV feasibility designs.',
  location: 'San Francisco Bay Area, CA',
  email: 'mariadejesusmarquezgomez@gmail.com',
  linkedin: 'https://www.linkedin.com/in/maria-de-jesus-marquez-gomez-bim',
  portfolioPdfPath: './pdfs/portfolio-complete.pdf',
  languages: ['Spanish (Native)', 'English (Fluent)'],
  standardsSummary: 'Imperial & Metric · ACI 318-19 · IBC · NDS · IPC / CPC · NC-250',
};

export const HERO_RENDERS = [
  {
    id: 'structural-3d',
    label: 'Revit Structural 3D',
    sheetTag: 'MODEL // STRUCTURAL_HOUSE.RVT',
    caption: '3-Story Wood Framing & Concrete Foundation BIM Model (Imperial)',
    image: './images/cover-structural-3d.jpg',
    scale: 'ISOMETRIC NTS',
  },
  {
    id: 'arch-elevation',
    label: 'Architectural Elevation',
    sheetTag: 'MODEL // ARCHITECTURAL_HOUSE.RVT',
    caption: 'Multi-Unit Residential Exterior Architectural Elevation (Revit)',
    image: './images/cover-arch-elevation.jpg',
    scale: 'ELEVATION 1/8" = 1\'-0"',
  },
  {
    id: 'civil-section',
    label: 'Civil 3D Section',
    sheetTag: 'CIVIL 3D // VIAL CABAÑAS',
    caption: '51.70 m ROW Dual-Carriageway Typical Section & Subdrain Corridor',
    image: './images/cover-civil-section.jpg',
    scale: 'CORRIDOR METRIC',
  },
];

export const KPI_STATS = [
  { value: '3+ Yrs', label: 'International AEC Experience', detail: 'US · Spain · Brazil · Uruguay · Cuba' },
  { value: '15+', label: 'Civil 3D Infrastructure Projects', detail: 'Stormwater networks & culverts' },
  { value: '10+', label: 'Fire Protection Systems', detail: 'Hydraulic suppression & life safety' },
  { value: '5', label: 'Revit CAD-to-BIM Renovations', detail: 'Structural & Plumbing (ES & BR)' },
  { value: '5+ / Day', label: 'Solar PV Feasibility Audits', detail: 'Iberdrola residential & commercial' },
  { value: '14 Sheets', label: 'Documented Drawing Portfolio', detail: 'Imperial & Metric standards' },
];

export const DISCIPLINE_TABS: {
  id: DisciplineFilter;
  label: string;
  count: number;
  software: string;
}[] = [
  { id: 'all', label: 'All Drawing Sheets', count: 14, software: 'Full Set' },
  { id: 'revit-structural', label: 'Revit Structural', count: 3, software: 'Revit BIM' },
  { id: 'revit-plumbing', label: 'Revit MEP Plumbing', count: 3, software: 'Revit MEP' },
  { id: 'autocad', label: 'Fire Protection & Hydraulics', count: 3, software: 'AutoCAD 2D/3D' },
  { id: 'civil-3d', label: 'Civil 3D Infrastructure', count: 5, software: 'Civil 3D' },
];

export const DRAWING_SHEETS: DrawingSheet[] = [
  // 01. REVIT STRUCTURAL
  {
    id: 's101',
    sheetNo: 'S101',
    pageNumber: '01',
    title: 'Structural Foundation Plan',
    subtitle: 'Full Building Grid, Footings, Stem Walls, 3D Rebar Isometric & BIM Schedules',
    category: 'revit-structural',
    categoryLabel: 'Revit Structural',
    discipline: 'Structural BIM',
    software: 'Autodesk Revit (Structural)',
    units: 'Imperial',
    language: 'English',
    scale: '3/32" = 1\'-0"',
    location: 'Multi-Discipline Residential BIM Project (Demonstration)',
    projectGroup: '01. Revit BIM — Structural & MEP Plumbing',
    accent: 'sky',
    pdfPath: './pdfs/s101-foundation-plan.pdf',
    imagePath: './sheets/s101-foundation-plan.png',
    summary:
      'Complete foundation layout spanning grids A–F and 1–12 (60\'-0" × 52\'-6"), coordinating isolated spread footings, continuous wall footings, 6" concrete stem walls, and concrete columns with live Revit quantity takeoff schedules and a 3D rebar isometric.',
    highlights: [
      'Dimensioned structural grid system (A–F, 1–12) with B.O.S (-1\'-0") and B.O.C (0\'-0") elevation datums',
      'Cross-referenced detail callouts linking directly to Sheet S501 (Sections 2 & 3)',
      'Automated Revit Footing, Foundation Wall, and Concrete Column schedules with live volume takeoffs',
      '3D Foundations & Rebar Isometric demonstrating full reinforcement coordination',
    ],
    standards: ['Imperial Units', 'ACI 318-19', 'IBC'],
    keyMetrics: [
      { label: 'Footings Total', value: '141 (865.45 CF)' },
      { label: 'Concrete Columns', value: '64 (1,147.58 CF)' },
      { label: '6" Stem Walls', value: '75 (777.46 CF)' },
    ],
  },
  {
    id: 's201',
    sheetNo: 'S201',
    pageNumber: '02',
    title: 'Wood Framing Elevation',
    subtitle: '3-Story Timber Structure, Glulam Posts, Roof Trusses & General Framing Notes',
    category: 'revit-structural',
    categoryLabel: 'Revit Structural',
    discipline: 'Structural BIM',
    software: 'Autodesk Revit (Structural)',
    units: 'Imperial',
    language: 'English',
    scale: '3/32" = 1\'-0"',
    location: 'Multi-Discipline Residential BIM Project (Demonstration)',
    projectGroup: '01. Revit BIM — Structural & MEP Plumbing',
    accent: 'sky',
    pdfPath: './pdfs/s201-wood-framing.pdf',
    imagePath: './sheets/s201-wood-framing.png',
    summary:
      'West/South wood framing elevation and 3D structural framing isometric for a 3-story residential building (36\'-0" roof elevation, 59\'-0" span), reflecting California Type V wood-framed construction terminology and NDS lumber specifications.',
    highlights: [
      'Douglas Fir-Larch (DF-L) No. 2 or better framing: 2×6 studs @ 16" O.C. with double top plates & PT sill plates',
      '6×6 timber floor beams @ 24" O.C., 6-3/4" × 6-3/4" Architectural Grade Glulam posts (24F-V4 DF/DF)',
      'Pre-engineered wood roof trusses (2×4 chords & webs) @ 24" O.C. with shop-drawing review notes',
      'Full 3D Typical Framing view synced with concrete stem-wall foundation from Sheet S101',
    ],
    standards: ['Imperial Units', 'NDS Wood Framing', 'IBC Type V'],
    keyMetrics: [
      { label: 'Building Height', value: '36\'-0" (3 Levels)' },
      { label: 'Wall Framing', value: '2×6 @ 16" O.C.' },
      { label: 'Roof Trusses', value: 'Pre-Eng @ 24" O.C.' },
    ],
  },
  {
    id: 's501',
    sheetNo: 'S501',
    pageNumber: '03',
    title: 'Typical Column & Footing Details',
    subtitle: 'Seismic Concrete Rebar Detailing, Cross-Sections, 3D Cage & Rebar Schedule',
    category: 'revit-structural',
    categoryLabel: 'Revit Structural',
    discipline: 'Structural BIM',
    software: 'Autodesk Revit (Structural)',
    units: 'Imperial',
    language: 'English',
    scale: '3/8" & 1/2" = 1\'-0"',
    location: 'Multi-Discipline Residential BIM Project (Demonstration)',
    projectGroup: '01. Revit BIM — Structural & MEP Plumbing',
    accent: 'sky',
    pdfPath: './pdfs/s501-column-footing-details.pdf',
    imagePath: './sheets/s501-column-footing-details.png',
    summary:
      'Detailed reinforced concrete column and spread footing construction sheet combining 2D elevation, footing mat plan, column cross-section, 3D rebar cage view, ACI 318-19 seismic confinement notes, and an automated Revit Rebar Schedule.',
    highlights: [
      'Column reinforcement: (6) #8 vertical bars with (19) #4 seismic ties @ 4" O.C. and 135° seismic hooks (6db / 3" min)',
      'Footing mat: 2\'-2" × 3\'-0" × 1\'-0" spread footing with (5) #5 & (7) #5 @ 5" O.C. bottom mat & 3" earth cover',
      'Material specs: Normal weight concrete f\'c = 4,000 PSI; ASTM A706 Grade 60 (fy = 60,000 PSI) seismic steel',
      'Automated Rebar Schedule per Column listing bar shapes (00, T1, 17A), diameters, lengths, quantities & steel volume',
    ],
    standards: ['ACI 318-19', 'ASTM A706 Gr. 60', 'Seismic Detailing'],
    keyMetrics: [
      { label: 'Bars / Column', value: '37 Bars' },
      { label: 'Total Bar Length', value: '188\'-4"' },
      { label: 'Rebar Volume', value: '763.24 in³' },
    ],
  },

  // 02. REVIT MEP PLUMBING
  {
    id: 'p101',
    sheetNo: 'P101',
    pageNumber: '04',
    title: 'Sanitary & Vent Plan & Isometric',
    subtitle: 'Level 3 Wet-Core DWV Routing, Pipe Slopes, Roof Vents & Fixture Schedules',
    category: 'revit-plumbing',
    categoryLabel: 'Revit MEP Plumbing',
    discipline: 'MEP / Plumbing BIM',
    software: 'Autodesk Revit (MEP)',
    units: 'Imperial',
    language: 'English',
    scale: '3/16" = 1\'-0"',
    location: 'Multi-Discipline Residential BIM Project (Demonstration)',
    projectGroup: '01. Revit BIM — Structural & MEP Plumbing',
    accent: 'emerald',
    pdfPath: './pdfs/p101-sanitary-vent.pdf',
    imagePath: './sheets/p101-sanitary-vent.png',
    summary:
      'Coordinated Sanitary Drainage and Vent (DWV) floor plan and 3D isometric for a multi-room residential wet core (Bath 1, Bath 2, Kitchen 1, Laundry Room), featuring color-coded pipe systems, 1/4"/ft slopes, cleanouts, and fixture/equipment schedules.',
    highlights: [
      'Above-grade PVC Schedule 40 DWV piping with 2", 3", and 4" sanitary mains sloped at 1/4" per foot',
      'Dedicated 1-1/4", 2", and 4" vent stacks routed to roof with color-coded system differentiation (Sanitary vs. Vent)',
      'Indirect waste floor drain (FD-1 w/ 2" P-Trap) serving 75-gallon water heater pan & T&P relief',
      'Complete Plumbing Fixtures Schedule (BT, FD, LAV, KS, WM, WC) and Equipment Schedule (WH-1)',
    ],
    standards: ['IPC / CPC', 'PVC Sch. 40 DWV', '1/4"/ft Slope'],
    keyMetrics: [
      { label: 'Sanitary Mains', value: '2" – 4" @ 1/4"/ft' },
      { label: 'Vent Risers', value: '1-1/4" – 4" VTR' },
      { label: 'Water Heater', value: '75 Gallon (WH-1)' },
    ],
  },
  {
    id: 'p102',
    sheetNo: 'P102',
    pageNumber: '05',
    title: 'Domestic Cold & Hot Water (DCW & DHW)',
    subtitle: 'Pressurized Potable Water Distribution Plan, 3D Isometric & Valve Schedules',
    category: 'revit-plumbing',
    categoryLabel: 'Revit MEP Plumbing',
    discipline: 'MEP / Plumbing BIM',
    software: 'Autodesk Revit (MEP)',
    units: 'Imperial',
    language: 'English',
    scale: '3/16" = 1\'-0"',
    location: 'Multi-Discipline Residential BIM Project (Demonstration)',
    projectGroup: '01. Revit BIM — Structural & MEP Plumbing',
    accent: 'emerald',
    pdfPath: './pdfs/p102-dcw-dhw.pdf',
    imagePath: './sheets/p102-dcw-dhw.png',
    summary:
      'Domestic Cold Water (DCW) and Domestic Hot Water (DHW) plan view and coordinated 3D isometric distribution diagram across Level 3 wet areas, detailing pipe sizing, thermal expansion protection, and branch isolation valves.',
    highlights: [
      'Type L Copper (or PEX-A) distribution with 1" risers/mains stepping down to 3/4" sub-mains and 1/2" fixture drops',
      'Color-coded DCW (blue) and insulated DHW (red) 3D isometric confirming clash-free vertical and horizontal clearances',
      '1" isolation ball valves (BV-1, BV-2) at water heater and branch connections plus 4.4-gallon expansion tank (ET-1)',
      'Linked Mechanical Equipment Schedule and Pipe Accessory Schedule extracted directly from the Revit model',
    ],
    standards: ['IPC / CPC', 'Type L Copper / PEX-A', 'DHW Insulation'],
    keyMetrics: [
      { label: 'Pipe Sizes', value: '1/2", 3/4", 1"' },
      { label: 'Expansion Tank', value: '4.4 Gal (ET-1)' },
      { label: 'Isolation Valves', value: '1" Ball Valves' },
    ],
  },
  {
    id: 'p601',
    sheetNo: 'P601',
    pageNumber: '06',
    title: 'Plumbing Isometric & Pipe Schedules',
    subtitle: 'Integrated 4-System 3D MEP Coordination View & Automated Quantity Takeoffs',
    category: 'revit-plumbing',
    categoryLabel: 'Revit MEP Plumbing',
    discipline: 'MEP / Plumbing BIM',
    software: 'Autodesk Revit (MEP)',
    units: 'Imperial',
    language: 'English',
    scale: 'As Noted (NTS 3D)',
    location: 'Multi-Discipline Residential BIM Project (Demonstration)',
    projectGroup: '01. Revit BIM — Structural & MEP Plumbing',
    accent: 'emerald',
    pdfPath: './pdfs/p601-plumbing-isometric-schedules.pdf',
    imagePath: './sheets/p601-plumbing-isometric-schedules.png',
    summary:
      'Master plumbing coordination sheet uniting DCW, DHW, Sanitary, and Vent systems into a single clash-free 3D isometric alongside the upper-level plan and an itemized Revit Pipe Schedule for material procurement and cost estimation.',
    highlights: [
      'All four plumbing systems (DCW, DHW, SAN, VENT) overlaid in one clear 3D isometric verifying zero pipe collisions',
      'Automated BIM Pipe Schedule broken down by pipe material, nominal diameter, segment count, total length, and system',
      'Copper Type L totals: 425\'-6" across 100 pipe segments (1/2" & 1" DCW/DHW)',
      'PVC Schedule 40 DWV totals: 245\'-2" across 75 pipe segments (1-1/2" to 4" Sanitary & Vent)',
    ],
    standards: ['Revit BIM Takeoffs', '4-System Coordination', 'Imperial'],
    keyMetrics: [
      { label: 'Copper Type L', value: '425\'-6" (100 pcs)' },
      { label: 'PVC Sch. 40 DWV', value: '245\'-2" (75 pcs)' },
      { label: 'Systems Coordinated', value: '4 MEP Systems' },
    ],
  },

  // 03. AUTOCAD 2D & 3D — FIRE PROTECTION & HYDRAULIC DETAILS
  {
    id: 'fp-01',
    sheetNo: 'FP-01',
    pageNumber: '07',
    title: 'Fire Protection System — Plan & Isometric',
    subtitle: 'Colegio San José (Fundación Saphia) — Suppression Piping, Pump & Life Safety',
    category: 'autocad',
    categoryLabel: 'AutoCAD Fire & Hydraulics',
    discipline: 'Fire Protection & Life Safety',
    software: 'AutoCAD 2D / 3D',
    units: 'Metric',
    language: 'English',
    scale: '1:100',
    location: 'Canelones, Uruguay (HIDRACO — Real-World Project)',
    projectGroup: '02. AutoCAD 2D & 3D — Fire Protection & Hydraulic Details',
    accent: 'rose',
    pdfPath: './pdfs/acad-01-fire-protection.pdf',
    imagePath: './sheets/acad-01-fire-protection.png',
    summary:
      'Production fire protection and life-safety sheet drafted for Colegio San José (Fundación Saphia, Canelones, Uruguay), integrating site location, architectural floor plan, hydraulic suppression network, life-safety devices, and 3D piping isometric.',
    highlights: [
      'Hydraulic suppression loop: underground HDPE Ø 63 mm piping transitioning to above-ground Galvanized Steel Ø 2"–2-1/2" with 0.20 m code clearance',
      'Fire pump assembly rated at 300 l.p.m / 52 m.c.a backed by an 8 m³ dedicated fire water storage tank',
      'Two Type-2 45 mm fire hose cabinets (BIE 1 & BIE 2) with full 3D isometric pipe-length takeoff (57.65 m HDPE + steel risers)',
      'Complete life-safety layout: ABC (4 & 8 kg) and CO₂ extinguishers, smoke/heat detectors, emergency luminaires & photoluminescent egress signage',
    ],
    standards: ['Metric Units', 'Uruguay Cat. E-1', 'HIDRACO Standards'],
    keyMetrics: [
      { label: 'Fire Pump Rating', value: '300 lpm / 52 mca' },
      { label: 'Reserve Tank', value: '8 m³ Storage' },
      { label: 'Main Piping', value: 'HDPE Ø63 & GS 2.5"' },
    ],
  },
  {
    id: 'hyd-01',
    sheetNo: 'HYD-01',
    pageNumber: '08',
    title: 'Accessible Curb Inlet Drain Plan',
    subtitle: 'Tragante Gatera Registrable (Endaben) — Structural Rebar & Concrete Details',
    category: 'autocad',
    categoryLabel: 'AutoCAD Fire & Hydraulics',
    discipline: 'Hydraulic Infrastructure',
    software: 'AutoCAD 2D',
    units: 'Metric',
    language: 'Spanish (Original Title Block)',
    scale: '1:10 & 1:50',
    location: 'Havana, Cuba (EPOT — Real-World Project)',
    projectGroup: '02. AutoCAD 2D & 3D — Fire Protection & Hydraulic Details',
    accent: 'teal',
    pdfPath: './pdfs/acad-02-curb-inlet-endaben.pdf',
    imagePath: './sheets/acad-02-curb-inlet-endaben.png',
    summary:
      'Constructive detail sheet designed and drafted at EPOT for an accessible stormwater curb inlet chamber (Tragante Gatera Registrable) connecting Ø 400 mm storm conduits and subdrain filter packages, complete with rebar bending schedule and concrete mix specs.',
    highlights: [
      'Detailed plan view (1.50 × 1.00 m chamber with Irving grating), orthogonal Sections 1-1 & 2-2, and Ø 400 mm conduit bedding detail',
      'Reinforced concrete inspection cover slab layout with bar marks (301–304, 401) and complete Steel Rebar Schedule (20.10 kg G-40 steel)',
      'Concrete specifications: R\'bk = 25 MPa, W/C ≤ 0.50, min. cement 300 kg/m³, max aggregate 19 mm, medium aggressiveness',
      'Dry-jointed masonry block interface specified at subdrain discharge wall for unrestricted groundwater inflow',
    ],
    standards: ['NC-250:2005', 'NC-482:2006', 'NC-293:05'],
    keyMetrics: [
      { label: 'Storm Conduit', value: 'Ø 400 mm' },
      { label: 'Concrete Strength', value: 'R\'bk = 25 MPa' },
      { label: 'Reinforcing Steel', value: '20.10 kg (G-40)' },
    ],
  },
  {
    id: 'hyd-02',
    sheetNo: 'HYD-02',
    pageNumber: '09',
    title: 'Free-Discharge Curb Inlet Detail',
    subtitle: 'Detalle de Gatera con Descarga Libre — Curb, Gutter & Slope Discharge Structure',
    category: 'autocad',
    categoryLabel: 'AutoCAD Fire & Hydraulics',
    discipline: 'Hydraulic Infrastructure',
    software: 'AutoCAD 2D',
    units: 'Metric',
    language: 'Spanish (Original Title Block)',
    scale: '1:8, 1:10 & 1:20',
    location: 'San Nicolás de Bari, Mayabeque, Cuba (EPOT — Real-World Project)',
    projectGroup: '02. AutoCAD 2D & 3D — Fire Protection & Hydraulic Details',
    accent: 'teal',
    pdfPath: './pdfs/acad-03-curb-inlet-free-discharge.pdf',
    imagePath: './sheets/acad-03-curb-inlet-free-discharge.png',
    summary:
      'Hydraulic detail sheet for a free-discharge roadside curb inlet engineered for Avenues 35, 37, 39, 41 & 41-A in San Nicolás de Bari, detailing pavement/gutter transition, Irving steel grating, embankment discharge, and Cuban concrete durability codes.',
    highlights: [
      'Plan view (1:20), Longitudinal Section 2-2 (1:10), and Transverse Section 1-1 (1:8) with precise invert and slope callouts',
      '0.57 m clear Irving grating opening seamlessly integrated between sidewalk (acera), curb (contén), and gutter (cuneta)',
      'Direct free-discharge chute into compacted fill embankment and roadside drainage ditch (28% approach slope)',
      'Full durability specifications per NC 120:2014 (fc = 20 MPa structural concrete / 15 MPa simple concrete, P-350 cement)',
    ],
    standards: ['NC 120:2014', 'NC-250:2005', 'Metric Units'],
    keyMetrics: [
      { label: 'Grating Width', value: '0.57 m (Irving)' },
      { label: 'Channel Concrete', value: 'fc = 20 MPa' },
      { label: 'Detail Scales', value: '1:8 · 1:10 · 1:20' },
    ],
  },

  // 04. AUTOCAD CIVIL 3D — ROADWAY & STORMWATER DRAINAGE
  {
    id: 'c-01',
    sheetNo: 'C-01',
    pageNumber: '10',
    title: 'Typical Roadway Cross-Sections',
    subtitle: 'ZEDM Mariel Sector A9 — Vial Cabañas (51.70 m) & Vial Bellamar (38.70 m)',
    category: 'civil-3d',
    categoryLabel: 'Civil 3D Infrastructure',
    discipline: 'Civil 3D / Roadway & Drainage',
    software: 'AutoCAD Civil 3D & Subassembly Composer',
    units: 'Metric',
    language: 'Spanish (Original Title Block)',
    scale: 'Typical Sections (Metric)',
    location: 'ZEDM Mariel, Sector A9, Artemisa, Cuba (EPOT)',
    projectGroup: '03. AutoCAD Civil 3D — Roadway & Stormwater Infrastructure',
    accent: 'indigo',
    pdfPath: './pdfs/civil3d-01-typical-section.pdf',
    imagePath: './sheets/civil3d-01-typical-section.png',
    summary:
      'Typical roadway assemblies developed in Civil 3D and Subassembly Composer for the Mariel Special Development Zone (ZEDM Sector A9), defining full pavement structure, medians, sidewalks, utility corridors, cut/fill daylight slopes, and longitudinal subdrains.',
    highlights: [
      'Vial Cabañas (51.70 m total ROW): dual 10.50 m carriageways, 3.35 m central median, curbs, sidewalks, 10.00 m green/utility strips & twin subdrains',
      'Vial Bellamar (38.70 m total ROW): dual 7.00 m carriageways, 2.00 m median, 2% roadway crown & 1.5:1 / 2:1 embankment slopes',
      'Subbase/subgrade elevation offsets and variable-depth longitudinal subdrains integrated into the Civil 3D corridor assembly',
      'Official EPOT / ZEDM Mariel construction-set sheet authored by Ing. María de Jesús Márquez',
    ],
    standards: ['Civil 3D Corridors', 'Subassembly Composer', 'ZEDM Mariel'],
    keyMetrics: [
      { label: 'Vial Cabañas ROW', value: '51.70 m' },
      { label: 'Vial Bellamar ROW', value: '38.70 m' },
      { label: 'Pavement Crown', value: '2% Cross-Slope' },
    ],
  },
  {
    id: 'c-02',
    sheetNo: 'C-02',
    pageNumber: '11',
    title: 'Drainage, Intersection & Culvert Plan',
    subtitle: 'Stormwater Pipe Network, Inlets (TGR), Subdrains (RS) & Elevation Schedules',
    category: 'civil-3d',
    categoryLabel: 'Civil 3D Infrastructure',
    discipline: 'Civil 3D / Stormwater Drainage',
    software: 'AutoCAD Civil 3D',
    units: 'Metric',
    language: 'Spanish (Original Title Block)',
    scale: 'Plan View (Metric)',
    location: 'ZEDM Mariel, Sector A9 — Vial Cabañas & Vial Bellamar (EPOT)',
    projectGroup: '03. AutoCAD Civil 3D — Roadway & Stormwater Infrastructure',
    accent: 'indigo',
    pdfPath: './pdfs/civil3d-02-drainage-plan.pdf',
    imagePath: './sheets/civil3d-02-drainage-plan.png',
    summary:
      'Master intersection stormwater drainage plan for Vial Cabañas, Vial Bellamar, and connecting ramps (Ramales 1–4), coordinating curb inlets, buried HDPE conduits, subdrain chambers, box culvert crossing, and tabulated rim/invert elevations.',
    highlights: [
      'Complete intersection drainage network with numbered curb inlets (TGR 1–35), subdrain chambers (RS 5–8), and Ø 400–500 mm PEAD conduits',
      'Major hydraulic crossing at Est. 179+6.97 (Vial Cabañas): single-row 1.0 × 1.0 m precast box culvert',
      'Table No. 1 (Inlets): Station, side, design grade, grate elevation, and inlet/outlet invert elevations across 15+ structures',
      'Table No. 2 (Subdrains): Reconciliation of retained vs. relocated subdrain registers affected by the intersection geometry',
    ],
    standards: ['Civil 3D Pipe Networks', 'H&H Stormwater Design', 'Metric'],
    keyMetrics: [
      { label: 'Drainage Pipes', value: 'Ø 400–500 mm PEAD' },
      { label: 'Box Culvert', value: '1.0 × 1.0 m (179+6.97)' },
      { label: 'Tracked Structures', value: '20+ Inlets & Subdrains' },
    ],
  },
  {
    id: 'c-03',
    sheetNo: 'C-03',
    pageNumber: '12',
    title: 'Roadway Longitudinal Profiles',
    subtitle: 'Vial Cabañas & Ramal 1 — Vertical Alignment, Culvert Crossing & Data Bands',
    category: 'civil-3d',
    categoryLabel: 'Civil 3D Infrastructure',
    discipline: 'Civil 3D / Roadway Profiles',
    software: 'AutoCAD Civil 3D',
    units: 'Metric',
    language: 'Spanish (Original Title Block)',
    scale: 'H 1:500 / V 1:50',
    location: 'ZEDM Mariel, Sector A9 — Vial Cabañas & Ramal 1 (EPOT)',
    projectGroup: '03. AutoCAD Civil 3D — Roadway & Stormwater Infrastructure',
    accent: 'indigo',
    pdfPath: './pdfs/civil3d-03-longitudinal-profile.pdf',
    imagePath: './sheets/civil3d-03-longitudinal-profile.png',
    summary:
      'Longitudinal profiles for Vial Cabañas (Est. 178+0.00 to 196+0.00) and Ramp 1 (Ramal 1), pairing existing natural terrain against finished design grade with vertical curves, intersection elevation control, culvert invert clearance, and configured Civil 3D profile bands.',
    highlights: [
      '10:1 vertical exaggeration (EH 1:500 / EV 1:50) clearly displaying cut/fill depth, vertical geometry, and drainage cover',
      'Key control callouts: Vial Bellamar intersection at Est. 185+2.86 (COTA 32.93) and box culvert at Est. 179+6.97 (Inv. 31.25)',
      'Ramal 1 vertical curve design (PVI 2+3.81, Elev. 33.81, K = 19.29, L = 19.61 m / 14.80 m tangents)',
      'Fully configured Civil 3D data bands: Stations, Horizontal Geometry, Design Grade, Terrain, Fill, Cut, Vertical Curves & Slopes',
    ],
    standards: ['Civil 3D Profiles', 'Data Bands', 'H 1:500 / V 1:50'],
    keyMetrics: [
      { label: 'Profile Scale', value: 'H 1:500 / V 1:50' },
      { label: 'Intersection Cota', value: '32.93 m (185+2.86)' },
      { label: 'Culvert Invert', value: '31.25 m (179+6.97)' },
    ],
  },
  {
    id: 'c-04',
    sheetNo: 'C-04',
    pageNumber: '13',
    title: 'Roadway & Drainage Cross-Sections',
    subtitle: 'Station Cross-Sections & Automated Cut / Fill Earthwork Volume Tables',
    category: 'civil-3d',
    categoryLabel: 'Civil 3D Infrastructure',
    discipline: 'Civil 3D / Earthwork & Sections',
    software: 'AutoCAD Civil 3D',
    units: 'Metric',
    language: 'Spanish (Original Title Block)',
    scale: 'Cross-Sections (Metric)',
    location: 'ZEDM Mariel, Sector A9 — Vial Bellamar, Ramal 1 & Ramal 4 (EPOT)',
    projectGroup: '03. AutoCAD Civil 3D — Roadway & Stormwater Infrastructure',
    accent: 'indigo',
    pdfPath: './pdfs/civil3d-04-cross-sections.pdf',
    imagePath: './sheets/civil3d-04-cross-sections.png',
    summary:
      'Sequential corridor cross-sections along Vial Bellamar (Est. 108+0.00 to 122+0.00) and Ramal 1 (Est. 0+0.00 to 4+3.22), showing existing terrain vs. proposed roadway earthwork, pipe/subdrain inverts, and automated Civil 3D Area & Volume tables.',
    highlights: [
      'Cross-sections annotated with centerline elevation (CR), existing terrain (CT), lateral slopes, and drainage pipe inverts',
      'Automated Civil 3D Earthwork Volume Tables (Área Terraplén/Excavación & Cumulative Fill/Cut Volumes) for 3 alignments',
      'Vial Bellamar earthwork summary: 4,045.88 m³ cumulative embankment fill and 370.10 m³ cumulative excavation',
      'Ramal 4 (970.59 m³ fill) and Ramal 1 (286.63 m³ fill) tabulated for construction grading and cost control',
    ],
    standards: ['Civil 3D Sample Lines', 'Cut/Fill Takeoffs', 'Metric'],
    keyMetrics: [
      { label: 'Vial Bellamar Fill', value: '4,045.88 m³' },
      { label: 'Vial Bellamar Cut', value: '370.10 m³' },
      { label: 'Ramps 1 & 4 Fill', value: '1,257.22 m³' },
    ],
  },
  {
    id: 'c-05',
    sheetNo: 'C-05',
    pageNumber: '14',
    title: 'Box Culvert & Headwall Structure Details',
    subtitle: 'Obra de Fábrica Est. 179+6.97 — 41.29 m Precast Culvert, Aprons & Takeoff Table',
    category: 'civil-3d',
    categoryLabel: 'Civil 3D Infrastructure',
    discipline: 'Civil 3D / Hydraulic Structures',
    software: 'AutoCAD Civil 3D & AutoCAD',
    units: 'Metric',
    language: 'Spanish (Original Title Block)',
    scale: '1:100, 1:50 & 1:20',
    location: 'ZEDM Mariel, Sector A9 — Intersección Vial Cabañas – Ramal 1 (EPOT)',
    projectGroup: '03. AutoCAD Civil 3D — Roadway & Stormwater Infrastructure',
    accent: 'indigo',
    pdfPath: './pdfs/civil3d-05-culvert-details.pdf',
    imagePath: './sheets/civil3d-05-culvert-details.png',
    summary:
      'Complete structural and hydraulic detail sheet for a 41.29 m roadway box culvert crossing beneath Vial Cabañas and Ramal 1, combining longitudinal culvert profile, inlet/outlet headwall plans and elevations, riprap scour protection, coordinate stakeout, and full bill of quantities.',
    highlights: [
      '61 precast 1.00 × 1.00 m concrete box culvert units spanning 41.29 m at 1% longitudinal slope (Inlet Inv. 31.43 → Outlet Inv. 30.96)',
      'Inlet and outlet concrete wingwalls, aprons (losa de entrada/salida), and hand-placed riprap (40–50 cm / 250–350 mm rock) scour protection',
      'Survey Coordinate Stakeout Table (X, Y, Z for Inlet, Axis, and Outlet) plus 14-item Construction Quantity Takeoff Table',
      'High-durability marine-zone concrete specs: R\'bk = 30 MPa, W/C ≤ 0.45, min. cement 325 kg/m³ per NC 120:2014',
    ],
    standards: ['NC 120:2014', 'R\'bk = 30 MPa', 'Coordinate Stakeout'],
    keyMetrics: [
      { label: 'Precast Units', value: '61 × (1.0×1.0 m)' },
      { label: 'Total Length', value: '41.29 m @ 1%' },
      { label: 'Trench Excavation', value: '1,183.00 m³' },
    ],
  },
];

export const BIM_TOOLS_ASSETS = {
  models: [
    {
      name: 'ARCHITECTURAL HOUSE.rvt',
      size: '52.1 MB',
      discipline: 'Architectural BIM',
      description: '3-story multi-unit residential architectural host model with levels, grids, balconies, roof geometry, and room partitions.',
    },
    {
      name: 'STRUCTURAL_HOUSE.rvt',
      size: '22.1 MB',
      discipline: 'Structural BIM',
      description: 'Linked structural model containing concrete spread/continuous footings, stem walls, columns, 3D rebar cages, and full wood framing.',
    },
    {
      name: 'PLUMBING HOUSE.rvt',
      size: '11.5 MB',
      discipline: 'MEP Plumbing BIM',
      description: 'Coordinated 4-system plumbing model (DCW, DHW, Sanitary DWV, Roof Vents) with sloped piping, fixtures, valves, and schedules.',
    },
    {
      name: 'STRUCTURAL PROJECT 2.rvt',
      size: '12.7 MB',
      discipline: 'Structural Detailing',
      description: 'Dedicated high-LOD concrete column and spread footing rebar detailing model built to ACI 318-19 seismic confinement rules.',
    },
  ],
  families: [
    {
      name: 'sheets_format_office.rfa',
      category: 'Title Block Family',
      description: 'Custom parametric office title block standardizing sheet numbering, scales, portfolio disclaimers, and project metadata.',
    },
    {
      name: 'M_View Title.rfa',
      category: 'Annotation Family',
      description: 'Custom Revit view title annotation family ensuring crisp typography, consistent scale callouts, and drawing legibility.',
    },
    {
      name: 'Structural MRA Rebar Section.rfa',
      category: 'Rebar Detailing Tag',
      description: 'Custom multi-rebar annotation tag built for seismic column ties and footing cross-section reinforcement callouts.',
    },
    {
      name: 'Structural MRA Rebar.rfa',
      category: 'Rebar Plan Tag',
      description: 'Parametric multi-rebar spacing and bar-mark tag automating plan callouts directly from Revit rebar schedule parameters.',
    },
  ],
};

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'freelance-bim',
    role: 'Freelance Revit Drafter & Fire Protection Designer',
    company: 'Project-Based (Spain, Brazil & Uruguay)',
    location: 'Remote / San Francisco Bay Area, CA',
    period: '2025 – Present',
    tag: 'BIM · Structural · MEP · Fire Protection',
    accent: 'sky',
    bullets: [
      'Converted 2D AutoCAD plans into coordinated 3D BIM models in Revit (Structural and Plumbing) across 5 renovation and rehabilitation projects (3 in Spain, 2 in Brazil), adapting seamlessly to Imperial and Metric standards.',
      'Drafted technical construction plans and 3D piping isometrics for 10+ fire protection projects in Uruguay, detailing hydraulic suppression layouts, pump/tank assemblies, emergency egress routes, extinguishers, and safety signage.',
      'Implemented client-requested remodeling modifications while maintaining accurate 3D geometry and cross-discipline alignment between structural framing and plumbing piping to avoid spatial conflicts.',
    ],
    tools: ['Revit Structural', 'Revit MEP', 'AutoCAD 2D/3D', 'ACC', 'Imperial & Metric'],
  },
  {
    id: 'iberdrola-solar',
    role: 'Project Engineer – Solar PV Feasibility',
    company: 'Iberdrola España',
    location: 'Madrid, Spain',
    period: 'Sep 2022 – Jun 2023',
    tag: 'Solar PV · Feasibility · Cost Modeling',
    accent: 'amber',
    bullets: [
      'Executed an average of 5+ preliminary solar PV feasibility assessments per day for residential and commercial sites using AutoCAD and Google Earth, evaluating roof geometry, shading constraints, and structural layout.',
      'Optimized photovoltaic array orientation, tilt, and spacing to maximize usable roof area, projected energy yield, and client ROI.',
      'Built preliminary cost estimates and technical proposals in Microsoft Excel in close partnership with commercial sales teams to support client pitches and pricing decisions.',
    ],
    tools: ['AutoCAD', 'Google Earth', 'Excel Cost Models', 'PV Array Optimization', 'ROI Analysis'],
  },
  {
    id: 'epot-hydraulic',
    role: 'Hydraulic Engineer',
    company: 'EPOT (Empresa de Proyectos de Obras de Transporte)',
    location: 'Havana, Cuba',
    period: 'Sep 2019 – Jan 2021',
    tag: 'Civil 3D · Stormwater · Field Engineering',
    accent: 'indigo',
    bullets: [
      'Drafted and modeled stormwater drainage networks, roadway intersections, and precast box culverts in Autodesk Civil 3D and Subassembly Composer, delivering 15+ infrastructure projects (1–2 per month) alongside civil engineers and architects.',
      'Performed Hydrology & Hydraulics (H&H) calculations to determine peak flow rates, stormwater runoff, and culvert sizing, establishing full technical design specifications.',
      'Conducted on-site field inspections to verify terrain conditions, collect survey measurements, and resolve design constructability issues.',
    ],
    tools: ['AutoCAD Civil 3D', 'Subassembly Composer', 'H&H Calculations', 'Stormwater Networks', 'Field Inspections'],
  },
];

export const EDUCATION_AND_PUBLICATIONS = {
  degree: {
    title: 'Bachelor of Science (B.S.) in Hydraulic Engineering',
    focus: 'Civil & Water Resources Focus',
    institution: 'Technological University of Havana "José Antonio Echeverría" (CUJAE)',
    period: 'Sep 2014 – Jul 2019',
  },
  continuingEd: {
    title: 'Specialized AEC & BIM Continuing Education',
    provider: 'LinkedIn Learning',
    period: '2025 – 2026',
    courses: [
      'Revit Architecture & Concrete Structures (Imperial & Metric)',
      'AutoCAD Civil 3D: Site Design, Pressure Pipe Networks & Topographic Surveys',
      'AutoCAD: 2D Documentation, Annotative Scaling & 3D Architectural/Mechanical Modeling',
      'Microsoft Excel: Pivot Tables, Dashboards & Advanced Charts',
    ],
  },
  publication: {
    title: 'Characterization of vegetable condensate extracted from sugar cane',
    journal: 'Ingeniería Hidráulica y Ambiental',
    date: 'January 2023',
    platform: 'Indexed on Dialnet',
    summary:
      'Peer-reviewed engineering research article analyzing industrial water reuse potential and physicochemical treatment of vegetable condensate extracted during sugarcane processing.',
  },
};

export const CAPABILITIES_MATRIX = [
  {
    title: 'BIM & CAD Software',
    code: 'SYS-01',
    accent: 'sky' as const,
    items: [
      'Autodesk Revit (Architectural, Structural, MEP / Plumbing)',
      'Autodesk Civil 3D & Subassembly Composer',
      'AutoCAD (2D Drafting, Annotative Scaling, 3D Isometrics)',
      'Autodesk Construction Cloud (ACC)',
      'Custom Revit Families (.rfa) & Automated BIM Schedules',
    ],
  },
  {
    title: 'Engineering & Modeling',
    code: 'ENG-02',
    accent: 'emerald' as const,
    items: [
      '2D-to-3D CAD-to-BIM Conversion & As-Built Modeling',
      'Structural Concrete Rebar & Type V Wood Framing',
      'Plumbing DWV, DCW/DHW & Hydraulic Fire Suppression',
      'Hydrology & Hydraulics (H&H), Culverts & Stormwater Drainage',
      'Solar PV Feasibility, Shading & Array Optimization',
    ],
  },
  {
    title: 'Codes, Standards & Units',
    code: 'STD-03',
    accent: 'indigo' as const,
    items: [
      'Dual-Unit Fluency: US Imperial & International Metric',
      'Structural Codes: ACI 318-19, ASTM A706/A615, IBC, NDS',
      'Plumbing & Life Safety: IPC / CPC & Fire Protection Egress',
      'Infrastructure Concrete & Drainage: NC 120, NC-250, NC-482',
      'Clash Avoidance & Cross-Discipline Alignment',
    ],
  },
  {
    title: 'Analysis & Collaboration',
    code: 'OPS-04',
    accent: 'amber' as const,
    items: [
      'Microsoft Excel (H&H Sheets, Cost Estimates, Pivot Dashboards)',
      'Google Earth (Site Reconnaissance & Solar Shading)',
      'Quantity Takeoffs & Earthwork Cut/Fill Reporting',
      'Field Inspections & Constructability Resolution',
      'Bilingual Collaboration: Spanish (Native) · English (Fluent)',
    ],
  },
];

export const ROLE_RESUMES: RoleResume[] = [
  {
    id: 'cad-bim-drafter',
    roleTitle: 'CAD & BIM Drafter',
    shortLabel: 'Multi-Discipline Core',
    tagline: 'All-around Revit (Structural & MEP), AutoCAD & Civil 3D profile across Imperial and Metric standards.',
    fileFormat: 'DOCX',
    filePath: './resumes/Maria_Marquez_CAD_BIM_Drafter_Resume.docx',
    downloadName: 'Maria_Marquez_CAD_BIM_Drafter_Resume.docx',
    accent: 'sky',
    focusAreas: ['Revit Structural & MEP', 'AutoCAD 2D/3D', 'Civil 3D & ACC', 'Imperial & Metric'],
    recommendedFilter: 'all',
  },
  {
    id: 'bim-vdc',
    roleTitle: 'BIM / VDC Technician',
    shortLabel: 'Multi-Discipline Revit',
    tagline: 'Focused on 2D-to-3D CAD-to-BIM conversion, clash avoidance, Revit schedules, and ACC coordination.',
    fileFormat: 'PDF',
    filePath: './resumes/Maria_Marquez_BIM_VDC_Technician.pdf',
    downloadName: 'Maria_Marquez_BIM_VDC_Technician.pdf',
    accent: 'sky',
    focusAreas: ['CAD-to-BIM Conversion', 'Cross-Discipline Alignment', 'Revit Schedules & Sheets', 'ACC Workflows'],
    recommendedFilter: 'revit-structural',
  },
  {
    id: 'plumbing-fire',
    roleTitle: 'Plumbing & Fire Protection Designer',
    shortLabel: 'Revit MEP & Suppression',
    tagline: 'Domestic water, sanitary/vent BIM modeling plus 10+ hydraulic fire suppression & life-safety plans.',
    fileFormat: 'PDF',
    filePath: './resumes/Maria_Marquez_Plumbing_Fire_Protection_Designer.pdf',
    downloadName: 'Maria_Marquez_Plumbing_Fire_Protection_Designer.pdf',
    accent: 'emerald',
    focusAreas: ['DCW / DHW & DWV', 'Fire Suppression Isometrics', 'Life Safety & Egress', 'Pipe Takeoffs'],
    recommendedFilter: 'revit-plumbing',
  },
  {
    id: 'hydraulic-civil3d',
    roleTitle: 'Water Resources & Civil 3D Designer',
    shortLabel: 'Stormwater & H&H',
    tagline: '15+ stormwater drainage networks, culverts, corridors, and Subassembly Composer infrastructure designs.',
    fileFormat: 'PDF',
    filePath: './resumes/Maria_Marquez_Hydraulic_Civil3D_Designer.pdf',
    downloadName: 'Maria_Marquez_Hydraulic_Civil3D_Designer.pdf',
    accent: 'indigo',
    focusAreas: ['Civil 3D & Subassembly', 'Stormwater & Culverts', 'H&H Calculations', 'Grading & Profiles'],
    recommendedFilter: 'civil-3d',
  },
  {
    id: 'solar-pv',
    roleTitle: 'Project Engineer – Solar PV & CAD',
    shortLabel: 'Iberdrola PV Feasibility',
    tagline: '5+ daily residential & commercial solar PV site assessments, shading analysis, and Excel ROI models.',
    fileFormat: 'PDF',
    filePath: './resumes/Maria_Marquez_Solar_PV_CAD_Designer.pdf',
    downloadName: 'Maria_Marquez_Solar_PV_CAD_Designer.pdf',
    accent: 'amber',
    focusAreas: ['Solar PV Feasibility', 'Array & Shading Analysis', 'Excel Cost & ROI Models', 'AutoCAD Layouts'],
    recommendedFilter: 'autocad',
  },
];
