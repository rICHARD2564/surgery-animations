/* 泌尿外科总论与感染图解：按人卫《外科学》第 10 版第四十九、五十二章（p512–522、538–552）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;
  var URI = '#e2c13a', RED = '#c8283a';

  /* ---------- 血尿 ---------- */
  function figHeme(F, q) {
    var U = A.uro(F, 210, 34, 1.16, { full: .7, sides: false }), n = U.uR.getTotalLength(), WM = [], BC = [], i; for (i = 0; i < 3; i++) WM.push(P(U.g, '', 'none', '#6d1220', 7, { 'stroke-linecap': 'round' })); for (i = 0; i < 6; i++) BC.push(S('path', { d: 'M0,0 q7,-9 14,-2 q5,9 -5,12 q-13,2 -9,-10 Z', fill: '#e2354a', stroke: '#7a0f1f', 'stroke-width': 1 }, U.g));
    q.show(X.tag(F, U.at(-70, 60)[0], U.at(-70, 60)[1], 14, 220, '肾、输尿管来的\n暗红，蚯蚓状血块', { color: C.orange, size: 15, anchor: 'start' }), 700); q.show(X.tag(F, U.at(16, 262)[0], U.at(16, 262)[1], 406, 250, '膀胱来的\n鲜红，血块大小不等', { color: C.red, size: 15, anchor: 'end' }), 2200); K.text(F, 210, 458, '1000 ml 尿里有 1 ml 血，肉眼就看得见', { size: 15, bold: true, anchor: 'middle' });
    q.tick = function (t) { WM.forEach(function (w, k) { var u = (t / 5200 + k / 3) % 1, d = '', j; for (j = 0; j <= 10; j++) { var p = U.uR.getPointAtLength(n * Math.min(1, u * .9 + j * .012)); d += (j ? ' L' : 'M') + (p.x + 1.6 * Math.sin(j * 1.4)).toFixed(1) + ',' + p.y.toFixed(1); } w.setAttribute('d', d); }); BC.forEach(function (b, k) { b.setAttribute('transform', 'translate(' + (-26 + (k * 17) % 50 + 3 * Math.sin(t / 700 + k)).toFixed(1) + ',' + (258 + (k * 11) % 20 + 2 * Math.cos(t / 600 + k)).toFixed(1) + ')'); }); U.fill.style.fill = K.mix(C.red, 26 + 30 * pr(t, 400, 4200)); };
  }

  /* ---------- 尿三杯 ---------- */
  function drawCup(g, q) {
    S('rect', { x: 20, y: 52, width: 290, height: 336, rx: 14, class: 'pc' }, g); var U = A.uro(g, 165, 62, .92, { full: .6, sides: false }), HL = [S('circle', { cx: 0, cy: 330, r: 17, fill: 'none', stroke: C.amber, 'stroke-width': 5 }, U.g), S('circle', { cx: 0, cy: 292, r: 20, fill: 'none', stroke: C.red, 'stroke-width': 5 }, U.g), S('g', null, U.g)]; [[-70, 66, 52], [70, 66, 52], [0, 256, 54]].forEach(function (c) { S('ellipse', { cx: c[0], cy: c[1], rx: c[2] * .72, ry: c[2], fill: 'none', stroke: C.purple, 'stroke-width': 5 }, HL[2]); });
    var CP = [['第一杯', '最初 5–10 ml'], ['第二杯', '中间一段'], ['第三杯', '最后 2–3 ml']].map(function (c, i) { var x = 336 + i * 118, G = S('g', null, g); P(G, 'M' + x + ',76 L' + (x + 12) + ',196 H' + (x + 82) + ' L' + (x + 94) + ',76', 'none', 'var(--mut)', 3); var L = P(G, 'M' + (x + 4) + ',112 L' + (x + 13) + ',193 H' + (x + 81) + ' L' + (x + 90) + ',112 Z', URI); K.text(G, x + 47, 220, c[0], { size: 17, bold: true, anchor: 'middle' }); K.text(G, x + 47, 240, c[1], { size: 13, anchor: 'middle' }); return L; });
    var ROW = [['第一杯不正常', '病在**尿道**', C.amber, [1, 0, 0]], ['第三杯不正常', '病在**膀胱颈或后尿道**', C.red, [0, 0, 1]], ['三杯都不正常', '病在**膀胱或上尿路**', C.purple, [1, 1, 1]]], RC = [], cur = -1, user = false; ROW.forEach(function (r, i) { var y = 256 + i * 45, G = S('g', { cursor: 'pointer' }, g), b = S('rect', { x: 322, y: y, width: 360, height: 40, rx: 10, 'stroke-width': 1.7 }, G); K.text(G, 336, y + 26, r[0], { size: 16, bold: true, color: r[2] }); X.rich(G, 470, y + 26, r[1], { size: 15.5, width: 206 }); RC.push(b); G.addEventListener('click', function () { user = true; show(i); }); });
    function show(i) { cur = i; CP.forEach(function (c, k) { c.style.fill = ROW[i][3][k] ? RED : URI; }); HL.forEach(function (h, k) { h.setAttribute('opacity', k === i ? 1 : 0); }); RC.forEach(function (r, k) { r.setAttribute('fill', k === i ? K.mix(ROW[k][2], 26) : 'var(--pan)'); r.setAttribute('stroke', k === i ? ROW[k][2] : 'var(--line)'); }); }
    X.stack(g, q, { x: 694, y: 52, w: 246, h: 336, t0: 1800, step: 1000, cards: [['怎么留', ['一次尿**不能中断**，分三段接'], C.blue], ['镜下标准', ['离心尿沉渣每高倍视野', '红细胞 **>3**：镜下血尿', '白细胞 **>5**：脓尿'], C.red], ['淋病', ['**第一杯**脓尿最明显'], C.amber]] });
    X.row(g, q, { x: 20, y: 400, w: 920, h: 126, fill: true, t0: 4600, step: 900, cards: [['终末血尿', ['**肾结核**（结核性膀胱炎）、膀胱颈和三角区病变'], C.red], ['全程无痛血尿', ['**肿瘤**：肾癌、肾盂癌、膀胱癌'], C.purple], ['血尿加疼', ['**结石**、膀胱炎'], C.orange], ['假的血尿', ['大黄、利福平、酚酞染色；溶血的血红蛋白尿；挤压的肌红蛋白尿'], C.green]] }); show(0); q.tick = function (t) { if (user) return; var i = Math.floor(t / 2400) % 3; if (i !== cur) show(i); };
  }

  /* ---------- 排尿症状 ---------- */
  function figLuts(F, q) {
    (function () { var A = window.Atlas, mx = A.mx; A.solid(F, 'M112,62 C70,116 74,240 162,276 C176,282 184,290 186,304 V396 H234 V304 C236,290 244,282 258,276 C346,240 350,116 308,62 C296,58 288,66 292,76 C318,122 314,226 244,256 C230,262 222,272 221,286 L220,392 H200 L199,286 C198,272 190,262 176,256 C106,226 102,122 128,76 C132,66 124,58 112,62 Z', 'var(--blad)', { ao: 9, aoo: .5, rim: 2.4, sw: 1.4 }); A.line(F, 'M124,86 C102,132 112,222 178,252 M296,86 C318,132 308,222 242,252', mx('var(--muc)', 80, '#fff1ea'), 3.4, .8); })(); var UG = window.Atlas.solid(F, 'M116,118 C104,168 112,228 176,254 C190,260 199,272 200,290 V300 H220 V290 C221,272 230,260 244,254 C308,228 316,168 304,118 Z', URI, { ao: 20, aoo: .35, rim: 2.6, sw: .8 }), U = UG; UG.setAttribute('opacity', .84); S('ellipse', { cx: 210, cy: 118, rx: 94, ry: 9, fill: window.Atlas.mx(URI, 66, '#fff'), 'fill-opacity': .55, class: 'flat' }, F); var ST = S('g', null, F), SB = window.Atlas.solid(ST, 'M-24,-4 C-22,-14 -16,-20 -8,-19 C-2,-26 10,-24 15,-16 C26,-14 28,-2 23,5 C24,15 14,22 5,20 C-4,26 -16,20 -18,12 C-26,10 -28,2 -24,-4 Z', '#d8cfb4', { ao: 11, aoo: .55, rim: 2.4, sw: 1.3, edge: '#6b5b3a' }); window.Atlas.line(SB.inner, 'M-14,-8 q6,4 2,10 M2,-14 q8,6 2,12 M10,2 q-6,6 2,12 M-8,10 q6,-2 8,4 M-18,2 h.1 M8,-8 h.1 M-2,4 h.1 M16,8 h.1', '#8d7d55', 1.6, .7); var DT = [], i; for (i = 0; i < 9; i++) DT.push(S('circle', { r: 6, fill: URI }, F)); var L = K.text(F, 210, 440, '', { size: 19, bold: true, anchor: 'middle' }); q.show(X.tag(F, 212, 256, 30, 330, '膀胱结石像活塞', { color: C.amber, size: 15, anchor: 'start' }), 600);
    q.tick = function (t) { var c = (t % 5200) / 5200, bl = c > .42 && c < .74, y = c < .34 ? 170 : c < .42 ? 170 + 94 * (c - .34) / .08 : bl ? 264 : c < .82 ? 264 - 94 * (c - .74) / .08 : 170, x = 210 + (y < 262 ? 46 * Math.sin(c * 6.28) : 0); ST.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') scale(1.1)'); DT.forEach(function (d, k) { var u = (t / 700 + k / 9) % 1; d.setAttribute('cx', 210 + 3 * Math.sin(k)); d.setAttribute('cy', (296 + 130 * u).toFixed(1)); d.setAttribute('opacity', bl ? 0 : 1); }); L.textContent = bl ? '尿流突然中断' : '换个姿势又能尿'; L.style.fill = bl ? C.red : C.green; };
  }

  /* ---------- 尿失禁 ---------- */
  // 让 Atlas 画出来的块也能像普通路径那样用 setAttribute('d', …) 改形状
  function plDyn(G) { var raw = G.setAttribute.bind(G); G.setAttribute = function (a, v) { if (a === 'd') G.set(v); else raw(a, v); }; return G; }
  function plWall(G, w) { var A = window.Atlas, W = S('g', { class: 'flat', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, G), L = [[w + 2.4, A.mx('var(--blad)', 44, A.DK)], [w, 'var(--blad)'], [w * .42, A.mx('var(--blad)', 62, '#ffe6cf')], [w * .9, A.mx('var(--blad)', 58, A.DK)]].map(function (q, i) { return S('path', { stroke: q[1], 'stroke-width': q[0], 'stroke-dasharray': i === 3 ? '1.2 7' : null, 'stroke-opacity': i === 3 ? .5 : i === 2 ? .6 : 1 }, W); }); W.set = function (d) { L.forEach(function (p) { p.setAttribute('d', d); }); }; return plDyn(W); }
  function drawIncont(g, q) {
    var W = [['持续性（真性）', C.red, '一直漏，膀胱是空的'], ['充溢性（假性）', C.amber, '憋满了溢出来'], ['急迫性', C.purple, '一急就憋不住'], ['压力性', C.blue, '咳嗽、大笑时漏']], DP = [], BD = [];
    W.forEach(function (w, i) { var x = 20 + i * 233, cx = x + 110, G = S('g', null, g); S('rect', { x: x, y: 52, width: 221, height: 246, rx: 14, class: 'pc' }, G); K.text(G, cx, 80, w[0], { size: 18, bold: true, anchor: 'middle', color: w[1] }); var f = P(G, '', URI, 'none', 0, { opacity: .8 }), b = plWall(G, 10), z = P(G, 'M' + (cx - 20) + ',214 h12 M' + (cx + 8) + ',214 h12', 'none', i === 0 ? 'var(--line)' : C.green, 10); if (i === 0) P(G, 'M' + (cx - 24) + ',204 l16,20 M' + (cx + 8) + ',204 l16,20', 'none', C.red, 4); BD.push([f, b, cx, i]); for (var k = 0; k < 4; k++) DP.push([P(G, 'M0,0 q-6,9 0,13 q6,-4 0,-13 Z', URI, '#8a6a12', .8), cx, i, k]); if (i === 3) q.cough = K.icon(G, x + 34, 118, '😷', 32); if (i === 2) P(G, 'M' + (x + 30) + ',102 l-10,18 h12 l-10,20', 'none', C.purple, 4); K.text(G, cx, 284, w[2], { size: 15.5, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 800); });
    var gr = K.grid(g, { x: 20, y: 310, cols: [76, 211, 211, 211, 211], rh: 40, hh: 0.1, size: 14, head: ['', '', '', '', ''], rows: [['见于', '膀胱阴道瘘、括约肌损伤', '前列腺增生等慢性梗阻', '膀胱炎、神经源性膀胱', '多产、绝经后女性'], ['机制', '管不住，任何体位都流', '膀胱内压超过尿道阻力', '逼尿肌不稳定收缩', '腹压一高，出口松'], ['处理方向', '修瘘、重建括约肌', '解除梗阻多可治愈', '治原因，M 受体拮抗剂', '盆底支撑、悬吊']] }); q.show(gr.g, 3400); [0, 1, 2].forEach(function (k) { q.at(4200 + k * 1300, function () { gr.hlRow(k); }); }); q.at(8300, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 446, 920, '2025.01 原题', '前列腺增生尿潴留，膀胱胀满，尿液自尿道口溢出：**充溢性尿失禁**', 6200, { size: 15.5 }); q.show(K.text(g, 20, 512, '充溢性又叫“假性尿失禁”，真正的问题是排不出。3 岁以后还尿床要查病因，6 岁以上应做泌尿系统检查。', { size: 14.5, bold: true }), 7200);
    q.tick = function (t) { BD.forEach(function (b) { var i = b[3], sq = i === 2 ? Math.max(0, Math.sin(t / 420)) : 0, v = [.12, 1, .5, .55][i], w = [34, 72, 48 - 9 * sq, 50][i], top = [170, 104, 134 + 10 * sq, 130][i], cx = b[2], d = 'M' + (cx - 9) + ',214 C' + (cx - 12) + ',204 ' + (cx - w) + ',202 ' + (cx - w) + ',' + ((top + 210) / 2) + ' C' + (cx - w) + ',' + top + ' ' + (cx + w) + ',' + top + ' ' + (cx + w) + ',' + ((top + 210) / 2) + ' C' + (cx + w) + ',202 ' + (cx + 12) + ',204 ' + (cx + 9) + ',214'; b[0].setAttribute('d', d + ' Z'); b[1].setAttribute('d', d); }); var co = Math.sin(t / 520) > .5; if (q.cough) q.cough.setAttribute('opacity', co ? 1 : .35); DP.forEach(function (p) { var i = p[2], u = (t / [700, 1900, 620, 560][i] + p[3] / 4) % 1, on = [1, p[3] < 2, Math.sin(t / 420) > .1, co][i]; p[0].setAttribute('transform', 'translate(' + p[1] + ',' + (218 + 46 * u).toFixed(1) + ')'); p[0].setAttribute('opacity', on ? 1 - u * .4 : 0); }); };
  }

  /* ---------- 疼痛 ---------- */
  function figPain(F, q) {
    var H = K.person(F, 210, 12, 1.14, {}), W = [['上段', C.red, [-19, 140], [[-22, 134, 15, 22]], '腰腹部绞痛', '和肾病变一样'], ['中段', C.amber, [-15, 172], [[-20, 188, 16, 13]], '右侧像阑尾炎，左侧像憩室炎', '放射到下腹'], ['下段', C.blue, [-8, 205], [[0, 214, 20, 9], [0, 232, 8, 9]], '尿频、尿急，阴囊、阴茎头痛', '膀胱刺激症状']], Z = [], cur = -1; P(H.g, 'M-24,118 C-34,118 -36,146 -24,146 C-18,140 -18,124 -24,118 Z', 'var(--kid)', 'var(--kid-edge)', 1.4, { opacity: .8 }); P(H.g, 'M-19,134 C-12,150 -18,176 -14,190 C-12,200 -8,206 -2,210', 'none', 'var(--fat-edge)', 4); W.forEach(function (w) { var G = S('g', { opacity: 0 }, H.g); w[3].forEach(function (e) { S('ellipse', { cx: e[0], cy: e[1], rx: e[2], ry: e[3], fill: w[1], opacity: .6 }, G); }); P(G, 'M-5,-4 L-1,-6 L5,-3 L5,3 L0,6 L-5,2 Z', '#e9e3d2', '#6b5b3a', 1.2, { transform: 'translate(' + w[2].join(',') + ')' }); Z.push(G); }); var N = K.text(F, 210, 436, '', { size: 18.5, bold: true, anchor: 'middle' }), N2 = K.text(F, 210, 462, '', { size: 15.5, anchor: 'middle' });
    q.tick = function (t) { var i = Math.floor(t / 2600) % 3; Z.forEach(function (z, k) { z.setAttribute('opacity', k === i ? .75 + .25 * Math.sin(t / 160) : 0); }); if (i !== cur) { cur = i; N.textContent = '输尿管' + W[i][0] + '结石'; N.style.fill = W[i][1]; N2.textContent = W[i][4]; } };
  }

  /* ---------- 梗阻 ---------- */
  function figObst(F, q) {
    var U = A.uro(F, 168, 40, 1.02, { full: .5, sides: false }), ST = U.stone('R', .62, 7), u0 = null, x = 352, y0 = 62, h = 250; S('rect', { x: x - 17, y: y0, width: 34, height: h, rx: 17, fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2.4 }, F); var B = S('rect', { x: x - 11, width: 22, rx: 10 }, F); function Y(p) { return y0 + h - 8 - p * 6.8; } [[10, '10', C.green], [25, '25', C.red]].forEach(function (m) { S('line', { x1: x - 28, x2: x + 22, y1: Y(m[0]), y2: Y(m[0]), stroke: m[2], 'stroke-width': 2.4 }, F); K.text(F, x + 28, Y(m[0]) + 6, m[1], { size: 17, bold: true, color: m[2] }); }); K.text(F, x, 46, '肾盂压 cmH₂O', { size: 13.5, bold: true, anchor: 'middle' }); var N = K.text(F, x, 344, '', { size: 24, bold: true, anchor: 'middle' }), L = K.text(F, 210, 418, '', { size: 17.5, bold: true, anchor: 'middle' }), L2 = K.text(F, 210, 446, '', { size: 14.5, anchor: 'middle' });
    q.tick = function (t) { var a = pr(t, 600, 3200), b = pr(t, 3600, 4600), c = pr(t, 5200, 9200), p = 10 + 15 * a - 7 * b + 12 * c, s = t < 3400 ? 0 : t < 5200 ? 1 : 2; B.setAttribute('y', Y(p)); B.setAttribute('height', y0 + h - 8 - Y(p)); B.style.fill = p > 23 ? C.red : p > 14 ? C.amber : C.green; N.textContent = Math.round(p); U.hydro(.25 * a + 1.5 * c, 0); U.kr.style.opacity = 1 - .45 * c; L.textContent = ['石头堵住，压力上升', '“安全阀”打开：尿液外渗、反流', '一直不通：肾积水、皮质变薄'][s]; L.style.fill = [C.amber, C.green, C.red][s]; L2.textContent = ['到 25 时肾小球停止滤过', '压力降下来，滤过恢复', '高压加缺血，最后没有功能'][s]; };
  }

  /* ---------- 检查 ---------- */
  function drawExam(g, q) {
    var R = [['超声', '首选筛查：积水、囊实性、残余尿、阴性结石', '**膀胱结石首选**（2025.01）'], ['尿路平片 KUB', '90% 以上的结石能显影', '尿酸、胱氨酸结石不显影'], ['静脉尿路造影 IVU', '尿路形态，加**分侧肾功能**', '**尿石症做它的目的**（2025.01）；妊娠、肾功能严重损害禁用'], ['逆行肾盂造影', 'IVU 显影不清或不能做时用', '经膀胱镜插管'], ['CT、CTU', '肾损伤、肿瘤分期、整条尿路', '**肾实质损伤首选增强 CT**'], ['MRU', '看梗阻，不用对比剂', '不依赖肾功能，孕妇、儿童可用'], ['核素', '分侧肾功能；骨显像找转移', '肾功能差时比造影灵敏'], ['膀胱尿道镜', '直接看，取活检', '**尿道狭窄、急性膀胱炎、容量太小不能做**'], ['PSA', '正常 0–4 ng/ml；**>10 高度怀疑前列腺癌**', '指诊、按摩、穿刺后推迟 2 周再查']];
    var gr = K.grid(g, { x: 20, y: 52, cols: [170, 350, 400], rh: 40, hh: 34, size: 15, head: ['检查', '看什么', '要点'], rows: R.map(function (r) { return r.map(function (s) { return s.replace(/\*\*/g, ''); }); }), color: function (r, c) { return c === 0 ? [C.blue, C.amber, C.red, C.amber, C.purple, C.purple, C.teal, C.green, C.orange][r] : c === 2 && (r === 0 || r === 2) ? C.red : null; }, boldCell: function (r, c) { return c === 2; } }); q.show(gr.g, 100); R.forEach(function (r, i) { q.at(700 + i * 1000, function () { gr.hlRow(i); }); }); q.at(9800, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 460, 920, '怎么选', '先**超声**；要看肾功能选 **IVU 或核素**；要看全尿路选 **CTU**；不能用对比剂选 **MRU**', 6000, { size: 15.5 }); q.show(K.text(g, 20, 520, 'PSA 还会受年龄、前列腺体积、前列腺炎和非那雄胺影响。', { size: 14.5, bold: true }), 7200);
  }

  /* ---------- 感染 ---------- */
  function drawInf(g, q) {
    S('rect', { x: 20, y: 52, width: 290, height: 330, rx: 14, class: 'pc' }, g); var U = A.uro(g, 165, 62, .9, { full: .6, sides: false }), PA = P(U.g, 'M0,340 V286 C-10,262 -22,250 -20,236 C-40,214 -38,186 -36,150 C-34,120 -34,96 -44,77 C-54,72 -62,72 -72,66', 'none', 'none', 0), n = PA.getTotalLength(), BT = [], i; for (i = 0; i < 16; i++) BT.push(S('ellipse', { rx: 6, ry: 3.4, fill: '#6fd08c', stroke: '#1d5a34', 'stroke-width': 1 }, U.g)); K.text(g, 165, 374, '上行感染最常见', { size: 16, bold: true, anchor: 'middle', color: C.green });
    var gr = K.grid(g, { x: 322, y: 52, cols: [92, 262, 264], rh: 40, hh: 34, size: 14.5, head: ['途径', '怎么进来', '多见细菌'], rows: [['上行', '尿道 → 膀胱 → 输尿管 → 肾', '大肠埃希菌（社区获得的 85%）'], ['血行', '疖、痈、扁桃体炎 → 肾皮质', '金黄色葡萄球菌'], ['淋巴', '严重肠道感染、腹膜后脓肿', '—'], ['直接', '阑尾脓肿、盆腔炎蔓延', '—']], color: function (r, c) { return c === 0 ? [C.green, C.red, C.purple, C.amber][r] : null; } }); q.show(gr.g, 900); [0, 1, 2, 3].forEach(function (k) { q.at(1500 + k * 700, function () { gr.hlRow(k); }); }); q.at(4600, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 322, y: 260, w: 618, h: 122, fill: true, t0: 3600, step: 900, cards: [['菌落计数（清洁中段尿）', ['**>10⁵/ml**：感染；**<10⁴**：可能污染', '10⁴–10⁵：可疑，重复'], C.red], ['为什么易感', ['抵抗力差、**梗阻**、插管操作、女性尿道短宽'], C.blue]] });
    X.row(g, q, { x: 20, y: 394, w: 920, h: 132, fill: true, t0: 5200, step: 800, cards: [['2025.01：治疗原则', ['四条全选：定**部位和性质**；选**敏感抗生素**；提高抵抗力；**去除诱因**'], C.red], ['用药', ['看**尿里**的浓度；用到症状消失、**尿培养转阴后 2 周**'], C.amber], ['先查梗阻', ['有梗阻治不好、易复发，要**先解除**'], C.purple], ['尿 pH', ['酸性尿配碱性药（碳酸氢钠），碱性尿配酸性药（维生素 C）'], C.teal]] });
    q.tick = function (t) { BT.forEach(function (b, k) { var u = cl((t - 500 - k * 330) / 5200, 0, 1), w = u >= 1 ? 1 : u, p = PA.getPointAtLength(n * w * (1 - .03 * (k % 5))); b.setAttribute('transform', 'translate(' + (p.x + 5 * Math.sin(k * 2 + t / 300)).toFixed(1) + ',' + (p.y + 4 * Math.cos(k + t / 260)).toFixed(1) + ') rotate(' + (k * 40) + ')'); b.setAttribute('opacity', u > 0 ? 1 : 0); }); };
  }
  function drawUpdn(g, q) {
    [[20, '急性肾盂肾炎（上尿路）', C.red, 0], [484, '急性细菌性膀胱炎（下尿路）', C.blue, 1]].forEach(function (w) { var G = S('g', null, g); S('rect', { x: w[0], y: 52, width: 456, height: 168, rx: 14, class: 'pc' }, G); K.text(G, w[0] + 18, 84, w[1], { size: 19, bold: true, color: w[2] }); var U = A.uro(G, w[0] + 368, 60, .46, { full: .6, sides: false }); if (w[3]) { hot(U.bl, C.red); hot(U.fill, C.red); } else [U.kr, U.kl].forEach(function (k) { hot(k, C.red); }); [['39 ℃ 以上，寒战', '腰痛，肾区叩痛'], ['一般不发热', '耻骨上痛，肾区不痛']][w[3]].forEach(function (s, k) { K.text(G, w[0] + 20, 128 + k * 36, s, { size: 18, bold: true }); }); q.show(G, 200 + w[3] * 900); });
    function hot(e, c) { e.style.fill = K.mix(c, 72); }
    var gr = K.grid(g, { x: 20, y: 232, cols: [150, 385, 385], rh: 36, hh: 0.1, size: 15, head: ['', '', ''], rows: [['全身症状', '重，像脓毒症', '不明显，或仅低热'], ['膀胱刺激症状', '上行感染先有；血行感染后有', '突发，最突出，常有终末血尿'], ['尿检', '白细胞、管型、细菌 >10⁵/ml', '白细胞多，可有红细胞；无管型'], ['疗程', '7–14 天', '单纯性女性：3 日疗法；复杂的 7–14 天'], ['别做', '不找诱因就停药', '急性期不做膀胱镜、尿道扩张']], color: function (r, c) { return c === 1 ? C.red : c === 2 ? C.blue : null; }, boldCell: function (r, c) { return r === 0 || r === 3; } }); q.show(gr.g, 2200); [0, 1, 2, 3, 4].forEach(function (k) { q.at(3000 + k * 1100, function () { gr.hlRow(k); }); }); q.at(8700, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 424, w: 920, h: 102, fill: true, t0: 5600, step: 900, cards: [['肾皮质脓肿', ['**金葡菌血行**；高热腰痛，**没有膀胱刺激症状**，尿可正常'], C.orange], ['肾周围脓肿', ['腰大肌受刺激：髋**屈曲不能伸**，脊柱弯向病侧'], C.purple], ['孕妇、儿童', ['不用喹诺酮类'], C.green]] });
  }

  /* ---------- 脓肾 ---------- */
  function figPyo(F, q) {
    var U = A.uro(F, 210, 50, 1.08, { full: .4, sides: false }), PK = '#c8c06a', TB = P(U.g, 'M-68,72 C-110,70 -128,96 -132,150 C-134,190 -132,214 -126,232', 'none', 'var(--org)', 9), BG = P(U.g, 'M-148,232 H-104 V278 Q-126,292 -148,278 Z', 'var(--pan)', 'var(--org)', 3), FL = S('rect', { x: -145, width: 38, fill: PK, opacity: .9 }, U.g), DT = [], i; for (i = 0; i < 6; i++) DT.push(S('circle', { r: 3.4, fill: PK, stroke: '#7a6a20', 'stroke-width': .8 }, U.g)); var n = TB.getTotalLength(); U.stone('R', .45, 7); [TB, BG].forEach(function (e) { e.setAttribute('opacity', 0); }); var QM = K.text(F, U.at(74, 76)[0], U.at(74, 76)[1] + 8, '？', { size: 40, bold: true, anchor: 'middle', color: C.amber, cls: 'halo' }); q.show(X.tag(F, U.at(-80, 40)[0], U.at(-80, 40)[1], 14, 30, '脓肾', { color: C.red, size: 16, anchor: 'start' }), 500); q.show(K.text(F, 406, 30, '对侧肾好不好？不知道', { size: 14.5, bold: true, anchor: 'end', color: C.amber }), 1700); var L = K.text(F, 226, 450, '', { size: 18, bold: true, anchor: 'middle' });
    q.tick = function (t) { var u = pr(t, 4000, 5000), v = pr(t, 5000, 9000); TB.setAttribute('opacity', u); BG.setAttribute('opacity', u); U.hydro(1.3 - .8 * v, 0); U.pR.style.fill = PK; U.uR.style.stroke = PK; FL.setAttribute('y', (280 - 40 * v).toFixed(1)); FL.setAttribute('height', (40 * v).toFixed(1)); DT.forEach(function (d, k) { var w = (t / 1500 + k / 6) % 1, p = TB.getPointAtLength(n * w); d.setAttribute('cx', p.x); d.setAttribute('cy', p.y); d.setAttribute('opacity', t > 5000 ? 1 : 0); }); L.textContent = t < 4000 ? '抗生素治不下来' : '先做患侧肾造瘘，引流脓液'; L.style.fill = t < 4000 ? C.red : C.green; };
  }

  /* ---------- 肾结核 ---------- */
  function figTb(F, q) {
    var U = A.uro(F, 210, 34, 1.14, { full: .7, sides: false }), ND = S('g', null, U.g), i; [[-88, 46], [-92, 76], [-80, 100], [-72, 34], [-86, 62]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 5, fill: '#f0e0a0', stroke: '#8a6a12', 'stroke-width': 1.2 }, ND); }); var CV = P(U.g, 'M-76,52 C-88,56 -90,74 -80,82 C-70,86 -62,78 -62,68 C-62,56 -68,50 -76,52 Z', '#e8d98a', '#8a6a12', 1.8), ST = P(U.g, 'M-43,122 l12,-4 M-43,140 l12,4 M-45,176 l12,0', 'none', '#8a6a12', 5), BU = S('g', null, U.g); [[-22, 268], [-10, 278], [-30, 256], [4, 272]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 5, fill: 'var(--lesion)', stroke: '#fff', 'stroke-width': 1 }, BU); });
    var SP = [[ND, 500], [CV, 1900], [ST, 3300], [BU, 4500]]; [['① 皮质小结核', '可自愈：病理肾结核', -90, 60, 14, 36, 'start', C.green, 700], ['② 髓质 → 空洞', '破入肾盏：临床肾结核', -78, 80, 14, 206, 'start', C.amber, 2100], ['③ 输尿管狭窄', '变粗变硬', -38, 176, 14, 296, 'start', C.orange, 3500], ['④ 挛缩膀胱', '容量 <50 ml', 24, 262, 406, 306, 'end', C.red, 5000], ['⑤ 对侧肾积水', '反流或口部狭窄', 70, 60, 406, 30, 'end', C.purple, 6600]].forEach(function (l) { var p = U.at(l[2], l[3]); q.show(X.tag(F, p[0], p[1], l[4], l[5], l[0] + '\n' + l[1], { color: l[7], size: 14.5, anchor: l[6] }), l[8]); }); K.text(F, 210, 456, '病根在肾，症状在膀胱', { size: 17.5, bold: true, anchor: 'middle', color: C.acc });
    q.tick = function (t) { SP.forEach(function (s) { s[0].setAttribute('opacity', pr(t, s[1], s[1] + 700)); }); U.set({ full: .7 - .75 * pr(t, 4600, 7000) }); U.hydro(.9 * pr(t, 3300, 5600), 1.3 * pr(t, 6400, 9000)); };
  }
  function drawTbSx(g, q) {
    var R = [['肾结核', '**终末血尿**，在尿频之后出现', '尿频最早，进行性加重，抗生素无效', '尿找抗酸杆菌、培养；IVU、CT'], ['急性膀胱炎', '急性期，与刺激症状同时', '突发尿频尿急尿痛，抗感染有效', '中段尿培养'], ['泌尿系肿瘤', '**全程、无痛、间歇**', '一般不痛', '膀胱镜、CTU'], ['上尿路结石', '活动后镜下血尿', '肾绞痛', '超声、CT'], ['膀胱结石', '可有', '**尿流中断**，痛放射到阴茎头', '超声']], CL = [C.red, C.blue, C.purple, C.amber, C.green], gr = K.grid(g, { x: 20, y: 52, cols: [130, 270, 300, 220], rh: 42, hh: 36, size: 15, head: ['病', '血尿', '伴随', '确诊'], rows: R.map(function (r) { return r.map(function (s) { return s.replace(/\*\*/g, ''); }); }), color: function (r, c) { return c === 0 ? CL[r] : null; }, boldCell: function (r, c) { return c === 1 && r === 0 || c === 2 && r === 4 || c === 1 && r === 2; } }); q.show(gr.g, 100); R.forEach(function (r, i) { q.at(700 + i * 1100, function () { gr.hlRow(i); }); }); q.at(6400, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 310, w: 920, h: 158, fill: true, t0: 3600, step: 900, cards: [['典型表现', ['20–40 岁男性多，90% 单侧', '**尿频（最早）→ 血尿 → 脓尿**，尿像洗米水', '男性 50%–70% 合并生殖系结核'], C.red], ['查什么', ['晨尿找抗酸杆菌，**连查 3 次**', '**尿结核分枝杆菌培养**最可靠（4–8 周，90%）', 'IVU：肾盏**虫蛀状**；或不显影'], C.blue], ['肾自截', ['全肾钙化、输尿管闭塞 → 症状反而减轻', '病灶里仍有**活菌**'], C.purple], ['别做', ['膀胱容量 **<50 ml** 不做膀胱镜'], C.amber]] }); X.banner(g, q, 20, 480, 920, '2025.01 原题', '下列哪种**不会**引起尿流中断：膀胱结石、前列腺增生、尿道狭窄、**肾结核 ✓**', 7400, { size: 15.5 });
  }
  function drawTbTx(g, q) {
    var W = [['只在早期', C.green, '药物', ['异烟肼 + 利福平 + 吡嗪酰胺，三药联合', '早期、适量、联合、规律、全程', '**6–9 个月**，每月查尿']], ['药物 6–9 个月无效，破坏重', C.red, '手术', ['手术前先抗结核 **不少于 2 周**', '一侧毁损、**对侧正常：切除病肾**', '局限的：部分切除、病灶清除']], ['对侧肾积水', C.purple, '先救好肾', ['积水肾功能不好：**先引流积水**', '功能好转后，再切无功能的病肾']], ['挛缩膀胱', C.amber, '扩大膀胱', ['病肾切除后再抗结核 **3–6 个月**，治愈后', '对侧肾好、**没有尿道狭窄**：肠膀胱扩大术', '有狭窄或积水：输尿管皮肤造口、肾造瘘']]];
    W.forEach(function (w, i) { var x = 20 + (i % 2) * 466, y = 52 + Math.floor(i / 2) * 158, G = S('g', null, g); S('rect', { x: x, y: y, width: 454, height: 148, rx: 14, fill: K.mix(w[1], 8), stroke: K.mix(w[1], 60), 'stroke-width': 1.8 }, G); K.text(G, x + 18, y + 32, w[0], { size: 18, bold: true, color: w[1] }); K.text(G, x + 436, y + 32, w[2], { size: 17, bold: true, anchor: 'end' }); w[3].forEach(function (s, k) { X.rich(G, x + 18, y + 64 + k * 28, '• ' + s, { size: 15.5, width: 424 }); }); q.show(G, 300 + i * 1300); });
    X.row(g, q, { x: 20, y: 372, w: 920, h: 106, fill: true, t0: 5800, step: 900, cards: [['算治好了吗', ['连续**半年**尿里找不到菌：稳定阴转', '**5 年**不复发：治愈'], C.green], ['药的副作用', ['多有**肝毒性**，定期查肝功能；链霉素伤**听力**'], C.orange], ['附睾结核', ['输精管**串珠样**，无痛硬结，窦道；必查有没有肾结核'], C.blue]] }); X.banner(g, q, 20, 490, 920, '切肾之前', '先弄清**对侧肾**：是正常、积水，还是也有结核', 8200, { size: 15.5 });
  }
  function drawMale(g, q) {
    var R = [['急性细菌性前列腺炎', '寒战高热，尿频尿急尿痛，会阴痛', '肿胀、压痛、局部热', '抗生素 7–14 天；尿潴留做**耻骨上造瘘**', '**按摩、穿刺；经尿道导尿**'], ['慢性前列腺炎', '尿不适、“滴白”，会阴隐痛', '饱满、轻压痛或偏硬', '热水坐浴、**每周按摩 1 次**、α 受体拮抗剂', '久坐、酒、辛辣'], ['急性附睾炎', '突发阴囊肿痛，发热', '附睾触痛；超声血流**增加**', '托起阴囊、抗生素；脓肿切开', '漏诊扭转'], ['附睾结核', '缓慢，无痛硬结，窦道', '输精管**串珠样**，前列腺有结节', '抗结核；脓肿、窦道：切附睾', '忘了查肾']], CL = [C.red, C.amber, C.orange, C.purple], gr = K.grid(g, { x: 20, y: 52, cols: [156, 212, 188, 226, 138], rh: 74, hh: 36, size: 14.5, head: ['病', '表现', '检查', '处理', '别做、别忘'], rows: R.map(function (r) { return r.map(function (s) { s = s.replace(/\*\*/g, ''); return s.length > 13 ? s.replace(/([，；、])(?=.{3,})/g, function (m, p, o) { return o > 5 && o < 14 ? p + '\n' : p; }).split('\n').reduce(function (a, l) { if (a.length && (a[a.length - 1] + l).length < 13) a[a.length - 1] += l; else a.push(l); return a; }, []).slice(0, 3).join('\n') : s; }); }), color: function (r, c) { return c === 0 ? CL[r] : c === 4 ? C.red : null; }, boldCell: function (r, c) { return c === 4; } }); q.show(gr.g, 100); R.forEach(function (r, i) { q.at(700 + i * 1600, function () { gr.hlRow(i); }); }); q.at(7300, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 402, 920, '最常考的禁忌', '急性前列腺炎**禁止按摩**：会把细菌挤进血里，引起菌血症', 5600, { size: 15.5 }); X.row(g, q, { x: 20, y: 456, w: 920, h: 70, fill: true, t0: 6800, step: 700, cards: [['淋菌性尿道炎', ['潜伏 2–5 天，脓多；细胞内 G⁻ 双球菌；**头孢曲松**'], C.green], ['非淋菌性尿道炎', ['衣原体、支原体；1–5 周；分泌物稀少'], C.blue]] });
  }

  X.page({
    title: '泌尿总论与感染图解', sub: '第四十九、五十二章：血尿定位、排尿症状、尿失禁、检查选择、尿路感染、肾结核。2025.01 考了 6 道选择',
    items: [
      { id: 'heme', name: '血尿从哪里来', short: '血尿', group: '症状', ref: '518–519', fig: figHeme, title: '暗红蚯蚓状来自上面，鲜红大血块来自膀胱', cap: '镜下血尿：每高倍视野红细胞 >3', cards: [
        ['看颜色和形状', ['肾、输尿管：**暗红，蚯蚓状血块**', '膀胱：**鲜红，大小不等血块**'], C.red],
        ['疼不疼', ['**无痛**血尿（中老年）：先想**肿瘤**', '伴疼痛：结石、膀胱炎'], C.purple],
        ['其他尿', ['脓尿：白细胞 >5/HP；**乳糜尿**：乙醚试验，多为丝虫病', '**气尿**：肠道和尿路通了，或产气菌'], C.amber],
        ['尿量', ['正常 1000–2000；**少尿 <400**（每小时 <17）；**无尿 <100 ml/日**'], C.blue]], key: '中老年人无痛性肉眼血尿，按肿瘤查' },
      { id: 'cup', name: '尿三杯试验', short: '尿三杯', group: '症状', ref: '519', exam: ['高频选择'], tourMs: 10500, draw: drawCup, title: '尿三杯：第几杯有问题，病就在哪一段', cap: '第一杯尿道，第三杯膀胱颈或后尿道，三杯膀胱以上', cards: [['定位', ['第一杯：尿道；第三杯：膀胱颈部或后尿道；三杯：膀胱或上尿路'], C.red]], key: '一头一尾是尿道，全程是上面' },
      { id: 'luts', name: '下尿路症状', short: '排尿症状', group: '症状', ref: '517–518', exam: ['2025.01 选择'], fig: figLuts, title: '刺激症状和梗阻症状要分开', cap: '尿频尿急尿痛合称膀胱刺激症状', cards: [
        ['刺激症状（储尿期）', ['尿频、尿急、尿痛、急迫性尿失禁'], C.red],
        ['梗阻症状（排尿期）', ['踌躇、费力、尿线细、分叉、滴沥、**尿流中断**、尿潴留'], C.blue],
        ['2025.01 选择', ['会尿流中断：膀胱结石、前列腺增生、尿道狭窄', '**不会**：**肾结核**'], C.amber],
        ['尿潴留', ['急性：突然尿不出，**导尿**最简便', '慢性：残余尿 >1000 ml 也可不痛，充溢性尿失禁'], C.purple]], key: '膀胱结石：尿流突然中断，换体位又能尿' },
      { id: 'incont', name: '四种尿失禁', short: '尿失禁', group: '症状', ref: '518', exam: ['2025.01 选择'], tourMs: 11200, draw: drawIncont, title: '尿失禁四种：关不住、溢出来、憋不住、压出来', cap: '前列腺增生：充溢性；多产妇：压力性', cards: [['充溢性', ['膀胱过度充盈，膀胱内压超过尿道阻力，尿液溢出，又称假性尿失禁'], C.amber]], key: '前列腺增生的漏尿不是“关不住”，是“太满了”' },
      { id: 'pain', name: '肾绞痛放射到哪里', short: '疼痛放射', group: '症状', ref: '516', fig: figPain, title: '石头走到哪里，就痛到哪里', cap: '上段腰腹，中段下腹，下段膀胱刺激和阴囊', cards: [
        ['肾痛', ['肋脊角钝痛；第 12 肋下缘与竖脊肌外侧缘交角'], C.purple],
        ['肾绞痛', ['阵发、剧烈、**辗转不安**，大汗、恶心呕吐'], C.red],
        ['放射', ['上段：腰腹、同侧睾丸或阴唇', '中段：右侧像**阑尾炎**', '下段：**尿频尿急**，阴囊、阴茎头'], C.amber],
        ['肿瘤', ['一般**不痛**，一痛多半已是晚期'], C.blue]], key: '腹膜炎病人躺着不敢动，肾绞痛病人翻来覆去' },
      { id: 'obst', name: '尿路梗阻', short: '尿路梗阻', group: '症状', ref: '514–516', fig: figObst, title: '堵在哪里，上面就积水', cap: '肾盂压 10 正常，25 cmH₂O 停止滤过', cards: [
        ['梗阻、感染、结石', ['三者**互为因果**'], C.red],
        ['肾', ['安全阀：向肾小管、淋巴、静脉、肾窦**反流外渗**', '慢性不全梗阻：积水成大囊袋；急性完全梗阻：扩张反而不明显'], C.amber],
        ['膀胱', ['代偿：逼尿肌增厚、**小梁**、憩室；失代偿：残余尿、反流'], C.blue],
        ['常见原因', ['小儿：先天狭窄；青壮年：结石；老年男性：前列腺增生'], C.purple]], key: '下尿路堵久了，两侧肾都会积水' },
      { id: 'exam', name: '检查怎么选', short: '检查选择', group: '检查', ref: '519–522', exam: ['2025.01 选择三题'], tourMs: 12200, draw: drawExam, title: '泌尿外科九种检查，各看什么', cap: '膀胱结石首选超声；IVU 看形态和分侧肾功能', cards: [['膀胱癌确诊', ['膀胱镜加活检（2025.01 原题）'], C.red]], key: 'IVU 的价值在于：形态加分侧肾功能' },
      { id: 'inf', name: '尿路感染概述', short: '感染概述', group: '感染', ref: '538–540', exam: ['2025.01 选择'], tourMs: 11800, draw: drawInf, title: '尿路感染：大肠埃希菌往上爬', cap: '上行感染最常见；菌落 >10⁵/ml 为感染', cards: [['治疗原则', ['定性质、定途径、解除梗阻、纠正诱因、测尿 pH、分上下、正确用药'], C.red]], key: '反复发作的尿路感染，先找梗阻和结石' },
      { id: 'updn', name: '上、下尿路感染', short: '上下对照', group: '感染', ref: '540–543', tourMs: 11200, draw: drawUpdn, title: '发热腰痛是肾盂肾炎，只有尿频尿急是膀胱炎', cap: '肾盂肾炎 7–14 天；单纯性膀胱炎可用 3 日疗法', cards: [['分界', ['上尿路：肾、肾盂、输尿管；下尿路：膀胱、尿道'], C.red]], key: '看有没有高热和肾区叩痛' },
      { id: 'pyo', name: '脓肾', short: '脓肾', group: '感染', ref: '541', exam: ['2025.01 选择'], fig: figPyo, title: '脓肾、对侧情况不明：先造瘘引流', cap: '不能在不知道对侧肾功能时就切肾', cards: [
        ['2025.01 原题', ['脓肾用多种抗生素后仍重，**对侧肾情况不了解**', '下一步：**患侧肾造瘘**'], C.red],
        ['什么时候能切', ['感染控制后，**病肾无功能、对侧正常**'], C.green],
        ['怎么来的', ['结石、结核、积水加感染'], C.amber],
        ['表现', ['畏寒高热、腰痛、肿块；膀胱镜见输尿管口**喷脓尿**'], C.purple]], key: '引流是第一步，切肾是最后一步' },
      { id: 'tb', name: '肾结核怎么发展', short: '肾结核病理', group: '感染', ref: '547–548', exam: ['高频选择'], fig: figTb, title: '肾结核：病根在肾，症状在膀胱', cap: '皮质 → 髓质 → 肾盂 → 输尿管 → 膀胱 → 对侧肾积水', cards: [
        ['来源', ['多从**肺结核血行**来，3–10 年后才发病'], C.blue],
        ['病理肾结核', ['皮质内微小病灶，**多可自愈**，双侧'], C.green],
        ['临床肾结核', ['髓质病变**不能自愈**，破入肾盏；**90% 单侧**'], C.red],
        ['晚期两大并发症', ['**挛缩膀胱**（<50 ml）、**对侧肾积水**'], C.purple]], key: '一侧肾结核加对侧肾积水，是最典型的晚期组合' },
      { id: 'tbsx', name: '肾结核的表现与诊断', short: '肾结核诊断', group: '感染', ref: '548–550', exam: ['2025.01 选择'], tourMs: 11800, draw: drawTbSx, title: '治不好的膀胱炎，要查肾结核', cap: '尿频最早，终末血尿，脓尿如洗米水；尿培养最可靠', cards: [['诊断', ['尿结核分枝杆菌培养有决定性意义；IVU 见肾盏虫蛀状破坏'], C.blue]], key: '尿频在先、血尿在后，是结核；一开始就血尿，先想肿瘤' },
      { id: 'tbtx', name: '肾结核的治疗', short: '肾结核治疗', group: '感染', ref: '550–551', tourMs: 11800, draw: drawTbTx, title: '肾结核：先吃药，烂了再切', cap: '药物 6–9 个月；术前抗结核至少 2 周', cards: [['联合用药', ['异烟肼、利福平、吡嗪酰胺；2 个月后吡嗪酰胺换乙胺丁醇'], C.green]], key: '切肾前：抗结核 2 周，确认对侧肾' },
      { id: 'male', name: '前列腺炎与附睾炎', short: '前列腺附睾', group: '感染', ref: '544–547、551–552', tourMs: 11000, draw: drawMale, title: '急性前列腺炎不能按摩', cap: '附睾结核：输精管串珠样', cards: [['分型', ['Ⅰ 急性细菌性；Ⅱ 慢性细菌性；Ⅲ 慢性骨盆疼痛综合征；Ⅳ 无症状性'], C.amber]], key: '急性不按摩，慢性每周按一次' }
    ],
    tableName: '数字速查',
    table: X.table(['项目', '数字或答案'], [['镜下血尿 / 脓尿', '红细胞 >3 / 白细胞 >5 每高倍视野'], ['肉眼血尿', '1000 ml 尿含 1 ml 血'], ['少尿 / 无尿', '<400 / <100 ml/24 h'], ['肾盂压', '正常 10，25 cmH₂O 停止滤过'], ['膀胱容量', '350–500 ml'], ['菌落计数', '>10⁵/ml 感染'], ['抗生素用到', '尿培养转阴后 2 周'], ['PSA', '0–4；>10 ng/ml 高度怀疑癌'], ['肾结核尿培养', '4–8 周，阳性率 90%'], ['挛缩膀胱', '<50 ml'], ['肾结核术前用药', '≥2 周'], ['肾结核治愈', '5 年不复发'], ['输尿管最窄处', '膀胱壁内段']]),
    quiz: [
      { id: 'heme', q: '出现蚯蚓状血块，出血多来自', o: ['前尿道', '膀胱', '肾、输尿管', '前列腺'], a: 2, why: '血块在输尿管内塑形。' },
      { id: 'heme', q: '24 小时尿量少于多少称为无尿', o: ['50 ml', '100 ml', '400 ml', '500 ml'], a: 1, why: '少尿为 <400 ml。' },
      { id: 'cup', q: '尿三杯试验仅第一杯异常，病变在', o: ['尿道', '膀胱颈', '膀胱', '肾'], a: 0, why: '最初的尿冲出尿道内的病变成分。' },
      { id: 'cup', q: '尿三杯试验仅第三杯异常，病变在', o: ['前尿道', '膀胱颈部或后尿道', '输尿管', '肾'], a: 1, why: '三杯均异常提示膀胱或上尿路。' },
      { id: 'luts', q: '下列疾病不会引起尿流中断的是', o: ['膀胱结石', '前列腺增生', '尿道狭窄', '肾结核'], a: 3, why: '2025.01 原题。' },
      { id: 'incont', q: '前列腺增生尿潴留，膀胱胀满，尿液不断从尿道口溢出，称为', o: ['真性尿失禁', '充溢性尿失禁', '急迫性尿失禁', '压力性尿失禁'], a: 1, why: '2025.01 原题。' },
      { id: 'incont', q: '经产妇咳嗽、大笑时漏尿，属于', o: ['压力性', '急迫性', '充溢性', '持续性'], a: 0, why: '盆底支撑下降。' },
      { id: 'pain', q: '输尿管膀胱壁段结石的特征性表现是', o: ['右下腹痛', '尿频、尿急、尿痛', '发热', '无尿'], a: 1, why: '可放射到阴茎头。' },
      { id: 'obst', q: '肾盂内压力达到多少时肾小球停止滤过', o: ['10 cmH₂O', '15 cmH₂O', '25 cmH₂O', '40 cmH₂O'], a: 2, why: '相当于肾小球滤过压。' },
      { id: 'exam', q: '尿石症病人作静脉尿路造影的主要目的是', o: ['确定结石成分', '了解肾功能和尿路形态', '溶石', '诊断感染'], a: 1, why: '2025.01 原题。' },
      { id: 'exam', q: '膀胱结石首选的检查是', o: ['膀胱镜', '超声', 'IVU', 'MRI'], a: 1, why: '2025.01 原题。' },
      { id: 'inf', q: '泌尿系统感染最常见的途径是', o: ['血行', '淋巴', '上行', '直接蔓延'], a: 2, why: '多为大肠埃希菌。' },
      { id: 'inf', q: '清洁中段尿培养，诊断尿路感染的菌落数应大于', o: ['10²/ml', '10³/ml', '10⁴/ml', '10⁵/ml'], a: 3, why: '<10⁴ 可能为污染。' },
      { id: 'updn', q: '鉴别急性肾盂肾炎与膀胱炎，最有意义的是', o: ['尿频', '尿痛', '高热和肾区叩痛', '脓尿'], a: 2, why: '下尿路感染很少有全身症状。' },
      { id: 'pyo', q: '脓肾病人抗感染治疗后病情仍重，对侧肾情况不明，应', o: ['继续保守', '患侧肾切除', '患侧肾造瘘', '双侧肾探查'], a: 2, why: '2025.01 原题。' },
      { id: 'tb', q: '肾结核最初的病变部位在', o: ['肾皮质', '肾髓质', '肾盂', '肾盏'], a: 0, why: '皮质病灶多可自愈，髓质病灶不能。' },
      { id: 'tbsx', q: '肾结核最早出现的症状是', o: ['血尿', '尿频', '腰痛', '发热'], a: 1, why: '由含结核分枝杆菌的脓尿刺激膀胱引起。' },
      { id: 'tbsx', q: '肾结核的血尿多为', o: ['初始血尿', '终末血尿', '全程无痛血尿', '仅镜下血尿'], a: 1, why: '结核性膀胱炎溃疡在排尿终末收缩时出血。' },
      { id: 'tbtx', q: '肾结核肾切除术前，抗结核治疗至少', o: ['3 天', '1 周', '2 周', '3 个月'], a: 2, why: '防止结核播散。' },
      { id: 'male', q: '急性细菌性前列腺炎禁忌', o: ['卧床休息', '静脉用抗生素', '前列腺按摩', '大量饮水'], a: 2, why: '可引起菌血症。' },
      { id: 'male', q: '输精管增粗呈串珠样，见于', o: ['慢性附睾炎', '附睾结核', '睾丸肿瘤', '精索静脉曲张'], a: 1, why: '应进一步检查肾结核。' }
    ]
  });
})();
