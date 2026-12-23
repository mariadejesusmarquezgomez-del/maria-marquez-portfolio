import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as mupdf from 'mupdf';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const pdfDir = path.join(rootDir, 'public', 'pdfs');
const outDir = path.join(rootDir, 'public', 'sheets');

const files = [
  's101-foundation-plan',
  's201-wood-framing',
  's501-column-footing-details',
  'p101-sanitary-vent',
  'p102-dcw-dhw',
  'p601-plumbing-isometric-schedules',
  'acad-01-fire-protection',
  'acad-02-curb-inlet-endaben',
  'acad-03-curb-inlet-free-discharge',
  'civil3d-01-typical-section',
  'civil3d-02-drainage-plan',
  'civil3d-03-longitudinal-profile',
  'civil3d-04-cross-sections',
  'civil3d-05-culvert-details',
];

fs.mkdirSync(outDir, { recursive: true });

for (const name of files) {
  const pdfPath = path.join(pdfDir, `${name}.pdf`);
  const data = fs.readFileSync(pdfPath);
  const doc = mupdf.Document.openDocument(data, 'application/pdf');
  const page = doc.loadPage(0);
  const bounds = page.getBounds();
  const widthPt = bounds[2] - bounds[0];
  const targetWidth = 2200;
  const scale = Math.min(3.0, Math.max(1.5, targetWidth / widthPt));
  const pixmap = page.toPixmap(
    mupdf.Matrix.scale(scale, scale),
    mupdf.ColorSpace.DeviceRGB,
    false,
    true
  );
  const png = pixmap.asPNG();
  const outPath = path.join(outDir, `${name}.png`);
  fs.writeFileSync(outPath, png);
  console.log(`Rendered ${name}.png (${pixmap.getWidth()}x${pixmap.getHeight()})`);
}
