/* 外科学病例分析大题拆解：真题 5 道 + 预测 8 道；答案按人卫《外科学》第 10 版核对。
   题干中 [n:文字] 对应 ev 第 n 条依据；ev 第一项 e=病史 c=体征 b=检查 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, A = window.Anat, C = K.C, P = A.P, Q = window.Cases, add = Q.add, capt = Q.capt, ans = Q.ans, warn = Q.warn;

  /* ---------- 图解小件（画布 432×260） ---------- */
  function pill(G, x, y, s, c) { return K.pill(G, x, y + 9, s, { color: c, size: 12.5 }); }
  // 化验横条：[名称, 单位, 刻度起, 刻度止, 正常低, 正常高, 值, 颜色, 标签]
  function lab(G, y, r) {
    var g = S('g', null, G), x0 = 92, w = 220, X = function (v) { return x0 + (v - r[2]) / (r[3] - r[2]) * w; }, x = X(r[6]);
    K.text(g, 0, y + 5, r[0], { size: 14, bold: true }); S('rect', { x: x0, y: y - 7, width: w, height: 14, rx: 7, fill: 'var(--pan)', stroke: 'var(--line)' }, g); S('rect', { x: X(r[4]), y: y - 7, width: X(r[5]) - X(r[4]), height: 14, fill: C.green, 'fill-opacity': .35 }, g);
    S('circle', { cx: x, cy: y, r: 8, fill: r[7], stroke: '#fff', 'stroke-width': 2 }, g); K.text(g, 322, y + 5, r[6] + '', { size: 15, bold: true, color: r[7] }); K.text(g, 362, y + 5, r[8], { size: 12.5, bold: true, color: r[7] }); return g;
  }
  function dCopd(G) {
    var M = {}; capt(G, '绿色是正常范围'); add(M, 4, lab(G, 40, ['pH', '', 7.1, 7.7, 7.35, 7.45, 7.24, C.red, '酸血症'])); add(M, 4, lab(G, 78, ['PaCO₂', '', 15, 90, 35, 45, 75, C.red, '呼酸'])); add(M, 5, lab(G, 116, ['HCO₃⁻', '', 8, 42, 22, 27, 35, C.blue, '偏高'])); add(M, 6, lab(G, 154, ['K⁺', '', 2, 7, 3.5, 5.5, 3.1, C.purple, '低钾'])); add(M, 7, lab(G, 192, ['Cl⁻', '', 85, 120, 98, 106, 95, C.purple, '低氯']));
    var g = S('g', null, G); K.text(g, 0, 236, '利尿剂 → 丢 K⁺、Cl⁻、H⁺ → HCO₃⁻ 更高', { size: 14.5, bold: true, color: C.blue }); add(M, 2, g); return M;
  }
  function dMix(G) {
    var M = {}; capt(G, '绿色是正常范围；PaCO₂ 和 HCO₃⁻ 都低，pH 却偏碱'); add(M, 4, lab(G, 44, ['pH', '', 7.1, 7.7, 7.35, 7.45, 7.48, C.amber, '偏碱'])); add(M, 5, lab(G, 84, ['PaCO₂', '', 15, 90, 35, 45, 28, C.blue, '呼碱'])); add(M, 6, lab(G, 124, ['HCO₃⁻', '', 8, 42, 22, 27, 18, C.red, '代酸'])); add(M, 7, lab(G, 164, ['K⁺', '', 2, 7, 3.5, 5.5, 3, C.purple, '低钾']));
    var g = S('g', null, G); K.box(g, 0, 196, 200, 46, '腹泻丢碱 → 代酸', { color: C.red, size: 14.5, bold: true }); K.box(g, 226, 196, 200, 46, '发热、通气过度 → 呼碱', { color: C.blue, size: 14.5, bold: true }); add(M, 1, g); return M;
  }
  /* ---------- 细胞：膜、胞质颗粒、线粒体、内质网、核。以 (0,0) 为中心、半径 30×26 的单位图，返回 set(cx, cy, rx, ry) ---------- */
  function plCellX(g, c) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, CY = mx(c, 34, '#d8aab4'), G = S('g', { class: 'flat' }, g), B = A.solid(G, 'M-30,0 C-30,-15 -17,-26 1,-26 C18,-26 30,-14 30,1 C30,16 16,26 -1,26 C-18,26 -30,15 -30,0 Z', CY, { ao: 11, aoo: .5, rim: 1.8, sw: 1.7, edge: mx(c, 58, '#fff') }), I = B.inner, sd = 9, i, s = '', a = ''; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
    A.line(I, 'M-28,0 C-28,-14 -16,-24 1,-24 C17,-24 28,-13 28,1 C28,15 15,24 -1,24 C-17,24 -28,14 -28,0 Z', mx(c, 60, DK), .7, .6); for (i = 0; i < 70; i++) { var q = R() * 6.28, z = Math.sqrt(R()) * 25; s += 'M' + (Math.cos(q) * z).toFixed(1) + ',' + (Math.sin(q) * z * .86).toFixed(1) + 'h.1 '; } A.line(I, s, mx(c, 52, DK), 1, .6);
    [[-19, -9, 30], [17, 13, -24], [-13, 15, 12], [18, -12, 40]].forEach(function (m) { var M = S('g', { transform: 'translate(' + m[0] + ',' + m[1] + ') rotate(' + m[2] + ')' }, I); S('ellipse', { rx: 4.6, ry: 2.3, fill: A.grad('#c9704f', { hi: 50 }), stroke: '#7a3a24', 'stroke-width': .5 }, M); A.line(M, 'M-3,-.9 v1.7 M-1.4,-1.5 v2.2 M.3,-1 v2.2 M1.9,-1.400 v2 M3.2,-.8 v1.4', '#7a3a24', .5, .8); });
    A.line(I, 'M10,-9 C14,-4 14,4 10,9 M13,-10 C17.500,-4 17.500,4 13,10', mx(c, 58, '#fff'), 1, .55); for (i = 0; i < 9; i++) a += 'M' + (12 + Math.sin(i * .8) * 3).toFixed(1) + ',' + (-9 + i * 2.2).toFixed(1) + 'h.1 '; A.line(I, a, '#6b3a6e', 1.1, .8);
    var N = S('g', null, G), NB = A.solid(N, A.ell(0, 0, 9.600, 8.600), mx(c, 60, '#5a3a78'), { ao: 4, aoo: .5, rim: 1, sw: 1, edge: mx(c, 50, '#fff') }); A.line(NB.inner, 'M-5,-3 q2,-2 4,0 M1,4 q2,1 4,-1 M-6,2 q1,2 3,2 M3,-4 q2,0 3,2', '#2e1a44', 1, .6); S('circle', { cx: 1.600, cy: -.6, r: 2.3, fill: '#3a1c4e' }, N);
    G.set2 = function (cx, cy, rx, ry, k) { G.setAttribute('transform', 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + (rx / 30).toFixed(3) + ',' + (ry / 26).toFixed(3) + ')'); if (k) N.setAttribute('transform', 'scale(' + k.toFixed(3) + ')'); }; return G;
  }
  function cell(G, x, y, r, c, s1, s2) { var g = S('g', null, G); S('rect', { x: x - 84, y: y - 52, width: 168, height: 104, rx: 14, fill: K.mix(c, 14), stroke: c, 'stroke-width': 2 }, g); plCellX(g, C.amber).set2(x, y, r, r * .92, 1); K.text(g, x, y + 5, '细胞', { size: 13, bold: true, anchor: 'middle', cls: 'halo' }); K.text(g, x, y + 72, s1, { size: 14.5, bold: true, anchor: 'middle', color: c }); K.text(g, x, y + 91, s2, { size: 12.5, anchor: 'middle' }); return g; }
  function dHyper(G) {
    var M = {}; add(M, 3, cell(G, 90, 84, 24, C.red, '高渗：Na⁺ 150', '细胞脱水，口渴烦躁')); var g = S('g', null, G); K.arrow(g, 184, 84, 246, 84, { color: C.blue, w: 3.4 }); K.text(g, 215, 62, '5% 葡萄糖', { size: 13, bold: true, anchor: 'middle', color: C.blue }); K.text(g, 215, 110, '没补钠', { size: 13, bold: true, anchor: 'middle', color: C.red }); add(M, 4, g); add(M, 6, cell(G, 340, 84, 47, C.blue, '低渗：Na⁺ 122', '细胞水肿，外液更少')); add(M, 5, pill(G, 232, 212, '脉快、血压下降、静脉萎陷', C.blue)); add(M, 2, pill(G, 0, 212, '剧烈口渴、尿少', C.red)); return M;
  }
  function dStone(G) {
    var M = {}, U = A.uro(G, 104, 6, .72, { full: .5, sides: false }), s = U.stone('R', .82, 7), L; add(M, 6, s); add(M, 6, function () { U.hydro(1, 0); }); L = P(U.g, 'M-60,66 C-46,110 -50,190 -30,250 C-20,290 -8,320 0,344', 'none', C.red, 5, { 'stroke-dasharray': '7 6' }); add(M, 1, L); K.text(G, 226, 30, '右输尿管下段结石', { size: 16, bold: true, color: C.red }); add(M, 3, pill(G, 226, 48, '脊肋角叩痛：肾积水', C.red)); add(M, 5, pill(G, 226, 82, '镜下血尿：石头划伤黏膜', C.purple)); add(M, 2, pill(G, 226, 116, '尿频尿急：靠近膀胱', C.amber)); add(M, 4, pill(G, 226, 150, '无反跳痛：不是阑尾炎', C.green)); var g = S('g', null, G); K.text(g, 226, 206, '<0.6 cm：药物排石', { size: 14, bold: true }); K.text(g, 226, 230, '中下段：输尿管镜碎石', { size: 14, bold: true, color: C.green }); add(M, 'l2', g); return M;
  }
  function dTension(G) {
    var M = {}, B = A.chest(G, 112, 16, .86, { ribs: .55 }), p = B.at(-50, 56), N = S('g', null, G); add(M, 4, function () { B.set({ r: 1, shift: .9, dia: .8 }); }); P(N, 'M' + p[0] + ',' + p[1] + ' V' + (p[1] - 44), 'none', '#cfd8dd', 5); P(N, 'M' + (p[0] - 9) + ',' + (p[1] - 44) + ' h18 l3,-16 h-24 Z', '#e9d9a0', '#8a7430', 1.4); add(M, 'l1', N); add(M, 'l1', function () { B.set({ r: .45, shift: .25, dia: .1 }); }); var F = B.at(-86, 118), X = P(G, 'M' + F[0] + ',' + F[1] + ' l7,9 l-8,6 l7,9', 'none', '#fff', 4); add(M, 5, X); K.text(G, 246, 34, '胸膜腔压高于大气压', { size: 15.5, bold: true, color: C.red }); add(M, 2, pill(G, 246, 54, '缺氧、发绀、烦躁', C.red)); add(M, 3, pill(G, 246, 88, '皮下气肿', C.purple)); add(M, 6, pill(G, 246, 122, 'BP 100/60，P 120', C.amber)); var g = S('g', null, G); K.text(g, 246, 188, '第一步：第 2 肋间', { size: 15, bold: true, color: C.green }); K.text(g, 246, 210, '粗针头放气，不等拍片', { size: 15, bold: true, color: C.green }); add(M, 'l1', g); return M;
  }
  function dEdh(G) {
    var M = {}, ct = S('g', null, G); A.ct(ct, 92, 106, .74, 'edh', { label: false }); add(M, 8, ct); K.text(G, 92, 226, '梭形高密度影', { size: 14, bold: true, anchor: 'middle' });
    var t = S('g', null, G), Y = 52; K.text(t, 214, 20, '意识变化', { size: 13.5, bold: true }); P(t, 'M214,' + (Y - 14) + ' H240 V' + (Y + 24) + ' H272 V' + (Y - 14) + ' H350 V' + (Y + 24) + ' H424', 'none', C.red, 4); [['昏迷', 256], ['清醒', 311], ['再昏迷', 388]].forEach(function (d, i) { K.text(t, d[1], i === 1 ? Y + 6 : Y + 44, d[0], { size: 13, bold: true, anchor: 'middle', color: i === 1 ? C.green : C.red }); }); add(M, 2, t);
    var e = S('g', null, G); K.text(e, 214, 128, '瞳孔', { size: 13.5, bold: true }); [[270, 5, '右 2.5 mm'], [360, 13, '左 5 mm']].forEach(function (d) { S('ellipse', { cx: d[0], cy: 146, rx: 32, ry: 19, fill: '#fff', stroke: 'var(--mut)', 'stroke-width': 1.6 }, e); S('circle', { cx: d[0], cy: 146, r: 15, fill: '#7a5a3a' }, e); S('circle', { cx: d[0], cy: 146, r: d[1], fill: '#111' }, e); K.text(e, d[0], 184, d[2], { size: 12.5, bold: true, anchor: 'middle', color: d[1] > 9 ? C.red : null }); }); add(M, 6, e); add(M, 4, pill(G, 214, 200, '血压高、脉慢、呼吸慢：库欣反应', C.amber)); add(M, 7, pill(G, 214, 230, '对侧偏瘫', C.purple)); return M;
  }
  function dBurn(G) {
    var M = {}, H = K.person(G, 66, 4, .7, {}), c1 = S('g', null, H.g); S('circle', { cx: 0, cy: 34, r: 26, fill: C.orange, opacity: .55 }, c1); S('rect', { x: -9, y: 56, width: 18, height: 18, fill: C.orange, opacity: .55 }, c1); ['M-43,82 C-55,110 -60,142 -62,170 C-63,186 -64,198 -64,206', 'M43,82 C55,110 60,142 62,170 C63,186 64,198 64,206'].forEach(function (d) { P(c1, d, 'none', C.orange, 15, { opacity: .55 }); }); var c2 = S('g', null, H.g), c3 = window.Atlas.solid(c2, 'M-34,78 C-18,85 18,85 34,78 C45,81 49,92 45,110 C41,132 37,152 37,176 C36,190 36,198 36,206 L-36,206 C-36,198 -36,190 -37,176 C-37,152 -41,132 -45,110 C-49,92 -45,81 -34,78 Z', '#cbb489', { ao: 16, aoo: .55, rim: 2.4, sw: 1.4, edge: '#6b4a30' }); window.Atlas.soft(c3.inner, 'M-26,96 C-10,120 -22,150 -8,180 M22,92 C26,120 12,150 24,190', '#5a3422', 13, .5, 5); window.Atlas.line(c3.inner, 'M-20,90 C-14,110 -24,124 -18,146 M-17,112 l10,8 M-20,130 l-9,8 M18,96 C12,118 24,136 16,160 M16,118 l-9,6 M19,136 l9,7 M-4,170 C2,182 -6,190 0,202', '#5b1f18', 1.8, .75); add(M, 2, c1); add(M, 3, c2);
    var g = S('g', null, G); [['头面颈', 9, C.orange], ['双上肢', 18, C.orange], ['躯干前', 13, C.red]].forEach(function (d, i) { K.box(g, 148 + i * 95, 8, 88, 50, d[0] + '\n' + d[1] + '%', { color: d[2], size: 14, bold: true }); }); K.text(g, 288, 84, '合计 40%：浅Ⅱ 27%，Ⅲ 13%', { size: 14.5, bold: true, anchor: 'middle' }); add(M, 'dx', g);
    var b = S('g', null, G); K.text(b, 148, 116, '第 1 天：60×40×1.5 + 2000 = 5600 ml', { size: 14, bold: true, color: C.acc }); S('rect', { x: 148, y: 128, width: 92, height: 34, rx: 6, fill: C.red, 'fill-opacity': .8 }, b); S('rect', { x: 242, y: 128, width: 184, height: 34, rx: 6, fill: C.blue, 'fill-opacity': .7 }, b); [['前 8 h 1800', 194], ['后 16 h 1800', 334]].forEach(function (d) { T(b, d[1], 150, d[0], { 'font-size': 13.5, 'font-weight': 700, 'text-anchor': 'middle', fill: 'var(--on)' }); }); K.text(b, 148, 184, '另加基础水分 2000 ml', { size: 13 }); add(M, 'l0', b); add(M, 4, pill(G, 148, 200, '声嘶、鼻毛烧焦：吸入性损伤', C.red)); add(M, 5, pill(G, 148, 230, '烦躁、尿少：血容量不足', C.amber)); return M;
  }
  function dBph(G) {
    var M = {}, V = A.pelvis(G, 0, 0, .7, { full: .4, bph: .1 }); add(M, 3, function () { V.set({ full: 1, bph: .1 }); }); add(M, 4, function () { V.set({ full: 1, bph: .95 }); }); K.text(G, 280, 30, '前列腺压住尿道', { size: 15, bold: true, color: C.purple }); add(M, 1, pill(G, 280, 48, '3 年：越来越难尿', C.blue)); add(M, 2, pill(G, 280, 82, '饮酒：突然充血水肿', C.red)); add(M, 5, pill(G, 280, 116, 'PSA 正常：不像癌', C.green)); var g = S('g', null, G); K.text(g, 280, 176, '先导尿', { size: 17, bold: true, color: C.green }); K.text(g, 280, 200, '插不进：耻骨上造瘘', { size: 13.5, bold: true }); K.text(g, 280, 224, '45 ml：经尿道切除', { size: 13.5, bold: true, color: C.red }); add(M, 'l2', g); return M;
  }
  /* ---------- 颈部横断面（上为前）：皮肤、脂肪、带状肌、胸锁乳突肌、颈动脉鞘、甲状腺残端、食管、椎体。气管和血肿由页面画 ---------- */
  function plNeck(g) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), MU = 'var(--musc)', O = A.ell(116, 136, 112, 100), sk = A.solid(G, O, 'var(--skin)', { ao: 12, rim: 2.4, sw: 1.8, edge: 'var(--skin-edge)' }), i, s = '';
    var F = A.solid(sk.inner, A.ell(116, 136, 105, 93), mx('var(--fat)', 78, 'var(--pan)'), { ao: 10, aoo: .3, rim: 0, sw: .8, edge: mx('var(--skin)', 60, DK) }), I = F.inner, sd = 5; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R(); for (i = 0; i < 90; i++) { var a = R() * 6.283, q = .86 + R() * .12; s += 'M' + (116 + Math.cos(a) * 105 * q).toFixed(1) + ',' + (136 + Math.sin(a) * 93 * q).toFixed(1) + 'h.1 '; } A.line(I, s, mx('var(--fat)', 60, DK), 3, .35);
    function m(d, n) { var u = A.solid(I, d, MU, { ao: 8, aoo: .45, rim: 1.6, sw: 1 }), t = '', k; var b = u.body.getBBox(); for (k = 0; k < (n || 22); k++) t += 'M' + (b.x + R() * b.width).toFixed(1) + ',' + (b.y + R() * b.height).toFixed(1) + 'l2.400,.6 '; A.line(u.inner, t, mx(MU, 60, DK), 1.1, .5); return u; }
    [1, -1].forEach(function (k) { var x = function (v) { return (116 + k * v).toFixed(1); };
      m('M' + x(14) + ',186 C' + x(34) + ',172 ' + x(66) + ',176 ' + x(96) + ',166 C' + x(104) + ',186 ' + x(84) + ',216 ' + x(52) + ',232 C' + x(38) + ',238 ' + x(22) + ',238 ' + x(16) + ',236 C' + x(28) + ',222 ' + x(28) + ',200 ' + x(14) + ',186 Z', 46);   // 竖脊肌、斜方肌
      m('M' + x(46) + ',86 C' + x(66) + ',78 ' + x(90) + ',98 ' + x(100) + ',126 C' + x(102) + ',142 ' + x(92) + ',146 ' + x(84) + ',134 C' + x(76) + ',116 ' + x(62) + ',104 ' + x(48) + ',98 C' + x(42) + ',94 ' + x(42) + ',88 ' + x(46) + ',86 Z', 30);   // 胸锁乳突肌
      m('M' + x(4) + ',62 C' + x(20) + ',60 ' + x(38) + ',66 ' + x(48) + ',76 C' + x(44) + ',82 ' + x(22) + ',74 ' + x(4) + ',74 Z', 14);   // 带状肌
      m('M' + x(12) + ',172 C' + x(20) + ',168 ' + x(30) + ',172 ' + x(30) + ',180 C' + x(26) + ',188 ' + x(14) + ',186 ' + x(12) + ',172 Z', 8);   // 颈长肌
      A.solid(I, 'M' + x(33) + ',150 C' + x(40) + ',144 ' + x(50) + ',148 ' + x(50) + ',158 C' + x(48) + ',168 ' + x(36) + ',168 ' + x(32) + ',160 Z', '#a8433f', { ao: 5, rim: 1.2, sw: .9 });   // 甲状腺残端
      A.solid(I, A.ell(+x(86), 158, 11, 8), 'var(--vein)', { ao: 5, rim: 1.4, sw: 1.1 }); S('circle', { cx: x(79), cy: 164, r: 2.4, fill: 'var(--nerve)', stroke: mx('var(--nerve)', 50, DK), 'stroke-width': .7 }, I);
    });
    A.solid(I, 'M88,204 C88,188 100,182 116,182 C132,182 144,188 144,204 C144,218 134,226 116,226 C98,226 88,218 88,204 Z', 'var(--bone)', { ao: 9, rim: 2, sw: 1.2, edge: 'var(--bone-edge)' }); s = ''; for (i = 0; i < 46; i++) { var b = R() * 6.283, z = Math.sqrt(R()) * .84; s += 'M' + (116 + Math.cos(b) * 27 * z).toFixed(1) + ',' + (204 + Math.sin(b) * 21 * z).toFixed(1) + 'h.9 '; } A.line(I, s, mx('var(--bone)', 44, DK), 1.5, .55);
    A.solid(I, 'M100,177 C108,173 124,173 132,177 C134,182 126,185 116,185 C106,185 98,182 100,177 Z', mx(MU, 70, 'var(--muc)'), { ao: 4, rim: 1.2, sw: .9 }); A.line(I, 'M108,179 q4,-2.4 8,0 t8,0', mx(DK, 80, MU), 1.8, .8); return G;
  }
  function dThy(G) {
    var M = {}, g = S('g', null, G), tr = S('ellipse', { cx: 116, cy: 146, rx: 28, ry: 25, fill: 'var(--air)', stroke: 'var(--cart)', 'stroke-width': 6 }), sk; K.text(G, 116, 14, '颈部横断面（上为前）', { size: 12, anchor: 'middle', cls: 't-mut' }); plNeck(g); [56, 176].forEach(function (x) { window.Atlas.solid(g, window.Atlas.ell(x, 156, 9.6, 9.6), 'var(--blood)', { ao: 5, rim: 1.6, sw: 1.4 }); S('circle', { cx: x, cy: 156, r: 5, fill: '#4a0f12', class: 'flat' }, g); }); g.appendChild(tr); var HM = P(g, 'M60,96 C80,62 152,62 172,96 C170,124 142,122 132,120 L100,120 C88,122 62,124 60,96 Z', '#8d1426', '#5f0d18', 2); add(M, 3, HM); add(M, 2, function () { tr.setAttribute('ry', 9); tr.setAttribute('cy', 156); }); sk = P(g, 'M84,42 L96,66 M148,42 L136,66', 'none', C.green, 6); add(M, 'l0', sk); add(M, 'l0', function () { HM.setAttribute('fill-opacity', .15); tr.setAttribute('ry', 26); tr.setAttribute('cy', 146); });
    K.text(G, 246, 40, '血肿压扁气管', { size: 16, bold: true, color: C.red }); add(M, 1, pill(G, 246, 58, '10 小时：出血多在 24 h 内', C.red)); add(M, 5, pill(G, 246, 92, '声音没哑：不是喉返神经', C.green)); var b = S('g', null, G); K.text(b, 246, 152, '床旁剪开缝线', { size: 17, bold: true, color: C.green }); K.text(b, 246, 178, '敞开切口，清出血块', { size: 14.5, bold: true }); K.text(b, 246, 202, '然后才去手术室', { size: 14.5, bold: true }); add(M, 'l0', b); return M;
  }
  function dBreast(G) {
    var M = {}, B = A.breast(G, 6, 4, 1, {}), t = P(G, 'M88,66 l10,-8 l12,4 l12,-6 l4,12 l10,6 l-6,10 l6,12 l-13,4 l-6,11 l-12,-5 l-12,5 l-5,-12 l-11,-6 l7,-11 Z', '#b0596f', '#6f2f45', 2); add(M, 2, t); K.text(G, 250, 34, 'T2：3.5 cm', { size: 16, bold: true, color: C.red }); add(M, 3, pill(G, 250, 50, '酒窝征：Cooper 韧带', C.red)); add(M, 4, pill(G, 250, 84, 'N1：腋淋巴结可推动', C.blue)); add(M, 5, pill(G, 250, 118, '毛刺、簇状钙化：恶性', C.purple)); add(M, 6, pill(G, 250, 152, 'M0：没有转移', C.green)); var g = S('g', null, G); K.text(g, 250, 212, 'T2N1M0 = Ⅱ 期', { size: 18, bold: true, color: C.acc }); add(M, 'dx', g); return M;
  }
  function dUreth(G) {
    var M = {}, V = A.pelvis(G, 0, 0, .7, { full: .9 }), h = P(V.g, 'M112,128 C104,160 110,190 122,196 C150,204 200,208 232,206 C240,180 236,160 226,146 C206,196 150,196 132,140 Z', '#8d1426', 'none', 0, { opacity: .7 }), g = V.seg(.115, .2, 'var(--pan)', 14), x = P(V.g, 'M160,194 L188,208 M188,194 L160,208', 'none', C.red, 6), f = P(V.g, 'M80,146 L110,158', 'none', C.red, 7), H2 = S('g', null, G); H2.appendChild(h); V.g.appendChild(H2); add(M, 6, f); add(M, 5, h); add(M, 5, g); add(M, 5, x); add(M, 5, function () { [V.bl, V.ur, V.pro].forEach(function (e) { e.setAttribute('transform', 'translate(7,-24)'); }); }); K.text(G, 280, 30, '膜部尿道断了', { size: 16, bold: true, color: C.red }); add(M, 3, pill(G, 280, 48, 'BP 80/50：先抗休克', C.red)); add(M, 4, pill(G, 280, 82, '膀胱胀：尿潴留', C.amber)); add(M, 5, pill(G, 280, 116, '前列腺尖浮动', C.purple)); var b = S('g', null, G); K.text(b, 280, 180, '不要反复插导尿管', { size: 14.5, bold: true, color: C.red }); K.text(b, 280, 206, '耻骨上膀胱造瘘', { size: 15.5, bold: true, color: C.green }); add(M, 'l1', b); return M;
  }
  function dRenal(G) {
    var M = {}, U = S('g', { transform: 'translate(212,22) scale(1.7)' }, G), KD = 'M-58,20 C-84,16 -98,42 -96,70 C-95,98 -80,118 -60,112 C-48,108 -46,96 -52,84 C-58,72 -56,60 -50,50 C-44,36 -46,24 -58,20 Z', hm = P(U, 'M-60,8 C-96,2 -112,40 -108,74 C-105,108 -84,130 -58,122', 'none', '#7d1020', 16); P(U, 'M-52,60 C-40,62 -30,56 -20,58', 'none', 'var(--blood)', 5); P(U, 'M-50,78 C-42,88 -38,104 -36,124', 'none', 'var(--fat-edge)', 6); P(U, KD, 'var(--kid)', 'var(--kid-edge)', 1.8); P(U, 'M-50,72 C-58,66 -64,60 -72,58 M-50,78 C-62,82 -66,88 -72,92 M-50,75 H-74', 'none', 'var(--fat-edge)', 5); var ck = P(U, 'M-98,58 L-86,64 L-78,62', 'none', '#3a0508', 5); add(M, 4, hm); add(M, 6, ck); K.text(G, 226, 30, 'Ⅲ 级：深 >1 cm，没漏尿', { size: 15.5, bold: true, color: C.amber }); add(M, 2, pill(G, 226, 48, '肉眼血尿', C.red)); add(M, 3, pill(G, 226, 82, 'P 112，BP 92/60', C.red)); add(M, 5, pill(G, 226, 116, 'Hb 96：在失血', C.purple)); var g = S('g', null, G); K.text(g, 226, 176, '稳住了：绝对卧床 2–4 周', { size: 14.5, bold: true, color: C.green }); K.text(g, 226, 202, '稳不住：手术或栓塞', { size: 14.5, bold: true, color: C.red }); add(M, 'l1', g); return M;
  }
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
  function dBlca(G) {
    var M = {}, g = S('g', null, G), LY = [['黏膜', 58, 14, 'var(--muc)'], ['固有层', 72, 20, 'color-mix(in srgb,var(--fat) 55%,var(--pan))'], ['浅肌层', 92, 24, 'color-mix(in srgb,var(--musc) 78%,var(--pan))'], ['深肌层', 116, 24, 'var(--musc)'], ['膀胱周围', 140, 24, 'color-mix(in srgb,var(--fat) 80%,var(--pan))']]; LY.forEach(function (l, i) { plLayer(g, ['uro', 'sub', 'mus', 'mus', 'fat'][i], 0, l[1], 176, l[2]); K.text(g, 184, l[1] + l[2] / 2 + 5, l[0], { size: 12.5, bold: true }); }); var t = P(G, 'M70,60 C44,52 46,24 68,26 C70,6 104,4 108,24 C132,20 136,52 108,60 C114,96 108,132 92,134 C74,134 66,98 70,60 Z', '#b0596f', '#fff', 1.8); add(M, 3, t); K.text(G, 88, 188, 'T2b：到深肌层', { size: 16, bold: true, anchor: 'middle', color: C.red }); add(M, 1, pill(G, 252, 30, '吸烟、染料：致癌物', C.blue)); add(M, 2, pill(G, 252, 66, '无痛全程血尿', C.red)); add(M, 5, pill(G, 252, 102, '活检：尿路上皮癌', C.purple)); add(M, 6, pill(G, 252, 138, 'MRI：肌层浸润', C.purple)); var b = S('g', null, G); K.text(b, 216, 218, '到了肌层：新辅助 + 切膀胱 + 清扫 + 改道', { size: 14.5, bold: true, anchor: 'middle', color: C.green }); add(M, 'l2', b); return M;
  }

  /* ---------- 病例 ---------- */
  var R = '近年真题', H = '历年题库', Y = '预测（自编题干）';
  var CASES = [
    { id: 'copd', name: '真题：慢阻肺呼酸合并代碱', short: '呼酸合并代碱', group: R, cap: 'PaCO₂ 75、pH 7.24 是失代偿性呼酸；用过利尿剂加低钾低氯、HCO₃⁻ 35，合并代碱', title: '真题｜呼吸性酸中毒合并代谢性碱中毒', src: '2026-01（回忆原题）',
      stem: 'COPD 急性加重患者，[1:合并呼吸衰竭，给予吸氧但未控制氧浓度]；[2:合并心功能不全，使用了利尿药]。近几天[3:嗜睡与烦躁交替]。实验室检查：[4:pH 7.24，PaCO₂ 约 75 mmHg]，[5:HCO₃⁻ 约 35 mmol/L]，[6:K⁺ 3.1 mmol/L]，[7:Cl⁻ 95 mmol/L]，Na⁺ 148 mmol/L。', qs: ['① 有哪些水电解质、酸碱紊乱，诊断和依据（4 分）　② 发生机制（4 分）　③ 治疗原则（2 分）'],
      dx: '失代偿性呼吸性酸中毒合并代谢性碱中毒；低钾血症；低氯血症',
      ev: [['e', 'COPD 加重、呼衰、高浓度吸氧', '通气不足，CO₂ 潴留'], ['e', '用利尿药', '肾丢 K⁺、Cl⁻、H⁺：代碱的来源'], ['c', '嗜睡与烦躁交替', 'CO₂ 潴留致肺性脑病'], ['b', 'pH 7.24，PaCO₂ 75', '失代偿性呼吸性酸中毒'], ['b', 'HCO₃⁻ 35', '升高，结合利尿剂、低钾低氯定为代碱'], ['b', 'K⁺ 3.1 <3.5', '低钾血症'], ['b', 'Cl⁻ 95 <98', '低氯血症']],
      ls: [{ h: '二、发生机制', c: C.blue, items: ['呼酸：气道阻塞、通气不足；高浓度吸氧解除了低氧对呼吸的刺激，CO₂ 更排不出', '代碱：利尿剂抑制 Na⁺、Cl⁻ 重吸收，肾排 K⁺、H⁺ 增多，HCO₃⁻ 重吸收增加', '低钾：K⁺ 出细胞、H⁺ 进细胞，肾排 H⁺ 更多，加重代碱'] }, { h: '三、治疗原则', c: C.green, items: ['治原发病、改善通气：抗感染、解痉、排痰；改低流量控制性吸氧，必要时机械通气', '见尿补钾，补氯化钾、氯化钠，停用或调整利尿剂；不急于用碳酸氢钠；复查血气'] }], draw: dCopd,
      html: ans([['题眼', '“未控制氧浓度”和“用了利尿药”是出题人故意留的两条线，一条通向呼酸，一条通向代碱。'], ['为什么不是单纯慢性呼酸的代偿', ['HCO₃⁻ 35 也落在慢性呼酸的代偿范围内，只凭这个数字不能断定有代碱。', '真正的依据是**利尿剂史 + 低钾 + 低氯**，答题时要把这三条写出来。'.replace(/\*\*/g, '')]], ['血钠 148 怎么写', '第 10 版《外科学》血钠正常值 135–150 mmol/L，148 是正常高限；写“血钠正常高限”即可，不要写成高钠血症。']]) + warn('不要给高浓度氧，不要用呼吸抑制药，不要急着补碱。') },
    { id: 'hyper', name: '真题：高渗转低渗性脱水', short: '高渗转低渗', group: R, cap: '口渴剧烈、血钠 150 是高渗；只输葡萄糖后血钠 122、血压下降，转为低渗', title: '真题｜高渗性脱水补液不当转为低渗', src: '2024-01、2025-01（回忆原题）',
      stem: '男，45 岁，[1:呕吐、腹泻伴发热 4 天]。[2:口渴剧烈，尿少]，查体 BP 110/80 mmHg，[2:烦躁，口唇干裂]。[3:血清钠 150 mmol/L]，尿钠 25 mmol/L。[4:单给 5% 葡萄糖注射液静滴]后病情加重：[5:面容憔悴、嗜睡，浅表静脉萎陷，脉搏加快，血压下降]。复查[6:血清钠 122 mmol/L]，尿钠 8 mmol/L。', qs: ['① 治疗前后的脱水类型和依据　② 治疗前的原因和机制　③ 加重的原因　④ 现在的补液原则'],
      dx: '治疗前：高渗性脱水；治疗后：低渗性脱水（血容量不足、休克）',
      ev: [['e', '吐泻伴发热 4 天', '失水多于失钠'], ['c', '剧烈口渴、烦躁、口唇干裂、尿少', '细胞内脱水，高渗的标志'], ['b', '血钠 150', '达高渗界值，支持高渗性脱水'], ['e', '只输 5% 葡萄糖', '补了水没补钠'], ['c', '静脉萎陷、脉快、血压下降、嗜睡', '循环血量不足，脑细胞水肿'], ['b', '血钠 122，尿钠 8', '低渗性脱水（中度缺钠）']],
      ls: [{ h: '二、治疗前的原因和机制', c: C.blue, items: ['摄水不足；发热蒸发加吐泻丢失，失水多于失钠', '细胞外液渗透压升高，水由细胞内移向细胞外'] }, { h: '三、加重的原因', c: C.red, items: ['葡萄糖代谢后等于只补水，细胞外液被稀释成低渗', '水移入细胞：脑细胞水肿；细胞外液更少：血压下降'] }, { h: '四、现在怎么补', c: C.green, items: ['先补含盐溶液扩容、纠正休克，必要时用高渗盐水，每小时 ≤100–150 ml', '需钠量 =（142 − 122）× 体重 × 0.6，分次补，复查血钠再调整；见尿补钾'] }], draw: dHyper,
      html: ans([['题眼', '“单给予 5% 葡萄糖”：补了水，没补钠。'], ['150 算不算高渗', '有人说正常值上限是 150，不算高渗。教材定义是超过 150，这个数字正好卡线，但剧烈口渴、烦躁、口唇干裂都是细胞内脱水的表现，后来的演变也能印证，应答高渗性脱水，并把依据写全。'], ['女性怎么算', '系数改成 0.5。']]) + warn('高渗盐水不能快推：血钠上升过快会引起脑桥脱髓鞘。') },
    { id: 'stone', name: '真题：右输尿管结石', short: '输尿管结石', group: R, cap: '腰腹绞痛向会阴放射 + 镜下血尿 + 右肾积水 → 右输尿管下段结石', title: '真题｜右侧输尿管结石伴右肾积水', src: '2025-01（回忆原题）',
      stem: '男，30 岁，[1:突发右侧腰腹部剧烈绞痛 2 小时，向会阴部放射，伴恶心、呕吐]，[2:尿频、尿急]，无发热。查体：T 36.8℃，[4:腹软，右下腹深压痛，无反跳痛]，[3:右侧脊肋角压痛、叩击痛明显]。尿常规：[5:RBC 30–50 个/HP]，WBC 0–2 个/HP。B 超：[6:右侧输尿管上段扩张、右肾轻度积水，输尿管下段见强回声光团]。', qs: ['① 诊断　② 诊断依据　③ 进一步检查　④ 治疗原则'],
      dx: '右侧输尿管结石（下段），右肾轻度积水',
      ev: [['e', '突发绞痛，向会阴放射，恶心呕吐', '典型肾绞痛'], ['c', '尿频、尿急', '结石靠近膀胱壁段'], ['c', '右脊肋角叩击痛', '右肾积水、包膜牵张'], ['c', '腹软、无反跳痛、无发热', '不支持急性阑尾炎'], ['b', '尿红细胞 30–50/HP，白细胞不高', '镜下血尿，无感染'], ['b', '强回声光团，上方扩张', '结石梗阻']],
      ls: [{ h: '二、鉴别诊断', c: C.amber, items: ['急性阑尾炎：转移性右下腹痛，反跳痛，发热', '急性胆囊炎、肾盂肾炎；女性要排除异位妊娠、卵巢囊肿扭转'] }, { h: '三、进一步检查', c: C.blue, items: ['泌尿系平扫 CT 或 KUB、IVU：结石大小、部位、梗阻和肾功能', '肾功能、血钙、尿酸、电解质；有感染迹象做尿培养'] }, { h: '四、治疗原则', c: C.green, items: ['解痉镇痛：双氯芬酸钠、哌替啶、黄体酮等', '结石 <0.6 cm、光滑、下方通畅：多饮水、药物排石', '较大或排不出：下段首选输尿管镜碎石取石；去除病因，预防复发'] }], draw: dStone,
      html: ans([['题眼', '绞痛 + 向会阴放射 + 镜下血尿，三样凑齐就是输尿管结石。'], ['部位怎么写', '有尿频尿急，B 超又在下段看到光团，写“下段”；只写“输尿管结石”会丢分。'], ['出现什么要马上引流', '发热寒战（感染）、孤立肾或双侧梗阻无尿、镇痛无效。']]) + warn('右下腹压痛容易误写成阑尾炎。没有反跳痛和发热，尿里又全是红细胞，就不是。') },
    { id: 'tension', name: '题库：张力性气胸', short: '张力性气胸', group: H, cap: '皮下气肿 + 鼓音 + 呼吸音消失 → 张力性气胸；先穿刺减压，再拍片', title: '题库｜右侧张力性气胸合并肋骨骨折', src: '历年高频（2027 头号候选）',
      stem: '男，25 岁，[1:高处坠落致胸部外伤 30 分钟]，[2:呼吸困难、胸痛明显]。查体：神志清，[2:烦躁不安，口唇发绀]，[3:右侧胸壁可见皮下气肿]，[4:右侧呼吸音消失，叩诊鼓音]，[5:可触及骨摩擦音]，[6:BP 100/60 mmHg，P 120 次/分]。', qs: ['① 诊断及依据　② 鉴别诊断　③ 进一步检查　④ 治疗原则'],
      dx: '右侧张力性气胸；右侧肋骨骨折',
      ev: [['e', '高处坠落，胸部外伤', '钝性胸部损伤'], ['c', '呼吸困难、烦躁、发绀', '严重缺氧'], ['c', '皮下气肿', '胸膜腔高压气体进入胸壁'], ['c', '右侧鼓音、呼吸音消失', '右胸大量积气，肺萎陷'], ['c', '骨摩擦音', '肋骨骨折的确诊体征'], ['c', '血压偏低、心率快', '回心血量减少，休克倾向']],
      ls: [{ h: '二、鉴别诊断', c: C.amber, items: ['闭合性气胸、开放性气胸（有吸吮样伤口）、血胸（浊音）、心脏压塞'] }, { h: '三、进一步检查（先减压，平稳后再做）', c: C.blue, items: ['胸片或胸部 CT；血常规、血气分析、血型和交叉配血'] }, { h: '四、治疗原则', c: C.green, items: ['立即于右锁骨中线第 2 肋间粗针头穿刺减压，外接单向活瓣', '胸腔闭式引流，可加负压；漏气停止 24 小时、肺复张后拔管', '持续漏气、肺不复张：开胸或胸腔镜探查', '肋骨骨折：有效镇痛、胸带固定、鼓励咳痰；吸氧、补液、抗生素'] }], draw: dTension,
      html: ans([['题眼', '皮下气肿加休克倾向。闭合性气胸一般没有这两样。'], ['得分句', '“迅速用粗针头穿刺胸膜腔减压”要写在所有检查之前。'], ['如果题干改成', ['胸壁有伤口、能听到气体进出声：开放性气胸，先在呼气末封闭伤口。', '伤侧浊音、血红蛋白下降：血胸，看是不是进行性。', '多根多处骨折、反常呼吸：加写连枷胸。']]]) + warn('把“胸片”写在第一步，会被扣掉急救分。') },
    { id: 'mix', name: '题库：代酸合并呼碱', short: '代酸合并呼碱', group: H, cap: 'HCO₃⁻ 低 + PaCO₂ 低 + pH 偏碱 → 代酸合并呼碱', title: '题库｜代谢性酸中毒合并呼吸性碱中毒', src: '历年高频（回忆原题）',
      stem: '女，30 岁，[1:反复呕吐、腹泻 3 天]，头晕、乏力、[2:呼吸深快]。查体：T 37.8℃，[3:BP 95/60 mmHg]，[2:R 28 次/分]，口唇樱红。血气：[4:pH 7.48]，[5:PaCO₂ 28 mmHg]，[6:HCO₃⁻ 18 mmol/L]，[7:K⁺ 3.0 mmol/L]。', qs: ['① 诊断及依据　② 常见于哪些疾病　③ 治疗原则'],
      dx: '代谢性酸中毒合并呼吸性碱中毒；低钾血症',
      ev: [['e', '呕吐、腹泻 3 天', '丢失碱性消化液和钾'], ['c', '呼吸深快，28 次/分', '通气过度'], ['c', '血压偏低', '血容量不足'], ['b', 'pH 7.48', '偏碱，不能用单纯代酸解释'], ['b', 'PaCO₂ 28 <35', '呼吸性碱中毒'], ['b', 'HCO₃⁻ 18 <22', '代谢性酸中毒'], ['b', 'K⁺ 3.0', '低钾血症']],
      ls: [{ h: '二、常见疾病', c: C.blue, items: ['感染性休克、脓毒症；ARDS；严重肝病；水杨酸中毒；糖尿病酮症酸中毒伴过度通气'] }, { h: '三、治疗原则', c: C.green, items: ['治原发病，补液恢复血容量，轻度代酸多可自行纠正', '不急于补碱：pH 已偏碱，补了加重碱中毒', '减少过度通气：镇静、退热、调整呼吸机参数', '见尿补钾：浓度 ≤40 mmol/L，速度 ≤20 mmol/h', '动态复查血气和电解质'] }], draw: dMix,
      html: ans([['题眼', '两个指标都低，pH 却高：单纯代酸的呼吸代偿最多把 pH 拉回接近正常，不会到 7.48。'], ['两步判断法', ['先看 pH：7.48，偏碱。', '再看谁能解释偏碱：PaCO₂ 低是呼碱；剩下的 HCO₃⁻ 低就是另一个，代酸。']], ['也可能是单纯呼碱的代偿吗', '急性呼碱时 PaCO₂ 每降 10，HCO₃⁻ 约降 2（慢性约 4–5）。从 40 降到 28，急性预计约 21.6，实测 18，加上腹泻史，考虑合并代酸。这个系数是病理生理学的内容，外科学教材没有列。']]) + warn('看到呼吸深快就只写代酸，会漏掉呼碱。') },
    { id: 'edh', name: '预测：硬膜外血肿合并脑疝', short: '硬膜外血肿', group: Y, cap: '中间清醒期 + 患侧瞳孔散大 + 对侧偏瘫 + CT 梭形 → 硬膜外血肿并小脑幕切迹疝', title: '预测｜急性硬脑膜外血肿、小脑幕切迹疝', src: '自编题干，按 p186–195 核对',
      stem: '男，28 岁，[1:车祸致左颞部着地 3 小时]。[2:伤后昏迷约 10 分钟后清醒，1 小时前再次昏迷]，[3:昏迷前剧烈头痛、喷射性呕吐]。查体：[4:BP 160/95 mmHg，P 56 次/分，R 12 次/分]，[5:GCS 7 分]；[6:左瞳 5 mm、光反射消失，右瞳 2.5 mm]；[7:右侧肢体偏瘫]。CT：[8:左颞部内板下双凸镜形高密度影，约 40 ml，中线右移]。', qs: ['① 诊断及依据　② 鉴别诊断　③ 治疗原则'],
      dx: '急性左颞部硬脑膜外血肿；左侧小脑幕切迹疝（重型颅脑损伤）',
      ev: [['e', '左颞部着地', '颞骨骨折易伤脑膜中动脉'], ['e', '昏迷 → 清醒 → 再昏迷', '中间清醒期，硬膜外血肿的典型表现'], ['c', '剧烈头痛、喷射性呕吐', '颅内压增高'], ['c', '血压高、脉慢、呼吸慢', '库欣反应'], ['c', 'GCS 7 分', '重型（3–8 分）'], ['c', '左瞳散大、光反射消失', '左动眼神经受压'], ['c', '右侧偏瘫', '左大脑脚受压'], ['b', '双凸镜形高密度，40 ml', '硬膜外血肿，超过手术线']],
      ls: [{ h: '二、鉴别诊断', c: C.amber, items: ['急性硬膜下血肿：多持续昏迷，CT 新月形', '脑内血肿、脑挫裂伤：CT 高密度在脑实质内'] }, { h: '三、治疗原则', c: C.green, items: ['保持气道、给氧，必要时插管；快速静滴 20% 甘露醇 250 ml 降颅压', '急诊开颅清除血肿，止住脑膜中动脉，必要时去骨瓣减压', '指征：幕上 >30 ml，颞区 >20 ml，幕下 >10 ml', '术后监护意识、瞳孔、生命体征，复查 CT；防感染、防癫痫'] }], draw: dEdh,
      html: ans([['题眼', '“中间清醒期”四个字，加上 CT 的梭形影。'], ['瞳孔和偏瘫', '瞳孔散大在血肿同侧，偏瘫在对侧。'], ['追问：为什么禁腰穿', '颅内压已很高，放脑脊液会加重脑疝。']]) + warn('已经脑疝时，术前检查越少越好，边脱水边送手术室。') },
    { id: 'burn', name: '预测：大面积烧伤', short: '大面积烧伤', group: Y, cap: '面积 9+18+13=40%；60×40×1.5+2000=5600 ml，前 8 小时补失液量 1800 ml', title: '预测｜烧伤面积、深度与补液计算', src: '自编题干，按 p72–79 核对',
      stem: '男，30 岁，体重 60 kg，[1:密闭房间内火焰烧伤 2 小时]。[2:头面颈部、双上肢布满大水疱，基底红润，剧痛]；[3:躯干前面焦黄，皮革样，无痛觉]。[4:声音嘶哑，鼻毛烧焦]。[5:烦躁、口渴，P 124 次/分，BP 88/60 mmHg，尿少]。', qs: ['① 诊断（面积、深度）及依据　② 第 1 个 24 小时补液方案　③ 其他治疗'],
      dx: '热力烧伤 40%（浅Ⅱ度 27%，Ⅲ度 13%），重度；吸入性损伤；低血容量性休克',
      ev: [['e', '密闭空间火焰烧伤', '易合并吸入性损伤'], ['c', '头面颈 9%、双上肢 18%：大水疱、剧痛', '浅Ⅱ度 27%'], ['c', '躯干前 13%：焦痂、无痛觉', 'Ⅲ度 13%'], ['c', '声嘶、鼻毛烧焦', '吸入性损伤'], ['c', '烦躁、脉快、血压低、尿少', '烧伤休克']],
      ls: [{ h: '二、补液方案（第 1 个 24 小时）', c: C.blue, items: ['失液量：60 × 40 × 1.5 = 3600 ml，晶体 2400，胶体 1200', '基础水分 5% 葡萄糖 2000 ml，总量 5600 ml', '失液量前 8 小时输 1800 ml，后 16 小时输 1800 ml，从受伤时算', '看尿量调整：成人 0.5–1.0 ml/(kg·h)，即 30–60 ml/h'] }, { h: '三、其他治疗', c: C.green, items: ['保持气道：吸入性损伤尽早气管插管或切开，给氧', '创面：冷疗、清创；Ⅲ度早期切（削）痂植皮，环形焦痂切开减张', '破伤风抗毒素，合理用抗生素，营养支持，防治脏器并发症'] }], draw: dBurn,
      html: ans([['题眼', '面积和深度要分部位算，写成“总面积（浅Ⅱ x%，Ⅲ x%）”。'], ['严重程度', '总面积 31%–50%，或Ⅲ度 11%–20%，或合并休克、吸入性损伤：重度。'], ['第 2 个 24 小时', '失液量减半（1800 ml），基础水分仍 2000 ml。'], ['换成小儿', '头颈 9 +（12 − 年龄），双下肢 46 −（12 − 年龄）；2 岁以下系数 2.0，2 岁以上 1.75。']]) + warn('Ⅰ度不计入面积；前 8 小时从受伤那一刻算，病人伤后 2 小时才来，只剩 6 小时。') },
    { id: 'bph', name: '预测：前列腺增生急性尿潴留', short: '急性尿潴留', group: Y, cap: '老年男性进行性排尿困难 + 饮酒后尿不出 → 前列腺增生并急性尿潴留；先导尿', title: '预测｜良性前列腺增生、急性尿潴留', src: '自编题干，按 p553–557 核对',
      stem: '男，70 岁，[1:尿频、夜尿增多、进行性排尿困难 3 年]，[2:饮酒后不能排尿 10 小时]。查体：[3:耻骨上膨隆，压痛，叩诊浊音]；[4:直肠指诊：前列腺明显增大，表面光滑，质韧，中央沟消失]。[5:PSA 2.8 ng/ml]。超声：[6:前列腺约 45 ml，双肾无积水]。', qs: ['① 诊断及依据　② 鉴别诊断　③ 进一步检查　④ 治疗原则'],
      dx: '良性前列腺增生；急性尿潴留',
      ev: [['e', '70 岁，尿频、进行性排尿困难', '前列腺增生的典型病史'], ['e', '饮酒后突然不能排尿', '前列腺充血水肿，急性尿潴留'], ['c', '耻骨上膨隆、浊音', '膀胱充盈'], ['c', '前列腺大、光滑、质韧、中央沟消失', '增生，不像癌'], ['b', 'PSA 2.8，在 0–4 内', '不支持前列腺癌'], ['b', '超声 45 ml，肾无积水', '定手术方式；上尿路未受累']],
      ls: [{ h: '二、鉴别诊断', c: C.amber, items: ['前列腺癌：硬结节、PSA 高；膀胱颈挛缩：40–50 岁，前列腺不大', '尿道狭窄：外伤、感染史；神经源性膀胱：神经体征，“圣诞树”形'] }, { h: '三、进一步检查', c: C.blue, items: ['残余尿、尿流率、IPSS；尿常规、肾功能；必要时尿流动力学'] }, { h: '四、治疗原则', c: C.green, items: ['立即导尿并留置；插不进则耻骨上膀胱穿刺造瘘', '药物：α₁ 受体拮抗剂加 5α 还原酶抑制剂', '手术：≤80 ml 首选经尿道前列腺切除术（TURP），>80 ml 首选剜除', '手术指征：反复尿潴留、血尿、感染，膀胱结石，上尿路积水，合并疝痔'] }], draw: dBph,
      html: ans([['题眼', '“进行性排尿困难”定病因，“饮酒后不能排尿”定急症。'], ['先后顺序', '先解除尿潴留，再谈前列腺怎么治。'], ['放尿', '背诵包写“每次放 200–300 ml、间断放尿”，第 10 版教材没有这句，是护理常规，写上不扣分。']]) + warn('PSA 要在指诊、导尿之前抽，否则会偏高（p555）；已经导过尿的，临床上一般过 2 周左右再查，教材没有写具体时间。') },
    { id: 'thy', name: '预测：甲亢术后窒息', short: '甲亢术后窒息', group: Y, cap: '术后 24 小时内颈部肿胀 + 呼吸困难 → 血肿压迫气管；床旁拆线', title: '预测｜甲状腺术后出血压迫气管', src: '自编题干，按 p236 核对',
      stem: '女，38 岁，[1:原发性甲亢行双侧甲状腺次全切除术后 10 小时]，[2:突发进行性呼吸困难，烦躁、发绀]。查体：[3:颈部肿胀，切口渗出鲜血]，[4:P 118 次/分，R 32 次/分，T 37.4℃]，[5:发音正常]。', qs: ['① 诊断及依据　② 立即怎么处理　③ 呼吸困难还有哪些原因　④ 甲状腺危象怎么防治'],
      dx: '甲状腺术后切口内出血、血肿压迫气管',
      ev: [['e', '甲状腺术后 10 小时', '出血多在术后 24 小时内'], ['c', '进行性呼吸困难、发绀', '气道受压'], ['c', '颈部肿胀、切口渗血', '切口内血肿'], ['c', '脉快、呼吸快、体温不高', '缺氧；不像甲状腺危象'], ['c', '发音正常', '不支持双侧喉返神经损伤']],
      ls: [{ h: '二、立即处理', c: C.red, items: ['床旁剪开缝线，敞开切口，清除血肿，解除气管压迫', '仍不缓解：气管插管或气管切开；好转后送手术室止血'] }, { h: '三、其他原因', c: C.amber, items: ['喉头水肿；气管塌陷（长期受压软化）；双侧喉返神经损伤'] }, { h: '四、甲状腺危象', c: C.purple, items: ['术后 12–36 小时：>39 ℃，脉 >120，大汗、谵妄、呕吐、水泻', '预防：充分术前准备（抗甲状腺药、碘剂、β 受体拮抗剂）', '治疗：丙硫氧嘧啶、碘剂、普萘洛尔、氢化可的松，镇静、降温、给氧、补液'] }], draw: dThy,
      html: ans([['题眼', '颈部肿胀加切口渗血，时间在 24 小时内。'], ['五大并发症', '呼吸困难和窒息、喉返神经损伤、喉上神经损伤、甲状旁腺功能减退、甲状腺危象（2025.01 简答）。'], ['题干改成这样就是另一个病', ['术后 20 小时高热 40 ℃、脉 140、大汗谵妄：甲状腺危象。', '术后第 2 天口周麻木、手足抽搐：甲状旁腺损伤，10% 葡萄糖酸钙静推。']]]) + warn('不要写“送手术室探查”当第一步，病人撑不到。') },
    { id: 'breast', name: '预测：乳腺癌', short: '乳腺癌', group: Y, cap: '无痛硬块 + 酒窝征 + 腋淋巴结 + 毛刺钙化 → 乳腺癌 T2N1M0，Ⅱ期', title: '预测｜左乳腺癌分期与综合治疗', src: '自编题干，按 p249–252 核对',
      stem: '女，52 岁，[1:发现左乳无痛性肿块 3 个月]。查体：[2:左乳外上象限 3.5 cm 肿块，质硬，表面不光滑，边界不清，不易推动]，[3:表面皮肤凹陷呈酒窝状]；[4:左腋窝 2 枚肿大淋巴结，质硬，可推动]。钼靶：[5:毛刺状高密度肿块伴簇状细小钙化]。胸部 CT、骨扫描：[6:未见转移]。', qs: ['① 诊断、分期及依据　② 鉴别诊断　③ 确诊检查　④ 治疗原则'],
      dx: '左侧乳腺癌，T2N1M0，Ⅱ期',
      ev: [['e', '52 岁，无痛性肿块', '乳腺癌最早的表现'], ['c', '3.5 cm，质硬、界不清、固定', '恶性体征；>2、≤5 cm 为 T2'], ['c', '酒窝征', '累及 Cooper 韧带'], ['c', '同侧腋淋巴结可推动', 'N1'], ['b', '毛刺、簇状钙化', '恶性征象'], ['b', '无远处转移', 'M0']],
      ls: [{ h: '二、鉴别诊断', c: C.amber, items: ['纤维腺瘤：年轻，光滑、活动；囊性增生病：周期性胀痛', '乳腺结核、非哺乳期乳腺炎'] }, { h: '三、确诊检查', c: C.blue, items: ['空芯针穿刺活检取病理，查 ER、PR、HER2、Ki-67', '乳腺超声、MRI 评估范围；肝脏超声'] }, { h: '四、治疗原则：手术为主的综合治疗', c: C.green, items: ['手术：改良根治术，或保乳手术；腋窝阳性清扫Ⅰ、Ⅱ组淋巴结', '化疗：腋淋巴结转移，蒽环类联合紫杉类；可先新辅助化疗', '放疗：保乳后必做；全切后 ≥5 cm 或淋巴结 ≥4 个等', 'ER/PR 阳性：内分泌治疗；HER2 阳性：曲妥珠单抗、帕妥珠单抗'] }], draw: dBreast,
      html: ans([['题眼', '分期三步：量肿块（T）、摸腋窝（N）、查远处（M）。'], ['酒窝征算不算 T4', '不算。T4 是侵犯皮肤或胸壁（溃疡、卫星结节等）和炎性乳腺癌；酒窝征只是韧带牵拉。'], ['口诀', 'T1 ≤2，T2 ≤5，T3 >5，T4 看皮肤胸壁。']]) + warn('疑乳腺癌不做切取活检；首选空芯针穿刺，或整块切除送检。') },
    { id: 'ureth', name: '预测：骨盆骨折后尿道断裂', short: '后尿道断裂', group: Y, cap: '骨盆骨折 + 尿潴留 + 前列腺尖浮动 → 后尿道断裂；先抗休克，再造瘘', title: '预测｜骨盆骨折合并后尿道断裂', src: '自编题干，按 p534–535 核对',
      stem: '男，32 岁，[1:重物砸伤骨盆 2 小时]，[2:下腹胀痛，不能排尿]。查体：[3:面色苍白，P 126 次/分，BP 80/50 mmHg]；[4:耻骨上膨隆、压痛，尿道口有少量血]；[5:直肠指诊：直肠前方柔软、压痛，前列腺尖端浮动，指套无血]。X 线：[6:双侧耻骨支骨折]。', qs: ['① 诊断及依据　② 紧急处理　③ 后续治疗'],
      dx: '骨盆骨折；后尿道（膜部）断裂，急性尿潴留；失血性休克',
      ev: [['e', '重物砸伤骨盆', '骨盆骨折易撕断膜部尿道'], ['c', '不能排尿、下腹胀痛', '尿道连续性中断'], ['c', '苍白，P 126，BP 80/50', '失血性休克'], ['c', '耻骨上膨隆，尿道口少量血', '尿潴留；后尿道伤出血少'], ['c', '前列腺尖浮动、直肠前血肿', '后尿道断裂；指套无血，直肠未伤'], ['b', '耻骨支骨折', '骨盆骨折']],
      ls: [{ h: '二、紧急处理', c: C.red, items: ['平卧，勿随意搬动；快速补液、输血，固定骨盆，抗休克', '伤情重，不宜导尿；行耻骨上高位膀胱穿刺造瘘引流尿液', '抗生素防感染；查血常规、血型、骨盆和腹部 CT，排除膀胱、直肠伤'] }, { h: '三、后续治疗', c: C.green, items: ['病情允许：部分病人可早期行尿道会师复位术', '否则 3 个月后行尿道瘢痕切除、端端吻合', '拔管后定期尿道扩张，防治尿道狭窄'] }], draw: dUreth,
      html: ans([['题眼', '骨盆骨折 + 尿不出 + 前列腺浮动。'], ['和膀胱破裂怎么分', '膀胱破裂多有血尿，导尿只引出少量血尿，注水试验进出量不等；本例膀胱胀满，说明膀胱是完整的。'], ['题干换成骑跨伤', '前尿道球部损伤：尿道口滴血、会阴蝶形血肿；试插导尿管一次，断裂则经会阴端端吻合。']]) + warn('反复插导尿管会把部分断裂变成完全断裂，还会带入感染。') },
    { id: 'renal', name: '预测：肾裂伤', short: '肾裂伤', group: Y, cap: '腰部外伤 + 肉眼血尿 + 腰部包块 → 肾裂伤；增强 CT 定级，稳定者保守', title: '预测｜右肾裂伤的分级与处理', src: '自编题干，按 p527–530 核对',
      stem: '男，26 岁，[1:右腰部被撞伤 3 小时]，[2:右腰痛，全程肉眼血尿]。查体：[3:P 112 次/分，BP 92/60 mmHg]，[4:右腰部肿胀、触痛，可触及包块]。[5:Hb 96 g/L]。补液后 BP 112/70 mmHg。增强 CT：[6:右肾实质裂伤深约 2 cm，肾周血肿，未见造影剂外渗，左肾正常]。', qs: ['① 诊断及依据　② 治疗方案　③ 什么情况要手术'],
      dx: '右肾裂伤（Ⅲ级），肾周血肿；失血性休克代偿期',
      ev: [['e', '右腰部撞伤', '闭合性肾损伤'], ['c', '腰痛、全程肉眼血尿', '肾损伤的主要表现'], ['c', '脉快、血压偏低，补液后回升', '失血，对复苏有反应'], ['c', '腰部包块、触痛', '肾周血肿'], ['b', 'Hb 96', '失血'], ['b', '裂伤 2 cm，无尿外渗', '>1 cm、未及集合系统：Ⅲ级']],
      ls: [{ h: '二、治疗（血流动力学已稳定，先保守）', c: C.green, items: ['绝对卧床 2–4 周，血尿消失后才下床；2–3 个月内不做重体力活动', '补液、必要时输血，保持足够尿量；抗生素、镇痛、止血药', '定时看生命体征、尿色、腰部包块，复查血红蛋白和 CT'] }, { h: '三、手术或栓塞的指征', c: C.red, items: ['血流动力学不稳定；扩大或搏动性血肿', '疑似肾血管蒂撕脱；肾盂输尿管连接部破裂', '方法：肾修补、部分切除、选择性栓塞；肾切除前确认对侧肾功能'] }], draw: dRenal,
      html: ans([['题眼', '增强 CT 的两句话：裂多深、漏没漏造影剂。'], ['分级线', 'Ⅱ级 ≤1 cm；Ⅲ级 >1 cm；一有尿外渗就是Ⅳ级。'], ['追问：血尿不多能排除重伤吗', '不能。肾蒂断裂时可以没有血尿。']]) + warn('病人还在休克时不要搬去做 CT，边抗休克边做床旁超声。') },
    { id: 'blca', name: '预测：膀胱癌', short: '膀胱癌', group: Y, cap: '老年吸烟男性无痛全程血尿 → 膀胱癌；MRI 到肌层，根治性膀胱切除', title: '预测｜膀胱尿路上皮癌（肌层浸润性）', src: '自编题干，按 p568–572 核对',
      stem: '男，62 岁，[1:吸烟 40 年，染料厂退休工人]。[2:间歇性无痛全程肉眼血尿 3 个月]，可自行停止。超声：[3:膀胱右侧壁 2.5 cm 菜花样肿物]，[4:双肾、输尿管无积水]。膀胱镜活检：[5:高级别尿路上皮癌]。MRI：[6:肿瘤侵及深肌层，盆腔淋巴结不大]，胸部 CT 未见转移。', qs: ['① 诊断、分期及依据　② 鉴别诊断　③ 治疗原则'],
      dx: '膀胱尿路上皮癌（高级别），T2bN0M0，肌层浸润性',
      ev: [['e', '长期吸烟，接触染料', '吸烟、芳香胺是主要危险因素'], ['e', '间歇、无痛、全程肉眼血尿', '膀胱癌最常见的首发症状'], ['b', '膀胱内菜花样肿物', '占位性病变'], ['b', '上尿路无积水', '输尿管口未受累'], ['b', '病理：高级别尿路上皮癌', '确诊依据'], ['b', '侵及深肌层、无淋巴结和远处转移', 'T2bN0M0']],
      ls: [{ h: '二、鉴别诊断', c: C.amber, items: ['肾癌、肾盂癌、输尿管癌：CTU；膀胱结石：排尿中断、疼痛', '肾结核：膀胱刺激症状在先，终末血尿；前列腺增生出血'] }, { h: '三、治疗原则', c: C.green, items: ['术前新辅助治疗：含铂化疗（吉西他滨 + 顺铂）', '根治性膀胱切除 + 盆腔淋巴结清扫，男性连前列腺、精囊', '尿流改道：原位新膀胱、回肠通道、输尿管皮肤造口', '不愿或不能切膀胱：保膀胱综合治疗；术后按病理辅助治疗，定期复查'] }], draw: dBlca,
      html: ans([['题眼', '有没有到肌层。'], ['如果 MRI 和病理是 Ta、T1', '经尿道膀胱肿瘤切除术（TURBT），24 小时内灌注化疗，中高危再用卡介苗，3 个月复查膀胱镜。'], ['确诊方法', '膀胱镜加活检（2025.01 原题）。']]) + warn('血尿自己停了不代表好转，这是延误诊断最常见的原因。') }
  ];
  CASES.forEach(function (c) { c.html = '<h2>' + c.title.replace(/^.*｜/, '') + '</h2><p class="en">' + c.src + '</p>' + c.html; });

  var TABLE = '<h2>病例大题一表过</h2><div class="tw"><table><tr><th>病</th><th>题眼</th><th>确诊或分级</th><th>第一步</th></tr>' + [['呼酸合并代碱', '高浓度吸氧 + 利尿剂', '血气 + 电解质', '低流量吸氧、改善通气'], ['高渗转低渗', '只输 5% 葡萄糖', '血钠 150 → 122', '含盐液扩容'], ['输尿管结石', '绞痛向会阴放射 + 血尿', '超声、平扫 CT', '解痉镇痛'], ['张力性气胸', '皮下气肿 + 鼓音', '临床诊断', '第 2 肋间穿刺减压'], ['代酸合并呼碱', '两个都低，pH 偏碱', '血气', '治原发病，不急补碱'], ['硬膜外血肿', '中间清醒期 + 梭形影', '头颅 CT', '甘露醇 + 急诊开颅'], ['大面积烧伤', '分部位算面积', '九分法、三度四分法', '气道 + 补液'], ['前列腺增生尿潴留', '进行性排尿困难 + 饮酒', '指诊、超声、PSA', '导尿'], ['甲亢术后窒息', '24 小时内颈部肿胀', '临床诊断', '床旁拆线'], ['乳腺癌', '无痛硬块 + 酒窝征', '空芯针活检', '手术为主综合治疗'], ['后尿道断裂', '骨盆骨折 + 前列腺浮动', '指诊、尿道造影', '抗休克 + 膀胱造瘘'], ['肾裂伤', '腰部外伤 + 血尿 + 包块', '增强 CT', '抗休克，稳定则卧床'], ['膀胱癌', '无痛全程血尿', '膀胱镜活检', '看肌层定手术']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('') + '</table></div><div class="box tip"><b class="t">答题模板</b>诊断写全（主病 + 并发症 + 分期）→ 依据按病史、体征、检查分三行 → 鉴别 3 个 → 检查 → 治疗先急救后病因。</div>';

  var QUIZ = [
    { q: 'COPD 病人用利尿剂后，pH 7.24、PaCO₂ 75、HCO₃⁻ 35、K⁺ 3.1、Cl⁻ 95，诊断为', o: ['单纯呼吸性酸中毒', '呼酸合并代酸', '呼酸合并代碱', '代碱合并呼碱'], a: 2, why: '利尿剂史加低钾低氯是代碱的依据。', id: 'copd' },
    { q: '慢阻肺急性加重、PaCO₂ 75 mmHg 的病人，吸氧方式应为', o: ['高流量面罩吸氧', '低流量控制性吸氧', '高压氧', '停止吸氧'], a: 1, why: '高浓度吸氧会去掉低氧对呼吸的刺激。', id: 'copd' },
    { q: '高渗性脱水病人只输 5% 葡萄糖后血钠 122、血压下降，应首先', o: ['继续输 5% 葡萄糖', '输含盐溶液扩容', '用呋塞米', '限制补液'], a: 1, why: '已转为低渗性脱水并血容量不足。', id: 'hyper' },
    { q: '右腰腹绞痛向会阴放射、尿频尿急，结石最可能在', o: ['肾盏', '肾盂输尿管连接处', '输尿管下段', '后尿道'], a: 2, why: '靠近膀胱壁段时出现膀胱刺激症状。', id: 'stone' },
    { q: '张力性气胸的第一步处理是', o: ['拍胸片', '粗针头穿刺减压', '开胸探查', '抗生素'], a: 1, why: '不等检查。', id: 'tension' },
    { q: 'pH 7.48、PaCO₂ 28、HCO₃⁻ 18，伴腹泻，诊断为', o: ['单纯代酸', '单纯呼碱', '代酸合并呼碱', '呼酸合并代碱'], a: 2, why: '两者都低而 pH 偏碱。', id: 'mix' },
    { q: '左侧硬膜外血肿并小脑幕切迹疝，体征应为', o: ['左瞳散大、左侧偏瘫', '左瞳散大、右侧偏瘫', '右瞳散大、左侧偏瘫', '双瞳缩小'], a: 1, why: '瞳孔看同侧，肢体看对侧。', id: 'edh' },
    { q: '60 kg、Ⅱ–Ⅲ度烧伤 40%，伤后前 8 小时应补失液量', o: ['1200 ml', '1800 ml', '2800 ml', '3600 ml'], a: 1, why: '3600 的一半。', id: 'burn' },
    { q: '前列腺约 45 ml、反复尿潴留，手术首选', o: ['开放摘除', '经尿道前列腺切除术', '膀胱造瘘', '经尿道切开'], a: 1, why: '≤80 ml 的标准术式。', id: 'bph' },
    { q: '甲状腺术后 10 小时颈部肿胀、呼吸困难，第一步', o: ['吸氧观察', '送手术室', '床旁拆线清除血肿', '静推葡萄糖酸钙'], a: 2, why: '血肿压迫气管。', id: 'thy' },
    { q: '乳房肿块 3.5 cm，同侧腋淋巴结可推动，无远处转移，分期为', o: ['Ⅰ期', 'Ⅱ期', 'Ⅲ期', 'Ⅳ期'], a: 1, why: 'T2N1M0。', id: 'breast' },
    { q: '骨盆骨折、尿潴留、前列腺尖浮动、血压 80/50，处理错误的是', o: ['输血补液', '反复试插导尿管', '耻骨上膀胱造瘘', '固定骨盆'], a: 1, why: '会加重损伤。', id: 'ureth' },
    { q: '肾裂伤深 2 cm、无尿外渗，血流动力学稳定，首选', o: ['肾切除', '绝对卧床保守治疗', '急诊开腹探查', '立即造瘘'], a: 1, why: 'Ⅲ级且稳定。', id: 'renal' },
    { q: 'T2b 期膀胱癌的标准手术是', o: ['TURBT', '膀胱部分切除', '根治性膀胱切除加盆腔淋巴结清扫', '单纯灌注'], a: 2, why: '肌层浸润性。', id: 'blca' }
  ];
  Q.mount({ title: '外科学病例分析大题拆解', sub: '10 分病例题实战：题干线索按病史、体征、检查三色标出，逐条连到答题纸；真题和题库 5 道 + 预测 8 道（预测题干为自编）', cases: CASES, quiz: QUIZ, table: TABLE, tableName: '大题一表过' });
})();
