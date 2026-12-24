/* 颅内压增高与脑疝图解：按人卫《外科学》第 10 版第十九章（p182–187）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;

  /* 一对眼睛：set(右瞳孔半径, 左瞳孔半径)；画面左侧 = 病人右眼 */
  function eyes(g, x, y, s, lab) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), pu = [], lid = [];
    [-46, 46].forEach(function (cx, i) {
      P(G, 'M' + (cx - 36) + ',0 C' + (cx - 18) + ',-24 ' + (cx + 18) + ',-24 ' + (cx + 36) + ',0 C' + (cx + 18) + ',22 ' + (cx - 18) + ',22 ' + (cx - 36) + ',0 Z', '#f7f6f1', '#7b5a48', 2);
      S('circle', { cx: cx, cy: -1, r: 17, fill: '#7a4b2a', stroke: '#4a2c17', 'stroke-width': 1.4 }, G); pu.push(S('circle', { cx: cx, cy: -1, r: 6, fill: '#111' }, G)); S('circle', { cx: cx - 5, cy: -6, r: 2.4, fill: '#fff' }, G);
      lid.push(P(G, 'M' + (cx - 38) + ',-2 C' + (cx - 18) + ',-26 ' + (cx + 18) + ',-26 ' + (cx + 38) + ',-2 C' + (cx + 18) + ',-26 ' + (cx - 18) + ',-26 ' + (cx - 38) + ',-2 Z', 'var(--skin)', '#7b5a48', 1.4));
      if (lab !== false) K.text(G, cx, 42, i ? '左' : '右', { size: 13, bold: true, anchor: 'middle' });
    });
    return { g: G, set: function (r, l, ptosis) { pu[0].setAttribute('r', r); pu[1].setAttribute('r', l); var d = 20 * (ptosis || 0), cx = 46; lid[1].setAttribute('d', 'M' + (cx - 38) + ',-2 C' + (cx - 18) + ',-26 ' + (cx + 18) + ',-26 ' + (cx + 38) + ',-2 C' + (cx + 18) + ',' + (-26 + d) + ' ' + (cx - 18) + ',' + (-26 + d) + ' ' + (cx - 38) + ',-2 Z'); } };
  }

  /* ---------- 正常值 ---------- */
  function figNorm(F, q) {
    var H = A.skull(F, 130, 44, .74); [['脑组织', C.pink, 150, 80, 292, 84], ['脑脊液 约 10%', C.blue, 128, 104, 292, 130], ['血液 2%–11%', C.red, 200, 150, 292, 176]].forEach(function (d, i) { q.show(X.tag(F, d[2], d[3], d[4], d[5], d[0], { color: d[1], size: 15, anchor: 'start' }), 500 + i * 900); });
    var MX = [[116, '成人', 70, 200, C.green], [300, '儿童', 50, 100, C.amber]], B = []; K.text(F, 210, 316, '侧卧位腰穿测压（mmH₂O）', { size: 14.5, bold: true, anchor: 'middle' });
    MX.forEach(function (m, i) { var x = m[0], y0 = 452, h = 118, YY = function (v) { return y0 - h * v / 250; }; S('rect', { x: x - 12, y: y0 - h, width: 24, height: h, rx: 8, fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2 }, F); S('rect', { x: x - 12, y: YY(m[3]), width: 24, height: YY(m[2]) - YY(m[3]), fill: K.mix(m[4], 40) }, F); var c = S('rect', { x: x - 7, width: 14, fill: 'var(--csf-edge)', opacity: .8 }, F); B.push([c, m, YY, y0]); [m[2], m[3]].forEach(function (v) { K.text(F, x + 18, YY(v) + 5, String(v), { size: 15, bold: true, color: m[4] }); }); K.text(F, x - 22, y0 - 40, m[1], { size: 15.5, bold: true, anchor: 'end' }); });
    q.tick = function (t) { B.forEach(function (b) { var v = (b[1][2] + b[1][3]) / 2 + (b[1][3] - b[1][2]) * .34 * Math.sin(t / 900), y = b[2](v); b[0].setAttribute('y', y.toFixed(1)); b[0].setAttribute('height', (b[3] - y - 3).toFixed(1)); }); };
  }

  /* ---------- 体积-压力曲线 ---------- */
  function drawCurve(g, q) {
    S('rect', { x: 20, y: 52, width: 300, height: 300, rx: 14, class: 'pc' }, g); var H = A.skull(g, 170, 72, .74), ch = K.chart(g, { x: 380, y: 76, w: 540, h: 236, x0: 0, x1: 10, y0: 0, y1: 10, noY: true, xticks: [[2.6, '代偿期'], [6.6, '失代偿：稍增一点就飙升'], [9.4, '脑疝']], bands: [{ from: 0, to: 5.6, color: C.green }, { from: 5.6, to: 8.4, color: C.amber }, { from: 8.4, to: 10, color: C.red }], series: [{ pts: [[0, .7], [2, .9], [4, 1.25], [5.6, 1.9], [6.8, 3.2], [7.8, 5.2], [8.6, 7.4], [9.3, 9.6]], color: C.red, width: 4.6 }] });
    K.text(g, 380, 66, '颅内压', { size: 14.5, bold: true, cls: 't-mut' }); K.text(g, 920, 350, '颅内病变体积 →', { size: 14, bold: true, anchor: 'end', cls: 't-mut' }); var lb = K.text(g, 170, 343, '', { size: 15.5, bold: true, anchor: 'middle' });
    X.row(g, q, { x: 20, y: 364, w: 920, h: 162, fill: true, t0: 1600, step: 1200, cards: [['靠什么代偿', ['脑组织压不动，靠**脑脊液**和**脑血流量**让位', '内容物增加 **>5%** 或颅腔缩小 **>8%–10%** 就会增高'], C.green], ['什么使它来得快', ['**中线、颅后窝**占位：早期梗阻性脑积水', '伴脑水肿：转移瘤、放疗后、炎症'], C.red], ['什么使它来得慢', ['婴幼儿**颅缝未闭**，可裂开', '老年人**脑萎缩**，空间大'], C.blue], ['临床意义', ['病情看着平稳，也可能几小时内脑疝', '快到拐点时**禁腰穿**、忌用力'], C.amber]] });
    q.tick = function (t) { var v = 9.4 * pr(t, 500, 8200); ch.to(v); H.set({ mass: v / 9.4, shift: cl((v - 5) / 4.4, 0, 1), swell: cl((v - 4) / 5, 0, 1), uncus: cl((v - 8.2) / 1.2, 0, 1) }); lb.textContent = v < 5.6 ? '病变在长，压力几乎不变' : v < 8.4 ? '代偿用完，压力陡升' : '脑疝'; lb.style.fill = v < 5.6 ? C.green : v < 8.4 ? C.amber : C.red; };
  }

  /* ---------- 五类原因 ---------- */
  function drawCause(g, q) {
    var R = [['颅内占位', '血肿、肿瘤、脑脓肿', '80% 以上颅内肿瘤会出现', C.red], ['脑组织体积增大', '脑水肿', '血管源性（损伤、肿瘤）；细胞毒性（缺血缺氧）', C.orange], ['脑脊液循环或吸收障碍', '高颅压性脑积水', '导水管梗阻、蛛网膜粘连', C.blue], ['脑血流过多或回流受阻', '脑肿胀、静脉窦血栓', '过度灌注', C.purple], ['先天畸形使颅腔变小', '狭颅症、颅底凹陷症', '颅缝过早闭合', C.teal]];
    S('rect', { x: 20, y: 52, width: 290, height: 312, rx: 14, class: 'pc' }, g); var H = A.skull(g, 165, 72, .78), lb = K.text(g, 165, 354, '', { size: 16, bold: true, anchor: 'middle' });
    var gr = K.grid(g, { x: 324, y: 54, cols: [186, 170, 260], rh: 55, hh: 34, size: 15, head: ['五类原因', '代表', '补充'], rows: R.map(function (r) { return r.slice(0, 3); }), color: function (r, c) { return c === 0 ? R[r][3] : null; } }); q.show(gr.g, 100);
    X.row(g, q, { x: 20, y: 378, w: 920, h: 148, fill: true, t0: 5200, step: 1000, cards: [['弥漫性增高', ['各分腔压力均匀，**脑组织无明显移位**', '脑膜脑炎、弥漫性脑水肿、交通性脑积水、静脉窦血栓'], C.green], ['局灶性增高', ['局部先高，形成**压力差**，推着脑组织移位', '**更易形成脑疝**：血肿、肿瘤'], C.red], ['按快慢分', ['急性：颅内血肿、高血压脑出血', '亚急性：恶性肿瘤、炎症', '慢性：良性肿瘤、慢性硬膜下血肿'], C.amber]] });
    var ST = [{ mass: 1, shift: .7, swell: .2 }, { mass: 0, shift: 0, swell: 1 }, { mass: 0, shift: 0, swell: 0 }, { mass: 0, shift: 0, swell: .8 }, { mass: 0, shift: 0, swell: .5 }], last = -1; q.tick = function (t) { var k = Math.min(4, Math.floor(cl(t - 500, 0, 1e9) / 1300)); if (t > 8200) k = 0; if (k === last) return; last = k; gr.hlRow(t > 8200 ? -1 : k); H.set(ST[k]); lb.textContent = R[k][0]; lb.style.fill = R[k][3]; };
  }

  /* ---------- 脑灌注压 ---------- */
  function drawCpp(g, q) {
    var st = { map: 90, icp: 12, user: false }, L = {}; S('rect', { x: 20, y: 52, width: 560, height: 330, rx: 14, class: 'pc' }, g); K.text(g, 40, 84, '脑灌注压 = 平均动脉压 − 颅内压', { size: 18, bold: true });
    [['平均动脉压', C.red, 40], ['颅内压', C.blue, 220], ['脑灌注压', C.green, 400]].forEach(function (d, i) { S('rect', { x: d[2], y: 100, width: 160, height: 78, rx: 12, fill: K.mix(d[1], 11), stroke: K.mix(d[1], 60) }, g); K.text(g, d[2] + 80, 124, d[0], { size: 14, bold: true, anchor: 'middle', color: d[1] }); L[i] = K.text(g, d[2] + 80, 164, '', { size: 30, bold: true, anchor: 'middle' }); if (i < 2) K.text(g, d[2] + 170, 150, i ? '=' : '−', { size: 26, bold: true, anchor: 'middle' }); });
    var ch = K.chart(g, { x: 70, y: 206, w: 480, h: 116, x0: 0, x1: 120, y0: 0, y1: 1.25, noY: true, reveal: false, xticks: [[0, '0'], [40, '40'], [70, '70'], [90, '90'], [120, 'mmHg']], bands: [{ from: 0, to: 40, color: C.red }, { from: 70, to: 90, color: C.green }], series: [{ pts: [[0, 0], [10, .18], [25, .5], [38, .86], [45, .97], [60, 1], [90, 1], [120, 1.03]], color: C.acc, width: 4 }] }), PT = S('circle', { r: 9, fill: C.acc, stroke: '#fff', 'stroke-width': 2.4 }, g); K.text(g, 70, 200, '脑血流量', { size: 13.5, bold: true, cls: 't-mut' }); L.t = K.text(g, 300, 366, '', { size: 16.5, bold: true, anchor: 'middle' });
    function cbf(v) { return v < 0 ? 0 : v < 38 ? .86 * v / 38 : v < 45 ? .86 + .11 * (v - 38) / 7 : v < 60 ? .97 + .03 * (v - 45) / 15 : 1; }
    function show() { var v = st.map - st.icp; L[0].textContent = st.map; L[1].textContent = st.icp; L[2].textContent = v; L[2].style.fill = v < 40 ? C.red : v < 70 ? C.amber : C.green; PT.setAttribute('cx', ch.X(cl(v, 0, 120))); PT.setAttribute('cy', ch.Y(cbf(v))); L.t.textContent = v < 40 ? '<40：自动调节失效，脑缺血' : v < 70 ? '低于正常，靠血管扩张勉强维持' : '正常 70–90：自动调节良好'; L.t.style.fill = v < 40 ? C.red : v < 70 ? C.amber : C.green; }
    show(); X.stack(g, q, { x: 594, y: 52, w: 346, h: 330, t0: 900, step: 1300, cards: [['两个公式', ['脑血流量 = **（平均动脉压 − 颅内压）÷ 脑血管阻力**', '脑灌注压 = 平均动脉压 − 颅内压'], C.blue], ['三个数', ['正常脑灌注压 **70–90 mmHg**', '**<40 mmHg**：自动调节失效', '颅内压接近平均动脉压：颅内血流几乎停止，**脑死亡**'], C.red], ['每分钟', ['约 1200 ml 血进颅'], C.teal]] });
    X.row(g, q, { x: 20, y: 394, w: 920, h: 132, fill: true, t0: 5000, step: 1100, cards: [['颅内压增高的六个后果', ['脑缺血、脑移位和脑疝、脑水肿、**库欣反应**、胃肠功能紊乱及消化道出血、**神经源性肺水肿**'], C.red], ['消化道出血', ['下丘脑自主神经中枢缺血 → 呕吐、应激性溃疡、出血、穿孔'], C.orange], ['神经源性肺水肿', ['急性者 **5%–10%**：呼吸急促、痰鸣、泡沫血痰'], C.purple]] });
    if (Sh.mode !== 'shot') [['平均动脉压', 'map', 40, 140], ['颅内压', 'icp', 5, 90]].forEach(function (d) { Sh.addCtrlLabel(d[0]); var e = Sh.E('input', { type: 'range', min: d[2], max: d[3], step: 1, value: st[d[1]], 'aria-label': d[0] }, Sh.ui.extra); e.addEventListener('input', function () { st.user = true; st[d[1]] = +e.value; show(); }); });
    q.tick = function (t) { if (st.user) return; var u = .5 - .5 * Math.cos(t / 9000 * 6.283); st.icp = Math.round(12 + 52 * u); show(); };
  }

  /* ---------- 库欣反应 ---------- */
  function figCushing(F, q) {
    var H = A.skull(F, 104, 36, .6), V = [A.vital(F, 214, 40, 184, '血压', '120/76', 'mmHg', C.red), A.vital(F, 214, 94, 184, '脉搏', '80', '次/分', C.green), A.vital(F, 214, 148, 184, '呼吸', '18', '次/分', C.blue)], E = A.ecg(F, 22, 262, 376, 78, 'normal', { beats: 5, color: C.green, sw: 2.4 }), R = P(F, '', 'none', C.blue, 3); S('rect', { x: 22, y: 352, width: 376, height: 58, rx: 8, fill: 'none', stroke: 'var(--line)' }, F); K.text(F, 30, 370, '呼吸', { size: 13, bold: true, color: C.blue }); K.text(F, 210, 442, '两慢一高：脉慢、呼吸慢、血压高', { size: 17, bold: true, anchor: 'middle', color: C.red });
    var AR = S('g', null, F); [[-1, 58], [1, 112], [1, 166]].forEach(function (a) { K.arrow(AR, 408, a[1] + (a[0] < 0 ? 22 : -8), 408, a[1] + (a[0] < 0 ? -8 : 22), { color: a[0] < 0 ? C.red : C.blue, w: 4 }); }); q.show(AR, 3200); var ph = 0, lt = 0;
    q.tick = function (t) { var u = pr(t, 800, 4600), rate = 5.2 - 2.8 * u, dt = Math.max(0, t - lt); lt = t; if (t < 60) ph = 0; ph += dt / 1000 * (1.3 - .55 * u); E.scroll(ph); V[0].set(Math.round(120 + 70 * u) + '/' + Math.round(76 + 14 * u)); V[1].set(String(Math.round(80 - 30 * u))); V[2].set(String(Math.round(18 - 9 * u))); H.set({ mass: u, shift: .5 * u, swell: u }); var d = '', i; for (i = 0; i <= 130; i++) { var x = 30 + i * 2.8, w = Math.sin((i / 130 * rate * 2 - ph * (1 - .3 * u)) * Math.PI); d += (i ? ' L' : 'M') + x.toFixed(1) + ',' + (386 - w * (9 + 9 * u)).toFixed(1); } R.setAttribute('d', d); };
  }

  /* ---------- 三主征 ---------- */
  function drawTriad(g, q) {
    var W = [['头痛', C.red, '最常见；早晨、夜间重'], ['喷射性呕吐', C.amber, '与进食无关'], ['视乳头水肿', C.purple, '重要的客观体征']], PD, HP, VM = [];
    W.forEach(function (w, i) { var x = 20 + i * 310, G = S('g', null, g); S('rect', { x: x, y: 52, width: 300, height: 270, rx: 14, class: 'pc' }, G); K.text(G, x + 18, 82, w[0], { size: 20, bold: true, color: w[1] }); K.text(G, x + 150, 308, w[2], { size: 15.5, bold: true, anchor: 'middle' });
      if (i < 2) { Sh.headBase(G, x + 140, 196, 54, 70); [-1, 1].forEach(function (s) { var ex = x + 140 + s * 24.5; window.Atlas.line(G, 'M' + (ex - 13) + ',189 C' + (ex - 6) + ',194 ' + (ex + 6) + ',194 ' + (ex + 13) + ',189', '#2a1712', 2.8, .9); window.Atlas.soft(G, 'M' + (ex - 12) + ',182 C' + (ex - 5) + ',177 ' + (ex + 6) + ',177 ' + (ex + 13) + ',183', '#5a2a1c', 1.6, .5, .5); S('path', { d: 'M' + (ex - s * 14) + ',170 C' + (ex - s * 4) + ',166 ' + (ex + s * 8) + ',168 ' + (ex + s * 15) + ',176 C' + (ex + s * 6) + ',173 ' + (ex - s * 4) + ',171 ' + (ex - s * 14) + ',175 Z', fill: '#2c1d17', 'fill-opacity': .82, class: 'flat' }, G); }); window.Atlas.soft(G, 'M' + (x + 136) + ',178 l-1,-10 M' + (x + 144) + ',178 l1,-10', '#5a2a1c', 1.6, .5, .5); }
      if (i === 0) { window.Atlas.lips(G, x + 140, 236, 14); window.Atlas.soft(G, 'M' + (x + 122) + ',243 q4,-6 5,-9 M' + (x + 158) + ',243 q-4,-6 -5,-9', '#5a2a1c', 1.6, .5, .5); HP = S('g', null, G); [[60, 126, -26], [96, 108, -8], [184, 108, 8], [222, 128, 26]].forEach(function (p) { P(HP, 'M' + (x + p[0]) + ',' + p[1] + ' l' + p[2] * .3 + ',-24', 'none', C.red, 5, { 'stroke-linecap': 'round' }); }); }
      if (i === 1) { S('ellipse', { cx: x + 143, cy: 237, rx: 15, ry: 12, fill: '#4a1016', stroke: '#a8534b', 'stroke-width': 3.4 }, G); S('path', { d: 'M' + (x + 134) + ',243 Q' + (x + 143) + ',238 ' + (x + 152) + ',243 Q' + (x + 143) + ',250 ' + (x + 134) + ',243 Z', fill: '#c56a66' }, G); for (var k = 0; k < 16; k++) VM.push([S('circle', { r: 3 + k % 4, fill: '#c9b24a' }, G), x + 152, 238, k]); }
      if (i === 2) { PD = { x: x + 150, g: G }; S('circle', { cx: x + 150, cy: 192, r: 84, fill: '#d8703a' }, G); S('circle', { cx: x + 222, cy: 200, r: 15, fill: '#a8481f', opacity: .7 }, G); PD.v = [0, 1, 2, 3].map(function () { return P(G, '', 'none', '#7d1420', 4); }); PD.a = [0, 1, 2, 3].map(function () { return P(G, '', 'none', '#c93a34', 2.4); }); PD.h = S('circle', { cx: x + 150, cy: 192, r: 22, fill: '#f0b98a', opacity: .55 }, G); PD.d = S('circle', { cx: x + 150, cy: 192, r: 20, fill: '#f7dba4', stroke: '#c98a4a' }, G); PD.c = S('circle', { cx: x + 150, cy: 192, r: 8, fill: '#fff6dc' }, G); }
      q.show(G, 200 + i * 1200); });
    X.row(g, q, { x: 20, y: 334, w: 920, h: 192, fill: true, t0: 4200, step: 1100, cards: [['头痛怎么加重', ['**用力、咳嗽、弯腰、低头**', '额部、颞部多见，进行性加重'], C.red], ['视乳头长什么样', ['充血、**边缘模糊**、中央凹陷消失、隆起、**静脉怒张**', '长期不解除 → **继发性视神经萎缩**，视野向心性缩小，可失明'], C.purple], ['2026.01 原题', ['视乳头水肿 ≠ 一定有占位', '没有视乳头水肿 ≠ 没有颅内高压', '急性脑疝**可以没有**视乳头水肿'], C.acc], ['婴幼儿', ['头颅增大、颅缝分开、前囟饱满', '叩诊**破罐音**（MacEwen 征）'], C.teal]] });
    q.tick = function (t) { HP.setAttribute('opacity', (.55 + .45 * Math.sin(t / 220)).toFixed(2)); VM.forEach(function (v) { var u = ((t + v[3] * 90) % 1400) / 1400; v[0].setAttribute('cx', (v[1] + 120 * u).toFixed(1)); v[0].setAttribute('cy', (v[2] - 26 * Math.sin(u * 2.6) + 54 * u * u + (v[3] % 5) * 3).toFixed(1)); v[0].setAttribute('opacity', 1 - u * .7); }); var e = pr(t, 3200, 7600), x = PD.x; PD.d.setAttribute('r', 20 + 9 * e); PD.d.setAttribute('fill', e > .5 ? '#f0a676' : '#f7dba4'); PD.d.setAttribute('stroke-width', 1.4 * (1 - e)); PD.h.setAttribute('r', 22 + 18 * e); PD.c.setAttribute('r', 8 * (1 - e)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s, k) { var wv = 10 * e; PD.v[k].setAttribute('d', 'M' + x + ',192 C' + (x + s[0] * (18 + wv)) + ',' + (192 + s[1] * 26) + ' ' + (x + s[0] * (30 - wv)) + ',' + (192 + s[1] * 44) + ' ' + (x + s[0] * 52) + ',' + (192 + s[1] * 62)); PD.v[k].setAttribute('stroke-width', 4 + 3.4 * e); PD.a[k].setAttribute('d', 'M' + x + ',192 C' + (x + s[0] * 28) + ',' + (192 + s[1] * 14) + ' ' + (x + s[0] * 46) + ',' + (192 + s[1] * 26) + ' ' + (x + s[0] * 68) + ',' + (192 + s[1] * 40)); }); };
  }

  /* ---------- 治疗 ---------- */
  function drawTx(g, q) {
    var L = [['病因治疗', '切占位、清血肿、引流或分流脑脊液', C.red], ['脱水', '20% 甘露醇、呋塞米、高渗盐水、20% 白蛋白', C.blue], ['糖皮质激素', '减轻脑水肿；对颅脑创伤性脑水肿无明确疗效', C.purple], ['巴比妥', '异戊巴比妥钠、硫喷妥钠降代谢；未改善预后', C.teal], ['过度换气', 'PaCO₂ 每降 1 mmHg，脑血流减少 2%', C.amber]];
    L.forEach(function (l, i) { var y = 54 + i * 50, G = S('g', null, g); S('rect', { x: 20, y: y, width: 520, height: 43, rx: 10, fill: K.mix(l[2], 10), stroke: K.mix(l[2], 60), 'stroke-width': 1.5 }, G); K.text(G, 34, y + 28, (i + 1) + '. ' + l[0], { size: 16, bold: true, color: l[2] }); K.text(G, 172, y + 28, l[1], { size: 14.5 }); q.show(G, 200 + i * 900); });
    // PaCO2 与脑血流
    var ch = K.chart(g, { x: 600, y: 84, w: 320, h: 176, x0: 15, x1: 60, y0: 0, y1: 1.6, noY: true, reveal: false, xticks: [[20, '20'], [35, '35'], [45, '45'], [60, 'PaCO₂']], bands: [{ from: 15, to: 25, color: C.red, label: '缺血' }, { from: 30, to: 35, color: C.green, label: '可用' }], series: [{ pts: [[15, .36], [20, .46], [30, .72], [40, 1], [50, 1.26], [60, 1.45]], color: C.acc, width: 4 }] }), PT = S('circle', { r: 9, fill: C.acc, stroke: '#fff', 'stroke-width': 2.4 }, g); K.text(g, 920, 74, '脑血流量', { size: 13.5, bold: true, cls: 't-mut', anchor: 'end' }); var PL = K.text(g, 760, 304, '', { size: 14.5, bold: true, anchor: 'middle' });
    X.row(g, q, { x: 20, y: 312, w: 920, h: 166, fill: true, t0: 4800, step: 1100, cards: [['一般处理', ['留观；看**神志、瞳孔、生命体征**', '补液**量出为入**；频繁呕吐禁食', '昏迷、咳痰难：气管切开'], C.blue], ['绝对不要', ['**高位灌肠**、用力排便（用轻泻药）', '**吗啡、哌替啶**（抑制呼吸）', '盲目**腰穿**（可诱发脑疝）'], C.red], ['检查顺序', ['**头颅 CT 首选**，急症尤其', 'MRI 看软组织；DSA 看血管', '颅内压监测'], C.green]] });
    X.banner(g, q, 20, 488, 920, '2026.01 原题', '治疗颅内高压，**错误**的是把 PaCO₂ 过度通气到 **20 mmHg 以下**：血管过度收缩，脑缺血', 8200, { size: 15 });
    q.tick = function (t) { var v = 40 - 21 * (.5 - .5 * Math.cos(t / 7000 * 6.283)), y = v < 20 ? .36 + .1 * (v - 15) / 5 : v < 30 ? .46 + .26 * (v - 20) / 10 : .72 + .28 * (v - 30) / 10; PT.setAttribute('cx', ch.X(v)); PT.setAttribute('cy', ch.Y(y)); PL.textContent = 'PaCO₂ ' + Math.round(v) + ' mmHg，脑血流约 ' + Math.round(y * 100) + '%'; PL.style.fill = v < 25 ? C.red : v < 36 ? C.green : 'var(--ink)'; };
  }

  /* ---------- 小脑幕切迹疝 ---------- */
  function figTent(F, q) {
    var H = A.skull(F, 210, 26, .8), L = {}; q.show(X.tag(F, 210 + 20 * .8, 26 + 176 * .8, 300, 238, '钩回、海马回\n挤进幕切迹', { color: C.red, size: 14, anchor: 'start' }), 2600); q.show(X.tag(F, 210 + 40 * .8, 26 + 160 * .8, 330, 106, '动眼神经', { color: C.amber, size: 14, anchor: 'start' }), 1600); q.show(X.tag(F, 210 - 12, 26 + 170 * .8, 20, 236, '大脑脚受压\n对侧偏瘫', { color: C.blue, size: 14, anchor: 'start' }), 3600);
    S('rect', { x: 20, y: 304, width: 380, height: 150, rx: 12, fill: 'var(--pan)', stroke: 'var(--line)' }, F); var E = eyes(F, 210, 356, 1.12); L.t = K.text(F, 210, 434, '', { size: 16, bold: true, anchor: 'middle' });
    q.tick = function (t) { var u = pr(t, 800, 6400), r = 6, l = 6, pt = 0, s = '左侧病变，瞳孔还等大', c = C.green; if (t > 2400) { l = 6 - 3 * pr(t, 2400, 3200); s = '先缩小：动眼神经受刺激（很短暂）'; c = C.amber; } if (t > 4200) { l = 3 + 10 * pr(t, 4200, 5600); pt = pr(t, 4600, 5800); s = '患侧散大，直接、间接对光反射消失'; c = C.red; } if (t > 9200) { r = 6 + 7 * pr(t, 9200, 10400); s = '双侧散大：脑干动眼神经核坏了，濒死'; c = C.purple; } E.set(r, l, pt); H.set({ edh: u, shift: u, uncus: pr(t, 2200, 6000), swell: .6 * u }); L.t.textContent = s; L.t.style.fill = c; };
  }
  function figFora(F, q) {
    var H = A.skull(F, 210, 26, .98); q.show(X.tag(F, 210 + 12, 26 + 276 * .98, 320, 330, '小脑扁桃体\n挤进枕骨大孔', { color: C.red, size: 14.5, anchor: 'start' }), 2000); q.show(X.tag(F, 206, 26 + 262 * .98, 22, 320, '延髓受压\n呼吸中枢', { color: C.purple, size: 14.5, anchor: 'start' }), 3200);
    S('rect', { x: 20, y: 372, width: 380, height: 84, rx: 12, fill: 'var(--pan)', stroke: 'var(--line)' }, F); var R = P(F, '', 'none', C.blue, 3.4), L = K.text(F, 210, 396, '', { size: 16, bold: true, anchor: 'middle' });
    q.tick = function (t) { H.set({ tonsil: pr(t, 900, 5200), swell: .5 * pr(t, 600, 4000) }); var stop = t > 6000, d = '', i, W = 340; for (i = 0; i <= 170; i++) { var x = i / 170, tt = t / 1000 - (1 - x) * 4.2, on = tt < 6 ? Math.sin(tt * 5.2) * 15 * (tt > 4.6 ? .5 + .5 * Math.cos((tt - 4.6) * 9) : 1) : 0; d += (i ? ' L' : 'M') + (40 + W * x).toFixed(1) + ',' + (426 - on).toFixed(1); } R.setAttribute('d', d); R.style.stroke = stop ? C.red : C.blue; L.textContent = stop ? '早期即可突发呼吸骤停' : '呼吸'; L.style.fill = stop ? C.red : C.blue; };
  }
  function drawCmp(g, q) {
    var R = [['疝入的组织', '颞叶钩回、海马回', '小脑扁桃体、延髓'], ['压到什么', '中脑大脑脚、动眼神经、大脑后动脉', '延髓呼吸中枢'], ['意识障碍', '出现早，进行性加重', '出现较晚'], ['瞳孔', '患侧先小后大，最后双侧散大', '可忽大忽小'], ['运动', '病变对侧偏瘫，重者去脑强直', '颈项强直、强迫头位'], ['生命体征紊乱', '出现较晚', '出现早，突发呼吸骤停']];
    var gr = K.grid(g, { x: 20, y: 54, cols: [140, 390, 390], rh: 38, hh: 36, size: 15.5, head: ['', '小脑幕切迹疝（颞叶钩回疝）', '枕骨大孔疝（小脑扁桃体疝）'], hcolor: function (c) { return [null, C.red, C.purple][c]; }, rows: R, boldCell: function (r, c) { return r === 3 && c === 1 || r === 5 && c === 2; }, color: function (r, c) { return r === 5 && c === 2 ? C.purple : r === 3 && c === 1 ? C.red : null; } }); q.show(gr.g, 100); R.forEach(function (r, i) { q.at(600 + i * 950, function () { gr.hlRow(i); }); }); q.at(6500, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 332, w: 920, h: 146, fill: true, t0: 5200, step: 1000, cards: [['第一步：争取时间', ['快速静脉输注 **20% 甘露醇**等高渗药', '保持气道，呼吸停就插管'], C.red], ['第二步：去病因', ['清除血肿、切除肿瘤', '脑积水：分流或三脑室底造瘘'], C.green], ['去不掉病因', ['**侧脑室外引流**：降压最快', '减压：幕切迹疝做**颞肌下减压**，枕大孔疝做**枕下减压**', '去骨瓣减压；内减压'], C.blue]] });
    X.banner(g, q, 20, 490, 920, '记法', '幕切迹疝看**瞳孔**，枕大孔疝看**呼吸**', 8200, { size: 16 });
  }

  X.page({
    title: '颅内压增高与脑疝图解', sub: '第十九章：正常值、体积-压力曲线、脑灌注压、库欣反应、三主征、治疗、两种脑疝。2026.01 考了 3 道细节题',
    items: [
      { id: 'norm', name: '颅内压的形成与正常值', short: '正常值', group: '颅内压', ref: '182', fig: figNorm, title: '颅腔是个硬盒子，里面装三样东西', cap: '成人 70–200 mmH₂O，儿童 50–100 mmH₂O（侧卧位）', cards: [
        ['三样内容物', ['**脑组织、脑脊液、血液**', '颅腔成人约 1400–1500 ml，容积固定'], C.blue],
        ['正常值（侧卧位）', ['成人 **70–200 mmH₂O**', '儿童 **50–100 mmH₂O**'], C.green],
        ['怎么调节', ['脑组织短时间压不动', '靠**脑脊液**（分泌减少、吸收增多）和**脑血流量**'], C.amber],
        ['代偿的极限', ['内容物增加 **>5%**', '或颅腔缩小 **>8%–10%**'], C.red]], key: '成人超过 200 mmH₂O 就是颅内压增高' },
      { id: 'curve', name: '体积-压力曲线', short: '体积压力曲线', group: '颅内压', ref: '182–183', tourMs: 11000, draw: drawCurve, title: '先平后陡：代偿用完，压力飙升', cap: '指数曲线；中线和颅后窝病变来得快；婴儿和老人来得慢', cards: [['曲线', ['初期病变增大，压力变化轻微；代偿失调后短期内出现颅高压危象或脑疝'], C.red], ['五个影响因素', ['年龄、病变扩张速度、病变部位、伴发脑水肿程度、全身系统性疾病'], C.blue]], key: '颅后窝和中线占位，症状出现早而重' },
      { id: 'cause', name: '颅内压增高的原因', short: '五类原因', group: '颅内压', ref: '182–184', exam: ['押题：简答'], tourMs: 11200, draw: drawCause, title: '五类原因：占位、水肿、积水、血多、盒子小', cap: '占位、脑水肿、脑脊液障碍、脑血流异常、颅腔变小',
        ans: ['**颅内占位性病变**：血肿、肿瘤、脑脓肿等', '**脑组织体积增大**：脑水肿', '**脑脊液循环和（或）吸收障碍**：脑积水', '**脑血流过度灌注或静脉回流受阻**：脑肿胀、静脉窦血栓', '**先天性畸形使颅腔容积变小**：狭颅症、颅底凹陷症'], cards: [['两种类型', ['弥漫性：压力均匀，无明显移位；**局灶性**：有压力差，易成脑疝'], C.red]], key: '局灶性的更危险，因为有压力差' },
      { id: 'cpp', name: '脑灌注压与后果', short: '脑灌注压', group: '颅内压', ref: '183', tourMs: 11500, draw: drawCpp, title: '脑灌注压：低于 40 就缺血', cap: '脑灌注压 = 平均动脉压 − 颅内压，正常 70–90 mmHg', cards: [['公式', ['脑灌注压 = 平均动脉压 − 颅内压；脑血流量 = 脑灌注压 ÷ 脑血管阻力'], C.blue], ['六个后果', ['脑血流量降低、脑移位和脑疝、脑水肿、库欣反应、胃肠功能紊乱及消化道出血、神经源性肺水肿'], C.red], ['脑水肿两种', ['血管源性（细胞外）：损伤、肿瘤、感染；细胞毒性（细胞内）：缺血、缺氧'], C.orange]], key: '血压升高是在保脑灌注，不要急着降压' },
      { id: 'cushing', name: '库欣反应', short: '库欣反应', group: '表现', ref: '183', exam: ['高频选择'], fig: figCushing, title: '库欣反应：两慢一高', cap: '心率慢、呼吸慢、血压高；见于急性颅内压增高', cards: [
        ['表现', ['**心率变慢、呼吸减慢、血压升高**'], C.red],
        ['什么时候出现', ['颅内压**急剧**增高', '慢性者不明显'], C.amber],
        ['为什么', ['灌注压不够，机体升高血压保脑血流，反射性心率减慢'], C.blue],
        ['意味着什么', ['离脑疝不远，立即脱水、查 CT、准备手术'], C.purple]], key: '和休克正好相反：休克是血压低、心率快' },
      { id: 'triad', name: '三主征与诊断', short: '三主征', group: '表现', ref: '184–185', exam: ['2026.01 选择', '押题：简答'], tourMs: 11200, draw: drawTriad, title: '三主征：头痛、呕吐、视乳头水肿', cap: '视乳头水肿是重要客观体征；没有它也不能排除颅内高压', ans: ['**头痛**：最常见症状之一，早晨或夜间较重，多在额部及颞部，用力、咳嗽、弯腰、低头时加重', '**呕吐**：可呈喷射性', '**视乳头水肿**：重要客观体征，充血、边缘模糊、中央凹陷消失、隆起、静脉怒张；长期可致视神经继发性萎缩', '意识障碍及生命体征变化：嗜睡至昏迷，血压升高、脉搏徐缓、呼吸减慢', '小儿：头颅增大、颅缝增宽、前囟饱满、破罐音'], cards: [['诊断', ['三主征齐全可确诊；**头颅 CT 首选**；腰穿须慎重'], C.blue]], key: '题目说“视盘水肿说明必有占位”是错的' },
      { id: 'tx', name: '颅内压增高的治疗', short: '治疗', group: '处理', ref: '185', exam: ['2026.01 选择', '押题：简答'], tourMs: 11500, draw: drawTx, title: '降颅压：去病因最根本，过度换气要适度', cap: '甘露醇脱水；忌高位灌肠、吗啡、哌替啶；PaCO₂ 不能低于 20', ans: ['**一般处理**：留院观察神志、瞳孔、生命体征；频繁呕吐禁食；补液量出为入；用轻泻药，不作高位灌肠；昏迷及咳痰困难者考虑气管切开', '**病因治疗**：切除占位病变；脑积水引流或分流；急性脑疝紧急手术', '**药物脱水**：20% 甘露醇、呋塞米、高渗盐水、20% 人血白蛋白', '**糖皮质激素**：减轻脑水肿（对颅脑创伤所致者无明确疗效）', '**巴比妥治疗、过度换气**', '**对症**：镇痛但忌用吗啡、哌替啶；抗癫痫；镇静'], cards: [['过度换气', ['PaCO₂ 每降 1 mmHg，脑血流减少 2%；过低会脑缺血'], C.amber]], key: '头痛再厉害，也不能用吗啡、哌替啶', extra: [['出处说明', ['“维持 PaCO₂ 在 30–35 mmHg”是临床常用范围，第 10 版 p185 只写了每下降 1 mmHg 减少 2%；真题考的是不能低到 20 以下。']]] },
      { id: 'tent', name: '小脑幕切迹疝', short: '小脑幕切迹疝', group: '脑疝', ref: '186–187', exam: ['2026.01 选择', '历年高频'], fig: figTent, tourMs: 12500, title: '小脑幕切迹疝：同侧瞳孔大，对侧肢体瘫', cap: '颞叶钩回、海马回疝入幕切迹，压动眼神经和大脑脚', cards: [
        ['谁挤进去', ['颞叶**钩回、海马回** → 小脑幕切迹裂孔'], C.red],
        ['压到什么', ['**动眼神经** → 患侧瞳孔', '**大脑脚** → 对侧偏瘫', '**大脑后动脉** → 枕叶缺血'], C.amber],
        ['瞳孔三步', ['患侧**先缩小** → **散大**、光反射消失、上睑下垂 → **双侧散大**'], C.purple],
        ['其他', ['意识：嗜睡 → 深昏迷', '重者去脑强直；最后呼吸循环衰竭'], C.blue]],
        ans: ['**定义**：颅内压增高时，颞叶钩回、海马回通过小脑幕切迹被推移至幕下，压迫脑干、动眼神经和大脑后动脉引起的一系列综合征', '**颅内压增高症状**：剧烈头痛、与进食无关的频繁呕吐、烦躁；急性者可无视乳头水肿', '**瞳孔改变**：病侧先缩小、对光反射迟钝，随后散大、直接和间接对光反射消失，伴上睑下垂、眼球外斜；晚期双侧散大', '**运动障碍**：病变对侧肢体肌力减弱或瘫痪，病理征阳性；严重时去脑强直', '**意识改变**：嗜睡、浅昏迷至深昏迷', '**生命体征紊乱**：心率、血压、呼吸不规则，最终呼吸循环衰竭'], key: '瞳孔定侧别：哪边大，血肿多在哪边' },
      { id: 'fora', name: '枕骨大孔疝', short: '枕骨大孔疝', group: '脑疝', ref: '186–187', fig: figFora, title: '枕骨大孔疝：呼吸先停', cap: '小脑扁桃体下疝压延髓，生命体征紊乱早，意识障碍晚', cards: [
        ['谁挤进去', ['**小脑扁桃体**及延髓 → 枕骨大孔 → 椎管'], C.red],
        ['表现', ['剧烈头痛、频繁呕吐、**颈项强直、强迫头位**', '瞳孔可忽大忽小'], C.amber],
        ['最要命的', ['**生命体征紊乱出现早，意识障碍出现晚**', '早期可**突发呼吸骤停**'], C.purple],
        ['常见诱因', ['颅后窝占位', '颅内高压时**腰椎穿刺**'], C.blue]], key: '颅后窝肿瘤病人做完腰穿突然不喘气：枕骨大孔疝' },
      { id: 'cmp', name: '两种脑疝对照与抢救', short: '脑疝对照', group: '脑疝', ref: '186–187', exam: ['预测：病例'], tourMs: 11800, draw: drawCmp, title: '两种脑疝：一个看瞳孔，一个看呼吸', cap: '先甘露醇争取时间，再去病因；去不掉做脑室外引流或减压', cards: [['治疗', ['快速静脉输注高渗降颅压药', '去除病因：清血肿、切肿瘤', '侧脑室外引流、脑脊液分流、减压术（颞肌下、枕下、去骨瓣）'], C.green]],
        grid: [['', '小脑幕切迹疝', '枕骨大孔疝'], [['疝入', '钩回、海马回', '小脑扁桃体'], ['意识障碍', '早', '晚'], ['瞳孔', '患侧先小后大', '忽大忽小'], ['运动', '对侧偏瘫', '颈项强直'], ['呼吸骤停', '晚', '早']]], key: '大脑镰下疝（扣带回疝）是第三种，症状多不典型' }
    ],
    tableName: '数字速查',
    table: X.table(['项目', '数字或答案'], [['颅内压正常', '成人 70–200，儿童 50–100 mmH₂O'], ['颅腔容积', '1400–1500 ml'], ['脑脊液 / 血液占比', '约 10% / 2%–11%'], ['脑灌注压', '正常 70–90；<40 mmHg 自动调节失效'], ['库欣反应', '心率慢、呼吸慢、血压高'], ['三主征', '头痛、呕吐、视乳头水肿'], ['首选检查', '头颅 CT'], ['过度换气', 'PaCO₂ 每降 1 mmHg，脑血流减 2%'], ['小脑幕切迹疝', '钩回、海马回；患侧瞳孔散大'], ['枕骨大孔疝', '小脑扁桃体；早期呼吸骤停'], ['忌用', '高位灌肠、吗啡、哌替啶、腰穿']]),
    quiz: [
      { id: 'norm', q: '成人侧卧位颅内压正常值为', o: ['50–100 mmH₂O', '70–200 mmH₂O', '100–250 mmH₂O', '200–300 mmH₂O'], a: 1, why: '儿童 50–100 mmH₂O。' },
      { id: 'curve', q: '颅内压增高症状出现较早且明显的占位是', o: ['大脑凸面', '前颅窝底', '颅后窝或中线', '老年人额叶'], a: 2, why: '容易堵住脑脊液通路，造成梗阻性脑积水。' },
      { id: 'cause', q: '更容易发生脑疝的是', o: ['弥漫性脑水肿', '交通性脑积水', '局灶性占位', '静脉窦血栓'], a: 2, why: '局灶性增高有压力差，推动脑组织移位。' },
      { id: 'cpp', q: '平均动脉压 90 mmHg、颅内压 55 mmHg，脑灌注压为', o: ['35 mmHg', '55 mmHg', '72 mmHg', '145 mmHg'], a: 0, why: '90 − 55 = 35，低于 40，自动调节失效。' },
      { id: 'cushing', q: '急性颅内压增高时，生命体征的典型变化是', o: ['血压低、脉快、呼吸快', '血压高、脉慢、呼吸慢', '血压高、脉快、呼吸快', '血压低、脉慢、呼吸慢'], a: 1, why: '库欣反应：两慢一高。' },
      { id: 'triad', q: '关于视乳头水肿，正确的是', o: ['说明颅内必有占位', '是颅内压增高的重要客观体征', '没有水肿就说明没有颅内高压', '急性脑疝一定有'], a: 1, why: '2026.01 原题。' },
      { id: 'triad', q: '颅内压增高“三主征”是', o: ['头痛、呕吐、偏瘫', '头痛、呕吐、视乳头水肿', '头痛、血压高、脉慢', '头痛、昏迷、瞳孔散大'], a: 1, why: '三者出现时间并不一致。' },
      { id: 'triad', q: '疑似急性颅内血肿，首选检查是', o: ['腰椎穿刺', '头颅 CT', '头颅 MRI', '脑电图'], a: 1, why: '快速、精确、无创，尤其适合急症；腰穿可诱发脑疝。' },
      { id: 'tx', q: '颅内压增高的治疗，不正确的是', o: ['甘露醇脱水', '利尿剂', '巴比妥治疗', '过度通气使 PaCO₂ 低于 20 mmHg'], a: 3, why: '2026.01 原题。过低造成脑血管过度收缩、脑缺血。' },
      { id: 'tx', q: '颅内压增高的病人便秘，应', o: ['高位灌肠', '用轻泻药', '嘱用力排便', '不处理'], a: 1, why: '高位灌肠和用力排便会使颅内压骤升。' },
      { id: 'tent', q: '小脑幕切迹疝，疝入的脑组织是', o: ['小脑扁桃体', '扣带回', '颞叶钩回和海马回', '枕叶'], a: 2, why: '2026.01 考了细节。' },
      { id: 'tent', q: '左侧硬膜外血肿并发小脑幕切迹疝，典型体征是', o: ['左瞳孔散大，左侧偏瘫', '左瞳孔散大，右侧偏瘫', '右瞳孔散大，左侧偏瘫', '双侧瞳孔缩小'], a: 1, why: '患侧动眼神经受压，患侧大脑脚受压致对侧偏瘫。' },
      { id: 'tent', q: '小脑幕切迹疝时，患侧瞳孔散大是因为压迫了', o: ['视神经', '动眼神经', '展神经', '交感神经'], a: 1, why: '早期先受刺激而短暂缩小，后麻痹散大。' },
      { id: 'fora', q: '早期就可能突发呼吸骤停的脑疝是', o: ['小脑幕切迹疝', '枕骨大孔疝', '大脑镰下疝', '小脑幕上行疝'], a: 1, why: '延髓呼吸中枢直接受压。' },
      { id: 'cmp', q: '确诊脑疝后，首先应', o: ['腰椎穿刺放液', '快速静脉输注甘露醇', '做 MRI', '静滴激素后观察'], a: 1, why: '先争取时间，再去除病因。' }
    ]
  });
})();
