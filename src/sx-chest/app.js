/* 胸部损伤图解：按人卫《外科学》第 10 版第二十七章（p256–263）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;
  function br(t, ms) { return .5 - .5 * Math.cos(t / (ms || 1500) * Math.PI); } // 0 呼气末 → 1 吸气末

  /* ---------- 肋骨骨折 ---------- */
  function figRib(F, q) {
    var B = A.chest(F, 210, 74, 1.28, { ribs: 1 }), CL = function (i) { return i < 3 ? C.mut : i < 7 ? C.red : C.amber; }; B.ribs.forEach(function (r, i) { r.forEach(function (p) { p.style.stroke = CL(i); p.setAttribute('stroke-width', i > 2 && i < 7 ? 6.4 : 4.6); }); });
    [['第 1–3 肋', '粗短有保护；断了要查血管神经', C.mut, 22, 40, 30], ['第 4–7 肋', '长而薄，最易折', C.red, 22, 238, 118], ['第 8 肋以下', '弹性大；断了防腹内脏器伤', C.amber, 22, 432, 202]].forEach(function (d, i) { var G = S('g', null, F); if (i === 1) { S('rect', { x: 14, y: 218, width: 116, height: 50, rx: 9, fill: 'var(--pan)', stroke: d[2], 'stroke-width': 1.8 }, G); } K.text(G, d[3], d[4], d[0], { size: 16.5, bold: true, color: d[2] }); K.text(G, i === 1 ? 22 : d[3] + (i ? 104 : 86), i === 1 ? 258 : d[4], d[1], { size: 14, bold: true }); q.show(G, 500 + i * 1100); });
    var fx = P(F, 'M' + B.at(78, 88).join(',') + ' l6,10 l-9,6 l7,11', 'none', '#fff', 4); q.show(fx, 3600); q.show(X.tag(F, B.at(80, 96)[0], B.at(80, 96)[1], 398, 150, '骨摩擦音', { color: C.red, size: 14.5, anchor: 'end' }), 3600); q.tick = function (t) { fx.setAttribute('opacity', t > 3600 ? .5 + .5 * Math.sin(t / 180) : 0); };
  }

  /* ---------- 连枷胸 ---------- */
  // 连枷胸：胸部横断面（从下往上看，上为前）。皮肤、胸壁肌、肋骨一节节断开，软化段单独红色；肺和纵隔随呼吸动
  function figFlail(F, q) {
    var A2 = window.Atlas, mx = A2.mx, DK = A2.DK, cx = 210, cy = 196, L = {}, W = S('g', { class: 'flat' }, F); L.skin = A2.solid(W, 'M0,0 L1,0 L0,1 Z', 'var(--skin)', { ao: 8, rim: 2.4, sw: 1.4, edge: 'var(--skin-edge)' }); L.mus = A2.solid(W, 'M0,0 L1,0 L0,1 Z', 'var(--musc)', { ao: 6, aoo: .4, rim: 1.6, sw: 1 }); L.rib1 = P(W, '', 'none', mx('var(--bone)', 46, DK), 12.6, { 'stroke-dasharray': '40 9' }); L.rib = P(W, '', 'none', 'var(--bone)', 10, { 'stroke-dasharray': '37.600 11.400', 'stroke-dashoffset': -1.2 }); L.rib2 = P(W, '', 'none', mx('var(--bone)', 60, '#fff'), 2.6, { 'stroke-dasharray': '34 15', 'stroke-dashoffset': -3, opacity: .7 });
    L.cav = P(W, '', 'var(--air)', 'var(--dura)', 2.2); var V = S('g', null, W), BO = 'var(--bone)';   // 椎骨、脊髓
    A2.solid(V, 'M176,322 C162,316 146,318 136,310 C146,306 166,306 180,306 C190,304 230,304 240,306 C254,306 274,306 284,310 C274,318 258,316 244,322 C232,330 218,336 214,350 L206,350 C202,336 188,330 176,322 Z', BO, { ao: 8, rim: 2, sw: 1.2, edge: 'var(--bone-edge)' }); A2.solid(V, 'M182,290 C182,276 194,270 210,270 C226,270 238,276 238,290 C238,302 226,308 210,308 C194,308 182,302 182,290 Z', BO, { ao: 9, rim: 2.2, sw: 1.3, edge: 'var(--bone-edge)' }); A2.solid(V, A2.ell(210, 315, 11, 8.6), mx('var(--dura)', 70, DK), { ao: 4, rim: 0, sw: 1 }); A2.solid(V, A2.ell(210, 315, 7, 5), 'var(--wm)', { ao: 3, rim: 1, sw: .7 });
    var lung = function () { var s = A2.solid(W, 'M0,0 L1,0 L0,1 Z', 'var(--lung)', { ao: 20, aoo: .45, rim: 3, sw: 1.4, edge: 'var(--lung-edge)' }); return s; }; L.lr = lung(); L.ll = lung(); L.tr = [L.ll, L.lr].map(function (u, i) { var k = i ? 1 : -1, T0 = S('g', null, u.inner); A2.line(T0, 'M0,0 C' + k * 16 + ',-10 ' + k * 26 + ',-34 ' + k * 32 + ',-52 M' + k * 10 + ',-5 C' + k * 26 + ',-6 ' + k * 40 + ',-14 ' + k * 54 + ',-26 M0,0 C' + k * 20 + ',4 ' + k * 38 + ',6 ' + k * 58 + ',4 M0,2 C' + k * 14 + ',16 ' + k * 26 + ',32 ' + k * 36 + ',52 M' + k * 14 + ',14 C' + k * 28 + ',20 ' + k * 40 + ',28 ' + k * 52 + ',34', mx('var(--lung)', 60, 'var(--vein)'), 3, .7); A2.line(T0, 'M0,-4 C' + k * 14 + ',-14 ' + k * 22 + ',-36 ' + k * 26 + ',-54 M0,-1 C' + k * 20 + ',-1 ' + k * 38 + ',-2 ' + k * 56 + ',-8 M0,3 C' + k * 12 + ',18 ' + k * 22 + ',32 ' + k * 30 + ',50', mx('var(--lung)', 46, '#fff1ea'), 2, .7); return T0; });
    var M0 = L.med = S('g', null, W); A2.solid(M0, 'M184,176 C186,158 206,150 230,156 C256,164 270,186 266,210 C262,232 238,244 214,240 C192,236 180,206 184,176 Z', '#a83a35', { ao: 14, aoo: .5, rim: 3, sw: 1.6 }); A2.solid(M0, 'M192,176 C196,166 212,162 228,168 C220,178 210,196 208,214 C198,206 190,190 192,176 Z', mx('var(--vein)', 60, DK), { ao: 7, aoo: .5, rim: 0, sw: 1.2, edge: '#6a231f' }); A2.solid(M0, A2.ell(238, 202, 15, 18), '#7d1f1d', { ao: 8, aoo: .6, rim: 0, sw: 1.2, edge: '#5a1715' }); A2.solid(M0, A2.ell(232, 258, 9.4, 9.4), 'var(--blood)', { ao: 5, rim: 1.6, sw: 1.4 }); A2.solid(M0, A2.ell(206, 254, 7.4, 5.4), mx('var(--musc)', 80, 'var(--muc)'), { ao: 4, rim: 1.2, sw: 1 });
    L.fl1 = P(W, '', 'none', '#7d1a14', 14, { 'stroke-linecap': 'round' }); L.fl = P(W, '', 'none', C.red, 10.500, { 'stroke-linecap': 'round' }); L.fx = [0, 1, 2, 3].map(function () { return S('circle', { r: 5.5, fill: '#fff', stroke: C.red, 'stroke-width': 2 }, W); });
    K.text(F, 210, 34, '胸廓横断面（从下往上看）', { size: 13.5, anchor: 'middle', cls: 't-mut' }); L.t = K.text(F, 210, 380, '', { size: 21, bold: true, anchor: 'middle' }); L.s = K.text(F, 210, 406, '', { size: 16, bold: true, anchor: 'middle', color: C.red }); K.text(F, 210, 436, '其他胸壁往外张时它往里瘪', { size: 14.5, anchor: 'middle' }); L.a = P(F, 'M0,0 l-22,-12 v24 Z', C.red);
    function pts(k, dent, off) { var p = [], i; for (i = 0; i <= 120; i++) { var a = i / 120 * 6.2832, rx = 134 + 14 * k + off, ry = 98 + 12 * k + off, d = dent * Math.exp(-Math.pow((((a - .12 + 9.4248) % 6.2832) - 3.1416) / .4, 2)); p.push([cx + (rx - d) * Math.cos(a), cy + (ry - d * .5) * Math.sin(a)]); } return p; }
    function D(p, a, b) { return 'M' + p.slice(a, b).map(function (v) { return v[0].toFixed(1) + ',' + v[1].toFixed(1); }).join(' L'); }
    q.tick = function (t) {
      var k = br(t, 1700), rise = Math.sin(t / 1700 * Math.PI) > 0, dent = 44 * k - 12 * (1 - k), p = pts(k, dent, 0), r = pts(k, dent, 10), f = D(r, 112, 120) + ' L' + D(r, 0, 13).slice(1); L.cav.setAttribute('d', D(p, 0, 121) + ' Z'); L.mus.set(D(pts(k, dent, 19), 0, 121) + ' Z'); L.skin.set(D(pts(k, dent, 27), 0, 121) + ' Z'); [L.rib1, L.rib, L.rib2].forEach(function (e) { e.setAttribute('d', D(r, 13, 112)); }); L.fl.setAttribute('d', f); L.fl1.setAttribute('d', f); [112, 118, 5, 12].forEach(function (i, j) { L.fx[j].setAttribute('cx', r[i][0].toFixed(1)); L.fx[j].setAttribute('cy', r[i][1].toFixed(1)); });
      var sh = -14 * k + 6, lw = 60 + 9 * k, rw = 60 - dent * .55, n = function (v) { return v.toFixed(1); }; L.med.setAttribute('transform', 'translate(' + n(sh - 4) + ',0)'); L.ll.set('M' + n(cx - 34 + sh) + ',' + (cy - 66) + ' C' + n(cx - 34 - lw) + ',' + (cy - 92) + ' ' + n(cx - 62 - lw) + ',' + (cy + 34) + ' ' + (cx - 58) + ',' + (cy + 74) + ' C' + (cx - 40) + ',' + (cy + 80) + ' ' + n(cx - 32 + sh) + ',' + (cy + 40) + ' ' + n(cx - 32 + sh) + ',' + (cy + 10) + ' C' + n(cx - 36 + sh) + ',' + (cy - 20) + ' ' + n(cx - 30 + sh) + ',' + (cy - 46) + ' ' + n(cx - 34 + sh) + ',' + (cy - 66) + ' Z');
      L.lr.set('M' + n(cx + 40 + sh) + ',' + (cy - 66) + ' C' + n(cx + 44 + rw) + ',' + (cy - 92) + ' ' + n(cx + 70 + rw) + ',' + (cy + 34) + ' ' + (cx + 60) + ',' + (cy + 74) + ' C' + (cx + 46) + ',' + (cy + 80) + ' ' + n(cx + 46 + sh) + ',' + (cy + 60) + ' ' + n(cx + 54 + sh) + ',' + (cy + 40) + ' C' + n(cx + 70 + sh) + ',' + (cy + 10) + ' ' + n(cx + 62 + sh) + ',' + (cy - 26) + ' ' + n(cx + 40 + sh) + ',' + (cy - 66) + ' Z'); L.tr[0].setAttribute('transform', 'translate(' + n(cx - 40 + sh) + ',' + (cy - 6) + ')'); L.tr[1].setAttribute('transform', 'translate(' + n(cx + 62 + sh) + ',' + (cy - 6) + ')');
      L.t.textContent = rise ? '吸气' : '呼气'; L.t.style.fill = rise ? C.blue : C.amber; L.s.textContent = rise ? '软化区内陷' : '软化区外突'; L.a.setAttribute('transform', 'translate(' + (r[0][0] + (rise ? 44 : 22)).toFixed(1) + ',' + (cy + 14) + ') scale(' + (rise ? -1 : 1) + ',1)' + (rise ? '' : ' translate(12,0)'));
    };
  }

  /* ---------- 三型气胸 ---------- */
  function drawThree(g, q) {
    var W = [['闭合性', C.green, '裂口闭了，气进不去也出不来'], ['开放性', C.amber, '伤口敞着，气随呼吸进进出出'], ['张力性', C.red, '活瓣：只进不出，越积越多']], CH = [];
    W.forEach(function (w, i) { var x = 20 + i * 310, G = S('g', null, g); S('rect', { x: x, y: 52, width: 300, height: 262, rx: 14, class: 'pc' }, G); K.text(G, x + 16, 80, w[0] + '气胸', { size: 18.5, bold: true, color: w[1] }); var c = A.chest(G, x + 150, 98, .74, { ribs: .35 }); if (i === 1) { var h = c.at(-94, 120); P(G, 'M' + (h[0] - 12) + ',' + (h[1] - 12) + ' l14,12 l-14,14', 'none', '#fff', 4); } CH.push(c); K.text(G, x + 150, 306, w[2], { size: 14.5, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 900); });
    var DT = []; for (var i = 0; i < 6; i++) { DT.push(S('circle', { r: 4, fill: '#9fd4ff' }, g)); DT.push(S('circle', { r: 4, fill: '#ff9f9f' }, g)); }
    var gr = K.grid(g, { x: 20, y: 324, cols: [130, 264, 262, 264], rh: 33, hh: 0.1, size: 14.5, head: ['', '', '', ''], rows: [['胸膜腔压力', '低于大气压', '约等于大气压', '**高于**大气压'.replace(/\*\*/g, '')], ['纵隔', '可移向健侧', '纵隔扑动（吸气移健侧，呼气移伤侧）', '明显移向健侧，颈静脉怒张'], ['典型体征', '叩诊鼓音、呼吸音低', '吸吮样声音的伤口', '皮下气肿、极度呼吸困难、休克'], ['第一步', '少量 1–2 周自行吸收；大量抽气或引流', '呼气末封闭伤口', '粗针头穿刺减压']], boldCell: function (r, c) { return r === 3 || r === 0 && c === 3; }, color: function (r, c) { return r === 3 && c > 0 ? W[c - 1][1] : null; } }); q.show(gr.g, 2600); [0, 1, 2, 3].forEach(function (k) { q.at(3300 + k * 1200, function () { gr.hlRow(k); }); }); q.at(8200, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 468, 920, '救命顺序', '张力性气胸**不要先拍片**：先穿刺减压，再放闭式引流，然后才检查', 7200, { size: 15.5 });
    q.tick = function (t) { var k = br(t, 1500), up = Math.sin(t / 1500 * Math.PI) > 0; CH[0].set({ r: .45 - .08 * k, shift: .15 }); CH[1].set({ r: .95 - .05 * k, shift: k * .75 - .05 }); var u = pr(t, 800, 7000); CH[2].set({ r: .4 + .6 * u, shift: .2 + .8 * u, dia: u }); var h = CH[1].at(-94, 122), z = CH[2].at(-30, 118); DT.forEach(function (d, i) { var j = Math.floor(i / 2), v = ((t / 1500 + j / 6) % 1); if (i % 2 === 0) { var w = up ? v : 1 - v; d.setAttribute('cx', (h[0] - 34 + 74 * w).toFixed(1)); d.setAttribute('cy', (h[1] + 3 * Math.sin(j * 2)).toFixed(1)); d.setAttribute('opacity', .95); } else { d.setAttribute('cx', (z[0] - 40 * v).toFixed(1)); d.setAttribute('cy', (z[1] + (j - 3) * 7 * v).toFixed(1)); d.setAttribute('opacity', up ? .95 : .25); } }); };
  }

  /* ---------- 开放性气胸 ---------- */
  function figOpen(F, q) {
    var B = A.chest(F, 210, 60, 1.2, { ribs: .35 }), h = B.at(-94, 120), W = S('circle', { cx: h[0] + 4, cy: h[1], r: 11, fill: '#5a1d1a', stroke: C.red, 'stroke-width': 3 }, F), PT = S('g', { opacity: 0 }, F); S('rect', { x: h[0] - 26, y: h[1] - 26, width: 52, height: 52, rx: 8, fill: '#f4f1e6', stroke: '#b9b39c', 'stroke-width': 2 }, PT); P(PT, 'M' + (h[0] - 26) + ',' + (h[1] - 10) + ' h52 M' + (h[0] - 26) + ',' + (h[1] + 8) + ' h52', 'none', '#c9c2a8', 2); var L = K.text(F, 210, 410, '', { size: 19, bold: true, anchor: 'middle' }), L2 = K.text(F, 210, 438, '', { size: 14.5, anchor: 'middle' }), DT = []; for (var i = 0; i < 7; i++) DT.push(S('circle', { r: 4.6, fill: '#9fd4ff' }, F)); var AR = P(F, 'M0,0 h34 M34,0 l-10,-8 M34,0 l-10,8', 'none', C.red, 5, { 'stroke-linecap': 'round' });
    q.tick = function (t) { var fixed = t > 6400, k = br(t, 1500), up = Math.sin(t / 1500 * Math.PI) > 0, s = fixed ? .18 : k * 1.05 - .15; B.set({ r: fixed ? .82 - .3 * pr(t, 6800, 9600) : .97, shift: s }); PT.setAttribute('opacity', pr(t, 6000, 6500)); DT.forEach(function (d, i) { var v = (t / 1500 + i / 7) % 1, w = up ? v : 1 - v; d.setAttribute('cx', (h[0] - 46 + 96 * w).toFixed(1)); d.setAttribute('cy', (h[1] + 5 * Math.sin(i * 2.2)).toFixed(1)); d.setAttribute('opacity', fixed ? 0 : .95); }); AR.setAttribute('transform', 'translate(' + (up ? 200 : 232) + ',' + 250 + ') scale(' + (up ? 1 : -1) + ',1)'); AR.setAttribute('opacity', fixed ? 0 : 1); L.textContent = fixed ? '用力呼气末封住伤口' : up ? '吸气：纵隔移向健侧' : '呼气：纵隔移回伤侧'; L.style.fill = fixed ? C.green : up ? C.blue : C.amber; L2.textContent = fixed ? '开放性变成闭合性，再闭式引流' : '来回摆动就是纵隔扑动'; };
  }

  /* ---------- 张力性气胸 ---------- */
  function figTension(F, q) {
    var B = A.chest(F, 176, 92, 1.12, { ribs: .4 }), V = [A.vital(F, 316, 40, 88, '血压', '120', '', C.red), A.vital(F, 316, 92, 88, '脉搏', '90', '', C.green), A.vital(F, 316, 144, 88, 'SpO₂', '96', '%', C.blue)]; [-15, 15].forEach(function (d) { P(F, 'M' + (176 + d * 1.2) + ',94 C' + (176 + d * 1.5) + ',74 ' + (176 + d * 1.3) + ',60 ' + (176 + d * 1.6) + ',44', 'none', 'var(--vein)', 6, { class: 'jv' }); });
    var SQ = [], i; for (i = 0; i < 22; i++) SQ.push(S('circle', { cx: 60 + 60 * ((i * 37) % 17) / 17, cy: 118 + 70 * ((i * 53) % 23) / 23, r: 3, fill: '#dff1ff', opacity: 0 }, F)); q.show(X.tag(F, 74, 150, 14, 60, '皮下气肿\n（握雪感）', { color: C.purple, size: 13.5, anchor: 'start' }), 3600);
    var p = B.at(-50, 58), N = S('g', { opacity: 0 }, F); P(N, 'M' + p[0] + ',' + (p[1] + 8) + ' V' + (p[1] - 74), 'none', '#cfd8dd', 5); P(N, 'M' + (p[0] - 10) + ',' + (p[1] - 74) + ' h20 l4,-26 h-28 Z', '#e9d9a0', '#8a7430', 1.6); var OUT = []; for (i = 0; i < 6; i++) OUT.push(S('circle', { r: 4, fill: '#9fd4ff', opacity: 0 }, F)); q.show(X.tag(F, p[0], p[1], 18, 416, '锁骨中线第 2 肋间\n粗针头加单向活瓣', { color: C.green, size: 14.5, anchor: 'start' }), 6400); var L = K.text(F, 300, 438, '', { size: 18, bold: true, anchor: 'middle' });
    q.tick = function (t) { var u = pr(t, 600, 5600), r = pr(t, 6600, 9200), v = u * (1 - .8 * r); B.set({ r: .3 + .7 * v, shift: v, dia: v }); SQ.forEach(function (s, k) { s.setAttribute('opacity', t > 2600 + k * 90 ? .9 : 0); }); N.setAttribute('opacity', pr(t, 6000, 6500)); OUT.forEach(function (o, k) { var w = (t / 900 + k / 6) % 1; o.setAttribute('cx', (p[0] + 5 * Math.sin(k * 3 + w * 6)).toFixed(1)); o.setAttribute('cy', (p[1] - 100 - 44 * w).toFixed(1)); o.setAttribute('opacity', t > 6600 && t < 9600 ? 1 - w : 0); }); V[0].set(String(Math.round(120 - 52 * v))); V[1].set(String(Math.round(90 + 56 * v))); V[2].set(String(Math.round(96 - 22 * v))); L.textContent = t < 6000 ? '压力越来越高' : '先放气，再说别的'; L.style.fill = t < 6000 ? C.red : C.green; };
  }

  /* ---------- 闭式引流 ---------- */
  function figTube(F, q) {
    var B = A.chest(F, 142, 44, .96, { ribs: .7, sides: false }); B.set({ r: .4, blood: .32 }); var a = B.at(-46, 50), b = B.at(-96, 164); q.show(X.tag(F, a[0], a[1], 252, 34, '排气\n锁骨中线第 2 肋间', { color: C.blue, size: 14.5, anchor: 'start' }), 600); q.show(X.tag(F, b[0], b[1], 18, 352, '排液\n腋中线与腋后线间\n第 6 或第 7 肋间', { color: C.red, size: 14.5, anchor: 'start' }), 1800); S('circle', { cx: a[0], cy: a[1], r: 8, fill: C.blue, stroke: '#fff', 'stroke-width': 2 }, F); S('circle', { cx: b[0], cy: b[1], r: 8, fill: C.red, stroke: '#fff', 'stroke-width': 2 }, F);
    P(F, 'M' + b[0] + ',' + b[1] + ' C8,250 16,316 84,318 C170,320 240,322 262,300 C284,278 300,268 300,240', 'none', '#8fb3c8', 8, { opacity: .9 }); var W = S('g', null, F); P(W, 'M270,262 H380 V446 Q380,458 368,458 H282 Q270,458 270,446 Z', 'var(--pan)', 'var(--mut)', 3); S('rect', { x: 273, y: 380, width: 104, height: 75, fill: 'var(--csf-edge)', opacity: .5 }, W); P(W, 'M300,240 V408', 'none', '#cfd8dd', 7); P(W, 'M352,240 V296', 'none', '#cfd8dd', 7); K.text(W, 332, 336, '水封瓶', { size: 14, bold: true, anchor: 'middle' }); K.text(W, 314, 372, '3–4 cm', { size: 13, bold: true, color: C.amber }); P(W, 'M308,380 V408 M304,380 h8 M304,408 h8', 'none', C.amber, 2); var BB = []; for (var i = 0; i < 7; i++) BB.push(S('circle', { r: 4 + i % 3, fill: 'none', stroke: '#fff', 'stroke-width': 1.6 }, W)); q.tick = function (t) { BB.forEach(function (o, k) { var u = (t / 1400 + k / 7) % 1; o.setAttribute('cx', (302 + 26 * u + 6 * Math.sin(u * 9 + k)).toFixed(1)); o.setAttribute('cy', (410 - 30 * u).toFixed(1)); o.setAttribute('opacity', 1 - u * .5); }); B.set({ r: .4 - .34 * pr(t, 3000, 9000), blood: .32 - .28 * pr(t, 3000, 9000) }); };
  }

  /* ---------- 血胸 ---------- */
  function drawHemo(g, q) {
    S('rect', { x: 20, y: 52, width: 300, height: 340, rx: 14, class: 'pc' }, g); var B = A.chest(g, 170, 80, 1.02, { ribs: .3 }), L = K.text(g, 170, 380, '', { size: 18, bold: true, anchor: 'middle' }); [['大量 >1000 ml', C.red, .8], ['中量 500–1000 ml', C.orange, .5], ['少量 ≤500 ml', C.amber, .2]].forEach(function (d) { var y = 80 + (240 - 190 * d[2]) * 1.02; S('line', { x1: 60, x2: 154, y1: y, y2: y, stroke: d[1], 'stroke-width': 2, 'stroke-dasharray': '5 4' }, g); });
    K.text(g, 336, 82, '还在出血吗：进行性血胸的征象（2025.01 简答）', { size: 18, bold: true, color: C.red });
    [['脉搏、血压', '脉搏持续加快、血压降低；补了液血压**仍不稳**', '💓'], ['引流量', '闭式引流 **>200 ml/h，连续 3 小时**', '🧪'], ['血常规', '血红蛋白、红细胞、血细胞比容**进行性下降**', '📉'], ['引流出来的血', '血红蛋白和红细胞接近周围血，**很快凝固**', '🩸']].forEach(function (d, i) { var y = 98 + i * 74, G = S('g', null, g); S('rect', { x: 336, y: y, width: 604, height: 66, rx: 12, fill: K.mix(C.red, 8), stroke: K.mix(C.red, 50), 'stroke-width': 1.5 }, G); K.icon(G, 368, y + 33, d[2], 30); K.text(G, 400, y + 40, d[0], { size: 16.5, bold: true, color: C.red }); X.rich(G, 530, y + 39, d[1], { size: 15.5, width: 400 }); q.show(G, 900 + i * 1300); });
    X.row(g, q, { x: 20, y: 404, w: 920, h: 122, fill: true, t0: 6400, step: 900, cards: [['进行性血胸', ['抗休克的同时**立即开胸探查止血**'], C.red], ['非进行性', ['少量：穿刺；**中等量以上：闭式引流**；抗生素'], C.green], ['凝固性血胸', ['病情稳定后**尽早**清血块、剥纤维膜，可提早到伤后 **2–3 天**'], C.purple], ['体征', ['叩诊**浊音**、呼吸音低、气管移向健侧；穿刺抽出血确诊'], C.blue]] });
    q.tick = function (t) { var u = .84 * pr(t, 600, 7600); B.set({ blood: u, r: .7 * u, shift: .55 * u }); L.textContent = u < .22 ? '少量血胸' : u < .52 ? '中量血胸' : '大量血胸'; L.style.fill = u < .22 ? C.amber : u < .52 ? C.orange : C.red; };
  }
  function figInfect(F, q) {
    K.text(F, 210, 36, '1 ml 胸腔积血 + 5 ml 蒸馏水', { size: 17, bold: true, anchor: 'middle' }); var FL = []; [['无感染', '淡红透明', C.green, 116], ['有感染', '混浊、絮状物', C.red, 304]].forEach(function (d, i) { var x = d[3], G = S('g', null, F); P(G, 'M' + (x - 30) + ',66 V212 Q' + (x - 30) + ',242 ' + x + ',242 Q' + (x + 30) + ',242 ' + (x + 30) + ',212 V66', 'var(--pan)', 'var(--mut)', 3); P(G, 'M' + (x - 27) + ',104 H' + (x + 27) + ' V212 Q' + (x + 27) + ',239 ' + x + ',239 Q' + (x - 27) + ',239 ' + (x - 27) + ',212 Z', i ? '#b8606a' : '#f2a0a8', 'none', 0, { opacity: i ? .95 : .6 }); if (i) for (var k = 0; k < 14; k++) FL.push([S('path', { d: 'M0,0 q6,-7 12,-2 q3,8 -5,10 q-9,0 -7,-8 Z', fill: '#f4e6c8' }, G), x - 24 + (k * 17) % 44, k]); K.text(G, x, 270, d[0], { size: 17, bold: true, anchor: 'middle', color: d[2] }); K.text(G, x, 293, d[1], { size: 14.5, bold: true, anchor: 'middle' }); q.show(G, 300 + i * 900); });
    K.text(F, 210, 332, '红细胞与白细胞计数之比', { size: 15.5, bold: true, anchor: 'middle' }); [['500 : 1', '正常', C.green, 116], ['100 : 1', '感染', C.red, 304]].forEach(function (d, i) { var G = S('g', null, F); S('rect', { x: d[3] - 80, y: 346, width: 160, height: 84, rx: 12, fill: K.mix(d[2], 12), stroke: d[2], 'stroke-width': 1.8 }, G); K.text(G, d[3], 386, d[0], { size: 28, bold: true, anchor: 'middle', color: d[2] }); K.text(G, d[3], 414, d[1], { size: 15, bold: true, anchor: 'middle' }); q.show(G, 2600 + i * 700); });
    q.tick = function (t) { FL.forEach(function (f) { var u = (t / 5200 + f[2] / 14) % 1; f[0].setAttribute('transform', 'translate(' + (f[1] + 4 * Math.sin(t / 600 + f[2])).toFixed(1) + ',' + (112 + 112 * u).toFixed(1) + ')'); }); };
  }

  /* ---------- 创伤性窒息 ---------- */
  function figAsphy(F, q) {
    var H = K.person(F, 210, 18, 1.16, {}); var M = [H.mark('face', 'pete', { n: 40, r: 22, seed: 3 }), H.mark('neck', 'pete', { n: 14, r: 10, seed: 5 }), H.mark('chestU', 'pete', { n: 34, r: 30, sx: 1.2, sy: .5, seed: 7 })]; M.forEach(function (m) { m.setAttribute('opacity', 0); });
    var c = H.at('chest'); P(F, 'M' + (c[0] + 12) + ',' + (c[1] + 6) + ' C' + (c[0] + 14) + ',126 ' + (c[0] + 12) + ',98 ' + (c[0] + 9) + ',72', 'none', 'var(--vein)', 7, { opacity: .8 }); var UP = []; for (var i = 0; i < 7; i++) UP.push(S('circle', { r: 4.2, fill: '#4f7fe0', stroke: '#fff', 'stroke-width': .8 }, F)); var PR = S('g', null, F); [[-1, 96], [1, 324]].forEach(function (d) { K.arrow(PR, d[0] < 0 ? 44 : 376, 156, d[0] < 0 ? 144 : 276, 156, { color: C.red, w: 9, hl: 16 }); }); K.text(PR, 60, 136, '挤压', { size: 17, bold: true, color: C.red }); q.show(X.tag(F, c[0] + 12, 116, 300, 92, '上腔静脉没有瓣膜\n血液倒流向上', { color: C.blue, size: 14.5, anchor: 'start' }), 1800); q.show(X.tag(F, 196, 60, 22, 60, '针尖大小\n紫蓝色瘀斑', { color: C.purple, size: 14.5, anchor: 'start' }), 3600); K.text(F, 210, 454, '声门紧闭 + 胸内压骤然剧增', { size: 16.5, bold: true, anchor: 'middle', color: C.red });
    q.tick = function (t) { M.forEach(function (m, k) { m.setAttribute('opacity', pr(t, 2600 + k * 500, 4600 + k * 500)); }); UP.forEach(function (o, k) { var u = (t / 1300 + k / 7) % 1; o.setAttribute('cx', (c[0] + 12 - 3 * u).toFixed(1)); o.setAttribute('cy', (c[1] + 6 - 84 * u).toFixed(1)); o.setAttribute('opacity', t > 1200 ? 1 : 0); }); PR.setAttribute('transform', 'translate(0,' + (3 * Math.sin(t / 160)).toFixed(1) + ')'); };
  }

  /* ---------- 心脏损伤 ---------- */
  function drawHeart(g, q) {
    S('rect', { x: 20, y: 52, width: 300, height: 300, rx: 14, class: 'pc' }, g); var PC = S('ellipse', { cx: 170, cy: 200, rx: 92, ry: 98, fill: 'var(--air)', stroke: 'var(--dura)', 'stroke-width': 5 }, g), BL = S('ellipse', { cx: 170, cy: 200, rx: 89, ry: 95, fill: '#a3182c', opacity: 0 }, g), HT = S('g', null, g); window.Atlas.heartExt(S('g', { transform: 'translate(-2,10) scale(.74)' }, HT)); q.show(X.tag(g, 102, 262, 34, 326, '心包积血', { color: C.red, size: 14.5, anchor: 'start' }), 1600);
    var TR = [['静脉压升高', '颈静脉怒张', C.blue, 1], ['心音遥远', '心搏微弱', C.purple, 0], ['动脉压降低', '脉压窄', C.red, -1]]; TR.forEach(function (d, i) { var y = 54 + i * 101, G = S('g', null, g); S('rect', { x: 332, y: y, width: 250, height: 93, rx: 12, fill: K.mix(d[2], 10), stroke: K.mix(d[2], 60), 'stroke-width': 1.7 }, G); K.text(G, 350, y + 40, d[0], { size: 20, bold: true, color: d[2] }); K.text(G, 350, y + 68, d[1], { size: 15.5 }); K.text(G, 556, y + 58, d[3] > 0 ? '↑' : d[3] < 0 ? '↓' : '～', { size: 38, bold: true, anchor: 'middle', color: d[2] }); q.show(G, 2400 + i * 1000); });
    X.stack(g, q, { x: 594, y: 52, w: 346, h: 300, t0: 5400, step: 1100, cards: [['贝克三联征 → 心脏压塞', ['伤口在心脏投影区，休克程度和失血**不相称**', '抢救：**急诊开胸，切开心包**减压，修补裂口', '别为等检查耽误'], C.red], ['穿透伤伤哪里', ['**右心室** > 左心室 > 右心房 > 左心房'], C.amber]] });
    X.row(g, q, { x: 20, y: 364, w: 920, h: 162, fill: true, t0: 7600, step: 700, cards: [['心肌挫伤（最常见）', ['轻者无症状；重者胸痛、心悸、气促', '致死原因：**严重心律失常、心力衰竭**'], C.orange], ['怎么查', ['心电图 ST-T 改变、早搏；超声心动图', '**心肌肌钙蛋白**特异性最高'], C.blue], ['怎么治', ['严密监护、休息、吸氧、镇痛', '预防心律失常和心衰'], C.green], ['导管所致', ['停止操作，鱼精蛋白中和肝素，心包穿刺；不稳定就开胸'], C.purple]] });
    q.tick = function (t) { var u = pr(t, 800, 5200); BL.setAttribute('opacity', .9 * u); var k = 1 - .3 * u + (.06 - .045 * u) * Math.sin(t / 210); HT.setAttribute('transform', 'translate(170,200) scale(' + k.toFixed(3) + ')'); PC.setAttribute('rx', 92 + 8 * u); PC.setAttribute('ry', 98 + 7 * u); BL.setAttribute('rx', 89 + 8 * u); BL.setAttribute('ry', 95 + 7 * u); };
  }

  /* ---------- 膈肌与肺 ---------- */
  function figDia(F, q) {
    var B = A.chest(F, 210, 34, 1.2, { ribs: .3 }), G = S('g', null, F), st = P(G, 'M0,0 C-18,-34 14,-58 40,-44 C62,-30 66,4 50,26 C32,44 6,34 0,0 Z', 'color-mix(in srgb,var(--musc) 55%,var(--pan))', 'var(--musc-edge)', 2.4), sp = S('ellipse', { cx: 78, cy: 16, rx: 16, ry: 24, fill: '#7a3142', stroke: '#4a1a26', 'stroke-width': 1.8 }, G); K.text(G, 28, -4, '胃', { size: 16, bold: true, anchor: 'middle', cls: 'halo' }); K.text(G, 78, 21, '脾', { size: 13.5, bold: true, anchor: 'middle', cls: 'halo' }); var h = B.at(56, 196); q.show(X.tag(F, h[0], h[1], 300, 400, '膈肌裂口', { color: C.red, size: 15, anchor: 'start' }), 900); K.text(F, 24, 392, '右侧有肝挡着', { size: 14.5, bold: true }); K.text(F, 210, 440, '钝性膈肌伤约 90% 在左侧', { size: 17, bold: true, anchor: 'middle', color: C.amber });
    q.tick = function (t) { var u = pr(t, 1400, 5600), y = h[1] + 60 - 130 * u, x = h[0] - 30; G.setAttribute('transform', 'translate(' + (x).toFixed(1) + ',' + y.toFixed(1) + ') scale(' + (.86 + .12 * u).toFixed(2) + ')'); B.set({ l: .75 * u, shift: -.45 * u }); };
  }
  function drawExplore(g, q) {
    var L = [['进行性大量血胸', '>200 ml/h，连续 3 小时', '🩸'], ['心脏大血管损伤', '压塞、大出血', '❤️'], ['严重肺裂伤或气管支气管伤', '引流持续漏气，肺不张开', '🫁'], ['食管破裂', '纵隔炎', 'eso'], ['胸腹或腹胸联合伤', '膈肌破了', '🔪'], ['胸壁大块缺损', '无法闭合', '🕳️'], ['胸内存留较大异物', '', '🔩']];
    K.text(g, 20, 78, '入院后：急诊开胸探查（七条，p256）', { size: 18.5, bold: true, color: C.red }); L.forEach(function (d, i) { var x = 20 + (i % 4) * 233, y = 92 + Math.floor(i / 4) * 106, G = S('g', null, g); S('rect', { x: x, y: y, width: 221, height: 96, rx: 13, fill: K.mix(C.red, 8), stroke: K.mix(C.red, 55), 'stroke-width': 1.5 }, G); K.icon(G, x + 34, y + 48, d[2], 32); K.text(G, x + 14, y + 22, String(i + 1), { size: 14, bold: true, color: C.red }); X.rich(G, x + 64, y + (d[1] ? 38 : 52), d[0], { size: 15.5, bold: true, width: 150, lh: 21 }); if (d[1]) K.text(G, x + 64, y + 82, d[1], { size: 12.5, cls: 't-mut' }); q.show(G, 300 + i * 650); });
    var E = S('g', null, g); S('rect', { x: 719, y: 198, width: 221, height: 96, rx: 13, fill: K.mix(C.amber, 12), stroke: C.amber, 'stroke-width': 1.8 }, E); X.rich(E, 732, 228, '出血、压塞、漏气、破口、异物：都得进胸', { size: 15.5, bold: true, width: 196, lh: 23, color: C.amber }); q.show(E, 5000);
    X.row(g, q, { x: 20, y: 310, w: 920, h: 168, fill: true, t0: 5600, step: 1100, cards: [['急诊室开胸（两条）', ['① 穿透性胸伤**重度休克**者', '② 穿透性胸伤**濒死**者，且高度怀疑**急性心脏压塞**', '前外侧第 4 或第 5 肋间切口'], C.purple], ['快速致命（多死在现场）', ['主动脉破裂、心脏破裂、心搏骤停、气道梗阻'], C.red], ['早发致命（1–2 小时内）', ['**张力性、开放性气胸**，大量血胸，**心脏压塞**，主动脉夹层'], C.orange], ['潜在迟发致命', ['连枷胸、食管破裂、膈肌破裂、肺挫伤、心脏钝挫伤'], C.amber]] });
    X.banner(g, q, 20, 490, 920, '简答怎么写', '题目问“开胸探查指征”写七条；写明“**急诊室**开胸”就写两条', 8800, { size: 15 });
  }

  X.page({
    title: '胸部损伤图解', sub: '第二十七章：肋骨骨折、连枷胸、三型气胸、闭式引流、血胸、创伤性窒息、心脏压塞。2027 年病例题头号候选',
    items: [
      { id: 'rib', name: '肋骨骨折', short: '肋骨骨折', group: '胸壁', ref: '257–258', exam: ['历年病例'], fig: figRib, title: '第 4–7 肋最容易断', cap: '镇痛是第一位；直接压痛、间接挤压痛、骨摩擦音可确诊', cards: [
        ['怎么认', ['局部压痛，**间接挤压**时骨折处疼，**骨摩擦音**', 'X 线会漏，CT 更准（肋软骨骨折 X 线不显示）'], C.red],
        ['处理原则', ['**有效镇痛**、肺部物理治疗、早期活动、固定'], C.green],
        ['单处', ['多头胸带或弹性胸带固定'], C.blue],
        ['多根多处', ['镇痛加**呼吸管理**，吸痰；呼吸不行就**插管正压通气**（“内固定”）', '连枷胸、移位明显、需开胸者：切开复位内固定'], C.purple]], key: '骨头断了不要命，咳不出痰、肺不张才要命' },
      { id: 'flail', name: '连枷胸', short: '连枷胸', group: '胸壁', ref: '257–258', exam: ['高频选择'], fig: figFlail, title: '反常呼吸：吸气时瘪进去，呼气时鼓出来', cap: '2 根或以上相邻肋骨各断 2 处或以上，胸壁软化', cards: [
        ['定义', ['**2 根以上相邻肋骨，各自 2 处以上**骨折 → 局部胸壁软化'], C.red],
        ['反常呼吸', ['**吸气内陷，呼气外突**'], C.amber],
        ['后果', ['两侧胸腔压力不均 → **纵隔扑动** → 缺氧、CO₂ 蓄积', '常伴广泛**肺挫伤**'], C.purple],
        ['处理', ['镇痛、吸痰、给氧', '呼吸功能不全：**机械通气**', '范围小、不严重：胸带固定'], C.green]], key: '反常呼吸的方向和正常胸壁相反' },
      { id: 'three', name: '三型气胸对照', short: '三型气胸', group: '气胸', ref: '258–260', exam: ['历年病例'], tourMs: 12000, draw: drawThree, title: '气胸三型：闭着的、敞着的、只进不出的', cap: '闭合性可吸收，开放性先封口，张力性先放气', cards: [['闭合性', ['少量 1–2 周自行吸收；大量穿刺或闭式引流'], C.green], ['开放性', ['立即封闭伤口，变开放为闭合'], C.amber], ['张力性', ['立即粗针头穿刺减压'], C.red]], key: '先封口的是开放性，先放气的是张力性' },
      { id: 'open', name: '开放性气胸', short: '开放性气胸', group: '气胸', ref: '258–259', exam: ['历年高频简答', '经典原题'], fig: figOpen, title: '开放性气胸：纵隔跟着呼吸来回摆', cap: '吸气移向健侧，呼气移向伤侧；用力呼气末封闭伤口', cards: [
        ['为什么危险', ['伤口大于气管口径 → 伤侧肺完全萎陷', '**纵隔扑动**，影响回心血流 → 循环障碍'], C.red],
        ['体征', ['**吸吮样声音**的伤口；气管移向健侧；鼓音'], C.amber],
        ['现场', ['**用力呼气末**，不透气敷料封盖，加压包扎', '转运中变重：呼气时放开敷料排气'], C.green],
        ['医院', ['给氧、补液抗休克 → 清创缝合 → **闭式引流** → 抗生素、鼓励咳痰'], C.blue]],
        ans: ['立即闭合胸壁伤口，变开放性气胸为闭合性气胸：用无菌敷料或清洁器材制成不透气敷料，在伤员用力呼气末封盖伤口，加压包扎', '转运途中呼吸困难加重或有张力性气胸表现时，在呼气时开放敷料排出高压气体；有条件时行胸腔闭式引流', '给氧，补充血容量，纠正休克', '清创、缝合胸壁伤口，并作胸腔闭式引流', '给予抗生素，鼓励咳嗽排痰，预防感染', '疑有胸腔内脏器损伤或进行性出血，行开胸探查'], key: '开放性气胸典型的病理生理改变：纵隔扑动' },
      { id: 'tension', name: '张力性气胸', short: '张力性气胸', group: '气胸', ref: '259–260', exam: ['历年病例'], fig: figTension, tourMs: 12000, title: '张力性气胸：先放气，不等拍片', cap: '伤侧锁骨中线第 2 肋间粗针头穿刺，接单向活瓣', cards: [
        ['机制', ['裂口成**活瓣**，气只进不出，胸膜腔压**高于大气压**'], C.purple],
        ['表现', ['极度呼吸困难、烦躁、发绀、大汗', '气管明显移向健侧、**颈静脉怒张、皮下气肿**', '伤侧饱满、鼓音、呼吸音消失；可休克'], C.red],
        ['抢救', ['立即**粗针头穿刺减压**，外接单向活瓣', '再**闭式引流**，可接负压；抗生素'], C.green],
        ['拔管与手术', ['漏气停止 **24 小时**、肺已膨胀才拔管', '持续漏气肺不张：开胸或胸腔镜探查'], C.blue]],
        ans: ['诊断依据：胸外伤史；进行性呼吸困难、发绀、休克倾向；气管移向健侧、皮下气肿、伤侧叩诊鼓音、呼吸音消失', '急救：迅速用粗针头于伤侧锁骨中线第 2 肋间穿刺胸膜腔减压，外接单向活瓣装置', '安置胸腔闭式引流，可连接负压引流', '使用抗生素预防感染', '持续漏气而肺难以复张：开胸或电视胸腔镜探查手术'], key: '病例题“进一步检查”先写：立即穿刺减压，平稳后再做胸片、CT' },
      { id: 'tube', name: '胸腔闭式引流', short: '闭式引流', group: '气胸', ref: '259', exam: ['历年高频简答'], fig: figTube, title: '排气在上面第 2 肋间，排液在下面第 6、7 肋间', cap: '水封 3–4 cm；肺膨胀好、无气无液，深吸气屏气时拔管', cards: [
        ['适应证五条', ['中、大量闭合性，开放性，张力性气胸', '穿刺后**肺不能复张**', '气胸或血气胸需要**机械通气**', '拔管后气胸、血胸**复发**', '**开胸手术后**'], C.red],
        ['位置', ['气胸：锁骨中线**第 2 肋间**', '血胸：腋中线与腋后线间**第 6 或第 7 肋间**'], C.blue],
        ['操作', ['沿**肋骨上缘**进；侧孔入胸腔 **2–3 cm**；常挤压管子'], C.green],
        ['拔管', ['肺膨胀好、无气无液，**深吸气屏气**时拔'], C.amber]],
        ans: ['中、大量闭合性气胸、开放性气胸、张力性气胸', '经胸腔穿刺术治疗，伤员肺无法复张者', '需使用机械通气或人工通气的气胸或血气胸者', '拔除胸腔引流管后气胸或血胸复发者', '开胸手术后'], key: '沿肋骨上缘进针：血管神经走在下缘', diff: '记忆卡写血胸引流在第 6–8 肋间、拔管看 24 h <50 ml；第 10 版 p259 写第 6 或第 7 肋间，拔管条件是肺膨胀良好、已无气体和液体排出。' },
      { id: 'hemo', name: '血胸与进行性血胸', short: '进行性血胸', group: '血胸', ref: '260', exam: ['2025.01 简答'], tourMs: 12500, draw: drawHemo, title: '胸腔还在出血：四条征象', cap: '引流 >200 ml/h 连续 3 小时；补液后血压仍不稳',
        ans: ['持续脉搏加快、血压降低，或虽经补充血容量但血压仍不稳定', '胸腔闭式引流量每小时超过 200 ml，持续 3 小时', '血红蛋白量、红细胞计数和血细胞比容进行性降低', '引流胸腔积血的血红蛋白浓度和红细胞计数与周围血相接近，且迅速凝固'], cards: [['分量', ['少量 ≤500 ml；中量 500–1000 ml；大量 >1000 ml'], C.amber], ['处理', ['进行性：开胸探查；中等量以上：闭式引流；凝固性：尽早手术'], C.red]], key: '200 毫升、3 小时', warn: '术后引流 >100 ml/h 提示术后出血（第十八章），创伤进行性血胸是 >200 ml/h 连续 3 小时。' },
      { id: 'infect', name: '感染性与凝固性血胸', short: '感染性血胸', group: '血胸', ref: '260', fig: figInfect, title: '胸腔积血有没有感染：加水看混不混', cap: '蒸馏水试验混浊、红白细胞比 100:1 提示感染', cards: [
        ['四条线索', ['畏寒、高热', '1 ml 积血加 5 ml 蒸馏水：**混浊或絮状物**', '红白细胞比 **100:1**（正常 500:1）', '涂片和培养有细菌'], C.red],
        ['感染性血胸', ['改善引流，排尽积血积脓；效果差或肺不张：尽早手术'], C.orange],
        ['凝固性血胸', ['大量血快速积聚，**超过去纤维蛋白作用** → 凝固机化成纤维板', '稳定后尽早手术'], C.purple],
        ['胸腔镜', ['用于这两种，创伤小、住院短'], C.green]], key: '血胸为什么多不凝：肺、心包、膈肌运动有去纤维蛋白作用' },
      { id: 'asphy', name: '创伤性窒息', short: '创伤性窒息', group: '其他', ref: '260–261', exam: ['2025.01 选择两题'], fig: figAsphy, title: '创伤性窒息：胸一压，血往头上冲', cap: '面、颈、上胸部瘀斑；机制是胸内压骤然升高', cards: [
        ['机制', ['声门紧闭 + 胸腹受挤压 → **胸内压骤增**', '右心房血经**无静脉瓣的上腔静脉**逆流'], C.red],
        ['表现', ['**面、颈、上胸部**针尖大紫蓝色瘀斑，眼眶最明显', '球结膜、口腔出血；视力、听力障碍', '一过性意识障碍、抽搐'], C.purple],
        ['处理', ['严密观察、对症；瘀斑 **2–3 周**自行消退', '压力移除后可能心跳呼吸停止，先备好抢救'], C.green]], key: '两道原题：典型特征是瘀斑，机制是胸内压骤然升高' },
      { id: 'heart', name: '心脏损伤与心脏压塞', short: '心脏压塞', group: '其他', ref: '261–262', exam: ['高频选择'], tourMs: 12000, draw: drawHeart, title: '贝克三联征：静脉压高、心音远、动脉压低', cap: '心脏压塞要立即开胸解除；心肌挫伤看肌钙蛋白', cards: [['贝克三联征', ['静脉压升高、颈静脉怒张；心音遥远、心搏微弱；脉压窄、动脉压降低'], C.red], ['心肌挫伤', ['死于严重心律失常或心衰；肌钙蛋白特异性高'], C.orange]], key: '休克却颈静脉怒张：不是失血，想压塞或张力性气胸' },
      { id: 'dia', name: '膈肌损伤与肺挫伤', short: '膈肌与肺挫伤', group: '其他', ref: '261、263', fig: figDia, title: '膈肌破了，肚子里的东西跑到胸里', cap: '钝性伤 90% 在左侧；禁钡餐，慎穿刺，禁抗休克裤', cards: [
        ['疝进去的', ['胃、脾、结肠、小肠、肝；可嵌顿、绞窄'], C.red],
        ['三个不要', ['禁**肠道气钡造影**', '慎作**胸穿、闭式引流**（怕扎到胃肠）', '禁充气**抗休克裤**'], C.amber],
        ['命名', ['伤口在胸：**胸腹联合伤**；伤口在腹：**腹胸联合伤**', '确诊后尽早手术修补'], C.blue],
        ['肺挫伤', ['咯血、血性泡沫痰、低氧；胸片 24–48 小时更明显', '**限制晶体液**，给氧，机械通气，早期激素'], C.purple]], key: '外伤后左胸听到肠鸣音，想到膈疝' },
      { id: 'explore', name: '开胸探查指征', short: '开胸探查', group: '其他', ref: '256–257', exam: ['历年高频简答'], tourMs: 13000, draw: drawExplore, title: '什么时候必须开胸', cap: '入院后七条；急诊室开胸只有两条',
        ans: ['进行性大量血胸', '心脏大血管损伤', '严重肺裂伤或气管、支气管损伤', '食管破裂', '胸腹或腹胸联合伤', '胸壁大块缺损', '胸内存留较大的异物'], cards: [['急诊室开胸', ['穿透性胸伤重度休克者；穿透性胸伤濒死且高度怀疑急性心脏压塞'], C.purple]], key: '七条是“急诊开胸探查手术”，两条是“急诊室开胸手术”' }
    ],
    tableName: '数字速查',
    table: X.table(['项目', '数字或答案'], [['最易骨折', '第 4–7 肋'], ['连枷胸', '≥2 根相邻肋骨各 ≥2 处'], ['气胸穿刺', '锁骨中线第 2 肋间'], ['血胸引流', '腋中线与腋后线间第 6 或第 7 肋间'], ['水封', '克服 3–4 cmH₂O'], ['张力性气胸拔管', '漏气停止 24 h 且肺膨胀'], ['血胸分量', '≤500、500–1000、>1000 ml'], ['进行性血胸', '>200 ml/h，持续 3 h'], ['感染性血胸', '红白细胞比 100:1'], ['凝固性血胸手术', '可提早到伤后 2–3 天'], ['瘀斑消退', '2–3 周'], ['膈肌钝性伤', '90% 左侧'], ['穿透性心脏伤', '右心室最多']]),
    quiz: [
      { id: 'rib', q: '最容易发生骨折的肋骨是', o: ['第 1–3 肋', '第 4–7 肋', '第 8–10 肋', '第 11–12 肋'], a: 1, why: '长而纤薄，两端固定。' },
      { id: 'flail', q: '连枷胸的反常呼吸运动表现为', o: ['吸气外突，呼气内陷', '吸气内陷，呼气外突', '吸气、呼气均外突', '两侧交替'], a: 1, why: '软化区与正常胸壁运动方向相反。' },
      { id: 'flail', q: '多根多处肋骨骨折伴呼吸功能不全，首选', o: ['胸带固定', '气管内插管正压通气', '立即开胸', '单纯吸氧'], a: 1, why: '正压通气对浮动胸壁起“内固定”作用。' },
      { id: 'open', q: '开放性气胸典型的病理生理改变是', o: ['皮下气肿', '纵隔扑动', '反常呼吸', '心脏压塞'], a: 1, why: '经典原题。两侧胸膜腔压力周期性不均衡。' },
      { id: 'open', q: '开放性气胸急救，首先应', o: ['胸腔穿刺', '封闭胸壁伤口', '开胸探查', '气管插管'], a: 1, why: '在用力呼气末封盖，变开放为闭合。' },
      { id: 'tension', q: '高处坠落后极度呼吸困难，气管左移，右胸鼓音、皮下气肿，首先应', o: ['拍胸片', '胸部 CT', '右锁骨中线第 2 肋间穿刺减压', '开胸探查'], a: 2, why: '张力性气胸，先减压再检查。' },
      { id: 'tension', q: '张力性气胸的胸膜腔压力', o: ['低于大气压', '等于大气压', '高于大气压', '随呼吸正负交替'], a: 2, why: '单向活瓣，气体只进不出。' },
      { id: 'tube', q: '气胸闭式引流的常规位置是', o: ['锁骨中线第 2 肋间', '腋前线第 5 肋间', '腋中线第 6 肋间', '肩胛线第 8 肋间'], a: 0, why: '气体在上，液体在下。' },
      { id: 'tube', q: '拔除胸腔引流管应在病人', o: ['平静呼吸时', '呼气末屏气时', '深吸气屏气时', '咳嗽时'], a: 2, why: '拔除后立即封闭伤口。' },
      { id: 'hemo', q: '提示进行性血胸的胸腔引流量是', o: ['>100 ml/h，持续 1 小时', '>200 ml/h，持续 3 小时', '>300 ml/h，持续 1 小时', '24 小时 >500 ml'], a: 1, why: '2025.01 简答考点。' },
      { id: 'hemo', q: '进行性血胸的正确处理是', o: ['反复穿刺', '继续引流观察', '抗休克同时开胸探查止血', '仅输血'], a: 2, why: '出血不停，输血补液无法稳定。' },
      { id: 'infect', q: '提示感染性血胸的红细胞与白细胞计数之比是', o: ['1000:1', '500:1', '300:1', '100:1'], a: 3, why: '正常约 500:1。' },
      { id: 'asphy', q: '创伤性窒息的典型特征是', o: ['皮下气肿', '面、颈、上胸部皮肤瘀斑', '反常呼吸', '咯血'], a: 1, why: '2025.01 原题。' },
      { id: 'asphy', q: '创伤性窒息的发生机制是', o: ['气道阻塞', '胸腔内压骤然升高', '肺挫伤', '心脏压塞'], a: 1, why: '2025.01 原题。上腔静脉系统血液逆流。' },
      { id: 'heart', q: '胸部刀伤后血压 70/55 mmHg，颈静脉怒张，心音遥远，诊断为', o: ['失血性休克', '心脏压塞', '张力性气胸', '心肌挫伤'], a: 1, why: '贝克三联征。' },
      { id: 'heart', q: '穿透性心脏损伤最好发的部位是', o: ['左心室', '右心室', '右心房', '左心房'], a: 1, why: '右心室位于前方。' },
      { id: 'dia', q: '疑有创伤性膈疝，禁忌的检查或处理是', o: ['胸部 CT', '床旁超声', '肠道气钡双重造影', '吸氧'], a: 2, why: '可使部分梗阻变为完全梗阻；也禁用充气抗休克裤。' },
      { id: 'explore', q: '不属于急诊开胸探查指征的是', o: ['进行性大量血胸', '食管破裂', '单根肋骨骨折', '气管支气管损伤'], a: 2, why: '单处肋骨骨折镇痛、固定即可。' }
    ]
  });
})();
