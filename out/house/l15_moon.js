// node dinner.js VDIR OUTDIR t1,t2,… -> stills · node dinner.js VDIR OUTDIR a-b -> 24 fps frame range to OUTDIR/part_a.mp4
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process'), R = path.resolve(__dirname, '../..');
const [, , V, D, A] = process.argv; fs.mkdirSync(D, { recursive: true });
(async () => {
  const s = http.createServer((q, r) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' }[path.extname(f)] || 'x' }); r.end(d) }) }); await new Promise(r => s.listen(0, r));
  const B = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] }), p = await B.newPage({ viewport: { width: 1920, height: 1080 } }); let bad = 0;
  p.on('pageerror', e => { bad++; console.log('ERR', e.message) }); p.on('console', m => /GL Driver|willRead/.test(m.text()) || console.log(m.text().slice(0, 600)));
  await p.goto(`http://localhost:${s.address().port}/engine/${process.env.MOTOR || 'format_dinner'}.html?v=${V}&moon=1&b=${process.env.CASTB || ''}`); await p.waitForFunction(() => window.init, null, { timeout: 60000 }); const I = await p.evaluate(() => window.init()); fs.writeFileSync(path.join(D, 'info.json'), JSON.stringify(I));
  const ts=[];for(let t=+A.split(':')[0];t<+A.split(':')[1];t+=1)ts.push(t);
  for(let i=0;i<ts.length;i+=40)console.log('M',JSON.stringify(await p.evaluate(a=>moonCheck(a),ts.slice(i,i+40)))); console.log('END',bad); process.exit(0)
})().catch(e=>{console.log('FAIL',String(e).slice(0,900));process.exit(1)})
