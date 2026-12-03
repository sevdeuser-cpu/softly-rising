// usage: node engine/cover.js "<scene.html?scenes=..>" <videoDir> <t> <out.png> '<json lines>'
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2','.ttf':'font/ttf','.png':'image/png','.jpg':'image/jpeg' };
(async () => {
  const [scene, vdir, t, out, raw] = process.argv.slice(2);
  const PAL = require('./palette'), PALNAME = PAL.paletteOf(vdir);
  // lines: JSON array, or "LINE;~small line;LINE" (Windows PowerShell 5.1 mangles quotes in native-exe args)
  let lines; try { lines = JSON.stringify(JSON.parse(raw)); } catch { lines = JSON.stringify(raw.split(';')); }
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(PAL.theme(d, f, PALNAME)); }); });
  await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {}); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(`http://localhost:${srv.address().port}/${scene}${scene.includes('?') ? '&' : '?'}v=${vdir}`);
  await p.evaluate(() => window.init()); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(([t, lines, top]) => {
    window.setFrame(+t);
    for (const id of ['cap', 'pbar', 'label', 'sub']) document.getElementById(id).style.display = 'none';
    const H = document.getElementById('hooktxt');
    H.innerHTML = JSON.parse(lines).map((x, j) => `<div class="${x.startsWith('~') ? 'h2' : 'h1'}">${x.replace(/^~/, '')}</div>`).join('');
    H.style.cssText = 'opacity:1;transform:none;top:' + top + 'px';
    [...H.children].forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; if (el.className === 'h1') el.style.fontSize = (el.textContent.length > 12 ? Math.floor(104 * 12 / el.textContent.length) : 104) + 'px'; });
  }, [t, lines, process.env.COVER_TOP || 1270]);
  await p.waitForTimeout(200); await p.screenshot({ path: out }); await b.close(); srv.close();
})();
