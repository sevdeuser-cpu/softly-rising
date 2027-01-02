// env VW/VH: viewport (16:9 long videos: VW=1920 VH=1080), FPS: frame rate (default 30)
// usage: node engine/render_video.js <scene.html relative to project> <videoDir> <out.mp4> [--stills t1,t2,...]
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs');
const path = require('path'); const { spawn } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css',
  '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
(async () => {
  const [scene, vdir, out, flag, list] = process.argv.slice(2);
  const PAL = require('./palette'), PALNAME = PAL.paletteOf(vdir);
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(PAL.theme(d, f, PALNAME)); }); });
  await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
  let b, p;
  // (re)open the browser on the scene. setFrame(t) depends only on t, so a fresh page can continue from any frame.
  const open = async () => {
    b = await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {});
    p = await b.newPage({ viewport: { width: +(process.env.VW || 1080), height: +(process.env.VH || 1920) }, deviceScaleFactor: 1 });
    p.on('console', m => m.type() === 'error' && console.error('page:', m.text()));
    await p.goto(`http://localhost:${port}/${scene}${scene.includes('?')?'&':'?'}v=${vdir.replace(/\/$/,'')}`, { timeout: 120000 });
    await p.evaluate(() => window.init()); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  };
  const shut = async () => { if (b) await Promise.race([b.close().catch(() => {}), new Promise(r => setTimeout(r, 15000))]); b = p = null; };
  const reopen = async () => { for (let k = 1; ; k++) { await shut(); try { return await open(); } catch (e) { if (k >= 4) throw e; console.error(`browser did not open (${k}), waiting`); await new Promise(r => setTimeout(r, 20000 * k)); } } };
  const limit = (job, ms) => { let h; job.catch(() => {}); return Promise.race([job, new Promise((_, no) => { h = setTimeout(() => no(new Error('setFrame hung')), ms); })]).finally(() => clearTimeout(h)); };
  await reopen();
  const tl = JSON.parse(fs.readFileSync(path.join(vdir, 'timeline.json')));
  if (flag === '--stills') {
    for (const t of list.split(',').map(Number)) { await p.evaluate(t => window.setFrame(t), t); await p.waitForTimeout(60);
      await p.screenshot({ path: `${out}_${t}.jpg`, type: 'jpeg', quality: 85 }); }
  } else {
    const fps = +(process.env.FPS || 30), NT = Math.round(tl.duration * fps);
    // F0/F1: render only frames [F0,F1) as a silent part (tools/render_par.sh runs several in parallel and adds the sound)
    const F0 = +(process.env.F0 || 0), N = Math.min(NT, +(process.env.F1 || NT)), part = !!process.env.F1;
    const ff = spawn('ffmpeg', part ? ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out] : ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-',
      '-i', path.join(vdir, 'mix.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
      '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t0 = Date.now();
    for (let i = F0; i < N; i++) {
      if (i > F0 && (i - F0) % 400 === 0) await reopen();   // low-memory PCs: a fresh browser gives its memory back
      let buf;   // the browser can hang or be killed when memory runs out: reopen it and redo the same frame
      for (let tries = 0; ; tries++) {
        try { await limit(p.evaluate(t => window.setFrame(t), i / fps), 90000); buf = await p.screenshot({ type: 'jpeg', quality: 93, timeout: 60000 }); break; }
        catch (e) {
          if (tries >= 5 || /(Reference|Type|Syntax|Range)Error/.test(e.message)) throw e;   // a bug in the scene: fail at once
          console.error(`frame ${i}: ${e.message.split(String.fromCharCode(10))[0]} -> reopening browser (${tries + 1})`); await reopen();
        }
      }
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 300 === 0) console.log(`frame ${i}/${N}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    console.log('wrote', out);
  }
  await shut(); srv.close(); process.exit(0);
})();
