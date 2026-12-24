// 给首页画廊拍缩略图：每页自动挑插图最完整的一幕，藏起文字、只裁插图，深色存 <页面>.webp、浅色存 <页面>-l.webp（576×324），场景数写进 index.json
// 用法：node src/_tools/thumbs.js               全部页面（已选过的场景沿用）
//       REPICK=1 node src/_tools/thumbs.js      忘掉以前选的场景，全部重挑
//       node src/_tools/thumbs.js hf copd#types sx-aorta#type@20,80,490,330  只拍指定页面；#代号 指定场景，@范围 指定插图所在区域（@all 整幅，@t范围 保留文字），都会记住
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
// 在页面里跑：把画面分成 10 px 的格子，标出插图占的格子，连成一片的算一幅图；返回最大那幅（或指定范围内全部）的外框
const PICK = `(function(only,reg){var it=window.__items;if(!it)return null;__manualClock();var best=null,svg=document.querySelector('svg.main'),C=96,R=54;
function op(e){for(var o=1;e&&e!==svg;e=e.parentNode)o*=+getComputedStyle(e).opacity;return o}
function scan(){var m=svg.getScreenCTM(),g=new Uint8Array(C*R);svg.querySelectorAll('path,ellipse,circle,polygon').forEach(function(e){if(e.closest('defs,clipPath,mask,pattern,marker'))return;var c=getComputedStyle(e),f=c.fill,flat=e.closest('.flat');if(f==='none'&&(c.stroke==='none'||parseFloat(c.strokeWidth)<(flat?3:4.5)||c.strokeDasharray!=='none'))return;if(f!=='none'&&!flat&&+c.fillOpacity<.3)return;var b=e.getBoundingClientRect(),x0=(b.left-m.e)/m.a/10,y0=(b.top-m.f)/m.d/10,x1=(b.right-m.e)/m.a/10,y1=(b.bottom-m.f)/m.d/10,w=x1-x0,h=y1-y0;if(w*h<(reg?.3:1.5)||(w>84&&h>40)||op(e)<.35)return;var cx=(x0+x1)*5,cy=(y0+y1)*5;if(reg&&(cx<reg[0]||cx>reg[2]||cy<reg[1]||cy>reg[3]))return;
for(var y=Math.max(0,Math.floor(y0));y<Math.min(R,y1);y++)for(var x=Math.max(0,Math.floor(x0));x<Math.min(C,x1);x++){if(w>8&&h>8){var u=(x+.5-x0)/w*2-1,v=(y+.5-y0)/h*2-1;if(u*u+v*v>1.35)continue}g[y*C+x]=1}});return g}
it.forEach(function(x){if(only&&x.id!==only)return;Shell.select(x.id);for(var a=0;a<Math.min(13000,x.tourMs*.85);a+=250)__advance(250);var g=scan(),seen=new Uint8Array(C*R),L=[];for(var i=0;i<C*R;i++){if(!g[i]||seen[i])continue;var q=[i],n=0,B=[99,99,0,0];seen[i]=1;while(q.length){var k=q.pop(),kx=k%C,ky=(k-kx)/C;n++;B=[Math.min(B[0],kx),Math.min(B[1],ky),Math.max(B[2],kx+1),Math.max(B[3],ky+1)];for(var dy=-1;dy<2;dy++)for(var dx=-1;dx<2;dx++){var nx=kx+dx,ny=ky+dy,z=ny*C+nx;if(nx<0||ny<0||nx>=C||ny>=R||seen[z]||!g[z])continue;seen[z]=1;q.push(z)}}L.push([n].concat(B))}
if(!L.length)return;if(reg)L=[L.reduce(function(s,r){return r[0]<6?s:[s[0]+r[0],Math.min(s[1],r[1]),Math.min(s[2],r[2]),Math.max(s[3],r[3]),Math.max(s[4],r[4])]},[0,99,99,0,0])];L.sort(function(p,q){return q[0]-p[0]});var r=L[0];if(!best||r[0]>best[1])best=[x.id,r[0],r[1]*10,r[2]*10,r[3]*10,r[4]*10]});
return {scene:best?best[0]:only||it[0].id,box:best&&best[1]>(reg?14:90)?best.slice(2):null,n:it.length,num:!!document.querySelector(".chips.num")}})`;
// 只留插图：藏文字、引线、面板底色和框外的东西，再把视野移到插图上
const BARE = `(function(B,text){var svg=document.querySelector('svg.main'),m=svg.getScreenCTM(),s0=document.createElement('style');s0.textContent='div.bar{display:none!important}';document.head.appendChild(s0);if(!text){var s=document.createElement('style');s.textContent='div.bar{display:none!important}svg.main text,svg.main rect:is(.pc,.kpan,.kc,.kb,.oq,.gauge),svg.main :is(.lead,.gl,.qline,.qrule,.qsplit){visibility:hidden!important}';document.head.appendChild(s);
svg.querySelectorAll('text').forEach(function(t){var p=t.parentNode;if(p.tagName==='g'&&p.childElementCount<=8&&[].every.call(p.children,function(e){return e.tagName==='text'||(e.tagName==='circle'&&+e.getAttribute('r')<14)||(e.tagName==='path'&&+e.getAttribute('stroke-width')<3.2&&e.getAttribute('fill')==='none')||(e.tagName==='rect'&&+e.getAttribute('height')<60)}))p.style.visibility='hidden'});
svg.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon').forEach(function(e){if(e.closest('defs,clipPath,mask,pattern,marker'))return;var b=e.getBoundingClientRect(),x=((b.left+b.right)/2-m.e)/m.a,y=((b.top+b.bottom)/2-m.f)/m.d;if(x<B[0]-6||x>B[2]+6||y<B[1]-6||y>B[3]+6||(b.width/m.a>600&&b.height/m.d>300))e.style.visibility='hidden'})}
var p=text?0:Math.max(12,.07*Math.max((B[2]-B[0])*9/16,B[3]-B[1])),w=Math.max(B[2]-B[0]+2*p,(B[3]-B[1]+2*p)*16/9),h=w*9/16;svg.setAttribute('viewBox',[(B[0]+B[2]-w)/2,(B[1]+B[3]-h)/2,w,h].join(' '));return 1})`;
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
      const [page, sel] = list[next++].split('#'), [want, area] = (sel || '').split('@'), src = fs.readFileSync(path.join(ROOT, page + '.html'), 'utf8'), shell = src.includes('__manualClock'), gl = src.includes('THREE'), paper = /mock$/.test(page);   // 三维页面藏起按钮只拍模型；模拟卷用窄一点的版面，字才看得清
      const old = process.env.REPICK ? {} : idx[page] || {}, scene = want || old.scene || '';
      await c.send('Emulation.setDeviceMetricsOverride', paper ? { width: 768, height: 432, deviceScaleFactor: 1, mobile: false } : { width: 1280, height: shell ? 720 : 760, deviceScaleFactor: 1, mobile: false });
      const loaded = new Promise(r => { const f = m => { if (m.method === 'Page.loadEventFired') { c.on.splice(c.on.indexOf(f), 1); r(); } }; c.on.push(f); });
      await c.send('Page.navigate', { url: 'file:///' + path.join(ROOT, page + '.html').replace(/\\/g, '/') + (shell ? '?shot=1' : gl ? '?embed=1' : '') + (scene ? '#' + scene : '') });
      await Promise.race([loaded, sleep(15000)]); await sleep(shell ? 120 : gl ? 6500 : 1400);
      if (gl) await c.ev("(function(){var s=document.createElement('style');s.textContent='body *:not(canvas):not(:has(canvas)){visibility:hidden!important}';document.head.append(s);return 1})()");
      let clip = paper ? { x: 0, y: 0, width: 768, height: 432 } : gl ? { x: 205, y: 108, width: 880, height: 495 } : { x: 0, y: 0, width: 1280, height: 720 }, info = Object.assign({}, old, scene ? { scene } : {});
      if (shell && await c.ev('!!(window.__meta&&window.Shell&&Shell.select)')) {   // 模拟卷没有场景，直接拍首屏
        const ar = want ? area || '' : old.area || '', nums = s => s.replace(/^t/, '').split(',').map(Number), whole = ar === 'all', text = ar[0] === 't';   // @all 整幅；@t… 按范围裁、保留文字；@x0,y0,x1,y1 只看这个范围里的插图
        const all = await c.ev(PICK + '(' + JSON.stringify(scene || null) + ',' + (ar && !whole && !text ? JSON.stringify(nums(ar)) : 'null') + ')'), box = whole ? null : text ? nums(ar) : all.box; info = { scene: all.scene, n: all.n }; if (ar) info.area = ar; if (all.num) info.num = true;
        await c.ev(`(function(){var x=__items.filter(function(i){return i.id===${JSON.stringify(info.scene)}})[0]||__items[0];Shell.select(x.id);for(var a=0;a<Math.min(13000,x.tourMs*.85);a+=100)__advance(100);return 1})()`);
        if (box) await c.ev(BARE + '(' + JSON.stringify(box) + ',' + text + ')'); else clip = { x: 48, y: 0, width: 1184, height: 666 };
        await sleep(80);
      } else {
        const r = shell || gl || paper ? null : await c.ev(`(function(){var s=document.querySelector('.stage svg')||document.querySelector('#stage');if(!s)return null;var b=s.getBoundingClientRect();return [b.x,b.y+scrollY,b.width,b.height]})()`);
        if (r) { const w = Math.min(r[2], r[3] * 16 / 9), h = w * 9 / 16; clip = { x: r[0] + (r[2] - w) / 2, y: r[1] + Math.max(0, (r[3] - h) * 0.42), width: w, height: h }; }
      }
      for (const [sch, suf] of [['dark', ''], ['light', '-l']]) {
        await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: sch }] }); await sleep(shell ? 120 : 500);
        const s = await c.send('Page.captureScreenshot', { format: 'webp', quality: 80, captureBeyondViewport: true, clip: Object.assign({}, clip, { scale: 576 / clip.width }) }); fs.writeFileSync(path.join(OUT, page + suf + '.webp'), Buffer.from(s.data, 'base64'));
      }
      await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] }); idx[page] = info; console.log(page + (info.scene ? '#' + info.scene : ''), info.area || '');
    }
    c.close();
  }
  await Promise.all([1, 2, 3, 4, 5, 6, 7, 8].map(lane));
  const sorted = {}; Object.keys(idx).sort().forEach(k => { if (fs.existsSync(path.join(ROOT, k + '.html'))) sorted[k] = idx[k]; }); fs.writeFileSync(IDX, JSON.stringify(sorted, null, 1) + '\n');
  try { await root.send('Browser.close'); } catch (e) { } await sleep(400); try { br.kill(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 4, retryDelay: 200 }); } catch (e) { } process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
