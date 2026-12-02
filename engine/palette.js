// Two brand palettes, alternated video by video (script.json "palette"): "royal" (default, deep royal purple)
// or "dusk" (the original softer rising-hour mauve). Engines are written in royal; for dusk the local
// render server swaps the colours in every served .html/.js file.
const DUSK = {
  '#1a0a2e': '#2a1633', '#2d1150': '#4a2445', '#5a2a8a': '#8c3f5e', '#3b1462': '#5a2346', '#0d0418': '#1a0818',
  '#1d0a36': '#33122e', '#22104a': '#3a1f48', '#12061f': '#1f0f2a', '#3f1a6e': '#6a2a58', '#2a1a4a': '#3a2a50',
  '#5e3a8e': '#8e5272', '#44266e': '#6c3c5e', '#321a55': '#52304d', '#22113c': '#3b2139',
  'rgba(26,10,46': 'rgba(42,22,51', 'rgba(90,42,138': 'rgba(140,63,94', 'rgba(59,20,98': 'rgba(90,35,70', 'rgba(45,17,80': 'rgba(74,36,69'
};
const fs = require('fs'), path = require('path');
function paletteOf(vdir) { try { return JSON.parse(fs.readFileSync(path.join(vdir, 'script.json'))).palette || 'royal'; } catch (e) { return 'royal'; } }
function theme(buf, file, pal) {
  if (pal !== 'dusk' || !/\.(html|js)$/.test(file)) return buf;
  let s = buf.toString('utf8');
  for (const [a, b] of Object.entries(DUSK)) s = s.split(a).join(b).split(a.toUpperCase()).join(b);
  return Buffer.from(s, 'utf8');
}
module.exports = { paletteOf, theme };
