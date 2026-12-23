/* 肺与食管疾病图解：按人卫《外科学》第 10 版第二十八至三十章（p264–288）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;
  var TUM = '#b0596f', TUMD = '#6f2f45', PUS = '#d9bd55';
  function blobD(cx, cy, r, amp, n, seed) { var p = [], i, m = 80; seed = seed || 0; for (i = 0; i <= m; i++) { var a = i / m * 6.2832, rr = r * (1 + amp * .62 * Math.sin(a * n + seed) + amp * .38 * Math.sin(a * (n * 2 + 1) + seed * 2)); p.push((cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1)); } return 'M' + p.join(' L') + ' Z'; }
  function blob(g, cx, cy, r, amp, n, fill, st, seed) { return S('path', { d: blobD(cx, cy, r, amp, n, seed), fill: fill, stroke: st || 'none', 'stroke-width': 2 }, g); }

  /* ---------- 脓胸三期 ---------- */
  function drawEmpy(g, q) {
    var W = [['1 期 积液期', C.amber], ['2 期 纤维蛋白期', C.orange], ['3 期 慢性机化期', C.purple]], MV = [];
    W.forEach(function (w, i) {
      var x = 20 + i * 310, G = S('g', null, g), k, bx = x + [150, 172, 196][i]; S('rect', { x: x, y: 52, width: 300, height: 196, rx: 14, class: 'pc' }, G); K.text(G, x + 16, 80, w[0], { size: 18, bold: true, color: w[1] }); K.text(G, x + 284, 80, i < 2 ? '急性脓胸' : '慢性脓胸', { size: 14, bold: true, anchor: 'end' });
      var cp = A.clipOf(G, 'M' + (x + 14) + ',92 h272 v142 h-272 Z'), I = S('g', { 'clip-path': cp }, G), edge = 'M' + bx + ',88 C' + (bx - 18) + ',140 ' + (bx - 12) + ',192 ' + (bx + 16) + ',238'; S('rect', { x: x + 14, y: 92, width: 272, height: 142, fill: 'var(--lung)' }, I);
      for (k = 0; k < 5; k++) P(I, 'M' + (x + 290) + ',' + (104 + k * 28) + ' C' + (x + 250) + ',' + (100 + k * 30) + ' ' + (bx + 60) + ',' + (112 + k * 26) + ' ' + (bx + 24) + ',' + (106 + k * 28), 'none', 'var(--lung-edge)', 2, { opacity: .7 });
      P(I, edge + ' H' + (x + 46) + ' V88 Z', ['#e9dc98', PUS, '#b99a3c'][i]);
      if (i === 1) { [[112, 92, 96, 150, 128, 234], [58, 128, 100, 118, 162, 142], [58, 190, 110, 176, 160, 200]].forEach(function (s) { P(I, 'M' + (x + s[0]) + ',' + s[1] + ' Q' + (x + s[2]) + ',' + s[3] + ' ' + (x + s[4]) + ',' + s[5], 'none', '#f7f0d2', 5); }); P(I, edge, 'none', '#f7f0d2', 5); }
      if (i === 2) { P(I, edge, 'none', 'var(--bone)', 22); P(I, 'M' + (x + 60) + ',88 V238', 'none', 'var(--bone)', 22); K.text(I, x + 122, 168, '脓腔', { size: 15, bold: true, anchor: 'middle', color: '#2e2204' }); }
      S('rect', { x: x + 14, y: 92, width: 36, height: 142, fill: 'var(--musc)' }, I); for (k = 0; k < 7; k++) S('ellipse', { cx: x + 32, cy: 106 + k * (i === 2 ? 22 : 38), rx: 12, ry: 8, fill: 'var(--bone)', stroke: 'var(--bone-edge)', 'stroke-width': 1.4 }, I);
      K.text(I, x + 262, 168, '肺', { size: 16, bold: true, anchor: 'middle', cls: 'halo' }); if (i < 2) for (k = 0; k < 9; k++) MV.push([S('circle', { r: i ? 3.4 : 2.2, fill: i ? '#fff8dc' : '#fff', opacity: .85 }, I), x + 62 + (k * 23) % 74, 104 + (k * 37) % 118, k]); q.show(G, 200 + i * 1300);
    });
    var gr = K.grid(g, { x: 20, y: 260, cols: [100, 260, 280, 280], rh: 36, hh: 32, size: 15, head: ['', '1 期', '2 期', '3 期'], hcolor: function (c) { return c ? W[c - 1][1] : null; }, rows: [['积液', '浆液性，稀薄，可流动', '变脓，纤维蛋白把它分成小腔', '纤维板围成脓腔'], ['化验', 'pH、葡萄糖正常，无菌', 'pH <7.2，糖 <2.2 mmol/L，LDH >1000', '—'], ['肺', '引流后容易复张', '纤维素膜还软，能脱落', '被裹住，胀不开'], ['处理', '抗生素、及时引流', '闭式引流，胸腔镜清除分隔', '手术：剥纤维板等']], boldCell: function (r, c) { return r === 1 && c === 2 || r === 3; } }); q.show(gr.g, 4200); [0, 1, 2, 3].forEach(function (k) { q.at(5000 + k * 1000, function () { gr.hlRow(k); }); }); q.at(9000, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 450, 920, '怎么确诊', '**胸腔穿刺**抽出脓液，涂片、培养加药敏；CT 最常用，看位置和分隔；超声定穿刺点', 7600, { size: 15.5 }); q.show(K.text(g, 20, 512, '慢性脓胸的胸廓：肋间隙变窄、胸廓塌陷、纵隔拉向病侧；久病可有杵状指', { size: 15, bold: true }), 8200);
    q.tick = function (t) { MV.forEach(function (m) { m[0].setAttribute('cx', (m[1] + 7 * Math.sin(t / 900 + m[3] * 2)).toFixed(1)); m[0].setAttribute('cy', (m[2] + 5 * Math.cos(t / 1100 + m[3])).toFixed(1)); }); };
  }
  function figEmpyTx(F, q) {
    var B = A.chest(F, 210, 62, 1.28, { ribs: .35, sides: false }), peel = P(B.lungR, B.pr.getAttribute('d'), 'none', 'var(--bone)', 22, { 'stroke-linejoin': 'round' }), L = K.text(F, 210, 432, '', { size: 18, bold: true, anchor: 'middle' }); B.cavR.style.fill = PUS; q.show(X.tag(F, B.at(-70, 150)[0], B.at(-70, 150)[1], 18, 36, '增厚的纤维板\n裹住肺', { color: C.purple, size: 14.5, anchor: 'start' }), 700);
    q.tick = function (t) { var u = pr(t, 4000, 6000), v = pr(t, 5800, 8600); peel.setAttribute('opacity', 1 - u); B.set({ r: .7 - .66 * v, shift: -.35 * (1 - v) }); B.cavR.style.fill = u > .5 ? 'var(--air)' : PUS; L.textContent = t < 4000 ? '肺被裹住，纵隔拉向病侧' : t < 5900 ? '剥掉脏层、壁层纤维板' : '肺重新张开，脓腔消失'; L.style.fill = t < 4000 ? C.red : t < 5900 ? C.amber : C.green; };
  }

  /* ---------- 肺大疱 ---------- */
  function figBulla(F, q) {
    var B = A.chest(F, 210, 60, 1.24, { ribs: .35 }), G = S('g', null, F), BL = [[52, 60, 19], [72, 84, 13], [40, 84, 10]].map(function (b) { var p = B.at(b[0], b[1]); return S('circle', { cx: p[0], cy: p[1], r: b[2] * 1.24, fill: 'var(--air)', stroke: '#fff', 'stroke-width': 2.4 }, G); }), p0 = B.at(52, 60), L = K.text(F, 210, 426, '', { size: 18, bold: true, anchor: 'middle' }), DT = []; for (var i = 0; i < 9; i++) DT.push(S('circle', { r: 4, fill: '#9fd4ff', opacity: 0 }, F)); q.show(X.tag(F, p0[0] + 10, p0[1] - 8, 396, 34, '肺大疱 >1 cm', { color: C.blue, size: 15, anchor: 'end' }), 600);
    q.tick = function (t) { var u = pr(t, 3800, 4200), v = pr(t, 4100, 6900); BL.forEach(function (b, k) { b.setAttribute('opacity', k ? 1 - v : 1 - u); if (!k) b.setAttribute('r', (24 + 5 * pr(t, 1500, 3800) + 1.2 * Math.sin(t / 260)).toFixed(1)); }); B.set({ l: .72 * v, shift: -.35 * v }); DT.forEach(function (d, k) { var w = pr(t, 3900 + k * 90, 5600 + k * 90), a = k * .7; d.setAttribute('cx', (p0[0] + 70 * w * Math.cos(a) * .8).toFixed(1)); d.setAttribute('cy', (p0[1] + 120 * w * Math.abs(Math.sin(a))).toFixed(1)); d.setAttribute('opacity', w > 0 && w < 1 ? 1 - w * .5 : 0); }); L.textContent = t < 3800 ? '大疱越来越大' : '大疱破裂：自发性气胸'; L.style.fill = t < 3800 ? C.blue : C.red; };
  }

  /* ---------- 支气管扩张 ---------- */
  function figBronch(F, q) {
    var R = [['正常', C.green, 'M40,74 C120,76 220,84 380,92 L380,102 C220,110 120,118 40,120 Z'], ['柱状扩张', C.amber, 'M40,196 C120,198 220,194 380,196 L380,242 C220,240 120,240 40,242 Z'], ['囊状扩张', C.red, 'M40,322 C70,322 90,330 104,330 C116,300 168,300 178,330 C186,298 246,296 256,328 C266,290 344,288 380,318 L380,372 C344,398 266,396 256,360 C246,392 186,390 178,358 C168,388 116,388 104,358 C90,358 70,366 40,368 Z']], MU = [];
    R.forEach(function (r, i) { var G = S('g', null, F), y = [58, 180, 288][i]; P(G, r[2], 'var(--air)', 'color-mix(in srgb,var(--lung) 70%,var(--blood))', i ? 7 : 4); K.text(G, 40, y, r[0], { size: 16.5, bold: true, color: r[1] }); if (i) { var c = A.clipOf(G, r[2]), M = S('g', { 'clip-path': c }, G); for (var k = 0; k < 12; k++) MU.push([S('circle', { cx: 0, cy: 0, r: 9, fill: '#c9b84a', opacity: .92 }, M), i, k]); } q.show(G, 200 + i * 1200); }); K.text(F, 210, 144, '越往远端越细', { size: 14.5, anchor: 'middle', cls: 't-mut' }); K.text(F, 210, 424, '脓痰积在里面，一翻身就咳', { size: 17, bold: true, anchor: 'middle' });
    q.tick = function (t) { MU.forEach(function (m) { var u = (t / 9000 + m[2] / 12) % 1, y = m[1] === 1 ? 236 : 360 + 14 * Math.sin(u * 12); m[0].setAttribute('cx', (380 - 340 * u).toFixed(1)); m[0].setAttribute('cy', (y - (m[2] % 3) * 7).toFixed(1)); }); };
  }

  /* ---------- 肺结核外科与胸壁结核 ---------- */
  function figTb(F, q) {
    K.text(F, 210, 32, '胸壁结核：哑铃状寒性脓肿', { size: 17, bold: true, anchor: 'middle' }); S('rect', { x: 20, y: 60, width: 380, height: 26, fill: 'var(--skin)' }, F); S('rect', { x: 20, y: 86, width: 380, height: 92, fill: 'color-mix(in srgb,var(--fat) 60%,var(--pan))' }, F); S('rect', { x: 20, y: 178, width: 380, height: 74, fill: 'var(--musc)' }, F); S('rect', { x: 20, y: 252, width: 380, height: 46, fill: 'color-mix(in srgb,var(--fat) 35%,var(--pan))' }, F); S('rect', { x: 20, y: 298, width: 380, height: 7, fill: 'var(--dura)' }, F); S('rect', { x: 20, y: 305, width: 380, height: 60, fill: 'var(--lung)' }, F); [110, 310].forEach(function (x) { S('ellipse', { cx: x, cy: 215, rx: 62, ry: 25, fill: 'var(--bone)', stroke: 'var(--bone-edge)', 'stroke-width': 2 }, F); });
    var AB = P(F, '', '#e8dfa0', '#a8955a', 2.6), N = S('g', { opacity: 0 }, F); P(N, 'M58,18 L178,122', 'none', '#cfd8dd', 5); P(N, 'M40,4 L64,24', 'none', '#e9d9a0', 15); [['皮下', 76, 106], ['肋骨', 96, 220], ['胸膜', 60, 292], ['肺', 60, 342]].forEach(function (l, i) { K.text(F, l[1], l[2], l[0], i === 1 ? { size: 14, bold: true, anchor: 'middle', color: '#2e2204' } : { size: 14, bold: true, anchor: 'middle', cls: 'halo' }); }); q.show(X.tag(F, 150, 100, 26, 402, '穿刺从**脓肿上方**斜着进'.replace(/\*\*/g, '') + '\n垂直刺入会流脓成瘘', { color: C.blue, size: 14.5, anchor: 'start' }), 4600); K.text(F, 210, 454, '不红、不热、不痛，按之有波动', { size: 16, bold: true, anchor: 'middle', color: C.amber });
    q.tick = function (t) { var u = pr(t, 500, 4000), a = 40 + 34 * u, b = 28 + 14 * u; AB.setAttribute('d', 'M' + (210 - a) + ',140 C' + (210 - a) + ',' + (140 - 34 * u - 6) + ' ' + (210 + a) + ',' + (140 - 34 * u - 6) + ' ' + (210 + a) + ',140 C' + (210 + a) + ',172 226,176 224,190 L224,240 C228,250 ' + (210 + b + 14) + ',252 ' + (210 + b + 14) + ',270 C' + (210 + b + 14) + ',296 ' + (210 - b - 14) + ',296 ' + (210 - b - 14) + ',270 C' + (210 - b - 14) + ',252 192,250 196,240 L196,190 C194,176 ' + (210 - a) + ',172 ' + (210 - a) + ',140 Z'); N.setAttribute('opacity', pr(t, 4300, 4800)); };
  }

  /* ---------- 肺癌三种类型 ---------- */
  function drawType(g, q) {
    var W = [['鳞状细胞癌', C.amber, [[27, 100, 15]]], ['腺癌', C.blue, [[74, 156, 11]]], ['小细胞癌', C.red, [[25, 98, 17]]]], EX = [];
    W.forEach(function (w, i) { var x = 20 + i * 310, G = S('g', null, g); S('rect', { x: x, y: 52, width: 300, height: 196, rx: 14, class: 'pc' }, G); K.text(G, x + 16, 82, w[0], { size: 19, bold: true, color: w[1] }); K.text(G, x + 16, 106, ['中心型多', '周围型多', '中心型多'][i], { size: 14.5, bold: true }); var B = A.chest(G, x + 196, 74, .64, { ribs: .16, sides: false }), p = B.at(w[2][0][0], w[2][0][1]), b = blob(G, p[0], p[1], w[2][0][2], .24, 7, TUM, '#fff', i); EX.push([b, p, w[2][0][2], i]); var LN = [[-14, 86], [10, 78], [-6, 60], [18, 44]].map(function (n) { var a = B.at(n[0], n[1]); return S('circle', { cx: a[0], cy: a[1], r: 4.6, fill: C.yellow, stroke: '#7a5a00', 'stroke-width': 1.2 }, G); }); LN.forEach(function (n, k) { q.show(n, [5200, 6400, 2200][i] + k * [700, 500, 350][i]); }); K.text(G, x + 16, 214, ['吸烟，男性', '最常见，年龄较轻', '吸烟，老年男性'][i], { size: 14 }); K.text(G, x + 16, 234, ['可坏死成厚壁空洞', '东亚女性 EGFR 突变多', '神经内分泌起源'][i], { size: 14 }); q.show(G, 200 + i * 900); });
    var gr = K.grid(g, { x: 20, y: 258, cols: [120, 266, 266, 268], rh: 36, hh: 32, size: 15, head: ['', '鳞癌', '腺癌', '小细胞癌'], hcolor: function (c) { return c ? W[c - 1][1] : null; }, rows: [['长得多快', '较慢，病程长', '一般较慢', '很快，恶性程度高'], ['先往哪转', '先淋巴，血行较晚', '瘤小时就可血行和淋巴转移', '很早就淋巴和血行转移'], ['放疗敏感性', '次之', '较差', '最敏感，但很快耐药'], ['主要治疗', '按分期手术为主', '按分期手术，可靶向', '以化放疗为主，仅早期手术']], boldCell: function (r, c) { return r === 2 && c === 3; } }); q.show(gr.g, 3000); [0, 1, 2, 3].forEach(function (k) { q.at(3800 + k * 1300, function () { gr.hlRow(k); }); }); q.at(9000, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 448, 920, '2025.01 原题', '对放射治疗最敏感的肺癌是**小细胞癌**', 6600, { size: 15.5 }); q.show(K.text(g, 20, 512, '分布规律：右肺多于左肺，上叶多于下叶；段支气管开口以近是中心型，以远是周围型', { size: 15, bold: true }), 7600);
    q.tick = function (t) { EX.forEach(function (e) { var k = [.72, .72, .5][e[3]] + [.28, .22, .62][e[3]] * pr(t, 800, [9000, 9000, 6000][e[3]]); e[0].setAttribute('d', blobD(e[1][0], e[1][1], e[2] * k, .24, 7, e[3])); }); };
  }

  /* ---------- 肺癌压迫 ---------- */
  function drawSign(g, q) {
    S('rect', { x: 20, y: 52, width: 312, height: 330, rx: 14, class: 'pc' }, g); var B = A.chest(g, 176, 74, 1.02, { ribs: .16, sides: false }), TL = [['喉返神经', '声音嘶哑（声带麻痹）', C.amber, 18, 82], ['膈神经', '同侧膈肌麻痹、抬高', C.green, 40, 136], ['上腔静脉', '面颈、上肢静脉怒张和水肿', C.blue, -20, 76], ['颈交感神经', '**Horner 综合征**', C.red, -50, 44], ['臂丛、锁骨下血管', '肩臂痛、上肢水肿', C.orange, -62, 40], ['胸膜、胸壁', '血性胸腔积液、持续胸痛', C.purple, -84, 150], ['食管', '吞咽困难', C.teal, 6, 112]], ROW = [], cur = -1, user = false, BL = blob(g, 0, 0, 1, .2, 7, TUM, '#fff', 1), LN = S('line', { stroke: '#fff', 'stroke-width': 2 }, g), LB = K.text(g, 176, 374, '', { size: 15.5, bold: true, anchor: 'middle' });
    P(g, 'M' + B.at(-20, 30).join(',') + ' L' + B.at(-20, 104).join(','), 'none', 'var(--vein)', 8, { opacity: .8 }); g.appendChild(BL); K.text(g, 344, 76, '压到谁，就出什么症状', { size: 17, bold: true });
    TL.forEach(function (d, i) { var y = 88 + i * 42, G = S('g', { cursor: 'pointer' }, g), r = S('rect', { x: 344, y: y, width: 320, height: 37, rx: 9, 'stroke-width': 1.6 }, G); K.text(G, 356, y + 24, d[0], { size: 15, bold: true, color: d[2] }); X.rich(G, 486, y + 24, d[1], { size: 14, width: 176 }); ROW.push(r); G.addEventListener('click', function () { user = true; show(i); }); });
    function show(i) { cur = i; ROW.forEach(function (r, k) { r.setAttribute('fill', k === i ? K.mix(TL[k][2], 30) : 'var(--pan)'); r.setAttribute('stroke', k === i ? TL[k][2] : 'var(--line)'); }); var p = B.at(TL[i][3], TL[i][4]); BL.setAttribute('d', blobD(p[0], p[1], 17, .22, 7, i)); LB.textContent = '压迫' + TL[i][0]; LB.style.fill = TL[i][2]; B.set({ blood: i === 5 ? .35 : 0 }); }
    // Horner 面容
    S('rect', { x: 676, y: 52, width: 264, height: 330, rx: 14, class: 'pc' }, g); K.text(g, 808, 80, 'Horner 综合征', { size: 18, bold: true, anchor: 'middle', color: C.red }); P(g, 'M736,150 C736,96 880,96 880,150 C880,220 856,262 808,262 C760,262 736,220 736,150 Z', 'var(--skin)', 'var(--skin-edge)', 2.4); P(g, 'M808,160 L801,200 L814,202 M786,230 Q808,240 830,230', 'none', '#7a4a3a', 2.6); [[774, 1], [842, 0]].forEach(function (e) { var x = e[0], h = e[1]; S('ellipse', { cx: x, cy: 158 + (h ? 3 : 0), rx: 20, ry: h ? 5.5 : 11, fill: '#fff' }, g); S('circle', { cx: x, cy: 158 + (h ? 3 : 0), r: h ? 5 : 8, fill: '#6b4a2a' }, g); S('circle', { cx: x, cy: 158 + (h ? 3 : 0), r: h ? 1.8 : 4.6, fill: '#111' }, g); P(g, 'M' + (x - 22) + ',' + (h ? 158 : 152) + ' Q' + x + ',' + (h ? 152 : 140) + ' ' + (x + 22) + ',' + (h ? 158 : 152), 'none', '#5f3a2a', 5); }); for (var k = 0; k < 6; k++) P(g, 'M' + (852 + (k * 7) % 22) + ',' + (120 + k * 20) + ' q-4,7 0,9 q4,-2 0,-9 Z', '#8fd0ff'); ['瞳孔**缩小**', '上睑**下垂**', '眼球**内陷**', '同侧面部**无汗**'].forEach(function (s, i) { var G = S('g', null, g); X.rich(G, 692 + (i % 2) * 124, 300 + Math.floor(i / 2) * 32, '• ' + s, { size: 15.5, width: 130 }); q.show(G, 2600 + i * 600); }); K.text(g, 808, 368, '（患侧，画面左边那只眼）', { size: 13, anchor: 'middle', cls: 't-mut' });
    X.row(g, q, { x: 20, y: 394, w: 920, h: 132, fill: true, t0: 5000, step: 900, cards: [['2025.01 选择', ['肺癌发生 Horner：肿瘤压迫**颈交感神经**（肺上沟瘤）'], C.red], ['最常见症状', ['**咳嗽**，刺激性；痰中带血丝；大咯血少见', '大量恶臭痰是**肺脓肿**，不是肺癌'], C.amber], ['远处转移', ['**骨、脑、肝、肾上腺**'], C.purple], ['副瘤综合征', ['杵状指、骨关节痛、库欣、Lambert-Eaton、男性乳腺增大'], C.blue]] });
    show(3); q.tick = function (t) { if (user) return; var i = [3, 0, 2, 1, 5, 6, 3][Math.floor(t / 1650) % 7]; if (i !== cur) show(i); };
  }

  /* ---------- 肺部结节鉴别 ---------- */
  function drawDx(g, q) {
    var W = [['周围型肺癌', C.red], ['肺结核球', C.amber], ['肺脓肿', C.blue]];
    W.forEach(function (w, i) { var x = 20 + i * 310, G = S('g', null, g), k, cx = x + 150, cy = 158; S('rect', { x: x, y: 52, width: 300, height: 186, rx: 14, class: 'pc' }, G); K.text(G, x + 16, 80, w[0], { size: 18, bold: true, color: w[1] }); var cp = A.clipOf(G, 'M' + (x + 12) + ',92 h276 v134 h-276 Z'), I = S('g', { 'clip-path': cp }, G); S('rect', { x: x + 12, y: 92, width: 276, height: 134, fill: 'var(--scr)' }, I); for (k = 0; k < 9; k++) P(I, 'M' + (x + 12) + ',' + (120 + k * 12) + ' C' + (x + 80) + ',' + (100 + k * 14) + ' ' + (x + 180) + ',' + (130 + k * 8) + ' ' + (x + 288) + ',' + (96 + k * 16), 'none', '#454c52', 1.4); P(I, 'M' + (x + 272) + ',92 C' + (x + 262) + ',130 ' + (x + 262) + ',190 ' + (x + 276) + ',226 L' + (x + 288) + ',226 V92 Z', '#c9ced2');
      if (i === 0) { for (k = 0; k < 18; k++) P(I, 'M' + cx + ',' + cy + ' L' + (cx + 52 * Math.cos(k * .349)) + ',' + (cy + 46 * Math.sin(k * .349)), 'none', '#aeb4b9', 1.8); P(I, 'M' + (cx + 30) + ',' + cy + ' L' + (x + 262) + ',150 M' + (cx + 30) + ',' + cy + ' L' + (x + 262) + ',172', 'none', '#aeb4b9', 2.2); blob(I, cx, cy, 36, .16, 5, '#d5dade', null, 1); blob(I, cx + 11, cy - 8, 12, .3, 6, 'var(--scr)', null, 2); }
      if (i === 1) { S('circle', { cx: cx, cy: cy, r: 32, fill: '#c3c9ce' }, I); [[-10, -8, 6], [8, 6, 5], [2, -16, 4], [-8, 12, 4.5]].forEach(function (d) { S('circle', { cx: cx + d[0], cy: cy + d[1], r: d[2], fill: '#fff' }, I); }); [[-66, -20], [-58, 14], [62, -26], [54, 26], [-74, 34]].forEach(function (d) { S('circle', { cx: cx + d[0], cy: cy + d[1], r: 5, fill: '#9aa1a6' }, I); }); }
      if (i === 2) { S('circle', { cx: cx, cy: cy, r: 50, fill: '#5b636a', opacity: .8 }, I); S('circle', { cx: cx, cy: cy, r: 38, fill: 'var(--scr)', stroke: '#d5dade', 'stroke-width': 6 }, I); P(I, 'M' + (cx - 35) + ',' + (cy + 8) + ' H' + (cx + 35) + ' A36,36 0 0 1 ' + (cx - 35) + ',' + (cy + 8) + ' Z', '#d5dade'); }
      q.show(G, 200 + i * 900); });
    var gr = K.grid(g, { x: 20, y: 248, cols: [100, 272, 274, 274], rh: 32, hh: 30, size: 14.5, head: ['', '肺癌', '结核球', '肺脓肿'], hcolor: function (c) { return c ? W[c - 1][1] : null; }, rows: [['人', '40 岁以上，常吸烟', '青年，病程长', '急性感染中毒症状，脓痰多'], ['边缘', '分叶、毛刺、胸膜凹陷', '较光整，有钙化点', '周围有炎症改变'], ['空洞', '偏心，厚壁，内壁不规则', '稀疏透光区', '薄壁，内壁光滑，有液平'], ['位置', '上叶多', '上叶尖后段、下叶背段；有散在灶', '不定']], boldCell: function (r, c) { return r === 2; } }); q.show(gr.g, 3000);
    X.row(g, q, { x: 20, y: 416, w: 920, h: 110, fill: true, t0: 4400, step: 900, cards: [['筛查', ['**低剂量 CT** 是最有效的手段'], C.green], ['中心型', ['痰细胞学连查 **3 次以上**；**支气管镜**常规做'], C.amber], ['周围型', ['CT 引导**经胸壁穿刺**；胸腔镜'], C.red], ['纵隔淋巴结', ['**EBUS-TBNA**、纵隔镜；骨扫描查骨转移'], C.purple]] });
  }

  /* ---------- 肺癌 TNM ---------- */
  function lstage(t, n, m) { if (m === 3) return ['ⅣB', C.red]; if (m) return ['ⅣA', C.red]; var a = t < 5; if (n === 3) return [a ? 'ⅢB' : 'ⅢC', C.orange]; if (n === 2) return [a ? 'ⅢA' : 'ⅢB', C.orange]; if (n === 1) return a ? ['ⅡB', C.amber] : ['ⅢA', C.orange]; return t < 3 ? ['ⅠA', C.green] : t === 3 ? ['ⅠB', C.green] : t === 4 ? ['ⅡA', C.amber] : t === 5 ? ['ⅡB', C.amber] : ['ⅢA', C.orange]; }
  function drawTnm(g, q) {
    var st = { t: 3, n: 0, m: 0, user: false }, COL = [['T 肿瘤', C.red, 300, ['T1a ≤1 cm', 'T1b >1，≤2 cm', 'T1c >2，≤3 cm', 'T2a >3，≤4 cm', 'T2b >4，≤5 cm', 'T3 >5，≤7 cm；胸壁、膈神经', 'T4 >7 cm；大血管、隆突、喉返神经']], ['N 淋巴结', C.blue, 206, ['N0 没有', 'N1 同侧肺门、肺内', 'N2 同侧纵隔、隆突下', 'N3 对侧，或锁骨上']], ['M 转移', C.purple, 176, ['M0 没有', 'M1a 胸膜播散', 'M1b 单器官单发', 'M1c 多发']]], CE = [], L = {}, x0 = 20, KEY = ['t', 'n', 'm'];
    COL.forEach(function (c, i) { var x = x0, w = c[2]; x0 += w + 10; S('rect', { x: x, y: 52, width: w, height: 310, rx: 14, class: 'pc' }, g); K.text(g, x + w / 2, 80, c[0], { size: 17.5, bold: true, anchor: 'middle', color: c[1] }); CE.push(c[3].map(function (s, k) { var G = S('g', { cursor: 'pointer' }, g), r = S('rect', { x: x + 8, y: 92 + k * 38, width: w - 16, height: 33, rx: 9, 'stroke-width': 1.6 }, G), sp = s.split(' '); K.text(G, x + 16, 114 + k * 38, sp[0], { size: 15.5, bold: true, color: c[1] }); K.text(G, x + 54, 114 + k * 38, sp.slice(1).join(' '), { size: 13, bold: true }); G.addEventListener('click', function () { st.user = true; st[KEY[i]] = k; show(); }); return r; })); });
    S('rect', { x: x0, y: 52, width: 940 - x0, height: 310, rx: 14, class: 'pc' }, g); var mx = (x0 + 940) / 2; L.a = K.text(g, mx, 100, '', { size: 20, bold: true, anchor: 'middle' }); L.s = K.text(g, mx, 188, '', { size: 58, bold: true, anchor: 'middle' }); L.t = K.text(g, mx, 236, '', { size: 16, bold: true, anchor: 'middle' }); L.u = K.text(g, mx, 262, '', { size: 14, anchor: 'middle' }); K.text(g, mx, 336, '点格子自己组合', { size: 13.5, anchor: 'middle', cls: 't-mut' });
    var TN = ['T1a', 'T1b', 'T1c', 'T2a', 'T2b', 'T3', 'T4'], MN = ['M0', 'M1a', 'M1b', 'M1c'], TX = { 'ⅠA': ['手术', '肺叶切除加淋巴结清扫'], 'ⅠB': ['手术 ± 术后化疗', ''], 'ⅡA': ['手术 + 术后化疗', ''], 'ⅡB': ['手术 + 术后化疗', ''], 'ⅢA': ['多学科综合治疗', '新辅助后手术，或同步放化疗'], 'ⅢB': ['同步放化疗为主', '部分新辅助后可手术'], 'ⅢC': ['综合治疗', '靶向、化疗或免疫'], 'ⅣA': ['综合治疗', '靶向、化疗或免疫'], 'ⅣB': ['综合治疗', '靶向、化疗或免疫'] };
    function show() { var s = lstage(st.t, st.n, st.m); COL.forEach(function (c, i) { CE[i].forEach(function (r, k) { var on = k === st[KEY[i]]; r.setAttribute('fill', on ? K.mix(c[1], 34) : 'var(--pan)'); r.setAttribute('stroke', on ? c[1] : 'var(--line)'); }); }); L.a.textContent = TN[st.t] + ' N' + st.n + ' ' + MN[st.m]; L.s.textContent = s[0]; L.s.style.fill = s[1]; L.t.textContent = TX[s[0]][0]; L.u.textContent = TX[s[0]][1]; }
    show(); X.row(g, q, { x: 20, y: 374, w: 920, h: 152, fill: true, t0: 2600, step: 1300, cards: [['T：记 3、5、7', ['**T1 ≤3**，**T2 ≤5**，**T3 ≤7**，**T4 >7 cm**', '侵及主支气管、脏层胸膜，或阻塞性肺不张也是 **T2**'], C.red], ['N：看在哪一侧', ['同侧肺门 N1，**同侧纵隔 N2**，对侧或锁骨上 **N3**'], C.blue], ['同肺另有癌结节', ['同一肺叶：T3；同侧不同肺叶：T4', '对侧肺叶是远处转移'], C.purple]] });
    var EX = [[3, 0, 0], [1, 0, 0], [4, 1, 0], [2, 2, 0], [6, 0, 0], [3, 0, 2]], last = -1; q.tick = function (t) { if (st.user) return; var k = Math.floor(t / 1750) % EX.length; if (k === last) return; last = k; st.t = EX[k][0]; st.n = EX[k][1]; st.m = EX[k][2]; show(); };
  }

  /* ---------- 肺癌手术 ---------- */
  function drawTx(g, q) {
    var W = [['楔形切除', C.green, '极早期或耐受差'], ['肺段切除', C.teal, '极早期或耐受差'], ['肺叶切除', C.red, '首选，加淋巴结清扫'], ['一侧全肺', C.purple, '扩大切除，风险高']], LP = 'M21,42 C51,34 75,55 87,105 C95,146 98,180 95,220 C77,197 52,192 29,205 C32,184 34,164 26,146 C20,120 20,90 21,42 Z', CT = ['M60,40 L92,78 L70,92 Z', 'M21,38 L60,34 L84,84 L46,96 L22,78 Z', 'M14,30 L110,30 L110,170 L92,182 C72,150 48,124 18,98 Z', 'M10,28 H112 V232 H10 Z'];
    W.forEach(function (w, i) { var x = 20 + i * 138, G = S('g', null, g); S('rect', { x: x, y: 52, width: 130, height: 214, rx: 14, class: 'pc' }, G); K.text(G, x + 65, 78, w[0], { size: 16.5, bold: true, anchor: 'middle', color: w[1] }); var U = S('g', { transform: 'translate(' + (x + 20) + ',64) scale(.76)' }, G); P(U, LP, 'var(--lung)', 'var(--lung-edge)', 2); P(U, 'M92,180 C72,150 48,124 22,100', 'none', 'var(--lung-edge)', 1.6); P(U, 'M8,96 L38,108 M8,96 L52,90 M26,100 L48,146', 'none', 'var(--mut)', 4); var c = A.clipOf(U, LP), Z = S('g', { 'clip-path': c, opacity: 0 }, U); P(Z, CT[i], w[1], '#fff', 3, { 'fill-opacity': .75 }); blob(U, 66, 66, 9, .25, 7, TUM, '#fff', 1); q.show(Z, 1200 + i * 700); K.text(G, x + 65, 256, w[2], { size: 12.5, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 400); });
    var gr = K.grid(g, { x: 580, y: 52, cols: [70, 290], rh: 36, hh: 32, size: 14.5, head: ['分期', '非小细胞肺癌怎么治'], rows: [['ⅠA', '手术'], ['ⅠB', '手术 ± 术后化疗'], ['Ⅱ', '手术 + 术后化疗'], ['ⅢA', '新辅助后手术，或同步放化疗'], ['ⅢB', '同步放化疗，部分可手术'], ['ⅢC、Ⅳ', '靶向、化疗、免疫']], color: function (r, c) { return c === 0 ? [C.green, C.green, C.amber, C.orange, C.orange, C.red][r] : null; } }); q.show(gr.g, 3000); [0, 1, 2, 3, 4, 5].forEach(function (k) { q.at(3800 + k * 800, function () { gr.hlRow(k); }); }); q.at(9000, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 312, w: 920, h: 214, fill: true, t0: 4400, step: 1000, cards: [['手术适应证', ['Ⅰ、Ⅱ期和部分选择的 **ⅢA–ⅢB 期**', '心、肺功能能耐受'], C.green], ['2025.01 选择', ['问“手术禁忌证**错误**的是”', '答案：部分有**单发脑转移**的Ⅳ期非小细胞肺癌（可以考虑手术）'], C.red], ['小细胞癌', ['以非手术为主', '只有 **T1–2N0M0** 适合手术', '放疗最敏感，鳞癌次之'], C.amber], ['药物', ['化疗：**含铂两药**，术后一般 4 周期', '靶向：**EGFR**、ALK', '免疫：PD-1、PD-L1 单抗'], C.purple]] });
  }

  /* ---------- 食管分段 ---------- */
  function figEso(F, q) {
    function Y(c) { return 64 + (c - 15) * 12.4; } var SG = [[15, 20, '颈段', C.blue], [20, 25, '胸上段', C.teal], [25, 30, '胸中段', C.red], [30, 40, '胸下段', C.amber], [40, 42, '腹段', C.purple]], x = 196;
    P(F, 'M' + (x - 13) + ',30 V' + Y(42) + ' M' + (x + 13) + ',30 V' + Y(42), 'none', 'var(--mut)', 2); P(F, 'M' + (x - 13) + ',' + Y(42) + ' C' + (x - 40) + ',' + (Y(42) + 16) + ' ' + (x - 70) + ',' + (Y(42) + 30) + ' ' + (x - 60) + ',462 H' + (x + 60) + ' C' + (x + 92) + ',430 ' + (x + 80) + ',' + (Y(42) - 20) + ' ' + (x + 48) + ',' + (Y(42) - 22) + ' C' + (x + 28) + ',' + (Y(42) - 22) + ' ' + (x + 22) + ',' + (Y(42) - 4) + ' ' + (x + 13) + ',' + Y(42) + ' Z', 'color-mix(in srgb,var(--musc) 45%,var(--pan))', 'var(--musc-edge)', 2); K.text(F, x + 10, 440, '胃', { size: 15, bold: true, anchor: 'middle', cls: 'halo' });
    P(F, 'M' + (x + 20) + ',' + Y(23) + ' C' + (x + 74) + ',' + (Y(23) - 34) + ' ' + (x + 84) + ',' + Y(26) + ' ' + (x + 42) + ',' + Y(27), 'none', 'color-mix(in srgb,var(--blood) 70%,var(--pan))', 13, { opacity: .7 });
    SG.forEach(function (s, i) { var y1 = Y(s[0]), y2 = Y(s[1]), G = S('g', null, F); S('rect', { x: x - 12, y: y1, width: 24, height: y2 - y1, fill: K.mix(s[3], 62) }, G); K.text(G, i === 4 ? 298 : 268, (y1 + y2) / 2 + 6, s[2], { size: i === 2 ? 20 : 16, bold: true, color: s[3], cls: 'halo' }); q.show(G, 300 + i * 700); });
    [[20, '胸骨切迹'], [25, '奇静脉弓下缘'], [30, '下肺静脉下缘'], [40, '食管裂孔上缘'], [42, '胃食管交界']].forEach(function (l, i) { var y = Y(l[0]), G = S('g', null, F); P(G, 'M' + (x - 13) + ',' + y + ' H150', 'none', 'var(--mut)', 1.4, { 'stroke-dasharray': '4 3' }); K.text(G, 146, y + (i === 4 ? 14 : 5), l[1], { size: 13.5, anchor: 'end', cls: 'halo' }); K.text(G, 26, y + (i === 4 ? 14 : 5), l[0] + '', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(G, 500 + i * 700); }); K.text(F, 14, 40, '距门齿 cm', { size: 13, bold: true, color: C.acc }); K.text(F, 14, 58, '环状软骨水平起', { size: 12.5, cls: 't-mut' });
    var tm = blob(F, x, Y(27.5), 19, .25, 7, TUM, '#fff', 1); q.show(tm, 4300); q.show(K.text(F, 268, Y(27.5) + 26, '最多见', { size: 14.5, bold: true, color: C.red, cls: 'halo' }), 4300); q.tick = function (t) { tm.setAttribute('d', blobD(x, Y(27.5), 18 + 2 * Math.sin(t / 420), .25, 7, 1)); };
  }

  /* ---------- 四张钡餐 ---------- */
  function drawBarium(g, q) {
    var W = [['早期食管癌', C.amber, '黏膜中断、局限性管壁僵硬'], ['中晚期食管癌', C.red, '不规则狭窄、充盈缺损'], ['贲门失弛缓症', C.blue, '下端光滑，像鸟嘴'], ['食管平滑肌瘤', C.green, '半月状压迹，黏膜完整']], FL = [], PT = ['M-15,0 C-16,40 -15,70 -13,86 L-13,132 C-15,150 -16,170 -14,214 H14 C16,170 16,150 14,136 L20,128 L14,118 L14,86 C16,60 16,30 15,0 Z', 'M-24,0 C-26,50 -26,72 -22,86 L-7,96 L-11,106 L-3,118 L-9,130 L-4,140 L-14,152 C-16,170 -16,190 -14,214 H14 C16,190 16,170 13,152 L4,142 L8,130 L2,118 L9,106 L4,96 L22,84 C26,70 25,40 24,0 Z', 'M-34,0 C-42,60 -42,110 -34,146 C-24,176 -7,180 -4,196 L-4,214 H4 L4,196 C7,180 24,176 34,146 C42,110 42,60 34,0 Z', 'M-15,0 C-16,50 -16,90 -16,214 H16 C16,180 16,160 14,152 C-4,140 -6,96 14,82 C16,60 16,30 15,0 Z'];
    W.forEach(function (w, i) { var x = 20 + i * 233, cx = x + 110, G = S('g', null, g); S('rect', { x: x, y: 52, width: 221, height: 290, rx: 14, class: 'pc' }, G); K.text(G, cx, 78, w[0], { size: 17, bold: true, anchor: 'middle', color: w[1] }); S('rect', { x: x + 12, y: 88, width: 197, height: 214, fill: 'var(--scr)' }, G); var U = S('g', { transform: 'translate(' + cx + ',88)' }, G), c = A.clipOf(U, PT[i]); P(U, PT[i], '#dfe3e6', '#fff', 1); var M = S('g', { 'clip-path': c }, U); for (var k = 0; k < 9; k++) FL.push([S('ellipse', { rx: 34, ry: 5, fill: '#aeb6bc', opacity: .75 }, M), i, k]); if (i === 0) { P(U, 'M-7,0 V84 M0,0 V80 M7,0 V84 M-7,140 V214 M0,146 V214 M7,142 V214', 'none', '#59626a', 1.6); S('ellipse', { cx: -9, cy: 108, rx: 6, ry: 9, fill: 'var(--scr)' }, U); } if (i === 3) { P(U, 'M15,82 C48,86 48,148 15,152', 'none', '#7d868d', 3); K.text(U, 40, 122, '瘤', { size: 13, bold: true, anchor: 'middle' }).setAttribute('fill', '#dfe3e6'); } K.text(G, cx, 326, w[2], { size: 14.5, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 900); });
    var gr = K.grid(g, { x: 20, y: 352, cols: [96, 206, 206, 206, 206], rh: 34, hh: 0.1, size: 14, head: ['', '', '', '', ''], rows: [['吞咽困难', '偶有哽噎、异物感', '进行性：干 → 半流 → 水', '间断性，冷食易诱发', '瘤大才有'], ['年龄', '40 岁以上', '60–64 岁最高', '20–50 岁', '—'], ['确诊', '胃镜加活检', '胃镜加活检', '食管测压', '造影、镜检；**切勿活检**'.replace(/\*\*/g, '')], ['治疗', '内镜切除或手术', '手术为主的综合', '扩张；Heller 手术', '胸腔镜切除']], boldCell: function (r, c) { return r === 2 && c === 4 || r === 0 && c === 2; }, color: function (r, c) { return r === 2 && c === 4 ? C.red : null; } }); q.show(gr.g, 4000); [0, 1, 2, 3].forEach(function (k) { q.at(4800 + k * 1100, function () { gr.hlRow(k); }); }); q.at(9300, function () { gr.hlRow(-1); });
    q.show(K.text(g, 20, 512, '2025 原题：早期食管癌的 X 线表现选“局限性管壁僵硬”。平滑肌瘤活检会弄破黏膜，给摘除造成麻烦。', { size: 14.5, bold: true }), 7600);
    q.tick = function (t) { FL.forEach(function (f) { var u = (t / [2600, 5200, 9000, 2600][f[1]] + f[2] / 9) % 1; f[0].setAttribute('cy', (214 * u).toFixed(1)); }); };
  }

  /* ---------- 食管癌治疗 ---------- */
  function figEsoTx(F, q) {
    P(F, 'M176,14 C176,52 160,60 96,74 C62,84 56,110 58,150 L74,440 H346 L362,150 C364,110 358,84 324,74 C260,60 244,52 244,14 Z', 'var(--skin)', 'var(--skin-edge)', 2, { opacity: .55 }); P(F, 'M214,170 C262,130 286,176 250,206 L250,420', 'none', 'color-mix(in srgb,var(--blood) 75%,var(--pan))', 17, { opacity: .8 }); K.text(F, 296, 168, '主动脉弓', { size: 13.5, bold: true, cls: 'halo' }); P(F, 'M70,346 C130,318 290,318 350,346', 'none', 'var(--musc-edge)', 5); K.text(F, 88, 334, '膈肌', { size: 13.5, bold: true, cls: 'halo' });
    var E1 = P(F, '', 'none', '#d58a8a', 17, { 'stroke-linecap': 'butt' }), ST = P(F, '', 'color-mix(in srgb,var(--musc) 40%,var(--fat))', 'var(--musc-edge)', 2.4), TU = blob(F, 210, 0, 16, .25, 7, TUM, '#fff', 1), AN = S('g', null, F); S('line', { x1: 186, x2: 234, y1: 0, y2: 0, stroke: C.green, 'stroke-width': 5, 'stroke-dasharray': '6 3' }, AN); K.text(AN, 174, 6, '吻合口', { size: 14.5, bold: true, anchor: 'end', color: C.green, cls: 'halo' }); var L = K.text(F, 210, 464, '', { size: 16.5, bold: true, anchor: 'middle' });
    q.tick = function (t) { var ph = t < 5000 ? 0 : 1, u = t - ph * 5000, up = pr(u, 1600, 3400), top = ph ? 62 : 150, ty = ph ? 232 : 300, cut = pr(u, 900, 1500), y = 392 - (392 - top) * up; TU.setAttribute('d', blobD(210, ty, 15, .25, 7, 1)); TU.setAttribute('opacity', 1 - cut); E1.setAttribute('d', 'M210,20 V' + (cut > .5 ? top : 372)); ST.setAttribute('d', 'M198,' + y.toFixed(1) + ' H222 L' + (222 + 14 * (1 - up)) + ',' + (y + 60).toFixed(1) + ' C' + (250 + 40 * (1 - up)) + ',390 ' + (270 + 30 * (1 - up)) + ',420 220,428 C160,434 178,392 ' + (198 - 6 * (1 - up)) + ',' + (y + 60).toFixed(1) + ' Z'); AN.setAttribute('transform', 'translate(0,' + top + ')'); AN.setAttribute('opacity', pr(u, 3300, 3700)); L.textContent = ph ? '中段、上段癌：颈部吻合' : '下段癌：主动脉弓上吻合'; L.style.fill = ph ? C.purple : C.blue; };
  }

  /* ---------- 贲门失弛缓 ---------- */
  function figAcha(F, q) {
    var W = P(F, '', 'var(--scr)', 'var(--musc)', 11), FD = [], cut = P(F, 'M196,300 V384', 'none', C.green, 6, { 'stroke-linecap': 'round', opacity: 0 }), L = K.text(F, 210, 448, '', { size: 17.5, bold: true, anchor: 'middle' }), i; for (i = 0; i < 26; i++) FD.push(S('circle', { r: 7, fill: ['#e2b45a', '#d9824a', '#8fbf6a'][i % 3] }, F)); q.show(X.tag(F, 214, 344, 404, 372, '下括约肌不松弛', { color: C.red, size: 15, anchor: 'end' }), 900); q.show(X.tag(F, 262, 190, 404, 88, '体部无蠕动\n扩张', { color: C.amber, size: 15, anchor: 'end' }), 2000);
    q.tick = function (t) { var d = 26 + 34 * pr(t, 300, 4200) - 18 * pr(t, 7200, 9000), o = 3 + 15 * pr(t, 6000, 6900), c = 210; W.setAttribute('d', 'M' + (c - 20) + ',30 C' + (c - d) + ',90 ' + (c - d - 6) + ',240 ' + (c - 20) + ',296 C' + (c - o - 2) + ',318 ' + (c - o) + ',330 ' + (c - o) + ',384 L' + (c - 60) + ',420 M' + (c + 20) + ',30 C' + (c + d) + ',90 ' + (c + d + 6) + ',240 ' + (c + 20) + ',296 C' + (c + o + 2) + ',318 ' + (c + o) + ',330 ' + (c + o) + ',384 L' + (c + 60) + ',420'); W.setAttribute('fill', 'none'); cut.setAttribute('opacity', pr(t, 5400, 5900)); cut.setAttribute('d', 'M' + (c - o - 4) + ',300 V384'); FD.forEach(function (f, k) { var a = pr(t, 200 + k * 130, 1200 + k * 130), col = k % 4, row = Math.floor(k / 4), yy = 282 - row * 26, xx = c + (col - 1.5) * Math.min(18, d * .42), out = pr(t, 6600 + k * 110, 7700 + k * 110); f.setAttribute('cx', (out > 0 ? xx + (c + (k % 3 - 1) * 5 - xx) * Math.min(1, out * 2) : xx).toFixed(1)); f.setAttribute('cy', (a < 1 ? 20 + (yy - 20) * a : yy + 150 * out).toFixed(1)); f.setAttribute('opacity', out > .92 ? 0 : a > 0 ? 1 : 0); }); L.textContent = t < 5400 ? '食物卡在上面，食管越撑越大' : 'Heller 手术：切开贲门肌层'; L.style.fill = t < 5400 ? C.red : C.green; };
  }

  /* ---------- 食管灼伤 ---------- */
  function figCaustic(F, q) {
    var Y = [['黏膜', 74, 40, '#d98a8a'], ['黏膜下层', 114, 34, 'color-mix(in srgb,var(--fat) 60%,var(--pan))'], ['肌层', 148, 60, 'var(--musc)'], ['外膜', 208, 22, 'color-mix(in srgb,var(--bone) 60%,var(--pan))']]; Y.forEach(function (l) { S('rect', { x: 20, y: l[1], width: 380, height: l[2], fill: l[3] }, F); K.text(F, 392, l[1] + l[2] / 2 + 5, l[0], l[0] === '黏膜' ? { size: 13.5, bold: true, anchor: 'end', color: '#2e1206' } : { size: 13.5, bold: true, anchor: 'end', cls: 'halo' }); }); var D = [['Ⅰ度', C.amber, 44, 104], ['Ⅱ度', C.orange, 140, 190], ['Ⅲ度', C.red, 236, 236]].map(function (d, i) { var p = P(F, '', '#3a1410', d[1], 2.4, { opacity: .86 }); K.text(F, d[2] + 36, 62, d[0], { size: 16.5, bold: true, anchor: 'middle', color: d[1] }); return [p, d[2], d[3], i]; });
    K.text(F, 20, 36, '灼伤到哪一层', { size: 16, bold: true }); var TM = [['头几天', '水肿坏死，梗阻', C.amber], ['1–2 周起', '坏死脱落，**壁最薄**', C.red], ['之后', '瘢痕狭窄，渐重', C.purple]]; K.text(F, 20, 272, '伤后三个阶段', { size: 16, bold: true }); TM.forEach(function (s, i) { var x = 20 + i * 128, G = S('g', null, F); S('rect', { x: x, y: 284, width: 122, height: 98, rx: 11, fill: K.mix(s[2], 12), stroke: K.mix(s[2], 60), 'stroke-width': 1.6 }, G); K.text(G, x + 61, 310, s[0], { size: 16, bold: true, anchor: 'middle', color: s[2] }); X.rich(G, x + 61, 336, s[1], { size: 14, width: 108, anchor: 'middle' }); q.show(G, 2400 + i * 900); }); K.text(F, 210, 414, '壁最薄约持续 3–4 周，此时不要扩张', { size: 15.5, bold: true, anchor: 'middle', color: C.red }); K.text(F, 210, 444, '碱：溶解性坏死，更深；酸：凝固性坏死', { size: 14.5, anchor: 'middle' });
    q.tick = function (t) { D.forEach(function (d) { var u = pr(t, 300 + d[3] * 600, 2200 + d[3] * 900), y = 74 + (d[2] - 74) * u; d[0].setAttribute('d', 'M' + d[1] + ',74 H' + (d[1] + 72) + ' C' + (d[1] + 68) + ',' + y + ' ' + (d[1] + 4) + ',' + y + ' ' + d[1] + ',74 Z'); }); };
  }

  X.page({
    title: '肺胸膜与食管疾病图解', sub: '第二十八至三十章：脓胸、肺大疱、支气管扩张、肺癌、食管癌、贲门失弛缓。2026.01 考了 3 道选择，2025.01 考了 5 道',
    items: [
      { id: 'empy', name: '脓胸的三期', short: '脓胸三期', group: '胸膜', ref: '265–266', tourMs: 12200, draw: drawEmpy, title: '脓胸三期：清水、豆腐渣、硬壳', cap: '1、2 期是急性脓胸，3 期是慢性；2 期积液 pH <7.2、糖 <2.2', cards: [['病原', ['葡萄球菌（含耐药金葡菌）明显增多，尤其病儿；肺炎球菌、链球菌减少；厌氧菌引起腐败性脓胸'], C.red], ['慢性脓胸的原因', ['急性期没及时治；引流太迟、拔管太早、管太细、位置不当；异物；支气管瘘、食管瘘；结核、真菌'], C.purple]], key: '急性拖成慢性，多半是引流没做好' },
      { id: 'empytx', name: '脓胸的治疗', short: '脓胸治疗', group: '胸膜', ref: '266–267', exam: ['2026.01 选择'], fig: figEmpyTx, title: '急性靠引流，慢性靠手术', cap: '纤维板剥脱让肺重新张开；胸廓成形让胸壁塌下去', cards: [
        ['急性：两条原则', ['控制感染，按药敏选抗生素', '**彻底排净脓液**，促使肺复张'], C.red],
        ['该放闭式引流了', ['脓稠抽不出、量不减少、症状不好转', '有大量气体，疑**气管食管瘘**或腐败性脓胸', '多房：**经肋床插管**，打通分隔'], C.amber],
        ['慢性：三种手术', ['**胸膜纤维板剥脱术**：主要方法之一', '**胸廓成形术**：切肋骨，胸壁内陷填死腔', '**胸膜肺切除术**：合并肺内严重病变'], C.purple],
        ['2026.01 考过', ['胸廓成形术使胸廓**塌陷**、**创伤大**，现已很少用'], C.green]], ans: ['控制原发感染，根据致病菌对药物的敏感性选用有效抗生素', '彻底排净脓液，促使肺组织尽快复张：胸腔穿刺抽脓、胸腔闭式引流', '慢性脓胸：手术消灭致病原因和脓腔，使受压的肺复张；胸膜纤维板剥脱术、胸廓成形术、胸膜肺切除术'], key: '剥脱术的前提：肺还能张开', warn: '2026.01 回忆版：术后脓胸行胸廓成形术，“错误的是”选“预后好”一类；选项原文没有找到。' },
      { id: 'bulla', name: '肺大疱与自发性气胸', short: '肺大疱', group: '肺', ref: '270–271', fig: figBulla, title: '肺大疱一破，就是自发性气胸', cap: '直径 >1 cm 的含气囊腔；最常见并发症是自发性气胸', cards: [
        ['怎么来的', ['小支气管炎症形成**活瓣**，气进得去出不来，肺泡融合'], C.blue],
        ['并发症', ['**自发性气胸**（最常见）、血气胸、感染', '血气胸：粘连带撕裂出血，可为进行性'], C.red],
        ['和气胸怎么分', ['大疱：薄壁空腔，还有**少许肺纹理**，发展慢', '气胸：突发，**完全没有肺纹理**，肺压向肺门', '分不清时**慎穿刺**，刺破会造成气胸'], C.amber],
        ['手术', ['破裂出气胸、血气胸；体积大、压迫症状；反复感染', '胸腔镜**楔形切除**，复发者加胸膜固定术'], C.green]], key: '无症状的肺大疱一般不用治' },
      { id: 'bronch', name: '支气管扩张', short: '支气管扩张', group: '肺', ref: '271–272', exam: ['2025.01 选择'], fig: figBronch, title: '支气管扩张：管壁被反复炎症毁掉了', cap: '支气管壁及周围肺组织的炎症性破坏；柱状、囊状、混合型', cards: [
        ['2025.01 原题', ['病理：**支气管壁及其周围肺组织的炎症性破坏**'], C.red],
        ['表现', ['黄绿**脓痰**、恶臭，体位变动加重；**咯血**', '好发：双肺下叶、左上叶舌段、右中叶'], C.amber],
        ['检查', ['**高分辨率 CT** 最重要'], C.blue],
        ['能手术', ['规范内科治疗后仍大量脓痰、反复或大咯血', '病变**相对局限**，心肺肝肾功能能耐受'], C.green],
        ['不能手术', ['一般情况差；**双肺弥漫性病变**'], C.purple]], key: '术前每日痰量争取 <50 ml；麻醉用双腔气管插管' },
      { id: 'tb', name: '肺结核外科与胸壁结核', short: '结核外科', group: '肺', ref: '267、272', fig: figTb, title: '结核能开刀吗：稳定了、局限了才行', cap: '活动期不手术；胸壁结核是哑铃状寒性脓肿', cards: [
        ['肺切除适应证', ['空洞；**>2 cm 结核球**；**毁损肺**', '支气管狭窄或扩张；诊断不清的块影'], C.green],
        ['不能切', ['**活动期**；肺外结核没控制；心肺功能差'], C.red],
        ['术后', ['继续抗结核 **6–12 个月**'], C.amber],
        ['胸壁结核', ['先全身抗结核；**活动期不手术**', '彻底切除病灶和窦道，**肌瓣填腔**，加压包扎', '合并化脓感染：先切开引流'], C.purple]], key: '寒性脓肿不要随便切开，合并化脓感染才切' },
      { id: 'type', name: '肺癌三种病理类型', short: '肺癌类型', group: '肺癌', ref: '274–275', exam: ['2025.01 选择'], tourMs: 12000, draw: drawType, title: '鳞癌守中央，腺癌占外围，小细胞跑最快', cap: '腺癌最常见；小细胞癌对放化疗最敏感，但预后差', cards: [['腺癌', ['发病率已超过鳞癌，成为最常见的肺癌'], C.blue], ['转移', ['淋巴转移：小细胞癌和鳞癌多；血行：小细胞癌和腺癌多'], C.purple]], key: '小细胞癌：最敏感，也最凶' },
      { id: 'sign', name: '肺癌的压迫症状', short: '压迫症状', group: '肺癌', ref: '275–276', exam: ['2025.01 选择两题'], tourMs: 12000, draw: drawSign, title: '肺癌压到谁，就出什么症状', cap: '颈交感神经：Horner；喉返神经：声嘶；上腔静脉：头颈上肢肿', cards: [['肺上沟瘤', ['侵及第 1 肋骨、锁骨下血管、臂丛、颈交感神经，出现剧烈胸肩痛、上肢水肿和 Horner 综合征'], C.red]], key: 'Horner：瞳孔小、眼睑垂、眼球陷、脸不出汗' },
      { id: 'dx', name: '肺癌的诊断与鉴别', short: '诊断鉴别', group: '肺癌', ref: '276–277', tourMs: 11800, draw: drawDx, title: '肺里有个圆块：癌、结核球还是脓肿', cap: '毛刺分叶偏心厚壁是癌；钙化卫星灶是结核；薄壁液平是脓肿', cards: [['中心型 X 线', ['不张的上叶和肺门肿块连成“反 S 征”'], C.amber], ['早期腺癌', ['CT 可表现为磨玻璃影（GGO）'], C.blue]], key: '超过两周治不好的咳嗽、血痰，要查肺癌' },
      { id: 'tnm', name: '肺癌 TNM 分期', short: '肺癌分期', group: '肺癌', ref: '278', tourMs: 12300, draw: drawTnm, title: '肺癌分期：3、5、7 厘米', cap: '第 8 版；N2 同侧纵隔，N3 对侧或锁骨上', cards: [['分期', ['ⅠA T1N0；ⅠB T2aN0；ⅡA T2bN0；ⅡB T1–2N1、T3N0；ⅢA T1–2N2、T3N1、T4N0–1；ⅢB T1–2N3、T3–4N2；ⅢC T3–4N3；ⅣA M1a–1b；ⅣB M1c'], C.amber]], key: '3、5、7 是 T1、T2、T3 的上限' },
      { id: 'lctx', name: '肺癌的治疗', short: '肺癌治疗', group: '肺癌', ref: '279', exam: ['2025.01 选择'], tourMs: 12000, draw: drawTx, title: '早期肺癌：肺叶切除加淋巴结清扫', cap: '小细胞癌以化放疗为主，非小细胞癌按分期', cards: [['手术', ['首选解剖性肺叶切除加淋巴结清扫；胸腔镜为主'], C.green], ['小细胞肺癌', ['除 T1–2N0M0 外，以非手术治疗为主'], C.red]], key: '首选术式：解剖性肺叶切除 + 淋巴结清扫' },
      { id: 'eso', name: '食管分段与食管癌病理', short: '食管分段', group: '食管', ref: '282–283', exam: ['2026.01 选择'], fig: figEso, title: '食管癌：胸中段最多，鳞癌最多', cap: '颈段 20，胸上 25，胸中 30，胸下 40，腹段 42 cm', cards: [
        ['好发部位', ['**胸中段** > 下段 > 上段'], C.red],
        ['组织类型', ['我国**鳞癌**占 80% 以上（吸烟、饮酒、亚硝胺）', '欧美腺癌多（反流、Barrett 食管）'], C.amber],
        ['进展期四型', ['**髓质型**：管壁增厚，累及全周或大部', '**蕈伞型**：蘑菇样突入腔内', '**溃疡型**：深溃疡，梗阻较轻', '**缩窄型**：环形狭窄，梗阻出现早'], C.purple],
        ['转移', ['主要走**淋巴**；血行较晚；外膜疏松易外侵'], C.blue]], key: '食管没有浆膜，容易穿透外膜侵犯邻近器官' },
      { id: 'barium', name: '食管钡餐四种', short: '钡餐四种', group: '食管', ref: '284、286–287', exam: ['2026.01 选择两题', '2025.01 选择'], tourMs: 12200, draw: drawBarium, title: '看钡餐认食管病', cap: '僵硬是早癌，不规则狭窄是晚癌，鸟嘴是失弛缓，半月是平滑肌瘤', cards: [['早期食管癌 X 线', ['黏膜皱襞紊乱、中断；小充盈缺损；局限性管壁僵硬；小龛影'], C.amber], ['外侵表现', ['声音嘶哑：喉返神经；Horner：颈交感神经；进食呛咳：食管气管瘘；持续胸背痛：侵及周围'], C.red]], key: '进行性吞咽困难：中晚期食管癌', extra: [['教材外的说明', ['“平滑肌瘤禁忌活检”第 10 版 p286 写作“切勿进行食管黏膜活检致黏膜破损”。']]] },
      { id: 'esotx', name: '食管癌的治疗', short: '食管癌治疗', group: '食管', ref: '284–285', exam: ['2026.01 选择'], fig: figEsoTx, tourMs: 11800, title: '能切除的食管癌：手术是首选', cap: '下段在弓上吻合，中、上段在颈部吻合，用胃来代替', cards: [
        ['按分期', ['早期 **T1a**：内镜下 EMR、ESD', '**T1bN0M0**：直接根治手术', '局部晚期：**新辅助放化疗或化疗后**再手术'], C.green],
        ['手术要点', ['离癌瘤上下缘 **5–8 cm** 以上；两野或三野清扫', '替代物最常用**胃**，也可结肠、空肠'], C.blue],
        ['不能手术', ['Ⅳ期；侵及**主动脉、气管**的 T4；心肺功能差'], C.red],
        ['并发症', ['**吻合口瘘**（较严重）；狭窄、乳糜胸、喉返神经损伤'], C.purple],
        ['放疗', ['颈段、胸上段可根治性放疗；术前放疗后 2–3 周手术'], C.amber]], key: '2026.01 原题：中段食管癌首选手术切除' },
      { id: 'acha', name: '贲门失弛缓症', short: '贲门失弛缓', group: '食管', ref: '287–288', fig: figAcha, title: '贲门失弛缓：门打不开', cap: '间断性吞咽困难，鸟嘴征，测压确诊，Heller 手术', cards: [
        ['机制', ['肌层神经节变性、减少 → 体部无蠕动、下括约肌**不松弛**'], C.red],
        ['表现', ['20–50 岁；**间断性**吞咽困难，时轻时重', '精神因素、冷食诱发；夜间误吸'], C.amber],
        ['诊断', ['吞钡：**鸟嘴状**，边缘光滑，上段扩张', '**食管测压**可以确诊；胃镜排除癌'], C.blue],
        ['治疗', ['轻症：扩张', '**Heller 手术**：贲门肌层切开至黏膜膨出，可加胃底折叠'], C.green],
        ['食管憩室', ['牵引型＝真性；膨出型＝假性（咽食管憩室）'], C.purple]], key: '癌是进行性，失弛缓是间断性' },
      { id: 'caustic', name: '腐蚀性食管灼伤', short: '食管灼伤', group: '食管', ref: '286–287', fig: figCaustic, title: '误服强酸强碱：先保护，别中和', cap: 'Ⅱ度到肌层会狭窄；Ⅲ度全层可穿孔', cards: [
        ['立即', ['问清种类、浓度、量；保气道、建静脉通道', '**植物油或蛋白水**；没有就用生理盐水、清水', '**慎用酸碱中和**：会二次损伤'], C.red],
        ['防狭窄', ['早期**激素加抗生素**；疑穿孔者**禁激素**'], C.amber],
        ['扩张', ['伤后 **2–3 周后**，炎症水肿消退才做，要定期重复'], C.green],
        ['手术', ['长段狭窄或扩张失败：旷置或切除，胃、肠代食管'], C.purple]], key: '狭窄好发在三个生理狭窄处' }
    ],
    tableName: '一表速查',
    table: X.table(['考点', '答案'], [['脓胸 2 期积液', 'pH <7.2，糖 <2.2 mmol/L，LDH >1000 IU/L'], ['慢性脓胸主要手术', '胸膜纤维板剥脱术'], ['肺大疱', '直径 >1 cm'], ['支扩病理', '支气管壁及周围肺组织炎症性破坏'], ['支扩首选检查', '高分辨率 CT'], ['最常见肺癌', '腺癌'], ['放疗最敏感', '小细胞癌，鳞癌次之'], ['Horner', '颈交感神经受压'], ['声音嘶哑', '喉返神经受侵'], ['肺癌 T 上限', '3、5、7 cm'], ['肺癌转移', '骨、脑、肝、肾上腺'], ['食管癌好发', '胸中段'], ['早期食管癌 X 线', '局限性管壁僵硬、小充盈缺损、小龛影、黏膜中断'], ['中晚期典型症状', '进行性吞咽困难'], ['食管癌切除范围', '上、下缘 5–8 cm 以上'], ['贲门失弛缓', '鸟嘴征；测压确诊；Heller 手术'], ['灼伤后扩张', '2–3 周后']]),
    quiz: [
      { id: 'empy', q: '急性脓胸确诊的主要方法是', o: ['胸部 X 线', '胸部 CT', '胸腔穿刺', '痰培养'], a: 2, why: '抽出脓液并送涂片、培养和药敏。' },
      { id: 'empytx', q: '治疗慢性脓胸、能使肺复张的主要手术是', o: ['胸廓成形术', '胸膜纤维板剥脱术', '胸膜肺切除术', '肺叶切除术'], a: 1, why: '剥除脏、壁层纤维板。' },
      { id: 'empytx', q: '关于胸廓成形术，错误的是', o: ['切除部分肋骨', '使胸壁内陷消灭死腔', '创伤大', '是目前慢性脓胸的首选术式'], a: 3, why: '目前已很少使用。2026.01 考过胸廓成形术。' },
      { id: 'bulla', q: '肺大疱最常见的并发症是', o: ['感染', '自发性气胸', '癌变', '大咯血'], a: 1, why: '突发胸痛、呼吸困难。' },
      { id: 'bronch', q: '支气管扩张的病理改变是', o: ['肺泡壁破裂融合', '支气管壁及其周围肺组织的炎症性破坏', '支气管痉挛', '肺间质纤维化'], a: 1, why: '2025.01 原题。' },
      { id: 'bronch', q: '支气管扩张手术的禁忌证是', o: ['病变局限于一叶', '反复大咯血', '双肺弥漫性病变', '内科治疗无效'], a: 2, why: '病变广泛切除后肺功能无法代偿。' },
      { id: 'tb', q: '胸壁寒性脓肿穿刺，进针部位应选在', o: ['脓肿最低点', '脓肿中央垂直刺入', '脓肿上方斜行刺入', '任何部位'], a: 2, why: '避免脓液沿针道流出形成瘘管。' },
      { id: 'type', q: '目前最常见的肺癌类型是', o: ['鳞癌', '腺癌', '小细胞癌', '大细胞癌'], a: 1, why: '多为周围型。' },
      { id: 'type', q: '对放射治疗最敏感的肺癌是', o: ['鳞癌', '腺癌', '小细胞癌', '大细胞癌'], a: 2, why: '2025.01 原题。' },
      { id: 'sign', q: '肺癌病人出现 Horner 综合征，是肿瘤压迫了', o: ['喉返神经', '膈神经', '颈交感神经', '臂丛神经'], a: 2, why: '2025.01 原题。' },
      { id: 'sign', q: '关于肺癌的咳嗽咳痰，错误的是', o: ['刺激性干咳', '痰中带血丝', '大量恶臭脓痰', '阻塞后可有脓痰'], a: 2, why: '大量恶臭痰是肺脓肿的表现。' },
      { id: 'dx', q: '肺部空洞呈偏心、厚壁、内壁不规则，首先考虑', o: ['肺脓肿', '肺结核', '肺癌', '肺大疱'], a: 2, why: '癌肿中心坏死形成。' },
      { id: 'tnm', q: '肺癌直径 3.5 cm，无淋巴结和远处转移，分期为', o: ['ⅠA', 'ⅠB', 'ⅡA', 'ⅡB'], a: 1, why: 'T2aN0M0。' },
      { id: 'lctx', q: '早期非小细胞肺癌的首选术式是', o: ['楔形切除', '肺段切除', '解剖性肺叶切除加淋巴结清扫', '全肺切除'], a: 2, why: '局部切除用于极早期或耐受差者。' },
      { id: 'lctx', q: '下列哪项不是肺癌手术的绝对禁忌', o: ['广泛远处转移', '心肺功能严重不全', '部分单发脑转移的Ⅳ期非小细胞肺癌', '对侧广泛淋巴结转移'], a: 2, why: '2025.01 考过，可在选择后考虑手术。' },
      { id: 'eso', q: '食管癌最常见的部位是', o: ['颈段', '胸上段', '胸中段', '胸下段'], a: 2, why: '下段次之，上段较少。' },
      { id: 'barium', q: '早期食管癌的 X 线表现是', o: ['明显不规则狭窄', '局限性管壁僵硬', '鸟嘴状狭窄', '半月状压迹'], a: 1, why: '2025 原题。' },
      { id: 'barium', q: '中年男性进行性吞咽困难，只能进流质，最可能是', o: ['贲门失弛缓症', '中晚期食管癌', '食管平滑肌瘤', '食管憩室'], a: 1, why: '2026.01 原题。' },
      { id: 'barium', q: '疑为食管平滑肌瘤，镜检时不应', o: ['观察黏膜', '超声内镜', '黏膜活检', '测量大小'], a: 2, why: '活检致黏膜破损，影响手术摘除。' },
      { id: 'esotx', q: '可切除的胸中段食管癌，首选治疗是', o: ['手术', '单纯放疗', '单纯化疗', '支架置入'], a: 0, why: '2026.01 原题。' },
      { id: 'acha', q: '贲门失弛缓症的确诊检查是', o: ['胸部 CT', '食管测压', '胃镜活检', '24 h pH 监测'], a: 1, why: '钡餐示鸟嘴征，测压可以确诊。' },
      { id: 'caustic', q: '误服强碱后的急救，不恰当的是', o: ['保持呼吸道通畅', '尽早服植物油或蛋白水', '立即服大量强酸中和', '建立静脉通道'], a: 2, why: '酸碱中和可造成二次损伤。' }
    ]
  });
})();
