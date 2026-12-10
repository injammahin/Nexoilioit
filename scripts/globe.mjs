// Builds evenly-spaced land dots for the hero globe (run once: node scripts/globe.mjs).
import fs from 'node:fs';
import DottedMap from 'dotted-map';

const map = new DottedMap({ height: 100, grid: 'diagonal' });
const land = new Set(map.getPoints().map((p) => `${p.x},${p.y}`));
const N = 16000, out = [];
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2, th = Math.PI * (3 - Math.sqrt(5)) * i;
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lng = ((((th * 180) / Math.PI) % 360) + 540) % 360 - 180;
  if (lat < -58 || lat > 80) continue;
  const p = map.getPin({ lat, lng });
  if (land.has(`${p.x},${p.y}`)) out.push(Math.round(lat * 10), Math.round(lng * 10));
}
fs.writeFileSync('src/data/globe-land.json', JSON.stringify(out));
console.log(`${out.length / 2} land dots, ${Math.round(JSON.stringify(out).length / 1024)}KB`);
