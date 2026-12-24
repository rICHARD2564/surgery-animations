/* 泌尿、男生殖系统肿瘤图解：按人卫《外科学》第 10 版第五十五章（p564–578）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;
  var TUM = '#b0596f', TUMD = '#6f2f45', KD = 'M-58,20 C-84,16 -98,42 -96,70 C-95,98 -80,118 -60,112 C-48,108 -46,96 -52,84 C-58,72 -56,60 -50,50 C-44,36 -46,24 -58,20 Z';
  function blobD(cx, cy, r, amp, n, seed) { var p = [], i, m = 80; seed = seed || 0; for (i = 0; i <= m; i++) { var a = i / m * 6.2832, rr = r * (1 + amp * .62 * Math.sin(a * n + seed) + amp * .38 * Math.sin(a * (n * 2 + 1) + seed * 2)); p.push((cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1)); } return 'M' + p.join(' L') + ' Z'; }
  function blob(g, cx, cy, r, amp, n, fill, st, seed) { return S('path', { d: blobD(cx, cy, r, amp, n, seed), fill: fill, stroke: st || 'none', 'stroke-width': 2 }, g); }

  /* ---------- 无痛血尿 ---------- */
  function drawHem(g, q) {
    S('rect', { x: 20, y: 52, width: 290, height: 340, rx: 14, class: 'pc' }, g); var U = A.uro(g, 165, 64, .94, { full: .7, sides: false }), W = [['肾癌', C.red, [-82, 48], '肾小管上皮；**快进快退**，常有假包膜', '肾部分切除或根治性切除'], ['肾盂癌、输尿管癌', C.amber, [-58, 78], '尿路上皮；**充盈缺损**，易淋巴转移', '**肾 + 全长输尿管 + 膀胱袖状**切除'], ['膀胱癌', C.purple, [22, 262], '尿路上皮；**最常见**；易复发', 'TURBT 或根治性膀胱切除'], ['前列腺癌', C.blue, [10, 306], '外周带；早期没症状，**PSA 高**', '根治切除、放疗、去势']], TB = [], RW = [], cur = -1, user = false;
    W.forEach(function (w, i) { TB.push(blob(U.g, w[2][0], w[2][1], 13, .26, 7, TUM, '#fff', i)); var y = 52 + i * 86, G = S('g', { cursor: 'pointer' }, g), r = S('rect', { x: 322, y: y, width: 618, height: 80, rx: 13, 'stroke-width': 1.8 }, G); K.text(G, 340, y + 48, w[0], { size: 19, bold: true, color: w[1] }); X.rich(G, 520, y + 32, w[3], { size: 15.5, width: 410 }); X.rich(G, 520, y + 60, w[4], { size: 15.5, width: 410 }); RW.push(r); G.addEventListener('click', function () { user = true; show(i); }); });
    function show(i) { cur = i; RW.forEach(function (r, k) { r.setAttribute('fill', k === i ? K.mix(W[k][1], 20) : 'var(--pan)'); r.setAttribute('stroke', k === i ? W[k][1] : 'var(--line)'); TB[k].setAttribute('opacity', k === i ? 1 : .25); }); }
    show(0); X.row(g, q, { x: 20, y: 404, w: 920, h: 122, fill: true, t0: 3000, step: 1000, cards: [['发病率前三', ['**前列腺癌、膀胱癌、肾癌**（2022 年）'], C.red], ['共同的警报', ['中老年人**间歇性、无痛、全程肉眼血尿**', '自己停了不等于好了'], C.amber], ['吸烟', ['膀胱癌、肾盂癌、肾癌的**共同危险因素**'], C.purple]] }); U.fill.style.fill = K.mix(C.red, 42); q.tick = function (t) { TB.forEach(function (b, k) { b.setAttribute('d', blobD(W[k][2][0], W[k][2][1], 13 + (k === cur ? 2.5 * Math.sin(t / 240) : 0), .26, 7, k)); }); if (user) return; var i = Math.floor(t / 1800) % 4; if (i !== cur) show(i); };
  }

  /* ---------- 肾癌表现 ---------- */
  function figRcc(F, q) {
    var U = A.uro(F, 210, 50, 1.14, { full: .6, sides: false }), TV = P(U.g, 'M50,60 C36,62 22,58 8,60', 'none', 'color-mix(in srgb,var(--vein) 55%,var(--pan))', 11), TH = P(U.g, 'M50,60 C40,62 30,60 24,59', 'none', TUM, 8, { 'stroke-linecap': 'round' }), GV = P(U.g, 'M34,64 C42,130 52,220 58,336', 'none', 'var(--vein)', 5), VC = P(U.g, 'M58,300 q-9,8 0,14 q9,8 0,14 q-8,7 1,14', 'none', 'var(--vein)', 9), TM = blob(U.g, 84, 48, 20, .2, 7, TUM, '#fff', 1), i, DT = []; U.kl.parentNode.insertBefore(TV, U.kl); for (i = 0; i < 7; i++) DT.push(S('circle', { r: 3.4, fill: '#d0263a', stroke: '#fff', 'stroke-width': .6 }, U.g)); var n = U.uL.getTotalLength(); VC.setAttribute('opacity', 0);
    [[96, 36, 406, 34, '腹部肿块', C.purple, 'end', 700], [30, 270, 14, 330, '血尿\n间歇、无痛、肉眼', C.red, 'start', 1700], [-20, 60, 14, 180, '腰痛\n牵张包膜', C.amber, 'start', 2700], [58, 320, 406, 392, '左侧精索静脉曲张\n癌栓堵住左肾静脉', C.blue, 'end', 4600]].forEach(function (l, k) { var p = k === 2 ? U.at(62, 96) : k === 1 ? U.at(-4, 262) : U.at(l[0], l[1]); q.show(X.tag(F, p[0], p[1], l[2], l[3], l[4], { color: l[5], size: 15, anchor: l[6] }), l[7]); }); K.text(F, 150, 456, '三样都有，多半已经晚了', { size: 16, bold: true, anchor: 'middle' });
    q.tick = function (t) { var u = pr(t, 300, 6000); TM.setAttribute('d', blobD(84 + 5 * u, 48 - 3 * u, 11 + 20 * u, .2, 7, 1)); DT.forEach(function (d, k) { var p = U.uL.getPointAtLength(((t / 3200 + k / 7) % 1) * n); d.setAttribute('cx', -p.x); d.setAttribute('cy', p.y); d.setAttribute('opacity', t > 1500 ? 1 : 0); }); U.fill.style.fill = K.mix(C.red, 14 + 44 * pr(t, 1500, 5000)); TH.setAttribute('opacity', pr(t, 3600, 4600)); VC.setAttribute('opacity', pr(t, 4600, 6000)); GV.setAttribute('stroke-width', (4 + 4 * pr(t, 4400, 6000)).toFixed(1)); };
  }

  /* ---------- 肾肿瘤 CT ---------- */
  function drawCt(g, q) {
    var W = [['肾癌', C.red], ['血管平滑肌脂肪瘤', C.green], ['肾盂癌', C.amber]], EN = null;
    W.forEach(function (w, i) { var x = 20 + i * 310, G = S('g', null, g), cx = x + 150; S('rect', { x: x, y: 52, width: 300, height: 208, rx: 14, class: 'pc' }, G); K.text(G, x + 16, 80, w[0] + (i === 1 ? '（错构瘤）' : ''), { size: 18, bold: true, color: w[1] }); S('rect', { x: x + 12, y: 92, width: 276, height: 156, fill: 'var(--scr)' }, G); S('ellipse', { cx: cx, cy: 172, rx: 126, ry: 70, fill: '#4a5056', stroke: '#8b9298', 'stroke-width': 2 }, G); S('ellipse', { cx: cx, cy: 214, rx: 20, ry: 16, fill: '#dfe3e6' }, G); S('circle', { cx: cx + 10, cy: 186, r: 8, fill: '#fff' }, G); [[-1], [1]].forEach(function (s) { P(G, 'M' + (cx + s[0] * 44) + ',160 C' + (cx + s[0] * 74) + ',146 ' + (cx + s[0] * 100) + ',168 ' + (cx + s[0] * 92) + ',198 C' + (cx + s[0] * 78) + ',216 ' + (cx + s[0] * 54) + ',210 ' + (cx + s[0] * 50) + ',196 C' + (cx + s[0] * 58) + ',186 ' + (cx + s[0] * 56) + ',174 ' + (cx + s[0] * 44) + ',160 Z', '#a9b0b5'); }); if (i === 0) { S('circle', { cx: cx - 84, cy: 158, r: 30, fill: 'none', stroke: '#6d757b', 'stroke-width': 3 }, G); EN = blob(G, cx - 84, 158, 27, .1, 7, '#fff', null, 1); blob(G, cx - 80, 160, 8, .3, 5, '#5b636a', null, 2); } if (i === 1) { blob(G, cx - 84, 158, 27, .08, 6, '#7d868d', '#a9b0b5', 1); [[-92, 150, 11], [-76, 164, 9], [-86, 170, 6], [-74, 148, 6]].forEach(function (c) { S('circle', { cx: cx + c[0], cy: c[1], r: c[2], fill: '#14181b' }, G); }); } if (i === 2) { P(G, 'M' + (cx - 58) + ',172 C' + (cx - 74) + ',164 ' + (cx - 86) + ',176 ' + (cx - 78) + ',192 C' + (cx - 66) + ',200 ' + (cx - 54) + ',194 ' + (cx - 52) + ',184 Z', '#fff'); blob(G, cx - 68, 183, 9, .26, 7, '#4a5056', null, 1); } q.show(G, 200 + i * 900); });
    var gr = K.grid(g, { x: 20, y: 270, cols: [92, 276, 276, 276], rh: 38, hh: 0.1, size: 14.5, head: ['', '', '', ''], rows: [['影像', '增强后明显强化，快进快退', '有极低密度脂肪，CT 值 < −20 HU', '肾盂内充盈缺损'], ['超声', '中低回声', '强回声', '可见积水'], ['谁得', '50–70 岁男性', '中年女性，或结节性硬化症', '70–90 岁'], ['怎么治', '手术为主', '<4 cm 观察，≥4 cm 部分切除', '肾、输尿管全长切除']], color: function (r, c) { return r === 0 && c ? W[c - 1][1] : null; }, boldCell: function (r, c) { return r === 0 || r === 3; } }); q.show(gr.g, 3000); [0, 1, 2, 3].forEach(function (k) { q.at(3800 + k * 1200, function () { gr.hlRow(k); }); }); q.at(8700, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 432, 920, '关键区别', '看有没有**脂肪**：有脂肪是错构瘤，没有脂肪又明显强化是肾癌', 6200, { size: 15.5 }); q.show(K.text(g, 20, 500, '错构瘤破裂大出血：首选选择性肾动脉栓塞。MRI 看静脉癌栓比 CT 好。', { size: 15, bold: true }), 7400); q.tick = function (t) { var u = (t % 4200) / 4200, v = u < .25 ? u / .25 : u < .45 ? 1 : 1 - .55 * cl((u - .45) / .3, 0, 1); EN.setAttribute('opacity', (.45 + .55 * v).toFixed(2)); };
  }

  /* ---------- 肾癌分期与手术 ---------- */
  function drawRccTx(g, q) {
    S('rect', { x: 20, y: 52, width: 290, height: 330, rx: 14, class: 'pc' }, g); var G0 = S('g', { transform: 'translate(372,58) scale(2.5)' }, g), GF = P(G0, 'M-58,6 C-104,0 -118,40 -114,74 C-110,112 -84,132 -52,124 C-34,110 -30,30 -58,6 Z', 'color-mix(in srgb,var(--fat) 26%,var(--pan))', C.amber, 1.4, { 'stroke-dasharray': '4 3' }); P(G0, 'M-50,62 C-42,64 -36,60 -28,62', 'none', 'var(--vein)', 7); P(G0, KD, 'var(--kid)', 'var(--kid-edge)', 1.6); P(G0, 'M-50,72 C-58,66 -64,60 -72,58 M-50,78 C-62,82 -66,88 -72,92 M-50,75 H-74', 'none', 'var(--fat-edge)', 4); var TM = P(G0, '', TUM, '#fff', 1), N = K.text(g, 34, 342, '', { size: 21, bold: true, color: C.acc }), u0 = null; K.text(g, 34, 80, '虚线：肾周筋膜', { size: 13.5, bold: true, color: C.amber });
    var OP = [['T1a', '≤4 cm', C.green, '肾部分切除'], ['T1b', '>4，≤7 cm', C.teal, '肾部分切除，不行则根治'], ['T2', '>7 cm，局限在肾', C.amber, '根治性肾切除'], ['T3', '侵及**静脉或肾周脂肪**，没出筋膜', C.orange, '根治切除，取癌栓'], ['T4', '**穿出肾周筋膜**，或侵及同侧肾上腺', C.red, '根治切除，综合治疗']], RC = OP.map(function (o, i) { var y = 52 + i * 66.5, G = S('g', null, g), r = S('rect', { x: 322, y: y, width: 340, height: 60, rx: 12, 'stroke-width': 2 }, G); K.text(G, 338, y + 38, o[0], { size: 21, bold: true, color: o[2] }); X.rich(G, 388, y + 26, o[1], { size: 15, width: 268 }); K.text(G, 388, y + 49, o[3], { size: 14.5, bold: true, color: o[2] }); return r; });
    function set(d) { var r = 2.5 + d * 2.75; TM.setAttribute('d', blobD(-92 + d * .7, 46 + d * .8, r, .2, 7, 1)); N.textContent = d.toFixed(1) + ' cm'; var s = d <= 4 ? 0 : d <= 7 ? 1 : 2; RC.forEach(function (c, i) { c.setAttribute('fill', i === s ? K.mix(OP[i][2], 28) : 'var(--pan)'); c.setAttribute('stroke', i === s ? OP[i][2] : 'var(--line)'); }); }
    if (Sh.mode !== 'shot') { Sh.addCtrlLabel('肿瘤直径'); var I = Sh.E('input', { type: 'range', min: '1', max: '11', step: '0.2', value: '1', class: 'grow' }, Sh.ui.extra); I.addEventListener('input', function () { u0 = +I.value; set(u0); }); }
    X.stack(g, q, { x: 674, y: 52, w: 266, h: 330, t0: 1600, step: 1000, cards: [['肾部分切除', ['**T1 期**首选；孤立肾、双侧肾癌、慢性肾病、家族性肾癌'], C.green], ['根治性肾切除范围', ['肾、**肾周脂肪**、输尿管上段', '肿瘤在**上极**或侵及：同时切肾上腺', '淋巴结**不常规**清扫'], C.red], ['病理', ['**透明细胞癌**占 70%–80%；来自肾小管上皮'], C.purple]] });
    X.row(g, q, { x: 20, y: 394, w: 920, h: 132, fill: true, t0: 4600, step: 900, cards: [['放疗、化疗', ['肾癌对两者**都不敏感**'], C.red], ['晚期', ['**靶向**（舒尼替尼、索拉非尼）**加免疫**（PD-1 抗体）'], C.purple], ['小肿瘤不能手术', ['射频、冷冻消融'], C.blue], ['静脉癌栓', ['T3：切肾同时取栓；5 年生存率 69%–74%'], C.amber]] }); q.tick = function (t) { if (u0 == null) set(1 + 8.4 * pr(t, 700, 9000)); };
  }

  /* ---------- 肾母细胞瘤 ---------- */
  function figWilms(F, q) {
    var G = S('g', { transform: 'translate(210,0)' }, F); var KD = window.Atlas.toddler(G); var TM = P(G, '', TUM, TUMD, 2.6, { opacity: .82 }); S('line', { x1: 0, x2: 0, y1: 160, y2: 286, stroke: 'var(--ink)', 'stroke-width': 1.6, 'stroke-dasharray': '5 5', opacity: .6 }, G); q.show(X.tag(F, 246, 222, 404, 186, '无痛性腹部肿块\n光滑、中等硬', { color: C.red, size: 15.5, anchor: 'end' }), 900); K.text(F, 210, 426, '家长洗澡时无意摸到', { size: 17.5, bold: true, anchor: 'middle' }); K.text(F, 210, 454, '一般不过中线', { size: 15, anchor: 'middle' });
    q.tick = function (t) { var u = pr(t, 600, 6000), b = 10 * u; KD.belly(b); TM.setAttribute('d', blobD(33 + 3 * u, 224, 10 + 20 * u, .1, 6, 1)); };
  }

  /* ---------- 膀胱癌分期 ---------- */
  /* ---------- 管壁各层的组织学纹理：黏膜（隐窝）、黏膜下层（胶原、小血管）、肌层（内环外纵）、浆膜、尿路上皮、脂肪 ---------- */
  function plLayer(g, kind, x, y, w, h, o) {
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, id = 'gl' + (plLayer.n = (plLayer.n || 0) + 1), sd = Math.round(x * 3 + y * 7 + w) % 997 + 3, i, j, a = '', b = '', c = '', d = '', cx, cy;
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R(); R(); function n(v) { return v.toFixed(1); }
    function wave(yy, amp, len) { var s = 'M' + n(x - 6) + ',' + n(yy), k; for (k = x - 6; k < x + w + 6; k += len) s += ' q' + n(len / 4) + ',' + n(-amp) + ' ' + n(len / 2) + ',0 t' + n(len / 2) + ',0'; return s + ' '; }
    var G = S('g', { class: 'flat' }, g); S('rect', { x: x, y: y, width: w, height: h }, S('clipPath', { id: id }, G)); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G), MU = 'var(--muc)', SU = o.c || 'var(--sub)', MS = 'var(--mus)', q = function (col) { S('rect', { x: x, y: y, width: w, height: h, fill: col }, I); };
    if (kind === 'muc') {
      q(MU); var st = Math.max(8, Math.min(17, h * .44)), dp = h * .7;
      for (cx = x + st * .5; cx < x + w + st; cx += st) { var e = (R() - .5) * st * .14, z = dp * (.9 + R() * .16); a += 'M' + n(cx) + ',' + n(y - 1) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; b += 'M' + n(cx - st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' M' + n(cx + st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; }
      A.line(I, a, mx(MU, 70, '#fff1ea'), st * .72); var t = A.line(I, b, '#5a2f5e', Math.max(1.3, st * .13), .85); t.setAttribute('stroke-dasharray', n(st * .16) + ' ' + n(st * .2)); t.setAttribute('stroke-linecap', 'butt'); A.line(I, a, mx(MU, 40, DK), Math.max(.8, st * .1), .75);
      A.line(I, 'M' + x + ',' + (y + 1) + ' H' + (x + w), mx(MU, 62, '#fff1ea'), 2.6, .9); A.line(I, wave(y + h - 1.6, .8, 26), mx(MS, 70, DK), 2.2, .8);
    } else if (kind === 'sub') {
      q(SU); for (i = 0; i < Math.max(3, h / 5); i++) a += wave(y + (i + .5) * h / Math.max(3, h / 5) + (R() - .5) * 2, 1.4 + R() * 1.8, 22 + R() * 20); A.line(I, a, mx(SU, 66, DK), .9, .5); A.line(I, a, '#fff', .7, .22).setAttribute('transform', 'translate(0,1.4)');
      for (i = 0; i < w * h / 1500 + 1; i++) { cx = x + 10 + R() * (w - 20); cy = y + h * (.3 + R() * .4); var r = Math.min(h * .24, 3 + R() * 3); if (o.skip && o.skip(cx, cy)) continue; if (i % 2) { S('ellipse', { cx: n(cx), cy: n(cy), rx: n(r * 1.5), ry: n(r * .86), fill: mx('var(--vein)', 72, DK), stroke: mx(SU, 50, DK), 'stroke-width': .9 }, I); } else { S('circle', { cx: n(cx), cy: n(cy), r: n(r), fill: mx('var(--blood)', 80, DK), stroke: mx('var(--blood)', 44, '#f2c9bb'), 'stroke-width': n(r * .42) }, I); } }
    } else if (kind === 'mus') {
      q(MS); var m = y + h * .58, sp = 4.4; for (cy = y + 3; cy < m - 1; cy += sp) for (cx = x + (Math.round((cy - y) / sp) % 2) * 5; cx < x + w; cx += 10.5) a += 'M' + n(cx + R() * 2) + ',' + n(cy + (R() - .5) * 1.4) + 'h' + n(4 + R() * 3); A.line(I, a, mx(MS, 62, DK), 2.3, .5); A.line(I, a, mx(MS, 60, '#ffd9c8'), .8, .42).setAttribute('transform', 'translate(-.4,-.9)');
      for (cy = m + 3; cy < y + h; cy += 3.8) b += wave(cy, .7, 46 + R() * 20); A.line(I, b, mx(MS, 58, DK), 1.2, .5); A.line(I, wave(m, .7, 40), mx(SU, 60, MS), 2, .8);
      for (i = 0; i < w / 70; i++) c += 'M' + n(x + 20 + i * 70 + R() * 20) + ',' + n(m) + 'h' + n(5 + R() * 5); A.line(I, c, '#d9b46a', 3.4, .85);
    } else if (kind === 'ser') {
      q('var(--ser)'); for (cx = x; cx < x + w; cx += 7) a += 'M' + n(cx + R() * 3) + ',' + n(y + h * (.3 + R() * .3)) + 'h' + n(3 + R() * 3); A.line(I, a, mx('var(--ser)', 60, DK), 1, .5); A.line(I, 'M' + x + ',' + (y + h - .8) + ' H' + (x + w), mx('var(--ser)', 60, '#fff'), 1.6, .8);
    } else if (kind === 'uro') {   // 尿路上皮：几层细胞核，表面是大的伞细胞
      q(MU); var rows = Math.max(3, Math.round(h / 6)); for (j = 0; j < rows; j++) for (cx = x + (j % 2) * 4 + 2; cx < x + w; cx += j ? 8 : 15) (j ? (a += 'M' + n(cx + R() * 2) + ',' + n(y + (j + .55) * h / rows + (R() - .5)) + 'h2.4 ') : (b += 'M' + n(cx + 4) + ',' + n(y + h / rows * .5) + 'h4 ')); A.line(I, a, '#5a2f5e', 2.6, .8); A.line(I, b, '#5a2f5e', 3, .75);
      for (cx = x; cx < x + w; cx += 15) c += 'M' + n(cx) + ',' + n(y - 1) + 'v' + n(h / rows) + ' '; A.line(I, c, mx(MU, 58, DK), .9, .6); A.line(I, 'M' + x + ',' + (y + h - .6) + 'H' + (x + w), mx(MU, 48, DK), 1.4, .8);
    } else if (kind === 'fat') {
      var F = o.c || 'var(--fat)'; q(mx(F, 74, DK)); for (cy = y + 3; cy < y + h + 6; cy += 8.4) for (cx = x + (Math.round((cy - y) / 8.4) % 2) * 5; cx < x + w + 6; cx += 10) { var rr = 4.3 + R() * 1.1; a += 'M' + n(cx - rr) + ',' + n(cy) + 'a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(rr * 2) + ',0a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(-rr * 2) + ',0Z'; } S('path', { d: a, fill: F, stroke: mx(F, 58, DK), 'stroke-width': .8 }, I);
    } else if (kind === 'lp') {   // 疏松结缔组织
      q(SU); for (i = 0; i < 7; i++) a += wave(y + 4 + i * (h - 6) / 6.5, 2.6 + R() * 2, 40 + R() * 26); A.line(I, a, mx(SU, 70, DK), 1.1, .45); for (i = 0; i < w / 34; i++) b += 'M' + n(x + 12 + i * 34 + R() * 16) + ',' + n(y + 8 + R() * (h - 16)) + 'l6,' + n((R() - .5) * 3); A.line(I, b, '#6b4a7a', 2.8, .5);
    }
    if (o.edge !== false) { A.line(G, 'M' + x + ',' + y + ' H' + (x + w), mx(DK, 60, 'transparent'), 1, .3); } A.soft(I, 'M' + (x - 4) + ',' + (y + h) + ' H' + (x + w + 4), DK, Math.min(9, h * .3), .2, 2.4); return G;
  }
  // 溃疡、坏死腔：不整齐的边缘、坏死苔、内侧暗
  function plUlcer(g, d, o) { o = o || {}; var A = window.Atlas; S('path', { d: d, fill: 'none', stroke: A.mx('var(--ulc)', 40, '#d6b87a'), 'stroke-width': 5, 'stroke-linejoin': 'round', class: 'flat' }, g); return A.solid(g, d, o.c || 'var(--ulc)', { ao: o.ao || 10, aoo: .6, rim: 1.4, sw: 1.2, edge: A.mx('#a3557a', 60, A.DK) }); }
  function drawBl(g, q) {
    var LY = [['尿路上皮', 92, 22, 'var(--muc)'], ['上皮下结缔组织', 114, 34, 'color-mix(in srgb,var(--fat) 55%,var(--pan))'], ['浅肌层', 148, 36, 'color-mix(in srgb,var(--musc) 78%,var(--pan))'], ['深肌层', 184, 36, 'var(--musc)'], ['膀胱周围组织', 220, 38, 'color-mix(in srgb,var(--fat) 80%,var(--pan))'], ['前列腺、子宫、盆壁', 258, 34, 'color-mix(in srgb,var(--cn) 40%,var(--pan))']]; LY.forEach(function (l, i) { plLayer(g, ['uro', 'sub', 'mus', 'mus', 'fat', 'sub'][i], 20, l[1], 770, l[2], { c: i === 5 ? 'color-mix(in srgb,var(--cn) 34%,var(--sub))' : null }); K.text(g, 800, l[1] + l[2] / 2 + 5, l[0], { size: 14.5, bold: true }); });
    K.text(g, 800, 78, '膀胱腔', { size: 14, cls: 't-mut' }); var ST = [['Ta', 82, C.green], ['Tis', 178, C.amber], ['T1', 274, C.teal], ['T2a', 394, C.orange], ['T2b', 490, C.orange], ['T3', 598, C.red], ['T4', 718, C.deep]], TM = ST.map(function (s, i) { var G = S('g', null, g); K.text(G, s[1], 324, s[0], { size: 21, bold: true, anchor: 'middle', color: s[2] }); q.show(G, 300 + i * 650); return P(G, '', TUM, '#fff', 1.6); });
    P(g, 'M36,338 V346 H326 V338', 'none', C.green, 3); K.text(g, 181, 372, '非肌层浸润性（Tis、Ta、T1）', { size: 17.5, bold: true, anchor: 'middle', color: C.green }); P(g, 'M344,338 V346 H782 V338', 'none', C.red, 3); K.text(g, 563, 372, '肌层浸润性（T2 及以上）', { size: 17.5, bold: true, anchor: 'middle', color: C.red });
    X.row(g, q, { x: 20, y: 388, w: 920, h: 138, fill: true, t0: 5200, step: 900, cards: [['最要紧的一条线', ['**肌层**。没到肌层：保膀胱；到了肌层：多要切膀胱'], C.red], ['Tis 原位癌', ['扁平、淡红色绒毛样；浅，但**分化差、容易进展**'], C.amber], ['病理', ['**尿路上皮癌 >90%**；鳞癌、腺癌各 2%–3%'], C.purple], ['转移', ['**淋巴最早**：闭孔、髂血管旁；非肌层浸润复发率 **50%–70%**'], C.blue]] });
    q.tick = function (t) { TM.forEach(function (m, i) { var u = pr(t, 500 + i * 650, 2600 + i * 650), x = ST[i][1], dep = [96, 0, 136, 172, 206, 244, 278][i], y1 = 100 + (dep - 100) * u; if (i === 1) { m.setAttribute('d', 'M' + (x - 38 * u) + ',90 q' + 10 * u + ',-7 ' + 19 * u + ',-2 t' + 19 * u + ',0 t' + 19 * u + ',0 t' + 19 * u + ',2 V108 H' + (x - 38 * u) + ' Z'); return; } var r = 24 * u, h = 30 * u; m.setAttribute('d', 'M' + (x - 9 * u) + ',96 C' + (x - r * 1.3) + ',' + (92 - h * .4) + ' ' + (x - r * 1.1) + ',' + (92 - h * 1.2) + ' ' + (x - r * .4) + ',' + (92 - h) + ' C' + (x - r * .2) + ',' + (92 - h * 1.5) + ' ' + (x + r * .5) + ',' + (92 - h * 1.4) + ' ' + (x + r * .5) + ',' + (92 - h * .9) + ' C' + (x + r * 1.3) + ',' + (92 - h) + ' ' + (x + r * 1.3) + ',' + (92 - h * .2) + ' ' + (x + 9 * u) + ',96' + (i === 0 ? ' Z' : ' C' + (x + r * .9) + ',' + (y1 - 8) + ' ' + (x + r * .4) + ',' + y1 + ' ' + x + ',' + y1 + ' C' + (x - r * .5) + ',' + y1 + ' ' + (x - r * .8) + ',' + (y1 - 12) + ' ' + (x - 9 * u) + ',96 Z')); }); };
  }
  function figBlDx(F, q) {
    P(F, 'M210,412 C200,372 196,340 178,322 C96,310 40,250 44,176 C48,96 124,58 210,58 C296,58 372,96 376,176 C380,250 324,310 242,322 C224,340 220,372 210,412', 'color-mix(in srgb,#e8a0a0 26%,var(--pan))', 'var(--blad-edge)', 13); var LT = P(F, 'M210,300 L286,96 L372,160 Z', '#fff3b0', 'none', 0, { opacity: .3 }), SC = P(F, 'M210,470 V296', 'none', '#aeb6bc', 13); S('circle', { cx: 210, cy: 294, r: 8, fill: '#fff3b0', stroke: '#8a7430', 'stroke-width': 2 }, F); var TM = S('g', null, F); P(TM, 'M330,120 L318,136', 'none', TUMD, 9); [[300, 144, 15], [318, 156, 13], [290, 160, 13], [306, 170, 14], [284, 144, 10], [322, 140, 10]].forEach(function (c) { S('circle', { cx: c[0], cy: c[1], r: c[2], fill: TUM, stroke: '#fff', 'stroke-width': 1.4 }, TM); }); var FG = P(F, '', 'none', '#cfd8dd', 5, { 'stroke-linecap': 'round' }), BT = S('circle', { r: 7, fill: TUM, stroke: '#fff', 'stroke-width': 1.4, opacity: 0 }, F); q.show(X.tag(F, 300, 160, 404, 30, '菜花样，细蒂或广基', { color: C.red, size: 15.5, anchor: 'end' }), 600); K.text(F, 250, 440, '膀胱镜', { size: 15.5, bold: true, cls: 'halo' }); var L = K.text(F, 120, 210, '', { size: 18, bold: true, anchor: 'middle' });
    q.tick = function (t) { var c = (t % 5600) / 5600, a = c < .4 ? pr(c, .1, .4) : 1 - pr(c, .55, .85), x = 210 + 82 * a, y = 290 - 112 * a; FG.setAttribute('d', 'M210,296 L' + x.toFixed(1) + ',' + y.toFixed(1) + ' l' + (-3 + 4 * a) + ',-9 M' + x.toFixed(1) + ',' + y.toFixed(1) + ' l9,-3'); BT.setAttribute('cx', x + 5); BT.setAttribute('cy', y - 9); BT.setAttribute('opacity', c > .42 && c < .9 ? 1 : 0); L.textContent = c < .4 ? '先看清楚' : '再夹一块'; LT.setAttribute('opacity', (.24 + .08 * Math.sin(t / 300)).toFixed(2)); };
  }
  function drawBlTx(g, q) {
    var W = [['非肌层浸润性：Tis、Ta、T1', C.green, ['**经尿道膀胱肿瘤切除术（TURBT）**，切到正常肌层', '术后 **24 小时内**即刻灌注化疗', '中、高危继续维持灌注：丝裂霉素、表柔比星', '**卡介苗**最有效，一般术后 **2 周**开始']], ['肌层浸润性：T2–T4a', C.red, ['**新辅助治疗**（含铂化疗）', '**根治性膀胱切除 + 盆腔淋巴结清扫**', '男：连前列腺、精囊；女：连子宫、附件、阴道前壁', '**尿流改道**：原位新膀胱、回肠通道、输尿管皮肤造口']]];
    W.forEach(function (w, i) { var x = 20 + i * 466, G = S('g', null, g); S('rect', { x: x, y: 52, width: 454, height: 262, rx: 15, fill: K.mix(w[1], 7), stroke: w[1], 'stroke-width': 2 }, G); K.text(G, x + 18, 86, w[0], { size: 20, bold: true, color: w[1] }); var U = S('g', { transform: 'translate(' + (x + 384) + ',176) scale(.82)' }, G); P(U, 'M0,76 C-10,62 -58,52 -62,2 C-62,-52 62,-52 62,2 C58,52 10,62 0,76 Z', 'color-mix(in srgb,var(--fat) 30%,var(--pan))', i ? TUM : 'var(--blad-edge)', i ? 13 : 9); blob(U, i ? 46 : 38, -18, i ? 21 : 12, .26, 7, TUM, '#fff', 1); if (i === 0) P(U, 'M0,96 V20 L26,-8', 'none', '#aeb6bc', 7); else P(U, 'M-84,-66 L84,92 M84,-66 L-84,92', 'none', C.red, 6, { opacity: .75 }); w[2].forEach(function (s, k) { var n = Math.ceil(s.replace(/\*\*/g, '').length / 18.6), H = S('g', null, g), y = 120 + k * 49; S('circle', { cx: x + 30, cy: y - 5, r: 11, fill: K.mix(w[1], 30), stroke: w[1] }, H); K.text(H, x + 30, y, String(k + 1), { size: 13.5, bold: true, anchor: 'middle' }); X.rich(H, x + 48, y, s, { size: 15.5, width: 274, lh: 21 }); q.show(H, 700 + i * 2800 + k * 600); }); q.show(G, 200 + i * 700); });
    X.row(g, q, { x: 20, y: 326, w: 920, h: 148, fill: true, t0: 6200, step: 800, cards: [['T1 也要切膀胱的', ['**多发、复发或伴原位癌的 T1 高级别**', '**卡介苗无效**；非尿路上皮癌（鳞癌、腺癌）'], C.amber], ['不能或不愿切膀胱', ['保留膀胱的综合治疗：最大限度电切加化疗、放疗'], C.blue], ['晚期', ['全身治疗：**GC 方案**（吉西他滨加顺铂）、免疫、抗体偶联药物'], C.purple], ['鳞癌', ['多由**结石、感染**长期刺激'], C.orange]] }); X.banner(g, q, 20, 486, 920, '历年简答', '膀胱癌手术方式：**没到肌层电切加灌注，到了肌层切膀胱加清扫加改道**', 8600, { size: 15.5 });
  }

  /* ---------- 上尿路尿路上皮癌 ---------- */
  function figUt(F, q) {
    var U = A.uro(F, 210, 34, 1.14, { full: .6, sides: false }), TM = blob(U.g, -64, 72, 12, .28, 7, TUM, '#fff', 1), SD = blob(U.g, -37, 160, 6, .28, 7, TUM, '#fff', 2), CUT = P(U.g, 'M-58,8 C-104,0 -116,44 -110,80 C-106,116 -82,128 -56,118 C-52,150 -56,200 -44,232 C-40,250 -16,256 -8,240 C-14,220 -24,196 -24,150 C-24,110 -30,90 -34,60 C-36,36 -40,14 -58,8 Z', K.mix(C.green, 24), C.green, 3.4, { 'stroke-dasharray': '7 5', opacity: 0 }); q.show(X.tag(F, U.at(-64, 72)[0], U.at(-64, 72)[1], 14, 30, '肾盂癌', { color: C.red, size: 15.5, anchor: 'start' }), 500); q.show(X.tag(F, U.at(-37, 160)[0], U.at(-37, 160)[1], 406, 180, '沿尿路多处长', { color: C.amber, size: 15.5, anchor: 'end' }), 1900); q.show(X.tag(F, U.at(-20, 236)[0], U.at(-20, 236)[1], 14, 366, '连输尿管开口处的\n膀胱壁一起切', { color: C.green, size: 15, anchor: 'start' }), 4600); K.text(F, 210, 456, '一刀要切掉整条尿路', { size: 16.5, bold: true, anchor: 'middle' }); q.tick = function (t) { CUT.setAttribute('opacity', .9 * pr(t, 3600, 5000)); TM.setAttribute('d', blobD(-64, 72, 9 + 5 * pr(t, 300, 3000), .28, 7, 1)); SD.setAttribute('opacity', pr(t, 1400, 2400)); U.hydro(.5 * pr(t, 600, 3400), 0); };
  }

  /* ---------- 前列腺癌 ---------- */
  function figPca(F, q) {
    var V = A.pelvis(F, 14, 14, .98, { full: .4 }), TM = blob(V.g, 196, 180, 9, .25, 7, TUM, '#fff', 1), FG = P(V.g, 'M286,330 C272,300 268,270 262,236 C258,214 250,200 236,190', 'none', '#f0c8a8', 19, { 'stroke-linecap': 'round' }), BM = S('g', null, V.g); [[322, 90], [318, 130], [326, 168]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 8, fill: '#fff', stroke: TUM, 'stroke-width': 3 }, BM); }); q.show(X.tag(F, 14 + 196 * .98, 14 + 182 * .98, 20, 372, '外周带硬结节', { color: C.red, size: 15.5, anchor: 'start' }), 600); q.show(X.tag(F, 14 + 262 * .98, 14 + 236 * .98, 404, 372, '直肠指诊', { color: C.blue, size: 15.5, anchor: 'end' }), 1600); q.show(X.tag(F, 14 + 322 * .98, 14 + 96 * .98, 404, 28, '骨转移：成骨性', { color: C.yellow, size: 15.5, anchor: 'end' }), 4200); K.text(F, 210, 420, '指诊发现硬结 + PSA 升高', { size: 17.5, bold: true, anchor: 'middle' }); K.text(F, 210, 450, '→ MRI → 穿刺活检确诊', { size: 17, bold: true, anchor: 'middle', color: C.red }); q.tick = function (t) { TM.setAttribute('d', blobD(196, 180, 7 + 5 * pr(t, 300, 4000), .25, 7, 1)); FG.setAttribute('transform', 'translate(' + (3 * Math.sin(t / 420)).toFixed(1) + ',' + (4 * Math.sin(t / 420)).toFixed(1) + ')'); BM.setAttribute('opacity', pr(t, 3800, 5200)); };
  }
  function drawPcaTx(g, q) {
    var W = [['局限在前列腺内', '≤T2，N0M0', C.green, ['**根治性前列腺切除**（连精囊）', '或根治性放疗，效果相近', '低危、高龄：**主动监测**']], ['局部进展', '≥T3 或 N1，M0', C.amber, ['手术或放疗为基础的**综合治疗**', '不能手术：内分泌治疗']], ['有转移', 'M1', C.red, ['**内分泌治疗为基础**（去势）', '骨痛：姑息放疗', '多西他赛化疗']]];
    W.forEach(function (w, i) { var x = 20 + i * 310, G = S('g', null, g); S('rect', { x: x, y: 52, width: 300, height: 182, rx: 15, fill: K.mix(w[2], 8), stroke: w[2], 'stroke-width': 1.9 }, G); K.text(G, x + 16, 84, w[0], { size: 19, bold: true, color: w[2] }); K.text(G, x + 284, 84, w[1], { size: 14, bold: true, anchor: 'end' }); w[3].forEach(function (s, k) { X.rich(G, x + 16, 120 + k * 36, '• ' + s, { size: 15.5, width: 276 }); }); q.show(G, 300 + i * 1200); });
    // 雄激素轴
    K.text(g, 20, 266, '内分泌治疗：断掉雄激素', { size: 18, bold: true, color: C.purple }); var BX = [['下丘脑\n垂体', 74], ['睾丸', 262], ['睾酮', 432], ['前列腺癌', 622]].map(function (b, i) { return K.box(g, b[1] - 54, 282, 108, 56, b[0], { color: [C.blue, C.amber, C.orange, C.red][i], size: 16, bold: true }).g; }); [[132, 204], [320, 374], [490, 564]].forEach(function (l) { K.arrow(g, l[0], 310, l[1], 310, { color: C.mut, w: 3.4 }); }); [[168, 'LHRH 激动剂、拮抗剂', '戈舍瑞林、亮丙瑞林；地加瑞克', C.blue], [347, '手术去势', '双侧睾丸切除', C.amber], [527, '抗雄激素药', '比卡鲁胺、阿帕他胺', C.red]].forEach(function (c, i) { var G = S('g', null, g); P(G, 'M' + (c[0] - 9) + ',301 l18,18 M' + (c[0] + 9) + ',301 l-18,18', 'none', c[3], 6); K.text(G, i === 1 ? c[0] : c[0], i === 1 ? 356 : 356, c[1], { size: 14, bold: true, anchor: 'middle', color: c[3] }).setAttribute('x', [112, 347, 527][i]); K.text(G, [112, 347, 527][i], 376, c[2], { size: 12.5, anchor: 'middle' }); q.show(G, 4200 + i * 900); });
    X.stack(g, q, { x: 700, y: 246, w: 240, h: 140, t0: 6200, step: 800, cards: [['去势抵抗', ['去势后 **PSA 又升高**或进展；加新型抗雄激素药、阿比特龙、化疗'], C.purple]] }); X.row(g, q, { x: 20, y: 398, w: 920, h: 82, fill: true, t0: 7000, step: 600, cards: [['Gleason 评分', ['主要加次要分级，2–10 分：**6 低危，7 中危，≥8 高危**'], C.red], ['病理', ['95% 以上是**腺泡腺癌**；骨转移多为**成骨性**'], C.blue]] }); X.banner(g, q, 20, 490, 920, '和增生用药别混', '抑制睾酮变双氢睾酮的**非那雄胺**治增生；**去势**治转移癌', 8200, { size: 15.5 });
  }

  /* ---------- 睾丸肿瘤 ---------- */
  function drawTestis(g, q) {
    var M = [['卵黄囊瘤', '几乎全部 ↑', '—', '婴幼儿最多'], ['胚胎癌', '70% ↑', '40%–60% ↑', '两项都可能高'], ['畸胎瘤', '50% ↑', '—', ''], ['绒毛膜癌', '正常', '100% ↑', '可有男性乳房发育'], ['纯精原细胞瘤', '正常', '10%–30% ↑', 'AFP 高要想到混杂']], gr = K.grid(g, { x: 20, y: 52, cols: [150, 140, 150, 180], rh: 44, hh: 38, size: 15.5, head: ['肿瘤', 'AFP', 'HCG', '记住'], hcolor: function (c) { return [null, C.red, C.blue, null][c]; }, rows: M, color: function (r, c) { return c === 1 && r < 3 ? C.red : c === 2 && (r === 1 || r > 2) ? C.blue : null; }, boldCell: function (r, c) { return r === 1 || r === 3 && c === 2 || r === 0 && c === 1; } }); q.show(gr.g, 100); M.forEach(function (m, i) { q.at(700 + i * 1000, function () { gr.hlRow(i); }); }); q.at(5900, function () { gr.hlRow(-1); });
    X.stack(g, q, { x: 652, y: 52, w: 288, h: 258, t0: 1800, step: 1000, cards: [['2025.01 选择', ['伴 **AFP 升高**的睾丸肿瘤：**胚胎癌**（卵黄囊瘤也升高，精原细胞瘤不升高）'], C.red], ['谁会得', ['**15–34 岁**男性最常见的实体瘤；**隐睾** 3–14 倍，早做下降固定也不能完全防止'], C.amber]] });
    X.row(g, q, { x: 20, y: 322, w: 920, h: 148, fill: true, t0: 4200, step: 900, cards: [['表现', ['**无痛**性睾丸肿大，质硬、**沉重**；**透光试验阴性**', '隐睾者：腹股沟或腹部肿块增大'], C.purple], ['分类', ['生殖细胞瘤 90%–95%：精原细胞瘤和非精原细胞瘤'], C.blue], ['转移', ['先到**肾门水平**的腹主动脉旁淋巴结，不是腹股沟'], C.orange], ['治疗', ['尽早**根治性睾丸切除**', '精原细胞瘤：**放疗敏感**；非精原：化疗、腹膜后淋巴结清扫'], C.green]] }); X.banner(g, q, 20, 482, 920, '别误诊', '睾丸肿瘤出血坏死时红肿疼痛，容易当成**急性附睾炎**', 7600, { size: 15.5 });
  }
  function figPenile(F, q) {
    var V = A.pelvis(F, 14, 14, .98, { full: .4 }), TM = blob(V.g, 34, 322, 13, .34, 8, TUM, '#fff', 1), ND = S('g', null, V.g); [[42, 150], [54, 132], [36, 126]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 10, ry: 7, fill: C.yellow, stroke: '#7a5a00', 'stroke-width': 1.6 }, ND); }); var PA = P(V.g, 'M34,310 C24,260 26,200 44,152', 'none', C.amber, 4, { 'stroke-dasharray': '7 6' }); q.show(X.tag(F, 14 + 34, 14 + 316, 150, 388, '阴茎头菜花样肿物', { color: C.red, size: 15.5, anchor: 'start' }), 500); q.show(X.tag(F, 14 + 46, 14 + 134, 200, 40, '腹股沟淋巴结', { color: C.amber, size: 15.5, anchor: 'start' }), 2200); K.text(F, 210, 446, '包茎、包皮过长要早处理', { size: 17.5, bold: true, anchor: 'middle' }); q.tick = function (t) { TM.setAttribute('d', blobD(34, 322, 8 + 8 * pr(t, 300, 4000), .34, 8, 1)); ND.setAttribute('opacity', pr(t, 2400, 4200)); PA.setAttribute('stroke-dashoffset', (-t / 40).toFixed(1)); };
  }

  X.page({
    title: '泌尿系肿瘤图解', sub: '第五十五章：肾癌、肾母细胞瘤、膀胱癌、肾盂癌、前列腺癌、睾丸肿瘤。2025.01 考了膀胱癌确诊和睾丸肿瘤标志物',
    items: [
      { id: 'hem', name: '无痛血尿查什么', short: '无痛血尿', group: '总览', ref: '564–576', tourMs: 9000, draw: drawHem, title: '中老年无痛血尿：从肾查到膀胱', cap: '肾癌、肾盂癌、膀胱癌都会；前列腺癌多无血尿', cards: [['首选检查', ['超声筛查；膀胱镜加 CTU 查全尿路'], C.red]], key: '血尿自己停了，是最容易误事的“好转”' },
      { id: 'rcc', name: '肾癌的表现', short: '肾癌表现', group: '肾', ref: '564', exam: ['历年简答'], fig: figRcc, title: '肾癌三联征：血尿、腰痛、肿块', cap: '早期多无症状，约 60% 体检发现；三联征齐全多为晚期', cards: [
        ['三联征', ['**血尿**（最常见，间歇、无痛、肉眼）、**疼痛**、**肿块**'], C.red],
        ['副瘤综合征（10%–20%）', ['发热、**高血压**（肾素）、**红细胞增多**（促红素）、**高血钙**'], C.purple],
        ['左侧精索静脉曲张', ['左肾静脉癌栓；**平卧不消失**'], C.blue],
        ['转移', ['**肺、骨**、肝、肾上腺'], C.amber],
        ['危险因素', ['吸烟、肥胖、高血压、**VHL 基因**'], C.green]], key: '红细胞增多加血尿加腰部肿块，想到肾癌', extra: [['教材外的补充', ['“肾癌所致精索静脉曲张平卧不消失”是通行说法，第 10 版只写可发生同侧精索静脉曲张。']]] },
      { id: 'ct', name: '三种肾肿瘤的影像', short: '肾肿瘤影像', group: '肾', ref: '564–568、572–573', exam: ['高频选择'], tourMs: 11200, draw: drawCt, title: '强化的是肾癌，有脂肪的是错构瘤', cap: '肾癌快进快退；错构瘤 CT 值 < −20 HU；肾盂癌充盈缺损', cards: [['错构瘤', ['最常见的肾良性肿瘤；<4 cm 观察，≥4 cm 或长得快考虑肾部分切除'], C.green]], key: 'CT 值负数＝脂肪＝错构瘤' },
      { id: 'rcctx', name: '肾癌的分期与手术', short: '肾癌手术', group: '肾', ref: '565–566', tourMs: 12200, draw: drawRccTx, title: '肾癌：4 厘米、7 厘米、静脉、筋膜', cap: 'T1 ≤7 cm 首选肾部分切除；放化疗都不敏感', cards: [['分期', ['T1a ≤4；T1b ≤7；T2 >7；T3 侵及静脉或肾周脂肪；T4 穿出肾周筋膜或侵及同侧肾上腺'], C.amber]], key: '肾癌不靠放疗化疗，靠手术、靶向和免疫' },
      { id: 'wilms', name: '肾母细胞瘤', short: '肾母细胞瘤', group: '肾', ref: '566–567', exam: ['高频选择'], fig: figWilms, title: '小孩肚子里摸到硬块：先想肾母细胞瘤', cap: '5 岁以前；无症状腹部肿块；手术加化疗放疗', cards: [
        ['特点', ['儿童**最常见**的肾恶性肿瘤，**80% 在 5 岁前**'], C.red],
        ['表现', ['**无症状腹部肿块**（>90%）；血尿只有约 20%'], C.amber],
        ['治疗', ['**手术加化疗加放疗**，5 年生存率 >90%', '化疗：**放线菌素 D、长春新碱**；术后放疗不晚于 10 天'], C.green],
        ['鉴别', ['**神经母细胞瘤**：有结节、近中线，**VMA** 升高', '巨大肾积水：囊性'], C.blue]], key: '检查时动作要轻，不要反复按压肿块' },
      { id: 'bl', name: '膀胱癌分期', short: '膀胱癌分期', group: '膀胱', ref: '568–570', exam: ['高频选择'], tourMs: 11800, draw: drawBl, title: '膀胱癌：有没有到肌层，决定留不留膀胱', cap: 'Tis、Ta、T1 非肌层浸润；T2 及以上肌层浸润', cards: [['病因', ['吸烟（约 50%）；联苯胺、β-萘胺等芳香胺；结石、感染、血吸虫（鳞癌）'], C.amber]], key: 'T1 到固有层，T2 到肌层' },
      { id: 'bldx', name: '膀胱癌的诊断', short: '膀胱癌诊断', group: '膀胱', ref: '570', exam: ['2025.01 选择'], fig: figBlDx, title: '膀胱癌确诊：膀胱镜加活检', cap: '间歇性无痛全程肉眼血尿；超声首选筛查', cards: [
        ['2025.01 原题', ['主要确诊方法：**膀胱镜加活检**'], C.red],
        ['血尿', ['80%–90% 首发：**间歇、无痛、全程肉眼**', '血量多少和恶性程度**不一致**'], C.orange],
        ['刺激症状', ['尿频尿急尿痛为首发：多为**原位癌或肌层浸润**'], C.amber],
        ['其他检查', ['超声首选（>0.5 cm）；尿细胞学、**FISH**；MRI 看肌层；CTU 看上尿路'], C.blue],
        ['不宜做膀胱镜', ['尿道狭窄、急性膀胱炎、膀胱容量过小'], C.purple]], key: '无痛血尿找膀胱镜，治不好的膀胱炎也要找膀胱镜' },
      { id: 'bltx', name: '膀胱癌的治疗', short: '膀胱癌治疗', group: '膀胱', ref: '571–572', exam: ['历年简答'], tourMs: 12500, draw: drawBlTx, title: '浅的电切加灌注，深的切膀胱', cap: 'TURBT 既是诊断也是治疗；灌注首选卡介苗',
        ans: ['非肌层浸润性（Tis、Ta、T1）：经尿道膀胱肿瘤切除术（TURBT），术后辅助膀胱灌注化疗或卡介苗免疫治疗；24 小时内即刻灌注化疗', '高危非肌层浸润性（多发、复发或伴原位癌的 T1 高级别肿瘤，卡介苗治疗无效，非尿路上皮癌）：根治性膀胱切除术', '肌层浸润性（T2–T4a，N0–x，M0）：新辅助治疗联合根治性膀胱切除术和盆腔淋巴结清扫术，术后尿流改道（原位新膀胱、回肠通道、输尿管皮肤造口）', '不能耐受或不愿切除者：保留膀胱的综合治疗，辅以化疗和放疗', '转移性：全身治疗，含铂化疗、免疫治疗等'], cards: [['复发', ['非肌层浸润性复发率 50%–70%，约 15% 进展为肌层浸润'], C.amber]], key: '卡介苗灌注：最有效的膀胱内免疫治疗' },
      { id: 'utuc', name: '肾盂癌与输尿管癌', short: '肾盂输尿管癌', group: '膀胱', ref: '572–573', fig: figUt, title: '肾盂癌：连肾带管一起切', cap: '根治性肾、输尿管全长切除，包括膀胱袖状切除', cards: [
        ['为什么切这么多', ['尿路上皮癌**多中心**起病，沿尿路播散'], C.red],
        ['标准手术', ['**病肾 + 全长输尿管 + 输尿管开口处膀胱壁**'], C.green],
        ['表现', ['间歇性无痛血尿，可有**条状血块**；早期就有淋巴转移'], C.orange],
        ['诊断', ['**CTU** 充盈缺损；尿细胞学、FISH；输尿管镜活检'], C.blue],
        ['随访', ['术后 **20%–50%** 会再长膀胱癌，要定期膀胱镜'], C.purple]], key: '肾癌切肾，肾盂癌切肾加整条输尿管' },
      { id: 'pca', name: '前列腺癌的诊断', short: '前列腺癌诊断', group: '前列腺与睾丸', ref: '573–576', exam: ['高频选择'], fig: figPca, title: '前列腺癌：硬结节加 PSA 高', cap: '外周带；穿刺活检确诊；骨转移为成骨性', cards: [
        ['早期', ['多**没有症状**，体检或前列腺增生术后发现'], C.green],
        ['PSA', ['正常 **0–4 ng/ml**；**>10** 高度怀疑'], C.red],
        ['影像', ['**多参数 MRI**：T₂ 低信号；骨扫描、PSMA PET-CT 查转移'], C.blue],
        ['确诊', ['**超声引导下穿刺活检**，在 PSA 和 MRI 之后做'], C.purple],
        ['转移', ['淋巴结和**骨**最多：骨痛、病理性骨折、截瘫'], C.orange]], key: '老年男性腰背痛加 PSA 高：先查前列腺' },
      { id: 'pcatx', name: '前列腺癌的治疗', short: '前列腺癌治疗', group: '前列腺与睾丸', ref: '576', tourMs: 11800, draw: drawPcaTx, title: '局限的切掉，转移的去势', cap: '局限性根治手术或放疗；转移性内分泌治疗', cards: [['去势', ['手术去势：双侧睾丸切除；药物去势：LHRH 激动剂、拮抗剂'], C.purple]], key: '前列腺癌靠雄激素活，去势就是断粮' },
      { id: 'testis', name: '睾丸肿瘤', short: '睾丸肿瘤', group: '前列腺与睾丸', ref: '577–578', exam: ['2025.01 选择'], tourMs: 11200, draw: drawTestis, title: '睾丸肿瘤：看 AFP 和 HCG', cap: 'AFP 升高：卵黄囊瘤、胚胎癌；HCG：绒毛膜癌 100%', cards: [['诊断', ['病侧睾丸增大、质硬、沉重感，透光试验阴性'], C.purple]], key: '纯精原细胞瘤 AFP 不高；AFP 一高就不是纯的' },
      { id: 'penile', name: '阴茎癌', short: '阴茎癌', group: '前列腺与睾丸', ref: '576–577', fig: figPenile, title: '阴茎癌：和包茎、HPV 有关', cap: '40–60 岁；绝大多数为鳞癌；转移到腹股沟淋巴结', cards: [
        ['病因', ['**包茎、包皮过长**、包皮垢、**HPV**、吸烟'], C.red],
        ['表现', ['阴茎头丘疹、溃疡 → **菜花样**，恶臭；少侵尿道'], C.orange],
        ['诊断', ['**活检**；和尖锐湿疣、硬下疳区分'], C.blue],
        ['治疗', ['局部、部分或全切；分化差或淋巴转移：**腹股沟淋巴结清扫**'], C.green]], key: '绝大多数是鳞癌，先走淋巴' }
    ],
    tableName: '一表速查',
    table: X.table(['考点', '答案'], [['泌尿系恶性肿瘤前三', '前列腺癌、膀胱癌、肾癌'], ['肾癌三联征', '血尿、疼痛、肿块'], ['肾癌最常见病理', '透明细胞癌（70%–80%）'], ['肾癌 T1 / T2 分界', '7 cm（T1a ≤4）'], ['错构瘤', '含脂肪，CT < −20 HU；≥4 cm 手术'], ['肾母细胞瘤', '5 岁前，无症状腹部肿块'], ['膀胱癌确诊', '膀胱镜 + 活检'], ['非肌层浸润', 'Tis、Ta、T1：TURBT + 灌注'], ['肌层浸润', 'T2 以上：根治性切除 + 清扫 + 改道'], ['灌注首选免疫制剂', '卡介苗'], ['肾盂癌手术', '肾 + 全长输尿管 + 膀胱袖状切除'], ['PSA', '0–4；>10 ng/ml 高度怀疑'], ['前列腺癌骨转移', '成骨性'], ['Gleason', '6 低危，7 中危，≥8 高危'], ['AFP 升高', '卵黄囊瘤、胚胎癌（70%）、畸胎瘤（50%）']]),
    quiz: [
      { id: 'hem', q: '中老年人间歇性无痛肉眼血尿，首先应考虑', o: ['泌尿系结石', '泌尿系肿瘤', '急性膀胱炎', '前列腺炎'], a: 1, why: '以膀胱癌最多见。' },
      { id: 'rcc', q: '肾癌三联征是', o: ['发热、高血压、贫血', '血尿、腰痛、肿块', '尿频、尿急、尿痛', '血尿、脓尿、蛋白尿'], a: 1, why: '三者俱全多属晚期。' },
      { id: 'rcc', q: '肾癌最常见的病理类型是', o: ['嫌色细胞癌', '乳头状细胞癌', '透明细胞癌', '集合管癌'], a: 2, why: '占 70%–80%。' },
      { id: 'ct', q: '肾肿块 CT 值 −50 HU，超声强回声，诊断为', o: ['肾癌', '肾血管平滑肌脂肪瘤', '肾囊肿', '肾盂癌'], a: 1, why: '含脂肪组织。' },
      { id: 'rcctx', q: '直径 3 cm 的局限性肾癌，首选', o: ['放疗', '化疗', '肾部分切除术', '观察'], a: 2, why: 'T1a 期。' },
      { id: 'rcctx', q: '关于肾癌治疗，正确的是', o: ['对放疗敏感', '对化疗敏感', '对放化疗均不敏感', '首选内分泌治疗'], a: 2, why: '晚期用靶向联合免疫。' },
      { id: 'wilms', q: '肾母细胞瘤最常见的表现是', o: ['肉眼血尿', '无症状腹部肿块', '腰痛', '高热'], a: 1, why: '见于 90% 以上患儿。' },
      { id: 'bl', q: '膀胱癌侵犯上皮下结缔组织，未到肌层，属于', o: ['Ta', 'T1', 'T2', 'T3'], a: 1, why: '仍属非肌层浸润性。' },
      { id: 'bl', q: '膀胱癌最重要的致病危险因素是', o: ['吸烟', '饮酒', '高盐饮食', '肥胖'], a: 0, why: '约 50% 与吸烟有关。' },
      { id: 'bldx', q: '膀胱癌的主要确诊方法是', o: ['尿细胞学', '超声', '膀胱镜加活检', 'IVU'], a: 2, why: '2025.01 原题。' },
      { id: 'bltx', q: 'Ta 期膀胱尿路上皮癌首选', o: ['根治性膀胱切除术', '经尿道膀胱肿瘤切除术', '放疗', '全身化疗'], a: 1, why: '术后膀胱灌注。' },
      { id: 'bltx', q: '最有效的膀胱内免疫治疗制剂是', o: ['丝裂霉素', '卡介苗', '干扰素', '表柔比星'], a: 1, why: '一般术后 2 周使用。' },
      { id: 'bltx', q: 'T2 期膀胱癌的标准治疗是', o: ['TURBT 加灌注', '新辅助治疗加根治性膀胱切除加盆腔淋巴结清扫', '单纯放疗', '膀胱部分切除'], a: 1, why: '肌层浸润性。' },
      { id: 'utuc', q: '肾盂癌的标准手术范围是', o: ['肾部分切除', '单纯肾切除', '肾、全长输尿管及膀胱袖状切除', '肾加肾上腺切除'], a: 2, why: '尿路上皮癌多中心性。' },
      { id: 'pca', q: '确诊前列腺癌的方法是', o: ['直肠指诊', 'PSA', '前列腺穿刺活检', '经直肠超声'], a: 2, why: '其余三项只用于筛查和初步判断。' },
      { id: 'pca', q: '前列腺癌骨转移多为', o: ['溶骨性', '成骨性', '囊性', '混合性'], a: 1, why: '可用全身骨扫描发现。' },
      { id: 'pcatx', q: '转移性前列腺癌的基础治疗是', o: ['根治性切除', '内分泌治疗', '免疫治疗', '观察'], a: 1, why: '去势或抗雄激素。' },
      { id: 'testis', q: '伴有 AFP 升高的睾丸肿瘤是', o: ['纯精原细胞瘤', '胚胎癌', '间质细胞瘤', '绒毛膜癌'], a: 1, why: '2025.01 原题。约 70% 升高。' },
      { id: 'testis', q: '与睾丸肿瘤关系最密切的因素是', o: ['包茎', '隐睾', '精索静脉曲张', '吸烟'], a: 1, why: '发生率为正常人的 3–14 倍。' },
      { id: 'penile', q: '阴茎癌最常见的转移途径是', o: ['血行', '腹股沟淋巴结', '直接蔓延到尿道', '种植'], a: 1, why: '绝大部分为鳞癌。' }
    ]
  });
})();
