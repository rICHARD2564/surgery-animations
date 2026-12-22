/* 病例大题引擎：题干里的 [n:文字] 连到答题纸第 n 条依据。window.Cases.mount({title, sub, cases, html, quiz, table, tableName, defaultId}) */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C, NUM = K.NUM, tw = K.tw;
  var COL = { e: C.teal, c: C.red, b: C.purple };

  var STEP = 950, START = 700, LAB = 400, GAP = 550, ITEM = 450;
  function dur(c) {
    var t = START + LAB + c.ev.length * STEP + GAP;
    c.ls.forEach(function (l) { t += LAB + l.items.length * ITEM + GAP; });
    return t;
  }

  function parse(stem) {
    var str = '', kinds = [], re = /\[(\d):([^\]]+)\]/g, last = 0, m, i;
    function add(s, k) { str += s; for (i = 0; i < s.length; i++) kinds.push(k); }
    while ((m = re.exec(stem))) { add(stem.slice(last, m.index), null); add(m[2], m[1]); last = re.lastIndex; }
    add(stem.slice(last), null);
    return { str: str, kinds: kinds };
  }
  // 折行时保留每行在原文中的起止下标，才能把高亮对回原文
  function wrapIdx(str, cap) {
    var re = /[\x21-\x7eμα-ω²³⁴⁵⁶⁹⁺⁻₀-₉–×≥≤℃]+|[\s\S]/g, m, lines = [], s = 0, w = 0;
    while ((m = re.exec(str))) {
      var tk = m[0], k = tw(tk);
      if (w + k > cap && w > 0 && !/^[，。、；：）！？”,.;:)%]/.test(tk)) {
        lines.push([s, m.index]); s = m.index; w = 0;
        if (tk === ' ') { s = m.index + 1; continue; }
      }
      w += k;
    }
    if (s < str.length) lines.push([s, str.length]);
    return lines;
  }
  function richText(gT, gH, x, y, src, o) {
    var P = parse(src), size = o.size, lh = o.lh, lines = wrapIdx(P.str, o.width / size), pieces = {};
    lines.forEach(function (ln, li) {
      var yy = y + li * lh, t = S('text', { x: x, y: yy, 'font-size': size }, gT), off = 0, em = 0, i = ln[0];
      while (i < ln[1]) {
        var k = P.kinds[i], j = i;
        while (j < ln[1] && P.kinds[j] === k) j++;
        var s = P.str.slice(i, j), sp = S('tspan', null, t);
        sp.textContent = s;
        if (k) (pieces[k] = pieces[k] || []).push({ t: t, cs: off, n: j - i, sp: sp, y: yy, ex0: x + em * size, ex1: x + (em + tw(s)) * size });
        off += j - i; em += tw(s); i = j;
      }
    });
    Object.keys(pieces).forEach(function (k) {
      pieces[k].forEach(function (p) {
        var x0 = p.ex0, x1 = p.ex1;
        try { x0 = p.t.getStartPositionOfChar(p.cs).x; x1 = p.t.getEndPositionOfChar(p.cs + p.n - 1).x; } catch (e) { /* 用估算值 */ }
        if (!(x1 > x0)) { x0 = p.ex0; x1 = p.ex1; }
        p.x0 = x0; p.x1 = x1;
        p.r = S('rect', { x: (x0 - 2).toFixed(1), y: (p.y - size + 1).toFixed(1), width: (x1 - x0 + 4).toFixed(1), height: size + 6, rx: 4, 'fill-opacity': .2, opacity: 0 }, gH);
      });
    });
    return { pieces: pieces, end: y + (lines.length - 1) * lh };
  }

  // 右侧答题纸：按给定字号画一遍，返回各部件和底边，供自动选字号
  function sheet(parent, c, size) {
    var x = 492, W = 436, y = 74, g = S('g', null, parent), out = { g: g, ev: [], ls: [] }, lh = Math.round(size * 1.42);
    T(g, x, y, '答题纸', { 'font-size': 14, class: 't-b' });
    y += 4; c.qs.forEach(function (s) { y = Sh.block(g, x, y + 16, s, { size: 12, lh: 16, width: W, attrs: { class: 't-mut' } }) - 16; }); y += 8;
    var GH = S('g', null, g); out.dxh = GH;
    var h = '一、诊断：', hw = tw(h) * 15 + 2;
    T(GH, x, y + 15, h, { 'font-size': 15, class: 't-b' }).style.fill = C.acc;
    var GA = S('g', null, g); out.dxa = GA;
    y = Sh.block(GA, x, y + 15, c.dx, { size: 15, lh: 20, width: W, first: (W - hw) / 15, indent: hw, attrs: { class: 't-b' } }) - 15 + 1;
    [].forEach.call(GA.childNodes, function (t) { t.style.fill = C.acc; });
    var GL = S('g', null, GH), lx = x;
    T(GL, lx, y + 13, '诊断依据', { 'font-size': 12, class: 't-mut' }); lx += 58;
    [['病史', 'e'], ['体征', 'c'], ['检查', 'b']].forEach(function (d) {
      S('circle', { cx: lx + 5, cy: y + 9, r: 4.5, fill: COL[d[1]] }, GL);
      T(GL, lx + 13, y + 13, d[0], { 'font-size': 12, class: 't-mut' }); lx += 13 + tw(d[0]) * 12 + 14;
    });
    y += 19;
    c.ev.forEach(function (e, j) {
      var G = S('g', null, g), color = COL[e[0]], yy = y + size + 1, one = tw(NUM[j] + ' ' + e[1] + ' → ' + e[2]) * size < W - 6;
      var tx = S('text', { x: x + 4, y: yy, 'font-size': size }, G);
      var a = S('tspan', { 'font-weight': 700 }, tx); a.textContent = NUM[j] + ' '; a.style.fill = color;
      S('tspan', null, tx).textContent = e[1];
      if (one) {
        var ar = S('tspan', null, tx); ar.textContent = ' → '; ar.style.fill = 'var(--mut)';
        var st = S('tspan', { 'font-weight': 700 }, tx); st.textContent = e[2]; st.style.fill = color;
        y += lh + 1;
      } else {
        T(G, x + 22, yy + lh - 1, '→ ' + e[2], { 'font-size': size, 'font-weight': 700 }).style.fill = color;
        y += lh * 2;
      }
      out.ev.push({ g: G, ay: yy - 4, color: color });
    });
    y += 6;
    c.ls.forEach(function (l) {
      var H = S('g', null, g), its = [];
      T(H, x, y + 14, l.h, { 'font-size': 14, class: 't-b' }).style.fill = l.c;
      y += 18;
      l.items.forEach(function (it) {
        var G = S('g', null, g);
        var B = S('g', null, G); T(B, x + 4, y + size, '•', { 'font-size': size }).style.fill = l.c;
        y = Sh.block(G, x + 16, y + size, it, { size: size, lh: lh, width: W - 18 }) - size + 1;
        its.push(G);
      });
      y += 6;
      out.ls.push({ h: H, items: its });
    });
    out.bottom = y - 6;
    return out;
  }

  function build(c, g, q) {
    T(g, 24, 34, c.title, { 'font-size': 18, class: 't-b' });
    S('rect', { x: 20, y: 48, width: 444, height: 484, rx: 12, class: 'pc' }, g);
    S('rect', { x: 476, y: 48, width: 464, height: 484, rx: 12, class: 'pc' }, g);
    T(g, 36, 74, '题干', { 'font-size': 14, class: 't-b' });
    T(g, 448, 74, c.src, { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    var gH = S('g', null, g), gT = S('g', null, g);
    var RT = richText(gT, gH, 36, 100, c.stem, { size: 14, lh: 22, width: 410 });
    var dy = RT.end + 14;
    S('line', { x1: 32, y1: dy, x2: 452, y2: dy, class: 'sep', 'stroke-dasharray': '4 4' }, g);
    var avail = 526 - (dy + 8), s = Math.min(1, avail / 260);
    var D = S('g', { transform: 'translate(' + (26 + (432 - 432 * s) / 2).toFixed(1) + ',' + (dy + 8 + Math.max(0, (avail - 260 * s) / 2)).toFixed(1) + ') scale(' + s.toFixed(3) + ')' }, g);
    var M = c.draw(D) || {}, gC = S('g', null, g), sh = null, conns = [];
    [13, 12.5, 12, 11.5, 11].some(function (sz) { if (sh) sh.g.remove(); sh = sheet(g, c, sz); return sh.bottom <= 526; });
    if (sh.bottom > 528) console.warn('答题纸超高', c.id, sh.bottom);

    var t = START;
    function mark(k, ms) {
      (M[k] || []).forEach(function (m) { if (typeof m === 'function') q.at(ms, m); else q.show(m, ms); });
    }
    q.show(sh.dxh, t); t += LAB;
    c.ev.forEach(function (e, j) {
      var k = String(j + 1), color = COL[e[0]], ev = sh.ev[j], at = t;
      q.show(ev.g, at);
      q.at(at, function () {
        (RT.pieces[k] || []).forEach(function (p) { p.r.setAttribute('fill', color); Sh.fade(p.r, 1, 350); p.sp.style.fill = color; p.sp.style.fontWeight = 700; });
      });
      var p = (RT.pieces[k] || [])[0];
      if (p) {
        var x1 = p.x1 + 3, y1 = p.y - 5, x2 = 490, y2 = ev.ay, mx = (x1 + x2) / 2;
        var path = S('path', { d: 'M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' C' + mx.toFixed(1) + ',' + y1.toFixed(1) + ' ' + mx.toFixed(1) + ',' + y2.toFixed(1) + ' ' + x2 + ',' + y2.toFixed(1), class: 'conn', stroke: color, opacity: 0 }, gC);
        var len = 400; try { len = path.getTotalLength(); } catch (er) { }
        path.setAttribute('stroke-dasharray', len.toFixed(1)); path.setAttribute('stroke-dashoffset', len.toFixed(1));
        conns.push({ p: path, len: len, t0: at });
      }
      mark(k, at); t += STEP;
    });
    q.show(sh.dxa, t); mark('dx', t); t += GAP;
    sh.ls.forEach(function (l, i) {
      q.show(l.h, t); mark('l' + i, t); t += LAB;
      l.items.forEach(function (G) { q.show(G, t); t += ITEM; });
      t += GAP;
    });
    q.tick = function (now) {
      conns.forEach(function (cn) {
        var u = (now - cn.t0) / 550;
        if (u < 0) return;
        cn.p.setAttribute('stroke-dashoffset', (cn.len * (1 - Math.min(1, u))).toFixed(1));
        cn.p.setAttribute('opacity', (u < 1 ? 0.95 : Math.max(0.16, 0.95 - (u - 2.2) * 0.8)).toFixed(2));
      });
    };
  }

  /* ========== 每题配图（432×260），返回 { 依据序号: [元素或函数] } ========== */
  function add(M, k, el) { (M[k] = M[k] || []).push(el); return el; }
  function capt(G, s) { K.text(G, 0, 12, s, { size: 12, cls: 't-mut' }); }
  function bar(G, x, y, w, h, s, color, size) {
    var B = S('g', null, G);
    S('rect', { x: x, y: y, width: w, height: h, rx: h / 2, fill: color, 'fill-opacity': .85 }, B);
    T(B, x + w / 2, y + h / 2 + (size || 12) * .36, s, { 'font-size': size || 12, 'text-anchor': 'middle', 'font-weight': 700, fill: 'var(--on)' });
    return B;
  }
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  function ans(rows) { return rows.map(function (r) { return '<h3>' + r[0] + '</h3>' + (Array.isArray(r[1]) ? '<ul>' + r[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '<p>' + r[1] + '</p>'); }).join(''); }
  function warn(s, t) { return '<div class="box warn"><b class="t">' + (t || '易错') + '</b>' + s + '</div>'; }
  function mount(o) {
    o.cases.forEach(function (c) { if (!c.tourMs) c.tourMs = Math.round((dur(c) + 3600) / 100) * 100; });
    K.page({ title: o.title, sub: o.sub, items: o.cases.map(function (c) { return { id: c.id, name: c.name, short: c.short, group: c.group, cap: c.cap, tourMs: c.tourMs, html: c.html, draw: function (g, q) { build(c, g, q); } }; }), defaultId: o.defaultId || o.cases[0].id, quiz: o.quiz, table: o.table, tableName: o.tableName });
  }
  window.Cases = { build: build, add: add, capt: capt, bar: bar, rnd: rnd, ans: ans, warn: warn, mount: mount };
})();
