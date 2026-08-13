const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

function distToSegment(px, py, x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0;
  const len2 = dx * dx + dy * dy;
  let t = len2 === 0 ? 0 : ((px - x0) * dx + (py - y0) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const cx = x0 + t * dx, cy = y0 + t * dy;
  return Math.hypot(px - cx, py - cy);
}

function makeIcon(size, { padding, maskable }) {
  const png = new PNG({ width: size, height: size });
  const bg = [30, 58, 138]; // deep blue
  const bg2 = [153, 27, 27]; // deep red accent (unused directly, kept for reference)
  const fg = [255, 255, 255];
  const cx = size / 2;
  const contentR = size / 2 - padding;

  // background: filled circle (or full square if maskable, safe zone handled by padding)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (size * y + x) << 2;
      let inCircle;
      if (maskable) {
        inCircle = true; // full bleed background for maskable icons
      } else {
        inCircle = Math.hypot(x - cx, y - cx) <= size / 2 - 1;
      }
      if (inCircle) {
        png.data[idx] = bg[0];
        png.data[idx + 1] = bg[1];
        png.data[idx + 2] = bg[2];
        png.data[idx + 3] = 255;
      } else {
        png.data[idx] = 0;
        png.data[idx + 1] = 0;
        png.data[idx + 2] = 0;
        png.data[idx + 3] = 0;
      }
    }
  }

  // Letter "Ж" built from 5 thick line segments, scaled to contentR
  const s = contentR * 0.72; // half-width of glyph
  const top = cx - s, bot = cx + s, mid = cx;
  const left = cx - s, right = cx + s;
  const strokeW = size * 0.075;
  const segments = [
    [mid, top, mid, bot], // vertical spine
    [left, top, mid, mid], // upper-left diagonal
    [mid, mid, left, bot], // lower-left diagonal
    [right, top, mid, mid], // upper-right diagonal
    [mid, mid, right, bot], // lower-right diagonal
  ];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let minD = Infinity;
      for (const [x0, y0, x1, y1] of segments) {
        const d = distToSegment(x, y, x0, y0, x1, y1);
        if (d < minD) minD = d;
      }
      if (minD <= strokeW / 2) {
        const idx = (size * y + x) << 2;
        png.data[idx] = fg[0];
        png.data[idx + 1] = fg[1];
        png.data[idx + 2] = fg[2];
        png.data[idx + 3] = 255;
      }
    }
  }

  return png;
}

const outDir = path.join(__dirname, '..', 'icons');
fs.mkdirSync(outDir, { recursive: true });

const jobs = [
  { name: 'icon-192.png', size: 192, padding: 20, maskable: false },
  { name: 'icon-512.png', size: 512, padding: 54, maskable: false },
  { name: 'icon-maskable-192.png', size: 192, padding: 40, maskable: true },
  { name: 'icon-maskable-512.png', size: 512, padding: 108, maskable: true },
  { name: 'favicon-32.png', size: 32, padding: 3, maskable: false },
];

for (const job of jobs) {
  const png = makeIcon(job.size, job);
  const outPath = path.join(outDir, job.name);
  png.pack().pipe(fs.createWriteStream(outPath)).on('finish', () => {
    console.log('wrote', outPath);
  });
}
