# Project Rules — María Márquez Gómez Portfolio Website

These rules apply to every AI agent working in this repository (`website/`). Always read `README.md` for the full architecture, asset inventory, and live deployment details.

## 1. Mandatory Release Workflow (Local Review → GitHub + Vercel)

Whenever the user requests new changes to the portfolio website:

1. **Implement locally:** Make the requested edits in `website/`. If any PDF in `public/pdfs/` is added or replaced, re-run `npm.cmd run render-sheets` to regenerate high-resolution PNG previews in `public/sheets/`.
2. **Build & preview locally first:** Run `npm.cmd run build` (TypeScript + Vite) and ensure the local preview server is running (e.g. `http://127.0.0.1:4173/`) so the user can check the website locally.
3. **Wait for user approval:** Do **not** push to GitHub or deploy to Vercel until the user has reviewed the local website and confirmed the changes look good.
4. **Publish to BOTH live hosts after approval:**
   - Commit and push to `origin/main` on GitHub (`mariadejesusmarquezgomez-del/maria-marquez-portfolio`), which triggers automatic **GitHub Pages** deployment (`https://mariadejesusmarquezgomez-del.github.io/maria-marquez-portfolio/`).
   - Deploy production to **Vercel** (`npx.cmd vercel deploy --prod --yes` → `https://maria-marquez-portfolio.vercel.app`), unless GitHub-to-Vercel auto-deploy is already connected.
5. **Verify live:** Confirm both live production URLs return `HTTP 200`.

## 2. Privacy & Content Rules

- **No public phone number:** Never add or expose Maria's phone number anywhere on the website (removed explicitly to avoid spam). Use Email (`mariadejesusmarquezgomez@gmail.com`) and LinkedIn (`https://www.linkedin.com/in/maria-de-jesus-marquez-gomez-bim`) only.
- **English-only site:** Keep UI copy in English for US / San Francisco Bay Area recruiters, while clearly noting original Spanish title blocks on real-world EPOT / ZEDM Mariel drawings.
- **Keep source archive untouched:** Original unedited files in `../RESUME + PORTFOLIO/` must remain untouched and must never be committed to Git.

## 3. Environment & Context Hygiene

- On Windows PowerShell, invoke `npm.cmd` and `npx.cmd` (not `npm`/`npx` `.ps1` scripts).
- Never commit `node_modules/`, `dist/`, `.env.local`, `.vercel/`, or `.rvt` files.
- Keep `README.md` updated whenever major sections, drawing sheets, resumes, or hosting configurations change.
