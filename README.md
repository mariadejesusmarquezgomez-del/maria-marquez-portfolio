# María Márquez Gómez — Technical Drafting & BIM Portfolio Website

Modern Dark CAD Studio portfolio built with **React 19 + TypeScript + Vite + Tailwind CSS v4**, showcasing all 14 Revit, AutoCAD, and Civil 3D drawing sheets, custom Revit BIM assets, career timeline, peer-reviewed publication, and 5 role-tailored downloadable resumes.

## Local Development

```powershell
npm install
npm run dev
```

## Production Build

```powershell
npm run build
npm run preview
```

## Free Deployment Options

- **Vercel (Fastest):** Import this `website` folder into [vercel.com](https://vercel.com) — Vercel auto-detects Vite (`npm run build`, output directory `dist`).
- **Netlify:** Drag and drop the generated `dist` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect a GitHub repository.
- **GitHub Pages:** Because `vite.config.ts` sets `base: './'`, the `dist` folder works cleanly on any GitHub Pages subpath as well as custom domains.

## Updating Files

- **Drawing PDFs:** Replace files in `public/pdfs/`
- **High-Res Sheet Previews:** Replace or re-render PNGs in `public/sheets/`
- **Tailored Resumes:** Replace files in `public/resumes/`
- **Copy & Metadata:** Edit `src/data/portfolioData.ts`
