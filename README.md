# María Márquez Gómez — Technical Drafting & BIM Portfolio Website

> **Agent & Developer Handoff Guide** — This README documents the full architecture, design decisions, asset pipeline, privacy rules, local Windows setup, and live deployment infrastructure so future agents or contributors can pull this repo and resume work with full context.

---

## 0. Project Rules & Release Workflow (Mandatory for All Agents)

1. **Local Review Before Publishing (Change → Local Check → GitHub + Vercel):**
   * Whenever the owner requests changes to the website:
     1. Apply the edits in `website/` (and run `npm.cmd run render-sheets` if any drawing PDF in `public/pdfs/` was added or updated).
     2. Run `npm.cmd run build` and start/refresh the local preview server (`http://127.0.0.1:4173/` via `npm.cmd run preview -- --port 4173 --host 127.0.0.1`, or `npm.cmd run dev`) so the owner can review the changes locally first.
     3. **Wait for the owner to check the local website and approve** before pushing live.
     4. Once approved, publish to **both** live hosts:
        * Commit and push to GitHub (`git push origin main`) so **GitHub Pages** rebuilds and goes live automatically.
        * Deploy to **Vercel production** (`npx.cmd vercel deploy --prod --yes` — or verify the auto-deploy if GitHub-to-Vercel integration is enabled).
     5. Verify both live URLs (`https://maria-marquez-portfolio.vercel.app` and `https://mariadejesusmarquezgomez-del.github.io/maria-marquez-portfolio/`) return `HTTP 200`.
2. **No Public Phone Number:** Never display Maria's phone number on the website (to prevent spam). Contact channels on the site are Email and LinkedIn only.
3. **Keep Source Archive Out of Git:** Never commit `../RESUME + PORTFOLIO/` (especially the 160 MB `.rvt` files), `node_modules/`, `dist/`, `.env.local`, or `.vercel/`.
4. **Keep Handoff Context Current:** Update this `README.md` whenever pages, drawing sheets, resumes, or hosting settings change.

---

## 1. Live Deployments & Infrastructure

| Target | URL / Reference | Deployment Method |
| :--- | :--- | :--- |
| **Vercel (Primary Production)** | [https://maria-marquez-portfolio.vercel.app](https://maria-marquez-portfolio.vercel.app) | Linked to team `maria-985f`, project `maria-marquez-portfolio` (`prj_wbWGW4CYX0FZ8h46pRlMUzB87YtR`). Public access (`ssoProtection` disabled). |
| **GitHub Pages (Live Mirror)** | [https://mariadejesusmarquezgomez-del.github.io/maria-marquez-portfolio/](https://mariadejesusmarquezgomez-del.github.io/maria-marquez-portfolio/) | Auto-deploys on every push to `main` via `.github/workflows/deploy-pages.yml`. |
| **GitHub Repository** | [https://github.com/mariadejesusmarquezgomez-del/maria-marquez-portfolio](https://github.com/mariadejesusmarquezgomez-del/maria-marquez-portfolio) | Public repository containing **only** the `website/` app (keeps the 160 MB `.rvt` models in `../RESUME + PORTFOLIO/` out of Git). |

---

## 2. Owner Profile & Positioning Decisions

* **Owner:** María de Jesús Márquez Gómez — San Francisco Bay Area, CA · Bilingual (Spanish Native / English Fluent) · Imperial & Metric standards.
* **Core Positioning:** Hydraulic Engineer (B.S., CUJAE) & Multi-Discipline CAD / BIM Designer (3+ years AEC experience across Cuba, Spain, Brazil, and Uruguay).
* **Language:** English-only website (targeted at US / San Francisco Bay Area recruiters), while explicitly noting original Spanish title blocks on real-world EPOT / ZEDM Mariel drawings.
* **Visual Theme:** **Modern Dark CAD / Engineering Studio**
  * Deep slate drafting canvas (`#080d16`, `#0d1524`) with subtle CAD coordinate grid (`.cad-grid-bg`), crisp white typography, and cyan (`#38bdf8`) + discipline-coded accents (Structural Sky, Plumbing Emerald, Fire Protection Rose, Hydraulics Teal, Civil 3D Indigo, Solar Amber).
  * Fonts: `Space Grotesk` (display headings), `Inter` (body), `JetBrains Mono` (sheet codes, scales, schedules, coordinates).
* **Privacy Rule (IMPORTANT):**
  * **Do NOT publish Maria's phone number on the website** (explicitly removed per user request to avoid spam). Contact section uses Email, LinkedIn, San Francisco Bay Area location, and Languages only.
  * *Pending optional cleanup:* The static downloadable PDF/DOCX files inside `public/resumes/` and page 1 of `public/pdfs/portfolio-complete.pdf` still contain her original phone number inside the files themselves (the 14 individual drawing sheet PDFs do **not** contain her phone number).
* **Source Copy Fixes Applied on Website:**
  * Fixed minor typos from the original PDF/DOCX source files (`"PORJECTS"` → `"Projects"`, TOC `"Intersección Vial Cañas – Belamar"` → actual Civil 3D sheet spelling `"Intersección Vial Cabañas – Vial Bellamar"`, `"3 in the Spain"` → `"3 in Spain"`).

---

## 3. Tech Stack & Project Structure

* **Frontend:** React 19 + TypeScript + Vite 6 (`base: './'` in `vite.config.ts` so the exact same build works on both Vercel root `/` and GitHub Pages subpath `/maria-marquez-portfolio/`) + Tailwind CSS v4 (`@tailwindcss/vite`) + `lucide-react`.
* **Dev Asset Pipeline:** `mupdf` (devDependency only, zero production bundle footprint) used by `scripts/render-sheets.mjs` to rasterize all 14 vector drawing PDFs in `public/pdfs/` into crisp 2200px–3576px PNG previews in `public/sheets/`.

```text
website/
├── .github/workflows/deploy-pages.yml  # Auto-build & deploy to GitHub Pages on push to main
├── vercel.json                         # Vite build config + immutable cache headers for static assets
├── scripts/
│   └── render-sheets.mjs               # Renders all 14 drawing PDFs -> high-res PNGs via mupdf
├── public/
│   ├── images/                         # 3 cover renders from PHOTOS COVER/
│   ├── sheets/                         # 14 high-res PNG sheet previews (2200px–3576px wide)
│   ├── pdfs/                           # 14 individual drawing PDFs + complete 17-page portfolio PDF
│   └── resumes/                        # 5 role-tailored resumes (4 PDF + 1 DOCX)
└── src/
    ├── index.css                       # Tailwind v4 + CAD grid + .cad-blueprint-cyan / invert filters
    ├── App.tsx                         # Top-level state (discipline filter + lightbox modal)
    ├── data/
    │   └── portfolioData.ts            # Single source of truth for profile, 14 sheets, schedules, roles & resumes
    └── components/
        ├── Navbar.tsx                  # Sticky CAD header + mobile drawer + Portfolio PDF CTA
        ├── Hero.tsx                    # Identity, discipline quick-jump pills, KPI strip, 3-view Blueprint Viewport
        ├── PortfolioGallery.tsx        # 5 discipline filter tabs + 14 drawing cards with extracted metrics
        ├── SheetLightbox.tsx           # Zoom (100%–350%), drag pan, Paper/Dark CAD toggle, keyboard nav, pinned PDF CTAs
        ├── BimToolsSection.tsx         # Showcase of 4 linked .rvt models & 4 custom .rfa Revit families
        ├── ExperienceSection.tsx       # Freelance BIM/Fire, Iberdrola Solar PV, EPOT Hydraulics, CUJAE, LinkedIn Learning, Dialnet paper
        ├── CapabilitiesSection.tsx     # 4-card software, engineering, codes/standards, and tools matrix
        ├── ResumeCenter.tsx            # 5 tailored role resume cards + complete 17-page PDF download
        └── ContactFooter.tsx           # Email (copyable), LinkedIn, Location, Languages (no phone number)
```

---

## 4. Portfolio Content Inventory (14 Drawing Sheets + Assets)

1. **Revit BIM — Structural (3 Sheets · Imperial · Multi-Discipline Demonstration)**
   * `S101` Structural Foundation Plan (`s101-foundation-plan.pdf` — 141 footings / 865.45 CF, 64 columns, 75 stem walls, 3D rebar isometric)
   * `S201` Wood Framing Elevation (`s201-wood-framing.pdf` — 3-story DF-L wood framing, 2×6 @ 16" O.C., glulam posts, trusses @ 24" O.C.)
   * `S501` Typical Column & Footing Details (`s501-column-footing-details.pdf` — ACI 318-19 seismic hooks, ASTM A706 Gr. 60, 37-bar Rebar Schedule)
2. **Revit BIM — MEP Plumbing (3 Sheets · Imperial · Multi-Discipline Demonstration)**
   * `P101` Sanitary & Vent Plan & Isometric (`p101-sanitary-vent.pdf` — PVC Sch. 40 DWV, 1/4"/ft slopes, fixture & equipment schedules)
   * `P102` Domestic Cold & Hot Water (`p102-dcw-dhw.pdf` — Type L Copper/PEX-A, 4.4-gal expansion tank, isolation valves)
   * `P601` Plumbing Isometric & Schedules (`p601-plumbing-isometric-schedules.pdf` — 4-system 3D isometric + full Pipe Schedule)
3. **AutoCAD 2D & 3D — Fire Protection & Hydraulic Details (3 Sheets · Metric · Real-World Projects)**
   * `FP-01` Fire Protection Plan & Isometric (`acad-01-fire-protection.pdf` — Colegio San José / Fundación Saphia, Canelones, Uruguay, HIDRACO; English)
   * `HYD-01` Accessible Curb Inlet Drain Plan (`acad-02-curb-inlet-endaben.pdf` — Tragante Gatera Registrable, EPOT Havana, Cuba; Spanish)
   * `HYD-02` Free-Discharge Curb Inlet Detail (`acad-03-curb-inlet-free-discharge.pdf` — Gatera con Descarga Libre, EPOT Mayabeque, Cuba; Spanish)
4. **AutoCAD Civil 3D — ZEDM Mariel Sector A9 Infrastructure (5 Sheets · Metric · Real-World Project, EPOT Cuba)**
   * `C-01` Typical Roadway Cross-Sections (`civil3d-01-typical-section.pdf` — Vial Cabañas 51.70 m & Vial Bellamar 38.70 m)
   * `C-02` Drainage, Intersection & Culvert Plan (`civil3d-02-drainage-plan.pdf` — TGR inlets, RS subdrains, elevation tables)
   * `C-03` Roadway Longitudinal Profiles (`civil3d-03-longitudinal-profile.pdf` — Vial Cabañas & Ramal 1, H 1:500 / V 1:50, data bands)
   * `C-04` Roadway & Drainage Cross-Sections (`civil3d-04-cross-sections.pdf` — Vial Bellamar & Ramal 1 + Cut/Fill Earthwork Tables)
   * `C-05` Box Culvert & Headwall Structure Details (`civil3d-05-culvert-details.pdf` — Est. 179+6.97, 61 × 1.0×1.0 m precast units, 41.29 m, takeoff table)
5. **5 Tailored Resumes (`public/resumes/`):**
   * `Maria_Marquez_CAD_BIM_Drafter_Resume.docx`
   * `Maria_Marquez_BIM_VDC_Technician.pdf`
   * `Maria_Marquez_Plumbing_Fire_Protection_Designer.pdf`
   * `Maria_Marquez_Hydraulic_Civil3D_Designer.pdf`
   * `Maria_Marquez_Solar_PV_CAD_Designer.pdf`

---

## 5. Local Development & Windows Setup Notes

On the owner's original Windows machine (`c:\Data\Projectos\Portfolio\website`):
* **Source archive:** Original unedited materials remain untouched in `c:\Data\Projectos\Portfolio\RESUME + PORTFOLIO\`.
* **Node.js LTS** is installed at `C:\Program Files\nodejs\`. In Windows PowerShell (when script execution policy restricts `.ps1`), use `npm.cmd` and `npx.cmd`.
* **Portable Git (`Git.MinGit`) & GitHub CLI (`GitHub.cli`)** were installed via `winget` (no admin rights required). Local repo sets `git config http.sslBackend schannel` so HTTPS pushes use the Windows certificate store cleanly.

### Common Commands

```powershell
# Install dependencies
npm.cmd install

# Run local dev server with hot reload (http://localhost:5173)
npm.cmd run dev

# Re-export high-res PNGs after replacing any PDF in public/pdfs/
npm.cmd run render-sheets

# Type-check and build production static bundle into dist/
npm.cmd run build

# Preview production build locally
npm.cmd run preview
```

### Publishing Updates

```powershell
# 1. Push to GitHub (automatically rebuilds & publishes GitHub Pages)
git add .
git commit -m "Describe your update"
git push

# 2. Deploy production build to Vercel
npx.cmd vercel deploy --prod --yes
```

*(Tip: Once the GitHub repository is connected inside **Vercel Dashboard → `maria-marquez-portfolio` → Settings → Git**, a single `git push` will automatically deploy to **both** GitHub Pages and Vercel.)*

---

## 6. Verification History & Suggested Next Steps

### Completed Verification
* `tsc -b && vite build` passed cleanly with 0 TypeScript or Vite errors.
* Visually verified in browser across desktop (`1280×800`) and mobile (`390×844`): 0 console errors, 0 failed network requests, all 20 images loaded cleanly, all discipline filters and lightbox zoom/pan/invert controls verified.
* Live `HTTP 200` confirmed on HTML, sheet PNGs, and PDFs across both `https://maria-marquez-portfolio.vercel.app/` and `https://mariadejesusmarquezgomez-del.github.io/maria-marquez-portfolio/`.

### Suggested Future Enhancements (Optional)
1. **Redact phone number inside downloadable files:** Replace the static files in `public/resumes/` and `public/pdfs/portfolio-complete.pdf` with web versions that omit the phone number, and save `Maria_Marquez_CAD_BIM_Drafter_Resume.docx` as a PDF so all 5 resumes are PDF.
2. **Connect GitHub inside Vercel Settings:** Link `mariadejesusmarquezgomez-del/maria-marquez-portfolio` in Vercel → Settings → Git for zero-command auto-deploys on `git push`.
3. **Custom Domain:** Optionally connect a personal domain (e.g., `mariamarquezbim.com`) in Vercel Domains or GitHub Pages.
