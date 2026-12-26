// node dinner.js VDIR OUTDIR t1,t2,… -> stills · node dinner.js VDIR OUTDIR a-b -> 24 fps frame range to OUTDIR/part_a.mp4
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process'), R = path.resolve(__dirname, '../..');
const [, , V, D, A] = process.argv; fs.mkdirSync(D, { recursive: true });
(async () => {
  const s = http.createServer((q, r) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' }[path.extname(f)] || 'x' }); r.end(d) }) }); await new Promise(r => s.listen(0, r));
  const B = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] }), p = await B.newPage({ viewport: { width: 1920, height: 1080 } }); let bad = 0;
  p.on('pageerror', e => { bad++; console.log('ERR', e.message) }); p.on('console', m => /GL Driver|willRead/.test(m.text()) || console.log(m.text().slice(0, 600)));
  await p.goto(`http://localhost:${s.address().port}/engine/${process.env.MOTOR || 'format_dinner'}.html?v=${V}&b=${process.env.CASTB || ''}`); await p.waitForFunction(() => window.init, null, { timeout: 60000 }); const I = await p.evaluate(() => window.init()); fs.writeFileSync(path.join(D, 'info.json'), JSON.stringify(I));
  const t0 = Date.now(); let n = 0, m = A.match(/^(\d+)-(\d+)$/), g = async t => Buffer.from((await p.evaluate(t => window.frame(t), t)).split(',')[1], 'base64');
  if (m) { const f = path.join(D, `part_${m[1].padStart(5, '0')}.mp4`), ff = spawn(process.env.FFMPEG || 'ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '24', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-g', '48', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', f], { stdio: ['pipe', 'inherit', 'inherit'] }), done = new Promise(y => ff.on('close', y));
    for (let i = +m[1]; i < +m[2]; i++) { if (!ff.stdin.write(await g(i / 24))) await new Promise(r => ff.stdin.once('drain', r)); n++ } ff.stdin.end(); await done }
  else if (A[0] == 'p') { await g(20); console.log(JSON.stringify([await p.evaluate(() => prof(20)), await p.evaluate(() => prof(20))])); n = 1 }
  else for (const t of A.split(',')) { fs.writeFileSync(path.join(D, 't' + String(t).padStart(5, '0') + '.jpg'), await g(+t)); n++ }
  console.log(JSON.stringify(I.keys.map(k => +k[0].toFixed(1))), 'dur', I.dur, n, 'frames', Math.round((Date.now() - t0) / n), 'ms/frame, errors', bad); process.exit(bad ? 1 : 0)
})().catch(e => { console.log('FAIL', String(e).slice(0, 900)); process.exit(1) })
