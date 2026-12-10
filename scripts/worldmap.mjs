// Generates a static dotted world map SVG + pin positions (run once: node scripts/worldmap.mjs).
import fs from 'node:fs';
import DottedMap from 'dotted-map';

export const PLACES = [
  { id: 'hq', label: 'Delivery hub, Dhaka', lat: 23.8, lng: 90.4, hq: true },
  { id: 'us-ca', label: 'California, USA', lat: 34.05, lng: -118.24 },
  { id: 'us-tx', label: 'Texas, USA', lat: 29.55, lng: -95.02 },
  { id: 'us-ny', label: 'New York, USA', lat: 40.71, lng: -73.86 },
  { id: 'ca', label: 'Alberta, Canada', lat: 51.05, lng: -114.07 },
  { id: 'uk', label: 'London, UK', lat: 51.5, lng: -0.12 },
  { id: 'ng', label: 'Lagos, Nigeria', lat: 6.52, lng: 3.38 },
  { id: 'au', label: 'Melbourne, Australia', lat: -37.81, lng: 144.96 },
  { id: 'in', label: 'India', lat: 28.61, lng: 77.2 },
  { id: 'co', label: 'Colombia', lat: 4.71, lng: -74.07 },
];

const map = new DottedMap({ height: 56, grid: 'diagonal' });
const svg = map.getSVG({ radius: 0.26, color: '#cdd5e3', shape: 'circle', backgroundColor: 'transparent' });
const [, , W, H] = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
const pins = PLACES.map((p) => {
  const { x, y } = map.getPin({ lat: p.lat, lng: p.lng });
  return { ...p, x: +((x / W) * 100).toFixed(2), y: +((y / H) * 100).toFixed(2) };
});

fs.writeFileSync('public/images/world-map.svg', svg);
fs.writeFileSync('src/data/map-pins.json', JSON.stringify({ ratio: +(W / H).toFixed(4), pins }, null, 2));
console.log(`map ${W}x${H}, ${Math.round(svg.length / 1024)}KB, ${pins.length} pins`);
