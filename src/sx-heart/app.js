/* 心脏疾病图解：按人卫《外科学》第 10 版第三十二章（p294–312）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;
  var VE = '#5f8ff0', AR = '#f0524e';
  // 沿路径流动的血液小点：画在心脏自己的坐标系里
  function flow(H, d, color, n, ms, r) { var p = P(H.g, d, 'none', 'none', 0), L = p.getTotalLength(), D = [], i; for (i = 0; i < n; i++) D.push(S('circle', { r: r || 5, fill: color, stroke: '#fff', 'stroke-width': .8 }, H.g)); return function (t, a) { D.forEach(function (c, k) { var q = p.getPointAtLength(((t / ms + k / n) % 1) * L); c.setAttribute('cx', q.x.toFixed(1)); c.setAttribute('cy', q.y.toFixed(1)); c.setAttribute('opacity', a == null ? 1 : a); }); }; }
  var DV = 'M-92,-146 L-90,-60 C-84,-24 -66,0 -60,44 C-54,98 -30,104 -26,56 L-24,-16 C-26,-56 -20,-84 14,-96 C34,-102 46,-98 60,-92', DA = 'M112,-50 C84,-60 62,-30 60,20 C58,96 28,124 20,70 L12,-20 C12,-70 6,-112 20,-128 C40,-146 78,-140 84,-108';
  function hot(e, c, k) { e.style.fill = K.mix(c, k); }

  /* ---------- 体外循环 ---------- */
  function figCpb(F, q) {
    var H = A.heart(F, 128, 132, .62, { label: false }); K.text(F, 128, 246, '心脏停跳，手术野无血', { size: 13.5, bold: true, anchor: 'middle' });
    var LV = 'M70,96 C20,110 22,250 60,300 L60,346', D1 = 'M92,392 H178', D2 = 'M232,392 C290,392 336,372 336,336', D3 = 'M336,262 V214', D4 = 'M336,150 C336,40 210,14 156,48'; [[LV, 'var(--vein)'], [D1, 'var(--vein)'], [D2, 'var(--vein)'], [D3, 'var(--blood)'], [D4, 'var(--blood)']].forEach(function (l) { P(F, l[0], 'none', l[1], 9, { opacity: .55, 'stroke-linecap': 'round' }); });
    S('rect', { x: 24, y: 346, width: 72, height: 74, rx: 10, fill: 'var(--pan)', stroke: 'var(--vein)', 'stroke-width': 2.4 }, F); K.text(F, 60, 388, '贮血器', { size: 14.5, bold: true, anchor: 'middle' });
    S('circle', { cx: 205, cy: 392, r: 32, fill: 'var(--pan)', stroke: C.amber, 'stroke-width': 2.8 }, F); var RT = S('g', null, F); P(RT, 'M0,-24 V24', 'none', C.amber, 7); S('circle', { cx: 0, cy: -22, r: 7, fill: C.amber }, RT); S('circle', { cx: 0, cy: 22, r: 7, fill: C.amber }, RT); K.text(F, 205, 446, '血泵＝人工心', { size: 15, bold: true, anchor: 'middle', color: C.amber });
    S('rect', { x: 276, y: 262, width: 120, height: 74, rx: 12, fill: K.mix(C.purple, 14), stroke: C.purple, 'stroke-width': 2.4 }, F); K.text(F, 336, 292, '氧合器＝人工肺', { size: 14.5, bold: true, anchor: 'middle', color: C.purple }); K.text(F, 336, 316, '加变温器', { size: 13.5, anchor: 'middle' }); S('rect', { x: 290, y: 150, width: 92, height: 64, rx: 12, fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2.2 }, F); K.text(F, 336, 178, '过滤器', { size: 14.5, bold: true, anchor: 'middle' }); K.text(F, 336, 199, '滤微栓', { size: 13, anchor: 'middle' });
    var paths = [[LV, VE], [D1, VE], [D2, VE], [D3, AR], [D4, AR]].map(function (l) { var p = P(F, l[0], 'none', 'none', 0), n = p.getTotalLength(), m = Math.max(2, Math.round(n / 46)), D = []; for (var i = 0; i < m; i++) D.push(S('circle', { r: 5, fill: l[1], stroke: '#fff', 'stroke-width': .8 }, F)); return [p, n, D]; }); K.text(F, 14, 28, '腔静脉引出', { size: 13.5, bold: true, color: C.blue }); K.text(F, 268, 32, '回到升主动脉', { size: 13.5, bold: true, color: C.red });
    q.tick = function (t) { RT.setAttribute('transform', 'translate(205,392) rotate(' + (t / 6 % 360).toFixed(1) + ')'); paths.forEach(function (p) { p[2].forEach(function (c, i) { var a = p[0].getPointAtLength((((t * .075) / p[1] + i / p[2].length) % 1) * p[1]); c.setAttribute('cx', a.x.toFixed(1)); c.setAttribute('cy', a.y.toFixed(1)); }); }); };
  }

  /* ---------- 三类先心病 ---------- */
  function drawShunt(g, q) {
    var W = [['左向右分流', C.red, '平时不青紫，晚期才青紫', '房缺、室缺、动脉导管未闭、主动脉窦瘤破裂'], ['右向左分流', C.blue, '持续青紫', '法洛四联症、完全型大动脉转位、肺静脉异位引流'], ['无分流', C.green, '可以不青紫', '肺动脉瓣狭窄、主动脉缩窄、主动脉瓣和二尖瓣病变']], TK = [];
    W.forEach(function (w, i) { var x = 20 + i * 310, G = S('g', null, g); S('rect', { x: x, y: 52, width: 300, height: 318, rx: 14, class: 'pc' }, G); K.text(G, x + 16, 82, w[0], { size: 20, bold: true, color: w[1] }); var H = A.heart(G, x + 150, 208, .72, { label: false }); if (i < 2) { H.hole(0, 66, 24, 26); TK.push([flow(H, i ? 'M-58,66 L62,66' : 'M62,66 L-58,66', i ? VE : AR, 5, 1300, 6.5), 1]); } if (i === 1) P(H.g, 'M-40,-22 L-26,-14 L-40,-6 M-8,-22 L-22,-14 L-8,-6', 'none', C.amber, 6); if (i === 2) P(H.g, 'M66,-142 L74,-128 L64,-118 M98,-140 L86,-128 L98,-116', 'none', C.amber, 6); TK.push([flow(H, DV, VE, 7, 5200, 4), 1]); TK.push([flow(H, DA, AR, 7, 5200, 4), 1]); X.rich(G, x + 150, 336, w[2], { size: 16, bold: true, width: 270, anchor: 'middle' }); q.show(G, 200 + i * 1300); });
    X.row(g, q, { x: 20, y: 382, w: 920, h: 144, fill: true, t0: 4400, step: 1200, cards: W.map(function (w, i) { return [w[0] + '有哪些', [w[3]], w[1]]; }) }); q.tick = function (t) { TK.forEach(function (f) { f[0](t); }); };
  }

  /* ---------- 房缺、室缺、导管 ---------- */
  function figAsd(F, q) {
    var H = A.heart(F, 214, 190, 1.16, {}); H.hole(0, -34, 26, 30); var a = flow(H, 'M72,-52 L-66,-52 C-104,-46 -100,-10 -72,14 C-60,44 -56,96 -34,96 C-22,80 -26,20 -24,-16 C-26,-56 -20,-84 14,-96 L58,-93', AR, 12, 4200, 5.4), b = flow(H, DV, VE, 7, 4200, 4.4), c = flow(H, DA, AR, 5, 6200, 4); q.show(X.tag(F, H.at(0, -20)[0], H.at(0, -20)[1], 396, 26, '房间隔缺损', { color: C.red, size: 15, anchor: 'end' }), 500); var L = K.text(F, 210, 400, '右心房、右心室：容量负荷增加', { size: 17, bold: true, anchor: 'middle', color: C.red }); q.show(L, 1800); q.show(K.text(F, 210, 428, '肺血多，左心相对空', { size: 15, anchor: 'middle' }), 2600); K.text(F, 210, 454, '左房压 8–10 mmHg > 右房压 3–5 mmHg', { size: 14.5, bold: true, anchor: 'middle' });
    q.tick = function (t) { a(t); b(t); c(t); var u = 30 + 26 * pr(t, 800, 5000) * (.8 + .2 * Math.sin(t / 300)); hot(H.ra, C.red, u); hot(H.rv, C.red, u); };
  }
  function figVsd(F, q) {
    var H = A.heart(F, 214, 190, 1.16, {}); H.hole(-1, 40, 26, 28); var a = flow(H, 'M60,60 C30,40 10,40 -50,48 C-40,40 -26,20 -24,-16 C-26,-56 -20,-84 14,-96 L58,-93', AR, 12, 3200, 5.4), b = flow(H, DV, VE, 7, 4200, 4.4), c = flow(H, 'M112,-50 C84,-60 62,-30 60,20', AR, 6, 1600, 5); q.show(X.tag(F, H.at(0, 40)[0], H.at(0, 40)[1], 396, 26, '室间隔缺损\n膜部最多见', { color: C.red, size: 15, anchor: 'end' }), 500); q.show(K.text(F, 210, 400, '左心房、左心室：容量负荷增加', { size: 17, bold: true, anchor: 'middle', color: C.red }), 1800); q.show(K.text(F, 210, 428, '肺动脉压升高后，右心室也肥厚', { size: 15, anchor: 'middle' }), 2800); K.text(F, 210, 454, '膜部 > 漏斗部 > 肌部', { size: 14.5, bold: true, anchor: 'middle' });
    q.tick = function (t) { a(t); b(t); c(t); var u = 30 + 26 * pr(t, 800, 5000) * (.8 + .2 * Math.sin(t / 300)); hot(H.la, C.red, u); hot(H.lv, C.red, u); };
  }
  function figPda(F, q) {
    var H = A.heart(F, 196, 218, 1.16, {}); P(H.g, 'M74,-112 L58,-92', 'none', 'var(--blood)', 22); P(H.g, 'M76,-114 L56,-90', 'none', 'color-mix(in srgb,var(--blood) 45%,var(--pan))', 16); var a = flow(H, 'M20,-128 C40,-146 78,-140 78,-116 L58,-94 L66,-90', AR, 9, 1500, 5), b = flow(H, DV, VE, 6, 4200, 4.4), c = flow(H, 'M58,20 C58,96 28,124 20,70 L12,-20 C12,-70 6,-112 20,-128', AR, 7, 2600, 4.6), L = [], i; q.show(X.tag(F, H.at(66, -102)[0], H.at(66, -102)[1], 406, 26, '动脉导管\n主动脉 → 肺动脉', { color: C.red, size: 15, anchor: 'end' }), 500);
    q.show(K.text(F, 210, 418, '整个心动周期都在分流 → 连续性机器样杂音', { cls: 'halo', size: 15.5, bold: true, anchor: 'middle', color: C.red }), 1800); var W = P(F, '', 'none', C.amber, 2.4); q.tick = function (t) { a(t); b(t); c(t); hot(H.lv, C.red, 30 + 24 * pr(t, 800, 5000)); hot(H.la, C.red, 30 + 18 * pr(t, 800, 5000)); var d = '', x; for (x = 0; x <= 360; x += 1.6) { var u = ((x + t * .045) % 120) / 120, e = 5 + 13 * Math.exp(-Math.pow((u - .42) / .2, 2)); d += (x ? ' L' : 'M') + (30 + x) + ',' + (446 + e * Math.sin(x * 2.1)).toFixed(1); } W.setAttribute('d', d); };
  }

  /* ---------- 艾森门格 ---------- */
  /* ---------- 肺小动脉横断面：外膜、中层平滑肌、内弹力膜、增厚的内膜、血液。r 为管腔半径 ---------- */
  function plArteriole(g, cx, cy) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), MU = 'var(--musc)', i, s = '', t = ''; A.solid(G, A.ell(cx, cy, 64, 64), mx('var(--bone)', 60, MU), { ao: 10, rim: 2.4, sw: 1.4 }); var M = A.solid(G, A.ell(cx, cy, 56, 56), MU, { ao: 14, aoo: .45, rim: 2, sw: 1.2 });
    for (i = 0; i < 4; i++) s += A.ell(cx, cy, 52.500 - i * 3.6, 52.500 - i * 3.6) + ' '; A.line(M.inner, s, mx(MU, 56, DK), 1.4, .55).setAttribute('stroke-dasharray', '11 4'); for (i = 0; i < 22; i++) { var a = i * .2856, r = 45 + (i % 3) * 3; t += 'M' + (cx + Math.cos(a) * r).toFixed(1) + ',' + (cy + Math.sin(a) * r).toFixed(1) + 'l' + (-Math.sin(a) * 5).toFixed(1) + ',' + (Math.cos(a) * 5).toFixed(1) + ' '; } A.line(M.inner, t, '#5a2f5e', 2.6, .75);
    var IN = A.solid(G, A.ell(cx, cy, 41, 41), mx('var(--muc)', 84, '#fff1ea'), { ao: 7, aoo: .35, rim: 1.2, sw: 0 }), W = [], n = 84; for (i = 0; i <= n; i++) { var b = i / n * 6.2832, q = 41 + 1.6 * Math.cos(b * 21); W.push((i ? 'L' : 'M') + (cx + Math.cos(b) * q).toFixed(1) + ',' + (cy + Math.sin(b) * q).toFixed(1)); } A.line(G, W.join(' ') + 'Z', '#f1d8b4', 2.4); A.line(G, W.join(' ') + 'Z', '#8a5a3a', .8, .7);
    var L = A.solid(G, A.ell(cx, cy, 38, 38), mx('var(--blood)', 74, DK), { ao: 16, aoo: .5, rim: 0, sw: 1.6, edge: '#e9b9a8' }), RB = S('g', null, L.inner); [[-14, -10], [8, -16], [16, 4], [-6, 8], [4, 20], [-20, 12], [0, -2], [22, -14], [-26, -4]].forEach(function (p, k) { var E = S('g', { transform: 'translate(' + (cx + p[0]) + ',' + (cy + p[1]) + ') rotate(' + k * 40 + ')' }, RB); S('ellipse', { rx: 7, ry: 5, fill: '#d4544a', stroke: '#7a1f1c', 'stroke-width': .8 }, E); S('ellipse', { rx: 3.2, ry: 2, fill: '#9c2c28' }, E); });
    return { setAttribute: function (k, v) { if (k === 'r') L.set(A.ell(cx, cy, +v, +v)); } };
  }
  function figEisen(F, q) {
    K.text(F, 20, 32, '肺动脉压一路升高', { size: 16, bold: true }); var ch = K.chart(F, { x: 50, y: 48, w: 350, h: 168, x0: 0, x1: 10, y0: 0, y1: 130, noY: true, xticks: [], series: [{ pts: [[0, 28], [2, 38], [4, 58], [6, 84], [8, 108], [10, 122]], color: C.blue, width: 5 }], reveal: false }); ch.hline(100, C.red, '主动脉压', { size: 14 }); K.text(F, 56, 238, '早', { size: 14, cls: 't-mut' }); K.text(F, 392, 238, '晚', { size: 14, anchor: 'end', cls: 't-mut' });
    var VS = S('g', null, F), w = plArteriole(VS, 106, 330), L = K.text(F, 300, 300, '', { size: 18.5, bold: true, anchor: 'middle' }), L2 = K.text(F, 300, 330, '', { size: 15, anchor: 'middle' }), L3 = K.text(F, 300, 378, '', { size: 20, bold: true, anchor: 'middle' }), AW = P(F, 'M0,0 H76 M76,0 l-14,-11 M76,0 l-14,11', 'none', C.red, 7, { 'stroke-linecap': 'round' }); K.text(F, 106, 418, '肺小动脉管腔', { size: 14.5, bold: true, anchor: 'middle' }); K.text(F, 210, 454, '能不能手术，看肺动脉压力与阻力', { size: 16.5, bold: true, anchor: 'middle', color: C.acc });
    q.tick = function (t) { var u = pr(t, 400, 8600), sp = u < .4 ? 3 * Math.sin(t / 180) : 0; ch.to(10 * u); w.setAttribute('r', (39 - 26 * u + sp * .8).toFixed(1)); var s = u < .4 ? 0 : u < .78 ? 1 : 2; L.textContent = ['动力性高压', '阻力性高压', '艾森门格综合征'][s]; L.style.fill = [C.green, C.amber, C.red][s]; L2.textContent = ['肺小动脉痉挛，可逆', '内膜增厚、中层增生', '不可逆，出现青紫'][s]; L3.textContent = ['可以手术', '抓紧手术', '手术禁忌'][s]; L3.style.fill = [C.green, C.amber, C.red][s]; AW.setAttribute('transform', s === 2 ? 'translate(262,402)' : 'translate(338,402) scale(-1,1)'); AW.setAttribute('stroke', s === 2 ? C.blue : C.red); };
  }

  /* ---------- 法洛四联症 ---------- */
  function figTof(F, q) {
    var H = A.heart(F, 206, 206, 1.14, { label: false }); H.hole(0, 34, 26, 32); P(H.g, 'M-46,-34 L-28,-24 L-46,-14 M-2,-34 L-20,-24 L-2,-14', 'none', C.amber, 8); P(H.g, 'M-108,18 L-14,18 L-6,120 C-14,134 -30,138 -44,132 C-84,112 -108,70 -108,18 Z', 'none', 'var(--musc)', 22); P(H.g, 'M2,16 C4,-20 6,-50 8,-60', 'none', C.purple, 5, { 'stroke-dasharray': '7 5' }); var a = flow(H, 'M-60,60 L4,34 L12,-20 C12,-70 6,-112 20,-128 C40,-146 78,-140 84,-108', VE, 11, 3600, 5.4), b = flow(H, 'M-92,-146 L-90,-60 C-84,-24 -66,0 -60,44', VE, 6, 2600, 4.8), c = flow(H, 'M-60,60 C-40,30 -26,10 -24,-16 C-26,-56 -20,-84 14,-96 L58,-93', VE, 3, 4600, 4), d = flow(H, 'M60,40 C40,80 20,60 14,10 L12,-20', AR, 4, 2600, 4.4);
    [[-24, -24, 18, 34, '① 肺动脉口狭窄', C.amber, 'start'], [0, 34, 404, 420, '② 室间隔缺损', C.red, 'end'], [14, -60, 404, 34, '③ 主动脉骑跨', C.purple, 'end'], [-100, 70, 18, 420, '④ 右心室肥厚', C.orange, 'start']].forEach(function (l, i) { var p = H.at(l[0], l[1]); q.show(X.tag(F, p[0], p[1], l[2], l[3], l[4], { color: l[5], size: 15.5, anchor: l[6] }), 500 + i * 1000); }); q.show(K.text(F, 210, 456, '青紫血直接进主动脉', { size: 15.5, bold: true, anchor: 'middle', color: C.blue }), 4600); q.tick = function (t) { a(t); b(t); c(t); d(t); };
  }

  /* ---------- 主动脉缩窄 ---------- */
  function figCoa(F, q) {
    var H = K.person(F, 210, 20, 1.26, {}), c = [210, 158]; P(F, 'M204,168 C200,132 206,112 220,112 C236,112 236,128 233,142', 'none', 'var(--blood)', 17); P(F, 'M233,158 C232,190 226,220 220,262', 'none', 'var(--blood)', 9); P(F, 'M224,144 L230,150 L224,156 M242,144 L236,150 L242,156', 'none', C.amber, 4); [[-1, 140, 200], [1, 280, 200]].forEach(function (d) { P(F, 'M' + (210 + d[0] * 6) + ',116 C' + (210 + d[0] * 40) + ',108 ' + (210 + d[0] * 62) + ',150 ' + (210 + d[0] * 68) + ',216', 'none', 'var(--blood)', 6, { opacity: .85 }); P(F, 'M' + (210 + d[0] * 9) + ',116 C' + (210 + d[0] * 10) + ',100 ' + (210 + d[0] * 9) + ',88 ' + (210 + d[0] * 8) + ',74', 'none', 'var(--blood)', 6, { opacity: .85 }); P(F, 'M220,262 C' + (210 + d[0] * 16) + ',286 ' + (210 + d[0] * 20) + ',320 ' + (210 + d[0] * 20) + ',420', 'none', 'var(--blood)', 3, { opacity: .7 }); });
    var U = A.vital(F, 18, 92, 104, '上肢血压', '170', 'mmHg', C.red), D = A.vital(F, 18, 336, 104, '下肢血压', '88', 'mmHg', C.blue); q.show(X.tag(F, 233, 150, 404, 150, '缩窄处', { color: C.amber, size: 15.5, anchor: 'end' }), 600); q.show(X.tag(F, 226, 230, 404, 250, '肋间动脉变粗\n压出肋骨下缘切迹', { color: C.purple, size: 14.5, anchor: 'end' }), 2200); q.show(X.tag(F, 230, 400, 404, 394, '股动脉搏动弱\n下肢凉、跛行', { color: C.blue, size: 14.5, anchor: 'end' }), 3600); var R = []; for (var i = 0; i < 4; i++) [-1, 1].forEach(function (s) { R.push(P(F, 'M226,' + (176 + i * 15) + ' C' + (210 + s * 30) + ',' + (168 + i * 15) + ' ' + (210 + s * 44) + ',' + (172 + i * 15) + ' ' + (210 + s * 48) + ',' + (184 + i * 15), 'none', 'var(--blood)', 2.6)); });
    q.tick = function (t) { var k = Math.pow(Math.max(0, Math.sin(t / 260)), 3), u = pr(t, 1800, 4200); U.set(String(Math.round(166 + 6 * k))); D.set(String(Math.round(86 + 3 * k))); R.forEach(function (r) { r.setAttribute('stroke-width', (1.4 + 3.4 * u + .8 * k).toFixed(2)); }); };
  }

  /* ---------- 主动脉窦瘤与肺动脉口狭窄 ---------- */
  function figSva(F, q) {
    var H = A.heart(F, 206, 196, 1.12, { label: false }), G = S('g', null, H.g), SA = P(G, '', K.mix(C.red, 60), 'var(--blood)', 3), a = flow(H, 'M12,-60 C10,-30 8,-6 -4,6 C-24,20 -46,40 -50,84', AR, 10, 1500, 5.4), b = flow(H, DV, VE, 6, 4400, 4.4), c = flow(H, 'M60,40 C40,90 20,70 14,10 L12,-60 C10,-100 10,-120 24,-130', AR, 6, 3000, 4.6), L = K.text(F, 210, 420, '', { size: 18, bold: true, anchor: 'middle' }); q.show(X.tag(F, H.at(-8, 6)[0], H.at(-8, 6)[1], 404, 24, '右冠窦的窦瘤', { color: C.red, size: 15, anchor: 'end' }), 600); K.text(F, H.at(-60, 104)[0], H.at(-60, 104)[1], '右心室', { size: 15, bold: true, anchor: 'middle', cls: 'halo' }); K.text(F, H.at(-74, -40)[0], H.at(-74, -40)[1], '右心房', { size: 15, bold: true, anchor: 'middle', cls: 'halo' }); K.text(F, 210, 448, '无冠窦的瘤多破进右心房', { size: 14.5, anchor: 'middle' });
    q.tick = function (t) { var u = pr(t, 400, 3600), br = pr(t, 3900, 4300); SA.setAttribute('d', 'M4,-24 C' + (-4 - 8 * u) + ',-20 ' + (-8 - 18 * u) + ',' + (-6 + 16 * u) + ' ' + (-6 - 14 * u) + ',' + (4 + 26 * u) + ' C' + (0 - 2 * u) + ',' + (8 + 18 * u) + ' 14,0 14,-12 Z'); a(t, br); b(t); c(t); hot(H.rv, C.red, 30 + 26 * br); L.textContent = br ? '破进右心室：左向右分流' : '窦壁薄，向外膨出'; L.style.fill = br ? C.red : C.amber; };
  }

  /* ---------- 杂音地图 ---------- */
  function drawMurmur(g, q) {
    S('rect', { x: 20, y: 52, width: 300, height: 320, rx: 14, class: 'pc' }, g); var B = A.chest(g, 170, 82, 1.02, { ribs: .8 }); B.lungR.setAttribute('opacity', .25); B.lungL.setAttribute('opacity', .25);
    var M = [['动脉导管未闭', '左缘第 2 肋间', '连续性机器样', 'cont', 26, 62, C.red, '周围血管征，差异性青紫'], ['房间隔缺损', '左缘第 2–3 肋间', '收缩期，Ⅱ–Ⅲ级', 'dia', 24, 74, C.amber, 'P₂ 亢进、固定分裂；梨形心'], ['室间隔缺损', '左缘第 2–4 肋间', '全收缩期，Ⅲ级以上', 'pan', 24, 92, C.orange, '粗糙响亮，伴震颤'], ['肺动脉瓣狭窄', '左缘第 2 肋间', '喷射性收缩期', 'dia', 26, 60, C.purple, 'P₂ 减弱或消失'], ['法洛四联症', '左缘第 2–4 肋间', '喷射性收缩期', 'dia', 24, 88, C.blue, 'P₂ 减弱；靴状心'], ['主动脉瓣狭窄', '右缘第 2 肋间', '喷射性收缩期', 'dia', -24, 62, C.teal, '向颈部传导；脉压小'], ['主动脉瓣关闭不全', '左缘第 3、4 肋间', '叹息样舒张期', 'dec', 24, 100, C.pink, '向心尖传导；水冲脉'], ['二尖瓣狭窄', '心尖区', '舒张中期隆隆样', 'mid', 58, 170, C.green, 'S₁ 亢进、开瓣音'], ['二尖瓣关闭不全', '心尖区', '全收缩期', 'pan', 58, 170, C.acc, '向左腋中线传导']], ROW = [], cur = -1, user = false, PT = S('circle', { r: 10, fill: C.red, stroke: '#fff', 'stroke-width': 2.4 }, g), RG = S('circle', { r: 10, fill: 'none', stroke: C.red, 'stroke-width': 3 }, g), ab = null;
    M.forEach(function (d, i) { var y = 52 + i * 35.6, G = S('g', { cursor: 'pointer' }, g), r = S('rect', { x: 332, y: y, width: 232, height: 32, rx: 9, 'stroke-width': 1.5 }, G); K.text(G, 344, y + 21, d[0], { size: 14.5, bold: true, color: d[6] }); K.text(G, 556, y + 21, d[1].replace('肋间', ''), { size: 12.5, anchor: 'end' }); ROW.push(r); G.addEventListener('click', function () { user = true; show(i); }); });
    S('rect', { x: 576, y: 52, width: 364, height: 320, rx: 14, class: 'pc' }, g); var N = K.text(g, 758, 86, '', { size: 21, bold: true, anchor: 'middle' }), P1 = K.text(g, 758, 112, '', { size: 15, anchor: 'middle' }), WV = P(g, '', 'none', C.red, 2.6), X0 = 600; K.text(g, X0, 142, '心音图', { size: 13.5, cls: 't-mut' }); S('line', { x1: X0, x2: 916, y1: 214, y2: 214, stroke: 'var(--line)', 'stroke-width': 1.5 }, g); [[620, 'S₁'], [742, 'S₂'], [900, 'S₁']].forEach(function (s) { S('rect', { x: s[0] - 3, y: 174, width: 6, height: 80, rx: 2, fill: 'var(--ink)' }, g); K.text(g, s[0], 276, s[1], { size: 15, bold: true, anchor: 'middle' }); }); K.text(g, 681, 276, '收缩期', { size: 13.5, anchor: 'middle', cls: 't-mut' }); K.text(g, 821, 276, '舒张期', { size: 13.5, anchor: 'middle', cls: 't-mut' }); var P2 = K.text(g, 758, 312, '', { size: 17, bold: true, anchor: 'middle' }), P3 = K.text(g, 758, 342, '', { size: 15, anchor: 'middle' }); ab = B;
    function env(k, x) { var s = (x - 626) / 112, d = (x - 748) / 148; if (k === 'dia') return s > 0 && s < 1 ? 34 * Math.sin(Math.PI * s) : 0; if (k === 'pan') return s > 0 && s < 1 ? 28 : 0; if (k === 'dec') return d > 0 && d < .9 ? 32 * (1 - d) : 0; if (k === 'mid') return d > .3 && d < 1 ? 16 + 10 * (d > .8 ? 1 : 0) : 0; if (s > 0 && s < 1) return 12 + 24 * s; return d > 0 && d < 1 ? 36 * (1 - .75 * d) : 0; }
    function show(i) { cur = i; var m = M[i], p = ab.at(m[4], m[5]), d = '', x; ROW.forEach(function (r, k) { r.setAttribute('fill', k === i ? K.mix(M[k][6], 30) : 'var(--pan)'); r.setAttribute('stroke', k === i ? M[k][6] : 'var(--line)'); }); [PT, RG].forEach(function (c) { c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); }); PT.style.fill = m[6]; RG.style.stroke = m[6]; N.textContent = m[0]; N.style.fill = m[6]; P1.textContent = '胸骨' + m[1]; if (m[1] === '心尖区') P1.textContent = m[1]; P2.textContent = m[2] + '杂音'; P3.textContent = m[7]; for (x = 600; x <= 916; x += 1.5) d += (x > 600 ? ' L' : 'M') + x + ',' + (214 + env(m[3], x) * Math.sin(x * 2.3)).toFixed(1); WV.setAttribute('d', d); WV.style.stroke = m[6]; }
    show(0); X.row(g, q, { x: 20, y: 384, w: 920, h: 142, fill: true, t0: 2600, step: 1200, cards: [['X 线心影', ['房缺：**梨形心**；法洛：**靴状心**；缩窄：**“3”字征**、肋骨切迹', '导管未闭、房缺：**肺门舞蹈**；晚期高压：**残根征**'], C.blue], ['P₂ 怎么变', ['肺血多、肺动脉高压：**亢进**', '肺动脉口狭窄、法洛：**减弱**'], C.amber], ['连续性杂音两个', ['动脉导管未闭：第 2 肋间', '主动脉窦瘤破裂：**第 3–4 肋间**'], C.red]] });
    q.tick = function (t) { var u = (t % 900) / 900; RG.setAttribute('r', (10 + 20 * u).toFixed(1)); RG.setAttribute('opacity', 1 - u); if (user) return; var i = Math.floor(t / 1250) % 9; if (i !== cur) show(i); };
  }

  /* ---------- 冠脉搭桥 ---------- */
  function figCad(F, q) {
    var G = S('g', { transform: 'translate(206,226) scale(1.24)' }, F); P(G, 'M-30,-60 C-34,-110 -10,-134 18,-126 C44,-118 46,-92 40,-66', 'color-mix(in srgb,var(--blood) 50%,var(--pan))', 'var(--blood)', 3); P(G, 'M10,-62 C6,-92 20,-104 52,-104', 'none', 'color-mix(in srgb,var(--vein) 50%,var(--pan))', 24); P(G, 'M-96,-28 C-104,-70 -60,-78 -20,-66 C30,-84 84,-70 98,-20 C108,40 76,104 36,128 C-20,120 -84,60 -96,-28 Z', 'color-mix(in srgb,var(--musc) 70%,var(--pan))', 'var(--musc-edge)', 3); P(G, 'M-18,-62 C-62,-44 -78,-10 -62,38 C-54,64 -30,84 -6,96', 'none', 'var(--blood)', 7); P(G, 'M22,-64 C24,-52 26,-46 30,-36 C40,10 44,60 38,112', 'none', 'var(--blood)', 7); P(G, 'M28,-46 C54,-46 76,-30 86,0', 'none', 'var(--blood)', 6); [[32, -20], [-70, -8]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 7, ry: 9, fill: '#f0d060', stroke: '#8a6a12', 'stroke-width': 1.6 }, G); }); S('ellipse', { cx: 52, cy: 70, rx: 34, ry: 40, fill: '#4b5bd0', opacity: 0, class: 'isc' }, G);
    var IS = G.querySelector('.isc'), LM = P(G, 'M66,-150 C74,-100 66,-20 40,24', 'none', C.green, 6, { 'stroke-linecap': 'round' }), SV = P(G, 'M-24,-104 C-92,-96 -112,-20 -64,36', 'none', C.purple, 6, { 'stroke-linecap': 'round' }), a = LM.getTotalLength(), b = SV.getTotalLength(); LM.setAttribute('stroke-dasharray', a); SV.setAttribute('stroke-dasharray', b);
    function at(x, y) { return [206 + x * 1.24, 226 + y * 1.24]; } q.show(X.tag(F, at(32, -20)[0], at(32, -20)[1], 404, 146, '前降支狭窄', { color: C.red, size: 14.5, anchor: 'end' }), 500); q.show(X.tag(F, at(60, -120)[0], at(60, -120)[1], 404, 60, '胸廓内动脉\n远期通畅率最高', { color: C.green, size: 14.5, anchor: 'end' }), 3000); q.show(X.tag(F, at(-84, -70)[0], at(-84, -70)[1], 14, 60, '大隐静脉\n接升主动脉', { color: C.purple, size: 14.5, anchor: 'start' }), 5000); var L = K.text(F, 210, 446, '', { size: 17, bold: true, anchor: 'middle' });
    q.tick = function (t) { LM.setAttribute('stroke-dashoffset', a * (1 - pr(t, 2600, 4000))); SV.setAttribute('stroke-dashoffset', b * (1 - pr(t, 4600, 6000))); IS.setAttribute('opacity', .55 * (pr(t, 300, 1600) - pr(t, 4000, 5400))); L.textContent = t < 2600 ? '狭窄远端缺血' : '绕过狭窄，重建血运'; L.style.fill = t < 2600 ? C.red : C.green; };
  }

  /* ---------- 二尖瓣狭窄 ---------- */
  function figMs(F, q) {
    var H = A.heart(F, 206, 165, .96, {}), a = flow(H, 'M112,-50 C84,-60 62,-30 60,20 C58,60 50,80 40,90', AR, 8, 2600, 5), O = S('g', null, F); S('circle', { cx: 92, cy: 384, r: 52, fill: 'color-mix(in srgb,var(--bone) 60%,var(--pan))', stroke: 'var(--bone-edge)', 'stroke-width': 3 }, O); var HO = S('ellipse', { cx: 92, cy: 384, fill: '#5f0d18' }, O), N = K.text(F, 178, 366, '', { size: 28, bold: true }), N2 = K.text(F, 178, 398, '', { size: 17, bold: true }), N3 = K.text(F, 178, 424, '', { size: 14.5 }); K.text(F, 92, 456, '二尖瓣口', { size: 14.5, bold: true, anchor: 'middle' }); var u0 = null;
    function set(ar) { var k = Math.sqrt(ar / 5); HO.setAttribute('rx', (46 * k).toFixed(1)); HO.setAttribute('ry', (46 * k * (ar < 2.6 ? .45 : .85)).toFixed(1)); N.textContent = ar.toFixed(1) + ' cm²'; var s = ar >= 4 ? 0 : ar > 1.5 ? 1 : ar > 1 ? 2 : 3; N2.textContent = ['正常 4–6 cm²', '有杂音，静息无症状', '气促、咳嗽、咯血', '左房压高，肺水肿、右心衰'][s]; N2.style.fill = [C.green, C.amber, C.orange, C.red][s]; N3.textContent = ['', '约 2.5 cm² 时可听到杂音', '<1.5 cm²：血流障碍', '<1 cm²：障碍更严重'][s]; hot(H.la, C.red, 30 + 20 * cl((4 - ar) / 3, 0, 1)); hot(H.ra, C.blue, 34 + 20 * cl((1.6 - ar) / .8, 0, 1)); }
    if (Sh.mode !== 'shot') { Sh.addCtrlLabel('瓣口面积'); var I = Sh.E('input', { type: 'range', min: '0.7', max: '5', step: '0.1', value: '5', class: 'grow' }, Sh.ui.extra); I.addEventListener('input', function () { u0 = +I.value; set(u0); }); } q.tick = function (t) { a(t); if (u0 == null) set(5 - 4.2 * pr(t, 600, 8800)); };
  }

  /* ---------- 四种瓣膜病 ---------- */
  function drawValve(g, q) {
    var W = [['二尖瓣狭窄', C.green, 'M80,-40 C70,-20 60,-8 60,14', 0], ['二尖瓣关闭不全', C.acc, 'M50,80 C56,40 60,10 70,-40', 1], ['主动脉瓣狭窄', C.teal, 'M30,90 C16,50 12,10 12,-20', 0], ['主动脉瓣关闭不全', C.pink, 'M12,-100 C12,-50 14,10 34,80', 1]], TK = [];
    W.forEach(function (w, i) { var x = 20 + i * 233, G = S('g', null, g); S('rect', { x: x, y: 52, width: 221, height: 200, rx: 14, class: 'pc' }, G); K.text(G, x + 110, 78, w[0], { size: 16.5, bold: true, anchor: 'middle', color: w[1] }); var H = A.heart(G, x + 110, 172, .5, { label: false }); if (!w[3]) P(H.g, i ? 'M-8,2 L10,10 L-8,18 M36,2 L18,10 L36,18' : 'M34,6 L54,16 L34,26 M90,6 L70,16 L90,26', 'none', C.amber, 8); TK.push(flow(H, w[2], AR, w[3] ? 7 : 4, w[3] ? 1100 : 2200, 9)); [[H.la], [H.la, H.lv], [H.lv], [H.lv]][i].forEach(function (e) { hot(e, C.red, 58); }); q.show(G, 200 + i * 800); });
    var gr = K.grid(g, { x: 20, y: 264, cols: [92, 207, 207, 207, 207], rh: 40, hh: 0.1, size: 14, head: ['', '', '', '', ''], rows: [['负荷', '左房压力高', '左房左室容量重', '左室压力重，肥厚', '左室容量重，扩大'], ['杂音', '心尖舒张中期隆隆', '心尖全收缩期', '右缘第 2 肋间收缩期', '左缘第 3、4 肋间舒张期'], ['招牌体征', '二尖瓣面容、开瓣音', '心尖搏动左下移', '心绞痛、晕厥、心衰', '水冲脉、枪击音'], ['手术', '有症状、心功能Ⅱ级以上', '修复成形优先，或置换', '一有症状尽早换瓣', '有症状尽早换瓣或修复']], boldCell: function (r, c) { return r === 1 && c > 0; } }); q.show(gr.g, 3400); [0, 1, 2, 3].forEach(function (k) { q.at(4200 + k * 1200, function () { gr.hlRow(k); }); }); q.at(9200, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 436, w: 920, h: 90, fill: true, t0: 6400, step: 900, cards: [['主动脉瓣狭窄为什么急', ['出现心绞痛、晕厥、心衰后，**2–3 年内猝死率高**'], C.red], ['最好的检查', ['四种都是**心脏超声**'], C.blue], ['人工瓣膜', ['机械瓣要**抗凝**；另一类是生物瓣'], C.purple]] }); q.tick = function (t) { TK.forEach(function (f) { f(t); }); };
  }

  /* ---------- 黏液瘤与缩窄性心包炎 ---------- */
  function figMyx(F, q) {
    var H = A.heart(F, 206, 196, 1.14, {}), M = P(H.g, '', '#9fc7a8', '#3f6b4a', 2.4, { opacity: .95 }), ST = P(H.g, '', 'none', '#3f6b4a', 6), EM = S('circle', { r: 5, fill: '#9fc7a8', stroke: '#3f6b4a', 'stroke-width': 1.4, opacity: 0 }, H.g), PH = P(H.g, 'M34,70 C20,60 12,10 12,-20 C12,-70 6,-112 20,-128 C40,-146 78,-140 84,-108', 'none', 'none', 0), n = PH.getTotalLength(), L = K.text(F, 210, 424, '', { size: 17.5, bold: true, anchor: 'middle' }); q.show(X.tag(F, H.at(6, -44)[0], H.at(6, -44)[1], 404, 24, '瘤蒂：房间隔卵圆窝', { color: C.green, size: 14.5, anchor: 'end' }), 700); K.text(F, 210, 452, '所以杂音会随体位改变', { size: 14.5, anchor: 'middle' });
    q.tick = function (t) { var d = Math.sin(t / 520) > 0, u = .5 + .5 * Math.sin(t / 520), cx = 44 + 14 * u, cy = -36 + 52 * u, p = [], i; for (i = 0; i <= 40; i++) { var a = i / 40 * 6.2832, r = 24 * (1 + .12 * Math.sin(a * 6 + 1)); p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * .86 * Math.sin(a)).toFixed(1)); } M.setAttribute('d', 'M' + p.join(' L') + ' Z'); ST.setAttribute('d', 'M4,-44 Q20,' + (-40 + 20 * u) + ' ' + (cx - 14) + ',' + (cy - 4)); L.textContent = d ? '舒张期：瘤堵在二尖瓣口' : '收缩期：瘤弹回左心房'; L.style.fill = d ? C.red : C.blue; var w = ((t - 3000) % 3600) / 3600; if (t > 3000) { var z = PH.getPointAtLength(w * n); EM.setAttribute('cx', z.x); EM.setAttribute('cy', z.y); EM.setAttribute('opacity', 1); } };
  }
  function figPeri(F, q) {
    var G = S('g', null, F), SH = 'M-46,-34 C-74,6 -50,66 4,86 C62,66 82,4 48,-38 C28,-60 8,-46 0,-30 C-8,-48 -28,-58 -46,-34 Z', HT = S('g', null, G), PC = S('g', { transform: 'translate(206,196) scale(1.62)' }, G); SH = 'M-8,-62C-40,-70 -72,-44 -72,-6C-72,40 -30,70 26,92C34,95 40,92 44,84C70,44 78,4 66,-28C56,-56 20,-66 -8,-62Z'; window.Atlas.heartExt(HT, { vessels: false }); P(PC, SH, 'none', 'var(--bone)', 13, { 'stroke-linejoin': 'round', transform: 'scale(.96)' }); [[-69, 8], [-40, 56], [8, 80], [56, 50], [67, -8], [28, -58]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 8, ry: 5, fill: '#fff', stroke: '#9a937a', 'stroke-width': 1.2 }, PC); }); P(F, 'M150,120 C142,80 146,50 140,18 M262,120 C270,80 266,50 272,18', 'none', 'var(--vein)', 11, { class: 'jv' }); q.show(X.tag(F, 108, 230, 14, 372, '增厚、钙化的心包', { color: C.amber, size: 15, anchor: 'start' }), 700); q.show(X.tag(F, 272, 40, 404, 60, '颈静脉怒张', { color: C.blue, size: 15, anchor: 'end' }), 1900); var L = K.text(F, 210, 420, '', { size: 18, bold: true, anchor: 'middle' });
    q.tick = function (t) { var f = pr(t, 5600, 7000), k = 1.36 + (.03 + .13 * f) * Math.sin(t / 240) + .18 * f; HT.setAttribute('transform', 'translate(206,196) scale(' + k.toFixed(3) + ')'); PC.setAttribute('opacity', 1 - .86 * f); L.textContent = f < .3 ? '舒张时张不开，血回不来' : '剥掉心包，心肌膨出、搏动有力'; L.style.fill = f < .3 ? C.red : C.green; };
  }

  X.page({
    title: '心脏疾病图解', sub: '第三十二章：体外循环、先天性心脏病、杂音地图、冠脉搭桥、瓣膜病。近两次考试出过房缺、室缺、主动脉缩窄、主动脉窦瘤 5 道选择',
    items: [
      { id: 'cpb', name: '体外循环与心肌保护', short: '体外循环', group: '基础', ref: '294–296', fig: figCpb, title: '体外循环：血泵代替心，氧合器代替肺', cap: '肝素化 ACT ≥480–600 秒，结束用鱼精蛋白中和', cards: [
        ['肝素化', ['肝素 **300–350 U/kg**，ACT **≥480–600 秒**', '结束：鱼精蛋白 : 肝素 = **1.5 : 1**'], C.red],
        ['低温四档', ['浅 32–35，中 26–31，深 20–25，超深 15–19 ℃'], C.blue],
        ['转流中', ['血细胞比容稀释到 22%–25%；平均动脉压 50–70 mmHg'], C.amber],
        ['心肌保护', ['**高钾停搏液**使心脏停在**舒张期**；4 ℃ 降温', '关键：防止**高能磷酸盐耗竭**'], C.purple],
        ['代价', ['代酸、低钾、血细胞破坏、炎症反应'], C.orange]], key: '插管顺序：升主动脉，再上、下腔静脉' },
      { id: 'shunt', name: '先心病三大类', short: '三类先心病', group: '先心病', ref: '296', tourMs: 10500, draw: drawShunt, title: '先心病先看血往哪边漏', cap: '左向右潜伏青紫，右向左持续青紫，无分流可不青紫', cards: [['左向右', ['房缺、室缺、动脉导管未闭、主动脉窦瘤破裂；晚期肺动脉高压后才青紫'], C.red], ['右向左', ['法洛四联症、大动脉转位、肺静脉异位引流；持续青紫'], C.blue]], key: '一出生就青的是右向左，后来才青的是左向右晚期' },
      { id: 'asd', name: '房间隔缺损', short: '房间隔缺损', group: '先心病', ref: '298–299', exam: ['2026.01 选择'], fig: figAsd, title: '房缺：右心受累，容量负荷重', cap: '右心房、右心室容量负荷增加；P₂ 固定分裂，梨形心', cards: [
        ['2026.01 选择', ['问病理生理**错误**的是哪项', '右心房是**容量**负荷增加，不是压力负荷；左心容量不增加'], C.red],
        ['体征', ['左缘第 2–3 肋间Ⅱ–Ⅲ级收缩期杂音', '**P₂ 亢进、固定分裂**'], C.amber],
        ['检查', ['继发孔：电轴**右**偏、右束支阻滞；原发孔：电轴**左**偏', 'X 线**梨形心**、肺门舞蹈'], C.blue],
        ['手术', ['无症状但**右心扩大**就该做；合并肺高压尽早', '艾森门格是**禁忌**'], C.green]], key: '房缺杂音不响：来自肺动脉瓣相对狭窄，不是缺损本身' },
      { id: 'vsd', name: '室间隔缺损', short: '室间隔缺损', group: '先心病', ref: '299–301', exam: ['2026.01 选择', '2025.01 选择'], fig: figVsd, title: '室缺：左心先累，杂音又响又粗', cap: '左缘第 2–4 肋间全收缩期杂音伴震颤；膜部最常见', cards: [
        ['2025.01 原题', ['能不能手术主要取决于：**肺动脉压力与阻力**'], C.red],
        ['体征', ['左缘第 2–4 肋间**Ⅲ级以上粗糙全收缩期杂音**，伴震颤', '反复肺炎、心衰、喂养困难'], C.amber],
        ['按大小处理', ['大（>瓣环 2/3）：有症状**尽早**', '中（1/3–2/3）：有症状加肺高压，尽早', '小（<1/3）：观察，半数 **3 岁前闭合**'], C.green],
        ['特殊', ['**干下型**易致主动脉瓣脱垂，宜尽早', '小缺损易并发**感染性心内膜炎**'], C.purple]], key: '年龄、体重都不是决定手术的因素' },
      { id: 'pda', name: '动脉导管未闭', short: '动脉导管未闭', group: '先心病', ref: '296–297', fig: figPda, title: '动脉导管未闭：机器一样响个不停', cap: '左缘第 2 肋间连续性机器样杂音；周围血管征；差异性青紫', cards: [
        ['体征', ['左缘第 2 肋间**连续性机器样杂音**，向颈背传导', '舒张压低：水冲脉、枪击音、毛细血管搏动'], C.red],
        ['晚期', ['**差异性青紫**：下半身青，杵状趾'], C.blue],
        ['手术', ['反复肺炎、心衰、发育不良：尽早；有肺高压择期', '结扎、切断缝合或封堵'], C.green],
        ['不能单独结扎', ['主动脉弓离断、大动脉转位、肺动脉闭锁：靠导管活命', '艾森门格'], C.amber],
        ['并发症', ['**喉返神经损伤**、出血、再通、假性动脉瘤'], C.purple]], key: '约 85% 的婴儿生后 2 个月内闭合' },
      { id: 'eisen', name: '艾森门格综合征', short: '艾森门格', group: '先心病', ref: '296–300', exam: ['2025.01 选择'], fig: figEisen, title: '分流反过来了，就不能再补洞', cap: '动力性高压可逆，阻力性高压不可逆；右向左分流是手术禁忌', cards: [
        ['怎么形成', ['左向右分流 → 肺血多 → 小动脉**痉挛**（动力性）', '→ 内膜增厚、中层增生（**阻力性**）→ 血流反向'], C.red],
        ['表现', ['青紫、杵状指（趾）、咯血、右心衰', '杂音**减轻**，P₂ 亢进；X 线**残根征**'], C.blue],
        ['意义', ['房缺、室缺、导管未闭的**共同手术禁忌**'], C.amber]], key: '杂音变轻不一定是好转，可能是压力差没了' },
      { id: 'tof', name: '法洛四联症', short: '法洛四联症', group: '先心病', ref: '303–304', exam: ['高频选择'], fig: figTof, title: '法洛四联症：窄、缺、跨、厚', cap: '肺动脉口狭窄、室缺、主动脉骑跨、右室肥厚', cards: [
        ['两个关键', ['**肺动脉口狭窄 + 室间隔缺损**决定病理生理', '左、右心室收缩压峰值**相等**，很少心衰'], C.red],
        ['表现', ['3–6 个月起青紫；**蹲踞**；缺氧发作', '蹲下：体循环阻力升高，右向左分流减少'], C.blue],
        ['检查', ['P₂ 减弱；肺血少，**靴状心**；红细胞增多'], C.amber],
        ['手术', ['6 月龄左右根治；条件：左心室发育好、肺动脉发育好', '条件不够：先做**体肺分流**姑息术'], C.green]], key: '根治后最常见的麻烦：低心排、灌注肺、残余室缺、三度阻滞' },
      { id: 'coa', name: '主动脉缩窄', short: '主动脉缩窄', group: '先心病', ref: '301–302', exam: ['2026.01 选择'], fig: figCoa, title: '主动脉缩窄：上肢高血压，下肢没力气', cap: '上肢血压高、下肢低；“3”字征；肋骨下缘切迹', cards: [
        ['2026.01 选择', ['**上肢血压高、下肢血压低**，股动脉搏动弱', '**肋骨下缘切迹**（7 岁以上，第 3–9 肋）'], C.red],
        ['两型', ['导管前型：婴儿型，缩窄广，**下半身青紫**', '导管后型：成人型，侧支丰富'], C.amber],
        ['X 线', ['**“3”字影**'], C.blue],
        ['手术', ['上下肢收缩压差 **>50 mmHg**，管径 **<正常 50%**，或上肢 **>150 mmHg**', '无症状者 **4–6 岁**择期'], C.green]], key: '年轻人高血压，一定要量下肢血压' },
      { id: 'sva', name: '主动脉窦瘤与肺动脉口狭窄', short: '窦瘤与肺狭窄', group: '先心病', ref: '297–298、302–303', exam: ['2025.01 选择'], fig: figSva, title: '主动脉窦瘤多破进右心室', cap: '右冠窦破入右心室最多；左缘第 3–4 肋间连续性杂音', cards: [
        ['2025.01 原题', ['主动脉窦瘤破裂大多破入**右心室**（其次右心房）'], C.red],
        ['窦瘤破裂', ['剧烈活动、创伤诱发；突发胸痛、气促', '左缘**第 3–4 肋间**连续性杂音，周围血管征', '确诊后尽早手术'], C.amber],
        ['肺动脉口狭窄', ['瓣膜狭窄最常见；左缘第 2 肋间喷射性杂音，**P₂ 减弱**'], C.blue],
        ['压差分度', ['轻 5–40，中 40–100，重 **>100 mmHg**', '压差 **>50 mmHg** 伴症状、右室肥厚：手术'], C.green]], key: '破进右心房的更重：右心房压力更低，分流更大' },
      { id: 'murmur', name: '心脏杂音地图', short: '杂音地图', group: '先心病', ref: '296–310', tourMs: 12200, draw: drawMurmur, title: '听哪里、听到什么，就是什么病', cap: '导管未闭连续性，房缺固定分裂，室缺全收缩期', cards: [['记忆', ['左缘第 2 肋间：导管未闭、肺动脉瓣狭窄；第 2–3：房缺；第 2–4：室缺、法洛'], C.red]], key: '先定位置，再定时相，最后看 P₂' },
      { id: 'cad', name: '冠状动脉搭桥', short: '冠脉搭桥', group: '后天性', ref: '305–306', fig: figCad, title: '搭桥：绕过狭窄，把血送过去', cap: '左主干、前降支近端狭窄应及早手术；胸廓内动脉通畅率最高', cards: [
        ['适应证', ['内科治疗不能缓解的心绞痛；造影示主干或主要分支明显狭窄，**远端通畅**'], C.red],
        ['要抓紧', ['**左主干、前降支近端**狭窄：容易猝死', '多支病变、左心功能差、合并糖尿病：首选搭桥'], C.amber],
        ['用什么血管', ['远期通畅率：**胸廓内动脉** > 桡动脉、大隐静脉'], C.green],
        ['其他手术', ['室壁瘤、室间隔穿孔、乳头肌断裂'], C.purple]], key: '术前必须做选择性冠状动脉造影' },
      { id: 'ms', name: '二尖瓣狭窄', short: '二尖瓣狭窄', group: '后天性', ref: '306–307', fig: figMs, title: '二尖瓣狭窄：瓣口小到 1.5 就憋气', cap: '正常 4–6 cm²；<1.5 cm² 出现症状', cards: [
        ['病因', ['**风湿热**，女性多；20–30 岁后出现症状'], C.amber],
        ['体征', ['二尖瓣面容；心尖**舒张中期隆隆样杂音**', 'S₁ 亢进、**开瓣音**（瓣叶活动好）'], C.red],
        ['隔膜型', ['活动好、无钙化、**无房颤、无血栓**：球囊扩张或闭式分离'], C.green],
        ['漏斗型', ['或有钙化、血栓、房颤、关闭不全：**人工瓣膜置换**'], C.purple],
        ['手术时机', ['Ⅰ级不手术；有症状、**Ⅱ级以上**都应手术'], C.blue]], key: '开瓣音在，说明瓣叶还软，可以做球囊' },
      { id: 'valve', name: '四种瓣膜病对照', short: '四种瓣膜病', group: '后天性', ref: '306–310', tourMs: 12000, draw: drawValve, title: '狭窄是推不出去，关闭不全是漏回来', cap: '主动脉瓣狭窄三主征：心绞痛、晕厥、心衰', cards: [['主动脉瓣关闭不全', ['左缘第 3、4 肋间叹息样舒张期杂音；水冲脉、枪击音、毛细血管搏动'], C.pink]], key: '主动脉瓣病变一有症状就要手术' },
      { id: 'myx', name: '心脏黏液瘤', short: '黏液瘤', group: '后天性', ref: '310–311', fig: figMyx, title: '黏液瘤：左心房里会晃的瘤', cap: '左心房最多；随体位变化的杂音；尽早手术', cards: [
        ['位置', ['良性心脏瘤里**最多**；**左心房** > 右心房 > 心室'], C.green],
        ['三组表现', ['**堵**：心悸、气急，像二尖瓣狭窄；可晕厥、猝死', '**栓**：偏瘫、肢体缺血', '**全身反应**：发热、消瘦、血沉快'], C.red],
        ['和二尖瓣狭窄分', ['无风湿史、病程短、**随体位变**、多为窦性心律'], C.amber],
        ['处理', ['超声确诊；**尽早**体外循环下连蒂切除'], C.blue]], key: '阻断循环前不要搬动、挤捏心脏，防瘤碎脱落' },
      { id: 'peri', name: '慢性缩窄性心包炎', short: '缩窄性心包炎', group: '后天性', ref: '311–312', fig: figPeri, title: '缩窄性心包炎：心脏被硬壳箍住了', cap: '静脉压 20–40 cmH₂O，奇脉，心影不大，心包钙化', cards: [
        ['病因', ['过去多为**结核**，现在多数病因不明'], C.purple],
        ['表现', ['颈静脉怒张、肝大、**腹水**、下肢水肿', '心音遥远、**奇脉**、脉压小；静脉压 **20–40 cmH₂O**'], C.red],
        ['检查', ['低电压；心影**接近正常**；CT 见心包增厚、钙化'], C.blue],
        ['手术', ['先剥**左心室**，再剥右心室；两侧到**膈神经**', '术后控制输液，强心利尿'], C.green]], key: '腹水比腿肿明显、颈静脉怒张：别只想到肝硬化' }
    ],
    tableName: '一表速查',
    table: X.table(['考点', '答案'], [['房缺', '右心容量负荷增加；P₂ 固定分裂；梨形心'], ['室缺', '左缘第 2–4 肋间全收缩期杂音；膜部最多'], ['室缺能否手术', '肺动脉压力与阻力'], ['导管未闭', '左缘第 2 肋间连续性机器样杂音；差异性青紫'], ['法洛四联症', '肺动脉口狭窄、室缺、主动脉骑跨、右室肥厚；靴状心'], ['主动脉缩窄', '上肢血压高、下肢低；“3”字征；肋骨切迹'], ['主动脉窦瘤', '多破入右心室'], ['共同禁忌', '艾森门格综合征'], ['ACT', '≥480–600 秒'], ['搭桥通畅率', '胸廓内动脉最高'], ['二尖瓣口', '正常 4–6，<1.5 有症状'], ['黏液瘤', '左心房最常见'], ['缩窄性心包炎静脉压', '20–40 cmH₂O']]),
    quiz: [
      { id: 'cpb', q: '体外循环结束后中和肝素用', o: ['维生素 K', '鱼精蛋白', '氨甲环酸', '葡萄糖酸钙'], a: 1, why: '与肝素用量比 1.5:1。' },
      { id: 'cpb', q: '心脏停搏液使心脏迅速停搏于舒张期，主要靠', o: ['高钾', '高钙', '高钠', '低镁'], a: 0, why: '避免电机械活动，减少能量消耗。' },
      { id: 'shunt', q: '属于右向左分流的先天性心脏病是', o: ['房间隔缺损', '动脉导管未闭', '法洛四联症', '主动脉缩窄'], a: 2, why: '持续性青紫。' },
      { id: 'asd', q: '关于房间隔缺损的病理生理，错误的是', o: ['右心房容量负荷增加', '右心室容量负荷增加', '肺循环血流增加', '早期右心房压力负荷增加为主'], a: 3, why: '2026.01 考点：是容量负荷，不是压力负荷。' },
      { id: 'asd', q: '肺动脉瓣第二心音亢进伴固定分裂，见于', o: ['室间隔缺损', '房间隔缺损', '法洛四联症', '主动脉缩窄'], a: 1, why: '右心室排血时间持续延长。' },
      { id: 'vsd', q: '决定室间隔缺损能否手术的主要因素是', o: ['缺损大小', '缺损部位', '病人年龄', '肺动脉压力与阻力'], a: 3, why: '2025.01 原题。' },
      { id: 'vsd', q: '小儿反复肺炎，胸骨左缘第 3、4 肋间Ⅳ级粗糙全收缩期杂音伴震颤，诊断为', o: ['房间隔缺损', '室间隔缺损', '动脉导管未闭', '肺动脉瓣狭窄'], a: 1, why: '2026.01 考过由表现判断。' },
      { id: 'vsd', q: '室间隔缺损最常见的类型是', o: ['膜部', '漏斗部', '肌部', '混合型'], a: 0, why: '其次为漏斗部。' },
      { id: 'pda', q: '胸骨左缘第 2 肋间连续性机器样杂音，见于', o: ['房间隔缺损', '室间隔缺损', '动脉导管未闭', '法洛四联症'], a: 2, why: '整个心动周期都有分流。' },
      { id: 'pda', q: '差异性青紫（下半身青紫）见于', o: ['法洛四联症', '动脉导管未闭晚期', '房间隔缺损', '肺动脉瓣狭窄'], a: 1, why: '肺动脉血经导管进入降主动脉。' },
      { id: 'eisen', q: '左向右分流型先心病的手术禁忌证是', o: ['动力性肺动脉高压', '反复肺炎', '艾森门格综合征', '心力衰竭'], a: 2, why: '已出现右向左分流。' },
      { id: 'tof', q: '法洛四联症的四种畸形不包括', o: ['肺动脉口狭窄', '室间隔缺损', '主动脉骑跨', '左心室肥厚'], a: 3, why: '是右心室肥厚。' },
      { id: 'tof', q: '法洛四联症患儿喜蹲踞，是因为蹲踞可', o: ['减少回心血量', '增加体循环阻力，减少右向左分流', '降低肺动脉压', '减慢心率'], a: 1, why: '青紫和呼吸困难减轻。' },
      { id: 'coa', q: '青年高血压，下肢血压低、股动脉搏动弱，X 线见肋骨下缘切迹，诊断为', o: ['动脉导管未闭', '主动脉缩窄', '主动脉夹层', '原发性高血压'], a: 1, why: '2026.01 考过。' },
      { id: 'sva', q: '主动脉窦动脉瘤破裂大多破入', o: ['右心室', '左心室', '右心房', '左心房'], a: 0, why: '2025.01 原题。' },
      { id: 'cad', q: '冠状动脉旁路移植血管中，远期通畅率最高的是', o: ['大隐静脉', '桡动脉', '胸廓内动脉', '人工血管'], a: 2, why: '桡动脉、大隐静脉次之。' },
      { id: 'ms', q: '不宜作经皮球囊二尖瓣成形术的是', o: ['隔膜型狭窄', '瓣叶活动好', '左心房内有血栓', '有开瓣音'], a: 2, why: '应在体外循环直视下手术。' },
      { id: 'valve', q: '主动脉瓣狭窄出现症状后应', o: ['长期观察', '尽早手术换瓣', '只用扩血管药', '溶栓'], a: 1, why: '2–3 年内猝死率较高。' },
      { id: 'myx', q: '心脏黏液瘤最常见的部位是', o: ['右心房', '左心房', '左心室', '右心室'], a: 1, why: '好发于房间隔卵圆窝区。' },
      { id: 'peri', q: '腹水、颈静脉怒张、奇脉，心影大小接近正常，CT 见心包钙化，诊断为', o: ['肝硬化', '充血性心力衰竭', '慢性缩窄性心包炎', '心脏压塞'], a: 2, why: '静脉压明显升高。' }
    ]
  });
})();
