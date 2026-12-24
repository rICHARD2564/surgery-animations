/* 乳房疾病图解：按人卫《外科学》第 10 版第二十六章（p245–253）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;
  var TUM = '#b0596f', TUMD = '#6f2f45';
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
  function blobD(cx, cy, r, amp, n, seed) { var p = [], i, m = 80; seed = seed || 0; for (i = 0; i <= m; i++) { var a = i / m * 6.2832, rr = r * (1 + amp * (1.5 * Math.pow(Math.abs(Math.sin(a * n / 2 + seed)), .7) - .95) + amp * .2 * Math.sin(a * 3 + seed * 2)); p.push((cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1)); } return 'M' + p.join(' L') + ' Z'; }
  function blob(g, cx, cy, r, amp, n, fill, st, seed) { if (fill === TUM) return plTumor(g, blobD(cx, cy, r, amp, n, seed), fill, st); return S('path', { d: blobD(cx, cy, r, amp, n, seed), fill: fill, stroke: st || 'none', 'stroke-width': 2 }, g); }

  /* ---------- 解剖与淋巴 ---------- */
  function figAnat(F, q) {
    // 正面：右侧画面为病人左乳
    window.Atlas.chest(F, 210, 2.86, [[60, -30], [77, 62], [88, 160], [101, 262], [122, 350], [150, 440], [200, 600]], [20, 24, 380, 416]); P(F, 'M210,40 V430', 'none', 'var(--bone)', 15, { opacity: .55 }); K.text(F, 210, 420, '胸骨', { size: 13, bold: true, anchor: 'middle', cls: 'halo' });
    var B = S('g', null, F); S('ellipse', { cx: 150, cy: 262, rx: 92, ry: 88, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2.4 }, B); for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283; P(B, 'M150,262 L' + (150 + 76 * Math.cos(a)).toFixed(1) + ',' + (262 + 72 * Math.sin(a)).toFixed(1), 'none', 'var(--cb)', 1.6, { opacity: .6 }); } S('circle', { cx: 150, cy: 262, r: 20, fill: '#b06a5a' }, B); S('circle', { cx: 150, cy: 262, r: 8, fill: '#8a4438' }, B);
    P(F, 'M52,84 L148,150 L166,132 L78,66 Z', 'color-mix(in srgb,var(--musc) 75%,transparent)', 'var(--musc-edge)', 1.6); K.text(F, 112, 118, '胸小肌', { size: 13, bold: true, anchor: 'middle', cls: 'halo' });
    var N = [[[42, 128], [58, 146], [44, 164], [70, 168]], [[92, 92], [112, 96], [104, 134]], [[140, 74], [160, 82], [150, 60]], [[196, 186], [196, 226], [196, 270]]], CL = [C.red, C.amber, C.purple, C.blue], DT = [];
    N.forEach(function (n, k) { var G = S('g', null, F); n.forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 9, ry: 7, fill: CL[k], stroke: '#fff', 'stroke-width': 1.4 }, G); }); q.show(G, 700 + k * 1100); });
    [[42, 146, 24, 214, 'Ⅰ组\n胸小肌外侧', 'start'], [104, 134, 232, 158, 'Ⅱ组 胸小肌后方\n和胸肌间', 'start'], [160, 74, 238, 68, 'Ⅲ组 锁骨下\n胸小肌内侧', 'start'], [196, 226, 256, 244, '内乳淋巴结', 'start']].forEach(function (t, k) { q.show(X.tag(F, t[0], t[1], t[2], t[3], t[4], { color: CL[k], size: 14.5, anchor: t[5] }), 1000 + k * 1100); });
    var RT = [[150, 262, 58, 150], [150, 262, 196, 226], [170, 262, 330, 300], [150, 330, 236, 404]]; RT.forEach(function (r, k) { for (var j = 0; j < 5; j++) DT.push([S('circle', { r: 3.4, fill: '#8fe0b0', opacity: 0 }, F), r, j / 5]); }); K.text(F, 340, 296, '对侧乳房', { size: 13.5, bold: true, anchor: 'middle', cls: 'halo' }); K.text(F, 296, 400, '沿腹直肌鞘到肝', { size: 13.5, bold: true, anchor: 'middle', cls: 'halo' });
    q.tick = function (t) { DT.forEach(function (d) { var u = (t / 2400 + d[2]) % 1, r = d[1]; d[0].setAttribute('cx', (r[0] + (r[2] - r[0]) * u).toFixed(1)); d[0].setAttribute('cy', (r[1] + (r[3] - r[1]) * u).toFixed(1)); d[0].setAttribute('opacity', t > 1500 ? 1 - u * .4 : 0); }); };
  }

  /* ---------- 检查 ---------- */
  function drawExam(g, q) {
    var W = [['超声', C.blue, '分囊性、实性；年轻、致密乳腺'], ['钼靶 X 线', C.amber, '**细小钙化**看得最清，用于筛查'], ['MRI', C.purple, '微小、多中心病灶，范围评估']];
    W.forEach(function (w, i) { var x = 20 + i * 208, cx = x + 100, G = S('g', null, g), k; S('rect', { x: x, y: 52, width: 200, height: 252, rx: 14, class: 'pc' }, G); K.text(G, cx, 80, w[0], { size: 18, bold: true, anchor: 'middle', color: w[1] }); var cp = A.clipOf(G, 'M' + (x + 14) + ',92 h172 v148 h-172 Z'), I = S('g', { 'clip-path': cp }, G);
      S('rect', { x: x + 14, y: 92, width: 172, height: 148, fill: i === 0 ? '#1c1f22' : i === 1 ? '#0b0c0d' : '#101114' }, I);
      if (i === 0) { for (k = 0; k < 24; k++) P(I, 'M' + (x + 14) + ',' + (98 + k * 6) + ' q43,' + (k % 3 - 1) * 5 + ' 86,0 t86,0', 'none', '#8b9298', 1.6, { opacity: .25 + .3 * (k % 4) / 4 }); blob(I, cx + 6, 162, 24, .22, 7, '#08090a', '#c9ced2', 1); P(I, 'M' + (cx - 14) + ',188 L' + (cx - 20) + ',240 L' + (cx + 34) + ',240 L' + (cx + 24) + ',188 Z', '#050607', 'none', 0, { opacity: .7 }); }
      if (i === 1) { P(I, 'M' + (x + 14) + ',92 C' + (x + 120) + ',100 ' + (x + 176) + ',150 ' + (x + 160) + ',186 C' + (x + 140) + ',226 ' + (x + 80) + ',240 ' + (x + 14) + ',240 Z', '#8d9297'); for (k = 0; k < 14; k++) P(I, 'M' + (cx - 10) + ',160 L' + (cx - 10 + 42 * Math.cos(k / 14 * 6.28)) + ',' + (160 + 36 * Math.sin(k / 14 * 6.28)), 'none', '#eef0f1', 2); blob(I, cx - 10, 160, 18, .2, 8, '#fff', null, 2); for (k = 0; k < 16; k++) S('circle', { cx: cx - 10 + 34 * Math.sin(k * 2.3) * .9, cy: 160 + 28 * Math.cos(k * 1.7), r: 1.9, fill: '#fff', class: 'cal' }, I); }
      if (i === 2) { P(I, 'M' + (x + 20) + ',228 C' + (x + 34) + ',128 ' + (x + 82) + ',108 ' + (cx - 4) + ',228 M' + (cx + 4) + ',228 C' + (cx + 20) + ',108 ' + (cx + 70) + ',128 ' + (x + 180) + ',228', '#5c6268', '#8b9298', 2); blob(I, cx + 40, 176, 14, .3, 7, '#fff', null, 1); }
      X.rich(G, cx, 264, w[2], { size: 14.5, bold: true, width: 186, anchor: 'middle' }); q.show(G, 200 + i * 1100); });
    X.stack(g, q, { x: 644, y: 52, w: 296, h: 252, t0: 3400, step: 1200, cards: [['2025.01 选择', ['钼靶最重要的优点：**钙化影更清晰**'], C.red], ['恶性在钼靶上', ['密度增高肿块，边界不规则、**毛刺征**，簇状细小钙化'], C.amber], ['筛查', ['一般 **40 岁**起；致密型乳腺超声加 X 线'], C.green]] });
    X.row(g, q, { x: 20, y: 316, w: 920, h: 210, fill: true, t0: 5400, step: 1100, cards: [['触诊顺序', ['先健侧后患侧；**指掌面**循序触诊，不要抓捏', '外上（含腋尾部）→ 外下 → 内下 → 内上 → 中央', '两手叉腰肿块不动：侵及**深部**'], C.blue], ['活检怎么取', ['首选**空芯针穿刺**或真空辅助活检（准确率 90%–97%）', '细针抽吸 70%–90%', '不能确诊：连周围组织整块切除，**不宜切取活检**'], C.red], ['乳头溢液', ['乳管内镜、溢液涂片', '乳头湿疹样改变：刮片、印片或切取活检'], C.purple]] });
  }

  /* ---------- 三种良性病 ---------- */
  function drawBenign(g, q) {
    var W = [['乳腺囊性增生病', C.blue, '中年女性', '**周期性胀痛**，经前重、经后轻'], ['纤维腺瘤', C.green, '20–25 岁', '无痛、光滑、**活动度很大**，像橡皮球'], ['导管内乳头状瘤', C.red, '40–50 岁经产妇', '**乳头血性溢液**，多摸不到肿块']], MV = {};
    W.forEach(function (w, i) { var x = 20 + i * 310, cx = x + 96, G = S('g', null, g), k; S('rect', { x: x, y: 52, width: 300, height: 206, rx: 14, class: 'pc' }, G); K.text(G, x + 18, 82, w[0], { size: 18.5, bold: true, color: w[1] }); S('circle', { cx: cx, cy: 176, r: 70, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, G);
      if (i === 0) { MV.c = []; for (k = 0; k < 9; k++) MV.c.push(S('circle', { cx: cx + 44 * Math.cos(k * 2.4) * (.4 + .07 * k), cy: 176 + 44 * Math.sin(k * 2.4) * (.4 + .07 * k), r: 7 + k % 3 * 2, fill: window.Atlas.grad('#d9c268', { hi: 56, lo: 42 }), stroke: '#7d6a24', class: 'flat' }, G)); }
      if (i === 1) { MV.f = S('g', null, G); window.Atlas.solid(MV.f, window.Atlas.ell(cx, 176, 23, 21), '#d9a556', { ao: 11, aoo: .5, rim: 2.4, sw: 2, edge: '#7d5418' }); S('circle', { cx: cx - 7, cy: 168, r: 5, fill: '#fff', opacity: .5 }, MV.f); }
      if (i === 2) { for (k = 0; k < 10; k++) { var a = k / 10 * 6.28; P(G, 'M' + cx + ',176 L' + (cx + 60 * Math.cos(a)) + ',' + (176 + 60 * Math.sin(a)), 'none', 'var(--cb)', 3, { opacity: .7 }); } P(G, 'M' + cx + ',176 L' + (cx + 36) + ',152', 'none', '#e8a0a8', 11, { 'stroke-linecap': 'round' }); blob(G, cx + 30, 156, 9, .3, 5, '#b3303f', '#5f0d18', 1); S('circle', { cx: cx, cy: 176, r: 11, fill: '#b06a5a' }, G); MV.d = [0, 1, 2].map(function () { return S('circle', { r: 4, fill: '#c0283a' }, G); }); MV.x = cx; }
      K.text(G, x + 182, 122, w[2], { size: 15, bold: true }); X.rich(G, x + 182, 152, w[3], { size: 14.5, width: 112, lh: 21 }); q.show(G, 200 + i * 1300); });
    var gr = K.grid(g, { x: 20, y: 270, cols: [110, 270, 270, 270], rh: 34, hh: 32, size: 14.5, head: ['', '囊性增生病', '纤维腺瘤', '导管内乳头状瘤'], hcolor: function (c) { return [null, C.blue, C.green, C.red][c]; }, rows: [['病因', '雌、孕激素比例失调', '对雌激素敏感性异常增高', '—'], ['肿块', '弥漫增厚，质韧，界不清', '圆形、光滑、界清、可推动', '小，多扪不到；按压时溢液'], ['会不会变', '重度不典型增生要警惕', '妊娠期明显增大', '恶变率 6%–8%，小乳管者更高'], ['处理', '对症；每 3–6 个月复查', '连包膜整块切除送病理', '切除病变乳管系统'], ['位置', '单侧或双侧', '75% 单发', '75% 在大乳管壶腹部']], boldCell: function (r, c) { return r === 3; } }); q.show(gr.g, 3600); [0, 1, 2, 3, 4].forEach(function (i) { q.at(4400 + i * 900, function () { gr.hlRow(i); }); }); q.at(9000, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 484, 920, '2026.01 原题', '乳头血性溢液最常见于**导管内乳头状瘤**；中老年又伴肿块，要警惕乳腺癌', 8200, { size: 15.5 });
    q.tick = function (t) { MV.c.forEach(function (c, k) { c.setAttribute('r', (7 + k % 3 * 2 + 2.6 * Math.sin(t / 1300)).toFixed(1)); }); MV.f.setAttribute('transform', 'translate(' + (24 * Math.sin(t / 420)).toFixed(1) + ',' + (12 * Math.cos(t / 540)).toFixed(1) + ')'); MV.d.forEach(function (d, k) { var u = ((t + k * 560) % 1700) / 1700; d.setAttribute('cx', MV.x); d.setAttribute('cy', 184 + 62 * u * u); d.setAttribute('opacity', 1 - u); }); };
  }

  /* ---------- 急性乳腺炎 ---------- */
  function figMasti(F, q) {
    S('circle', { cx: 210, cy: 214, r: 146, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2.6 }, F); for (var i = 0; i < 18; i++) { var a = i / 18 * 6.283; P(F, 'M210,214 L' + (210 + 120 * Math.cos(a)) + ',' + (214 + 120 * Math.sin(a)), 'none', 'var(--cb)', 1.6, { opacity: .45 }); } S('circle', { cx: 210, cy: 214, r: 34, fill: '#b06a5a' }, F); S('circle', { cx: 210, cy: 214, r: 12, fill: '#8a4438' }, F);
    var AB = S('g', null, F); S('ellipse', { cx: 292, cy: 160, rx: 34, ry: 28, fill: 'var(--lesion)', opacity: .5 }, AB); S('ellipse', { cx: 292, cy: 160, rx: 20, ry: 16, fill: '#efe7a8' }, AB);
    var L = [['M262,180 L330,134', C.green, '放射状切口', 322, 92, 292, 160], ['M181,238 A38,38 0 0 0 239,238', C.blue, '乳晕缘弧形切口', 24, 400, 206, 254], ['M96,316 A150,150 0 0 0 324,316', C.purple, '乳房下缘弧形切口', 396, 436, 300, 340]]; L.forEach(function (l, k) { var p = P(F, l[0], 'none', l[1], 6, { 'stroke-linecap': 'round' }), n = p.getTotalLength(); p.setAttribute('stroke-dasharray', n); L[k].p = p; L[k].n = n; q.show(X.tag(F, l[5], l[6], l[3], l[4], l[2], { color: l[1], size: 14.5, anchor: k === 2 ? 'end' : 'start' }), 1600 + k * 1500); });
    K.text(F, 210, 36, '顺着乳管切，不切断乳管', { size: 16, bold: true, anchor: 'middle' });
    q.tick = function (t) { L.forEach(function (l, k) { l.p.setAttribute('stroke-dashoffset', (l.n * (1 - pr(t, 1200 + k * 1500, 2200 + k * 1500))).toFixed(1)); }); AB.setAttribute('opacity', (.75 + .25 * Math.sin(t / 300)).toFixed(2)); };
  }

  /* ---------- 乳腺癌三个体征 ---------- */
  function drawSign(g, q) {
    var W = [['酒窝征', C.red, 'Cooper 韧带被拉短'], ['橘皮样改变', C.amber, '皮下淋巴管被癌细胞堵住'], ['乳头凹陷', C.purple, '大乳管受侵缩短']], E = [];
    W.forEach(function (w, i) { var x = 20 + i * 310, G = S('g', null, g), k; S('rect', { x: x, y: 52, width: 300, height: 286, rx: 14, class: 'pc' }, G); K.text(G, x + 18, 82, w[0], { size: 20, bold: true, color: w[1] }); var cp = A.clipOf(G, 'M' + (x + 12) + ',94 h276 v190 h-276 Z'), I = S('g', { 'clip-path': cp }, G), o = { x: x, i: i }; S('rect', { x: x + 12, y: 94, width: 276, height: 190, fill: 'color-mix(in srgb,var(--fat) 55%,var(--pan))' }, I); o.sky = P(I, '', 'var(--pan)'); o.skin = P(I, '', 'none', 'var(--skin)', 15); o.edge = P(I, '', 'none', 'var(--skin-edge)', 2);
      if (i === 0) { o.lig = [96, 150, 204].map(function () { return P(I, '', 'none', 'var(--bone-edge)', 5); }); o.tum = blob(I, x + 150, 244, 10, .22, 8, TUM, TUMD, 1); }
      if (i === 1) { o.ly = P(I, 'M' + (x + 12) + ',178 C' + (x + 80) + ',170 ' + (x + 120) + ',188 ' + (x + 170) + ',178 S' + (x + 250) + ',172 ' + (x + 288) + ',180', 'none', '#8fe0b0', 6); o.cells = []; for (k = 0; k < 9; k++) o.cells.push(S('circle', { cx: x + 118 + k * 9, cy: 180 + (k % 2 ? 3 : -3), r: 6, fill: TUM, stroke: '#fff', 'stroke-width': .8 }, I)); o.tum = blob(I, x + 150, 246, 26, .22, 8, TUM, TUMD, 1); o.pit = []; for (k = 0; k < 9; k++) o.pit.push(P(I, '', 'none', '#7a4a3a', 2.4)); }
      if (i === 2) { o.nip = P(I, '', '#8a4438', '#5f2a22', 1.4); o.duct = P(I, '', 'none', 'var(--cb)', 9); o.tum = blob(I, x + 150, 250, 24, .22, 8, TUM, TUMD, 1); }
      K.text(G, x + 150, 316, w[2], { size: 15.5, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 1100); E.push(o); });
    X.row(g, q, { x: 20, y: 350, w: 920, h: 176, fill: true, t0: 4200, step: 1100, cards: [['最早的表现', ['**无痛、单发**肿块，质硬、不光滑、边界不清、不易推动', '5%–10% 首发为乳头血性溢液'], C.red], ['晚期', ['固定于胸壁，**盔甲样**；**卫星结节**；溃疡、菜花样'], C.purple], ['2026.01 A3 题组', ['酒窝征 = **Cooper 韧带**', '橘皮样 = **淋巴管**堵塞、真皮水肿'], C.acc], ['谁更容易得', ['初潮早、绝经晚、不孕、初产晚；一级亲属患病 **2–3 倍**；BRCA 突变；肥胖'], C.amber]] });
    q.tick = function (t) { E.forEach(function (o) { var u = pr(t, 1600 + o.i * 1100, 5200 + o.i * 1100), x = o.x, d = 'M', k, y0 = 138; function sk(px) { var r = (px - x - 150); if (o.i === 0) return y0 + 38 * u * Math.exp(-r * r / 700); if (o.i === 1) return y0 - 15 * u + 9 * u * (Math.cos(r / 15 * 3.1416) > .72 ? 1 : 0) * (Math.abs(r) < 112 ? 1 : 0); return y0 + 46 * u * Math.exp(-r * r / 420); } for (k = 0; k <= 92; k++) { var px = x + 12 + k * 3; d += (k ? ' L' : '') + px + ',' + sk(px).toFixed(1); } o.skin.setAttribute('d', d); o.edge.setAttribute('d', d.replace(/,([\d.]+)/g, function (m, v) { return ',' + (v - 7.5).toFixed(1); })); o.sky.setAttribute('d', d + ' L' + (x + 288) + ',94 L' + (x + 12) + ',94 Z');
        if (o.i === 0) { o.lig.forEach(function (l, j) { var lx = x + 96 + j * 54; l.setAttribute('d', 'M' + lx + ',' + (sk(lx) + 6).toFixed(1) + ' Q' + (lx + (x + 150 - lx) * .3 + (1 - u) * 9) + ',210 ' + (x + 150 + (j - 1) * 18) + ',' + (244 - 4 * u)); }); o.tum.setAttribute('d', blobD(x + 150, 250, 14 + 18 * u, .22, 8, 1)); }
        if (o.i === 1) { o.cells.forEach(function (c, j) { c.setAttribute('opacity', cl(u * 9 - j, 0, 1)); }); o.skin.setAttribute('stroke-width', 15 + 13 * u); o.ly.setAttribute('stroke-width', 6 + 5 * u); }
        if (o.i === 2) { var ny = sk(x + 150); o.nip.setAttribute('d', 'M' + (x + 134) + ',' + (ny - 4) + ' C' + (x + 136) + ',' + (ny - 24) + ' ' + (x + 164) + ',' + (ny - 24) + ' ' + (x + 166) + ',' + (ny - 4) + ' Z'); o.duct.setAttribute('d', 'M' + (x + 150) + ',' + ny.toFixed(1) + ' Q' + (x + 150 + 22 * (1 - u)) + ',' + ((ny + 240) / 2) + ' ' + (x + 150) + ',238'); } }); };
  }

  /* ---------- 分期 ---------- */
  function stage(t, n, m) { if (m) return ['Ⅳ', C.red]; if (n === 3 || t === 4) return ['Ⅲ', C.orange]; if (n === 2) return ['Ⅲ', C.orange]; if (t === 3 && n >= 1) return ['Ⅲ', C.orange]; if (t === 3 || t === 2 || n === 1) return ['Ⅱ', C.amber]; if (t === 1) return ['Ⅰ', C.green]; return ['0', C.green]; }
  function drawTnm(g, q) {
    var st = { t: 2, n: 1, m: 0, user: false }, COL = [['T 原发癌瘤', C.red, ['Tis 原位癌', 'T1 ≤2 cm', 'T2 >2、≤5 cm', 'T3 >5 cm', 'T4 侵及皮肤或胸壁']], ['N 区域淋巴结', C.blue, ['N0 不肿大', 'N1 肿大，可推动', 'N2 融合或粘连', 'N3 胸骨旁、锁骨上']], ['M 远处转移', C.purple, ['M0 没有', 'M1 有']]], CE = [], L = {}, KEY = ['t', 'n', 'm'];
    COL.forEach(function (c, i) { var x = 20 + i * 214, w = 204; S('rect', { x: x, y: 52, width: w, height: 262, rx: 14, class: 'pc' }, g); K.text(g, x + w / 2, 82, c[0], { size: 17.5, bold: true, anchor: 'middle', color: c[1] }); CE.push(c[2].map(function (s, k) { var G = S('g', { cursor: 'pointer' }, g), r = S('rect', { x: x + 10, y: 96 + k * 42, width: w - 20, height: 36, rx: 9, 'stroke-width': 1.6 }, G), sp = s.split(' '); K.text(G, x + 20, 120 + k * 42, sp[0], { size: 16.5, bold: true, color: c[1] }); K.text(G, x + 58, 119 + k * 42, sp.slice(1).join(' '), { size: 13.5, bold: true }); G.addEventListener('click', function () { st.user = true; st[KEY[i]] = k; show(); }); return r; })); });
    S('rect', { x: 662, y: 52, width: 278, height: 262, rx: 14, class: 'pc' }, g); L.a = K.text(g, 801, 96, '', { size: 21, bold: true, anchor: 'middle' }); L.s = K.text(g, 801, 178, '', { size: 66, bold: true, anchor: 'middle' }); L.t = K.text(g, 801, 222, '', { size: 16.5, bold: true, anchor: 'middle' }); L.u = K.text(g, 801, 250, '', { size: 14.5, anchor: 'middle' }); K.text(g, 801, 294, '点格子自己组合', { size: 13.5, anchor: 'middle', cls: 't-mut' });
    function show() { var s = stage(st.t, st.n, st.m); COL.forEach(function (c, i) { CE[i].forEach(function (r, k) { var on = k === st[KEY[i]]; r.setAttribute('fill', on ? K.mix(c[1], 34) : 'var(--pan)'); r.setAttribute('stroke', on ? c[1] : 'var(--line)'); }); }); L.a.textContent = (st.t ? 'T' + st.t : 'Tis') + ' N' + st.n + ' M' + st.m; L.s.textContent = s[0] + ' 期'; L.s.style.fill = s[1]; var S2 = s[0]; L.t.textContent = S2 === 'Ⅳ' ? '有远处转移' : S2 === 'Ⅲ' ? '局部晚期' : '早期'; L.u.textContent = S2 === 'Ⅳ' ? '全身治疗为主' : S2 === 'Ⅲ' ? '可先新辅助治疗，再手术' : 'Ⅰ、Ⅱ期可考虑保乳'; }
    show(); X.row(g, q, { x: 20, y: 326, w: 920, h: 200, fill: true, t0: 2400, step: 1300, cards: [['T 分期（历年简答）', ['T1 **≤2 cm**；T2 **2–5 cm**；T3 **>5 cm**', 'T4 **不看大小**：侵及**皮肤或胸壁**（肋骨、肋间肌、前锯肌），**炎性乳腺癌**也算'], C.red], ['N 分期', ['N1 可推动；N2 **融合或粘连**；N3 **同侧胸骨旁、锁骨上**'], C.blue], ['怎么组合', ['Ⅰ期只有 T1N0M0', 'Ⅱ期：T0–1N1、T2N0–1、T3N0', 'Ⅲ期：N2、N3、T4，或 T3N1–2', 'Ⅳ期：任何 M1'], C.green]] });
    var EX = [[2, 1, 0], [1, 0, 0], [2, 0, 0], [3, 1, 0], [4, 0, 0], [2, 1, 1]], last = -1; q.tick = function (t) { if (st.user) return; var k = Math.floor(t / 1750) % EX.length; if (k === last) return; last = k; st.t = EX[k][0]; st.n = EX[k][1]; st.m = EX[k][2]; show(); };
  }

  /* ---------- 特殊类型与病理 ---------- */
  function drawPath(g, q) {
    var W = [['炎性乳腺癌', C.red, '发展快、**预后最差**', '皮肤红、肿、厚、热，像乳腺炎'], ['乳头湿疹样癌（Paget）', C.amber, '恶性程度**低**、发展慢', '瘙痒、糜烂、结痂，像湿疹']];
    W.forEach(function (w, i) { var x = 20 + i * 232, cx = x + 111, G = S('g', null, g); S('rect', { x: x, y: 52, width: 222, height: 254, rx: 14, class: 'pc' }, G); K.text(G, cx, 80, w[0], { size: i ? 16 : 18, bold: true, anchor: 'middle', color: w[1] }); S('circle', { cx: cx, cy: 162, r: 68, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, G); if (!i) { S('circle', { cx: cx, cy: 162, r: 66, fill: '#d83a3a', opacity: .55 }, G); for (var k = 0; k < 34; k++) S('circle', { cx: cx + 58 * Math.sqrt((k + 1) / 35) * Math.cos(k * 2.4), cy: 162 + 58 * Math.sqrt((k + 1) / 35) * Math.sin(k * 2.4), r: 1.8, fill: '#7a1c1c', opacity: .7 }, G); } S('circle', { cx: cx, cy: 162, r: 17, fill: '#b06a5a' }, G); S('circle', { cx: cx, cy: 162, r: 7, fill: '#8a4438' }, G); if (i) { blob(G, cx + 4, 164, 25, .22, 9, '#c94a4a', null, 1).setAttribute('opacity', .7); [[-9, -8], [6, 4], [-4, 14], [16, -4], [12, 16]].forEach(function (p) { blob(G, cx + p[0], 162 + p[1], 5, .3, 5, '#e6c26a', '#8a6a12', 1); }); } X.rich(G, cx, 254, w[2], { size: 14.5, bold: true, width: 206, anchor: 'middle' }); X.rich(G, cx, 278, w[3], { size: 13.5, width: 210, anchor: 'middle' }); q.show(G, 200 + i * 1200); });
    X.stack(g, q, { x: 484, y: 52, w: 456, h: 254, t0: 2600, step: 1200, cards: [['2025.01 两道选择', ['最常见病理类型：**浸润性导管癌**（浸润性非特殊癌）', '恶性程度最高：**炎性乳腺癌**'], C.red], ['非浸润性癌（早期，预后好）', ['导管内癌、小叶原位癌、不伴浸润的乳头湿疹样癌'], C.green], ['浸润性特殊癌', ['乳头状癌、髓样癌（伴大量淋巴细胞）、小管癌、黏液腺癌等'], C.blue]] });
    var gr = K.grid(g, { x: 20, y: 318, cols: [170, 250, 250, 250], rh: 40, hh: 34, size: 15, head: ['分子分型', '标志物', '主要治疗', '特点'], rows: [['Luminal A', 'ER/PR 阳性，HER2 阴性，Ki-67 低', '内分泌治疗', '预后较好'], ['Luminal B', 'ER/PR 阳性，Ki-67 高或 HER2 阳性', '内分泌加化疗（抗 HER2）', '居中'], ['HER2 阳性', 'HER2 阳性，ER/PR 阴性', '曲妥珠单抗等加化疗', '进展快，靶向有效'], ['三阴性', '三项都阴性', '化疗为主', '预后较差']], color: function (r, c) { return c === 0 ? [C.green, C.teal, C.amber, C.red][r] : null; } }); q.show(gr.g, 5200); [0, 1, 2, 3].forEach(function (i) { q.at(6000 + i * 900, function () { gr.hlRow(i); }); }); q.at(9800, function () { gr.hlRow(-1); });
  }

  /* ---------- 转移 ---------- */
  function figSpread(F, q) {
    var H = K.person(F, 210, 24, 1.24, {}), bx = 210 + 20 * 1.24, by = 24 + 108 * 1.24; S('circle', { cx: bx, cy: by, r: 7, fill: TUM, stroke: '#fff', 'stroke-width': 1.6 }, F);
    var R = [['M' + bx + ',' + by + ' C264,140 262,126 254,120', C.red, 254, 120, 300, 92, '① 同侧腋淋巴结\n最早、最常见', 700], ['M254,120 C246,108 236,104 230,102', C.orange, 230, 102, 276, 44, '② 锁骨下→锁骨上', 2000], ['M' + bx + ',' + by + ' L212,150', C.blue, 212, 150, 24, 128, '③ 胸骨旁\n（内乳）淋巴结', 3300]], PT = R.map(function (r, i) { var p = P(F, r[0], 'none', r[1], 4.5, { 'stroke-linecap': 'round' }), n = p.getTotalLength(); p.setAttribute('stroke-dasharray', n); q.show(X.tag(F, r[2], r[3], r[4], r[5], r[6], { color: r[1], size: 14.5, anchor: 'start' }), r[7]); return [p, n, r[7]]; });
    var G = S('g', null, F); [['🦴', '骨', 42], ['🫁', '肺', 100], ['肝', '肝', 158]].forEach(function (d) { var y = 236 + d[2]; if (d[0] !== '肝') K.icon(G, 352, y, d[0], 30); else P(G, 'M334,' + (y - 8) + ' C346,' + (y - 20) + ' 372,' + (y - 16) + ' 376,' + (y - 2) + ' C366,' + (y + 12) + ' 344,' + (y + 14) + ' 334,' + (y - 8) + ' Z', '#a5452f', '#6a2417', 1.6); K.text(G, 382, y + 6, d[1], { size: 16, bold: true }); }); K.text(G, 366, 240, '血行转移', { size: 16, bold: true, anchor: 'middle', color: C.purple }); q.show(G, 5000);
    K.text(F, 210, 462, '乳腺癌一发病就按全身性疾病对待', { size: 15, bold: true, anchor: 'middle' }); q.tick = function (t) { PT.forEach(function (p) { p[0].setAttribute('stroke-dashoffset', (p[1] * (1 - pr(t, p[2], p[2] + 900))).toFixed(1)); }); };
  }

  /* ---------- 手术 ---------- */
  function drawSurg(g, q) {
    var W = [['根治术', C.red, [1, 1, 1], '侵犯胸大、小肌时'], ['改良根治术', C.amber, [1, 0, 1], '目前常用，保留胸肌'], ['保乳手术', C.green, [0, 0, 0], 'Ⅰ、Ⅱ期，切缘必须阴性']];
    W.forEach(function (w, i) { var x = 20 + i * 208, G = S('g', null, g); S('rect', { x: x, y: 52, width: 200, height: 262, rx: 14, class: 'pc' }, G); K.text(G, x + 100, 80, w[0], { size: 18.5, bold: true, anchor: 'middle', color: w[1] }); var B = A.breast(G, x + 22, 92, .74, {}); blob(G, x + 22 + 92 * .74, 92 + 110 * .74, 11, .2, 7, TUM, TUMD, 1); var cut = S('g', { opacity: 0 }, G); if (i < 2) P(cut, 'M' + (x + 22 + 168 * .74) + ',' + (92 + 8 * .74) + ' C' + (x + 22 + 130 * .74) + ',' + (92 + 30 * .74) + ' ' + (x + 22 + 26 * .74) + ',' + (92 + 118 * .74) + ' ' + (x + 26) + ',' + (92 + 140 * .74) + ' C' + (x + 22 + 40 * .74) + ',' + (92 + 170 * .74) + ' ' + (x + 22 + 100 * .74) + ',' + (92 + 226 * .74) + ' ' + (x + 22 + 168 * .74) + ',' + (92 + 232 * .74) + ' Z', w[1], '#fff', 2, { 'fill-opacity': .55 }); if (i === 0) S('rect', { x: x + 22 + 169 * .74, y: 92, width: 30 * .74, height: 185, fill: w[1], 'fill-opacity': .6, stroke: '#fff', 'stroke-width': 1.6 }, cut); if (i === 2) S('circle', { cx: x + 22 + 92 * .74, cy: 92 + 110 * .74, r: 27, fill: w[1], 'fill-opacity': .5, stroke: '#fff', 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, cut); q.show(cut, 1500 + i * 1500); K.text(G, x + 100, 300, w[3], { size: 13.5, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 700); });
    X.stack(g, q, { x: 644, y: 52, w: 296, h: 262, t0: 4400, step: 1200, cards: [['前哨淋巴结', ['引流病灶的**第一站**淋巴结', '临床腋窝**阴性** → 先做前哨活检', '前哨阴性：可不清扫；阳性或临床阳性：清 **Ⅰ、Ⅱ组**'], C.blue], ['保乳切多少', ['肿瘤加周围 **1–2 cm**；术后**必须放疗**'], C.green]] });
    X.row(g, q, { x: 20, y: 326, w: 920, h: 200, fill: true, t0: 6400, step: 1000, max: 15.5, cards: [['化疗', ['腋淋巴结转移', '阴性但 >2 cm、分级差、ER/PR 阴性、HER2 过表达', '方案：**蒽环类 + 紫杉类**'], C.red], ['放疗', ['**保乳术后**都要', '全切后：瘤 **≥5 cm**、淋巴结 **≥4 个**，或 1–3 个伴高危'], C.orange], ['内分泌', ['**ER/PR 阳性**（约 70%）', '他莫昔芬；绝经后**芳香化酶抑制剂**更好；LHRHa'], C.pink], ['靶向', ['**HER2 阳性**：曲妥珠单抗、帕妥珠单抗'], C.teal]] });
  }
  function drawOther(g, q) {
    var R = [['乳腺癌', '40–60 岁', '硬、不光滑、界不清、固定', '无痛；酒窝、橘皮', '同侧腋窝质硬'], ['纤维腺瘤', '20–25 岁', '韧、光滑、界清、活动大', '无痛', '无'], ['囊性增生病', '中年', '韧、弥漫增厚', '周期性胀痛', '无'], ['急性乳腺炎', '产后 3–4 周', '红、肿、热、痛，可波动', '寒战高热', '肿大压痛'], ['非哺乳期乳腺炎', '20–40 岁', '痛性肿块，瘘管、窦道反复', '乳头内陷、溢液', '全身反应轻'], ['叶状肿瘤', '40–50 岁', '大、分叶、短期猛长、活动好', '皮肤薄亮', '很少肿大']], CL = [C.red, C.green, C.blue, C.orange, C.purple, C.amber];
    var gr = K.grid(g, { x: 20, y: 54, cols: [142, 120, 270, 196, 192], rh: 44, hh: 36, size: 15, head: ['疾病', '年龄', '肿块', '疼痛和其他', '腋淋巴结'], rows: R, color: function (r, c) { return c === 0 ? CL[r] : null; } }); q.show(gr.g, 100); R.forEach(function (r, i) { q.at(700 + i * 1100, function () { gr.hlRow(i); }); }); q.at(7400, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 368, w: 920, h: 158, fill: true, t0: 5400, step: 1000, cards: [['叶状肿瘤', ['良性切除；交界性、恶性扩大切除，切缘 **>1 cm**', '易局部复发；恶性走**血行**到肺、骨，放化疗不敏感'], C.amber], ['非哺乳期乳腺炎', ['导管扩张、乳头内陷、特殊细菌', '抗生素、激素、抗结核药；稳定后完整切除'], C.purple], ['乳腺肉瘤、淋巴瘤', ['少见；肉瘤少有淋巴转移', '淋巴瘤以弥漫大 B 细胞为主，手术多为取病理'], C.teal]] });
  }

  X.page({
    title: '乳房疾病图解', sub: '第二十六章：淋巴引流、检查、良性病、乳腺炎切口、乳腺癌体征与分期、手术和综合治疗。2026.01 考了 A3 题组',
    items: [
      { id: 'anat', name: '乳房解剖与淋巴引流', short: '淋巴引流', group: '基础', ref: '245', fig: figAnat, title: '淋巴大多去腋窝，以胸小肌分三组', cap: 'Ⅰ组胸小肌外侧，Ⅱ组后方和胸肌间，Ⅲ组内侧锁骨下', cards: [
        ['四条出路', ['**大部分到腋淋巴结**', '内侧到**内乳淋巴结**', '皮下交通到**对侧**', '沿腹直肌鞘、肝镰状韧带到**肝**'], C.green],
        ['腋淋巴结三组', ['Ⅰ胸小肌外侧；Ⅱ胸小肌后方和胸大小肌间（Rotter）；Ⅲ胸小肌内侧（锁骨下）'], C.amber],
        ['Cooper 韧带', ['腺叶间与皮肤垂直的纤维束，支持固定乳房'], C.red],
        ['乳管', ['15–20 个腺叶，乳管以乳头为中心**放射状**排列'], C.blue]], key: '乳管放射状排列，所以切开引流也要放射状' },
      { id: 'exam', name: '检查与活检', short: '检查活检', group: '基础', ref: '246–247、249', exam: ['2025.01 选择'], tourMs: 11500, draw: drawExam, title: '钼靶看钙化，超声分囊实，穿刺定性质', cap: '钼靶对细小钙化敏感；确诊靠空芯针穿刺活检', cards: [['触诊', ['先健侧后患侧，用手指掌面循序触诊，不用抓捏'], C.blue], ['活检', ['空芯针穿刺、真空辅助活检（90%–97%）；一般不宜切取活检'], C.red]], key: '钼靶最重要的优点：钙化影清晰' },
      { id: 'benign', name: '三种良性乳腺病', short: '良性病', group: '良性病', ref: '247–248', exam: ['2026.01 A3 题组'], tourMs: 12200, draw: drawBenign, title: '周期痛、推得动、流血水：三种良性病', cap: '囊性增生周期性胀痛；纤维腺瘤活动；导管内乳头状瘤血性溢液', cards: [['囊性增生病', ['周期性胀痛，经前加重；每 3–6 个月复查'], C.blue], ['纤维腺瘤', ['20–25 岁；光滑、活动度大；手术切除'], C.green], ['导管内乳头状瘤', ['乳头溢液；75% 在大乳管壶腹部；恶变率 6%–8%'], C.red]], key: '乳头血性溢液，首选想导管内乳头状瘤' },
      { id: 'masti', name: '急性乳腺炎', short: '急性乳腺炎', group: '良性病', ref: '248–249', exam: ['高频选择'], fig: figMasti, title: '乳房脓肿：放射状切，别伤乳管', cap: '初产妇产后 3–4 周，金黄色葡萄球菌；乳汁淤积加细菌入侵', cards: [
        ['病因', ['**乳汁淤积、细菌入侵**；主要是**金黄色葡萄球菌**', '产后 3–4 周，初产妇多见'], C.blue],
        ['没成脓', ['排空乳汁，**青霉素**；过敏用红霉素', '避免四环素、氨基糖苷、喹诺酮、磺胺、甲硝唑'], C.green],
        ['成脓了', ['先**穿刺抽脓**加培养', '大、多房：切开引流，**分开多房间隔**'], C.red],
        ['切口', ['一般：以乳头为中心**放射状**', '乳晕下：沿**乳晕边缘弧形**', '深部、乳房后：沿**乳房下缘弧形**'], C.amber],
        ['喂奶', ['患侧停、吸尽乳汁，健侧可喂；严重或乳瘘才断奶'], C.purple]], key: '放射状切口是为了避免损伤乳管形成乳瘘' },
      { id: 'sign', name: '乳腺癌的体征', short: '三个体征', group: '乳腺癌', ref: '249–250', exam: ['2026.01 A3 题组'], tourMs: 11800, draw: drawSign, title: '酒窝、橘皮、乳头凹陷：各是哪里出了问题', cap: '酒窝征 Cooper 韧带缩短；橘皮样变淋巴管阻塞；乳头凹陷乳管缩短', cards: [['三个体征', ['**酒窝征**：累及 Cooper 韧带使其缩短', '**橘皮样**：皮下淋巴管被癌细胞堵塞，真皮水肿', '**乳头凹陷**：侵入乳管使之缩短'], C.red]], key: '韧带是酒窝，淋巴管是橘皮，乳管是凹陷' },
      { id: 'spread', name: '乳腺癌的转移', short: '转移途径', group: '乳腺癌', ref: '250', fig: figSpread, title: '先到同侧腋窝，早期也能走血路', cap: '淋巴：腋窝到锁骨下、锁骨上；内乳。血行：骨、肺、肝', cards: [
        ['淋巴转移', ['最早：**同侧腋淋巴结**，质硬、无痛', '→ 锁骨下 → 锁骨上 → 胸导管或右淋巴管入血', '内侧：胸骨旁（内乳）淋巴结'], C.red],
        ['血行转移', ['**骨、肺、肝**最常见', '早期即可发生'], C.purple],
        ['淋巴结怎么变', ['先可推动 → 增多融合 → 与皮肤、深部粘连'], C.amber],
        ['骨转移', ['双膦酸盐、地舒单抗预防骨相关事件'], C.blue]], key: '摸乳房必摸腋窝和锁骨上' },
      { id: 'tnm', name: '乳腺癌 TNM 分期', short: 'TNM 分期', group: '乳腺癌', ref: '250', exam: ['历年简答'], tourMs: 12300, draw: drawTnm, title: '乳腺癌分期：2 厘米、5 厘米、侵皮肤', cap: 'T1 ≤2，T2 2–5，T3 >5，T4 侵皮肤或胸壁（含炎性乳腺癌）',
        ans: ['T0：原发癌瘤未查出；Tis：原位癌', 'T1：直径 ≤2 cm；T2：>2 cm 且 ≤5 cm；T3：>5 cm', 'T4：大小不计，但侵及皮肤或胸壁（肋骨、肋间肌、前锯肌），炎性乳腺癌亦属之', 'N0：同侧腋窝无肿大淋巴结；N1：有肿大，尚可推动；N2：彼此融合或与周围组织粘连；N3：同侧胸骨旁或锁骨上淋巴结转移', 'M0：无远处转移；M1：有远处转移'], cards: [['分期', ['0 期 TisN0M0；Ⅰ期 T1N0M0；Ⅱ期 T0–1N1M0、T2N0–1M0、T3N0M0；Ⅲ期 T0–2N2M0、T3N1–2M0、T4、N3；Ⅳ期 M1'], C.amber]], key: '锁骨上淋巴结转移是 N3，不是 M1' },
      { id: 'path', name: '特殊类型与分子分型', short: '病理分型', group: '乳腺癌', ref: '250–251', exam: ['2025.01 选择两题'], tourMs: 12500, draw: drawPath, title: '最常见浸润性导管癌，最凶炎性乳腺癌', cap: '炎性乳腺癌像乳腺炎；Paget 病像湿疹；四种分子分型定治疗', cards: [['病理', ['最常见：浸润性非特殊癌，其中浸润性导管癌最多'], C.red], ['四种标志物', ['ER、PR、HER2、Ki-67'], C.purple]], key: '四个标志物是必写项：ER、PR、HER2、Ki-67', extra: [['出处说明', ['第 10 版 p251 列出四种分子分型的名称；各型的标志物组合与治疗对应是通行归纳。']]] },
      { id: 'surg', name: '手术与综合治疗', short: '综合治疗', group: '乳腺癌', ref: '251–252', exam: ['预测：病例'], tourMs: 12200, draw: drawSurg, title: '手术为主的综合治疗', cap: '改良根治术常用；保乳后必须放疗；受体阳性用内分泌，HER2 阳性用靶向',
        ans: ['以手术为主的综合治疗；早期首选手术', '**手术**：改良根治术（保留胸大、小肌）；Ⅰ、Ⅱ期可行保乳手术；临床腋窝阴性先行前哨淋巴结活检，阳性者清扫Ⅰ、Ⅱ组', '**化疗**：腋淋巴结转移，或阴性但有高危因素；常用蒽环类联合紫杉类；可作新辅助化疗', '**放疗**：保乳术后；全切后肿瘤 ≥5 cm 或淋巴结转移 ≥4 个等', '**内分泌治疗**：ER、PR 阳性者用他莫昔芬、芳香化酶抑制剂等', '**靶向治疗**：HER2 阳性者用曲妥珠单抗、帕妥珠单抗'], cards: [['保乳禁忌', ['不能获得阴性切缘者'], C.red]], key: '答治疗原则：手术、化疗、放疗、内分泌、靶向，五条都要有' },
      { id: 'other', name: '乳房肿块鉴别', short: '肿块鉴别', group: '良性病', ref: '249、252–253', tourMs: 11800, draw: drawOther, title: '摸到乳房肿块：六种病怎么分', cap: '看年龄、看边界、看疼不疼、看腋窝', cards: [['叶状肿瘤', ['40–50 岁，短期迅速增大；恶性者血行转移；放化疗不敏感'], C.amber], ['非哺乳期乳腺炎', ['20–40 岁，常伴乳头内陷，窦道反复发作'], C.purple]], key: '年轻、光滑、滑来滑去：纤维腺瘤' }
    ],
    tableName: '一表速查',
    table: X.table(['考点', '答案'], [['酒窝征', 'Cooper 韧带'], ['橘皮样改变', '皮下淋巴管阻塞、真皮水肿'], ['乳头血性溢液', '导管内乳头状瘤最常见'], ['钼靶优点', '钙化影清晰'], ['最常见病理类型', '浸润性导管癌'], ['恶性程度最高', '炎性乳腺癌（属 T4）'], ['T1 / T2 / T3', '≤2 / 2–5 / >5 cm'], ['N2 / N3', '融合粘连 / 胸骨旁或锁骨上'], ['急性乳腺炎病原', '金黄色葡萄球菌'], ['脓肿切口', '放射状；乳晕下弧形；乳房后下缘弧形'], ['保乳切除范围', '肿瘤外 1–2 cm，术后放疗'], ['全切后放疗', '≥5 cm 或淋巴结 ≥4 个'], ['内分泌治疗', 'ER/PR 阳性，约 70%']]),
    quiz: [
      { id: 'anat', q: '乳房大部分淋巴液流向', o: ['内乳淋巴结', '腋淋巴结', '锁骨上淋巴结', '对侧乳房'], a: 1, why: '以胸小肌为标志分为三组。' },
      { id: 'exam', q: '乳房钼靶 X 线摄影最重要的优点是', o: ['无辐射', '钙化影更清晰', '能分辨囊实性', '适合年轻女性'], a: 1, why: '2025.01 原题。对细小钙化敏感。' },
      { id: 'exam', q: '疑为乳腺癌，一般不宜采用', o: ['空芯针穿刺活检', '真空辅助活检', '切取活检', '肿块切除术中冰冻'], a: 2, why: '切取活检可能促进扩散。' },
      { id: 'benign', q: '乳头血性溢液最常见于', o: ['乳腺囊性增生病', '导管内乳头状瘤', '纤维腺瘤', '急性乳腺炎'], a: 1, why: '2026.01 A3 题组。' },
      { id: 'benign', q: '22 岁女性，乳房内 2 cm 圆形肿块，光滑、边界清、活动度大，最可能是', o: ['乳腺癌', '纤维腺瘤', '囊性增生病', '乳腺结核'], a: 1, why: '高发年龄 20–25 岁。' },
      { id: 'benign', q: '乳房胀痛与月经周期有关，经前加重，见于', o: ['乳腺囊性增生病', '纤维腺瘤', '乳腺癌', '导管内乳头状瘤'], a: 0, why: '激素比例失调引起。' },
      { id: 'masti', q: '急性乳腺炎最常见的致病菌是', o: ['大肠埃希菌', '金黄色葡萄球菌', '链球菌', '厌氧菌'], a: 1, why: '乳汁淤积加细菌入侵。' },
      { id: 'masti', q: '乳房脓肿切开引流用放射状切口，是为了', o: ['美观', '避免损伤乳管形成乳瘘', '减少出血', '便于缝合'], a: 1, why: '乳管以乳头为中心放射状排列。' },
      { id: 'masti', q: '乳晕下脓肿切开引流的切口是', o: ['放射状', '沿乳晕边缘弧形', '乳房下缘弧形', '横切口'], a: 1, why: '深部或乳房后脓肿用乳房下缘弧形切口。' },
      { id: 'sign', q: '乳腺癌出现“酒窝征”是因为累及', o: ['皮下淋巴管', 'Cooper 韧带', '乳管', '胸大肌'], a: 1, why: '2026.01 A3 题组。' },
      { id: 'sign', q: '乳腺癌皮肤“橘皮样”改变的原因是', o: ['Cooper 韧带缩短', '皮下淋巴管被癌细胞堵塞', '静脉回流受阻', '皮肤直接浸润'], a: 1, why: '淋巴回流障碍，真皮水肿。' },
      { id: 'spread', q: '乳腺癌最早、最常见的淋巴转移部位是', o: ['同侧腋淋巴结', '锁骨上淋巴结', '内乳淋巴结', '对侧腋淋巴结'], a: 0, why: '初期质硬、无痛、可推动。' },
      { id: 'tnm', q: '乳腺癌肿块直径 3 cm，同侧腋淋巴结肿大可推动，无远处转移，分期为', o: ['T1N1M0', 'T2N1M0', 'T2N2M0', 'T3N1M0'], a: 1, why: '2–5 cm 为 T2，可推动为 N1，属 Ⅱ 期。' },
      { id: 'tnm', q: '炎性乳腺癌属于', o: ['T1', 'T2', 'T3', 'T4'], a: 3, why: 'T4 不计大小，侵及皮肤或胸壁，炎性乳腺癌亦属之。' },
      { id: 'path', q: '恶性程度最高的乳腺癌是', o: ['乳头湿疹样癌', '黏液腺癌', '炎性乳腺癌', '小管癌'], a: 2, why: '2025.01 原题。' },
      { id: 'path', q: '乳腺癌最常见的病理类型是', o: ['导管内癌', '浸润性导管癌', '浸润性小叶癌', '髓样癌'], a: 1, why: '2025.01 原题。' },
      { id: 'surg', q: '乳腺癌改良根治术与根治术的主要区别是', o: ['不切除乳房', '保留胸大、小肌', '不清扫淋巴结', '保留乳头'], a: 1, why: '因保留胸肌，外观效果较好。' },
      { id: 'surg', q: '保乳手术后必须', o: ['内分泌治疗', '放疗', '靶向治疗', '再次手术'], a: 1, why: '降低局部复发率。' },
      { id: 'surg', q: 'HER2 阳性的乳腺癌病人宜加用', o: ['他莫昔芬', '曲妥珠单抗', '来曲唑', '泼尼松'], a: 1, why: '抗 HER2 靶向治疗。' }
    ]
  });
})();
