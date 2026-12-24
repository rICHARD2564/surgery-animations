// 学科首页（卡片画廊）的模板。mkpages.js / mkindex.js 传入内容，返回整页 HTML
// 缩略图放在 assets/thumb/<页面代号>.webp，由 src/_tools/thumbs.js 重拍
const fs = require('fs'), path = require('path');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SUBJECTS = [['internal-medicine-animations', '内科学'], ['surgery-animations', '外科学'], ['neurology-animations', '神经病学'], ['infectious-diseases-animations', '传染病学'], ['pediatrics-animations', '儿科学']];
const BRAND = {"internal-medicine-animations":{"light":["#a2372f","#a2372f"],"dark":["#e39a8c","#e39a8c"]},"surgery-animations":{"light":["#1d6472","#1d6472"],"dark":["#86c1cc","#86c1cc"]},"neurology-animations":{"light":["#4c4a94","#4c4a94"],"dark":["#b1aee6","#b1aee6"]},"infectious-diseases-animations":{"light":["#336b47","#336b47"],"dark":["#97c8a3","#97c8a3"]},"pediatrics-animations":{"light":["#9a5e17","#9a5e17"],"dark":["#deb876","#deb876"]}};
const CSS = `:root{color-scheme:light dark;@@L@@--bg:#f5f2eb;--ink:#24272c;--mut:#686763;--line:#d8d1c2;--rule:#24272c;--th:#fbf9f4;
--serif:"Noto Serif SC","Source Han Serif SC","Songti SC","STSong","SimSun",serif;--sans:"Noto Sans SC","Source Han Sans SC","PingFang SC","MiSans","HarmonyOS Sans SC","Microsoft YaHei UI","Microsoft YaHei",system-ui,sans-serif}
@media (prefers-color-scheme:dark){:root{@@D@@--bg:#0e1013;--ink:#ece9e1;--mut:#a3a7ae;--line:#333941;--rule:#c9c6be;--th:#121519}}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:62px;scrollbar-width:thin}
body{margin:0;color:var(--ink);background:var(--bg);font:15px/1.75 var(--sans);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;min-height:100vh}
main{max-width:1280px;margin:0 auto;padding:18px 26px 48px}
a{color:inherit;text-decoration:none}
:is(a,input):focus-visible{outline:2px solid var(--brand);outline-offset:3px;border-radius:2px}
.subj{display:flex;flex-wrap:wrap;gap:2px 26px;padding:0 0 8px;border-bottom:1px solid var(--line)}
.subj a{position:relative;font:600 13.5px/1.9 var(--serif);letter-spacing:.16em;color:var(--mut);transition:color .15s}
.subj a:hover{color:var(--ink)}
.subj a[aria-current]{color:var(--brand)}
.subj a[aria-current]::after{content:"";position:absolute;left:0;right:.16em;bottom:-9px;height:2px;background:var(--brand)}
.hero{padding:40px 0 22px}
h1{margin:0;font:700 clamp(30px,4.6vw,44px)/1.3 var(--serif);letter-spacing:.04em}
.hero p{margin:12px 0 0;max-width:76ch;color:var(--mut);font-size:14.5px;line-height:1.85}
code{font:500 13.5px Consolas,"Cascadia Mono","Noto Sans SC","Microsoft YaHei UI","Microsoft YaHei",sans-serif;padding:0 1px;color:var(--brand)}
.nums{display:flex;gap:10px 0;flex-wrap:wrap;margin-top:22px}
.nums span{display:flex;align-items:baseline;gap:8px;padding:0 24px;border-left:1px solid var(--line);font-size:13px;color:var(--mut)}
.nums span:first-child{padding-left:0;border-left:0}
.nums b{font:600 27px/1.1 var(--serif);color:var(--ink);font-variant-numeric:lining-nums tabular-nums}
.find{position:sticky;top:0;z-index:4;display:flex;gap:26px;align-items:center;padding:9px 0;background:var(--bg);border-top:2px solid var(--rule);border-bottom:1px solid var(--line)}
.find input{flex:0 0 220px;font:inherit;font-size:14px;color:inherit;padding:4px 4px 4px 26px;border:0;border-radius:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='1.9' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='m15.5 15.5 5 5'/%3E%3C/svg%3E") 1px 50%/17px no-repeat;outline:0;-webkit-appearance:none;appearance:none}
.find input::placeholder{color:var(--mut);opacity:.9}
.jump{display:flex;gap:4px 20px;overflow-x:auto;scrollbar-width:none;flex:1;padding-left:26px;border-left:1px solid var(--line)}
.jump a{flex:none;font-size:13.5px;color:var(--mut)}
.jump a:hover{color:var(--brand)}
h2{display:flex;align-items:baseline;gap:14px;margin:38px 0 18px;font:700 21px/1.4 var(--serif);letter-spacing:.05em}
h2::after{content:"";order:2;flex:1;height:1px;background:var(--line);align-self:center}
h2 small{order:3;font:400 12.5px/1 var(--sans);letter-spacing:.02em;color:var(--mut)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(262px,1fr));gap:30px 26px}
main{counter-reset:pl}
.card{display:flex;flex-direction:column;counter-increment:pl}
.th{position:relative;display:block;aspect-ratio:16/9;overflow:hidden;background:var(--th);border:1px solid var(--line);transition:border-color .18s}
.th img{display:block;width:100%;height:100%;object-fit:cover}
.card:hover .th{border-color:var(--ink)}
.card h3{margin:11px 0 3px;font:700 16.5px/1.5 var(--serif);letter-spacing:.02em}
.card h3::before{content:"图版 " counter(pl);display:block;font:500 11.5px/1.5 var(--sans);letter-spacing:.08em;color:var(--brand);margin-bottom:1px}
.card h3 i{font:400 12px/1 var(--sans);letter-spacing:0;color:var(--mut);margin-left:9px;white-space:nowrap}
.card:hover h3 span{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px;text-decoration-color:var(--brand)}
.card p{margin:0;font-size:13px;line-height:1.72;color:var(--mut);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
.none{display:none;padding:30px 0;color:var(--mut)}
footer{margin-top:46px;padding-top:12px;border-top:1px solid var(--line);font-size:12.5px;color:var(--mut)}
[hidden]{display:none!important}
@media (max-width:760px){main{padding:12px 14px 32px}.subj{gap:2px 18px}.hero{padding:24px 0 18px}.nums span{padding:0 15px}.nums b{font-size:23px}.find{flex-wrap:wrap;gap:4px}.find input{flex:1 1 100%}.jump{flex:1 1 100%;padding-left:0;border-left:0}html{scroll-padding-top:92px}.grid{grid-template-columns:repeat(auto-fill,minmax(212px,1fr));gap:22px 16px}h2{margin:28px 0 14px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
@media print{.find,.none{display:none}body{background:#fff}.card{break-inside:avoid}}`;
const JS = `(function(){var q=document.querySelector('.find input'),S=[].slice.call(document.querySelectorAll('section')),n=document.querySelector('.none');
q.addEventListener('input',function(){var t=q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean),any=0;S.forEach(function(s){var c=0;[].forEach.call(s.querySelectorAll('.card'),function(a){var h=(a.textContent+' '+a.title).toLowerCase(),ok=t.every(function(w){return h.indexOf(w)>=0});a.hidden=!ok;if(ok)c++});s.hidden=!c;any+=c});n.style.display=any?'none':'block'});
document.addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement!==q){e.preventDefault();q.focus()}})})()`;

/* o: { repo, title, meta, sub(HTML), foot, sections: [[组名, [{ id, title, desc, tag }]]], nums: [[数字, 说明]] } */
module.exports = function (o) {
  const root = path.join(__dirname, '../..'), b = BRAND[o.repo], v = p => `--brand:${p[0]};--brand2:${p[1]};`;
  const card = p => {
    const th = 'assets/thumb/' + p.id, has = fs.existsSync(path.join(root, th + '.webp')), lt = fs.existsSync(path.join(root, th + '-l.webp'));
    const img = has ? `<picture>${lt ? `<source srcset="${th}.webp" media="(prefers-color-scheme:dark)">` : ''}<img src="${th}${lt ? '-l' : ''}.webp" alt="" width="576" height="324" loading="lazy" decoding="async"></picture>` : '';
    return `<a class="card" href="${p.id}.html" title="${esc(p.desc)}"><span class="th">${img}</span><h3><span>${esc(p.title)}</span>${p.tag ? `<i>${esc(p.tag)}</i>` : ''}</h3><p>${esc(p.desc)}</p></a>`;
  };
  const css = CSS.replace('@@L@@', v(b.light) + '--brand-ink:#fff;').replace('@@D@@', v(b.dark) + '--brand-ink:#14171b;');
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.meta)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='3' fill='${b.dark[0]}'/><path d='M16 10c-2.4-1.6-5-2-8-2v14c3 0 5.6.4 8 2 2.4-1.6 5-2 8-2V8c-3 0-5.6.4-8 2zm0 0v14' fill='none' stroke='#14171b' stroke-width='1.8' stroke-linejoin='round'/></svg>`)}">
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
