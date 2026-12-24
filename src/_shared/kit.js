/* 外科学图解 · 绘图小件：页面骨架、卡片、箭头、时间曲线、对照表、示意人形、循环图、流动点
   依赖 shell.js（window.Shell）。每个条目：{ id, name, short, group, cap, tourMs, draw(g, q), html }
   draw 里用 q.at(ms, fn) 安排时间点、q.show(el, ms) 定时淡入、q.tick = function (t) {...} 逐帧更新 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var K = {}, uid = 0;
  K.C = { red: 'var(--lesion)', blue: 'var(--stt)', green: 'var(--ok)', purple: 'var(--cn)', amber: 'var(--sym)', pink: 'var(--cb)', teal: 'var(--vis)', orange: 'var(--mot)', mut: 'var(--mut)', ink: 'var(--ink)', warn: 'var(--warn)', acc: 'var(--acc)', deep: 'var(--deep)', yellow: 'var(--jaun)' };
  K.NUM = '①②③④⑤⑥⑦⑧⑨⑩';
  function tw(s) { return Sh.tw(s); }
  K.tw = tw;
  function mix(c, p) { return 'color-mix(in srgb,' + c + ' ' + p + '%,var(--pan))'; }
  K.mix = mix;

  /* ---------- 页面骨架 ---------- */
  K.page = function (cfg) {
    var L = {}, q = null, byId = {};
    cfg.items.forEach(function (it) { byId[it.id] = it; });
    function render(id) {
      L.root.innerHTML = '';
      var it = byId[id];
      q = { id: id, ev: [], tick: null };
      q.at = function (ms, f) { q.ev.push({ at: ms, f: f }); };
      q.show = function (el, ms, dur) { if (!el) return el; el.setAttribute('opacity', 0); q.at(ms || 0, function () { Sh.fade(el, 1, dur || 380); }); return el; };
      q.hide = function (el, ms, dur) { q.at(ms || 0, function () { Sh.fade(el, 0, dur || 300); }); return el; };
      q.seq = function (els, t0, gap, dur) { els.forEach(function (e, i) { q.show(e, t0 + i * gap, dur); }); return t0 + els.length * gap; };
      it.draw(L.root, q);
      return { html: typeof it.html === 'function' ? it.html() : it.html, cap: it.cap };
    }
    function tick(t, dt) {
      if (!q) return;
      for (var i = 0; i < q.ev.length; i++) { var e = q.ev[i]; if (!e.done && t >= e.at) { e.done = 1; e.f(); } }
      if (q.tick) q.tick(t, dt);
    }
    Sh.mount({
      title: cfg.title, sub: cfg.sub, defaultId: cfg.defaultId || cfg.items[0].id, viewBox: '0 0 960 540',
      items: cfg.items.map(function (it) { return { id: it.id, name: it.name, short: it.short, group: it.group, cap: it.cap, tourMs: it.tourMs || 12000 }; }),
      init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); if (cfg.init) cfg.init(svg); },
      render: render, quiz: cfg.quiz, table: cfg.table, tableName: cfg.tableName, note: cfg.note
    });
  };

  /* ---------- 文字、卡片、方框 ---------- */
  // 图内标题：宋体，不加装饰
  K.title = function (g, s, sub) {
    T(g, 24, 37.5, s, { 'font-size': 20.5, class: 'ttl' });
    if (sub) T(g, 936, 36, sub, { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' });
  };
  K.text = function (g, x, y, s, o) {
    o = o || {};
    var a = { 'font-size': o.size || 14 };
    if (o.anchor) a['text-anchor'] = o.anchor;
    if (o.bold) a['font-weight'] = 700;
    if (o.cls) a['class'] = o.cls;
    if (o.op != null) a.opacity = o.op;
    var t = T(g, x, y, s, a);
    if (o.color) t.style.fill = o.color;
    return t;
  };
  // 多行文字块，返回 {g, y}：y 为下一行基线
  K.para = function (g, x, y, s, o) {
    o = o || {};
    var G = S('g', null, g), size = o.size || 13.5, attrs = {};
    if (o.bold) attrs['font-weight'] = 700;
    if (o.cls) attrs['class'] = o.cls;
    if (o.anchor) attrs['text-anchor'] = o.anchor;
    var ny = Sh.block(G, x, y, s, { size: size, lh: o.lh || Math.round(size * 1.45), width: o.width || 260, attrs: attrs });
    if (o.color) [].forEach.call(G.childNodes, function (t) { t.style.fill = o.color; });
    return { g: G, y: ny };
  };
  // 带圆点的一条：圆点单独画，折行后文字对齐（悬挂缩进）；会因此多出一行时退回普通排法
  function bullet(G, x, y, str, o, c) {
    var size = o.size, ind = 11, a = Sh.wrap('• ' + str, o.width / size).length, b = Sh.wrap(str, (o.width - ind) / size).length, hang = b <= a;
    S('circle', { cx: x + 2.6, cy: y - size * .35, r: Math.max(1.5, size * .125), fill: c }, G);
    if (hang) return Sh.block(G, x + ind, y, str, { size: size, lh: o.lh, width: o.width - ind, attrs: o.attrs });
    var tb = tw('• ');
    return Sh.block(G, x, y, str, { size: size, lh: o.lh, width: o.width, first: o.width / size - tb, indent: tb * size, attrs: o.attrs });
  }
  K.bullet = bullet;
  // 文字栏：顶上一条色线 + 小标题 + 正文（字符串或数组，数组每项一行带圆点）。指定了 fill 的保留色块
  K.card = function (g, x, y, w, h, title, body, o) {
    o = o || {};
    var c = o.color || 'var(--stt)', G = S('g', null, g), box = !!o.fill, px = box ? 14 : 1;
    var r = S('rect', { x: x, y: y, width: w, height: h || 40, rx: 14, fill: o.fill || mix(c, 7), stroke: mix(c, 55), 'stroke-width': 1.2 }, G);
    if (!box) { r.setAttribute('class', 'kc'); S('path', { d: 'M' + x + ',' + (y + .9) + ' H' + (x + w), stroke: c, class: 'krule', fill: 'none' }, G); }
    var size = o.size || 13.5, lh = o.lh || Math.round(size * 1.48), ts = o.tsize || 15, ty = y + Math.round(ts * 1.45) + 2;
    if (title) { var tt = T(G, x + px, ty, title, { 'font-size': ts, 'font-weight': 700, class: 'ct' }); tt.style.fill = c; ty += Math.round(size * 1.35) + 6; }
    else ty = y + Math.round(size * 1.5) + 4;
    var lines = [].concat(body || []);
    lines.forEach(function (ln, i) {
      var opt = { size: size, lh: lh, width: w - 26, attrs: o.mut ? { class: 't-mut' } : {} };
      ty = (lines.length > 1 && !o.nobullet ? bullet(G, x + px, ty, ln, opt, c) : Sh.block(G, x + px, ty, ln, opt)) + (i < lines.length - 1 ? (o.gap || 3) : 0);
    });
    if (!h) r.setAttribute('height', Math.round(ty - lh + size * 0.55 + 14 - y));   // h=0：按内容自动定高
    return { g: G, rect: r, y: ty, bottom: !h ? y + Math.round(ty - lh + size * 0.55 + 14 - y) : y + h };
  };
  // 方框节点：文字居中（可多行）
  K.box = function (g, x, y, w, h, s, o) {
    o = o || {};
    var c = o.color || 'var(--mut)', G = S('g', null, g);
    var r = S('rect', { x: x, y: y, width: w, height: h, rx: o.r == null ? 12 : o.r, fill: o.fill || mix(c, o.solid ? 85 : 10), stroke: o.stroke || mix(c, 60), 'stroke-width': o.sw || 1.4 }, G);
    var size = o.size || 14, lines = String(s).split('\n'), wr = [];
    lines.forEach(function (ln) { wr = wr.concat(Sh.wrap(ln, (w - 12) / size)); });
    var lh = Math.round(size * 1.3), y0 = y + h / 2 - (wr.length - 1) * lh / 2 + size * 0.36;
    wr.forEach(function (ln, i) {
      var t = T(G, x + w / 2, y0 + i * lh, ln, { 'font-size': size, 'text-anchor': 'middle', 'font-weight': o.bold === false ? 400 : 700 });
      t.style.fill = o.solid ? 'var(--on)' : (o.tcolor || c);
      if (i > 0 && o.sub) { t.setAttribute('font-weight', 400); t.setAttribute('font-size', size - 1.5); t.style.fill = 'var(--mut)'; }
    });
    G.rect = r; G.cx = x + w / 2; G.cy = y + h / 2; G.x = x; G.y = y; G.w = w; G.h = h;
    return G;
  };
  // 一排自动高度的卡片取齐到最高者，返回底边 y
  K.equalize = function (cards) {
    var top = Math.min.apply(null, cards.map(function (c) { return +c.rect.getAttribute('y'); }));
    var bot = Math.max.apply(null, cards.map(function (c) { return c.bottom; }));
    cards.forEach(function (c) { c.rect.setAttribute('height', bot - (+c.rect.getAttribute('y'))); c.bottom = bot; });
    return bot;
  };
  K.pill = function (g, x, y, s, o) {
    o = o || {};
    var c = o.color || 'var(--acc)', size = o.size || 12.5, w = tw(s) * size + 18, G = S('g', null, g);
    if (o.anchor === 'middle') x -= w / 2; else if (o.anchor === 'end') x -= w;
    S('rect', { x: x, y: y - size - 3, width: w, height: size + 10, rx: 2.5, fill: 'none', stroke: c, 'stroke-width': .9, 'stroke-opacity': .75 }, G);
    var t = T(G, x + w / 2, y, s, { 'font-size': size, 'text-anchor': 'middle', 'font-weight': 600 }); t.style.fill = c;
    G.w = w;
    return G;
  };
  K.legend = function (g, x, y, list, o) {
    o = o || {};
    var G = S('g', null, g), cx = x;
    list.forEach(function (it) {
      if (it[2] === 'dash') S('line', { x1: cx, y1: y - 4, x2: cx + 20, y2: y - 4, stroke: it[0], 'stroke-width': 3, 'stroke-dasharray': '5 3' }, G);
      else if (it[2] === 'dot') S('circle', { cx: cx + 7, cy: y - 4, r: 5, fill: it[0] }, G);
      else S('line', { x1: cx, y1: y - 4, x2: cx + 20, y2: y - 4, stroke: it[0], 'stroke-width': 3.5, 'stroke-linecap': 'round' }, G);
      T(G, cx + 26, y, it[1], { 'font-size': o.size || 12.5, class: 't-mut' });
      cx += 34 + tw(it[1]) * (o.size || 12.5) + 14;
    });
    return G;
  };

  /* ---------- 箭头（箭头尖自绘，不依赖 marker） ---------- */
  K.arrow = function (g, x1, y1, x2, y2, o) {
    o = o || {};
    var c = o.color || 'var(--mut)', w = Math.max(1.2, (o.w || 2.2) * .72), G = S('g', null, g), d, ex, ey, hl = o.hl ? o.hl * .82 : 7.5 + w, hw = o.hw ? o.hw * .72 : 2.6 + w * 0.7;
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, t = o.head === false ? 1 : Math.max(.35, 1 - hl * .7 / L), n = function (v) { return v.toFixed(1); };   // 线只画到箭头尾部，尖端不发钝
    if (o.bend) {
      var cx = (x1 + x2) / 2 - dy / L * o.bend, cy = (y1 + y2) / 2 + dx / L * o.bend, u = 1 - t;
      d = 'M' + x1 + ',' + y1 + ' Q' + n(x1 + (cx - x1) * t) + ',' + n(y1 + (cy - y1) * t) + ' ' + n(u * u * x1 + 2 * u * t * cx + t * t * x2) + ',' + n(u * u * y1 + 2 * u * t * cy + t * t * y2); ex = x2 - cx; ey = y2 - cy;
    } else { d = 'M' + x1 + ',' + y1 + ' L' + n(x1 + dx * t) + ',' + n(y1 + dy * t); ex = dx; ey = dy; }
    var p = S('path', { d: d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }, G);
    if (o.dash) p.setAttribute('stroke-dasharray', o.dash);
    if (o.head !== false) {   // 带缺口的圆角箭头
      var a = Math.atan2(ey, ex), ca = Math.cos(a), sa = Math.sin(a), bx = x2 - ca * hl, by = y2 - sa * hl, qx = x2 - ca * hl * .72, qy = y2 - sa * hl * .72;
      S('path', { d: 'M' + x2 + ',' + y2 + ' L' + n(bx - sa * hw) + ',' + n(by + ca * hw) + ' L' + n(qx) + ',' + n(qy) + ' L' + n(bx + sa * hw) + ',' + n(by - ca * hw) + ' Z', fill: c, stroke: c, 'stroke-width': .7, 'stroke-linejoin': 'round' }, G);
    }
    if (o.label) {
      var lx = (x1 + x2) / 2 + (o.lx || 0), ly = (y1 + y2) / 2 + (o.ly || -6);
      var lt = T(G, lx, ly, o.label, { 'font-size': o.lsize || 12, 'text-anchor': 'middle', class: 'halo' }); lt.style.fill = o.lcolor || c;
    }
    G.path = p;
    return G;
  };
  // 两个方框之间连箭头（自动取边缘中点）
  K.link = function (g, a, b, o) {
    o = o || {};
    var ax = a.cx, ay = a.cy, bx = b.cx, by = b.cy, dx = bx - ax, dy = by - ay, x1, y1, x2, y2, gap = o.gap == null ? 4 : o.gap;
    if (Math.abs(dx) * a.h > Math.abs(dy) * a.w) { x1 = ax + (dx > 0 ? a.w / 2 + gap : -a.w / 2 - gap); y1 = ay + dy * (a.w / 2) / Math.abs(dx) * 0.0; }
    else { y1 = ay + (dy > 0 ? a.h / 2 + gap : -a.h / 2 - gap); x1 = ax; }
    if (Math.abs(dx) * b.h > Math.abs(dy) * b.w) { x2 = bx + (dx > 0 ? -b.w / 2 - gap : b.w / 2 + gap); y2 = by; }
    else { y2 = by + (dy > 0 ? -b.h / 2 - gap : b.h / 2 + gap); x2 = bx; }
    return K.arrow(g, Math.round(x1), Math.round(y1), Math.round(x2), Math.round(y2), o);
  };

  // 单调平滑：曲线沿横轴只向前走，不会在数据点之间冒尖或往回拐
  function mono(p) {
    var n = p.length, i, h = [], m = [], t = [], f = function (v) { return v.toFixed(1); };
    if (n < 3) return 'M' + p.map(function (q) { return f(q[0]) + ',' + f(q[1]); }).join(' L');
    for (i = 0; i < n - 1; i++) { h[i] = p[i + 1][0] - p[i][0]; m[i] = h[i] ? (p[i + 1][1] - p[i][1]) / h[i] : 0; }
    t[0] = m[0]; t[n - 1] = m[n - 2];
    for (i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / m[i - 1] + (h[i] + 2 * h[i - 1]) / m[i]);
    var d = 'M' + f(p[0][0]) + ',' + f(p[0][1]);
    for (i = 0; i < n - 1; i++) { var g3 = h[i] / 3; d += ' C' + f(p[i][0] + g3) + ',' + f(p[i][1] + g3 * t[i]) + ' ' + f(p[i + 1][0] - g3) + ',' + f(p[i + 1][1] - g3 * t[i + 1]) + ' ' + f(p[i + 1][0]) + ',' + f(p[i + 1][1]); }
    return d;
  }

  /* ---------- 时间曲线图：分期色带 + 多条曲线 + 逐渐画出 ---------- */
  K.chart = function (g, o) {
    var x = o.x, y = o.y, w = o.w, h = o.h, G = S('g', null, g);
    var X = function (v) { return x + (v - o.x0) / (o.x1 - o.x0) * w; };
    var Y = function (v) { return y + h - (v - o.y0) / (o.y1 - o.y0) * h; };
    var bands = (o.bands || []).map(function (b) {
      var BG = S('g', null, G), c = b.color || 'var(--mut)';
      var r = S('rect', { x: X(b.from), y: y, width: X(b.to) - X(b.from), height: h, fill: c, 'fill-opacity': b.op || 0.09 }, BG);
      var bt = T(BG, (X(b.from) + X(b.to)) / 2, y - (b.ly || 8), b.label || '', { 'font-size': b.size || 12.5, 'text-anchor': 'middle', 'font-weight': 700 }); bt.style.fill = c;
      BG.r = r; BG.t = bt; BG.from = b.from; BG.to = b.to; BG.color = c;
      return BG;
    });
    S('line', { x1: x, y1: y + h, x2: x + w, y2: y + h, stroke: 'var(--mut)', 'stroke-width': 1.2, 'stroke-opacity': .6 }, G);
    if (!o.noY) S('line', { x1: x, y1: y, x2: x, y2: y + h, stroke: 'var(--mut)', 'stroke-width': 1.2, 'stroke-opacity': .6 }, G);
    (o.xticks || []).forEach(function (tk) { var xx = X(tk[0]); S('line', { x1: xx, y1: y + h, x2: xx, y2: y + h + 4, stroke: 'var(--mut)' }, G); T(G, xx, y + h + 17, tk[1], { 'font-size': o.tsize || 11.5, 'text-anchor': 'middle', class: 't-mut' }); });
    (o.yticks || []).forEach(function (tk) { var yy = Y(tk[0]); S('line', { x1: x - 4, y1: yy, x2: x, y2: yy, stroke: 'var(--mut)' }, G); if (o.grid) S('line', { x1: x, y1: yy, x2: x + w, y2: yy, stroke: 'var(--line)', 'stroke-dasharray': '3 4' }, G); T(G, x - 7, yy + 4, tk[1], { 'font-size': o.tsize || 11.5, 'text-anchor': 'end', class: 't-mut' }); });
    if (o.xlabel) T(G, x + w, y + h + 33, o.xlabel, { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    if (o.ylabel) T(G, x - 46, y + h / 2, o.ylabel, { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut', transform: 'rotate(-90 ' + (x - 46) + ' ' + (y + h / 2) + ')' });
    var cid = 'kc' + (++uid), clip = S('clipPath', { id: cid }, G);
    var cr = S('rect', { x: x - 8, y: y - 40, width: o.reveal === false ? w + 20 : 0, height: h + 60 }, clip);
    var SG = S('g', { 'clip-path': 'url(#' + cid + ')' }, G);
    var series = (o.series || []).map(function (s) {
      var pts = s.pts.map(function (p) { return [X(p[0]), Y(p[1])]; }), d;
      if (s.step) { d = 'M' + pts[0][0] + ',' + pts[0][1]; for (var i = 1; i < pts.length; i++) d += ' L' + pts[i][0] + ',' + pts[i - 1][1] + ' L' + pts[i][0] + ',' + pts[i][1]; }
      else if (s.lin) d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' L');
      else d = mono(pts);
      var p = S('path', { d: d, fill: 'none', stroke: s.color, 'stroke-width': (s.width || 3) * .72, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, SG);
      if (s.dash) p.setAttribute('stroke-dasharray', s.dash);
      if (s.fill) { var gid = 'kf' + (++uid), lg = S('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 }, G); S('stop', { offset: 0, style: 'stop-color:' + s.color + ';stop-opacity:' + Math.min(.34, s.fill * 1.5) }, lg); S('stop', { offset: 1, style: 'stop-color:' + s.color + ';stop-opacity:' + s.fill * .25 }, lg); var f = S('path', { d: d + ' L' + pts[pts.length - 1][0] + ',' + (y + h) + ' L' + pts[0][0] + ',' + (y + h) + ' Z', fill: 'url(#' + gid + ')', stroke: 'none' }, SG); SG.insertBefore(f, p); }
      if (s.label) { var lp = s.lpos || pts[pts.length - 1]; var lt = T(SG, (s.lpos ? X(s.lpos[0]) : lp[0] + 6), (s.lpos ? Y(s.lpos[1]) : lp[1] + 4), s.label, { 'font-size': s.lsize || 12.5, 'font-weight': 700, class: 'halo', 'text-anchor': s.lanchor || 'start' }); lt.style.fill = s.color; }
      return p;
    });
    var cur = S('line', { x1: x, y1: y, x2: x, y2: y + h, stroke: 'var(--ink)', 'stroke-width': 1.2, 'stroke-dasharray': '3 3', opacity: 0 }, G);
    var api = { g: G, sg: SG, X: X, Y: Y, bands: bands, series: series, x: x, y: y, w: w, h: h, v: o.x0 };
    // 画到横坐标 v（按数据单位）
    api.to = function (v, cursor) {
      v = Math.max(o.x0, Math.min(o.x1, v)); api.v = v;
      var px = X(v);
      cr.setAttribute('width', (px - x + 10).toFixed(1));
      if (cursor !== false) { cur.setAttribute('x1', px); cur.setAttribute('x2', px); cur.setAttribute('opacity', v > o.x0 && v < o.x1 ? 0.55 : 0); }
      bands.forEach(function (b) { var on = v >= b.from && v < b.to; b.r.setAttribute('fill-opacity', on ? 0.22 : 0.09); });
      return v;
    };
    api.full = function () { cr.setAttribute('width', w + 20); cur.setAttribute('opacity', 0); bands.forEach(function (b) { b.r.setAttribute('fill-opacity', 0.09); }); };
    api.band = function (v) { for (var i = 0; i < bands.length; i++) if (v >= bands[i].from && v < bands[i].to) return i; return -1; };
    api.dot = function (v, yv, c, r) { return S('circle', { cx: X(v), cy: Y(yv), r: r || 5, fill: c || 'var(--acc)', stroke: 'var(--pan)', 'stroke-width': 1.5 }, G); };
    api.vline = function (v, c, label, o2) {
      o2 = o2 || {};
      var LG = S('g', null, G);
      S('line', { x1: X(v), y1: y, x2: X(v), y2: y + h, stroke: c || 'var(--acc)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, LG);
      if (label) { var lt = T(LG, X(v) + (o2.dx || 4), y + (o2.dy || 14), label, { 'font-size': o2.size || 12, 'font-weight': 700, class: 'halo', 'text-anchor': o2.anchor || 'start' }); lt.style.fill = c || 'var(--acc)'; }
      return LG;
    };
    api.hline = function (yv, c, label, o2) {
      o2 = o2 || {};
      var LG = S('g', null, G);
      S('line', { x1: x, y1: Y(yv), x2: x + w, y2: Y(yv), stroke: c || 'var(--acc)', 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, LG);
      if (label) { var lt = T(LG, o2.anchor === 'start' ? x + 6 : x + w - 4, Y(yv) - 5, label, { 'font-size': o2.size || 12, 'font-weight': 700, class: 'halo', 'text-anchor': o2.anchor || 'end' }); lt.style.fill = c || 'var(--acc)'; }
      return LG;
    };
    if (o.reveal === false) api.full();
    return api;
  };

  /* ---------- 对照表（SVG） ---------- */
  // o: {x, y, cols:[宽...], rh 行高, hh 表头高, head:[...], rows:[[...]], size, color(ri,ci,text)→颜色或 null}
  // 三线表：顶线、栏目线、底线，行间只留极细的线
  K.grid = function (g, o) {
    var G = S('g', { class: 'kgrid' }, g), x0 = o.x, y0 = o.y, rh = o.rh || 30, hh = o.hh || rh, size = o.size || 13, colG = [], rowG = [], cx = [], acc = x0;
    o.cols.forEach(function (w) { cx.push(acc); acc += w; });
    var W = acc - x0, H = hh + rh * o.rows.length;
    var hl = S('rect', { x: x0, y: y0, width: 0, height: H, fill: 'var(--acc)', 'fill-opacity': 0.1, stroke: 'none', opacity: 0, class: 'glide' }, G);
    var rhl = S('rect', { x: x0, y: y0, width: W, height: rh, fill: 'var(--acc)', 'fill-opacity': 0.1, opacity: 0, class: 'glide' }, G);
    [[y0, 'gt'], [y0 + hh, 'gm1'], [y0 + H, 'gt']].forEach(function (l) { S('path', { d: 'M' + x0 + ',' + l[0] + ' H' + (x0 + W), class: l[1], fill: 'none' }, G); });
    o.cols.forEach(function (w, ci) { colG.push(S('g', null, G)); });
    function cell(parent, ci, yy, h, txt, bold, color, hsz) {
      var w = o.cols[ci], sz = hsz || size, lines = Sh.wrap(String(txt), (w - 12) / sz);
      if (lines.length * sz * 1.25 > h - 4 && sz > 10.5) { sz = Math.max(10.5, sz - 1.5); lines = Sh.wrap(String(txt), (w - 10) / sz); }
      var lh = Math.round(sz * 1.25), ys = yy + h / 2 - (lines.length - 1) * lh / 2 + sz * 0.36;
      var al = ci === 0 && !o.center0 ? 'start' : 'middle', xx = al === 'start' ? cx[ci] + 10 : cx[ci] + w / 2;
      lines.forEach(function (ln, i) { var t = T(parent, xx, ys + i * lh, ln, { 'font-size': sz, 'text-anchor': al, 'font-weight': bold ? 700 : 400 }); if (color) t.style.fill = color; });
    }
    o.head.forEach(function (h, ci) { cell(colG[ci], ci, y0, hh, h, true, o.hcolor ? o.hcolor(ci) : null, o.hsize); });
    o.rows.forEach(function (r, ri) {
      var yy = y0 + hh + ri * rh, RG = S('g', null, G);
      if (ri) S('path', { d: 'M' + x0 + ',' + yy + ' H' + (x0 + W), class: 'gl', fill: 'none' }, RG);
      r.forEach(function (txt, ci) { var col = o.color ? o.color(ri, ci, txt) : null; cell(ci === 0 ? RG : colG[ci], ci, yy, rh, txt, ci === 0 || (o.boldCell && o.boldCell(ri, ci, txt)), col); });
      rowG.push(RG);
    });
    var api = { g: G, cols: colG, rows: rowG, cx: cx, W: W, H: H, x: x0, y: y0 };
    api.hlCol = function (ci) { if (ci < 0) { hl.setAttribute('opacity', 0); return; } hl.setAttribute('x', cx[ci] + 2); hl.setAttribute('width', o.cols[ci] - 4); hl.setAttribute('opacity', 1); };
    api.hlRow = function (ri) { if (ri < 0) { rhl.setAttribute('opacity', 0); return; } rhl.setAttribute('y', y0 + hh + ri * rh); rhl.setAttribute('opacity', 1); };
    return api;
  };

  /* ---------- 示意人形（正面）：锚点 + 体征标记 ---------- */
  var AN = {
    head: [0, 34], face: [0, 40], eyeR: [-10, 32], eyeL: [10, 32], cheekR: [-15, 43], cheekL: [15, 43], mouth: [0, 48], neck: [0, 66],
    chestU: [0, 90], chest: [0, 112], chestR: [-20, 108], chestL: [20, 108], abd: [0, 160], abdR: [-17, 162], abdL: [17, 162],
    ruq: [-17, 140], luq: [20, 142], rlq: [-17, 186], llq: [17, 188], axR: [-37, 98], axL: [37, 98], waistR: [-33, 188], waistL: [33, 188],
    groinR: [-22, 213], groinL: [22, 213], thighR: [-21, 248], thighL: [21, 248], calfR: [-23, 292], calfL: [23, 292],
    armR: [-57, 140], armL: [57, 140], handR: [-64, 211], handL: [64, 211], footR: [-27, 333], footL: [27, 333], back: [0, 175]
  };
  function rnd(seed) { var s = seed || 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  // 柔边色斑：中心实、边缘化开。病区、充血、水肿都用它，不画硬边椭圆
  var GLOW = {};
  K.glow = function (c, op) {
    var k = c + '|' + op;
    if (!GLOW[k]) { if (!document.querySelector('#paint defs')) Sh.paint(); var id = GLOW[k] = 'kg-' + Object.keys(GLOW).length, G = S('radialGradient', { id: id }, document.querySelector('#paint defs')); [[0, op], [.45, op * .86], [.75, op * .42], [1, 0]].forEach(function (s) { S('stop', { offset: s[0], style: 'stop-color:' + c + ';stop-opacity:' + s[1].toFixed(3) }, G); }); }
    return 'url(#' + GLOW[k] + ')';
  };
  // 透视出来的脏器：以 (cx, cy) 为中心、rx × ry 为半径；c 是这幅图给它的颜色
  var ORG = {
    liver: 'M-1,-.1 C-1.02,-.7 -.62,-1.02 -.16,-.94 C.2,-.9 .62,-.86 1.02,-.62 C1.06,-.36 .76,-.08 .44,.1 C.12,.3 -.12,.62 -.44,.92 C-.66,1.08 -.9,.9 -.98,.5 Z',
    spleen: 'M-.1,-1 C.5,-1.06 1,-.5 .98,.1 C.96,.7 .5,1.06 -.02,1 C-.36,.94 -.5,.72 -.58,.5 C-.5,.42 -.52,.34 -.66,.24 C-.6,.1 -.66,-.02 -.8,-.1 C-.86,-.5 -.6,-.94 -.1,-1 Z',
    lungR: 'M.3,-1 C-.1,-1 -.5,-.6 -.72,0 C-.9,.46 -1.02,.86 -.96,1 C-.5,.86 .1,.84 .62,1 C.8,.4 .82,-.2 .74,-.6 C.68,-.86 .5,-1 .3,-1 Z',
    lungL: 'M-.3,-1 C.1,-1 .5,-.6 .72,0 C.9,.46 1.02,.86 .96,1 C.6,.88 .3,.86 -.02,.96 C-.1,.7 -.46,.62 -.5,.3 C-.54,0 -.74,-.1 -.74,-.6 C-.68,-.86 -.5,-1 -.3,-1 Z',
    parotid: 'M-.4,-1 C.1,-1.08 .4,-.9 .62,-.66 C.94,-.5 1,-.1 .9,.2 C.94,.6 .5,1.02 .06,.98 C-.4,1.06 -.72,.8 -.8,.46 C-1.04,.2 -.98,-.24 -.84,-.44 C-.84,-.8 -.62,-.96 -.4,-1 Z',
    pancreas: 'M-1,.34 C-1.04,-.3 -.74,-.66 -.42,-.42 C0,-.2 .4,-.56 1,-.62 C1.08,-.3 .7,0 .3,.14 C0,.26 -.3,.3 -.46,.7 C-.66,1.04 -.98,.8 -1,.34 Z',
    fluid: 'M-1,-.3 C-.7,-.42 -.4,-.18 -.05,-.3 C.3,-.42 .66,-.16 1,-.3 C1.02,.1 .96,.46 .7,.74 C.36,1.06 -.36,1.06 -.7,.74 C-.96,.46 -1.02,.1 -1,-.3 Z'
  }, ORGIN = { liver: 'M.16,-.92 C.1,-.5 .12,-.1 .22,.2', lungR: 'M-.66,-.12 C-.2,-.2 .3,-.18 .78,-.1 M-.86,.3 C-.4,.1 .1,.2 .5,.94', lungL: 'M.7,-.06 C.3,.1 0,.5 -.06,.92', parotid: 'M-.6,-.4 C-.3,-.6 0,-.5 .1,-.2 M.2,-.6 C.5,-.4 .5,0 .2,.1 M-.6,.3 C-.3,.1 0,.3 0,.6 M.3,.7 C.5,.5 .7,.3 .5,.1', pancreas: 'M-.7,.1 C-.3,-.06 .3,-.16 .8,-.42 M-.8,.5 C-.6,.4 -.6,.2 -.5,0 M-.1,.1 C-.1,-.1 0,-.2 .1,-.3 M.4,-.06 C.4,-.2 .5,-.3 .5,-.44', spleen: 'M-.5,.44 C-.2,.4 .1,.44 .3,.6 M-.68,.02 C-.4,-.04 -.1,-.02 .1,.1' };
  K.organ = function (g, kind, cx, cy, rx, ry, c) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, k = Math.min(rx, ry);
    function at(p) { return p.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (_, x, y) { return (cx + x * rx).toFixed(1) + ',' + (cy + y * ry).toFixed(1); }); }
    var G = S('g', { class: 'flat' }, g);
    if (kind === 'glow') { S('ellipse', { cx: cx, cy: cy, rx: rx * 1.22, ry: ry * 1.16, fill: K.glow(c, .82) }, G); return G; }
    if (kind === 'pool') { S('ellipse', { cx: cx, cy: cy + ry * .3, rx: rx * 1.6, ry: ry, fill: K.glow(c, .8) }, G); [1.3, .9, .5].forEach(function (s) { S('ellipse', { cx: cx, cy: cy + ry * .3, rx: rx * s, ry: ry * s * .6, fill: 'none', stroke: mx(c, 50, '#fff'), 'stroke-width': .8, 'stroke-opacity': .75 }, G); }); return G; }
    if (kind === 'gut') { var w = ry * .5; A.tube(G, 'M' + (cx - rx * .8) + ',' + (cy - ry * .7) + ' H' + (cx + rx * .6) + ' a' + w + ',' + w * .92 + ' 0 0 1 0,' + w * 1.84 + ' H' + (cx - rx * .6) + ' a' + w + ',' + w * .92 + ' 0 0 0 0,' + w * 1.84 + ' H' + (cx + rx * .8), w * 1.5, mx(c, 66, 'var(--gut)'), { cap: 'round' }); return G; }
    A.soft(G, at(ORG[kind]), DK, k * .3, .35, k * .16);
    var L = A.solid(G, at(ORG[kind]), c, { ao: k * .7, aoo: .5, rim: Math.max(.7, k * .1), sw: .9, edge: mx(c, 58, DK) }); if (kind === 'fluid') L.setAttribute('opacity', .72); else if (/lung/.test(kind)) L.setAttribute('opacity', .84);
    if (ORGIN[kind]) { A.line(L.inner, at(ORGIN[kind]), mx(c, 52, DK), Math.max(.7, k * .07), .7); A.line(L.inner, at(ORGIN[kind]), mx(c, 50, '#fff'), .5, .4).setAttribute('transform', 'translate(.5,.7)'); }
    if (kind === 'fluid') A.line(L.inner, at('M-.94,-.22 C-.66,-.32 -.4,-.1 -.05,-.22 C.3,-.34 .62,-.08 .94,-.22'), '#fff', 1, .5);
    return G;
  };

  // 正面人形：造型在 Atlas.person（shell.js 末尾），这里只负责摆放、黄染和体征标记
  K.person = function (g, cx, top, sc, o) {
    o = o || {};
    if (o.clip) { var ci = 'pcl' + Math.round(cx) + '_' + o.clip; S('rect', { x: 0, y: 0, width: 960, height: o.clip }, S('clipPath', { id: ci }, g)); g = S('g', { 'clip-path': 'url(#' + ci + ')' }, g); }   // 腿被下方文字栏挡住的，在栏顶裁齐
    var G = S('g', { transform: 'translate(' + cx + ',' + top + ') scale(' + sc + ')' }, g), H = window.Atlas.person(G, Object.assign({ lod: sc < .5 ? 1 : 0 }, o)), eyes = H.eyes, mouth = H.mouth;
    var tint = S('g', { opacity: 0, class: 'flat' }, G);
    S('path', { d: H.body, fill: '#e8c21c' }, tint); S('path', { d: H.face, fill: '#e8c21c' }, tint);
    tint.setAttribute('fill-opacity', 1); tint.style.mixBlendMode = 'multiply';
    var marks = S('g', null, G);
    var api = { g: G, eyes: eyes, mouth: mouth, tint: tint, marks: marks };
    api.at = function (n) { var a = AN[n] || n; return [cx + a[0] * sc, top + a[1] * sc]; };
    api.local = function (n) { return AN[n] || n; };
    // 体征标记，返回可淡入的 <g>
    api.mark = function (n, kind, m) {
      m = m || {};
      var a = AN[n] || n, M = S('g', null, marks), R = rnd(m.seed || (a[0] * 7 + a[1] * 13 + 101)), i, k, r = m.r || 14;
      if (kind === 'rose' || kind === 'pete' || kind === 'macule' || kind === 'vesicle' || kind === 'ecchy') {
        var n0 = m.n || { rose: 7, pete: 22, macule: 26, vesicle: 10, ecchy: 4 }[kind];
        for (i = 0; i < n0; i++) {
          var ang = R() * 6.283, rr = Math.sqrt(R()) * r, px = a[0] + Math.cos(ang) * rr * (m.sx || 1), py = a[1] + Math.sin(ang) * rr * (m.sy || 1);
          if (kind === 'rose') S('circle', { cx: px, cy: py, r: 2.4, fill: '#e57f8f', stroke: '#c75468', 'stroke-width': .6 }, M);
          else if (kind === 'pete') S('circle', { cx: px, cy: py, r: 1 + R() * 1.1, fill: '#b3162a' }, M);
          else if (kind === 'macule') S('circle', { cx: px, cy: py, r: 1.8 + R() * 1.4, fill: '#d9506a', 'fill-opacity': .75 }, M);
          else if (kind === 'vesicle') { S('circle', { cx: px, cy: py, r: 2.6, fill: '#fff7f0', stroke: '#e0697c', 'stroke-width': 1.1 }, M); }
          else S('path', { d: Sh.smooth([[px - 4, py], [px - 1, py - 3.5 - R() * 2], [px + 4, py - 1], [px + 3, py + 3], [px - 2, py + 3.5]], true), fill: '#6d2b6b', 'fill-opacity': .7 }, M);
        }
      } else if (kind === 'flush') {
        S('ellipse', { cx: a[0], cy: a[1], rx: (m.rx || 16) * 1.2, ry: (m.ry || 10) * 1.2, fill: K.glow('var(--lesion)', Math.min(.9, (m.op || .35) * 1.7)), class: 'flat' }, M);
      } else if (kind === 'eschar') {
        S('ellipse', { cx: a[0], cy: a[1], rx: 8.5, ry: 6.6, fill: K.glow('var(--lesion)', .85), class: 'flat' }, M);
        S('ellipse', { cx: a[0], cy: a[1], rx: 3.6, ry: 2.8, fill: '#231a17' }, M);
      } else if (kind === 'pain') {
        for (k = 0; k < 6; k++) { var an = k / 6 * 6.283 + .3; S('line', { x1: a[0] + Math.cos(an) * 6, y1: a[1] + Math.sin(an) * 6, x2: a[0] + Math.cos(an) * 12, y2: a[1] + Math.sin(an) * 12, stroke: 'var(--lesion)', 'stroke-width': 2, 'stroke-linecap': 'round' }, M); }
        S('circle', { cx: a[0], cy: a[1], r: 4, fill: 'var(--lesion)' }, M);
      } else if (kind === 'node') {
        [[-4, -3], [4, 2], [-1, 6]].forEach(function (d) { S('ellipse', { cx: a[0] + d[0], cy: a[1] + d[1], rx: 3.8, ry: 3, fill: window.Atlas.grad('#c98a5a', { hi: 60, lo: 46 }), stroke: '#6e4022', 'stroke-width': .7, class: 'flat' }, M); });
      } else if (kind === 'organ') {
        var lab = m.label || '', oc = m.color || '#9b3b2f', ok = /肝/.test(lab) ? 'liver' : /脾/.test(lab) ? 'spleen' : /胰/.test(lab) ? 'pancreas' : n === 'ruq' ? 'liver' : n === 'luq' ? 'spleen' : n === 'chestR' ? 'lungR' : n === 'chestL' ? 'lungL' : /腮腺/.test(lab) || oc === '#d9785a' ? 'parotid' : /腹水/.test(lab) ? 'fluid' : /腹泻/.test(lab) ? 'gut' : /疫水/.test(lab) ? 'pool' : 'glow';
        K.organ(M, ok, a[0] + (n === 'ruq' ? 4 : 0), a[1], ok === 'liver' ? Math.max(18, m.rx || 0) : ok === 'spleen' ? Math.max(9, m.rx || 0) : m.rx || 14, ok === 'liver' ? Math.max(12, m.ry || 0) : ok === 'spleen' ? Math.max(12, m.ry || 0) : m.ry || 9, oc);
      } else if (kind === 'ring') {
        S('circle', { cx: a[0], cy: a[1], r: r, fill: 'none', stroke: m.color || 'var(--acc)', 'stroke-width': 2.2, 'stroke-dasharray': m.dash || null }, M);
      }
      if (m.label) {
        var lx = m.lx != null ? m.lx : (a[0] < 0 ? -120 : 120), ly = m.ly != null ? m.ly : a[1];
        S('path', { d: 'M' + a[0] + ',' + a[1] + ' L' + (lx + (lx < 0 ? 4 : -4)) + ',' + ly, fill: 'none', stroke: m.lc || m.color || 'var(--mut)', 'stroke-width': 1 / sc }, M);
        var tt = T(M, lx, ly + 4, m.label, { 'font-size': (m.size || 13) / sc, 'text-anchor': lx < 0 ? 'end' : 'start', 'font-weight': 700, class: 'halo' });
        tt.style.fill = m.lc || m.color || 'var(--ink)';
      }
      return M;
    };
    api.jaundice = function (on, ms) { Sh.fade(tint, on ? (o.jop || 0.38) : 0, ms == null ? 600 : ms); eyes.forEach(function (e) { e.setAttribute('fill', on ? '#f2d64b' : '#fff'); }); };
    return api;
  };

  /* ---------- 流动的点：沿路径循环移动 ---------- */
  K.flow = function (g, d, n, o) {
    o = o || {};
    if (o.under) { var U = S('g', null); g.insertBefore(U, g.firstChild); g = U; }   // 从方框后面穿过，不压住文字
    var p = S('path', { d: d, fill: 'none', stroke: o.track ? (o.trackColor || 'var(--line)') : 'none', 'stroke-width': o.track || 0, 'stroke-dasharray': o.trackDash || null, 'stroke-linecap': 'round' }, g);
    var len = 100; try { len = p.getTotalLength(); } catch (e) { }
    var dots = [], r = (o.r || 4) * .86, c = o.color || 'var(--acc)';
    for (var i = 0; i < n; i++) dots.push(S('circle', { r: r.toFixed(2), fill: c, stroke: 'var(--halo)', 'stroke-width': .7, 'stroke-opacity': .75, opacity: 0 }, g));
    var api = { path: p, dots: dots, on: true };
    api.tick = function (t) {
      dots.forEach(function (dot, i) {
        var u = ((t / (o.period || 4000)) + i / n) % 1;
        if (o.stop != null && u > o.stop) u = o.stop - (i % 4) * 0.01;
        var pt = p.getPointAtLength(len * u), op = api.on ? (o.fade ? Math.min(1, Math.min(u, 1 - u) * 8) : 1) : 0;
        if (o.limit && u > o.limit(t)) op = 0;   // 只在已经画出来的那一段上流动
        dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1)); dot.setAttribute('opacity', op);
      });
    };
    return api;
  };

  /* ---------- 循环图：节点排在椭圆上，相邻节点之间弯箭头 ---------- */
  // nodes: [{t:'文字', sub:'小字', c:颜色, w, h}]；返回 {boxes, arrows, flows}
  K.cycle = function (g, cx, cy, rx, ry, nodes, o) {
    o = o || {};
    var n = nodes.length, boxes = [], arrows = [], flows = [], start = o.start == null ? -Math.PI / 2 : o.start;
    nodes.forEach(function (nd, i) {
      var a = start + i / n * 6.283, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, w = nd.w || 120, h = nd.h || (nd.sub ? 54 : 40);
      var b = K.box(g, x - w / 2, y - h / 2, w, h, nd.t + (nd.sub ? '\n' + nd.sub : ''), { color: nd.c || 'var(--stt)', size: nd.size || 14, sub: !!nd.sub });
      boxes.push(b);
    });
    if (o.arrows !== false) nodes.forEach(function (nd, i) {
      if (o.open && i === n - 1) return;
      var a = boxes[i], b = boxes[(i + 1) % n];
      var ar = K.link(g, a, b, { color: o.color || 'var(--mut)', bend: o.bend == null ? 18 : o.bend, w: 2, label: nd.via, lsize: 12, lcolor: 'var(--ink)' });
      arrows.push(ar);
    });
    return { boxes: boxes, arrows: arrows };
  };

  /* ---------- 小图标：病原体、细胞 ---------- */
  K.bug = function (g, x, y, kind, o) {
    o = o || {};
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (o.s || 1) + ')' }, g), c = o.color || '#a07cf0', dk = 'color-mix(in srgb,' + c + ' 55%,#1a1038)', lt = 'color-mix(in srgb,' + c + ' 45%,#fff)';
    function shine(cx, cy, rx, ry) { S('ellipse', { cx: cx, cy: cy, rx: rx, ry: ry, fill: '#fff', 'fill-opacity': .42 }, G); }
    if (kind === 'rod') {
      if (o.flag) S('path', { d: 'M9,0 q5,-6 9,0 t9,0 M9,2 q5,6 8,1', fill: 'none', stroke: c, 'stroke-width': 1.2, 'stroke-linecap': 'round' }, G);
      S('rect', { x: -10, y: -4.4, width: 20, height: 8.8, rx: 4.4, fill: c, stroke: dk, 'stroke-width': .9 }, G); shine(-2, -1.9, 5.5, 1.1);
    } else if (kind === 'comma') { S('path', { d: 'M-9.5,4.5 C-9,-7 5,-9 9.5,-3 C10,-.5 7,-.4 5,-1.6 C1,-3.4 -3,-1 -5,5.5 C-6,8 -9.5,7.5 -9.5,4.5 Z', fill: c, stroke: dk, 'stroke-width': .9 }, G); shine(-3, -3.2, 3, 1); }
    else if (kind === 'diplo') { S('path', { d: 'M-1,-6.5 C-10,-6.5 -10,6.5 -1,6.5 C.2,4 .2,-4 -1,-6.5 Z', fill: c, stroke: dk, 'stroke-width': .8 }, G); S('path', { d: 'M1,-6.5 C10,-6.5 10,6.5 1,6.5 C-.2,4 -.2,-4 1,-6.5 Z', fill: c, stroke: dk, 'stroke-width': .8 }, G); shine(-4.5, -2.6, 1.7, 1.2); shine(4, -2.6, 1.7, 1.2); }
    else if (kind === 'spiro') { S('path', { d: 'M-16,0 q2,-5 4,0 t4,0 t4,0 t4,0 t4,0 t4,0 t4,0 t4,0', fill: 'none', stroke: dk, 'stroke-width': 3, 'stroke-linecap': 'round' }, G); S('path', { d: 'M-16,0 q2,-5 4,0 t4,0 t4,0 t4,0 t4,0 t4,0 t4,0 t4,0', fill: 'none', stroke: c, 'stroke-width': 1.8, 'stroke-linecap': 'round' }, G); }
    else if (kind === 'coccus') { S('circle', { r: 5.4, fill: c, stroke: dk, 'stroke-width': .9 }, G); shine(-1.6, -2, 1.8, 1.2); }
    else { // virus
      for (var k = 0; k < 10; k++) { var a = k / 10 * 6.283; S('line', { x1: Math.cos(a) * 7, y1: Math.sin(a) * 7, x2: Math.cos(a) * 11, y2: Math.sin(a) * 11, stroke: c, 'stroke-width': 1.5 }, G); S('circle', { cx: Math.cos(a) * 11.6, cy: Math.sin(a) * 11.6, r: 1.9, fill: lt }, G); }
      S('circle', { r: 7.8, fill: c, 'fill-opacity': .85, stroke: lt, 'stroke-width': 1.1 }, G);
      [[-2, 2.6, 1.7], [3, .6, 1.3], [.6, -3.2, 1.2]].forEach(function (q) { S('circle', { cx: q[0], cy: q[1], r: q[2], fill: dk, 'fill-opacity': .55 }, G); }); shine(-2.6, -3.4, 2, 1.3);
    }
    return G;
  };
  /* ---------- 传播媒介：虱 louse、蚤 flea、恙螨幼虫 mite、蜱 tick（约 40×40） ---------- */
  K.vector = function (g, x, y, kind, size) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (size || 32) / 40 + ')' }, g);
    function p(d, c, w, f) { return S('path', { d: d, fill: f || 'none', stroke: c, 'stroke-width': w || 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, G); }
    var sd = [-1, 1];
    if (kind === 'louse') {
      sd.forEach(function (s) { p('M' + s * 4 + ',-9 L' + s * 12 + ',-14 L' + s * 15 + ',-9', '#9c7650', 2.4); p('M' + s * 4 + ',-6 L' + s * 14 + ',-5 L' + s * 16 + ',1', '#9c7650', 2.4); p('M' + s * 4 + ',-3 L' + s * 13 + ',4 L' + s * 14 + ',10', '#9c7650', 2.4); p('M' + s * 2 + ',-17 L' + s * 6 + ',-20', '#9c7650', 1.6); });
      S('ellipse', { cx: 0, cy: 7, rx: 8.5, ry: 12.5, fill: '#d9b48a', stroke: '#8a6340', 'stroke-width': 1.4 }, G); [0, 4, 8, 12].forEach(function (yy) { p('M-7,' + yy + ' q7,2.4 14,0', '#8a6340', 1); });
      S('rect', { x: -5.5, y: -11, width: 11, height: 8, rx: 3.4, fill: '#c69a6c', stroke: '#8a6340', 'stroke-width': 1.2 }, G); S('ellipse', { cx: 0, cy: -14.5, rx: 3.8, ry: 4.4, fill: '#c69a6c', stroke: '#8a6340', 'stroke-width': 1.2 }, G);
    } else if (kind === 'flea') {
      p('M6,7 L15,2 L10,13 L18,18', '#a4532f', 2.8); p('M0,9 L5,14 L1,19', '#a4532f', 2.2); p('M-6,8 L-4,14 L-9,18', '#a4532f', 2.2);
      p('M-12,1 C-11,-10 1,-15 11,-9 C18,-4 17,6 9,9 C1,12 -10,10 -12,1 Z', '#6e2f17', 1.4, '#b8633a'); [-5, 0, 5, 10].forEach(function (xx) { p('M' + xx + ',' + (xx < 0 ? -9 : -11) + ' q4,9 -1,20', '#6e2f17', 1); });
      S('ellipse', { cx: -13.5, cy: 1, rx: 5, ry: 4.4, fill: '#a4532f', stroke: '#6e2f17', 'stroke-width': 1.2 }, G); S('circle', { cx: -15, cy: 0, r: 1.1, fill: '#1c0f09' }, G);
    } else if (kind === 'mite') {
      sd.forEach(function (s) { p('M' + s * 7 + ',-6 L' + s * 15 + ',-12 L' + s * 18 + ',-8', '#d2672b', 2.4); p('M' + s * 9 + ',0 L' + s * 17 + ',0 L' + s * 19 + ',5', '#d2672b', 2.4); p('M' + s * 7 + ',6 L' + s * 14 + ',11 L' + s * 15 + ',16', '#d2672b', 2.4); });
      S('ellipse', { cx: 0, cy: 2, rx: 10.5, ry: 12, fill: '#ee8a4a', stroke: '#b34e18', 'stroke-width': 1.4 }, G); S('ellipse', { cx: 0, cy: -11, rx: 4.4, ry: 4, fill: '#d2672b' }, G); [[-4, -2], [4, -2], [-5, 5], [5, 5], [0, 9]].forEach(function (q) { p('M' + q[0] + ',' + q[1] + ' l0,-3.4', '#b34e18', 1); });
    } else {
      sd.forEach(function (s) { [0, 1, 2, 3].forEach(function (i) { p('M' + s * 9 + ',' + (-6 + i * 4) + ' q' + s * 5 + ',' + (-5 + i * 3) + ' ' + s * 10 + ',' + (-3 + i * 4.4), '#8a5a3a', 2.2); }); });
      S('ellipse', { cx: 0, cy: 3, rx: 12, ry: 15, fill: '#a8714a', stroke: '#6b4226', 'stroke-width': 1.4 }, G); S('path', { d: 'M-8,-6 Q0,-13 8,-6 Q5,3 0,3 Q-5,3 -8,-6 Z', fill: '#5f3a22' }, G); S('ellipse', { cx: 0, cy: -14, rx: 3.6, ry: 4, fill: '#5f3a22' }, G);
    }
    return G;
  };
  // 文字图标（emoji 等），居中
  K.icon = function (g, x, y, s, size) { var A = window.Atlas; return (A && A.icon && A.icon(g, x, y, s, size)) || T(g, x, y, s, { 'font-size': size || 28, 'text-anchor': 'middle', 'dominant-baseline': 'central' }); };

  window.Kit = K;
})();
