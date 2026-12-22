import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8');
const cinematic = readFileSync(new URL('../src/cinematic.css', import.meta.url), 'utf8');
const colors = css => Object.fromEntries([...css.matchAll(/--([\w-]+):\s*#([\da-f]{6});/gi)].map(([,name,hex]) => [name, hex]));
function rgb(hex) { return hex.match(/../g).map(x => parseInt(x,16)/255); }
function luminance(hex) {
  const [r,g,b] = rgb(hex).map(c => c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4);
  return .2126*r+.7152*g+.0722*b;
}
// APCA 0.0.98G approximation for opaque sRGB pairs, reported for review.
function apcaY(hex) {
  const [r,g,b] = rgb(hex).map(c => c**2.4);
  const y = .2126729*r+.7151522*g+.072175*b;
  return y < .022 ? y+(.022-y)**1.414 : y;
}
function apca(text, bg) {
  const t=apcaY(text), b=apcaY(bg);
  if (Math.abs(b-t)<.0005) return 0;
  if (b>t) { const s=(b**.56-t**.57)*1.14; return s<.1 ? 0 : (s-.027)*100; }
  const s=(b**.65-t**.62)*1.14; return s>-.1 ? 0 : (s+.027)*100;
}
const pairs = [
  ['text-primary','bg-canvas',7], ['text-secondary','bg-surface-1',7],
  ['text-muted','bg-surface-2',7], ['text-on-accent','accent-primary',7],
  ['text-on-accent','accent-hover',7], ['status-safe','status-safe-bg',7],
  ['status-danger','status-danger-bg',7], ['status-warn','status-warn-bg',7],
  ['border-control','bg-surface-2',3], ['border-focus','bg-surface-2',3],
];
let failed = false;
for (const [theme, tokens] of [
  ['Base', colors(css)],
  ['Cinematic', {...colors(css), ...colors(cinematic)}],
]) {
  console.log(theme);
  for (const [fg,bg,min] of pairs) {
    if (!tokens[fg] || !tokens[bg]) throw Error('Missing token '+fg+' / '+bg);
    const a=luminance(tokens[fg]), b=luminance(tokens[bg]);
    const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    console.log(`${fg} / ${bg}: ${ratio.toFixed(2)}:1, APCA Lc ${apca(tokens[fg],tokens[bg]).toFixed(1)}`);
    if (ratio<min) { console.error('Below required ratio', min); failed=true; }
  }
}
if (!css.includes(':focus-visible')) { console.error('Missing focus indicator'); failed=true; }
if (failed) process.exitCode=1;
