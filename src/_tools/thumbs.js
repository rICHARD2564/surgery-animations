// 给首页画廊拍缩略图：每页自动挑一个“图多字少”的场景，存成 assets/thumb/<页面>.webp（576×324），场景数写进 index.json
// 用法：node src/_tools/thumbs.js               全部页面（已选过的场景沿用）
//       node src/_tools/thumbs.js hf copd#emph  只拍指定页面；带 #代号 时改用这个场景，并记住
// 需要本机 Edge 或 Chrome、Node 22+；不依赖 npm 包
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '../..'), OUT = path.join(ROOT, 'assets/thumb'), IDX = path.join(OUT, 'index.json');
const EDGE = process.env.EDGE || ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const getJSON = u => new Promise((a, b) => http.get(u, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => { try { a(JSON.parse(s)); } catch (e) { b(e); } }); }).on('error', b));
async function connect(url) {
  const ws = new WebSocket(url), wait = new Map(), on = []; let id = 0;
  await new Promise((a, b) => { ws.onopen = a; ws.onerror = b; });
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const w = wait.get(m.id); wait.delete(m.id); m.error ? w[1](new Error(m.error.message)) : w[0](m.result); } else on.forEach(f => f(m)); };
  const send = (method, params) => new Promise((a, b) => { wait.set(++id, [a, b]); ws.send(JSON.stringify({ id, method, params: params || {} })); });
  const ev = async x => { const r = await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text); return r.result.value; };
  return { send, ev, on, close: () => ws.close() };
}
// 在页面里跑：给每个场景打分（有明暗的器官图形面积 − 文字量），返回分最高的
const PICK = `(function(){var it=window.__items;if(!it)return null;__manualClock();var best=null;it.forEach(function(x){Shell.select(x.id);for(var a=0;a<Math.min(13000,x.tourMs*.85);a+=250)__advance(250);var s=0,c=0;
document.querySelectorAll('svg.main *').forEach(function(e){var t=e.tagName;if(t==='text'){c+=e.textContent.length;return}if(!/^(path|ellipse|circle|polygon)$/.test(t))return;for(var p=e,o=1;p&&p.tagName!=='svg';p=p.parentNode)o*=+(p.getAttribute('opacity')||1);if(o<.5)return;var f=getComputedStyle(e).fill;if(!/^url/.test(f))return;var b=e.getBBox();s+=Math.min(60000,b.width*b.height)});
var v=s/1000-c*.8;if(!best||v>best[1])best=[x.id,v]});return {scene:best[0],n:it.length,num:!!document.querySelector(".chips.num"),ms:it.filter(function(x){return x.id===best[0]})[0].tourMs}})()`;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const idx = fs.existsSync(IDX) ? JSON.parse(fs.readFileSync(IDX, 'utf8')) : {}, args = process.argv.slice(2);
  const list = args.length ? args : fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && f !== 'index.html').map(f => f.slice(0, -5));
  const port = 9300 + Math.floor(Math.random() * 90), prof = fs.mkdtempSync(path.join(os.tmpdir(), 'thumb-'));
  const br = spawn(EDGE, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, '--no-first-run', '--hide-scrollbars', '--mute-audio', '--force-device-scale-factor=1', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
  let ver; for (let i = 0; i < 80 && !ver; i++) { await sleep(200); try { ver = await getJSON('http://127.0.0.1:' + port + '/json/version'); } catch (e) { } }
  const root = await connect(ver.webSocketDebuggerUrl); let next = 0;
  async function lane() {
    const { targetId } = await root.send('Target.createTarget', { url: 'about:blank', newWindow: true }), c = await connect('ws://127.0.0.1:' + port + '/devtools/page/' + targetId);
    await c.send('Page.enable'); await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
    while (next < list.length) {
      const [page, want] = list[next++].split('#'), src = fs.readFileSync(path.join(ROOT, page + '.html'), 'utf8'), shell = src.includes('__manualClock');
      const old = idx[page] || {}, scene = want || old.scene || '';
      await c.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: shell ? 720 : 760, deviceScaleFactor: 1, mobile: false });
      const loaded = new Promise(r => { const f = m => { if (m.method === 'Page.loadEventFired') { c.on.splice(c.on.indexOf(f), 1); r(); } }; c.on.push(f); });
      await c.send('Page.navigate', { url: 'file:///' + path.join(ROOT, page + '.html').replace(/\\/g, '/') + (shell ? '?shot=1' : src.includes('THREE') ? '?embed=1' : '') + (scene ? '#' + scene : '') });
      await Promise.race([loaded, sleep(15000)]); await sleep(shell ? 120 : src.includes('THREE') ? 6500 : 1400);
      let clip = { x: 0, y: 0, width: 1280, height: 720 }, info = Object.assign({}, old, scene ? { scene } : {});
      if (shell && await c.ev('!!(window.__meta&&window.Shell&&Shell.select)')) {   // 模拟卷没有场景，直接拍首屏
        const all = await c.ev(PICK); info = { scene: scene || all.scene, n: all.n }; if (all.num) info.num = true;
        await c.ev(`(function(){var x=__items.filter(function(i){return i.id===${JSON.stringify(info.scene)}})[0]||__items[0];Shell.select(x.id);for(var a=0;a<Math.min(13000,x.tourMs*.85);a+=100)__advance(100);return 1})()`); await sleep(80);
        clip = { x: 48, y: 0, width: 1184, height: 666 };
      } else {
        const r = shell ? null : await c.ev(`(function(){var s=document.querySelector('.stage svg')||document.querySelector('#stage');if(!s)return null;var b=s.getBoundingClientRect();return [b.x,b.y+scrollY,b.width,b.height]})()`);
        if (r) { const w = Math.min(r[2], r[3] * 16 / 9), h = w * 9 / 16; clip = { x: r[0] + (r[2] - w) / 2, y: r[1] + Math.max(0, (r[3] - h) * 0.42), width: w, height: h }; }
      }
      const s = await c.send('Page.captureScreenshot', { format: 'webp', quality: 80, captureBeyondViewport: true, clip: Object.assign(clip, { scale: 576 / clip.width }) });
      fs.writeFileSync(path.join(OUT, page + '.webp'), Buffer.from(s.data, 'base64')); idx[page] = info; console.log(page + (info.scene ? '#' + info.scene : ''), (s.data.length * .75 / 1024).toFixed(0) + ' KB');
    }
    c.close();
  }
  await Promise.all([1, 2, 3, 4, 5].map(lane));
  const sorted = {}; Object.keys(idx).sort().forEach(k => { if (fs.existsSync(path.join(ROOT, k + '.html'))) sorted[k] = idx[k]; }); fs.writeFileSync(IDX, JSON.stringify(sorted, null, 1) + '\n');
  try { await root.send('Browser.close'); } catch (e) { } await sleep(400); try { br.kill(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 4, retryDelay: 200 }); } catch (e) { } process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
