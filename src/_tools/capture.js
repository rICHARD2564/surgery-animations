// 用本机 Edge（无界面）给页面截图、录视频、查报错。不依赖任何 npm 包（Node 18+ 自带 WebSocket 需 22+）。
// 用法：node src/_tools/capture.js jobs.json
// jobs.json = [{ "type":"shot", "url":"file:///.../brainstem.html?shot=1#weber", "out":"a.png", "w":1280, "h":720, "advance":12000 },
//              { "type":"video", "url":"file:///...?shot=1&tour=1", "out":"a.mp4", "w":1280, "h":720, "fps":30, "dur":60000 },
//              { "type":"check", "url":"file:///...", "out":"full.png", "w":1280, "h":900 }]
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const { spawn } = require('child_process');
const EDGE = process.env.EDGE || ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const SHARED = +process.env.CAP_PORT || 0;   // 复用已经开着的无界面浏览器：CAP_PORT=端口
const PORT = SHARED || 9400 + Math.floor(Math.random() * 400);
const sleep = ms => new Promise(r => setTimeout(r, ms));
function getJSON(url) {
  return new Promise((res, rej) => { http.get(url, r => { let b = ''; r.on('data', d => b += d); r.on('end', () => { try { res(JSON.parse(b)); } catch (e) { rej(e); } }); }).on('error', rej); });
}
// 在页面里运行：返回 [[类型, 文字, 说明], ...]
function layoutProbe() {
  var svgs = [].slice.call(document.querySelectorAll('svg')).sort(function (a, b) { var x = a.getBoundingClientRect(), y = b.getBoundingClientRect(); return y.width * y.height - x.width * x.height; }), svg = svgs[0], m = svg.getScreenCTM().inverse(), out = [];
  function bx(el) { var r = el.getBoundingClientRect(); return { x: r.left * m.a + m.e, y: r.top * m.d + m.f, w: r.width * m.a, h: r.height * m.d }; }
  function op(el) { var o = 1; while (el && el !== svg) { o *= +getComputedStyle(el).opacity; el = el.parentNode; } return o; }
  function col(c) { var a = String(c).match(/[\d.]+/g); if (!a) return null; if (/^color\(srgb/.test(c)) return [a[0] * 255, a[1] * 255, a[2] * 255, a[3] == null ? 1 : +a[3]]; return [+a[0], +a[1], +a[2], a[3] == null ? 1 : +a[3]]; }
  function lum(c) { return [0.2126, 0.7152, 0.0722].reduce(function (s, k, i) { var v = c[i] / 255; return s + k * (v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); }, 0); }
  function con(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function over(f, b) { return [0, 1, 2].map(function (i) { return f[i] * f[3] + b[i] * (1 - f[3]); }).concat(1); }
  var all = [].slice.call(svg.querySelectorAll('text,rect,ellipse,circle,path')), texts = [], shapes = [], base = col(getComputedStyle(svg.parentNode).backgroundColor);
  if (!base || base[3] === 0) { var pr = svg.parentNode; while (pr && (!base || base[3] === 0)) { base = col(getComputedStyle(pr).backgroundColor); pr = pr.parentElement; } }
  all.forEach(function (el, z) {
    if (el.closest('defs,clipPath,marker')) return;
    var o = op(el); if (o < .25) return; var b = bx(el);
    if (el.tagName === 'text') { if (el.textContent.trim()) texts.push({ el: el, b: b, z: z, o: o }); return; }
    if (b.w < 8 || b.h < 8) return;
    var cs = getComputedStyle(el), f = cs.fill === 'none' ? null : col(cs.fill);
    shapes.push({ el: el, b: b, z: z, tag: el.tagName, rx: +(el.getAttribute('rx') || 0), f: f ? [f[0], f[1], f[2], f[3] * cs.fillOpacity * o] : null });
  });
  texts.forEach(function (t) {
    var b = t.b, s = t.el.textContent.trim().slice(0, 26);
    if (b.x < 0 || b.x + b.w > 960.5 || b.y < -1 || b.y + b.h * .84 > 540) out.push(['出画面', s, [b.x, b.y, b.x + b.w, b.y + b.h].map(Math.round).join(',')]);
    var cx = b.x + b.w / 2, cy = b.y + b.h / 2, best = null;
    shapes.forEach(function (r) { if (r.tag !== 'rect' || r.rx < 6 || r.b.w < 44 || r.b.h < 18 || r.z > t.z) return; var q = r.b; if (cy < q.y || cy > q.y + q.h) return; var anc = getComputedStyle(t.el).textAnchor, px = anc === 'middle' ? cx : anc === 'end' ? b.x + b.w - 3 : b.x + 3; if (px < q.x || px > q.x + q.w) return; if (!best || q.w * q.h < best.w * best.h) best = q; });
    if (best) { var ov = Math.max(b.x + b.w - (best.x + best.w), best.x - b.x), ob = b.y + b.h * .84 - (best.y + best.h); if (ov > .5) out.push(['出卡片', s, '横向超出 ' + ov.toFixed(1)]); else if (ob > 1) out.push(['出卡片', s, '下方超出 ' + ob.toFixed(1)]); }
    var bg = base.slice(); shapes.forEach(function (r) { if (r.z > t.z || !r.f || r.f[3] < .04) return; var q = r.b; if (cx < q.x || cx > q.x + q.w || cy < q.y || cy > q.y + q.h) return; if (r.tag !== 'rect') { try { var pt = svg.createSVGPoint(), M = r.el.getScreenCTM().inverse(), sm = svg.getScreenCTM(); pt.x = cx * sm.a + sm.e; pt.y = cy * sm.d + sm.f; if (!r.el.isPointInFill(pt.matrixTransform(M))) return; } catch (e) { } } bg = over(r.f, bg); });
    var fc = col(getComputedStyle(t.el).fill); if (fc) { var cc = con(over([fc[0], fc[1], fc[2], fc[3] * t.o], bg), bg); if (cc < 2.7) out.push(['对比不足', s, cc.toFixed(2)]); }
  });
  for (var i = 0; i < texts.length; i++) for (var k = i + 1; k < texts.length; k++) {
    var p = texts[i].b, q = texts[k].b, w = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x), h = Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y);
    if (w > 2 && h > Math.min(p.h, q.h) * .42) out.push(['文字重叠', texts[i].el.textContent.trim().slice(0, 18) + ' × ' + texts[k].el.textContent.trim().slice(0, 18), w.toFixed(0) + '×' + h.toFixed(0)]);
  }
  var cards = shapes.filter(function (r) { return r.tag === 'rect' && r.rx >= 6 && r.b.w >= 44 && r.b.h >= 18; });
  function nm(r) { var hit = texts.filter(function (t) { var c = t.b; return c.x >= r.b.x - 2 && c.x + c.w <= r.b.x + r.b.w + 14 && c.y >= r.b.y - 2 && c.y + c.h <= r.b.y + r.b.h + 6; })[0]; return hit ? hit.el.textContent.trim().slice(0, 14) : '(空框)'; }
  cards.forEach(function (r) { var q = r.b; if (q.x < -1 || q.y < -1 || q.x + q.w > 961 || q.y + q.h > 541) out.push(['卡片出画面', nm(r), [q.x, q.y, q.x + q.w, q.y + q.h].map(Math.round).join(',')]); });
  for (i = 0; i < cards.length; i++) for (k = i + 1; k < cards.length; k++) {
    p = cards[i].b; q = cards[k].b; w = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x); h = Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y);
    if (w < 3 || h < 3) continue; var sm = Math.min(p.w * p.h, q.w * q.h); if (w * h > sm * .9 || w * h < sm * .02) continue;
    out.push(['卡片重叠', nm(cards[i]) + ' × ' + nm(cards[k]), w.toFixed(0) + '×' + h.toFixed(0)]);
  }
  texts.forEach(function (t) { var c = t.b, x = c.x + c.w / 2, y = c.y + c.h / 2; shapes.forEach(function (r) { if (r.z < t.z || !r.f || r.f[3] < .6 || r.tag !== 'rect') return; var q = r.b; if (x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.h) out.push(['文字被盖', t.el.textContent.trim().slice(0, 20), '']); }); });
  return JSON.stringify(out);
}
async function main() {
  const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8').replace(/^﻿/, ''));
  const prof = SHARED ? '' : fs.mkdtempSync(path.join(os.tmpdir(), 'cap-'));
  const br = SHARED ? null : spawn(EDGE, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + prof, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', '--mute-audio', '--force-device-scale-factor=1', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  let targets = null;
  for (let i = 0; i < 60 && !targets; i++) { await sleep(250); try { targets = await getJSON('http://127.0.0.1:' + PORT + '/json/list'); } catch (e) { } }
  if (!targets) throw new Error('browser did not start');
  let page = targets.find(t => t.type === 'page');
  if (SHARED) {   // 在共用浏览器里开一个独立窗口，结束时关掉
    const v = await getJSON('http://127.0.0.1:' + PORT + '/json/version'), bw = new WebSocket(v.webSocketDebuggerUrl);
    await new Promise((res, rej) => { bw.onopen = res; bw.onerror = rej; });
    const tid = await new Promise(res => { bw.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id === 1) res(m.result.targetId); }; bw.send(JSON.stringify({ id: 1, method: 'Target.createTarget', params: { url: 'about:blank', newWindow: true } })); });
    bw.close();
    page = { id: tid, webSocketDebuggerUrl: 'ws://127.0.0.1:' + PORT + '/devtools/page/' + tid };
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pend = new Map(), listeners = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pend.has(m.id)) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
    else if (m.method) listeners.forEach(f => f(m));
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJS = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.result && r.result.value; };
  await send('Page.enable'); await send('Runtime.enable');
  const errors = [];
  listeners.push(m => {
    if (m.method === 'Runtime.exceptionThrown') errors.push('EXCEPTION ' + (m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description || m.params.exceptionDetails.text));
    if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning')) errors.push('CONSOLE.' + m.params.type + ' ' + m.params.args.map(a => a.value || a.description || '').join(' '));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push('LOG ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
  });
  await send('Log.enable');
  async function load(url, w, h) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    const loaded = new Promise(res => { const f = m => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(f), 1); res(); } }; listeners.push(f); });
    await send('Page.navigate', { url });
    await Promise.race([loaded, sleep(15000)]);
    await evalJS('document.fonts ? document.fonts.ready.then(()=>1) : 1');
    await sleep(120);
  }
  for (const j of jobs) {
    const w = j.w || 1280, h = j.h || 720;
    errors.length = 0;
    await load(j.url, w, h);
    if (j.type === 'shot' || j.type === 'check') {
      if (j.advance) { await evalJS('window.__manualClock&&__manualClock()'); const st = j.step || 250, steps = Math.ceil(j.advance / st); await evalJS('for(var i=0;i<' + steps + ';i++)__advance(' + st + ')'); }
      if (j.eval) await evalJS(j.eval);
      await sleep(j.wait || 200);
      let params = { format: 'png' };
      if (j.full) {
        const lm = await send('Page.getLayoutMetrics');
        const cs = lm.cssContentSize || lm.contentSize;
        await send('Emulation.setDeviceMetricsOverride', { width: w, height: Math.min(6000, Math.ceil(cs.height)), deviceScaleFactor: 1, mobile: false });
        await sleep(300);
      }
      const shot = await send('Page.captureScreenshot', params);
      fs.mkdirSync(path.dirname(j.out), { recursive: true });
      fs.writeFileSync(j.out, Buffer.from(shot.data, 'base64'));
      const uniq = [...new Set(errors.map(e => e.split('\n')[0]))].slice(0, 5);
      console.log('shot', j.out, uniq.length ? '\n  ' + uniq.join('\n  ') : '(no errors)');
    } else if (j.type === 'allshots') {
      // 每个条目一张图：url 应含 ?shot=1；按 tourMs 的 85% 推进时钟后截图
      const all = await evalJS('JSON.stringify(window.__items||[])').then(s => JSON.parse(s)), items = j.only ? all.filter(x => j.only.includes(x.id)) : all;
      if (j.scheme) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: j.scheme }] });
      await evalJS('__manualClock()');
      fs.mkdirSync(j.outDir, { recursive: true });
      for (const it of items) {
        await evalJS('location.hash=' + JSON.stringify('#' + it.id));
        await sleep(120);
        const adv = Math.min(j.max || 24000, Math.round(it.tourMs * (j.frac || 0.85)));
        await evalJS('for(var a=0;a<' + adv + ';a+=250)__advance(250)');
        await sleep(80);
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        const out = path.join(j.outDir, j.prefix + '-' + it.id + '.png');
        fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
      }
      const uniq = [...new Set(errors.map(e => e.split('\n')[0]))].slice(0, 5);
      console.log('allshots', j.prefix, items.length + ' images', uniq.length ? '\n  ' + uniq.join('\n  ') : '(no errors)');
      if (!j.only) fs.writeFileSync(path.join(j.outDir, j.prefix + '-items.json'), JSON.stringify(items, null, 1));
    } else if (j.type === 'dump') {
      // 导出条目、要点（转 Markdown）、对照表与自测题，供生成笔记
      const data = await evalJS(`(function () {
        function inl(n) { var s = ''; n.childNodes.forEach(function (c) {
          if (c.nodeType === 3) { s += c.textContent; return; } if (c.nodeType !== 1) return;
          var t = c.tagName.toLowerCase(), x = inl(c), cl = c.classList;
          if (t === 'span' && cl.contains('n')) return;
          if (t === 'span' && cl.contains('tag')) { s += '【' + x.trim() + '】'; return; }
          if (t === 'div' && cl.contains('s')) { s += '（' + x.trim() + '）'; return; }
          if (t === 'div' || t === 'p' || t === 'li') { s += ' ' + x.trim() + ' '; return; }
          if (t === 'a' && c.getAttribute('href')) { var h = c.getAttribute('href'), me = location.pathname.split('/').pop(); if (!/^https?:/.test(h)) h = 'https://richard2564.github.io/surgery-animations/' + (h.charAt(0) === '#' ? me + h : h.replace(/^\\.\\//, '')); s += '[' + x.trim() + '](' + h + ')'; return; }
          if (t === 'button') return;
          if (t === 'b' || t === 'strong') s += x.trim() ? '**' + x.trim() + '**' : ''; else if (t === 'i' || t === 'em') s += '*' + x + '*'; else if (t === 'br') s += ' '; else if (t === 'code') s += '\\x60' + x + '\\x60'; else s += x; });
          return s.replace(/\\s+/g, ' '); }
        function table(tb) { var rows = [].slice.call(tb.querySelectorAll('tr')), out = '', w = 0;
          var cells = rows.map(function (r) { var a = []; [].slice.call(r.children).forEach(function (c) { var v = inl(c).trim().replace(/\\|/g, '／'); a.push(v || ' '); for (var k = 1; k < (c.colSpan || 1); k++) a.push(' '); }); w = Math.max(w, a.length); return a; });
          cells.forEach(function (a, i) { while (a.length < w) a.push(' '); out += '| ' + a.join(' | ') + ' |\\n'; if (i === 0) out += '|' + a.map(function () { return ' --- '; }).join('|') + '|\\n'; });
          return out + '\\n'; }
        function md(node, skipH) { var out = '';
          node.childNodes.forEach(function (c) {
            if (c.nodeType === 3) { if (c.textContent.trim()) out += c.textContent.trim() + '\\n\\n'; return; } if (c.nodeType !== 1) return;
            var t = c.tagName.toLowerCase();
            if (t === 'h2' || t === 'h3') { var h = inl(c).trim(); if (h !== skipH) out += '**' + h + '**\\n\\n'; }
            else if (t === 'p') out += (c.classList.contains('en') ? '*' + inl(c).trim() + '*' : inl(c).trim()) + '\\n\\n';
            else if (t === 'ul' || t === 'ol') { [].slice.call(c.children).forEach(function (li, i) { out += (t === 'ol' ? (i + 1) + '. ' : '- ') + inl(li).trim() + '\\n'; }); out += '\\n'; }
            else if (t === 'table') out += table(c);
            else if (t === 'dl') { c.querySelectorAll('dt').forEach(function (dt) { var dd = dt.nextElementSibling; out += '- **' + dt.textContent.trim() + '**：' + (dd ? inl(dd).trim() : '') + '\\n'; }); out += '\\n'; }
            else if (t === 'div' && c.classList.contains('box')) { var tt = c.querySelector('b.t'), title = tt ? tt.textContent.trim() : ''; var cl = c.cloneNode(true); var x = cl.querySelector('b.t'); if (x) x.remove(); out += '> [!' + (c.classList.contains('warn') ? 'warning' : 'tip') + '] ' + title + '\\n> ' + inl(cl).trim() + '\\n\\n'; }
            else if (t === 'details') { var sm = c.querySelector('summary'), dc = c.cloneNode(true), sx = dc.querySelector('summary'); if (sx) sx.remove(); out += '> [!success]- ' + (sm ? sm.textContent.trim() : '答案') + '\\n' + md(dc, skipH).trim().split('\\n').map(function (l) { return '> ' + l; }).join('\\n') + '\\n\\n'; }
            else if (t === 'div') out += md(c, skipH);
            else { var s = inl(c).trim(); if (s) out += s + '\\n\\n'; }
          });
          return out; }
        var panes = document.querySelectorAll('.pane'), info = panes[0], tab = null;
        panes.forEach(function (p) { if (p !== info && p.querySelector('table') && !tab) tab = p; });
        var items = (window.__items || []).map(function (it) { Shell.go(it.id); return { id: it.id, name: it.name, group: it.group, cap: it.cap, tourMs: it.tourMs, md: md(info, it.name).trim() }; });
        return JSON.stringify({ meta: window.__meta, items: items, table: tab ? md(tab, '').trim() : '' });
      })()`);
      fs.writeFileSync(j.out, data);
      console.log('dump', j.out, (JSON.parse(data).items || []).length + ' items');
    } else if (j.type === 'layout') {
      // 逐条检查排版：文字出画面、出卡片、互相重叠、与底色对比不足。scheme: 'dark' | 'light'
      if (j.scheme) { await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: j.scheme }] }); await sleep(120); }
      const items = await evalJS('JSON.stringify(window.__items||[])').then(s => JSON.parse(s));
      await evalJS('__manualClock()');
      const found = [];
      for (const it of items) {
        await evalJS('location.hash=' + JSON.stringify('#' + it.id)); await sleep(60);
        const adv = Math.min(16000, it.tourMs);
        await evalJS('for(var a=0;a<' + adv + ';a+=250)__advance(250)');
        const r = await evalJS('(' + layoutProbe.toString() + ')()');
        JSON.parse(r || '[]').forEach(x => found.push([it.id].concat(x)));
      }
      fs.writeFileSync(j.out, JSON.stringify(found));
      console.log('layout', j.scheme || '', items.length + ' items', found.length + ' issues', errors.length ? errors[0] : '');
    } else if (j.type === 'probe') {
      const v = await evalJS(j.eval);
      console.log('probe', j.name, JSON.stringify(v), errors.length ? 'ERR ' + errors[0] : '');
    } else if (j.type === 'hashcheck') {
      // 每个条目单独用 网址#代号 重新打开，确认直达时不报错
      const items = await evalJS('JSON.stringify(window.__items||[])').then(s => JSON.parse(s));
      let bad = 0;
      for (let i = 0; i < items.length; i++) {
        errors.length = 0;
        await load(j.url + (j.url.includes('?') ? '&' : '?') + 'n=' + i + '#' + items[i].id, w, h);
        await evalJS('window.__manualClock&&__manualClock()');
        await evalJS('for(var a=0;a<' + (j.advance || 4000) + ';a+=250)__advance(250)');
        const cur = await evalJS('window.Shell&&Shell.current&&Shell.current()');
        const uniq = [...new Set(errors.map(e => e.split('\n')[0]))].slice(0, 3);
        if (uniq.length || (cur && cur !== items[i].id)) { bad++; console.log('  ERR', items[i].id, 'current=' + cur, uniq.join(' | ')); }
      }
      console.log('hashcheck', j.url.split('/').pop(), items.length + ' items', bad ? bad + ' bad' : 'all ok');
    } else if (j.type === 'tourvideo') {
      const items = await evalJS('JSON.stringify(window.__items||[])').then(s => JSON.parse(s));
      j.dur = items.reduce((s, it) => s + it.tourMs, 0) - 200;
      j.type = 'video';
    }
    if (j.type === 'video') {
      const fps = j.fps || 30, n = Math.round((j.dur || 30000) / 1000 * fps);
      await evalJS('__manualClock()');
      fs.mkdirSync(path.dirname(j.out), { recursive: true });
      const ff = spawn(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', String(j.crf || 25), '-preset', 'medium', '-tune', 'animation', '-movflags', '+faststart', j.out], { stdio: ['pipe', 'inherit', 'inherit'] });
      const t0 = Date.now();
      for (let f = 0; f < n; f++) {
        await evalJS('__advance(' + (1000 / fps) + ')');
        const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
        const buf = Buffer.from(shot.data, 'base64');
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
        if (f % (fps * 10) === 0) process.stdout.write('  frame ' + f + '/' + n + '\r');
      }
      ff.stdin.end();
      await new Promise(r => ff.on('close', r));
      console.log('video', j.out, n + ' frames in ' + ((Date.now() - t0) / 1000).toFixed(0) + 's', errors.length ? '\n  ' + errors.join('\n  ') : '');
    }
  }
  if (SHARED) { await send('Page.close').catch(() => { }); ws.close(); return; }
  ws.close();
  br.kill();
  await sleep(500);
  try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
}
main().then(() => process.exit(0), e => { console.error(e); process.exit(1); });   // 直接退出，不等加载超时用的定时器
