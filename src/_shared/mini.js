/* 真题与病例题右侧图解小件：宽 422 的小画布。window.Mini；draw 用 M.d(function (g) { return [元素…] }) 包一层即可逐个出现 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C, W = 422, M = {};
  M.W = W;
  M.seq = function (els, gap) { els.forEach(function (e) { e.setAttribute('opacity', 0); }); return { els: els, gap: gap || 420 }; };
  M.d = function (fn, gap) { return function (g) { var e = fn(g); return e.els ? e : M.seq([].concat.apply([], e), gap); }; };
  // 表格：o.hi 高亮行，o.hc 高亮列，o.bold 粗体判断，o.color 颜色判断
  M.tab = function (g, y, cols, head, rows, o) {
    o = o || {}; var sum = cols.reduce(function (a, b) { return a + b; }, 0), k = W / sum; cols = cols.map(function (c) { return Math.floor(c * k); });
    var t = K.grid(g, { x: 0, y: y, cols: cols, rh: o.rh || 31, hh: head ? 28 : .1, size: o.size || 13, head: head || cols.map(function () { return ''; }), rows: rows, color: o.color || function (r, c) { return o.hi === r ? C.green : null; }, boldCell: o.bold || function (r, c) { return c === 0 || o.hi === r; } });
    if (o.hi != null) t.hlRow(o.hi); if (o.hc != null && t.hlCol) t.hlCol(o.hc); return t.g;
  };
  // 线索 → 诊断：rows = [[e|c|b, 文字]]，e 病史 c 体征 b 检查
  var KC = { e: [C.teal, '病史'], c: [C.red, '体征'], b: [C.purple, '检查'] };
  M.clue = function (g, rows, dx, sub) {
    var n = rows.length, lw = 270, h = 30, gap = 7, tot = n * h + (n - 1) * gap, y0 = 4, bx = 312, bw = W - bx, mid = y0 + tot / 2, els = [];
    rows.forEach(function (r, i) {
      var c = KC[r[0]], G = S('g', null, g), y = y0 + i * (h + gap), fs = 13.5; while (K.tw(r[1]) * fs > lw - 52 && fs > 11.5) fs -= .5;
      S('path', { d: 'M' + lw + ',' + (y + h / 2) + ' C' + (lw + 24) + ',' + (y + h / 2) + ' ' + (bx - 26) + ',' + mid + ' ' + (bx - 2) + ',' + mid, fill: 'none', stroke: c[0], 'stroke-width': 1.8, 'stroke-opacity': .75 }, G);
      S('rect', { x: 0, y: y, width: lw, height: h, rx: 8, fill: K.mix(c[0], 9), stroke: K.mix(c[0], 50), 'stroke-width': 1.2 }, G);
      S('rect', { x: 0, y: y, width: 40, height: h, rx: 8, fill: K.mix(c[0], 28) }, G);
      T(G, 20, y + h / 2 + 4.5, c[1], { 'font-size': 12.5, 'text-anchor': 'middle', 'font-weight': 700 }).style.fill = c[0]; K.text(G, 48, y + h / 2 + 4.6, r[1], { size: fs, bold: true }); els.push(G);
    });
    var B = S('g', null, g), fz = 16, L = Sh.wrap(dx, (bw - 14) / fz), Q = sub ? Sh.wrap(sub, (bw - 12) / 12) : [], bh = Math.max(64, L.length * 21 + Q.length * 16 + 26), by = mid - bh / 2, yy = by + 13 + fz * .9;
    S('rect', { x: bx, y: by, width: bw, height: bh, rx: 12, fill: K.mix(C.green, 16), stroke: C.green, 'stroke-width': 2.2 }, B);
    L.forEach(function (s, i) { T(B, bx + bw / 2, yy + i * 21, s, { 'font-size': fz, 'text-anchor': 'middle', 'font-weight': 700 }).style.fill = C.green; });
    Q.forEach(function (s, i) { K.text(B, bx + bw / 2, yy + L.length * 21 + 1 + i * 16, s, { size: 12, anchor: 'middle' }); }); els.push(B); return M.seq(els, 360);
  };
  // 步骤：[[文字, 颜色]]
  M.flow = function (g, y, list, h) {
    var n = list.length, gap = 24, w = (W - gap * (n - 1)) / n; h = h || 60;
    return list.map(function (r, i) { var G = S('g', null, g), x = i * (w + gap); K.box(G, x, y, w, h, r[0], { color: r[1], size: 14, sub: true }); if (i) K.arrow(G, x - gap + 3, y + h / 2, x - 4, y + h / 2, { w: 2, color: C.mut }); return G; });
  };
  // 勾叉清单：[[对错, 文字, 右侧说明]]
  M.list = function (g, y, rows, h) {
    h = h || 32; return rows.map(function (r, i) {
      var G = S('g', null, g), yy = y + i * (h + 5), c = r[0] ? C.green : C.red; S('rect', { x: 0, y: yy, width: W, height: h, rx: 9, fill: K.mix(c, 9), stroke: K.mix(c, 55) }, G);
      S('circle', { cx: 19, cy: yy + h / 2, r: 10, fill: c }, G); T(G, 19, yy + h / 2 + 4.6, r[0] ? '✓' : '✗', { 'font-size': 13, 'text-anchor': 'middle', 'font-weight': 700, fill: 'var(--on)' });
      K.text(G, 38, yy + h / 2 + 4.8, r[1], { size: 14, bold: true }); if (r[2]) K.text(G, W - 10, yy + h / 2 + 4.6, r[2], { size: 13, anchor: 'end' }); return G;
    });
  };
  M.boxes = function (g, y, h, arr) { var n = arr.length, w = (W - (n - 1) * 8) / n, cs = arr.map(function (a, i) { return K.card(g, i * (w + 8), y, w, h || 0, a[0], a[1], { color: a[2], size: 13, tsize: 14.5, lh: 18, gap: 3 }); }); if (!h) K.equalize(cs); return cs.map(function (c) { return c.g; }); };
  // 化验横条：[名称, 起, 止, 正常低, 正常高, 值, 颜色, 说明]
  M.lab = function (g, y, r) {
    var G = S('g', null, g), x0 = 78, w = 200, X = function (v) { return x0 + (v - r[1]) / (r[2] - r[1]) * w; }; K.text(G, 0, y + 5, r[0], { size: 14, bold: true });
    S('rect', { x: x0, y: y - 7, width: w, height: 14, rx: 7, fill: 'var(--pan2)', stroke: 'var(--line)' }, G); S('rect', { x: X(r[3]), y: y - 7, width: X(r[4]) - X(r[3]), height: 14, fill: C.green, 'fill-opacity': .4 }, G);
    S('circle', { cx: X(r[5]), cy: y, r: 8, fill: r[6], stroke: 'var(--pan)', 'stroke-width': 2 }, G); K.text(G, 290, y + 5, r[5] + '', { size: 15, bold: true, color: r[6] }); K.text(G, 332, y + 5, r[7], { size: 13.5, bold: true, color: r[6] }); return G;
  };
  M.note = function (g, y, s, color, size) { var G = S('g', null, g); K.text(G, W / 2, y, s, { size: size || 14, bold: true, anchor: 'middle', color: color }); return G; };
  M.txt = function (g, x, y, s, o) { var G = S('g', null, g); K.text(G, x, y, s, o || { size: 14, bold: true }); return G; };
  // 大数字：[数字, 说明, 颜色]
  M.nums = function (g, y, arr) { var n = arr.length, w = W / n; return arr.map(function (a, i) { var G = S('g', null, g), x = i * w + w / 2; S('rect', { x: i * w + 4, y: y, width: w - 8, height: 68, rx: 12, fill: K.mix(a[2], 12), stroke: K.mix(a[2], 60), 'stroke-width': 1.4 }, G); var fs = 24; while (K.tw(a[0]) * fs > w - 18 && fs > 13) fs -= 1; K.text(G, x, y + 31, a[0], { size: fs, bold: true, anchor: 'middle', color: a[2] }); var f2 = 13; while (K.tw(a[1]) * f2 > w - 14 && f2 > 11) f2 -= .5; K.text(G, x, y + 55, a[1], { size: f2, anchor: 'middle' }); return G; }); };
  window.Mini = M;
})();
