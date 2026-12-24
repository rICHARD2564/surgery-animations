/* 肿瘤图解：按人卫《外科学》第 10 版第十一章（p88–100）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr;
  var TUM = '#b0596f', TUMD = '#6f2f45', MASS = '#e0b15c';

  // 不规则轮廓：n 越大毛刺越多，amp 越大越不规则
  /* ---------- 肿瘤：结节状肿块。轮廓由 d 给，页面照旧用 setAttribute('d', …) 改大小，里面的结节、血管跟着缩放 ---------- */
  function plTumor(g, d, c, st, sm) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), sd = 11, k, i, raw = G.setAttribute.bind(G); function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
    function box(q) { var n = q.match(/-?\d+(\.\d+)?/g).map(Number), x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, j; for (j = 0; j < n.length; j += 2) { x0 = Math.min(x0, n[j]); x1 = Math.max(x1, n[j]); y0 = Math.min(y0, n[j + 1]); y1 = Math.max(y1, n[j + 1]); } return [(x0 + x1) / 2, (y0 + y1) / 2, Math.max(.5, (x1 - x0 + y1 - y0) / 4)]; }
    var b = box(d), r = Math.max(b[2], b[2] < 3 ? 16 : 0), SH = A.soft(G, d, DK, Math.max(2, r * .16), .3, Math.max(1, r * .1)), M = A.solid(G, d, c, { ao: Math.max(3, r * .4), aoo: .6, rim: Math.max(.8, r * .07), sw: Math.max(.9, Math.min(1.8, r * .05)), edge: st && st !== 'none' && !/^#fff/i.test(st) ? st : mx(c, st ? 44 : 50, st ? '#fff' : DK) }), T = S('g', { transform: 'translate(' + b[0].toFixed(1) + ',' + b[1].toFixed(1) + ') scale(' + b[2].toFixed(2) + ')' }, M.inner), AO = M.querySelector('.at-ao');
    [[.74, 10, .27], [.42, 6, .27], [0, 1, .27]].forEach(function (q) { for (k = 0; k < q[1]; k++) { var a = k / q[1] * 6.2832 + q[0] * 3 + (R() - .5) * .3, x = Math.cos(a) * q[0], y = Math.sin(a) * q[0], z = q[2] * (.86 + R() * .34); S('circle', { cx: x.toFixed(3), cy: y.toFixed(3), r: z.toFixed(3), fill: A.grad(mx(c, 82 + Math.round(R() * 3) * 6, '#e8a0a0'), { hi: 30, lo: 48 }), stroke: mx(c, 46, DK), 'stroke-width': .02, 'stroke-opacity': .42 }, T); S('ellipse', { cx: (x - z * .34).toFixed(3), cy: (y - z * .42).toFixed(3), rx: (z * .26).toFixed(3), ry: (z * .15).toFixed(3), fill: '#fff', 'fill-opacity': .12, transform: 'rotate(-32 ' + (x - z * .34).toFixed(3) + ' ' + (y - z * .42).toFixed(3) + ')' }, T); } });
    A.line(T, 'M-.95,.2 C-.6,.1 -.5,-.2 -.2,-.16 C.1,-.12 .2,.2 .5,.12 M-.2,-.16 C-.16,-.5 .1,-.6 .16,-.9 M.5,.12 C.7,0 .8,-.3 .92,-.3 M-.1,.95 C-.06,.6 .2,.5 .5,.12 M-.5,-.12 C-.66,-.4 -.6,-.6 -.7,-.72', mx('var(--blood)', 62, DK), .045, .62);
    if (sm) T.setAttribute('opacity', .3);   // 表面光滑的肿块，结节只隐约看得见
    G.setAttribute = function (a, v) { if (a !== 'd') return raw(a, v); var q = box(v); SH.setAttribute('d', v); M.set(v); AO.setAttribute('stroke-width', Math.max(1.5, q[2] * .4).toFixed(1)); T.setAttribute('transform', 'translate(' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + ') scale(' + q[2].toFixed(2) + ')'); };
    return G;
  }
  function blobD(cx, cy, r, amp, n, seed) {
    var p = [], i, m = 90; seed = seed || 0;
    for (i = 0; i <= m; i++) { var a = i / m * 6.2832, rr = r * (1 + amp * (1.5 * Math.pow(Math.abs(Math.sin(a * n / 2 + seed)), .7) - .95) + amp * .2 * Math.sin(a * 3 + seed * 2)); p.push((cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1)); }
    return 'M' + p.join(' L') + ' Z';
  }
  function blob(g, cx, cy, r, amp, n, fill, stroke, seed, sw) { if (fill === TUM) return plTumor(g, blobD(cx, cy, r, amp, n, seed), fill, stroke); return S('path', { d: blobD(cx, cy, r, amp, n, seed), fill: fill, stroke: stroke || 'none', 'stroke-width': sw || 2 }, g); }

  /* ---------- 良恶性 ---------- */
  function figBm(F, q) {
    var a = S('g', null, F), b = S('g', null, F), M1, cells = [], i;
    K.text(a, 210, 30, '良性：有包膜，推得动', { size: 17, bold: true, anchor: 'middle', color: C.green }); A.skin(a, 24, 46, 372, { h: 146, hairs: [.12, .88] });
    M1 = S('g', null, a); S('circle', { cx: 210, cy: 122, r: 40, fill: MASS, stroke: '#fff3d6', 'stroke-width': 5 }, M1); S('circle', { cx: 210, cy: 122, r: 43, fill: 'none', stroke: '#a9762a', 'stroke-width': 1.6 }, M1);
    var ar = S('g', null, a); K.arrow(ar, 262, 122, 318, 122, { color: C.green, w: 3 }); K.arrow(ar, 158, 122, 102, 122, { color: C.green, w: 3 });
    K.text(b, 210, 248, '恶性：长进周围，固定，会转移', { size: 17, bold: true, anchor: 'middle', color: C.red }); A.skin(b, 24, 268, 372, { h: 156, hairs: [.05, .95] });
    var M2 = blob(b, 150, 344, 46, .3, 11, TUM, TUMD, 1.2, 2.4); S('path', { d: 'M112,270 C126,300 172,300 188,270 L188,262 L112,262 Z', fill: '#5a1d22' }, b);
    S('path', { d: 'M196,350 C236,372 262,340 306,356', fill: 'none', stroke: 'var(--mut)', 'stroke-width': 9, opacity: .45, 'stroke-linecap': 'round' }, b); var LN = S('ellipse', { cx: 330, cy: 360, rx: 27, ry: 20, fill: '#d9b98a', stroke: '#8d6a3b', 'stroke-width': 2 }, b), LC = S('ellipse', { cx: 330, cy: 360, rx: 0, ry: 0, fill: TUM }, b);
    for (i = 0; i < 6; i++) cells.push(S('circle', { r: 4.6, fill: TUM, stroke: '#ffd9e2', opacity: 0 }, b));
    K.text(b, 150, 450, '边界不清，表面可破溃', { size: 14, bold: true, anchor: 'middle' }); K.text(b, 326, 450, '区域淋巴结', { size: 14, bold: true, anchor: 'middle' });
    q.show(a, 200); q.show(b, 2600);
    q.tick = function (t) {
      M1.setAttribute('transform', 'translate(' + (26 * Math.sin(t / 520)).toFixed(1) + ',0)'); M2.setAttribute('d', blobD(150, 344, 30 + 18 * pr(t, 2800, 6500), .3, 11, 1.2));
      cells.forEach(function (c, k) { var u = ((t - 4200 - k * 420) / 2600); u = u < 0 ? -1 : u % 1; if (u < 0) return c.setAttribute('opacity', 0); c.setAttribute('cx', (194 + 118 * u).toFixed(1)); c.setAttribute('cy', (351 + 9 * Math.sin(u * 7)).toFixed(1)); c.setAttribute('opacity', 1); });
      var v = pr(t, 5400, 8200); LC.setAttribute('rx', (19 * v).toFixed(1)); LC.setAttribute('ry', (13 * v).toFixed(1)); LN.setAttribute('rx', 27 + 5 * v);
    };
  }

  /* ---------- 活检 ---------- */
  function drawDx(g, q) {
    var D = [['穿刺活检', C.blue, '深部或体表实体瘤', '避开大血管和空腔脏器'], ['钳取活检', C.teal, '体表、腔道黏膜肿瘤', '胃肠镜、支气管镜下夹取'], ['切取活检', C.amber, '太大，切不净或会毁容', '只切一小块，给下一步定方案'], ['切除活检', C.green, '能整个切下来的肿块', '良性者同时就治好了']], MV = [];
    D.forEach(function (d, i) {
      var x = 20 + i * 233, cx = x + 110, G = S('g', null, g); S('rect', { x: x, y: 54, width: 221, height: 262, rx: 14, class: 'pc' }, G); K.text(G, cx, 82, d[0], { size: 18, bold: true, anchor: 'middle', color: d[1] });
      var clip = A.clipOf ? null : null, P = S('g', null, G);
      if (i === 1) { S('path', { d: 'M' + (x + 14) + ',214 H' + (x + 207) + ' V244 H' + (x + 14) + ' Z', fill: '#d98c86' }, P); S('path', { d: 'M' + (x + 14) + ',214 H' + (x + 80) + ' C' + (x + 84) + ',176 ' + (x + 138) + ',176 ' + (x + 142) + ',214 H' + (x + 207), fill: TUM, stroke: TUMD, 'stroke-width': 2 }, P); }
      else { S('rect', { x: x + 14, y: 100, width: 193, height: 144, rx: 10, fill: 'var(--skin)', stroke: 'var(--skin-edge)' }, P); blob(P, cx, 176, i === 2 ? 58 : 34, i === 3 ? .05 : .12, 7, i === 3 ? MASS : TUM, i === 3 ? '#a9762a' : TUMD, i); }
      var N = S('g', null, P), core;
      if (i === 0) { S('path', { d: 'M0,0 L-74,-52 M0,0 L-14,-4 M0,0 L-6,-12', fill: 'none', stroke: '#c9d3da', 'stroke-width': 6, 'stroke-linecap': 'round' }, N); S('rect', { x: -112, y: -88, width: 48, height: 22, rx: 5, fill: '#7f95a3', transform: 'rotate(35 -88 -77)' }, N); core = [N, cx - 34, 146, cx + 6, 180]; }
      if (i === 1) { S('path', { d: 'M0,0 L0,-92', stroke: '#8fa2ae', 'stroke-width': 7, 'stroke-linecap': 'round' }, N); S('path', { d: 'M-2,-4 C-14,2 -14,16 -3,20 M2,-4 C14,2 14,16 3,20', fill: 'none', stroke: '#8fa2ae', 'stroke-width': 5, 'stroke-linecap': 'round' }, N); core = [N, cx, 150, cx, 176]; }
      if (i === 2) { S('path', { d: 'M-17,-26 L17,-26 L0,14 Z', fill: '#e8a9b8', stroke: '#fff', 'stroke-width': 2 }, N); core = [N, cx + 14, 142, cx + 58, 116]; }
      if (i === 3) { S('ellipse', { cx: 0, cy: 0, rx: 50, ry: 46, fill: 'none', stroke: C.green, 'stroke-width': 3, 'stroke-dasharray': '7 5' }, N); core = [N, cx, 176, cx, 176]; }
      MV.push(core); X.rich(G, cx, 272, d[2], { size: 14.5, width: 200, anchor: 'middle', bold: true }); X.rich(G, cx, 298, d[3], { size: 13, width: 206, anchor: 'middle' }); q.show(G, 200 + i * 1100);
    });
    X.row(g, q, { x: 20, y: 328, w: 920, h: 198, fill: true, t0: 4800, step: 1100, cards: [
      ['病理是定性的依据', ['各类活检都有**促使肿瘤扩散的潜在可能**，严格掌握适应证', '可疑黑色素瘤：小病灶**完整切除**活检'], C.red],
      ['细胞学检查', ['**脱落细胞**：痰、胸腹水、尿液、宫颈涂片', '**针吸**：淋巴结、甲状腺、乳腺', '方便、创伤小，但**看不到组织结构**，分型难'], C.blue],
      ['分子病理（第五级诊断）', ['免疫组化：判别组织来源', '基因检测：指导靶向治疗', '液体活检：循环肿瘤细胞、循环肿瘤 DNA'], C.purple]] });
    q.tick = function (t) { MV.forEach(function (m, i) { var u = pr((t + 400) % 4200, 900, 2300); m[0].setAttribute('transform', 'translate(' + (m[1] + (m[3] - m[1]) * u).toFixed(1) + ',' + (m[2] + (m[4] - m[2]) * u).toFixed(1) + ')'); }); };
  }

  /* ---------- 标志物 ---------- */
  function drawMark(g, q) {
    var R = [['甲胎蛋白 AFP', '肝癌、恶性畸胎瘤', '我国用于肝癌普查', C.red], ['癌胚抗原 CEA', '结肠、胃、肺、乳腺癌', '大肠癌术后监测复发', C.amber], ['CA19-9、CA50', '消化系统癌', '辅助诊断', C.orange], ['HCG', '绒毛膜上皮癌（绒癌）', '诊断和看疗效', C.pink], ['酸性磷酸酶', '前列腺癌', '骨转移时碱性磷酸酶也升', C.blue], ['碱性磷酸酶 ALP', '肝癌、骨肉瘤', '梗阻性黄疸也会升，别误判', C.purple], ['乳酸脱氢酶 LDH', '肝癌、恶性淋巴瘤', '不同程度增高', C.teal], ['VCA-IgA 抗体', '鼻咽癌（EB 病毒）', '阳性率约 90%，用于筛查', C.green]];
    var gr = K.grid(g, { x: 20, y: 54, cols: [180, 250, 270], rh: 46, hh: 32, size: 15, head: ['标志物', '见于', '用在哪'], rows: R.map(function (r) { return r.slice(0, 3); }), color: function (r, c) { return c === 0 ? R[r][3] : null; } });
    q.show(gr.g, 100); R.forEach(function (r, i) { q.at(600 + i * 900, function () { gr.hlRow(i); }); }); q.at(8000, function () { gr.hlRow(-1); });
    X.stack(g, q, { x: 734, y: 54, w: 206, h: 400, t0: 1200, step: 2200, cards: [['怎么看标志物', ['多数只有**量的差别**，特异度较低', '用于**辅助诊断、看疗效、随访**', '术前高、术后正常、**又逐渐升高** → 提示复发'], C.acc], ['激素类', ['垂体瘤：生长激素高', '胰岛细胞癌：低血糖', '甲状旁腺肿瘤：高血钙'], C.blue]] });
    X.banner(g, q, 20, 476, 920, '随访配对', '肝癌查 **AFP**，大肠癌查 **CEA**，绒癌和睾丸癌查 **HCG**，泌乳素瘤查催乳素', 7200, { size: 15 });
  }

  /* ---------- TNM ---------- */
  function stage(t, n, m) {
    if (m) return ['Ⅳ', C.red]; if (n === 3) return ['ⅢC', C.orange]; if (t === 4) return ['ⅢB', C.orange];
    if (n === 2 || t === 3 && n === 1) return ['ⅢA', C.orange]; if (t === 3 || t === 2 && n === 1) return ['ⅡB', C.amber];
    if (t === 2 || n === 1) return ['ⅡA', C.amber]; if (t === 1) return ['Ⅰ', C.green]; return ['0（Tis）', C.green];
  }
  function figTnm(F, q) {
    var st = { t: 1, n: 0, m: 0, user: false }, L = {}, i;
    K.text(F, 28, 34, '拿乳腺癌试一遍（p91）', { size: 16, bold: true });
    S('path', { d: 'M40,60 H268 V336 C200,356 96,350 40,330 Z', fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, F); S('path', { d: 'M40,300 C100,318 200,320 268,304 V336 C200,356 96,350 40,330 Z', fill: '#c98d80', opacity: .75 }, F); K.text(F, 154, 334, '胸壁', { size: 13, anchor: 'middle', bold: true, color: '#3a1d18' });
    var TM = blob(F, 140, 170, 20, .14, 8, TUM, TUMD, 2); L.t = K.text(F, 140, 174, '', { size: 16, bold: true, anchor: 'middle', color: '#fdfdfd' }); L.t.style.paintOrder = 'stroke'; L.t.style.stroke = '#3a1020'; L.t.style.strokeWidth = '3.4px';
    var ND = [[250, 84], [284, 104], [262, 126], [300, 138], [236, 112], [286, 74]].map(function (p) { return S('circle', { cx: p[0], cy: p[1], r: 10, fill: '#d9c49a', stroke: '#8d6a3b', 'stroke-width': 1.6 }, F); }); L.n = K.text(F, 324, 108, '', { size: 16, bold: true, color: C.blue }); K.text(F, 324, 128, '淋巴结', { size: 13, cls: 't-mut' });
    S('path', { d: 'M276,190 H396 V330 H276 Z', fill: 'var(--pan)', stroke: 'var(--line)' }, F); K.text(F, 336, 212, '远处脏器', { size: 13.5, anchor: 'middle', cls: 't-mut' }); var OG = [['🫁', 306, 246], ['🦴', 364, 246], ['🧠', 306, 292]].map(function (o) { return K.icon(F, o[1], o[2], o[0], 28); }); K.text(F, 364, 298, '肝', { size: 17, bold: true, anchor: 'middle', color: 'var(--mot)' }); L.m = K.text(F, 336, 326, '', { size: 14.5, bold: true, anchor: 'middle' });
    L.box = S('rect', { x: 40, y: 366, width: 356, height: 84, rx: 14, 'stroke-width': 2.4 }, F); L.a = K.text(F, 218, 396, '', { size: 18, bold: true, anchor: 'middle' }); L.s = K.text(F, 218, 434, '', { size: 28, bold: true, anchor: 'middle' });
    function show() {
      var r = [9, 20, 34, 52, 70][st.t], s = stage(st.t, st.n, st.m), NM = 'T' + (st.t || 'is') + ' N' + st.n + ' M' + st.m; TM.setAttribute('d', blobD(140, st.t === 4 ? 240 : 176, r, .14, 8, 2)); L.t.setAttribute('y', (st.t === 4 ? 246 : 182)); L.t.textContent = st.t ? 'T' + st.t : ''; ND.forEach(function (c, k) { var on = k < st.n * 2; c.setAttribute('fill', on ? TUM : '#d9c49a'); c.setAttribute('r', on ? 12 : 10); });
      L.n.textContent = 'N' + st.n; OG.forEach(function (o) { o.setAttribute('opacity', st.m ? 1 : .25); }); L.m.textContent = 'M' + st.m; L.m.style.fill = st.m ? C.red : C.green; L.a.textContent = NM; L.s.textContent = s[0].indexOf('0') ? s[0] + ' 期' : '0 期（原位癌）'; L.s.style.fill = s[1]; L.box.setAttribute('fill', K.mix(s[1], 14)); L.box.setAttribute('stroke', s[1]);
    }
    show();
    if (Sh.mode !== 'shot') [['T', 't', 4], ['N', 'n', 3], ['M', 'm', 1]].forEach(function (d) { Sh.addCtrlLabel(d[0]); var e = Sh.E('input', { type: 'range', min: 0, max: d[2], step: 1, value: st[d[1]], 'aria-label': d[0] + ' 分期' }, Sh.ui.extra); e.addEventListener('input', function () { st.user = true; st[d[1]] = +e.value; show(); }); });
    var EX = [[1, 0, 0], [2, 0, 0], [2, 1, 0], [3, 1, 0], [4, 1, 0], [2, 3, 0], [2, 1, 1]], last = -1; q.tick = function (t) { if (st.user) return; var k = Math.floor(t / 1500) % EX.length; if (k === last) return; last = k; st.t = EX[k][0]; st.n = EX[k][1]; st.m = EX[k][2]; show(); };
  }

  /* ---------- 手术 ---------- */
  function drawSurg(g, q) {
    var D = [['R0：切干净', C.green, '镜下切缘也没有肿瘤'], ['R1：镜下残留', C.amber, '大体切净，切缘阳性'], ['R2：肉眼残留', C.red, '看得见的肿瘤没切完']], K2 = [];
    D.forEach(function (d, i) {
      var x = 20 + i * 212, cx = x + 101, G = S('g', null, g); S('rect', { x: x, y: 54, width: 202, height: 250, rx: 14, class: 'pc' }, G); K.text(G, cx, 82, d[0], { size: 17, bold: true, anchor: 'middle', color: d[1] });
      S('rect', { x: x + 14, y: 96, width: 174, height: 160, rx: 10, fill: 'var(--skin)', stroke: 'var(--skin-edge)' }, G); blob(G, cx, 176, 38, .16, 8, TUM, TUMD, 1);
      if (i === 1) [[-51, 4], [-46, -24], [-49, 24]].forEach(function (p) { S('circle', { cx: cx + p[0], cy: 176 + p[1], r: 3.2, fill: TUMD }, G); });
      if (i === 2) blob(G, cx - 44, 204, 21, .2, 6, TUM, TUMD, 2);
      var c = S('ellipse', { cx: i === 2 ? cx + 14 : cx, cy: i === 2 ? 170 : 176, rx: [66, 49, 48][i], ry: [62, 48, 46][i], fill: 'none', stroke: d[1], 'stroke-width': 3.6, 'stroke-dasharray': '420' }, G); K2.push(c); K.text(G, cx, 284, d[2], { size: 14, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 1300);
    });
    X.stack(g, q, { x: 660, y: 54, w: 280, h: 250, t0: 4200, step: 900, cards: [['无瘤原则三条', ['**不切割**：不直接切瘤，从四周往中央解剖', '**整块切除**：原发灶和区域淋巴结连在一起切', '**无瘤技术**：任何操作都不碰肿瘤本身'], C.red]] });
    var gr = K.grid(g, { x: 20, y: 316, cols: [150, 440, 330], rh: 30, hh: 28, size: 14, head: ['手术类型', '做什么', '例子'], rows: [['预防性', '治癌前病变，防恶变', '隐睾复位；家族性结肠息肉病切结肠'], ['诊断性', '明确性质', '切取、切除活检'], ['根治性', '瘤切除、广泛切除（皮肤恶性切 3–5 cm、深达肌膜）、根治术', '大多数早期实体瘤首选'], ['姑息性', '缓解症状，防并发症', '晚期胃癌解除梗阻'], ['减瘤', '切大部分，余下靠放化疗', '卵巢癌、Burkitt 淋巴瘤、睾丸癌'], ['重建康复', '修形态和功能', '乳房重建']], color: function (r, c) { return c === 0 ? [C.blue, C.purple, C.green, C.orange, C.amber, C.teal][r] : null; } }); q.show(gr.g, 5400);
    q.tick = function (t) { K2.forEach(function (c, i) { c.setAttribute('stroke-dashoffset', (420 * (1 - pr(t, 700 + i * 1300, 2300 + i * 1300))).toFixed(1)); }); };
  }

  /* ---------- 化疗四种用法 ---------- */
  function drawChemo(g, q) {
    var Y = [92, 176, 260], RW = [['新辅助化疗', '手术或放疗前先用', C.amber, 0], ['辅助化疗', '根治性手术或放疗后尽早用', C.blue, 1]], TM = [], G0 = S('g', null, g);
    RW.forEach(function (r, i) {
      var y = 54 + i * 124, G = S('g', null, g); S('rect', { x: 20, y: y, width: 560, height: 114, rx: 14, class: 'pc' }, G); K.text(G, 36, y + 28, r[0], { size: 17.5, bold: true, color: r[2] }); K.text(G, 36 + K.tw(r[0]) * 17.5 + 14, y + 28, r[1], { size: 14 });
      S('line', { x1: 60, x2: 540, y1: y + 74, y2: y + 74, stroke: 'var(--mut)', 'stroke-width': 3 }, G); var b1 = blob(G, 110, y + 74, 28, .14, 7, TUM, TUMD, 1), b2 = blob(G, 290, y + 74, i ? 28 : 15, .14, 7, TUM, TUMD, 1), s = S('g', null, G);
      K.text(G, i ? 480 : 200, y + 62, '化疗', { size: 15, bold: true, anchor: 'middle', color: r[2] }); K.arrow(G, i ? 450 : 170, y + 86, i ? 510 : 230, y + 86, { color: r[2], w: 3 }); K.text(G, 380, y + 62, '手术', { size: 15, bold: true, anchor: 'middle', color: C.red }); K.icon(G, 380, y + 88, '✂️', 20);
      if (!i) K.text(G, 480, y + 100, '切得掉，切得少', { size: 13.5, bold: true, anchor: 'middle' }); else { b1.remove(); [[430, -14], [448, 14], [434, 22]].forEach(function (p) { TM.push(S('circle', { cx: p[0], cy: y + 74 + p[1], r: 4, fill: TUM, stroke: '#ffd9e2' }, G)); }); }
      q.show(G, 200 + i * 1700);
    });
    X.row(g, q, { x: 20, y: 302, w: 560, h: 108, fill: true, t0: 3800, step: 1000, cards: [['根治性化疗', ['急性淋巴细胞白血病、恶性淋巴瘤、**睾丸癌、绒癌**'], C.red], ['姑息性化疗', ['晚期不能手术：延长生命、减轻痛苦'], C.purple]] });
    X.stack(g, q, { x: 594, y: 54, w: 346, h: 356, t0: 5600, step: 1000, cards: [['两个最爱考的区别', ['**新辅助**：缩小肿瘤，提高切除率，保留器官功能，早杀微转移', '**辅助**：针对**可能存在的微转移**，降低复发'], C.amber], ['化疗药按来源分', ['烷化剂、抗代谢药、抗肿瘤抗生素、植物药、激素和杂类'], C.blue], ['毒副作用', ['近期（给药后 4 周内）：骨髓、胃肠道、脱发、神经、肝肾', '远期：不育、致畸、第二原发肿瘤'], C.red]] });
    X.row(g, q, { x: 20, y: 422, w: 920, h: 104, fill: true, t0: 8200, step: 600, max: 14.5, cards: [['靶向治疗', ['HER2 阳性：**曲妥珠单抗**；CD20 阳性 B 细胞淋巴瘤：**利妥昔单抗**；RAS 野生型结直肠癌：西妥昔单抗；VEGF：贝伐珠单抗'], C.teal], ['免疫治疗', ['免疫检查点抑制剂：**PD-1、PD-L1、CTLA-4**；CAR-T；肿瘤疫苗；细胞因子；溶瘤病毒'], C.green]] });
    q.tick = function (t) { TM.forEach(function (c, k) { c.setAttribute('opacity', (1 - .9 * pr(t, 3600 + k * 350, 5200 + k * 350)).toFixed(2)); }); };
  }

  /* ---------- 放疗敏感性 ---------- */
  function drawRadio(g, q) {
    var D = [['高度敏感', C.green, 'M', .08, '淋巴造血系统肿瘤\n生殖细胞肿瘤（精原细胞瘤）\n肾母细胞瘤'], ['中度敏感', C.amber, 'M', .42, '鼻咽癌、食管癌、口腔癌\n皮肤癌、宫颈癌、肛管癌\n喉内型喉癌、肝癌'], ['不敏感', C.red, 'M', .9, '骨肉瘤（2025.01 真题）\n分化高的多不敏感\n以手术为主']], B = [], RY = [];
    D.forEach(function (d, i) {
      var x = 20 + i * 200, cx = x + 95, G = S('g', null, g), k; S('rect', { x: x, y: 54, width: 190, height: 316, rx: 14, class: 'pc' }, G); K.text(G, cx, 82, d[0], { size: 18, bold: true, anchor: 'middle', color: d[1] });
      for (k = 0; k < 3; k++) RY.push(S('path', { d: 'M' + (cx - 34 + k * 34) + ',96 V150', stroke: '#ffd54a', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '10 9', fill: 'none' }, G));
      S('circle', { cx: cx, cy: 204, r: 50, fill: 'none', stroke: 'var(--mut)', 'stroke-dasharray': '4 5' }, G); var b = blob(G, cx, 204, 46, .1, 8, TUM, TUMD, i); B.push([b, cx, d[3], i]);
      d[4].split('\n').forEach(function (s, n) { K.text(G, cx, 288 + n * 26, s, { size: 14, bold: !n, anchor: 'middle' }); }); q.show(G, 200 + i * 700);
    });
    X.stack(g, q, { x: 634, y: 54, w: 306, h: 316, t0: 2800, step: 1200, cards: [['首选放疗根治', ['**鼻咽癌**：放疗为首选根治手段', '**肛管癌**：同步放化疗首选'], C.green], ['X 刀与 γ 刀', ['X 刀：直径 **<5 cm**；γ 刀：**<3 cm**', '单次大剂量，适合位置固定的小肿瘤'], C.blue], ['约 70% 的病人', ['病程中某个时期需要放疗'], C.purple]] });
    X.row(g, q, { x: 20, y: 382, w: 920, h: 144, fill: true, t0: 6400, step: 900, cards: [['放疗的副作用', ['皮肤黏膜损伤、**放射性肺损伤**', '**骨髓抑制**、胃肠道反应', '长期生存者警惕放疗诱发的肿瘤'], C.red], ['和手术配合', ['乳腺癌、直肠癌、软组织肉瘤等：术前或术后放疗，减少**局部复发**', '两者都是局部治疗，**对远处转移作用不大**'], C.amber], ['姑息放疗', ['缩小瘤体、止血、镇痛', '预防病理性骨折'], C.teal]] });
    q.tick = function (t) { var u = pr(t, 1800, 7200); B.forEach(function (b) { b[0].setAttribute('d', blobD(b[1], 204, 46 * (1 - (1 - b[2]) * u), .1, 8, b[3])); }); RY.forEach(function (r) { r.setAttribute('stroke-dashoffset', (-t / 22).toFixed(1)); }); };
  }

  /* ---------- 综合治疗 ---------- */
  function drawComp(g, q) {
    var cx = 236, cy = 214, W = [['手术', C.red], ['化疗', C.amber], ['放疗', C.orange], ['靶向', C.blue], ['免疫', C.purple], ['中医药', C.green], ['内分泌', C.pink], ['康复支持', C.teal]], HB = [];
    W.forEach(function (w, i) { var a = -Math.PI / 2 + i * Math.PI / 4, x = cx + 158 * Math.cos(a), y = cy + 124 * Math.sin(a), G = S('g', null, g); S('line', { x1: cx, y1: cy, x2: x, y2: y, stroke: K.mix(w[1], 60), 'stroke-width': 3 }, G); S('rect', { x: x - 44, y: y - 19, width: 88, height: 38, rx: 19, fill: 'var(--pan)', stroke: w[1], 'stroke-width': 2.2 }, G); K.text(G, x, y + 6, w[0], { size: 16, bold: true, anchor: 'middle', color: w[1] }); q.show(G, 500 + i * 420); HB.push(G); });
    S('circle', { cx: cx, cy: cy, r: 52, fill: K.mix(C.acc, 24), stroke: C.acc, 'stroke-width': 2.4 }, g); K.text(g, cx, cy - 4, '多学科', { size: 17, bold: true, anchor: 'middle' }); K.text(g, cx, cy + 20, '讨论 MDT', { size: 15, bold: true, anchor: 'middle' });
    var gr = K.grid(g, { x: 470, y: 54, cols: [246, 224], rh: 42, hh: 32, size: 14.5, head: ['六种综合模式（p96）', '例子'], rows: [['① 手术后放疗、化疗（传统）', '乳腺癌、大肠癌'], ['② 先化疗或放疗，后手术', '直肠癌、骨肉瘤、Ⅲ期乳腺癌'], ['③ 不能手术的先放化疗，再手术', '卵巢癌、睾丸癌'], ['④ 放疗、化疗同时', '尤因肉瘤、非小细胞肺癌'], ['⑤ 放化疗加生物治疗', '非霍奇金淋巴瘤、胃癌'], ['⑥ 化疗加靶向', 'B 细胞淋巴瘤、乳腺癌']], color: function (r, c) { return c === 0 ? [C.red, C.amber, C.orange, C.purple, C.green, C.blue][r] : null; } }); q.show(gr.g, 3200); [0, 1, 2, 3, 4, 5].forEach(function (i) { q.at(3900 + i * 800, function () { gr.hlRow(i); }); }); q.at(8700, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 392, w: 920, h: 134, fill: true, t0: 5200, step: 900, cards: [['Ⅰ期', ['以**手术**为主'], C.green], ['Ⅱ期', ['**局部治疗**为主（切除或放疗），辅以全身化疗'], C.blue], ['Ⅲ期', ['**综合治疗**：手术前、后、术中放疗或化疗'], C.amber], ['Ⅳ期', ['**全身治疗**为主，辅以局部对症'], C.red]] });
  }

  /* ---------- 三级预防与随访 ---------- */
  function drawPrev(g, q) {
    var D = [['一级预防', '病因预防', '不得病', C.green, ['戒烟、合理膳食、锻炼', '少接触石棉、苯、重金属', '乙肝疫苗防肝癌；化学预防'], '🛡️'], ['二级预防', '早发现、早诊断、早治疗', '早治愈', C.amber, ['高发区、高危人群定期检查', '切除胃肠道腺瘤、息肉', '治疗宫颈不典型增生'], '🔍'], ['三级预防', '临床、康复、姑息治疗', '少痛苦，活得久', C.red, ['减轻痛苦', '提高生存质量', '延长生命'], '🤝']];
    D.forEach(function (d, i) { var x = 20 + i * 310, G = S('g', null, g); S('rect', { x: x, y: 54, width: 300, height: 206, rx: 14, fill: K.mix(d[3], 9), stroke: K.mix(d[3], 60), 'stroke-width': 1.8 }, G); K.icon(G, x + 264, 88, d[5], 32); K.text(G, x + 18, 84, d[0], { size: 20, bold: true, color: d[3] }); K.text(G, x + 18, 112, d[1], { size: 16, bold: true }); d[4].forEach(function (s, k) { K.text(G, x + 18, 144 + k * 27, '• ' + s, { size: 14.5 }); }); K.text(G, x + 18, 244, '目标：' + d[2], { size: 15, bold: true, color: d[3] }); q.show(G, 200 + i * 1400); });
    var X0 = 60, W = 840, y = 340, XX = function (yr) { return X0 + W * Math.min(yr, 8) / 8; }, H = S('g', null, g); K.text(H, 20, 300, '随访：治疗后', { size: 17, bold: true }); S('rect', { x: XX(0), y: y - 12, width: XX(2) - XX(0), height: 24, fill: K.mix(C.red, 45) }, H); S('rect', { x: XX(2), y: y - 12, width: XX(5) - XX(2), height: 24, fill: K.mix(C.amber, 45) }, H); S('rect', { x: XX(5), y: y - 12, width: XX(8) - XX(5), height: 24, fill: K.mix(C.green, 45) }, H);
    [['每 3 个月至少一次', 1, C.red], ['每半年一次', 3.5, C.amber], ['每年一次，直到终身', 6.5, C.green]].forEach(function (s) { K.text(H, XX(s[1]), y - 22, s[0], { size: 15.5, bold: true, anchor: 'middle', color: s[2] }); }); [[0, '治疗'], [2, '2 年'], [5, '5 年']].forEach(function (s) { K.text(H, XX(s[0]), y + 32, s[1], { size: 14, bold: true, anchor: 'middle' }); }); q.show(H, 4600);
    var DT = []; [0, .25, .5, .75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8].forEach(function (v, i) { if (i) DT.push([S('circle', { cx: XX(v), cy: y, r: 6, fill: 'var(--ink)', opacity: 0 }, g), 5200 + i * 170]); });
    X.row(g, q, { x: 20, y: 392, w: 920, h: 134, fill: true, t0: 7600, step: 700, cards: [['国际抗癌联盟的三个 1/3', ['**1/3 可以预防，1/3 早诊可治愈，1/3 可减轻痛苦、延长寿命**'], C.acc], ['随访查什么', ['局部和区域淋巴结；肺（CT）、肝（超声、CT/MRI）、骨（全身骨扫描）', '腹部肿瘤术后别忘**直肠指诊**'], C.blue], ['治疗后的转归', ['临床治愈、恶化、复发'], C.purple]] });
    q.tick = function (t) { DT.forEach(function (d) { d[0].setAttribute('opacity', t > d[1] ? .85 : 0); }); };
  }

  /* ---------- 黑色素瘤 ---------- */
  function drawMole(g, q) {
    var D = [['A', '不对称', '两半对折不重合', C.red], ['B', '边界不规则', '锯齿、缺口', C.amber], ['C', '颜色不均匀', '深浅混杂', C.purple], ['D', '直径 >6 mm', '比铅笔头粗', C.blue]], TK = [];
    D.forEach(function (d, i) {
      var x = 20 + i * 152, cx = x + 71, G = S('g', null, g); S('rect', { x: x, y: 54, width: 142, height: 214, rx: 14, class: 'pc' }, G); K.text(G, x + 14, 88, d[0], { size: 28, bold: true, color: d[3] }); K.text(G, x + 40, 84, d[1], { size: 15.5, bold: true });
      S('rect', { x: x + 11, y: 102, width: 120, height: 112, rx: 10, fill: '#eec7a4', stroke: '#c99a72' }, G);
      if (i === 0) { S('path', { d: 'M' + (cx - 34) + ',160 C' + (cx - 40) + ',124 ' + (cx + 4) + ',118 ' + (cx + 8) + ',138 C' + (cx + 44) + ',134 ' + (cx + 46) + ',184 ' + (cx + 10) + ',182 C' + (cx - 6) + ',206 ' + (cx - 30) + ',186 ' + (cx - 34) + ',160 Z', fill: '#4a2c22' }, G); S('line', { x1: cx, x2: cx, y1: 108, y2: 208, stroke: '#fff', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, G); }
      if (i === 1) blob(G, cx, 158, 32, .24, 7, '#4a2c22', null, 1.6);
      if (i === 2) { blob(G, cx, 158, 34, .1, 5, '#6b4030', null, 1); blob(G, cx - 10, 150, 15, .2, 4, '#23130e', null, 1); blob(G, cx + 13, 168, 12, .2, 4, '#a56a4a', null, 2); blob(G, cx + 11, 143, 8, .2, 4, '#8d3b46', null, 2); }
      if (i === 3) { var c = S('circle', { cx: cx, cy: 150, r: 10, fill: '#4a2c22' }, G), L = K.text(G, cx, 206, '', { size: 15, bold: true, anchor: 'middle', color: '#3a1d12' }); TK.push([c, L]); }
      K.text(G, cx, 244, d[2], { size: 14, bold: true, anchor: 'middle', color: d[3] }); q.show(G, 200 + i * 1000);
    });
    X.stack(g, q, { x: 634, y: 54, w: 306, h: 214, t0: 3000, step: 1200, cards: [['黑色素瘤怎么治', ['小病灶**完整切除活检**，大病灶可部分切取', '证实后尽快**广泛切除**，早期根治切除最好', '**不主张截肢**；还可靶向、免疫治疗'], C.red]] });
    // 三种痣的层次
    var NV = [['皮内痣', '真皮层', '高出皮面，可有毛，少恶变', C.green, .5], ['交界痣', '基底细胞层', '扁平色深，手足多，**易恶变**', C.red, .12], ['混合痣', '两者都有', '皮内痣与交界痣同时存在', C.amber, .3]];
    NV.forEach(function (n, i) {
      var x = 20 + i * 202, G = S('g', null, g), k; S('rect', { x: x, y: 280, width: 192, height: 246, rx: 14, class: 'pc' }, G); K.text(G, x + 96, 306, n[0], { size: 17, bold: true, anchor: 'middle', color: n[3] }); A.skin(G, x + 12, 330, 168, { h: 92, hairs: i === 0 ? [.5] : [] });
      var rows = i === 0 ? [[22, 6], [32, 7], [42, 5]] : i === 1 ? [[9, 9], [14, 6]] : [[9, 9], [24, 6], [36, 5]]; rows.forEach(function (r) { for (k = 0; k < r[1]; k++) S('circle', { cx: x + 96 + (k - (r[1] - 1) / 2) * 10, cy: 330 + r[0], r: 4.4, fill: '#3a1d12' }, G); });
      K.text(G, x + 96, 446, '痣细胞在' + n[1], { size: 14, bold: true, anchor: 'middle' }); X.rich(G, x + 96, 472, n[2], { size: 14, width: 176, anchor: 'middle', hl: C.red }); q.show(G, 5200 + i * 900);
    });
    X.stack(g, q, { x: 634, y: 280, w: 306, h: 246, t0: 7600, step: 900, cards: [['恶变信号', ['色素加深、变大，**瘙痒、疼痛**', '破溃、出血更要警惕'], C.amber], ['处理', ['及时**完整切除**送病理', '**切忌**不完整切除或化学烧灼', '冷冻、电灼没有病理，不宜推广'], C.red]] });
    q.tick = function (t) { TK.forEach(function (k) { var v = 3 + 6 * pr(t % 5200, 600, 3400); k[0].setAttribute('r', (v * 3.4).toFixed(1)); k[1].textContent = v.toFixed(0) + ' mm'; }); };
  }

  /* ---------- 皮肤癌与体表肿物 ---------- */
  function drawSkin(g, q) {
    var P = [['基底细胞癌', C.blue, '鼻梁旁、眼睫；鼠咬状溃疡', '慢，很少转移，**放疗敏感**'], ['鳞状细胞癌', C.red, '慢性溃疡、窦道、瘢痕上长', '菜花状，**会淋巴转移**，手术加清扫']];
    P.forEach(function (p, i) {
      var x = 20 + i * 232, G = S('g', null, g), cx = x + 111; S('rect', { x: x, y: 54, width: 222, height: 222, rx: 14, class: 'pc' }, G); K.text(G, cx, 80, p[0], { size: 17.5, bold: true, anchor: 'middle', color: p[1] }); A.skin(G, x + 12, 124, 198, { h: 78, hairs: [.12, .88] }); var OG = G; G = S('g', { transform: 'translate(0,8)' }, OG);
      if (!i) { S('path', { d: 'M' + (cx - 42) + ',116 C' + (cx - 40) + ',104 ' + (cx - 28) + ',104 ' + (cx - 24) + ',118 C' + (cx - 14) + ',138 ' + (cx + 14) + ',138 ' + (cx + 24) + ',118 C' + (cx + 28) + ',104 ' + (cx + 40) + ',104 ' + (cx + 42) + ',116 C' + (cx + 34) + ',152 ' + (cx - 34) + ',152 ' + (cx - 42) + ',116 Z', fill: TUM, stroke: TUMD, 'stroke-width': 2 }, G); }
      else { [[-36, 102, 14], [-16, 97, 14], [8, 98, 14], [30, 103, 13], [0, 106, 16]].forEach(function (c) { S('circle', { cx: cx + c[0], cy: c[1] + 6, r: c[2], fill: TUM, stroke: TUMD, 'stroke-width': 1.6 }, G); }); S('path', { d: 'M' + (cx - 46) + ',112 C' + (cx - 30) + ',160 ' + (cx + 30) + ',160 ' + (cx + 42) + ',112 Z', fill: TUM }, G); }
      G = OG; X.rich(G, cx, 226, p[2], { size: 13.5, width: 210, anchor: 'middle', bold: true }); X.rich(G, cx, 246, p[3], { size: 13.5, width: 206, anchor: 'middle' }); q.show(G, 200 + i * 1000);
    });
    X.stack(g, q, { x: 484, y: 54, w: 456, h: 222, t0: 2400, step: 1200, cards: [['血管瘤三种', ['**毛细血管瘤**：婴儿红点红斑，压之稍褪色，多在 1 年内停止生长或消退', '**海绵状**：皮下软块，青紫，及早切除', '**蔓状**：迂曲血管，可有杂音；术前血管造影，备足血'], C.red], ['隆突性皮肤纤维肉瘤', ['低度恶性，**切除后极易复发**，要多切正常皮肤和深筋膜'], C.purple]] });
    var gr = K.grid(g, { x: 20, y: 288, cols: [150, 440, 330], rh: 34, hh: 30, size: 14, head: ['体表肿物', '认它的特征', '处理要点'], rows: [['皮脂腺囊肿', '头面、背部，表面有**小黑点**，内为豆渣物'.replace(/\*\*/g, ''), '先控制感染再切除'], ['皮样囊肿', '眉梢或颅骨骨缝，囊性畸胎瘤', '可与颅内相通，术前要估计到'], ['表皮样囊肿', '臀、肘，外伤把表皮带入皮下', '切除'], ['腱鞘囊肿', '手腕、足背，坚硬感', '击破、抽液注药或切除，易复发'], ['脂肪瘤', '四肢、躯干，分叶、质软、境界清', '深部者可恶变，及时切除'], ['神经鞘瘤 / 神经纤维瘤', '沿神经干 / 多发对称加咖啡斑', '鞘瘤沿神经纵行切开，包膜内剥离']], color: function (r, c) { return c === 0 ? [C.amber, C.blue, C.teal, C.green, C.orange, C.purple][r] : null; } });
    q.show(gr.g, 5200); [0, 1, 2, 3, 4, 5].forEach(function (i) { q.at(5900 + i * 650, function () { gr.hlRow(i); }); }); q.at(9900, function () { gr.hlRow(-1); });
  }

  X.page({
    title: '外科肿瘤总论图解', sub: '第十一章：良恶性、活检、标志物、TNM、手术与放化疗、综合治疗、三级预防、体表肿瘤。TNM 和综合治疗是 2025.01 简答原题',
    items: [
      { id: 'bm', name: '良性与恶性', short: '良恶性', group: '诊断', ref: '88–89', fig: figBm, title: '摸肿块：有没有包膜，推不推得动', cap: '良性有包膜、慢、能推动；恶性无包膜、硬、固定、会转移', cards: [
        ['良性', ['病程长，多有**包膜**，质地像原来的组织，能推动', '突然增大：想到**出血、感染或恶变**'], C.green],
        ['恶性', ['病程短，多无包膜，质硬，边界不清、**固定**', '可坏死、溃疡、出血；晚期恶病质'], C.red],
        ['局部表现六条', ['肿块、疼痛（**夜间更重**）、溃疡、出血、梗阻、转移症状'], C.amber],
        ['看年龄', ['儿童：胚胎性肿瘤、白血病；青少年：**肉瘤**；中年以上：**癌**'], C.blue]], key: '癌来自上皮，肉瘤来自间叶组织：两者的主要区别是组织来源（2025.01 原题）',
        extra: [['我国最常见的恶性肿瘤', ['依次为肺癌、结直肠癌、胃癌、肝癌、女性乳腺癌']], ['有癌前病变或相关病的', ['胃癌：萎缩性胃炎、慢性胃溃疡、胃息肉', '肝癌：乙型肝炎；鼻咽癌：EB 病毒；大肠癌：腺瘤性息肉病；乳头状瘤或癌：黏膜白斑']]] },
      { id: 'dx', name: '活检与病理诊断', short: '活检四法', group: '诊断', ref: '90–91', tourMs: 11800, draw: drawDx, title: '活检四种取法：穿、钳、切取、切除', cap: '太大切不净用切取，能整块拿下用切除；活检有促使扩散的可能，要严格掌握适应证',
        cards: [['四种活检', ['**穿刺**：深部实体瘤，避开大血管和空腔脏器', '**钳取**：腔道黏膜，内镜下夹取', '**切取**：病变太大，切一小块定性', '**切除**：连同部分正常组织整个切下，良性者即达治疗目的'], C.blue], ['细胞学', ['脱落细胞学（痰、胸腹水、尿、宫颈涂片）和针吸细胞学；缺点是看不到组织结构'], C.teal], ['分子病理', ['免疫组化、基因检测、液体活检'], C.purple]], key: '确诊恶性肿瘤靠病理，影像和标志物都只是线索' },
      { id: 'mark', name: '肿瘤标志物', short: '标志物', group: '诊断', ref: '89–90、97', exam: ['高频选择'], tourMs: 12000, draw: drawMark, title: '肿瘤标志物：一一配对', cap: 'AFP 肝癌，CEA 大肠癌术后监测，HCG 绒癌，酸性磷酸酶前列腺癌',
        grid: [['标志物', '见于', '用途'], [['AFP', '肝癌、恶性畸胎瘤', '我国用于肝癌普查'], ['CEA', '结肠、胃、肺、乳腺癌', '大肠癌术后监测复发'], ['CA19-9、CA50', '消化系统癌', '辅助诊断'], ['HCG', '绒癌', '诊断、疗效'], ['酸性磷酸酶', '前列腺癌', '骨转移时 ALP 也升'], ['ALP', '肝癌、骨肉瘤', '梗阻性黄疸也升'], ['LDH', '肝癌、恶性淋巴瘤', ''], ['VCA-IgA', '鼻咽癌', '筛查，阳性率约 90%']]], key: '标志物特异度较低，不能单凭它确诊；术后降了又升，提示复发', extra: [['常规化验里的线索', ['多发性骨髓瘤：尿中 Bence-Jones 蛋白；泌尿系肿瘤：血尿；胃肠道肿瘤：贫血、大便隐血']]] },
      { id: 'tnm', name: 'TNM 分期', short: 'TNM 分期', group: '诊断', ref: '91', exam: ['2025.01 简答'], fig: figTnm, title: 'TNM：原发灶、淋巴结、远处转移', cap: 'T 原发肿瘤，N 淋巴结，M 远处转移；0 为无，1–4 程度递增', cards: [
        ['三个字母', ['**T**（tumor）：**原发肿瘤**', '**N**（lymph node）：**区域淋巴结**', '**M**（metastasis）：**远处转移**'], C.red],
        ['数字', ['0 为无，1 程度低，4 程度高；无法判断体积用 **Tx**', '三项组合起来定期别'], C.blue],
        ['两种分期', ['临床分期 **cTNM**；术后病理分期 **pTNM**'], C.purple],
        ['有什么用', ['合理**制订治疗方案**', '正确**评价疗效**', '**判断预后**'], C.green]],
        ans: ['TNM 分期法由国际抗癌联盟提出，是目前被广泛采用的恶性肿瘤分期法', '**T** 指原发肿瘤，**N** 指淋巴结，**M** 指远处转移', '字母后标 0–4：0 为无，1 代表程度低，4 代表程度高；临床无法判断肿瘤体积时用 Tx', '根据 T、N、M 的不同组合确定期别；分为临床分期（cTNM）和术后病理分期（pTNM）', '意义：制订治疗方案、评价疗效、判断预后'], key: '答完三个字母，一定补上“三个作用”',
        grid: [['乳腺癌期别（p91）', '组合'], [['0 期', 'TisN0M0'], ['Ⅰ期', 'T1N0M0'], ['ⅡA', 'T0–1N1M0、T2N0M0'], ['ⅡB', 'T2N1M0、T3N0M0'], ['ⅢA', 'T0–2N2M0、T3N1–2M0'], ['ⅢB', 'T4N0–2M0'], ['ⅢC', 'T0–4N3M0'], ['Ⅳ期', '任何 T、N 加 M1']]] },
      { id: 'surg', name: '肿瘤外科手术', short: '手术与 R0–2', group: '治疗', ref: '92–93', tourMs: 11500, draw: drawSurg, title: '手术：切干净叫 R0，守住无瘤原则', cap: 'R0 完全切除，R1 镜下残留，R2 肉眼残留', cards: [['切除程度', ['**R0** 完全切除；**R1** 大体切净但切缘镜下阳性；**R2** 肉眼可见残留'], C.green], ['无瘤原则', ['不切割、整块切除、无瘤技术'], C.red], ['广泛切除', ['皮肤恶性肿瘤切除边缘外 **3–5 cm**，深达肌膜；软组织肉瘤适用'], C.amber]], key: '大多数早期、较早期实体瘤，手术仍是首选',
        grid: [['按目的分', '举例'], [['预防性', '隐睾复位、家族性结肠息肉病切结肠'], ['诊断性', '切取、切除活检'], ['根治性', '瘤切除、广泛切除、根治术、扩大根治术'], ['姑息性', '晚期胃癌解除梗阻'], ['减瘤', '卵巢癌、Burkitt 淋巴瘤、睾丸癌'], ['复发转移灶', '原发灶已控制且单个转移灶'], ['重建康复', '乳房重建']]] },
      { id: 'chemo', name: '化疗、靶向与免疫', short: '化疗四种用法', group: '治疗', ref: '93–95', tourMs: 11800, draw: drawChemo, title: '化疗：手术前叫新辅助，手术后叫辅助', cap: '新辅助缩小肿瘤，辅助对付微转移；根治性化疗用于淋巴瘤、睾丸癌、绒癌', cards: [['按目的分四种', ['**根治性**：急淋、恶性淋巴瘤、睾丸癌、绒癌', '**辅助**：根治性手术或放疗后，对付可能的微转移', '**新辅助**：手术或放疗前，缩小肿瘤、保留器官', '**姑息性**：晚期，延长生命、减轻痛苦'], C.amber], ['局部化疗', ['腔内、鞘内、局部动脉灌注'], C.blue], ['靶向与免疫', ['曲妥珠单抗（HER2）、利妥昔单抗（CD20）、贝伐珠单抗（VEGF）；PD-1/PD-L1、CTLA-4 抑制剂'], C.teal]], key: '前新后辅：新辅助在前，辅助在后' },
      { id: 'radio', name: '放射治疗', short: '放疗敏感性', group: '治疗', ref: '95–96', exam: ['2025.01 选择'], tourMs: 11500, draw: drawRadio, title: '放疗：同样的剂量，敏感的缩得快', cap: '高度敏感：淋巴造血、生殖细胞、肾母细胞瘤；不敏感：骨肉瘤', cards: [['高度敏感', ['淋巴造血系统肿瘤、生殖细胞肿瘤、肾母细胞瘤等**低分化**肿瘤'], C.green], ['中度敏感', ['鼻咽癌、食管癌、口腔癌、皮肤癌、上颌窦癌、宫颈癌、肛管癌、肝癌等'], C.amber], ['副作用', ['皮肤黏膜损伤、放射性肺损伤、骨髓抑制、胃肠道反应'], C.red], ['根治与姑息', ['根治性放疗剂量接近正常组织最大耐受量；姑息性放疗为缓解症状'], C.blue]], key: '鼻咽癌首选放疗；肛管癌首选同步放化疗', warn: '“对放疗不敏感的是”选骨肉瘤（2025.01）。小细胞肺癌、精原细胞瘤、淋巴瘤都敏感。教材没有列出“不敏感”的名单，这一格按真题答案写。' },
      { id: 'comp', name: '综合治疗', short: '综合治疗', group: '治疗', ref: '92、96', exam: ['2025.01 简答'], tourMs: 12000, draw: drawComp, title: '综合治疗：多学科一起定方案', cap: 'Ⅰ期手术为主，Ⅱ期局部治疗加化疗，Ⅲ期综合治疗，Ⅳ期全身治疗为主',
        ans: ['**外科治疗**：预防性、诊断性、根治性、姑息性、减瘤手术等，早期实体瘤首选', '**内科治疗**：化学治疗、靶向治疗、免疫治疗（还有内分泌治疗）', '**放射治疗**：根治性、姑息性，或与手术、化疗配合', '**中医药治疗**：扶正祛邪，减轻放化疗毒副作用', '原则：根据机体状况、部位、病理类型、侵犯范围、分子特点和发展趋势，**有计划、合理地**应用多学科手段，延长生存期、改善生活质量', '常见模式：术后放化疗；先放化疗后手术；放化疗同时；放化疗加生物治疗；化疗加靶向'], cards: [['按期别选', ['Ⅰ期手术为主；Ⅱ期局部治疗为主加全身化疗；Ⅲ期综合治疗；Ⅳ期全身治疗为主'], C.amber]], key: '先写四大手段，再写选择原则，最后举两种模式', extra: [['个体化治疗', ['肿瘤高度异质，同一方案效果可差很多；按分子特征选药']]] },
      { id: 'prev', name: '三级预防与随访', short: '三级预防', group: '预防随访', ref: '96–97', exam: ['历年高频简答'], tourMs: 11800, draw: drawPrev, title: '三级预防：防病因、早发现、少痛苦', cap: '一级病因预防；二级三早；三级治疗、康复、姑息',
        ans: ['**一级预防**：病因预防，针对危险因素干预（戒烟、减少职业暴露、合理膳食、锻炼；免疫预防如乙肝疫苗，化学预防）', '**二级预防**：早期发现、早期诊断、早期治疗；对高发区、高危人群定期检查，治疗癌前病变', '**三级预防**：通过临床治疗、康复和姑息治疗，减轻痛苦、提高生存质量、延长生命'], cards: [['随访', ['头 2 年每 **3 个月**至少一次，以后每**半年**，**5 年**后每年一次直至终身'], C.amber], ['三个 1/3', ['1/3 可预防，1/3 早诊可治愈，1/3 可减轻痛苦、延长寿命'], C.acc]], key: '乙肝疫苗算一级预防，切息肉算二级预防' },
      { id: 'mole', name: '痣与黑色素瘤', short: '黑色素瘤', group: '体表肿瘤', ref: '98', exam: ['高频选择'], tourMs: 12500, draw: drawMole, title: '黑色素瘤：ABCD 四条认出来', cap: '不对称、边界不规则、颜色不均匀、直径 >6 mm；交界痣最易恶变', cards: [['ABCD', ['**A** 不对称；**B** 边界不规则；**C** 颜色不均匀；**D** 直径 **>6 mm**'], C.red], ['三种痣', ['皮内痣少恶变；**交界痣**多在手足，易受激惹恶变；混合痣两者都有'], C.amber], ['处理', ['有恶变信号：完整切除送病理；忌不完整切除、化学烧灼'], C.blue]], key: '手掌、足底的扁平黑痣是交界痣，最该留意', diff: '知识清单写的是 ABCDE；第 10 版 p98 只列 ABCD 四条，没有 E（隆起或进展）。' },
      { id: 'skin', name: '皮肤癌与体表肿物', short: '体表肿物', group: '体表肿瘤', ref: '97–100', exam: ['2026.01 选择'], tourMs: 12800, draw: drawSkin, title: '皮肤癌两种，体表肿物看特征', cap: '基底细胞癌少转移、放疗敏感；鳞癌会淋巴转移；皮脂腺囊肿有小黑点', cards: [['基底细胞癌', ['发展慢，很少转移，**鼠咬状**溃疡，好发鼻梁旁、眼睫，放疗敏感'], C.blue], ['鳞状细胞癌', ['继发于慢性溃疡、窦道、瘢痕；**菜花状**；可淋巴转移，手术加区域淋巴结清扫'], C.red], ['血管瘤', ['毛细血管瘤、海绵状血管瘤、蔓状血管瘤'], C.pink], ['囊肿', ['皮脂腺囊肿：小黑点、豆渣物；皮样囊肿：眉梢、骨缝；表皮样囊肿：外伤后；腱鞘囊肿：手腕、足背'], C.amber]], key: '皮样囊肿可能通到颅内，手术前要想到',
        extra: [['其他', ['乳头状疣：病毒所致，非真性肿瘤；老年性色素疣：增大、出血、破溃警惕癌变', '带状纤维瘤：腹壁，腹肌外伤或产后，应完整切除', '纤维黄色瘤：躯干、上臂，咖啡色，直径多在 1 cm 以内，增大警惕纤维肉瘤变']]] }
    ],
    tableName: '一表速查',
    table: X.table(['考点', '答案'], [['癌与肉瘤的主要区别', '组织来源不同'], ['AFP / CEA / HCG', '肝癌 / 大肠癌术后监测 / 绒癌'], ['酸性磷酸酶', '前列腺癌'], ['TNM', '原发肿瘤、淋巴结、远处转移'], ['R0 / R1 / R2', '切净 / 镜下残留 / 肉眼残留'], ['皮肤恶性肿瘤切缘', '3–5 cm，深达肌膜'], ['放疗首选根治', '鼻咽癌'], ['放疗不敏感', '骨肉瘤'], ['X 刀 / γ 刀', '<5 cm / <3 cm'], ['新辅助 / 辅助化疗', '手术前 / 手术后'], ['随访', '2 年内每 3 个月，2–5 年每半年，5 年后每年'], ['最易恶变的痣', '交界痣'], ['皮脂腺囊肿', '小黑点']]),
    quiz: [
      { id: 'bm', q: '癌与肉瘤的主要区别是', o: ['发生部位不同', '肿瘤颜色不同', '质地不同', '组织来源不同'], a: 3, why: '2025.01 原题。癌来自上皮组织，肉瘤来自间叶组织。' },
      { id: 'bm', q: '下列哪项提示肿块为恶性', o: ['有完整包膜', '表面光滑、可推动', '边界不清、固定、质硬', '病程长、生长缓慢'], a: 2, why: '浸润生长所以边界不清、固定。' },
      { id: 'dx', q: '肿块很大，直接切除会毁容，术前要明确性质，宜选', o: ['切除活检', '切取活检', '脱落细胞学', '只做超声'], a: 1, why: '切取小块组织定性，再定方案。' },
      { id: 'mark', q: '大肠癌术后监测复发较有价值的是', o: ['AFP', 'CEA', 'HCG', '酸性磷酸酶'], a: 1, why: 'CEA 对预测大肠癌术后复发有较好作用。' },
      { id: 'mark', q: '血清酸性磷酸酶升高常见于', o: ['肝癌', '骨肉瘤', '前列腺癌', '胃癌'], a: 2, why: '前列腺癌伴骨转移时，酸性和碱性磷酸酶都可升高。' },
      { id: 'mark', q: '肝癌普查常用', o: ['AFP', 'CEA', 'CA19-9', 'VCA-IgA'], a: 0, why: 'AFP 在肝癌及恶性畸胎瘤升高。' },
      { id: 'tnm', q: 'TNM 分期中 N 代表', o: ['原发肿瘤', '淋巴结', '远处转移', '肿瘤分化程度'], a: 1, why: 'T 原发肿瘤，N 淋巴结，M 远处转移。' },
      { id: 'tnm', q: '乳腺癌 T2N1M0 属于', o: ['Ⅰ期', 'ⅡA 期', 'ⅡB 期', 'ⅢA 期'], a: 2, why: 'T2N1M0 和 T3N0M0 都是 ⅡB 期。' },
      { id: 'surg', q: '术中肿瘤大体切净，但病理报告切缘镜下有癌细胞，属于', o: ['R0', 'R1', 'R2', 'Rx'], a: 1, why: 'R1 是镜下残留，R2 是肉眼残留。' },
      { id: 'surg', q: '皮肤恶性肿瘤广泛切除，应切除肿瘤边缘外', o: ['0.5–1 cm', '1–2 cm', '3–5 cm', '8–10 cm'], a: 2, why: '第 10 版 p92：3–5 cm，深达肌膜。' },
      { id: 'chemo', q: '手术前先用化疗，使肿瘤缩小、增加切除机会，称为', o: ['辅助化疗', '新辅助化疗', '根治性化疗', '姑息性化疗'], a: 1, why: '在前的是新辅助，在后的是辅助。' },
      { id: 'chemo', q: '辅助化疗的主要目的是', o: ['缩小原发肿瘤', '针对可能存在的微转移', '减轻晚期疼痛', '代替手术'], a: 1, why: '根治性局部治疗之后，尽早使用。' },
      { id: 'radio', q: '对放疗不敏感的肿瘤是', o: ['精原细胞瘤', '小细胞肺癌', '骨肉瘤', '淋巴瘤'], a: 2, why: '2025.01 原题。' },
      { id: 'radio', q: '以放射治疗为首选根治手段的是', o: ['胃癌', '鼻咽癌', '结肠癌', '骨肉瘤'], a: 1, why: '第 10 版 p96。' },
      { id: 'comp', q: '恶性实体瘤Ⅳ期的治疗原则是', o: ['以手术为主', '以局部治疗为主', '以全身治疗为主，辅以局部对症治疗', '不再治疗'], a: 2, why: 'Ⅰ手术、Ⅱ局部、Ⅲ综合、Ⅳ全身。' },
      { id: 'prev', q: '接种乙肝疫苗预防肝癌属于', o: ['一级预防', '二级预防', '三级预防', '姑息治疗'], a: 0, why: '免疫预防和化学预防都是一级预防。' },
      { id: 'prev', q: '恶性肿瘤治疗后最初 2 年内，至少多久随访一次', o: ['每月', '每 3 个月', '每半年', '每年'], a: 1, why: '以后每半年，5 年后每年一次直至终身。' },
      { id: 'mole', q: '最容易恶变的痣是', o: ['皮内痣', '毛痣', '交界痣', '老年斑'], a: 2, why: '位于基底细胞层，易受激惹，多在手足。' },
      { id: 'mole', q: '可疑恶变的黑痣，正确处理是', o: ['化学烧灼', '激光点掉', '切取一半送检', '完整切除送病理'], a: 3, why: '切忌不完整切除或化学烧灼。' },
      { id: 'skin', q: '鼻梁旁皮肤溃疡，边缘呈鼠咬状，生长缓慢，最可能是', o: ['鳞状细胞癌', '基底细胞癌', '黑色素瘤', '皮脂腺囊肿'], a: 1, why: '少转移，对放疗敏感。' },
      { id: 'skin', q: '背部圆形囊性肿物，表面皮肤有一个小黑点，最可能是', o: ['脂肪瘤', '皮样囊肿', '皮脂腺囊肿', '神经纤维瘤'], a: 2, why: '小黑点是皮脂腺开口。' },
      { id: 'skin', q: '婴儿面部鲜红色斑块，压之稍褪色，最可能是', o: ['毛细血管瘤', '海绵状血管瘤', '蔓状血管瘤', '黑色素瘤'], a: 0, why: '多数在 1 年内停止生长或消退。' }
    ]
  });
})();
