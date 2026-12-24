/* 外科学图解 · 排版助手：同一份数据同时生成画面卡片和右侧“要点”文字
   文字里用 **…** 标出得分关键词；X.stack 自动选字号，保证一栏卡片放得进给定高度
   X.item({ id, name, short, group, cap, ref:'14–15', exam:['2026.01 简答'], title, fw 左图宽, fig(F, q, w, h), cards:[[标题, [要点…], 颜色]], key 题眼, warn 易错, ans:[答题要点…], extra:[[标题,[…]]…], more:html }) */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C, esc = Sh.esc, X = {};

  /* ---------- 带高亮的文字 ---------- */
  function parse(s) {
    var t = '', r = [], i = 0, on = -1; s = String(s);
    while (i < s.length) {
      if (s[i] === '*' && s[i + 1] === '*') { if (on < 0) on = t.length; else { r.push([on, t.length]); on = -1; } i += 2; }
      else t += s[i++];
    }
    return { t: t, r: r };
  }
  X.plain = function (s) { return parse(s).t; };
  X.lines = function (s, w, size) { return Sh.wrap(parse(s).t, w / size); };
  // 画多行文字，返回下一行基线 y；o:{size, lh, width, hl 高亮色, color, anchor, bold}
  X.rich = function (g, x, y, s, o) {
    o = o || {};
    var p = parse(s), size = o.size || 14, lh = o.lh || Math.round(size * 1.45), ls = Sh.wrap(p.t, (o.width || 400) / size), pos = 0, hl = o.hl || C.amber;
    ls.forEach(function (ln, i) {
      var k = p.t.indexOf(ln, pos); if (k < 0) k = pos;
      pos = k + ln.length;
      var a = { x: x, y: y + i * lh, 'font-size': size };
      if (o.anchor) a['text-anchor'] = o.anchor;
      if (o.bold) a['font-weight'] = 700;
      var t = S('text', a, g); if (o.color) t.style.fill = o.color;
      var c = k, seg = p.r.filter(function (r) { return r[0] < k + ln.length && r[1] > k; });
      if (!seg.length) { t.textContent = ln; return; }
      function put(str, on) { if (!str) return; var sp = S('tspan', on ? { 'font-weight': 700 } : null, t); if (on) sp.style.fill = hl; sp.textContent = str; }
      seg.forEach(function (r) { var a0 = Math.max(r[0], k), b0 = Math.min(r[1], k + ln.length); put(p.t.slice(c, a0)); put(p.t.slice(a0, b0), true); c = b0; });
      put(p.t.slice(c, k + ln.length));
    });
    return y + ls.length * lh;
  };

  /* ---------- 自动排版的一栏卡片 ---------- */
  var BG = 3;
  function measure(cs, w, size, f) {
    var lh = Math.round(size * f), ts = size + 1.5;
    var hs = cs.map(function (c) {
      var b = [].concat(c[1] || []), h = c[0] ? Math.round(ts * 1.62) + 5 : 7, m = b.length > 1 && !(c[3] && c[3].nobullet);
      b.forEach(function (s, i) { h += X.lines((m ? '• ' : '') + s, w - 26, size).length * lh + (i < b.length - 1 ? BG : 0); });
      return h + 8;
    });
    return { lh: lh, ts: ts, hs: hs, sum: hs.reduce(function (a, b) { return a + b; }, 0) };
  }
  function drawCard(g, x, y, w, h, c, size, m, pad) {
    pad = pad || 0; h += pad;
    var col = c[2] || C.blue, G = S('g', null, g), b = [].concat(c[1] || []), mk = b.length > 1 && !(c[3] && c[3].nobullet);
    var r = S('rect', { x: x, y: y, width: w, height: h, class: 'kc', fill: 'none' }, G); S('path', { d: 'M' + x + ',' + (y + .9) + ' H' + (x + w), stroke: col, class: 'krule', fill: 'none' }, G);
    var ty; y += pad / 2;
    if (c[0]) { var tt = T(G, x + 1, y + Math.round(m.ts * 1.42), X.plain(c[0]), { 'font-size': m.ts, 'font-weight': 700, class: 'ct' }); tt.style.fill = col; ty = y + Math.round(m.ts * 1.62) + 5 + Math.round(size * .92); }
    else ty = y + 7 + Math.round(size * .98);
    ty += Math.round((m.lh - size * 1.3) / 2);
    b.forEach(function (s, i) {
      var hl = col === C.amber ? C.acc : C.amber, ind = size * .86, n0 = X.lines('• ' + s, w - 26, size).length, y0 = ty;
      if (mk && X.lines(s, w - 26 - ind, size).length <= n0) { S('circle', { cx: x + 1 + size * .2, cy: ty - size * .35, r: Math.max(1.5, size * .125), fill: col }, G); X.rich(G, x + 1 + ind, ty, s, { size: size, lh: m.lh, width: w - 26 - ind, hl: hl }); ty = y0 + n0 * m.lh; }
      else ty = X.rich(G, x + 1, ty, (mk ? '• ' : '') + s, { size: size, lh: m.lh, width: w - 26, hl: hl });
      if (i < b.length - 1) ty += BG;
    });
    y -= pad / 2; return { g: G, rect: r, x: x, y: y, w: w, h: h, bottom: y + h, color: col };
  }
  // o:{x,y,w,h, cards, max, min, t0, step}；返回 {cards, bottom, size, end}
  X.stack = function (g, q, o) {
    var cs = o.cards, n = cs.length, m, size, f, i, FS = [1.62, 1.55, 1.48, 1.42];
    var G0 = o.gap || 8;
    for (size = o.max || 15; size >= (o.min || 11.5); size -= .5) { m = measure(cs, o.w, size, 1.42); if (m.sum + (n - 1) * G0 <= o.h) break; }
    if (size < (o.min || 11.5)) { size = o.min || 11.5; m = measure(cs, o.w, size, 1.42); if (window.console) console.warn('卡片放不下：' + X.plain(cs[0][0]) + ' 需要 ' + Math.round(m.sum + (n - 1) * G0) + ' 只有 ' + Math.round(o.h)); }
    for (i = 0; i < FS.length; i++) { var m2 = measure(cs, o.w, size, FS[i]); if (m2.sum + (n - 1) * G0 <= o.h) { m = m2; break; } }
    var gap = n > 1 ? Math.max(6, Math.min(o.maxGap || 14, (o.h - m.sum) / (n - 1))) : 0, y = o.y, out = [], t = o.t0 == null ? 700 : o.t0;
    var left = Math.max(0, o.h - m.sum - gap * (n - 1)), pad = Math.min(o.maxPad == null ? 16 : o.maxPad, left / n);
    cs.forEach(function (c, k) {
      var cd = drawCard(g, o.x, y, o.w, m.hs[k], c, size, m, pad);
      out.push(cd); if (q) { q.show(cd.g, t); t += o.step || 900; }
      y += m.hs[k] + pad + gap;
    });
    return { cards: out, bottom: y - gap, size: size, end: t };
  };
  // 一排等高卡片：o:{x,y,w,h?, cards, gap}
  X.row = function (g, q, o) {
    var cs = o.cards, n = cs.length, gap = o.gap || 12, ws = o.ws || cs.map(function () { return (o.w - gap * (n - 1)) / n; }), size, ms, H, h = o.h || 200;
    for (size = o.max || (o.fill ? 17 : 14.5); size >= (o.min || 11.5); size -= .5) { ms = cs.map(function (c, i) { return measure([c], ws[i], size, 1.45); }); H = Math.max.apply(null, ms.map(function (m) { return m.sum; })); if (H <= h) break; }
    if (H > h && window.console) console.warn('横排卡片放不下：' + X.plain(cs[0][0]) + ' 需要 ' + Math.round(H) + ' 只有 ' + Math.round(h));
    if (size < (o.min || 11.5)) size = o.min || 11.5;
    var x = o.x, t = o.t0 == null ? 700 : o.t0, out = [];
    cs.forEach(function (c, i) { var cd = drawCard(g, x, o.y, ws[i], o.fill ? h : H, c, size, ms[i]); out.push(cd); if (q) { q.show(cd.g, t); t += o.step || 900; } x += ws[i] + gap; });
    return { cards: out, bottom: o.y + (o.fill ? h : H), size: size, end: t };
  };

  /* ---------- 题眼横条 ---------- */
  X.bannerH = function (s, w, size) { size = size || 14; return X.lines(s, w - 78, size).length * Math.round(size * 1.45) + 15; };
  X.banner = function (g, q, x, y, w, label, s, ms, o) {
    o = o || {}; var c = o.color || C.acc, size = o.size || 14, h = X.bannerH(s, w, size), G = S('g', null, g);
    S('rect', { x: x, y: y, width: w, height: h, class: 'kb', style: '--c:' + c }, G); S('rect', { x: x, y: y, width: 3, height: h, fill: c }, G);
    var a = T(G, x + 14, y + 7 + size, label, { 'font-size': size, 'font-weight': 700, class: 'ct' }); a.style.fill = c;
    X.rich(G, x + 13 + K.tw(label) * size + 12, y + 7 + size, s, { size: size, lh: Math.round(size * 1.45), width: w - 78, bold: true, hl: c });
    if (q) q.show(G, ms || 0);
    return { g: G, h: h, bottom: y + h };
  };
  X.title = function (g, s, ref, exam) {
    var t = T(g, 24, 37.5, s, { 'font-size': 20.5, class: 'ttl' });
    if (exam && exam.length) { var x = 24 + K.tw(s) * 21 + 16; [].concat(exam).forEach(function (e) { var p = K.pill(g, x, 34, e, { color: C.acc, size: 12, solid: true }); x += p.w + 6; }); }
    if (ref) T(g, 936, 36, '第 10 版 p' + ref, { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    return t;
  };

  /* ---------- 左图右卡 ---------- */
  X.split = function (g, q, o) {
    X.title(g, o.title || o.name, o.ref, o.exam);
    var fw = o.fw || 420, x0 = 20 + fw + 14, w = 940 - x0, kh = 0, t0 = o.t0 == null ? 800 : o.t0;
    if (o.frame !== false) S('rect', { x: 20, y: 52, width: fw, height: 474, rx: 14, class: 'pc' }, g);
    var F = S('g', { transform: 'translate(20,52)' }, g);
    var full = o.keyWide, kw = full ? 920 : w, ksz = o.keySize || 13.5;
    if (o.key) kh = X.bannerH(o.key, kw, ksz) + 9;
    var r = X.stack(g, q, { x: x0, y: 52, w: w, h: 474 - (full ? 0 : kh), cards: o.cards, max: o.max, min: o.min, t0: t0, step: o.step || 900 });
    if (o.key) X.banner(g, q, full ? 20 : x0, 526 - kh + 9, kw, o.keyLabel || '题眼', o.key, r.end, { size: ksz });
    o.fig(F, q, fw, 474);
    return r;
  };

  /* ---------- 要点文字（HTML） ---------- */
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }
  X.fmt = fmt;
  X.ul = function (b) { b = [].concat(b); return b.length > 1 ? '<ul>' + b.map(function (s) { return '<li>' + fmt(s) + '</li>'; }).join('') + '</ul>' : '<p>' + fmt(b[0]) + '</p>'; };
  X.table = function (head, rows) {
    return '<div class="tw"><table><tr>' + head.map(function (h) { return '<th>' + fmt(h) + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i ? '<td>' : '<td><b>') + fmt(c) + (i ? '</td>' : '</b></td>'); }).join('') + '</tr>'; }).join('') + '</table></div>';
  };
  X.html = function (o) {
    var h = '<h2>' + esc(o.name) + '</h2><p class="en">人卫第 10 版 p' + esc(o.ref || '') + '</p>';
    if (o.exam) h += '<p>' + [].concat(o.exam).map(function (e) { return '<span class="tag exam">' + esc(e) + '</span>'; }).join('') + '</p>';
    (o.cards || []).concat(o.extra || []).forEach(function (c) { h += (c[0] ? '<h3>' + fmt(c[0]) + '</h3>' : '') + X.ul(c[1]); });
    if (o.grid) h += X.table(o.grid[0], o.grid[1]);
    if (o.ans) h += '<h3>答题模板</h3><ol>' + o.ans.map(function (s) { return '<li>' + fmt(s) + '</li>'; }).join('') + '</ol>';
    if (o.key) h += '<div class="box tip"><b class="t">' + esc(o.keyLabel || '题眼') + '</b>' + fmt(o.key) + '</div>';
    if (o.warn) h += '<div class="box warn"><b class="t">易错</b>' + fmt(o.warn) + '</div>';
    if (o.diff) h += '<div class="box warn"><b class="t">与笔记不同</b>' + fmt(o.diff) + '</div>';
    return h + (o.more || '');
  };
  X.item = function (o) {
    var n = (o.cards || []).length;
    return {
      id: o.id, name: o.name, short: o.short, group: o.group, cap: X.plain(o.cap || o.key || ''),
      tourMs: o.tourMs || Math.max(11000, Math.round(((o.t0 == null ? 800 : o.t0) + n * (o.step || 900) + 1200) / 0.8 / 100) * 100),
      draw: o.draw ? function (g, q) { Sh.clearControls(); if (o.titled !== false) X.title(g, o.title || o.name, o.ref, o.exam); o.draw(g, q); } : function (g, q) { Sh.clearControls(); X.split(g, q, o); },
      html: X.html(o)
    };
  };
  X.page = function (cfg) { cfg.items = cfg.items.map(function (o) { return o.draw && o.html ? o : X.item(o); }); K.page(cfg); };
  X.cl = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  // 缓动的 0→1 进度：t 在 [a,b] 内
  X.pr = function (t, a, b) { return Sh.ease((t - a) / (b - a)); };
  // 标注线：从图上一点拉到文字
  X.tag = function (g, px, py, lx, ly, s, o) {
    o = o || {}; var G = S('g', null, g), c = o.color || C.ink, left = lx < px, size = o.size || 12.5;
    if (o.anchor) left = o.anchor === 'end';
    var ls = String(s).split('\n'), w = Math.max.apply(null, ls.map(function (l) { return K.tw(l); })) * size, x0 = left ? lx - w : lx, x1 = x0 + w, y1 = ly + (ls.length - 1) * Math.round(size * 1.3);
    var ex = px > x1 + 6 ? x1 + 5 : px < x0 - 6 ? x0 - 5 : Math.min(x1 - 4, Math.max(x0 + 4, px)), ey = px > x1 + 6 || px < x0 - 6 ? ly - size * .35 : py > ly ? y1 + size * .42 : ly - size * 1.05, d = 'M' + px + ',' + py + ' L' + ex.toFixed(1) + ',' + ey.toFixed(1);
    S('path', { d: d, fill: 'none', stroke: 'var(--halo)', 'stroke-width': 2.8, 'stroke-opacity': .55 }, G);
    S('path', { d: d, fill: 'none', stroke: o.lc || 'var(--ink)', 'stroke-width': .9, 'stroke-opacity': .85 }, G);
    S('circle', { cx: px, cy: py, r: 2.1, fill: o.lc || c, stroke: 'var(--halo)', 'stroke-width': .9 }, G);
    ls.forEach(function (ln, i) { var t = T(G, lx, ly + i * Math.round(size * 1.3), ln, { 'font-size': i ? size - .5 : size, 'text-anchor': left ? 'end' : 'start', 'font-weight': i ? 400 : 700, class: i ? 't-mut halo' : 'halo' }); if (!i) t.style.fill = c; });
    return G;
  };
  window.Sx = X;
})();
