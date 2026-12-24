/* 酸碱失衡图解：按人卫《外科学》第 10 版第三章第五节（p18–21）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr;

  /* ---------- 血气判读规则：先看 pH 定方向，再看谁的原发变化与方向一致 ---------- */
  function judge(ph, co, bi) {
    var acid = ph < 7.35, alk = ph > 7.45, coUp = co > 45, coDn = co < 35, biUp = bi > 27, biDn = bi < 22, s1, s2, s3, c;
    s1 = acid ? 'pH ' + ph.toFixed(2) + ' < 7.35：酸中毒' : alk ? 'pH ' + ph.toFixed(2) + ' > 7.45：碱中毒' : 'pH ' + ph.toFixed(2) + ' 在正常范围';
    if (acid) {
      if (coUp && biDn) { s2 = 'PaCO₂ 高、HCO₃⁻ 低，都往酸的方向走'; s3 = '呼吸性酸中毒 + 代谢性酸中毒'; c = C.red; }
      else if (coUp) { s2 = 'PaCO₂ 升高，与酸同向：原发在肺' + (biUp ? '；HCO₃⁻ 升高是肾代偿' : ''); s3 = '呼吸性酸中毒'; if (biUp) s3 += '（有利尿剂、呕吐史时考虑合并代碱）'; c = C.orange; }
      else if (biDn) { s2 = 'HCO₃⁻ 降低，与酸同向：原发在代谢' + (coDn ? '；PaCO₂ 降低是呼吸代偿' : ''); s3 = '代谢性酸中毒'; c = C.red; }
      else { s2 = 'PaCO₂ 与 HCO₃⁻ 都没有明显偏离'; s3 = '复查血气'; c = C.mut; }
    } else if (alk) {
      if (coDn && biUp) { s2 = 'PaCO₂ 低、HCO₃⁻ 高，都往碱的方向走'; s3 = '呼吸性碱中毒 + 代谢性碱中毒'; c = C.blue; }
      else if (coDn) { s2 = 'PaCO₂ 降低，与碱同向：原发在肺' + (biDn ? '；HCO₃⁻ 也低' : ''); s3 = '呼吸性碱中毒'; if (biDn) s3 += '（腹泻、休克史时考虑合并代酸）'; c = C.teal; }
      else if (biUp) { s2 = 'HCO₃⁻ 升高，与碱同向：原发在代谢' + (coUp ? '；PaCO₂ 升高是呼吸代偿' : ''); s3 = '代谢性碱中毒'; c = C.blue; }
      else { s2 = 'PaCO₂ 与 HCO₃⁻ 都没有明显偏离'; s3 = '复查血气'; c = C.mut; }
    } else if (coUp && biUp || coDn && biDn) { s2 = '两项同向偏离，pH 却正常'; s3 = '完全代偿，或酸碱混合互相抵消：看病史'; c = C.purple; }
    else if (!coUp && !coDn && !biUp && !biDn) { s2 = 'PaCO₂、HCO₃⁻ 也正常'; s3 = '血气正常'; c = C.green; }
    else { s2 = '只有一项轻度偏离'; s3 = '代偿期，结合病史'; c = C.amber; }
    return { s: [s1, s2, s3], c: c };
  }
  // 三条标尺
  function gauges(g, x, y, w, o) {
    o = o || {}; var D = [['pH', 7.0, 7.7, 7.35, 7.45, 2], ['PaCO₂ mmHg', 15, 90, 35, 45, 0], ['HCO₃⁻ mmol/L', 6, 46, 22, 27, 0]], G = S('g', null, g), h = o.step || 62, R = [];
    D.forEach(function (d, i) {
      var yy = y + i * h, XX = function (v) { return x + (cl(v, d[1], d[2]) - d[1]) / (d[2] - d[1]) * w; }, lo = i === 1 ? C.blue : C.red, hi = i === 1 ? C.red : C.blue;
      S('rect', { x: x, y: yy, width: XX(d[3]) - x, height: 14, rx: 7, fill: K.mix(lo, 55) }, G); S('rect', { x: XX(d[4]), y: yy, width: x + w - XX(d[4]), height: 14, rx: 7, fill: K.mix(hi, 55) }, G); S('rect', { x: XX(d[3]), y: yy, width: XX(d[4]) - XX(d[3]), height: 14, fill: C.green, 'fill-opacity': .8 }, G);
      K.text(G, x, yy - 14, d[0], { size: 14, bold: true }); K.text(G, x + w, yy - 14, '正常 ' + d[3] + '–' + d[4], { size: 12, anchor: 'end', cls: 't-mut' });
      var P = S('g', null, G); S('path', { d: 'M0,2 L-7,-9 L7,-9 Z M0,12 L-7,23 L7,23 Z', fill: 'var(--ink)' }, P); var t = K.text(G, x + w * .5, yy - 13, '', { size: 16, bold: true, anchor: 'middle' });
      R.push({ set: function (v) { P.setAttribute('transform', 'translate(' + XX(v).toFixed(1) + ',' + yy + ')'); t.textContent = v.toFixed(d[5]); t.style.fill = v < d[3] ? lo : v > d[4] ? hi : C.green; } });
    });
    return { g: G, set: function (a) { a.forEach(function (v, i) { R[i].set(v); }); } };
  }

  /* ---------- 1 判读器 ---------- */
  function drawAbg(g, q) {
    S('rect', { x: 20, y: 52, width: 440, height: 474, rx: 14, class: 'pc' }, g);
    var ga = gauges(g, 52, 98, 376, { step: 74 }), PRE = [['代酸', 7.28, 28, 13], ['代碱', 7.52, 48, 38], ['呼酸', 7.26, 72, 28], ['呼碱', 7.52, 26, 21], ['混合', 7.12, 62, 18]], cur = [7.40, 40, 24], user = false, last = -1;
    var out = S('g', null, g), B = ['① 看 pH，定方向', '② 找同向的那一项', '③ 下结论'].map(function (s, i) { var y = 330 + i * 64, G = S('g', null, out); S('rect', { x: 40, y: y, width: 400, height: 56, rx: 10, fill: 'var(--pan)', stroke: 'var(--line)' }, G); K.text(G, 54, y + 21, s, { size: 13, cls: 't-mut' }); var t = S('g', null, G); return { t: t, y: y, r: G.firstChild }; });
    function show() {
      var j = judge(cur[0], cur[1], cur[2]); ga.set(cur);
      B.forEach(function (b, i) { b.t.innerHTML = ''; var n = X.lines(j.s[i], 372, 15).length; X.rich(b.t, 54, b.y + 43, j.s[i], { size: n > 1 ? 12.5 : i === 2 ? 16 : 15, width: 1000, bold: i === 2, color: i === 2 ? j.c : null }); b.r.setAttribute('stroke', i === 2 ? j.c : 'var(--line)'); b.r.setAttribute('stroke-width', i === 2 ? 2 : 1.2); });
    }
    show();
    X.stack(g, q, { x: 474, y: 52, w: 466, h: 474, t0: 500, step: 700, cards: [
      ['第一步：看 pH', ['**<7.35 酸，>7.45 碱**，这一步定死方向，不许跳过'], C.red],
      ['第二步：找和 pH 同向的原发变化', ['酸中毒：PaCO₂ 升高 → 呼吸性；HCO₃⁻ 降低 → 代谢性', '碱中毒：PaCO₂ 降低 → 呼吸性；HCO₃⁻ 升高 → 代谢性', '另一项**跟着同方向变**是代偿，不另下诊断'], C.blue],
      ['第三步：看有没有混合', ['两项都往同一酸碱方向走：呼酸加代酸，或呼碱加代碱', 'pH 接近正常而两项都明显异常：想到一酸一碱互相抵消', '最后回到**病史**：呕吐、腹泻、利尿剂、慢阻肺、休克'], C.purple],
      ['正常值', ['pH 7.35–7.45；PaCO₂ 35–45 mmHg；HCO₃⁻ 22–27 mmol/L'], C.green]] });
    if (Sh.mode !== 'shot') {
      PRE.forEach(function (p) { Sh.addControl(p[0]).addEventListener('click', function () { user = true; cur = p.slice(1); sync(); show(); }); }); Sh.addSep();
      var IN = [['pH', 7, 7.7, .01], ['PaCO₂', 15, 90, 1], ['HCO₃⁻', 6, 46, 1]].map(function (d, i) { Sh.addCtrlLabel(d[0]); var e = Sh.E('input', { type: 'range', min: d[1], max: d[2], step: d[3], value: cur[i], 'aria-label': d[0], style: 'width:92px' }, Sh.ui.extra); e.addEventListener('input', function () { user = true; cur[i] = +e.value; show(); }); return e; });
    }
    function sync() { if (IN) IN.forEach(function (e, i) { e.value = cur[i]; }); }
    q.tick = function (t) { if (user) return; var k = Math.floor(t / 2600) % PRE.length; if (k === last) return; last = k; cur = PRE[k].slice(1); sync(); show(); };
  }

  /* ---------- 呼吸曲线 ---------- */
  function breath(g, x, y, w, h, label, c, fn, sub) {
    var G = S('g', null, g); K.text(G, x, y - 8, label, { size: 14, bold: true, color: c }); if (sub) K.text(G, x + w, y - 8, sub, { size: 12.5, anchor: 'end', cls: 't-mut' });
    S('rect', { x: x, y: y, width: w, height: h, rx: 8, fill: 'var(--pan)', stroke: 'var(--line)' }, G); var p = S('path', { fill: 'none', stroke: c, 'stroke-width': 2.6 }, G);
    return { g: G, tick: function (t) { var d = ''; for (var i = 0; i <= 120; i++) { var u = i / 120; d += (i ? ' L' : 'M') + (x + u * w).toFixed(1) + ',' + (y + h / 2 - h * .42 * fn(u * 9 + t / 1000)).toFixed(1); } p.setAttribute('d', d); } };
  }
  function eq(g, x, y, o) {     // HCO3-/H2CO3 = 20:1 天平
    var G = S('g', null, g); S('path', { d: 'M' + (x - 14) + ',' + (y + 62) + ' L' + (x + 14) + ',' + (y + 62) + ' L' + x + ',' + (y + 8) + ' Z', fill: 'var(--pan2)', stroke: 'var(--mut)' }, G);
    var B = S('g', null, G); S('line', { x1: -120, x2: 120, y1: 0, y2: 0, stroke: 'var(--mut)', 'stroke-width': 4 }, B);
    var a = S('g', null, B); S('rect', { x: -118, y: -46, width: 96, height: 44, rx: 8, fill: K.mix(C.blue, 40), stroke: C.blue }, a); K.text(a, -70, -18, 'HCO₃⁻', { size: 17, bold: true, anchor: 'middle' });
    var b = S('g', null, B); S('rect', { x: 34, y: -46, width: 86, height: 44, rx: 8, fill: K.mix(C.red, 40), stroke: C.red }, b); K.text(b, 77, -18, 'H₂CO₃', { size: 17, bold: true, anchor: 'middle' });
    return { g: G, set: function (d) { B.setAttribute('transform', 'translate(' + x + ',' + y + ') rotate(' + (d * 11).toFixed(1) + ')'); } };
  }
  function figMA(F, q) {
    var n = breath(F, 24, 48, 372, 62, '正常呼吸', C.green, function (t) { return .45 * Math.sin(t * 1.5); }), k = breath(F, 24, 156, 372, 86, 'Kussmaul 呼吸：深而快', C.red, function (t) { return .95 * Math.sin(t * 2.9); }, '多排 CO₂ 来代偿');
    q.show(k.g, 1200); var e = eq(F, 210, 356); q.show(e.g, 2800); var t1 = K.text(F, 210, 446, 'HCO₃⁻ 被消耗，比值下降，pH 降低', { size: 14.5, bold: true, anchor: 'middle', color: C.red }); q.show(t1, 3600);
    q.tick = function (t) { n.tick(t); k.tick(t); e.set(pr(t, 3000, 4800)); };
  }
  function figMAlk(F, q) {
    // 胃与幽门梗阻
    var G = S('g', { transform: 'translate(20,26)' }, F); A.P(G, 'M92,0 C96,40 96,62 82,92 C58,146 88,220 168,226 C230,230 262,196 270,170 C258,160 240,164 224,166 C182,170 176,128 184,92 C190,62 150,44 124,52 C120,34 120,18 120,0 Z', 'color-mix(in srgb,var(--musc) 45%,var(--pan))', 'var(--musc-edge)', 3);
    A.P(G, 'M116,120 C104,150 112,196 168,204 C214,208 236,190 244,180 C216,184 176,188 164,150 C160,136 162,126 164,116 C150,110 130,108 116,120 Z', K.mix(C.amber, 38)); A.P(G, 'M262,158 l16,26 M280,156 l-20,28', 'none', C.red, 5); K.text(G, 300, 176, '幽门梗阻', { size: 14.5, bold: true, color: C.red });
    var ions = ['H⁺', 'Cl⁻', 'K⁺', 'H⁺', 'Cl⁻', 'H⁺'].map(function (s, i) { var E = S('g', null, G), c = [C.red, C.green, C.amber][['H⁺', 'Cl⁻', 'K⁺'].indexOf(s)]; S('circle', { r: 13, fill: K.mix(c, 60), stroke: c }, E); T(E, 0, 5, s, { 'font-size': 12, 'text-anchor': 'middle', 'font-weight': 700, fill: '#14171b' }); return E; });
    K.text(G, 168, 22, '呕吐丢 H⁺、Cl⁻、K⁺', { size: 14.5, bold: true }); K.text(G, 168, 42, '没有 HCO₃⁻ 一起丢', { size: 13, cls: 't-mut' });
    var e = eq(F, 210, 352); q.show(e.g, 2600); var tx = K.text(F, 210, 446, 'HCO₃⁻ 相对增多，pH 升高', { size: 14.5, bold: true, anchor: 'middle', color: C.blue }); q.show(tx, 3600);
    q.tick = function (t) { ions.forEach(function (E, i) { var u = (t / 4200 + i / 6) % 1, x = u < .5 ? 160 - u * 2 * 54 : 106, y = u < .5 ? 160 - u * 2 * 60 : 100 - (u - .5) * 2 * 116; E.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')'); E.setAttribute('opacity', cl(Math.min(u, 1 - u) * 8, 0, 1)); }); e.set(-pr(t, 2800, 4600)); };
  }

  /* ---------- 反常性酸性尿 ---------- */
  /* ---------- 小血管纵切：内皮细胞、红细胞；o.gap 列出受损、收缩的内皮 ---------- */
  function plVessel(g, x, y, w, h, o) {
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), sd = 23, i, r = h / 2; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    var d = 'M' + (x + r * .5) + ',' + y + ' H' + (x + w - r * .5) + ' C' + (x + w + r * .3) + ',' + (y + h * .2) + ' ' + (x + w + r * .3) + ',' + (y + h * .8) + ' ' + (x + w - r * .5) + ',' + (y + h) + ' H' + (x + r * .5) + ' C' + (x - r * .3) + ',' + (y + h * .8) + ' ' + (x - r * .3) + ',' + (y + h * .2) + ' ' + (x + r * .5) + ',' + y + ' Z', L = A.solid(G, d, mx('var(--blood)', 60, DK), { ao: Math.min(26, h * .4), aoo: .55, rim: 0, sw: 0 });
    var n = Math.round(w * h / 460), RB = S('g', { opacity: o.rbc == null ? 1 : o.rbc }, L.inner); for (i = 0; i < n; i++) { var cx = x + 8 + (i + R() * .8) * (w - 16) / n, cy = y + h * (.2 + R() * .6), rx = 6.4, ry = 3.4 + R() * 2.4, a = (R() - .5) * 70; var E = S('g', { transform: 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + a.toFixed(0) + ')' }, RB); S('ellipse', { rx: rx, ry: ry, fill: '#cf4a40', stroke: '#7a1f1c', 'stroke-width': .8 }, E); S('ellipse', { rx: rx * .46, ry: ry * .44, fill: '#9c2c28' }, E); }
    var N = o.n || Math.round(w / 38), cw = (w - r * .6) / N; [0, 1].forEach(function (b) { for (i = 0; i < N; i++) {   // 内皮：梭形，核向腔内突
      if (!b && o.hole && x + r * .3 + (i + .5) * cw > o.hole[0] && x + r * .3 + (i + .5) * cw < o.hole[1]) continue; var bad = o.gap && o.gap.indexOf(b * 100 + i) >= 0, sh = bad ? cw * .24 : 1.2, x0 = x + r * .3 + i * cw + sh, x1 = x + r * .3 + (i + 1) * cw - sh, k = b ? -1 : 1, yy = b ? y + h : y, m = (x0 + x1) / 2, t = bad ? 7 : 6; var c = bad ? '#e07a5c' : mx('#e3a79a', 84, 'var(--pan)');
      A.solid(G, 'M' + x0 + ',' + yy + ' C' + (x0 + cw * .2) + ',' + (yy - k * 3) + ' ' + (x1 - cw * .2) + ',' + (yy - k * 3) + ' ' + x1 + ',' + yy + ' C' + (m + cw * .26) + ',' + (yy + k * 2.4) + ' ' + (m + cw * .16) + ',' + (yy + k * t) + ' ' + m + ',' + (yy + k * t) + ' C' + (m - cw * .16) + ',' + (yy + k * t) + ' ' + (m - cw * .26) + ',' + (yy + k * 2.4) + ' ' + x0 + ',' + yy + ' Z', c, { ao: 3, rim: 1, sw: .9 }); S('ellipse', { cx: m, cy: yy + k * 2.6, rx: Math.min(7, cw * .2), ry: 2.3, fill: '#6a3558', opacity: .9 }, G);
    } }); return G;
  }
  function drawUrine(g, q) {
    var P = [['一般的碱中毒', 0, C.blue], ['低钾时的碱中毒', 1, C.red]], FL = [];
    P.forEach(function (p, i) {
      var x = 20 + i * 466, G = S('g', null, g); S('rect', { x: x, y: 54, width: 454, height: 330, rx: 14, class: 'pc' }, G);
      K.text(G, x + 227, 80, p[0], { size: 16.5, bold: true, anchor: 'middle', color: p[2] });
      var AX = window.Atlas, UG = S('g', { class: 'flat' }, G), CE = AX.mx('var(--kid)', 56, 'var(--cell)'), z, mv = ''; AX.solid(UG, 'M' + (x + 14) + ',94 H' + (x + 134) + ' V370 H' + (x + 14) + ' Z', K.mix(C.amber, i ? 36 : 20), { ao: 26, aoo: .35, rim: 0, sw: 0 }); plVessel(S('g', { transform: 'translate(' + (x + 440) + ',94) rotate(90)' }, UG), 0, 0, 276, 112, { n: 7, rbc: .3 }); for (z = 0; z < 24; z++) mv += 'M' + (x + 142) + ',' + (102 + z * 11.4).toFixed(1) + ' h-9 '; AX.line(UG, mv, AX.mx(CE, 50, AX.DK), 7.4); AX.line(UG, mv, CE, 5.6); var CQ = AX.solid(UG, 'M' + (x + 150) + ',94 H' + (x + 306) + ' C' + (x + 314) + ',94 ' + (x + 318) + ',98 ' + (x + 318) + ',106 V358 C' + (x + 318) + ',366 ' + (x + 314) + ',370 ' + (x + 306) + ',370 H' + (x + 150) + ' C' + (x + 142) + ',370 ' + (x + 138) + ',366 ' + (x + 138) + ',358 V106 C' + (x + 138) + ',98 ' + (x + 142) + ',94 ' + (x + 150) + ',94 Z', CE, { ao: 26, aoo: .45, rim: 3, sw: 1.8 }); [[x + 300, 128, 86], [x + 296, 180, 94], [x + 300, 332, 84]].forEach(function (m) { var MG = S('g', { transform: 'translate(' + m[0] + ',' + m[1] + ') rotate(' + m[2] + ')', opacity: .8 }, CQ.inner), mq = AX.solid(MG, 'M-13,-6 H13 C20,-6 20,6 13,6 H-13 C-20,6 -20,-6 -13,-6 Z', AX.mx('#c47f5e', 58, CE), { ao: 5, rim: 1.2, sw: .9 }); AX.line(mq.inner, 'M-12,-5 V2 M-6,5 V-2 M0,-5 V2 M6,5 V-2 M12,-5 V2', AX.mx('#c47f5e', 40, AX.DK), 1.8, .7); }); AX.solid(CQ.inner, AX.ell(x + 256, 270, 25, 18), '#8a6a9e', { ao: 10, aoo: .5, rim: 2.2, sw: 1.3 }); S('circle', { cx: x + 263, cy: 266, r: 4, fill: '#4a2f5e' }, CQ.inner);
      K.text(G, x + 72, 114, '尿液', { size: 13.5, bold: true, anchor: 'middle', cls: 'halo' }); K.text(G, x + 227, 114, '远端肾小管细胞', { size: 13.5, bold: true, anchor: 'middle', cls: 'halo' }); K.text(G, x + 382, 114, '血液', { size: 13.5, bold: true, anchor: 'middle', cls: 'halo' });
      var ex = [['K⁺', C.amber, 150, i ? 1 : 3], ['H⁺', C.red, 226, i ? 4 : 1]];
      ex.forEach(function (e) {
        window.Atlas.solid(G, 'M' + (x + 122) + ',' + (e[2] + 6) + ' C' + (x + 122) + ',' + (e[2] - 4) + ' ' + (x + 154) + ',' + (e[2] - 4) + ' ' + (x + 154) + ',' + (e[2] + 6) + ' V' + (e[2] + 23) + ' C' + (x + 154) + ',' + (e[2] + 33) + ' ' + (x + 122) + ',' + (e[2] + 33) + ' ' + (x + 122) + ',' + (e[2] + 23) + ' Z', K.mix(e[1], 60), { ao: 9, aoo: .45, rim: 2, sw: 1.8, edge: e[1] }); window.Atlas.line(G, 'M' + (x + 148) + ',' + (e[2] + 8) + ' h-20 m5,-4 l-5,4 l5,4 M' + (x + 128) + ',' + (e[2] + 21) + ' h20 m-5,-4 l5,4 l-5,4', '#fff', 2, .92); K.text(G, x + 162, e[2] + 6, e[0] + '–Na⁺ 交换' + (e[3] > 2 ? ' 增多' : ' 减少'), { size: 13, bold: true, color: e[1], cls: 'halo' });
        for (var k = 0; k < e[3]; k++) { FL.push(dot(G, e[0], e[1], x + 128, x + 40, e[2] + 6, k / e[3])); FL.push(dot(G, 'Na⁺', C.blue, x + 40, x + 128, e[2] + 30, k / e[3] + .3)); }
      });
      var n = i ? 4 : 1; for (var k = 0; k < n; k++) FL.push(dot(G, 'HCO₃⁻', C.purple, x + 312, x + 414, 306, k / n, 17)); K.text(G, x + 160, 311, 'HCO₃⁻ 重吸收' + (i ? '增多' : '减少'), { size: 13, bold: true, color: C.purple, cls: 'halo' });
      K.text(G, x + 72, 356, i ? '尿呈酸性' : '尿呈碱性', { size: 16, bold: true, anchor: 'middle', color: p[2], cls: 'halo' }); K.text(G, x + 227, 356, i ? '细胞里缺 K⁺' : '', { size: 14, bold: true, anchor: 'middle', color: C.red, cls: 'halo' });
      q.show(G, i * 3000);
    });
    function dot(G, s, c, x1, x2, y, off, r) { var E = S('g', null, G); S('circle', { r: r || 11, fill: K.mix(c, 65), stroke: c }, E); T(E, 0, 4, s, { 'font-size': s.length > 3 ? 9.5 : 10, 'text-anchor': 'middle', 'font-weight': 700, fill: '#14171b' }); return { E: E, x1: x1, x2: x2, y: y, o: off }; }
    X.row(g, q, { x: 20, y: 398, w: 920, h: 126, fill: true, max: 16.5, t0: 5400, step: 900, cards: [
      ['第一步', ['低钾：细胞内 K⁺ 外移，细胞外 **H⁺ 内移** → 血变碱'], C.amber],
      ['第二步', ['肾小管细胞内缺 K⁺ → **K⁺–Na⁺ 交换减少**，H⁺–Na⁺ 交换增加'], C.red],
      ['结果', ['H⁺ 排出和 HCO₃⁻ 重吸收都增加：**血碱、尿酸**，碱中毒越来越重'], C.purple]] });
    q.tick = function (t) { FL.forEach(function (f) { var u = (t / 3200 + f.o) % 1; f.E.setAttribute('transform', 'translate(' + (f.x1 + (f.x2 - f.x1) * u).toFixed(1) + ',' + f.y + ')'); f.E.setAttribute('opacity', cl(Math.min(u, 1 - u) * 7, 0, 1)); }); };
  }

  /* ---------- 呼吸性：肺与二氧化碳 ---------- */
  function lung(F, q, mode) {
    var ret = mode === 'ra', ch = A.chest(F, 210, 46, 1.02, { ribs: .16 }), D = [], i, n = ret ? 16 : 14;
    for (i = 0; i < n; i++) { var E = S('g', null, F); S('circle', { r: 11, fill: K.mix(C.orange, 60), stroke: C.orange }, E); T(E, 0, 4, 'CO₂', { 'font-size': 9.5, 'text-anchor': 'middle', 'font-weight': 700 }); D.push(E); }
    if (ret) { var B = S('g', null, F); S('path', { d: 'M196,82 l28,16 M224,82 l-28,16', stroke: C.red, 'stroke-width': 5 }, B); K.text(B, 210, 30, '气道阻塞、呼吸抑制', { size: 13.5, bold: true, color: C.red, anchor: 'middle' }); q.show(B, 700); }
    var t1 = K.text(F, 210, 356, ret ? 'CO₂ 排不出去，H₂CO₃ 升高' : 'CO₂ 吹得太多，H₂CO₃ 降低', { size: 15.5, bold: true, anchor: 'middle', color: ret ? C.orange : C.teal }); q.show(t1, 1400);
    var b = breath(F, 24, 392, 372, 56, ret ? '呼吸浅、弱' : '呼吸急促', ret ? C.orange : C.teal, ret ? function (t) { return .22 * Math.sin(t * 1.2); } : function (t) { return .8 * Math.sin(t * 4.6); }); q.show(b.g, 2200);
    q.tick = function (t) {
      b.tick(t);
      D.forEach(function (E, k) { var x, y, op = 1, r = (k * 37 % 100) / 100, r2 = (k * 61 % 100) / 100, sd = k % 2 ? 1 : -1;
        if (ret) { x = 210 + sd * (34 + r * 46); y = 130 + r2 * 100 + Math.sin(t / 700 + k) * 4; op = cl((t - k * 260) / 500, 0, 1); }
        else { var u = (t / 2600 + k / n) % 1; if (u < .45) { x = 210 + sd * (60 - u / .45 * 60); y = 190 - u / .45 * 90; } else { x = 210; y = 100 - (u - .45) / .55 * 86; } op = cl(Math.min(u, 1 - u) * 8, 0, 1); }
        E.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')'); E.setAttribute('opacity', op); });
    };
  }

  /* ---------- 四型对照 ---------- */
  function drawCmp(g, q) {
    var up = '↑', dn = '↓', gr = K.grid(g, { x: 20, y: 54, cols: [128, 198, 198, 198, 198], rh: 46, hh: 34, size: 13.5, center0: false, head: ['', '代谢性酸中毒', '代谢性碱中毒', '呼吸性酸中毒', '呼吸性碱中毒'], hcolor: function (i) { return [null, C.red, C.blue, C.orange, C.teal][i]; }, rows: [
      ['原发变化', 'HCO₃⁻ ' + dn, 'HCO₃⁻ ' + up, 'PaCO₂ ' + up, 'PaCO₂ ' + dn],
      ['代偿变化', 'PaCO₂ ' + dn, 'PaCO₂ ' + up, 'HCO₃⁻ ' + up + '（慢性才明显）', 'HCO₃⁻ ' + dn],
      ['AB 与 SB', 'AB < SB', 'AB > SB', 'AB > SB', 'AB < SB'],
      ['BE', '负值加大', '正值加大', '正值加大（代偿后）', '负值加大（代偿后）'],
      ['典型病因', '腹泻、肠瘘、休克、酮症、肾衰', '呕吐、胃肠减压、利尿剂', '慢阻肺、气道梗阻、麻醉过深、气胸', '癔症、疼痛、发热、呼吸机过度通气'],
      ['呼吸', '深而快（Kussmaul）', '浅而慢', '困难、发绀', '急促'],
      ['神经肌肉', '迟钝、腱反射减弱', '兴奋、抽搐', '头痛、嗜睡、昏迷', '口周麻木、手足搐搦'],
      ['关键处理', 'HCO₃⁻ <10 才用 5% NaHCO₃', '补盐水加氯化钾', '改善通气，不急着补碱', '去病因、纸袋罩口鼻']], boldCell: function (r) { return r === 0 || r === 7; }, color: function (r, c) { return r === 0 && c ? [null, C.red, C.blue, C.orange, C.teal][c] : null; } });
    q.show(gr.g, 200); [1, 2, 3, 4].forEach(function (c, i) { q.at(1200 + i * 2000, function () { gr.hlCol(c); }); }); q.at(9400, function () { gr.hlCol(-1); });
    X.banner(g, q, 20, 468, 920, '记法', 'pH 与 HCO₃⁻ 同升同降是代谢性；pH 与 PaCO₂ 反着走是呼吸性。碱中毒都会抽搐，酸中毒都偏迟钝', 9400, { size: 14.5 });
  }

  /* ---------- 真题病例 ---------- */
  function caseDraw(vals, ions, story, cards, note) {
    return function (g, q) {
      S('rect', { x: 20, y: 52, width: 400, height: 474, rx: 14, class: 'pc' }, g);
      var c = K.para(g, 36, 82, story, { size: 14, width: 368, lh: 21 }); var ga = gauges(g, 46, Math.max(c.y + 20, 204), 348, { step: 60 }); ga.set([7.4, 40, 24]);
      var y = Math.max(c.y + 20, 204) + 3 * 60 - 14, n = ions.length, w = (368 - 8 * (n - 1)) / n, V = ions.map(function (d, i) { var v = A.vital(g, 36 + i * (w + 8), y, w, d[0], d[1], d[2], d[3]); q.show(v.g, 2600 + i * 500); return v; });
      if (note) q.show(K.para(g, 36, y + 68, note, { size: 13, width: 368, cls: 't-mut' }).g, 4200);
      X.stack(g, q, { x: 434, y: 52, w: 506, h: 474, t0: 2400, step: 1500, cards: cards });
      q.tick = function (t) { var u = pr(t, 600, 2400); ga.set([7.4 + (vals[0] - 7.4) * u, 40 + (vals[1] - 40) * u, 24 + (vals[2] - 24) * u]); };
    };
  }

  X.page({
    title: '酸碱失衡图解', sub: '第三章第五节：血气三步判读、四种单纯型、反常性酸性尿，含 2026 年 1 月病例大题',
    items: [
      { id: 'abg', name: '血气三步判读', short: '血气判读器', group: '判读', ref: '18–21', exam: ['经典原题'], tourMs: 13000, draw: drawAbg, title: '血气三步：先 pH，再找同向，最后看混合', cap: '先看 pH 定酸碱，再看 PaCO₂ 与 HCO₃⁻ 谁和它同向',
        cards: [['三步', ['看 pH：**<7.35 酸，>7.45 碱**', '找同向的原发变化：PaCO₂ 管呼吸，HCO₃⁻ 管代谢', '另一项同方向变是代偿；两项都往酸（或都往碱）走是混合'], C.blue]],
        key: '先看 pH 定酸碱，再看 HCO₃⁻ 和 PaCO₂ 谁在动', warn: '最常见的错法：看到 HCO₃⁻ 下降就写“碱中毒”。第一步永远是 pH：7.30 小于 7.35，一票定酸。', more: '<p>网页下方可以拖动三个数值或点预设，看判读怎样变化。</p>' },
      { id: 'cmp', name: '四种单纯型对照', short: '四型对照', group: '判读', ref: '18–21', tourMs: 13000, draw: drawCmp, title: '四种单纯型酸碱失衡', cap: 'pH 与 HCO₃⁻ 同向是代谢性，与 PaCO₂ 反向是呼吸性',
        grid: [['', '代酸', '代碱', '呼酸', '呼碱'], [['原发', 'HCO₃⁻↓', 'HCO₃⁻↑', 'PaCO₂↑', 'PaCO₂↓'], ['AB/SB', 'AB<SB', 'AB>SB', 'AB>SB', 'AB<SB'], ['BE', '负值大', '正值大', '代偿后正值大', '代偿后负值大'], ['病因', '腹泻、休克、酮症、肾衰', '呕吐、胃肠减压、利尿剂', '慢阻肺、气道梗阻、麻醉过深', '癔症、疼痛、过度机械通气'], ['处理', 'HCO₃⁻<10 才补碱', '盐水加氯化钾', '改善通气', '去病因、纸袋']]],
        key: '外科最常见的酸碱失衡是代谢性酸中毒' },
      { id: 'ma', name: '代谢性酸中毒', short: '代酸', group: '单纯型', ref: '18–19', fig: figMA, title: '代谢性酸中毒：呼吸深快，HCO₃⁻ 降低', cap: '最常见；Kussmaul 呼吸；HCO₃⁻ 低于 10 才立即用 5% 碳酸氢钠', cards: [
        ['病因', ['**丢碱**：严重腹泻、肠瘘、胰瘘、胆道引流', '**排酸少**：肾衰竭、肾小管功能异常、乙酰唑胺', '**产酸多**：休克缺氧的乳酸，糖尿病和饥饿的酮体', '高钾血症；大量阿司匹林、氯化铵'], C.red],
        ['表现', ['最明显：**呼吸加快加深（Kussmaul 呼吸）**；酮症有酮味、面颊潮红', '腱反射减弱、嗜睡；心肌收缩力下降，易休克、心律不齐'], C.purple],
        ['血气', ['pH <7.35，HCO₃⁻ 明显下降；AB、SB、BB 都低，AB < SB，PaCO₂ 继发降低'], C.blue],
        ['治疗', ['**先治原发病**加补液，轻者能自行纠正', 'HCO₃⁻ **<10 mmol/L** 才立即用 5% NaHCO₃ 首次 **100–250 ml**，2–4 小时后复查'], C.green]],
        key: '酸中毒纠正时 K⁺ 回到细胞、游离钙减少：防低钾、低钙抽搐' },
      { id: 'malk', name: '代谢性碱中毒', short: '代碱', group: '单纯型', ref: '19', exam: ['2025.01 单选'], fig: figMAlk, title: '代谢性碱中毒：幽门梗阻，低氯低钾', cap: '呕吐丢 H⁺、Cl⁻、K⁺；补等渗盐水加氯化钾；重者稀盐酸走中心静脉', cards: [
        ['病因', ['**丢酸**：剧烈呕吐、长期胃肠减压 → 低氯低钾性碱中毒', '**利尿剂**：呋塞米、噻嗪类使 H⁺、K⁺、Cl⁻ 从肾丢', '补碱过多、大量输库存血（枸橼酸盐代谢成 NaHCO₃）', '低钾：H⁺ 移入细胞'], C.blue],
        ['表现', ['神经兴奋：烦躁、谵妄、面肌和肢体抽动、手足抽搐', '呼吸**浅而慢**'], C.purple],
        ['治疗', ['输**等渗盐水或葡萄糖盐水**：恢复容量又补 Cl⁻', '见尿后补**氯化钾**', '严重者用 **0.1–0.2 mol/L 稀盐酸**，经**中心静脉** 25–50 ml/h，4–6 小时复查一次'], C.green]],
        key: '幽门梗阻呕吐 10 天，pH 7.5、血钾 3.1：代谢性碱中毒', warn: '稀盐酸绝不能走外周静脉，渗漏会造成组织坏死。' },
      { id: 'urine', name: '反常性酸性尿', short: '反常酸性尿', group: '单纯型', ref: '19', exam: ['历年高频简答'], tourMs: 13000, draw: drawUrine, title: '反常性酸性尿：血是碱的，尿却是酸的', cap: '低钾 → K⁺–Na⁺ 交换减少，H⁺–Na⁺ 交换增加 → 排 H⁺、重吸收 HCO₃⁻',
        ans: ['低钾血症时细胞内 K⁺ 向细胞外转移，细胞外 H⁺ 向细胞内移动，发生代谢性碱中毒', '肾小管上皮细胞内缺钾，**K⁺–Na⁺ 交换减少，H⁺–Na⁺ 交换增加**', 'H⁺ 排出和 HCO₃⁻ 重吸收增加，病人碱中毒而**尿呈酸性**，称反常性酸性尿'],
        key: '补碱中毒要连钾一起补，不补钾碱中毒纠不过来' },
      { id: 'ra', name: '呼吸性酸中毒', short: '呼酸', group: '单纯型', ref: '20', fig: function (F, q) { lung(F, q, 'ra'); }, title: '呼吸性酸中毒：CO₂ 排不出', cap: 'PaCO₂ 升高、pH 降低；急性者尽快解除梗阻、机械通气', cards: [
        ['病因', ['中枢抑制：颅脑损伤、麻醉药或吗啡过量', '气道阻塞：喉痉挛或水肿、异物、溺水', '慢性：**慢阻肺**、哮喘、胸廓畸形、气胸、胸腔积液'], C.orange],
        ['表现', ['急性：呼吸困难、头痛、烦躁 → 震颤、谵妄、昏迷，可脑水肿、脑疝', '慢性：以原发肺病的咳喘、发绀为主'], C.purple],
        ['血气', ['pH 降低，PaCO₂ 升高；肾代偿后 HCO₃⁻ 升高，AB > SB'], C.blue],
        ['治疗', ['**先通气**：解除梗阻、气管插管、机械通气', '吗啡抑制呼吸用**纳洛酮**', '慢性：控制感染、扩张支气管、促排痰'], C.green]],
        key: '急性呼酸代偿很有限，常是失代偿；处理靠通气，不靠补碱' },
      { id: 'ralk', name: '呼吸性碱中毒', short: '呼碱', group: '单纯型', ref: '20–21', fig: function (F, q) { lung(F, q, 'ralk'); }, title: '呼吸性碱中毒：CO₂ 吹掉太多', cap: 'PaCO₂ 降低、pH 升高；口周麻木、手足搐搦；纸袋罩口鼻', cards: [
        ['病因', ['精神性：癔症；中枢病变；水杨酸', '**呼吸机潮气量过大**', '高热、甲亢、疼痛、创伤、革兰氏阴性杆菌败血症；低氧'], C.teal],
        ['表现', ['呼吸急促、心率快', '手足和**口周麻木、针刺感**，肌震颤、手足搐搦'], C.purple],
        ['治疗', ['去病因；用**纸袋罩住口鼻**，或吸含 5% CO₂ 的混合气', '呼吸机引起的：调小潮气量和频率', '抽搐：静注葡萄糖酸钙'], C.green],
        ['预后信号', ['危重病人突然出现急性呼碱，常提示预后不良或将发生**急性呼吸窘迫综合征**'], C.red]],
        key: '创伤后病人呼吸越来越快、PaCO₂ 低，要想到 ARDS' },
      { id: 'mix', name: '真题：呼酸合并代碱', short: '2026 病例', group: '病例', ref: '14、19–20', exam: ['2026.01 病例 10 分'], tourMs: 14500, title: '2026.01 病例：慢阻肺 + 高浓度吸氧 + 利尿剂', cap: '呼吸性酸中毒合并代谢性碱中毒，低钾低氯',
        draw: caseDraw([7.24, 75, 35], [['K⁺', '3.1', 'mmol/L', C.amber], ['Na⁺', '148', 'mmol/L', C.green], ['Cl⁻', '95', 'mmol/L', C.blue]], '慢阻肺急性加重合并呼衰，吸氧未控制浓度；合并心衰，用了利尿剂。近几天嗜睡与烦躁交替。', [
          ['诊断与依据（4 分）', ['**呼吸性酸中毒（失代偿）**：慢阻肺、高浓度吸氧；pH 7.24，PaCO₂ 75', '**合并代谢性碱中毒**：用利尿剂，低钾低氯，HCO₃⁻ 35', '**低钾血症**（3.1）、**低氯血症**（95）'], C.red],
          ['机制（4 分）', ['呼酸：通气障碍，CO₂ 潴留；高浓度氧去掉低氧对呼吸的刺激，通气更差', '代碱、低钾、低氯：利尿剂抑制 Cl⁻、Na⁺ 重吸收，远端小管泌 **H⁺、K⁺** 增多，HCO₃⁻ 重吸收增多；低钾又使 H⁺ 移入细胞', '嗜睡烦躁：高碳酸血症致脑血管扩张、脑水肿（肺性脑病）'], C.blue],
          ['治疗原则（2 分）', ['治原发病、**改善通气**：抗感染、解痉、排痰，改低浓度持续吸氧，必要时机械通气', '**补氯化钾**、补 Cl⁻，停或换利尿剂；**不急着用碳酸氢钠**', '监测血气、电解质、尿量'], C.green]], '血钠 148 在外科学口径（>150 才算高渗）里还是正常高限。'),
        ans: ['诊断：①失代偿性呼吸性酸中毒；②代谢性碱中毒；③低钾血症；④低氯血症。每条后面写上对应的病史和数值', '机制：通气障碍加高浓度吸氧 → CO₂ 潴留；利尿剂 → Cl⁻、K⁺、H⁺ 经肾丢失，HCO₃⁻ 重吸收增多；低钾 → H⁺ 进入细胞', '治疗：改善通气、低浓度吸氧；见尿补钾、补氯；慎用碳酸氢钠；监测血气与电解质'],
        key: '慢阻肺只解释得了呼酸；看见利尿剂加低钾低氯，就要补上代碱', warn: 'HCO₃⁻ 35 单看数值，也可能只是慢性呼酸的肾代偿（内科学的慢性代偿公式算出来约 31–42）。所以“合并代碱”的依据要写利尿剂史和低钾低氯，不能只写 HCO₃⁻ 升高。' },
      { id: 'mix2', name: '题库：代酸合并呼碱', short: '吐泻病例', group: '病例', ref: '18–21', exam: ['历年高频病例'], tourMs: 12500, title: '吐泻 3 天，呼吸深快，pH 却偏碱', cap: 'pH 7.48、PaCO₂ 28、HCO₃⁻ 18：代酸合并呼碱，低钾',
        draw: caseDraw([7.48, 28, 18], [['K⁺', '3.0', 'mmol/L', C.amber], ['血压', '95/60', 'mmHg', C.red], ['呼吸', '28', '次/分', C.teal]], '女，30 岁，反复呕吐、腹泻 3 天，头晕、乏力，呼吸深快。T 37.8℃，口唇樱红。', [
          ['诊断', ['**代谢性酸中毒合并呼吸性碱中毒**；低钾血症'], C.red],
          ['怎么看出来', ['pH 7.48 偏碱，PaCO₂ 28 降低与碱同向 → **呼碱**', '腹泻 3 天丢 HCO₃⁻，HCO₃⁻ 只有 18 → **代酸**', '一酸一碱抵消，pH 只轻度偏高'], C.blue],
          ['还见于哪些病（原题第 2 问）', ['感染性休克、脓毒症', '急性呼吸窘迫综合征', '严重肝病', '水杨酸中毒', '糖尿病酮症合并过度通气'], C.purple],
          ['治疗', ['治病因，补液扩容；轻度代酸不用补碱', '尿量 >40 ml/h 后**补钾**', '去除过度通气的原因，监测血气'], C.green]]),
        ans: ['诊断：代谢性酸中毒合并呼吸性碱中毒，低钾血症', '依据：腹泻丢失 HCO₃⁻，HCO₃⁻ 18；呼吸 28 次/分，PaCO₂ 28；pH 7.48；血钾 3.0', '治疗：病因治疗；补液纠正血容量；见尿补钾；慎补碱；监测血气电解质'],
        key: 'HCO₃⁻ 和 PaCO₂ 都低：pH 低是代酸为主，pH 高是呼碱为主' }
    ],
    tableName: '四型速查',
    table: X.table(['', 'pH', '原发', '代偿', '典型病因', '处理'], [['代酸', '↓', 'HCO₃⁻↓', 'PaCO₂↓', '腹泻、休克、酮症', '治原发；HCO₃⁻<10 补碱'], ['代碱', '↑', 'HCO₃⁻↑', 'PaCO₂↑', '呕吐、利尿剂', '盐水、氯化钾'], ['呼酸', '↓', 'PaCO₂↑', 'HCO₃⁻↑', '慢阻肺、梗阻', '通气'], ['呼碱', '↑', 'PaCO₂↓', 'HCO₃⁻↓', '癔症、过度通气', '去病因、纸袋']]) + '<h3>常见搭配</h3>' + X.table(['病史', '多半是'], [['幽门梗阻、胃肠减压', '低氯低钾性代碱，反常性酸性尿'], ['腹泻、肠瘘', '代酸'], ['休克', '乳酸性代酸'], ['慢阻肺加利尿剂', '呼酸合并代碱'], ['大量输库存血', '高钾；枸橼酸盐代谢后代碱'], ['碱中毒', '低钾、低钙抽搐'], ['酸中毒', '高钾']]),
    quiz: [
      { id: 'abg', q: 'pH 7.30，HCO₃⁻ 明显下降，PaCO₂ 正常，应诊断为', o: ['代谢性碱中毒', '代谢性酸中毒', '呼吸性酸中毒', '呼吸性碱中毒'], a: 1, why: 'pH <7.35 定酸；HCO₃⁻ 下降与酸同向，是代谢性。' },
      { id: 'abg', q: 'pH 7.48，PaCO₂ 下降，HCO₃⁻ 正常，应诊断为', o: ['代谢性碱中毒', '代谢性酸中毒', '呼吸性酸中毒', '呼吸性碱中毒'], a: 3, why: 'pH 偏碱，PaCO₂ 下降与碱同向，是呼吸性碱中毒。' },
      { id: 'cmp', q: '外科病人最常见的酸碱平衡失调是', o: ['代谢性酸中毒', '代谢性碱中毒', '呼吸性酸中毒', '呼吸性碱中毒'], a: 0, why: '第 10 版 p18：代谢性酸中毒是临床上最常见的类型。' },
      { id: 'cmp', q: 'AB 小于 SB 见于', o: ['代谢性碱中毒', '呼吸性酸中毒', '呼吸性碱中毒', '正常人'], a: 2, why: 'AB 受呼吸影响；CO₂ 呼出过多时 AB < SB，见于呼碱（代酸代偿时也可出现）。' },
      { id: 'ma', q: '代谢性酸中毒最突出的表现是', o: ['呼吸浅慢', '呼吸深快', '手足抽搐', '口周麻木'], a: 1, why: 'Kussmaul 呼吸，借多排 CO₂ 来代偿。' },
      { id: 'ma', q: '需要立即用碱性药物治疗的代谢性酸中毒，血浆 HCO₃⁻ 低于', o: ['20 mmol/L', '18 mmol/L', '15 mmol/L', '10 mmol/L'], a: 3, why: '第 10 版 p19：HCO₃⁻ 低于 10 mmol/L 的重症，立即输液并用碱性药物，首次 5% 碳酸氢钠 100–250 ml。' },
      { id: 'ma', q: '纠正酸中毒后病人出现手足抽搐，原因是', o: ['低钾', '游离钙减少', '低镁', '低钠'], a: 1, why: '酸中毒时离子化钙较多，纠正后游离钙下降而抽搐，静注葡萄糖酸钙。' },
      { id: 'malk', q: '幽门梗阻呕吐 10 天，血压 90/75，血钾 3.1，pH 7.5，诊断为', o: ['呼吸性酸中毒', '呼吸性碱中毒', '代谢性酸中毒', '代谢性碱中毒'], a: 3, why: '2025.01 原题。大量丢失胃酸（H⁺、Cl⁻），伴低钾。' },
      { id: 'malk', q: '丧失胃液所致代谢性碱中毒，首选输注', o: ['5% 碳酸氢钠', '等渗盐水或葡萄糖盐水', '乳酸钠林格液', '5% 葡萄糖'], a: 1, why: '既恢复细胞外液又补 Cl⁻，轻症低氯性碱中毒即可纠正，同时见尿补氯化钾。' },
      { id: 'malk', q: '用稀盐酸治疗严重碱中毒，途径应为', o: ['外周静脉快速滴注', '肌内注射', '中心静脉缓慢滴注', '口服'], a: 2, why: '中心静脉导管 25–50 ml/h，防外渗坏死。' },
      { id: 'urine', q: '反常性酸性尿见于', o: ['高钾性酸中毒', '低钾性碱中毒', '呼吸性碱中毒', '酮症酸中毒'], a: 1, why: '肾小管细胞缺钾，H⁺–Na⁺ 交换增加，血碱尿酸。' },
      { id: 'ra', q: '吗啡过量致呼吸抑制、PaCO₂ 80 mmHg，处理错误的是', o: ['气管插管机械通气', '静注纳洛酮', '立即静滴大量碳酸氢钠', '去除病因'], a: 2, why: '通气没改善时补碱会产生更多 CO₂，加重潴留。' },
      { id: 'ralk', q: '癔症发作后口周麻木、手足搐搦，最简便的处理是', o: ['高流量吸氧', '用纸袋罩住口鼻', '静滴碳酸氢钠', '气管插管'], a: 1, why: '重复吸入呼出的 CO₂，提高 PaCO₂。' },
      { id: 'mix', q: '慢阻肺急性加重，用呋塞米后 pH 7.24、PaCO₂ 75、HCO₃⁻ 35、K⁺ 3.1、Cl⁻ 95，处理错误的是', o: ['低浓度持续吸氧', '补充氯化钾', '快速静滴 5% 碳酸氢钠', '抗感染、解痉、排痰'], a: 2, why: '已合并代碱，再补碱加重碱中毒，还会增加 CO₂。' },
      { id: 'mix2', q: 'pH 7.48、PaCO₂ 28、HCO₃⁻ 18，反复腹泻 3 天，诊断为', o: ['单纯代谢性碱中毒', '单纯呼吸性酸中毒', '代谢性酸中毒合并呼吸性碱中毒', '呼吸性酸中毒合并代谢性碱中毒'], a: 2, why: 'PaCO₂ 低与碱同向是呼碱；腹泻丢 HCO₃⁻ 是代酸。' }
    ]
  });
})();
