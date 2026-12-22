/* 简答题思维导图引擎：b = [[分支, ['标签｜内容，{{关键词}}'...]]...]。window.Mind.mount({title, sub, items, quiz, table, tableName, groups}) */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, tw = K.tw;
  var BC = ['var(--mot)', 'var(--stt)', 'var(--dcml)', 'var(--cn)', 'var(--vis)', 'var(--cb)'];
  var QM = /[?&]qm=1\b/.test(location.search);

  // 叶子文字：标签｜内容，{{关键词}}
  function leafParts(s) {
    var p = s.split('｜'), lab = p[0], rest = p.slice(1).join('｜'), str = lab + '：', kinds = [], i, re = /\{\{([^}]+)\}\}/g, last = 0, m;
    for (i = 0; i < str.length; i++) kinds.push('L');
    function add(x, k) { str += x; for (i = 0; i < x.length; i++) kinds.push(k); }
    while ((m = re.exec(rest))) { add(rest.slice(last, m.index), null); add(m[1], 'K'); last = re.lastIndex; }
    add(rest.slice(last), null);
    return { str: str, kinds: kinds };
  }
  function wrapIdx(str, cap) {
    var re = /[\x21-\x7eμα-ω²³⁺⁻₀-₉–×≥≤℃]+|[\s\S]/g, m, lines = [], s = 0, w = 0;
    while ((m = re.exec(str))) {
      var tk = m[0], k = tw(tk);
      if (w + k > cap && w > 0 && !/^[，。、；：）！？”,.;:)%]/.test(tk)) { lines.push([s, m.index]); s = m.index; w = 0; if (tk === ' ') { s = m.index + 1; continue; } }
      w += k;
    }
    if (s < str.length) lines.push([s, str.length]);
    return lines;
  }
  function leafText(G, x, y, P, o, color) {
    var lines = wrapIdx(P.str, o.width / o.size), keys = [];
    lines.forEach(function (ln, li) {
      var t = S('text', { x: x, y: y + li * o.lh, 'font-size': o.size }, G), off = 0, i = ln[0];
      while (i < ln[1]) {
        var k = P.kinds[i], j = i; while (j < ln[1] && P.kinds[j] === k) j++;
        var sp = S('tspan', k ? { 'font-weight': 700 } : null, t); sp.textContent = P.str.slice(i, j);
        if (k === 'L') sp.style.fill = color;
        if (k === 'K') { sp.style.fill = 'var(--acc)'; keys.push({ t: t, cs: off, n: j - i, y: y + li * o.lh, ex: x + tw(P.str.slice(ln[0], i)) * o.size, ew: tw(P.str.slice(i, j)) * o.size }); }
        off += j - i; i = j;
      }
    });
    return { lines: lines.length, keys: keys };
  }

  function build(d, g, q) {
    var covers = [];
    T(g, 24, 34, d.q, { 'font-size': 18, class: 't-b' });
    T(g, 936, 45, d.p, { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' });
    var X0 = 412, W = 524, top = 52, avail = 530 - top, SZ, LH, LG, GAPB = 15, rows, total;
    // 先量高度，再选能放下的最大字号
    [16.5, 16, 15.5, 15, 14.5, 14, 13.5, 13, 12.5, 12].some(function (sz) {
      SZ = sz; LH = Math.round(sz * 1.4); LG = Math.round(sz * 0.66);
      rows = d.b.map(function (b) { return b[1].map(function (lf) { return wrapIdx(leafParts(lf).str, W / SZ).length; }); });
      total = 0; rows.forEach(function (r, i) { r.forEach(function (n) { total += n * LH + LG; }); if (i) total += GAPB; });
      return total <= avail;
    });
    var y = top + Math.max(0, (avail - total) / 2), mid = top + avail / 2;
    // 根节点
    var RG = S('g', null, g);
    S('rect', { x: 20, y: mid - 74, width: 200, height: 148, rx: 16, class: 'root' }, RG);
    var yk = Sh.block(RG, 120, mid - 34, d.k, { size: Math.min(22, Math.floor(178 / tw(d.k))), lh: 28, width: 184, attrs: { 'text-anchor': 'middle', class: 't-b' } });
    var yt = Sh.block(RG, 120, yk + 2, d.tag, { size: 12, lh: 16, width: 180, attrs: { 'text-anchor': 'middle', class: 't-mut' } });
    var cnt = T(RG, 120, Math.min(mid + 64, yt + 18), '得分点 0 / ' + d.n, { 'font-size': 13.5, 'text-anchor': 'middle', 'font-weight': 700 }); cnt.style.fill = 'var(--acc)';
    var got = 0, t = 600;
    d.b.forEach(function (b, bi) {
      var color = BC[bi % BC.length], leafs = [];
      b[1].forEach(function (lf, li) {
        var n = rows[bi][li], P = leafParts(lf), G = S('g', { opacity: 0 }, g), yy = y + SZ;
        var r = leafText(G, X0, yy, P, { size: SZ, lh: LH, width: W }, color);
        leafs.push({ G: G, y: yy - 5, keys: r.keys });
        y += n * LH + LG;
      });
      var yb = (leafs[0].y + leafs[leafs.length - 1].y) / 2;
      var BG = S('g', { opacity: 0 }, g);
      S('path', { d: 'M220,' + mid.toFixed(1) + ' C236,' + mid.toFixed(1) + ' 232,' + yb.toFixed(1) + ' 250,' + yb.toFixed(1), class: 'link', stroke: color }, BG);
      S('rect', { x: 250, y: yb - 18, width: 146, height: 36, rx: 11, fill: color }, BG);
      Sh.block(BG, 323, yb + (tw(b[0]) * 15 > 134 ? -3 : 5.5), b[0], { size: 15, lh: 17, width: 136, attrs: { 'text-anchor': 'middle', fill: 'var(--on)', 'font-weight': 700 } });
      q.show(BG, t, 320); t += 380;
      leafs.forEach(function (lf) {
        S('path', { d: 'M396,' + yb.toFixed(1) + ' C404,' + yb.toFixed(1) + ' 400,' + lf.y.toFixed(1) + ' ' + (X0 - 6) + ',' + lf.y.toFixed(1), class: 'link', stroke: color }, lf.G);
        S('circle', { cx: X0 - 5, cy: lf.y, r: 2.6, fill: color }, lf.G);
        q.show(lf.G, t, 320);
        q.at(t, function () { got++; cnt.textContent = '得分点 ' + got + ' / ' + d.n; lf.keys.forEach(function (k) { if (k.c && QM) cover(k, true); }); });
        t += 420;
      });
      y += GAPB;
      // 关键词遮挡块
      leafs.forEach(function (lf) {
        lf.keys.forEach(function (k) {
          var x0 = k.ex, x1 = k.ex + k.ew;
          try { x0 = k.t.getStartPositionOfChar(k.cs).x; x1 = k.t.getEndPositionOfChar(k.cs + k.n - 1).x; } catch (e) { }
          if (!(x1 > x0)) { x0 = k.ex; x1 = k.ex + k.ew; }
          k.c = S('rect', { x: (x0 - 2).toFixed(1), y: (k.y - SZ).toFixed(1), width: (x1 - x0 + 4).toFixed(1), height: SZ + 5, rx: 4, class: 'cov', opacity: 0, style: 'pointer-events:none' }, lf.G);
          k.c.addEventListener('click', function () { cover(k, false); });
          covers.push(k);
        });
      });
    });
    if (Sh.mode !== 'shot') {
      var tg = S('g', { class: 'tog' + (QM ? ' on' : ''), role: 'button', tabindex: 0 }, g);
      S('rect', { x: 20, y: 498, width: 200, height: 32, rx: 16 }, tg);
      var tt = T(tg, 120, 519, QM ? '显示全部关键词' : '遮住关键词自测', { 'font-size': 14, 'text-anchor': 'middle', 'font-weight': 700 });
      tg.addEventListener('click', function () {
        QM = !QM; tg.setAttribute('class', 'tog' + (QM ? ' on' : '')); tt.textContent = QM ? '显示全部关键词' : '遮住关键词自测';
        covers.forEach(function (k) { cover(k, QM); });
      });
    }
  }
  function cover(k, on) { if (!k.c) return; k.c.setAttribute('opacity', on ? 1 : 0); k.c.style.pointerEvents = on ? 'auto' : 'none'; }

  function html(d) {
    var s = '<h2>' + d.q + '</h2><p class="en">' + d.tag + '；' + d.p + '</p>';
    d.b.forEach(function (b) {
      s += '<h3>' + b[0] + '</h3><ul>' + b[1].map(function (lf) {
        var p = lf.split('｜');
        return '<li><b>' + p[0] + '</b>：' + p.slice(1).join('｜').replace(/\{\{([^}]+)\}\}/g, '<b>$1</b>') + '</li>';
      }).join('') + '</ul>';
    });
    return s + '<div class="box tip"><b class="t">答题</b>按分支分点写，每点先写标签，再写关键词；点左下角“遮住关键词自测”可以先默写再核对。</div>';
  }

  function mount(o) {
    var D = o.items; D.forEach(function (d) { d.n = d.b.reduce(function (s, b) { return s + b[1].length; }, 0); d.tourMs = Math.round((600 + d.b.length * 500 + d.n * 420 + 3600) / 100) * 100; });
    K.page({ title: o.title, sub: o.sub, items: D.map(function (d) { return { id: d.id, name: d.q, short: d.k, group: d.group, cap: d.tag, tourMs: d.tourMs, html: html(d), draw: function (g, q) { build(d, g, q); } }; }), defaultId: o.defaultId || D[0].id, quiz: o.quiz, table: o.table, tableName: o.tableName });
  }
  window.Mind = { mount: mount };
})();
