// 由 src/manifest.js 生成每页的 src/<页面>/index.html 和仓库根目录的首页 index.html
// 用法：node src/_tools/mkpages.js
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '..'), ROOT = path.join(SRC, '..');
const M = require(path.join(SRC, 'manifest.js'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TRAP_CSS = `.pc{fill:var(--pan2);stroke:var(--line)}
.skinF{fill:var(--skin);stroke:var(--skin-edge);stroke-width:1.3}
.opt.live{cursor:pointer}
.opt.live:hover rect{stroke:var(--mut);stroke-width:2}
.chip.ok{box-shadow:inset 0 -3px 0 var(--ok)}
.chip.no{box-shadow:inset 0 -3px 0 var(--acc)}
.chip.on.no{box-shadow:inset 0 -3px 0 #fff}
.pane details{margin:12px 0;padding:8px 12px;border:1px solid var(--tipline);border-radius:10px;background:var(--tipbg)}
.pane summary{cursor:pointer;font-weight:700;color:var(--ok)}
.pane ul.olist{list-style:none;padding-left:0}
.ctrl button:disabled{opacity:.45;cursor:default}`;
const KIT_CSS = `.pc{fill:var(--pan2);stroke:var(--line)}
.sep{stroke:var(--line);stroke-width:1}
.conn{fill:none;stroke-width:1.6}`;
let made = 0;
for (const p of M.pages) {
  const dir = path.join(SRC, p.id);
  if (!fs.existsSync(path.join(dir, 'app.js'))) { console.log('skip (no app.js yet):', p.id); continue; }
  if (p.custom) { made++; continue; } // 自带 index.html 的页面（模拟卷）
  const libs = (p.libs || ['kit']).map(l => '<script src="../_shared/' + l + '.js"></script>').join('\n');
  const css = p.trapcss || (p.libs || ['kit']).indexOf('trap') >= 0 ? TRAP_CSS : KIT_CSS;
  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.meta || p.desc)}">
<link rel="stylesheet" href="../_shared/base.css">
<style>
${css}${p.css ? '\n' + p.css : ''}
</style>
<script>if(/[?&](embed|shot)\\b/.test(location.search))document.documentElement.classList.add('embed')</script>
</head>
<body>
<div id="app"></div>
<script src="../_shared/shell.js"></script>
${libs}
<script src="app.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  made++;
}
// 首页
let body = '';
for (const [sec, ids] of M.order) {
  const list = ids.map(id => M.pages.find(p => p.id === id)).filter(p => p && fs.existsSync(path.join(SRC, p.id, 'app.js')));
  if (!list.length) continue;
  body += '<h2>' + esc(sec) + '</h2>\n<ul>\n' + list.map(p => '<li><a href="' + p.id + '.html">' + esc(p.title) + '</a>：' + esc(p.desc) + '</li>').join('\n') + '\n</ul>\n';
}
const index = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>外科学图解</title>
<meta name="description" content="外科学（1）动画与交互图解：按人卫《外科学》第 10 版和近年期末考试回忆题整理的病例分析、简答、计算题、原题陷阱、模拟卷与各章图解。">
<style>
:root{color-scheme:light dark}
body{margin:0;font:16px/1.6 "Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif;background:#fff;color:#15191b}
main{max-width:760px;margin:0 auto;padding:40px 16px}
h1{font-size:30px;line-height:1.2;margin:0 0 6px}
h2{font-size:17px;margin:28px 0 6px;color:#5c686d;font-weight:600}
ul{padding-left:1.2em;margin:6px 0}
li{margin:8px 0}
a{color:#c2362f;font-weight:600}
p{color:#4f5b60}
.sub{margin:0 0 10px}
@media (prefers-color-scheme:dark){body{background:#0d1315;color:#e9eff1}a{color:#ff7b76}p,h2{color:#9fb2b8}}
</style>
</head>
<body>
<main>
<h1>外科学图解</h1>
<p class="sub">《外科学（1）》动画与交互图解，按人卫第 10 版（陈孝平、张英泽、兰平主编）和近年期末考试回忆题整理：总论、麻醉与复苏、神经外科、颈乳、胸心、泌尿。网址后加 <code>#代号</code> 可直接打开某一项，加 <code>?embed=1</code> 为笔记内嵌的精简模式。</p>
${body}<p>图形为程序绘制的教学示意，曲线与比例为近似；临床要点以所用教材为准。</p>
</main>
</body>
</html>
`;
fs.writeFileSync(path.join(ROOT, 'index.html'), index);
console.log('page html:', made, '· index.html written');
