// node engine/l17_sets_render.js garden dock ... -> videos/L17_love_2027/bg/<set>.jpg (realistic 3D plates, rendered once)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), R = path.resolve(__dirname, '..');
(async () => {
  const s = http.createServer((q, r) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript' }[path.extname(f)] || 'application/octet-stream' }); r.end(d) }) }); await new Promise(r => s.listen(0, r));
  const B = await chromium.launch({ ...(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {}), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const out = path.join(R, 'videos/L17_love_2027/bg'); fs.mkdirSync(out, { recursive: true });
  for (const set of process.argv.slice(2)) { const p = await B.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('ERR', set, e.message));
    await p.goto(`http://localhost:${s.address().port}/engine/l17_sets.html?set=${set}`); await p.waitForFunction(() => window.done, null, { timeout: 180000 });
    await p.screenshot({ path: path.join(out, set + '.jpg'), type: 'jpeg', quality: 92 }); console.log('ok', set); await p.close() }
  await B.close(); s.close();
})();
