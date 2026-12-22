// 从各页面源码收集选择题、简答题、病例题，生成模拟卷题库 src/sx-mock/bank.js
// 用法：node src/sx-mock/make-bank.js   （改过任何页面的题目后重新运行，再打包 sx-mock）
const fs = require('fs'), path = require('path'), vm = require('vm'), SRC = path.join(__dirname, '..');
const shell = fs.readFileSync(path.join(SRC, '_shared/shell.js'), 'utf8');
const mixOrder = new Function(shell.match(/  function mixOrder\(q\) \{[\s\S]*?\n  \}\n/)[0] + 'return mixOrder;')();
const mix = q => { const p = mixOrder(q); return p ? Object.assign({}, q, { o: p.map(i => q.o[i]), a: p.indexOf(q.a) }) : q; };
const AREAS = ['外科总论', '麻醉与复苏', '神经外科', '颈部与乳房', '胸心外科', '泌尿外科'];
const PA = { 'sx-fluid': 0, 'sx-acid': 0, 'sx-shock': 0, 'sx-infect': 0, 'sx-burn': 0, 'sx-base': 0, 'sx-tumor': 0, 'sx-ga': 1, 'sx-la': 1, 'sx-cpr': 1, 'sx-icp': 2, 'sx-head': 2, 'sx-cva': 2, 'sx-neck': 3, 'sx-breast': 3, 'sx-chest': 4, 'sx-lung': 4, 'sx-heart': 4, 'sx-aorta': 4, 'sx-uro': 5, 'sx-urotrauma': 5, 'sx-bph': 5, 'sx-urotumor': 5 };
const GA = { '水电酸碱与休克': 0, '感染与灭菌': 0, '烧伤': 0, '肿瘤': 0, '麻醉与复苏': 1, '神经外科': 2, '颈部与乳房': 3, '胸部与食管': 4, '心脏大血管': 4, '泌尿外科': 5, '外科总论': 0 };
const IA = { // 混合页面里按条目代号归类
  0: 'cvp sirs tnm multi urine hyperk prep shock burn prev tet copd hyper mix na water k child si bu1 bu2 bu3', 1: 'mh tox spinal pf last spin mh1 mh2 mh3', 2: 'base icp tent hema edh gcs cpp sah csdh fora br1 br2 br3',
  3: 'thy mass iodine thyca brca breast bmr masti fibro ptc thygl hy1 hy2 hy3', 4: 'stana hemo pneumo tube explore tension flail tamp acha empy ht1 ht2 ht3', 5: 'renal ureth bph bil blca heme stone he1 he2 he3' };
const idArea = {}; Object.entries(IA).forEach(([a, s]) => s.split(' ').forEach(i => { idArea[i] = +a; }));
function load(p) {
  let out = null; const fx = new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : fx, apply: () => fx, construct: () => fx }), cap = o => { out = o; };
  const some = o => new Proxy(o, { get: (t, k) => k in t ? t[k] : fx });
  vm.runInNewContext(fs.readFileSync(path.join(SRC, p, 'app.js'), 'utf8'), { window: { Shell: fx, Kit: fx, Anat: fx, Sx: some({ page: cap, table: () => '' }), Mini: some({ d: f => f }), Trap: { mount: cap }, Cases: some({ mount: cap, ans: () => '', warn: () => '' }), Mind: { mount: cap } }, document: fx, console, location: { search: '' } });
  return out;
}
const M = require('../manifest.js'), pages = {}, qs = [], stems = {}, seen = new Set(), stat = {}, short = [], cases = [];
const norm = s => s.replace(/[\s，。、；：:,.;（）()“”"'？?！!·\-—]/g, ''), plain = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\*\*/g, '');
const order = ['sx-recall1', 'sx-recall2', 'sx-a2'].concat(M.pages.map(p => p.id).filter(p => !/^sx-(recall|a2|mock)/.test(p)));
for (const p of order) {
  if (!fs.existsSync(path.join(SRC, p, 'app.js'))) continue;
  const d = load(p), trap = !d.quiz, group = {}; (d.items || d.cases || []).forEach(i => { group[i.id] = i.group; }); pages[p] = d.title || M.pages.find(x => x.id === p).title;
  const list = trap ? [].concat(...d.items.map(i => [Object.assign({ keep: i.kind !== 'adapt' && !/补全/.test(i.src || '') }, i)].concat(i.v ? [Object.assign({ id: i.id, group: i.group, src: '变式' }, i.v)] : []))) : d.quiz;
  const used = {};
  for (let x of list) {
    let area = PA[p]; if (area == null) area = idArea[x.id] != null ? idArea[x.id] : GA[group[x.id]]; if (area == null) { console.warn('没有归类', p, x.id); area = 0; }
    let q = x.q, t = /^(男|女|患儿|病人|病人拟|.{0,4}[岁月]|\d+ 岁|老年男性|中年男性|青年男性|成人，)/.test(q) ? 'C' : 'K', ck = '';
    if (p === 'sx-a2' && x.group === 'A3 串题') { t = 'L'; ck = x.id.slice(0, -1); if (/1$/.test(x.id)) { const i = q.lastIndexOf('。') + 1; stems[ck] = q.slice(0, i); q = q.slice(i); } else q = q.replace(/^（接上题）/, '').replace(/^（接上题：(.*?)）/, '$1。'); }
    const k = norm(x.q) + '|' + norm(x.o.join('')); if (seen.has(k)) continue; seen.add(k);
    const y = x.keep ? x : mix(x); used[x.id] = (used[x.id] || 0) + 1; stat[AREAS[area]] = (stat[AREAS[area]] || 0) + 1;
    qs.push([p.slice(3) + '/' + x.id + (used[x.id] > 1 ? '~' + used[x.id] : ''), t, p, x.id, area, trap ? plain(x.src) : '', plain(q), y.o.map(plain), y.a, plain(x.why), ck]);
  }
  if (p === 'sx-qa') d.items.forEach(i => short.push({ id: i.id, area: idArea[i.id], q: i.q, tag: i.tag, p: i.p, b: i.b.map(b => [b[0], b[1].map(l => l.replace(/\{\{|\}\}/g, '').replace('｜', '：'))]) }));
  if (p === 'sx-cases') d.cases.forEach(c => cases.push({ id: c.id, area: idArea[c.id], name: c.short, title: c.title, src: c.src, stem: c.stem.replace(/\[\d+:([^\]]*)\]/g, '$1'), qs: c.qs, dx: c.dx, ev: c.ev.map(e => e[1] + ' → ' + e[2]), ls: c.ls.map(l => [l.h, l.items]) }));
}
// 去重：真题页和专题页常考同一个点，题干和答案都很像的只留先出现的那道（order 里真题排在最前）
const grams = s => { const t = String(s).replace(/[^\u4e00-\u9fa5A-Za-z0-9₂₃⁺⁻]/g, ''), g = new Set(); for (let i = 0; i < t.length - 1; i++) g.add(t.slice(i, i + 2)); return g; };
const jac = (a, b) => { let n = 0; a.forEach(x => { if (b.has(x)) n++; }); return n / (a.size + b.size - n || 1); };
const nums = s => (String(s).match(/\d+(?:\.\d+)?/g) || []).filter(x => +x > 9).sort().join();
const all = qs.slice(), dup = []; qs.length = 0;
all.forEach(r => {
  const me = { r, s: grams(r[6]), a: grams(r[7][r[8]]) };
  const old = r[1] === 'L' ? null : qs.find(x => { if (x[1] === 'L') return false; const s = jac(x.g.s, me.s), a = jac(x.g.a, me.a); const n1 = nums(x[7][x[8]]), n2 = nums(r[7][r[8]]); if (nums(x[6]) !== nums(r[6]) && n1 !== n2) return false; if (n1 && n2 && !n1.split(',').some(v => n2.split(',').includes(v))) return false; return (s >= .45 && a >= .25) || (s >= .3 && a >= .55); });
  if (old) { dup.push(r[0] + ' ' + r[6].slice(0, 28) + ' ← 已有 ' + old[0] + ' ' + old[6].slice(0, 28)); return; }
  Object.defineProperty(r, 'g', { value: me, enumerable: false }); qs.push(r);
});
if (process.argv.includes('--dup')) dup.forEach(x => console.log(x));
const bank = { v: new Date().toISOString().slice(0, 10), areas: AREAS, pages, stems, qs, short, cases };
fs.writeFileSync(path.join(__dirname, 'bank.js'), '/* 模拟卷题库：由 make-bank.js 生成，请勿手改 */\nwindow.BANK = ' + JSON.stringify(bank) + ';\n');
const ty = {}; Object.keys(stat).forEach(k => { stat[k] = 0; }); qs.forEach(q => { ty[q[1]] = (ty[q[1]] || 0) + 1; stat[AREAS[q[4]]]++; });
console.log('去掉重复', dup.length, '选择题', qs.length, JSON.stringify(ty), JSON.stringify(stat), '简答', short.length, '病例', cases.length, '未归类简答', short.filter(s => s.area == null).map(s => s.id), cases.filter(s => s.area == null).map(s => s.id));
