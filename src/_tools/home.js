// 学科首页（卡片画廊）的模板。mkpages.js / mkindex.js 传入内容，返回整页 HTML
// 缩略图放在 assets/thumb/<页面代号>.webp，由 src/_tools/thumbs.js 重拍
const fs = require('fs'), path = require('path');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SUBJECTS = [['internal-medicine-animations', '内科学'], ['surgery-animations', '外科学'], ['neurology-animations', '神经病学'], ['infectious-diseases-animations', '传染病学'], ['pediatrics-animations', '儿科学']];
const BRAND = {"internal-medicine-animations":{"light":["#dc3d5c","#ee7a3a"],"dark":["#ff8a9c","#ffb98a"]},"surgery-animations":{"light":["#0a86a4","#3a6fe6"],"dark":["#56d8ea","#86b0ff"]},"neurology-animations":{"light":["#5a57ec","#a349e6"],"dark":["#a3abff","#dca4ff"]},"infectious-diseases-animations":{"light":["#0a9066","#5f9a10"],"dark":["#5fe3ae","#bfe86f"]},"pediatrics-animations":{"light":["#d9731a","#e2477a"],"dark":["#ffc46b","#ff9bb0"]}};
const CSS = `:root{color-scheme:light dark;@@L@@--bg:#eef1fb;--pan:#fff;--ink:#1a2142;--mut:#525d82;--glass:rgba(255,255,255,.74);--gl:rgba(90,110,190,.17);--sh:rgba(40,55,130,.28);--th:#111934;
--font:"Segoe UI","Noto Sans SC","MiSans","PingFang SC","HarmonyOS Sans SC","Microsoft YaHei UI","Microsoft YaHei","Hiragino Sans GB",system-ui,sans-serif}
@media (prefers-color-scheme:dark){:root{@@D@@--bg:#0a0f20;--pan:#151c37;--ink:#ecf0fc;--mut:#a9b5d6;--glass:rgba(23,31,62,.62);--gl:rgba(150,168,255,.16);--sh:rgba(0,0,0,.75)}}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:74px}
body{margin:0;color:var(--ink);background:var(--bg);font:15px/1.7 var(--font);-webkit-font-smoothing:antialiased;min-height:100vh}
body::before{content:"";position:fixed;inset:0;z-index:-1;background:radial-gradient(56rem 30rem at 4% -10%,color-mix(in srgb,var(--brand) 26%,transparent),transparent 72%),radial-gradient(48rem 26rem at 104% -4%,color-mix(in srgb,var(--brand2) 22%,transparent),transparent 72%),radial-gradient(54rem 30rem at 60% 112%,color-mix(in srgb,#22b8e6 13%,transparent),transparent 70%),var(--bg)}
main{max-width:1360px;margin:0 auto;padding:16px 20px 44px}
a{color:inherit;text-decoration:none}
:is(a,input):focus-visible{outline:2px solid var(--brand);outline-offset:3px}
.subj{display:flex;flex-wrap:wrap;gap:4px;width:max-content;max-width:100%;padding:4px;border-radius:15px;background:var(--glass);border:1px solid var(--gl)}
.subj a{padding:4px 15px;border-radius:11px;font-size:13.5px;font-weight:600;color:var(--mut);transition:color .15s,background .15s}
.subj a:hover{color:var(--ink);background:color-mix(in srgb,var(--brand) 14%,transparent)}
.subj a[aria-current]{color:var(--brand-ink);font-weight:700;background:linear-gradient(120deg,var(--brand),var(--brand2));box-shadow:0 8px 20px -10px var(--brand)}
.hero{padding:26px 2px 12px}
h1{margin:0;font-size:clamp(30px,5.4vw,46px);line-height:1.2;font-weight:800;letter-spacing:.01em;background:linear-gradient(96deg,var(--ink) 18%,var(--brand) 68%,var(--brand2));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;width:max-content;max-width:100%}
.hero p{margin:9px 0 0;max-width:80ch;color:var(--mut);font-size:14.5px}
code{font:600 12.5px ui-monospace,Consolas,monospace;padding:1px 7px;border-radius:7px;background:color-mix(in srgb,var(--brand) 15%,transparent);color:color-mix(in srgb,var(--brand) 60%,var(--ink))}
.nums{display:flex;gap:9px;flex-wrap:wrap;margin-top:15px}
.nums span{padding:6px 16px 7px;border-radius:14px;background:var(--glass);border:1px solid var(--gl);font-size:12.5px;color:var(--mut)}
.nums b{font-size:20px;font-weight:800;color:var(--ink);margin-right:6px;font-variant-numeric:tabular-nums}
.find{position:sticky;top:0;z-index:4;display:flex;gap:10px;align-items:center;margin:0 -8px;padding:12px 8px;background:linear-gradient(var(--bg) 60%,transparent)}
.find input{flex:0 1 280px;font:inherit;font-size:14px;color:inherit;padding:7px 15px 7px 38px;border-radius:13px;border:1px solid var(--gl);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238b98c4' stroke-width='2.2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='6.500'/%3E%3Cpath d='m16 16 4.500 4.500'/%3E%3C/svg%3E") 12px 50%/17px no-repeat,var(--pan)}
.find input::placeholder{color:var(--mut);opacity:.85}
.jump{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:1}
.jump a{flex:none;padding:5px 13px;border-radius:11px;font-size:13px;font-weight:600;color:var(--mut);background:color-mix(in srgb,var(--mut) 13%,transparent)}
.jump a:hover{color:var(--ink);background:color-mix(in srgb,var(--brand) 20%,transparent)}
h2{display:flex;align-items:center;gap:10px;margin:22px 0 12px;font-size:19px;line-height:1.35;font-weight:800}
h2::before{content:"";width:5px;height:20px;border-radius:4px;background:linear-gradient(180deg,var(--brand),var(--brand2))}
h2 small{font-size:12.5px;font-weight:500;color:var(--mut)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(258px,1fr));gap:15px}
.card{display:flex;flex-direction:column;border-radius:19px;overflow:hidden;background:var(--glass);border:1px solid var(--gl);box-shadow:0 18px 38px -26px var(--sh);transition:transform .22s cubic-bezier(.2,.8,.3,1),border-color .2s,box-shadow .22s}
.card:hover{transform:translateY(-4px);border-color:color-mix(in srgb,var(--brand) 60%,transparent);box-shadow:0 26px 46px -24px color-mix(in srgb,var(--brand) 55%,var(--sh))}
.th{position:relative;aspect-ratio:16/9;overflow:hidden;background:var(--th)}
.th img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.2,.8,.3,1)}
.card:hover img{transform:scale(1.045)}
.th i{position:absolute;right:9px;bottom:9px;font:600 11.5px/1.6 var(--font);color:#eef2ff;padding:1px 9px;border-radius:999px;background:rgba(9,14,32,.72);border:1px solid rgba(160,176,255,.22)}
.card h3{margin:12px 15px 3px;font-size:15.5px;line-height:1.45;font-weight:700}
.card p{margin:0 15px 14px;font-size:12.8px;line-height:1.65;color:var(--mut);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
.none{display:none;padding:26px 4px;color:var(--mut)}
footer{margin-top:30px;font-size:12.5px;color:var(--mut)}
[hidden]{display:none!important}
@media (max-width:760px){main{padding:12px 11px 30px}.hero{padding-top:18px}.find{flex-wrap:wrap}.find input{flex:1 1 100%}.jump{flex:1 1 100%}html{scroll-padding-top:112px}.grid{grid-template-columns:repeat(auto-fill,minmax(212px,1fr));gap:11px}.card{border-radius:16px}.card h3{font-size:14.5px;margin:10px 12px 2px}.card p{margin:0 12px 12px;font-size:12.3px}.subj a{padding:4px 11px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}`;
const JS = `(function(){var q=document.querySelector('.find input'),S=[].slice.call(document.querySelectorAll('section')),n=document.querySelector('.none');
q.addEventListener('input',function(){var t=q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean),any=0;S.forEach(function(s){var c=0;[].forEach.call(s.querySelectorAll('.card'),function(a){var h=(a.textContent+' '+a.title).toLowerCase(),ok=t.every(function(w){return h.indexOf(w)>=0});a.hidden=!ok;if(ok)c++});s.hidden=!c;any+=c});n.style.display=any?'none':'block'});
document.addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement!==q){e.preventDefault();q.focus()}})})()`;

/* o: { repo, title, meta, sub(HTML), foot, sections: [[组名, [{ id, title, desc, tag }]]], nums: [[数字, 说明]] } */
module.exports = function (o) {
  const root = path.join(__dirname, '../..'), b = BRAND[o.repo], v = p => `--brand:${p[0]};--brand2:${p[1]};`;
  const card = p => {
    const th = 'assets/thumb/' + p.id + '.webp', has = fs.existsSync(path.join(root, th));
    return `<a class="card" href="${p.id}.html" title="${esc(p.desc)}"><span class="th">${has ? `<img src="${th}" alt="" width="576" height="324" loading="lazy" decoding="async">` : ''}${p.tag ? `<i>${esc(p.tag)}</i>` : ''}</span><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p></a>`;
  };
  const css = CSS.replace('@@L@@', v(b.light) + '--brand-ink:#fff;').replace('@@D@@', v(b.dark) + '--brand-ink:#10152c;');
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.meta)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='${b.dark[0]}'/><stop offset='1' stop-color='${b.dark[1]}'/></linearGradient></defs><rect width='32' height='32' rx='9' fill='url(#g)'/><path d='M12.500 9.500 22.500 16l-10 6.500z' fill='#10152c'/></svg>`)}">
<style>
${css}
</style>
</head>
<body>
<main>
<nav class="subj" aria-label="学科">${SUBJECTS.map(([r, n]) => `<a href="${r === o.repo ? './' : '../' + r + '/'}"${r === o.repo ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
<header class="hero">
<h1>${esc(o.title)}</h1>
<p>${o.sub}</p>
<div class="nums">${o.nums.map(([n, t]) => `<span><b>${n}</b>${esc(t)}</span>`).join('')}</div>
</header>
<div class="find"><input type="search" placeholder="搜病名、考点…" aria-label="搜索图解">${o.sections.length > 1 ? `<nav class="jump" aria-label="分组">${o.sections.map(([s], i) => `<a href="#s${i + 1}">${esc(s)}</a>`).join('')}</nav>` : ''}</div>
${o.sections.map(([s, list], i) => `<section id="s${i + 1}">
<h2>${esc(s)}<small>${list.length} 页</small></h2>
<div class="grid">
${list.map(card).join('\n')}
</div>
</section>`).join('\n')}
<p class="none">没有找到。换个更短的词试试。</p>
<footer>${esc(o.foot)}</footer>
</main>
<script>${JS}</script>
</body>
</html>
`;
};
