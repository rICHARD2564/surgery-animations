/* 水电解质紊乱图解：按人卫《外科学》第 10 版第三章第一至四节（p11–18）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr;
  var NA = '#5ea3ff', KK = '#f2b33d';

  // 一格“细胞 + 细胞外液”：返回 set(外液高低 0–1, 细胞大小)
  /* ---------- 细胞：膜、胞质颗粒、线粒体、内质网、核。以 (0,0) 为中心、半径 30×26 的单位图，返回 set(cx, cy, rx, ry) ---------- */
  function plCellX(g, c) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, CY = mx(c, 34, '#d8aab4'), G = S('g', { class: 'flat' }, g), B = A.solid(G, 'M-30,0 C-30,-15 -17,-26 1,-26 C18,-26 30,-14 30,1 C30,16 16,26 -1,26 C-18,26 -30,15 -30,0 Z', CY, { ao: 11, aoo: .5, rim: 1.8, sw: 1.7, edge: mx(c, 58, '#fff') }), I = B.inner, sd = 9, i, s = '', a = ''; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
    A.line(I, 'M-28,0 C-28,-14 -16,-24 1,-24 C17,-24 28,-13 28,1 C28,15 15,24 -1,24 C-17,24 -28,14 -28,0 Z', mx(c, 60, DK), .7, .6); for (i = 0; i < 70; i++) { var q = R() * 6.28, z = Math.sqrt(R()) * 25; s += 'M' + (Math.cos(q) * z).toFixed(1) + ',' + (Math.sin(q) * z * .86).toFixed(1) + 'h.1 '; } A.line(I, s, mx(c, 52, DK), 1, .6);
    [[-19, -9, 30], [17, 13, -24], [-13, 15, 12], [18, -12, 40]].forEach(function (m) { var M = S('g', { transform: 'translate(' + m[0] + ',' + m[1] + ') rotate(' + m[2] + ')' }, I); S('ellipse', { rx: 4.6, ry: 2.3, fill: A.grad('#c9704f', { hi: 50 }), stroke: '#7a3a24', 'stroke-width': .5 }, M); A.line(M, 'M-3,-.9 v1.7 M-1.4,-1.5 v2.2 M.3,-1 v2.2 M1.9,-1.400 v2 M3.2,-.8 v1.4', '#7a3a24', .5, .8); });
    A.line(I, 'M10,-9 C14,-4 14,4 10,9 M13,-10 C17.500,-4 17.500,4 13,10', mx(c, 58, '#fff'), 1, .55); for (i = 0; i < 9; i++) a += 'M' + (12 + Math.sin(i * .8) * 3).toFixed(1) + ',' + (-9 + i * 2.2).toFixed(1) + 'h.1 '; A.line(I, a, '#6b3a6e', 1.1, .8);
    var N = S('g', null, G), NB = A.solid(N, A.ell(0, 0, 9.600, 8.600), mx(c, 60, '#5a3a78'), { ao: 4, aoo: .5, rim: 1, sw: 1, edge: mx(c, 50, '#fff') }); A.line(NB.inner, 'M-5,-3 q2,-2 4,0 M1,4 q2,1 4,-1 M-6,2 q1,2 3,2 M3,-4 q2,0 3,2', '#2e1a44', 1, .6); S('circle', { cx: 1.600, cy: -.6, r: 2.3, fill: '#3a1c4e' }, N);
    G.set2 = function (cx, cy, rx, ry, k) { G.setAttribute('transform', 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + (rx / 30).toFixed(3) + ',' + (ry / 26).toFixed(3) + ')'); if (k) N.setAttribute('transform', 'scale(' + k.toFixed(3) + ')'); }; return G;
  }
  function cellBox(g, x, y, w, h, o) {
    o = o || {}; var G = S('g', null, g);
    S('rect', { x: x, y: y, width: w, height: h, rx: 10, fill: 'var(--pan)', stroke: 'var(--line)', 'stroke-width': 1.4 }, G);
    var cp = A.clipOf(G, 'M' + x + ',' + y + ' h' + w + ' v' + h + ' h' + -w + ' Z'), W = S('rect', { x: x, y: y, width: w, height: h, fill: 'var(--csf)', 'clip-path': cp }, G);
    var c = plCellX(G, 'var(--cb)');
    var R = o.r || 30;
    return { g: G, cell: c, set: function (lv, k) { W.setAttribute('y', y + h * (1 - lv)); W.setAttribute('height', h * lv); c.set2(x + w / 2, y + h * .56, R * k, R * .86 * k, Math.min(1.1, k) / k); }, cx: x + w / 2, cy: y + h * .56 };
  }

  function figComp(F, q) {
    // 体重 → 体液条
    var y0 = 40, H = 250, x = 34, w = 92;
    T(F, x + w / 2, 28, '体重 100%', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    S('rect', { x: x, y: y0, width: w, height: H, rx: 8, fill: 'var(--pan2)', stroke: 'var(--line)' }, F);
    [['细胞内液 40%', .4, 'var(--cb)'], ['组织间液 15%', .15, 'var(--stt)'], ['血浆 5%', .05, 'var(--blood)']].reduce(function (y, d, i) {
      var h = H * d[1], G = S('g', null, F); S('rect', { x: x, y: y, width: w, height: h, fill: K.mix(d[2], 45), stroke: d[2] }, G);
      var t = T(G, x + w + 10, y + h / 2 + 5, d[0], { 'font-size': 14, 'font-weight': 700 }); t.style.fill = d[2]; q.show(G, 500 + i * 700); return y + h;
    }, y0 + H * .4);
    var br = S('g', null, F); S('path', { d: 'M' + (x + w + 122) + ',' + (y0 + H * .8 + 4) + ' h8 v' + (H * .2 - 8) + ' h-8', fill: 'none', stroke: 'var(--mut)' }, br); K.text(br, x + w + 137, y0 + H * .9 + 4, '细胞外液 20%', { size: 13.5, bold: true }); q.show(br, 2600);
    K.text(F, x + w + 10, y0 + 52, '固体等 40%', { size: 13, cls: 't-mut' });
    // 细胞膜与钠钾泵
    var M = S('g', null, F); S('rect', { x: 20, y: 312, width: 380, height: 142, rx: 12, fill: 'var(--csf)' }, M);
    S('path', { d: 'M20,384 h380 v58 a12,12 0 0 1 -12,12 h-356 a12,12 0 0 1 -12,-12 Z', fill: 'color-mix(in srgb,var(--cb) 28%,var(--pan))' }, M);
    S('rect', { x: 20, y: 380, width: 380, height: 8, fill: 'var(--cb)' }, M); S('rect', { x: 186, y: 366, width: 48, height: 36, rx: 9, fill: 'var(--pan)', stroke: 'var(--cb)', 'stroke-width': 2 }, M); K.text(M, 246, 374, '钠钾泵：钠出、钾进', { size: 12.5, bold: true, color: C.pink });
    K.text(M, 32, 334, '细胞外：Na⁺ 为主', { size: 13.5, bold: true, color: C.blue }); K.text(M, 32, 446, '细胞内：K⁺ 为主', { size: 13.5, bold: true, color: C.amber });
    var na = [], kk = [], i; for (i = 0; i < 5; i++) { na.push(ion(M, 'Na⁺', NA)); kk.push(ion(M, 'K⁺', KK)); }
    function ion(p, s, c) { var G = S('g', null, p); S('circle', { r: 11, fill: c }, G); T(G, 0, 4, s, { 'font-size': 10.5, 'text-anchor': 'middle', 'font-weight': 700, fill: '#10171a' }); return G; }
    q.show(M, 3000);
    q.tick = function (t) {
      na.forEach(function (e, i) { var u = (t / 5200 + i / 5) % 1, x = u < .5 ? 199 : 199 + (u - .5) * 330, y = u < .5 ? 424 - u * 2 * 80 : 344 - Math.sin((u - .5) * 6.28) * 8; e.setAttribute('transform', 'translate(' + x + ',' + y + ')'); e.setAttribute('opacity', cl(Math.min(u, 1 - u) * 9, 0, 1)); });
      kk.forEach(function (e, i) { var u = (t / 5200 + i / 5 + .1) % 1, x = u < .5 ? 222 : 222 + (u - .5) * 300, y = u < .5 ? 340 + u * 2 * 80 : 420 + Math.sin((u - .5) * 6.28) * 6; e.setAttribute('transform', 'translate(' + x + ',' + y + ')'); e.setAttribute('opacity', cl(Math.min(u, 1 - u) * 9, 0, 1)); });
    };
  }

  // 三型对比：上排细胞图，下排对照表
  function drawThree(g, q) {
    var D = [['低渗性脱水', '失钠 > 失水', C.blue, .42, 1.3, '水进细胞'], ['等渗性脱水', '水钠成比例丢', C.green, .5, 1, '基本不移动'], ['高渗性脱水', '失水 > 失钠', C.red, .66, .7, '水出细胞']], B = [];
    D.forEach(function (d, i) {
      var x = 176 + i * 258, G = S('g', null, g), b = cellBox(G, x, 78, 236, 92, {}); B.push(b);
      var t = K.text(G, x, 70, d[0], { size: 16, bold: true, color: d[2] }); K.text(G, x + 236, 70, d[1], { size: 13, anchor: 'end', cls: 't-mut' });
      if (i !== 1) [[-1], [1]].forEach(function (s) { var out = i === 2 ? 1 : -1, a = out > 0 ? 36 : 82, c = out > 0 ? 82 : 44; K.arrow(G, b.cx + s[0] * a, b.cy, b.cx + s[0] * c, b.cy, { color: d[2], w: 2.6 }); });
      K.text(G, b.cx, 162, d[5], { size: 12.5, bold: true, anchor: 'middle', cls: 'halo' }); q.show(G, 300 + i * 900);
    });
    K.text(g, 24, 118, '细胞外液', { size: 13, bold: true, color: C.blue }); K.text(g, 24, 138, '都减少', { size: 13, cls: 't-mut' });
    var gr = K.grid(g, { x: 20, y: 184, cols: [146, 258, 258, 258], rh: 42, hh: 30, size: 13.5, head: ['', '低渗性', '等渗性', '高渗性'], hcolor: function (i) { return [null, C.blue, C.green, C.red][i]; }, boldCell: function (r, c) { return r === 0 || r === 2; }, color: function (r, c) { return r === 0 && c ? [null, C.blue, C.green, C.red][c] : null; }, rows: [
      ['血钠', '<135（定义写 <130）mmol/L', '135–150 mmol/L', '>150 mmol/L'],
      ['常见病因', '反复呕吐、胃肠减压后只补水或葡萄糖（最常见）', '急性肠外瘘、大量呕吐、肠梗阻、大面积烧伤早期', '饮水不足、高热大汗、尿崩症、过度通气'],
      ['口渴', '一般不渴', '不渴', '最早、最突出'],
      ['休克', '早而重（外液丢得最多）', '丢体重 5% 出现，6%–7% 更重', '重度才出现'],
      ['神经表现', '淡漠、腱反射减弱、昏迷', '一般无', '烦躁、谵妄、腱反射亢进'],
      ['尿比重', '低，<1.010；尿钠少', '增高', '高'],
      ['补什么', '含盐液或高渗盐水', '平衡盐溶液或等渗盐水', '口服水或 5% 葡萄糖，再适当补钠']] });
    q.show(gr.g, 1500); gr.rows.forEach(function (r, i) { q.at(3000 + i * 1000, function () { gr.hlRow(i); }); }); q.at(10200, function () { gr.hlRow(-1); });
    q.tick = function (t) { B.forEach(function (b, i) { var u = pr(t, 600 + i * 900, 2600 + i * 900); b.set(1 - (1 - D[i][3]) * u, 1 + (D[i][4] - 1) * u); }); };
  }

  // 血钠标尺
  function scale(F, q, x, zones, marks) {
    var y = function (v) { return 430 - (v - 110) * (390 / 60); }, G = S('g', null, F);
    zones.forEach(function (z, i) { var Z = S('g', null, F); S('rect', { x: x, y: y(z[1]), width: 34, height: y(z[0]) - y(z[1]), fill: K.mix(z[2], z[4] || 45), stroke: z[2], 'stroke-width': 1 }, Z); q.show(Z, 300 + i * 900); });
    [110, 120, 130, 135, 150, 160].forEach(function (v) { S('line', { x1: x - 6, x2: x, y1: y(v), y2: y(v), stroke: 'var(--mut)' }, G); T(G, x - 9, y(v) + 4, v, { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' }); });
    T(G, x + 17, 462, '血钠 mmol/L', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    return y;
  }
  function figHypo(F, q) {
    var y = scale(F, q, 60, [[135, 150, C.green, 0, 22], [130, 135, C.blue, 0, 25], [120, 130, C.amber, 0, 40], [110, 120, C.red, 0, 55]]);
    var L = [['轻度 130–<135', ['疲乏、头晕、手足麻木', '尿钠减少'], C.blue, 132.5], ['中度 120–<130', ['恶心呕吐、脉细速、血压不稳', '站立性晕倒，尿中几乎无钠氯'], C.amber, 125.5], ['重度 <120', ['神志不清、肌痉挛性抽痛', '腱反射减弱或消失、木僵、昏迷', '常有低血容量性休克'], C.red, 115]];
    var ys = [84, 196, 322];
    L.forEach(function (l, i) { var c = K.card(F, 128, ys[i], 276, 0, l[0], l[1], { color: l[2], size: 13.5, tsize: 15 }); S('path', { d: 'M96,' + y(l[3]) + ' L124,' + (ys[i] + 30), stroke: l[2], 'stroke-width': 1.6, fill: 'none' }, c.g); q.show(c.g, 1200 + i * 1100); });
    K.text(F, 128, 56, '正常 135–150', { size: 13.5, bold: true, color: C.green });
  }
  function figHyper(F, q) {
    var P = K.person(F, 112, 74, 1.02, {}), m = [P.mark('mouth', 'ring', { r: 11, color: C.red }), P.mark('head', 'ring', { r: 31, color: C.purple, dash: '4 3' })];
    K.text(F, 112, 46, '失水量占体重', { size: 14, bold: true, anchor: 'middle' });
    var L = [['轻度 2%–4%', '只有口渴', C.blue], ['中度 4%–6%', '极渴、尿少、唇舌干燥、眼窝下陷、烦躁、肌张力高、腱反射亢进', C.amber], ['重度 >6%', '躁狂、幻觉、谵妄、抽搐、昏迷、血压下降', C.red]], y = 60;
    L.forEach(function (l, i) { var c = K.card(F, 206, y, 200, 0, l[0], l[1], { color: l[2], size: 13.5, tsize: 15 }); y = c.bottom + 12; q.show(c.g, 900 + i * 1200); });
    q.show(m[0], 900); q.show(m[1], 3000);
    var bar = S('g', null, F); S('rect', { x: 206, y: y + 14, width: 200, height: 14, rx: 7, fill: 'var(--pan)', stroke: 'var(--line)' }, bar); var fl = S('rect', { x: 206, y: y + 14, width: 0, height: 14, rx: 7, fill: C.red }, bar); K.text(bar, 206, y + 48, '补水量：每丧失体重 1%', { size: 13 }); K.text(bar, 206, y + 68, '补 400–500 ml', { size: 15, bold: true, color: C.amber }); q.show(bar, 4600);
    q.tick = function (t) { fl.setAttribute('width', 200 * pr(t, 1000, 4600)); };
  }

  // 真题：高渗 → 低渗
  function drawCase(g, q) {
    S('rect', { x: 20, y: 52, width: 440, height: 474, rx: 14, class: 'pc' }, g);
    var ch = K.chart(g, { x: 84, y: 96, w: 352, h: 176, x0: 0, x1: 10, y0: 110, y1: 160, grid: true, yticks: [[120, '120'], [135, '135'], [150, '150']], xticks: [[1.6, '入院时'], [5, '只输 5% 葡萄糖'], [8.6, '复查']], ylabel: '血钠 mmol/L', bands: [{ from: 0, to: 3, color: C.red, label: '高渗性' }, { from: 3, to: 7, color: C.amber, label: '治疗' }, { from: 7, to: 10, color: C.blue, label: '低渗性' }], series: [{ pts: [[0, 150], [3, 150], [5, 138], [7, 125], [10, 122]], color: C.red, width: 3.4 }] });
    var a = K.text(g, 100, 128, '150', { size: 16, bold: true, color: C.red }), b = K.text(g, 400, 246, '122', { size: 16, bold: true, color: C.blue });
    var L = cellBox(g, 40, 326, 190, 130, { r: 40 }), R = cellBox(g, 250, 326, 190, 130, { r: 40 });
    K.text(g, 135, 482, '治疗前：细胞内脱水', { size: 13.5, bold: true, anchor: 'middle', color: C.red }); K.text(g, 135, 502, '口渴、烦躁，血压尚正常', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    var r1 = K.text(g, 345, 482, '治疗后：水进细胞', { size: 13.5, bold: true, anchor: 'middle', color: C.blue }), r2 = K.text(g, 345, 502, '循环不足加脑细胞肿胀', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    q.show(R.g, 5200); q.show(r1, 5200); q.show(r2, 5200); q.show(b, 5400); q.show(a, 300);
    X.stack(g, q, { x: 474, y: 52, w: 466, h: 474, t0: 1200, step: 1500, cards: [
      ['① 治疗前：高渗性脱水', ['依据：发热加吐泻 4 天，**剧烈口渴、烦躁、口唇干裂**、尿少，血钠 150', '机制：饮水不足加发热蒸发，失水多于失钠，细胞外液渗透压升高，水移出细胞'], C.red],
      ['② 治疗后：低渗性脱水', ['原因：只输 5% 葡萄糖、**没有补钠**，葡萄糖代谢后等于给了纯水', '机制：外液被稀释，水移入细胞 → 循环血量不足（血压降、脉快、静脉萎陷），脑细胞肿胀（嗜睡）'], C.blue],
      ['③ 现在怎么补', ['静脉输含盐液或高渗盐水；已有休克先补足血容量', '补钠量 =（正常血钠 − 实测）× 体重 × 0.6（女 0.5），分次给', '高渗盐水每小时不超过 **100–150 ml**，随时复查血钠'], C.green],
      ['④ 本来应该怎么做', ['5% 葡萄糖补水的同时**适当补钠**；降钠速度不超过 0.5–1.0 mmol/(L·h)'], C.purple]] });
    q.tick = function (t) { ch.to(10 * pr(t, 600, 6000)); L.set(1 - .3 * pr(t, 400, 2200), 1 - .3 * pr(t, 400, 2200)); R.set(1 - .5 * pr(t, 5200, 7000), 1 + .32 * pr(t, 5200, 7000)); };
  }

  function figHypoK(F, q) {
    K.text(F, 20, 30, '正常', { size: 14, bold: true, color: C.green }); var a = A.ecg(F, 18, 40, 384, 118, 'normal', { beats: 2.6, color: C.green, sw: 2.4 });
    K.text(F, 20, 190, '低钾', { size: 14, bold: true, color: C.blue }); var b = A.ecg(F, 18, 200, 384, 130, 'hypoK', { beats: 2.6, color: C.blue, sw: 2.4 });
    var m = [X.tag(F, b.X(1.42), b.Y(-.12), 214, 354, 'ST 段压低', { color: C.red }), X.tag(F, b.X(1.52), b.Y(.07), 262, 384, 'T 波低平、倒置', { color: C.amber }), X.tag(F, b.X(1.7), b.Y(.2), 306, 354, 'U 波', { color: C.acc, size: 15 })];
    q.seq(m, 2600, 900);
    var P = S('g', null, F); K.text(P, 20, 424, '瘫痪由下而上：四肢 → 躯干 → 呼吸肌', { size: 14, bold: true }); K.text(P, 20, 448, '肠麻痹：恶心、腹胀、肠鸣音消失', { size: 13.5, cls: 't-mut' }); q.show(P, 5400);
    q.tick = function (t) { a.reveal(t / 1800); b.reveal((t - 900) / 1900); };
  }
  function figDrip(F, q) {
    // 输液瓶
    var G = S('g', null, F); S('path', { d: 'M96,36 h88 v14 h10 v128 c0,18 -16,24 -26,30 v16 h-56 v-16 c-10,-6 -26,-12 -26,-30 v-128 h10 Z', fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2 }, G);
    S('path', { d: 'M88,92 h104 v86 c0,18 -16,24 -26,30 v14 h-52 v-14 c-10,-6 -26,-12 -26,-30 Z', fill: K.mix(C.amber, 40) }, G); T(G, 140, 140, 'KCl', { 'font-size': 20, 'text-anchor': 'middle', 'font-weight': 700 }); T(G, 140, 164, '≤3 g / L', { 'font-size': 15, 'text-anchor': 'middle', 'font-weight': 700 });
    S('path', { d: 'M140,224 v18 M126,242 h28 v44 c0,8 -28,8 -28,0 Z', fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2 }, G); S('path', { d: 'M140,292 C140,360 70,330 60,392 L56,430', fill: 'none', stroke: K.mix(C.amber, 70), 'stroke-width': 5 }, G);
    var drops = [0, 1, 2].map(function () { return S('ellipse', { cx: 140, cy: 250, rx: 3.4, ry: 5, fill: C.amber }, G); });
    // 尿袋
    var U = S('g', null, F); S('path', { d: 'M270,300 h100 v112 c0,10 -8,14 -16,14 h-68 c-8,0 -16,-4 -16,-14 Z', fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2 }, U); var fl = S('rect', { x: 272, y: 424, width: 96, height: 0, fill: 'var(--fat)', opacity: .85 }, U); [330, 360, 390].forEach(function (yy) { S('line', { x1: 270, x2: 284, y1: yy, y2: yy, stroke: 'var(--mut)' }, U); }); T(U, 320, 290, '尿量', { 'font-size': 14, 'text-anchor': 'middle', 'font-weight': 700 });
    var ok = K.pill(F, 320, 452, '>40 ml/h 才补', { color: C.green, solid: true, anchor: 'middle', size: 14 });
    var tags = [X.tag(F, 192, 120, 226, 96, '浓度 ≤40 mmol/L\n约氯化钾 3 g/L，即 0.3%', { color: C.amber, size: 14.5 }), X.tag(F, 154, 262, 200, 214, '速度 ≤20 mmol/h\n快了会心搏骤停', { color: C.red, size: 14.5 })];
    q.seq(tags, 900, 1300); q.show(U, 200); q.show(ok, 4200);
    q.tick = function (t) { drops.forEach(function (d, i) { var u = (t / 1500 + i / 3) % 1; d.setAttribute('cy', 244 + u * u * 38); d.setAttribute('opacity', u < .92 ? 1 : 0); }); var h = 84 * pr(t, 600, 4200); fl.setAttribute('y', 424 - h); fl.setAttribute('height', h); };
  }
  function figHyperK(F, q) {
    var R = [['正常', 'normal', C.green, 24, 92, 2.6], ['高钾：T 波高尖、QT 缩短', 'hyperK', C.amber, 152, 104, 2.6], ['更高：P 波消失、QRS 增宽', 'hyperK2', C.red, 292, 100, 2.4]], E = [];
    R.forEach(function (r, i) { var G = S('g', null, F); K.text(G, 20, r[3], r[0], { size: 14, bold: true, color: r[2] }); E.push(A.ecg(G, 18, r[3] + 10, 384, r[4], r[1], { beats: r[5], color: r[2], sw: 2.4 })); q.show(G, i * 1500); });
    var t1 = X.tag(F, E[1].X(1.5), E[1].Y(.85), 268, 172, '高尖 T 波', { color: C.acc, size: 14 }); q.show(t1, 3400);
    var s = K.text(F, 210, 440, '再往后：室颤或心搏骤停', { size: 15, bold: true, anchor: 'middle', color: C.red }); q.show(s, 5200);
    q.tick = function (t) { E.forEach(function (e, i) { e.reveal((t - i * 1500) / 1700); }); };
  }
  function drawIons(g, q) {
    var gr = K.grid(g, { x: 20, y: 54, cols: [112, 116, 262, 262, 168], rh: 68, hh: 30, size: 13, head: ['', '界值 mmol/L', '最常见的病因', '表现', '首要处理'], rows: [
      ['低钙血症', '<2.25', '甲状腺手术误切甲状旁腺、维生素 D 缺乏、慢性肾衰、急性胰腺炎', '口周和指尖麻木、手足抽搐、Chvostek 征阳性、喉痉挛；QT 延长', '10% 葡萄糖酸钙 10–20 ml 缓慢静注'],
      ['高钙血症', '>2.75', '甲状旁腺腺瘤或增生、恶性肿瘤骨转移、维生素 D 中毒', '乏力、便秘、尿路结石、病理性骨折；QT 缩短', '补容量加袢利尿剂；切腺瘤'],
      ['低镁血症', '<0.75', '长期禁食或肠外营养不补镁、腹泻、利尿剂', '肌震颤、手足搐搦、Chvostek 征阳性，似低钙；PR、QT 延长', '25% 硫酸镁 5–10 ml 稀释缓滴'],
      ['高镁血症', '>1.25', '肾衰竭（最常见）', '乏力、腱反射减退、弛缓性瘫痪；传导阻滞、心动过缓', '10% 葡萄糖酸钙 10–20 ml 静注，必要时透析'],
      ['低磷血症', '<0.8', '禁食、长期肠外营养未补磷、输大量葡萄糖加胰岛素', '肌无力，重者呼吸肌无力、昏迷', '补磷，兼顾低钾低镁'],
      ['高磷血症', '>1.6', '肾功能不全、甲状旁腺功能低下', '多无特殊，常继发低钙', '治原发病，重者血透']], color: function (r, c) { return c === 1 ? [C.blue, C.red][r % 2] : null; }, boldCell: function (r, c) { return c === 1; } });
    q.show(gr.g, 200); gr.rows.forEach(function (r, i) { q.at(900 + i * 1500, function () { gr.hlRow(i); }); }); q.at(10200, function () { gr.hlRow(-1); });
    q.show(K.text(g, 480, 516, '补钙后抽搐不停，想到同时缺镁；葡萄糖酸钙同时能对抗高钾和高镁', { size: 15, bold: true, anchor: 'middle', color: C.acc }), 9600);
  }

  X.page({
    title: '水电解质紊乱图解', sub: '第三章第一至四节：体液、三型脱水、钾与钙镁磷，含 2024、2025 连考两年的病例',
    items: [
      { id: 'comp', name: '体液分布与渗透压', short: '体液分布', group: '脱水', ref: '11', cap: '体液占体重 60%：细胞内 40%，组织间 15%，血浆 5%；血浆渗透压 280–310', fig: figComp, cards: [
        ['占体重多少', ['成人体液约 **60%**：细胞内液 40%，细胞外液 20%', '细胞外液 = 血浆 5% + 组织间液 15%'], C.blue],
        ['主要离子', ['细胞外：**Na⁺**；阴离子 Cl⁻、HCO₃⁻、蛋白质', '细胞内：**K⁺**；阴离子 HPO₄²⁻、蛋白质'], C.amber],
        ['渗透压', ['正常血浆渗透压 **280–310 mOsm/(kg·H₂O)**，细胞内外相等'], C.purple],
        ['怎样调节', ['缺水 → 渗透压升高 → **口渴**、抗利尿激素增多 → 肾少排水', '血容量下降 → 醛固酮增多 → 保钠保水'], C.green],
        ['酸碱度', ['动脉血 pH **7.35–7.45**；碳酸氢盐缓冲系统占血液缓冲量一半以上'], C.teal]],
        key: '细胞外看钠，细胞内看钾；渗透压 280–310，pH 7.35–7.45', diff: '总汇编里写渗透压 290–310，第 10 版 p11 原文是 280–310。' },
      { id: 'three', name: '三型脱水对比', short: '三型对比', group: '脱水', ref: '12–13', exam: ['病例常考'], tourMs: 15000, draw: drawThree, title: '三型脱水：看丢水多还是丢钠多', cap: '低渗不渴、休克早；高渗最渴、神志兴奋；等渗最常见于急性丢失',
        cards: [['低渗性脱水', ['失钠多于失水，血钠 <135（定义处写 <130）mmol/L，渗透压 <280', '水移入细胞：细胞外液丢得最多，**休克出现早**，不口渴'], C.blue], ['等渗性脱水', ['血钠 135–150，细胞外液减少，细胞内液基本不变', '不口渴；丢体重 5% 出现血容量不足，6%–7% 休克更重'], C.green], ['高渗性脱水', ['失水多于失钠，血钠 >150，渗透压 >310', '水移出细胞：**口渴最早**，神经兴奋（烦躁、谵妄）'], C.red]],
        key: '先问渴不渴：很渴是高渗；不渴再看血钠，低于 135 是低渗，正常是等渗', warn: '等渗性脱水处理不当会转型：继续蒸发失水变高渗，只补水变低渗。' },
      { id: 'hypo', name: '低渗性脱水：分度与补钠', short: '低渗性', group: '脱水', ref: '12', exam: ['2026.01 计算题'], fig: figHypo, cap: '130、120 两条线分三度；补钠量 =（正常 − 实测）× 体重 × 0.6，女性 0.5', cards: [
        ['最常见病因', ['大量消化液丢失后**只补水或葡萄糖**', '第三间隙积液、长期用排钠利尿剂、大面积烧伤只补水'], C.blue],
        ['化验', ['尿比重常 **<1.010**，尿钠、尿氯明显减少', '红细胞、血红蛋白、血细胞比容、尿素氮升高'], C.purple],
        ['补钠公式', ['需钠（mmol）=（血钠正常值 − 实测值）× 体重 × **0.6**（女 **0.5**）', '分次补：先补一部分解除急性症状，再按复查结果补'], C.amber],
        ['重度伴休克', ['**先补足血容量**，再纠正低钠', '高渗盐水滴速每小时不超过 **100–150 ml**'], C.red]],
        key: '低于 135 就算；130 以下中度，120 以下重度', warn: '真题“60 kg、血钠 130，补氯化钠多少”选项有 4.5 g 和 21 g，和旧版教材的例题对得上：女性，(142−130)×60×0.5 = 360 mmol，除以 17 约 21 g；当天补一半 10.5 g，加日需 4.5 g，共 15 g。先看清性别，再看问的是总量还是当天量。',
        diff: '第 10 版 p12 只给公式，没写正常值取 142、1 g 盐 = 17 mmol、先补半量加 4.5 g，这些是旧版教材的算法，做题仍会用到。' },
      { id: 'hyper', name: '高渗性脱水：分度与补水', short: '高渗性', group: '脱水', ref: '12–13', fig: figHyper, cap: '失水占体重 2%–4%、4%–6%、更多分三度；每 1% 补 400–500 ml，降钠每小时不超过 0.5–1.0', cards: [
        ['病因', ['喝不进：食管癌吞咽困难、危重病人给水不足', '丢得多：高热大汗、甲亢、大面积烧伤、尿崩症、甘露醇利尿、过度通气'], C.red],
        ['诊断', ['血钠 **>150 mmol/L** 或渗透压 >310', '尿比重高；红细胞、血细胞比容轻度升高'], C.purple],
        ['治疗分两步', ['先快速恢复细胞外液容量、纠正休克', '再慢慢补水：能喝就喝，不能喝静滴 **5% 葡萄糖**'], C.green],
        ['两条限速', ['补水量：每丧失体重 1% 补 **400–500 ml**，另加每日生理和继续丢失量', '血钠下降不超过 **0.5–1.0 mmol/(L·h)**，太快会脑水肿'], C.amber]],
        key: '高渗性脱水体内总钠也少，补水的同时要适当补钠', warn: '只输 5% 葡萄糖不补钠，会变成低渗性脱水：2024、2025 两年病例考的就是这个。' },
      { id: 'iso', name: '等渗性脱水与水中毒', short: '等渗与水中毒', group: '脱水', ref: '13–14', fw: 400, cap: '等渗首选平衡盐溶液；水中毒是体液多、血钠低，限水加利尿', fig: function (F, q) {
        var b1 = cellBox(F, 24, 60, 352, 150, { r: 46 }), b2 = cellBox(F, 24, 270, 352, 150, { r: 46 }); K.text(F, 24, 48, '等渗性脱水：外液少了，细胞大小不变', { size: 14, bold: true, color: C.green }); var t2 = K.text(F, 24, 258, '水中毒：外液多了，水还往细胞里进', { size: 14, bold: true, color: C.blue }); q.show(b2.g, 2600); q.show(t2, 2600); K.text(F, 200, 450, '脑细胞肿胀 → 颅内压增高', { size: 14, bold: true, anchor: 'middle', color: C.red });
        q.tick = function (t) { b1.set(1 - .5 * pr(t, 500, 2400), 1); b2.set(.62 + .34 * pr(t, 2800, 4800), 1 + .38 * pr(t, 3400, 6000)); }; }, cards: [
        ['等渗性脱水的病因', ['消化液急性丢失：肠外瘘、大量呕吐、腹泻', '丢在体内：腹腔感染、肠梗阻；大面积烧伤、大量放胸腹水'], C.green],
        ['治疗', ['尽快静滴**平衡盐溶液**或等渗盐水，监测心率、中心静脉压', '缺水纠正后血钾会被稀释，**防低钾**'], C.amber],
        ['水中毒（稀释性低钠）', ['血钠 <130、渗透压 <280，但**体钠总量正常或增多**', '最常见于肾功能不全；疼痛、失血、休克、大手术后抗利尿激素增多也会'], C.blue],
        ['水中毒的处理', ['轻者停止或限制摄水', '重者禁水加利尿：20% 甘露醇快滴、静注呋塞米'], C.red]],
        key: '同样低钠：低渗性脱水细胞外液少，要补盐；水中毒细胞外液多，要限水' },
      { id: 'case', name: '真题：高渗转低渗', short: '真题病例', group: '脱水', ref: '12–13', exam: ['2024.01 病例', '2025.01 病例'], tourMs: 13500, draw: drawCase, title: '同一个病人的两次脱水', cap: '45 岁男，吐泻发热 4 天，血钠 150，只输 5% 葡萄糖后血钠 122',
        cards: [['题干', ['男，45 岁，呕吐、腹泻伴发热 4 天，口渴剧烈，尿少；血压 110/80，烦躁，口唇干裂；血钠 150，尿钠 25', '只给 5% 葡萄糖后病情加重：面容憔悴、嗜睡，浅静脉萎陷，脉快、血压下降；血钠 122，尿钠 8'], C.blue]],
        ans: ['治疗前是**高渗性脱水**：发热加吐泻，剧烈口渴、烦躁、口唇干裂、尿少，血钠 150', '机制：摄水不足，加上发热蒸发和消化液丢失，**失水多于失钠**，水由细胞内移向细胞外', '加重的原因：只补 5% 葡萄糖、**未补钠**，转为**低渗性脱水**，水由细胞外移向细胞内，循环血量不足、脑细胞水肿', '现在：输含盐液或高渗盐水，已有休克先扩容；按公式分次补钠，高渗盐水每小时 ≤100–150 ml；监测血钠、尿量'],
        key: '“单给予 5% 葡萄糖”就是题眼：补了水没补钠', warn: '有同学争过“150 算不算高渗”。教材定义是 >150，150 正好卡线，但剧烈口渴、烦躁和随后的演变都指向高渗，答高渗并把这些依据写全。' },
      { id: 'hypok', name: '低钾血症', short: '低钾', group: '钾', ref: '14', fig: figHypoK, title: '低钾血症：先没力气，心电图出 U 波', cap: '血钾 <3.5；最早是肌无力；ST 压低、T 低平倒置、U 波', cards: [
        ['病因', ['吃不进：长期禁食、昏迷', '丢得多：呕吐、腹泻、胃肠减压、肠瘘；**呋塞米、噻嗪类**、肾衰多尿期', '进细胞：葡萄糖加胰岛素、**碱中毒**'], C.blue],
        ['表现', ['最早是**肌无力**，可有弛缓性瘫痪、腱反射减退', '肠麻痹：厌食、呕吐、腹胀', '心脏：窦速、传导阻滞、节律异常'], C.red],
        ['心电图', ['早期 ST 段压低，T 波降低、增宽或倒置', '随后 QT 延长、出现 **U 波**；重者 QRS 增宽、室速、房颤'], C.purple],
        ['诊断', ['血钾 **<3.5 mmol/L** 就能诊断；心电图只是辅助，不是每人都有改变'], C.green]],
        key: '低钾常带代谢性碱中毒和反常性酸性尿', warn: '病人伴严重脱水时低钾会被掩盖，补液稀释后才显出来，所以补液过程要复查血钾。' },
      { id: 'kfix', name: '静脉补钾四条线', short: '补钾', group: '钾', ref: '14–15', exam: ['高频数字'], fig: figDrip, cap: '浓度 ≤40 mmol/L，速度 ≤20 mmol/h，每天 3–6 g，尿量 >40 ml/h 再补', cards: [
        ['能吃就吃', ['轻度：含钾食物或**口服氯化钾**，最安全'], C.green],
        ['静脉补钾', ['总量：每天 40–80 mmol，约氯化钾 **3–6 g**（1 g = 13.4 mmol）', '浓度：每升不超过 **40 mmol**（约 3 g）', '速度：控制在 **20 mmol/h** 以下'], C.amber],
        ['见尿补钾', ['休克病人先恢复血容量，尿量超过 **40 ml/h** 再静脉补'], C.blue],
        ['例外', ['危及生命的心律失常或瘫痪：可更高浓度、更快速度', '必须走**中心静脉**加输注泵，持续心电监护'], C.red]],
        key: '绝不能静脉推注氯化钾；补进去的钾大多进细胞，血钾上升是暂时的，要反复查' },
      { id: 'hyperk', name: '高钾血症', short: '高钾', group: '钾', ref: '15', exam: ['高频简答'], fig: figHyperK, cap: '血钾 >5.5；T 波高尖；停钾、葡萄糖酸钙、碳酸氢钠、胰岛素加葡萄糖、利尿、树脂、透析', cards: [
        ['病因', ['进得多：口服或静脉补钾过多、**大量输库存血**', '排得少：**肾衰竭**、螺内酯、氨苯蝶啶、盐皮质激素不足', '细胞内移出：溶血、组织损伤、酸中毒'], C.red],
        ['表现', ['手足感觉异常、肢体软弱、腱反射减退', '心动过缓、传导阻滞，可**室颤或心搏骤停**'], C.purple],
        ['治疗（按这个顺序写）', ['**停用一切含钾药物和溶液**', '10% **葡萄糖酸钙** 10–20 ml 稀释后缓慢静注', '5% **碳酸氢钠** 250 ml 静滴', '10 U **胰岛素**加 10% 葡萄糖 300–500 ml，1 小时降 0.5–1.2 mmol/L', '呋塞米 40–100 mg；口服降钾树脂 15 g，每日 2–3 次', '**透析**：最快最有效，血透快于腹透'], C.green]],
        ans: ['立即停用一切含钾药物或溶液', '促使钾进入细胞：10% 葡萄糖酸钙 10–20 ml 缓慢静注（起效快、维持短）；5% 碳酸氢钠 250 ml；胰岛素 10 U 加 10% 葡萄糖 300–500 ml', '利尿剂排钾：呋塞米 40–100 mg（肾功能差者效果差）', '阳离子交换树脂口服或灌肠', '透析：血液透析最快最有效'],
        key: '心电图：低钾看 U 波，高钾看高尖 T 波', warn: '葡萄糖酸钙的作用是对抗钾对心肌的毒性，本身不降血钾；第 10 版把它排在“促使钾转入细胞内”的第①条，答题照教材顺序写不会丢分。' },
      { id: 'ions', name: '钙、镁、磷紊乱', short: '钙镁磷', group: '钾', ref: '15–18', tourMs: 14500, draw: drawIons, title: '钙镁磷：抓界值、一个病因、一个处理', cap: '低钙抽搐用 10% 葡萄糖酸钙；低镁像低钙；高镁最常见于肾衰',
        grid: [['紊乱', '界值', '常见病因', '表现', '处理'], [['低钙', '<2.25', '误切甲状旁腺、维生素 D 缺乏、肾衰、胰腺炎', '手足抽搐、Chvostek 征、QT 延长', '10% 葡萄糖酸钙 10–20 ml 缓慢静注'], ['高钙', '>2.75', '甲状旁腺腺瘤、骨转移', '乏力、便秘、结石、QT 缩短', '补液加袢利尿剂、切腺瘤'], ['低镁', '<0.75', '禁食、腹泻、利尿剂', '震颤、搐搦，似低钙', '25% 硫酸镁 5–10 ml'], ['高镁', '>1.25', '肾衰竭', '腱反射减退、传导阻滞', '葡萄糖酸钙、透析'], ['低磷', '<0.8', '长期肠外营养未补磷', '肌无力、昏迷', '补磷'], ['高磷', '>1.6', '肾功能不全', '继发低钙', '治原发病、血透']]],
        key: '手足抽搐先想低钙，补钙无效想低镁' }
    ],
    tableName: '三型脱水速查',
    table: X.table(['', '低渗性', '等渗性', '高渗性'], [['血钠', '<135（定义 <130）', '135–150', '>150'], ['渗透压', '<280', '280–310', '>310'], ['丢失', '钠 > 水', '等比例', '水 > 钠'], ['细胞', '肿胀', '不变', '皱缩'], ['口渴', '无', '无', '明显'], ['休克', '早', '丢体重 5% 起', '晚'], ['尿比重', '<1.010', '高', '高'], ['补液', '含盐液、高渗盐水', '平衡盐', '5% 葡萄糖，适当补钠'], ['限速', '高渗盐水 ≤100–150 ml/h', '看心率和 CVP', '降钠 ≤0.5–1.0 mmol/(L·h)']]) +
      '<h3>钾的数字</h3>' + X.table(['', '低钾', '高钾'], [['界值', '<3.5', '>5.5'], ['心电图', 'ST 压低、T 低平、U 波', 'T 波高尖、QT 缩短、QRS 增宽、P 波消失'], ['常伴', '代谢性碱中毒', '代谢性酸中毒'], ['处理', '浓度 ≤40 mmol/L，速度 ≤20 mmol/h，3–6 g/d，尿 >40 ml/h', '停钾、钙剂、碳酸氢钠、胰岛素加糖、利尿、树脂、透析']]),
    quiz: [
      { id: 'comp', q: '正常血浆渗透压（第 10 版）是', o: ['260–280 mOsm/(kg·H₂O)', '280–310 mOsm/(kg·H₂O)', '290–330 mOsm/(kg·H₂O)', '310–340 mOsm/(kg·H₂O)'], a: 1, why: '第 10 版 p11：280–310。低于 280 见于低渗，高于 310 见于高渗。' },
      { id: 'comp', q: '细胞外液最主要的阳离子是', o: ['K⁺', 'Mg²⁺', 'Na⁺', 'Ca²⁺'], a: 2, why: '细胞外是 Na⁺，细胞内是 K⁺。' },
      { id: 'three', q: '下列哪种表现最支持高渗性脱水', o: ['早期即有休克', '明显口渴', '尿比重低于 1.010', '腱反射减弱'], a: 1, why: '高渗性脱水细胞外液渗透压升高，刺激下丘脑，口渴最早。其余三项指向低渗性脱水。' },
      { id: 'hypo', q: '低渗性脱水最常见的原因是', o: ['大量出汗', '消化液大量丢失后只补水或葡萄糖', '尿崩症', '饮水不足'], a: 1, why: '丢的是含钠消化液，补的却是水，钠越来越少。' },
      { id: 'hypo', q: '女性，60 kg，血钠 130 mmol/L，血钠正常值按 142 计算，需补钠', o: ['432 mmol', '360 mmol', '300 mmol', '180 mmol'], a: 1, why: '(142−130)×60×0.5 = 360 mmol，约合氯化钠 21 g。男性才乘 0.6。' },
      { id: 'hypo', q: '重度低渗性脱水出现休克，首先应', o: ['快速静滴高渗盐水 500 ml/h', '先补足血容量', '静推氯化钾', '限制摄水'], a: 1, why: '先改善微循环和灌注，再纠正低钠；高渗盐水每小时不超过 100–150 ml。' },
      { id: 'hyper', q: '纠正高渗性脱水时，血钠下降速度一般不超过', o: ['0.1–0.2 mmol/(L·h)', '0.5–1.0 mmol/(L·h)', '2–3 mmol/(L·h)', '5 mmol/(L·h)'], a: 1, why: '过快会引起脑水肿。' },
      { id: 'hyper', q: '高渗性脱水病人估计失水占体重 5%，纠正失水约需补液', o: ['500–800 ml', '1000–1200 ml', '2000–2500 ml', '4000–5000 ml'], a: 2, why: '每丧失体重 1% 补 400–500 ml，5% 即 2000–2500 ml，另加每日生理需要和继续丢失。' },
      { id: 'iso', q: '治疗等渗性脱水最常用的液体是', o: ['平衡盐溶液', '5% 葡萄糖', '3% 氯化钠', '20% 甘露醇'], a: 0, why: '平衡盐接近血浆成分，大量输注不易引起高氯性酸中毒。' },
      { id: 'iso', q: '水中毒与低渗性脱水的根本区别是', o: ['血钠高低', '血浆渗透压高低', '体液总量是增多还是减少', '有无恶心呕吐'], a: 2, why: '两者血钠、渗透压都低；水中毒体液增多、体钠正常或增多，低渗性脱水细胞外液减少。' },
      { id: 'case', q: '吐泻发热、血钠 150 的病人只输 5% 葡萄糖后嗜睡、血压下降、血钠 122，此时应', o: ['继续输 5% 葡萄糖', '输含盐溶液并扩容', '静滴甘露醇', '限制输液'], a: 1, why: '已转为低渗性脱水并有血容量不足，要补含盐液、先扩容。' },
      { id: 'hypok', q: '低钾血症最早的临床表现是', o: ['肌无力', '肠麻痹', '室颤', '手足抽搐'], a: 0, why: '先四肢无力，再到躯干和呼吸肌。手足抽搐是低钙。' },
      { id: 'hypok', q: '低钾血症的典型心电图改变是', o: ['T 波高尖', 'T 波低平或倒置并出现 U 波', 'QT 间期缩短', 'ST 段弓背抬高'], a: 1, why: 'T 波高尖是高钾，QT 缩短见于高钾、高钙。' },
      { id: 'kfix', q: '关于静脉补钾，错误的是', o: ['浓度不超过 40 mmol/L', '速度控制在 20 mmol/h 以下', '尿量超过 40 ml/h 后再补', '严重低钾可直接静脉推注 10% 氯化钾'], a: 3, why: '静脉推注氯化钾可致心搏骤停。危重者走中心静脉加输注泵，并持续心电监护。' },
      { id: 'hyperk', q: '高钾血症病人心率 40 次/分、QRS 增宽，最先给的药是', o: ['呋塞米', '降钾树脂', '10% 葡萄糖酸钙', '螺内酯'], a: 2, why: '先对抗心肌毒性，起效最快；螺内酯保钾，禁用。' },
      { id: 'hyperk', q: '降低血钾最快速有效的方法是', o: ['口服树脂', '呋塞米', '血液透析', '腹膜透析'], a: 2, why: '血液透析清除钾的速度明显快于腹膜透析。' },
      { id: 'ions', q: '甲状腺术后第 2 天手足抽搐，应立即', o: ['静滴硫酸镁', '缓慢静注 10% 葡萄糖酸钙', '口服维生素 D', '静推地西泮后观察'], a: 1, why: '误伤甲状旁腺致低钙，10% 葡萄糖酸钙 10–20 ml 缓慢静注。' }
    ]
  });
})();
