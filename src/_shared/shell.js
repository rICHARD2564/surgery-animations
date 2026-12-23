/* 外科学图解 · 共用外壳：布局、#代号路由、嵌入/截图/巡演模式、统一时钟、淡入淡出、自测题 */
(function () {
  'use strict';
  var H = document.documentElement;
  var Q = new URLSearchParams(location.search);
  var MODE = Q.has('shot') ? 'shot' : (Q.has('embed') ? 'embed' : 'full');
  if (MODE !== 'full') H.classList.add('embed');
  if (MODE === 'shot') H.classList.add('shot');
  var TOUR = Q.has('tour');
  var NS = 'http://www.w3.org/2000/svg';
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 小工具 ---------- */
  function S(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function E(tag, attrs, parent, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }
  function T(parent, x, y, str, attrs) {
    var a = { x: x, y: y };
    for (var k in attrs || {}) a[k] = attrs[k];
    var t = S('text', a, parent);
    t.textContent = str;
    return t;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // Catmull-Rom 平滑曲线：pts=[[x,y],...]
  function smooth(pts, closed, k) {
    k = k == null ? 1 : k;
    var n = pts.length, d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    var last = closed ? n : n - 1;
    for (var i = 0; i < last; i++) {
      var p0 = pts[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[closed ? (i + 2) % n : Math.min(i + 2, n - 1)];
      var c1x = p1[0] + (p2[0] - p0[0]) / 6 * k, c1y = p1[1] + (p2[1] - p0[1]) / 6 * k;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6 * k, c2y = p2[1] - (p3[1] - p1[1]) / 6 * k;
      d += 'C' + c1x.toFixed(1) + ',' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d + (closed ? 'Z' : '');
  }
  function mirror(pts, cx) { return pts.map(function (p) { return [2 * cx - p[0], p[1]]; }); }
  // 按“全角字宽”折行；标点不放行首。first/rest 为每行可容纳的全角字数
  // 按中文字宽折行：英文/数字连写（如 IVIg、10%–15%、0.4 g/kg）不拆开，行首不放标点，行尾不留左括号
  // 字宽（全角为 1）：用画布按实际字体测量并缓存；测不了时退回估算
  var MC = null, MW = {};
  function cw1(ch) {
    if (MW[ch] != null) return MW[ch];
    var v = 0;
    try {
      if (!MC) { MC = document.createElement('canvas').getContext('2d'); MC.font = '600 100px ' + getComputedStyle(document.documentElement).getPropertyValue('--font'); }
      v = MC.measureText(ch).width / 100;
    } catch (e) { }
    if (!(v > 0)) v = /[\x00-\xff]/.test(ch) ? 0.56 : 1;
    return MW[ch] = v;
  }
  function tw(s) { var n = 0; Array.from(String(s)).forEach(function (ch) { n += cw1(ch); }); return n; }
  var CLOSE = /^[，。、；：）》】！？”,.;:)%]/, OPEN = /^[（“(《【]+$/;
  function wrap(str, first, rest) {
    var lines = [], cur = [], w = 0, cap = first;
    rest = rest || first;
    var toks = String(str).match(/\n|[\x21-\x7eμα-ω²³¹⁰⁴-⁹⁺⁻₀-₉–×≥≤℃]+|[\ud800-\udbff][\udc00-\udfff]\ufe0f?|[\s\S]/g) || [];
    function put() { lines.push(cur.join('').replace(/\s+$/, '')); }
    function brk(tail) {     // 换行；行尾的左括号和 tail 一起带到下一行
      var carry = tail || [];
      while (cur.length > 1 && OPEN.test(cur[cur.length - 1])) carry.unshift(cur.pop());
      put(); cur = carry; w = tw(carry.join('')); cap = rest;
    }
    toks.forEach(function (tk) {
      if (tk === '\n') { put(); cur = []; w = 0; cap = rest; return; }
      var k = tw(tk);
      if (w + k > cap && cur.length) {
        if (CLOSE.test(tk)) {
          // 标点不放行首：略微出头就挂在行尾，出头太多则连同前一个字移到下一行
          if (w + k > cap + .55 && cur.length > 2) { var back = [cur.pop()]; while (cur.length > 1 && CLOSE.test(back[0])) back.unshift(cur.pop()); brk(back); }
        } else if (k > rest) {   // 超长英文串：逐字拆
          for (var i = 0; i < tk.length; i++) { var c = tk[i], cw = tw(c); if (w + cw > cap && cur.length) brk(); cur.push(c); w += cw; }
          return;
        } else { brk(); if (tk === ' ') return; }
      }
      cur.push(tk); w += k;
    });
    if (cur.length) lines.push(cur.join(''));
    return lines;
  }
  // 多行文字块：返回下一行的 y
  function block(parent, x, y, str, o) {
    o = o || {};
    var size = o.size || 14, lh = o.lh || Math.round(size * 1.42), width = o.width || 240;
    var lines = wrap(str, o.first || width / size, width / size);
    lines.forEach(function (ln, i) {
      var a = { 'font-size': size };
      for (var k in o.attrs || {}) a[k] = o.attrs[k];
      T(parent, i === 0 && o.indent ? x + o.indent : x, y + i * lh, ln, a);
    });
    return y + lines.length * lh;
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(t) { t = clamp(t, 0, 1); return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ---------- 统一时钟（截图录像时可手动步进） ---------- */
  var clock = { t: 0, playing: !REDUCED, manual: false, speed: 1 };
  var subs = [], tweens = new Map(), last = 0;
  function fire(dt) {
    tweens.forEach(function (tw, el) {
      tw.t += dt;
      var k = Math.min(1, tw.t / tw.ms), e = 1 - Math.pow(1 - k, 3);   // 先快后慢，落位更柔和
      el.setAttribute(tw.attr, (tw.from + (tw.to - tw.from) * e).toFixed(3));
      if (tw.rise) el.style.translate = k < 1 ? '0 ' + (tw.rise * (1 - e)).toFixed(2) + 'px' : '';
      if (k >= 1) tweens.delete(el);
    });
    for (var i = 0; i < subs.length; i++) { try { subs[i](clock.t, dt); } catch (e) { console.error(e); } }
  }
  function loop(ts) {
    if (!clock.manual) {
      var dt = last ? Math.min(64, ts - last) : 0; last = ts;
      if (clock.playing && dt > 0) { clock.t += dt * clock.speed; fire(dt * clock.speed); }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  window.__manualClock = function () { clock.manual = true; clock.playing = true; return true; };
  window.__advance = function (ms) { clock.t += ms; fire(ms); return clock.t; };
  // 淡入淡出：暂停时立即生效。卡片（含方框的组）淡入时顺带上浮几像素
  function fade(el, to, ms, attr) {
    if (!el) return;
    attr = attr || 'opacity';
    if (!clock.playing || ms === 0) { drop(el); el.setAttribute(attr, to); return; }
    var tw = tweens.get(el);
    if (tw && tw.attr === attr && tw.to === to) return;   // 已经在去同一目标的路上
    var cur = parseFloat(el.getAttribute(attr));
    if (isNaN(cur)) cur = 1;
    if (Math.abs(cur - to) < 1e-3) { drop(el); el.setAttribute(attr, to); return; }
    var rise = attr === 'opacity' && to >= .5 && cur < .06 && el.tagName === 'g' && el.querySelector('rect') ? 9 : 0;
    tweens.set(el, { from: cur, to: to, t: 0, ms: ms || 300, attr: attr, rise: rise });
  }
  function drop(el) { var tw = tweens.get(el); if (tw && tw.rise) el.style.translate = ''; tweens.delete(el); }
  function settle() { tweens.forEach(function (tw, el) { el.setAttribute(tw.attr, tw.to); if (tw.rise) el.style.translate = ''; }); tweens.clear(); }

  /* ---------- 质感：组织与卡片的渐变，样式表用 url(#g-…)、url(#k-…) 引用 ---------- */
  var TISSUE = 'skin skin2 tis tis2 gm wm csf bone lung fat musc kid blad brain blood vein'.split(' ');
  var TONES = 'lesion acc mot stt dcml cn sym cb vis ok deep jaun warn mut bg2 ink blood vein tipline'.split(' ');
  function paint() {
    if (document.getElementById('paint')) return;
    var svg = S('svg', { id: 'paint', width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute' }, document.body), d = S('defs', null, svg);
    function stops(g, list) { list.forEach(function (s) { S('stop', { offset: s[0], style: 'stop-color:' + s[1] + (s[2] != null ? ';stop-opacity:' + s[2] : '') }, g); }); }
    TISSUE.forEach(function (n) {   // 左上受光、右下收暗
      stops(S('radialGradient', { id: 'g-' + n, cx: .34, cy: .24, r: .92 }, d), [[0, 'color-mix(in srgb,var(--hi) var(--hi-p),var(--' + n + '))'], [.52, 'var(--' + n + ')'], [1, 'color-mix(in srgb,var(--lo) var(--lo-p),var(--' + n + '))']]);
    });
    TONES.forEach(function (n) {
      stops(S('linearGradient', { id: 'k-' + n, x1: 0, y1: 0, x2: 1, y2: .9 }, d), [[0, 'color-mix(in srgb,var(--' + n + ') var(--tone-a),var(--pan))'], [1, 'color-mix(in srgb,var(--' + n + ') var(--tone-b),var(--pan))']]);
    });
    stops(S('linearGradient', { id: 'g-card', x1: 0, y1: 0, x2: .35, y2: 1 }, d), [[0, 'var(--card-a)'], [1, 'var(--card-b)']]);
    stops(S('linearGradient', { id: 'g-hair', x1: .2, y1: 0, x2: .7, y2: 1 }, d), [[0, '#6b4c44'], [1, '#33232b']]);
    stops(S('linearGradient', { id: 'g-brand', x1: 0, y1: 0, x2: 1, y2: 1 }, d), [[0, 'var(--brand)'], [1, 'var(--brand2)']]);
    stops(S('linearGradient', { id: 'g-shirt', x1: .1, y1: 0, x2: .7, y2: 1 }, d), [[0, '#b3bbff'], [.55, '#919cfa'], [1, '#6f79d6']]);
    stops(S('linearGradient', { id: 'g-cloth', x1: 0, y1: 0, x2: .3, y2: 1 }, d), [[0, '#8b9ad8'], [1, '#4f5f9e']]);
  }

  /* ---------- 场景修饰：给较大的实心图形加明暗、给标题加色条。只改外观，不动坐标和内容 ---------- */
  var VOL = {}, volN = 0, SKIP = /^(none|transparent|currentColor|url\(|var\(--(pan2?|line|scr|ink|mut|on|air|card|bg)\b|#f{3,6}$|#0{3,6}$|#111|#222|rgb\(1[0-9],)/i;
  function volume(el) {
    if (el.__own == null) el.__own = !!el.style.fill;   // 页面自己用内联样式上色的，不碰
    if (el.__own) return;
    if (el.style.fill) el.style.fill = '';
    var f = el.getAttribute('fill'), m, op = el.getAttribute('fill-opacity');
    if (!f || SKIP.test(f) || (op != null && +op < .6)) return;
    if ((m = f.match(/ (\d+)%,var\(--pan2?\)\)$/)) && +m[1] < 17) return;   // 淡底色块保持平涂
    if (TISSUE.indexOf((f.match(/^var\(--([\w-]+)\)$/) || [])[1]) >= 0) return;   // 组织色由样式表处理
    var b; try { b = el.getBBox(); } catch (e) { return; }
    if (b.width < 27 || b.height < 27) return;
    if (!VOL[f]) {
      var id = VOL[f] = 'v-' + (++volN), g = S('radialGradient', { id: id, cx: .34, cy: .24, r: .92 }, document.querySelector('#paint defs'));
      [[0, 'color-mix(in srgb,#fff var(--vh),' + f + ')'], [.5, f], [1, 'color-mix(in srgb,#0b1030 var(--vl),' + f + ')']].forEach(function (s) { S('stop', { offset: s[0], style: 'stop-color:' + s[1] }, g); });
    }
    el.style.fill = 'url(#' + VOL[f] + ')';
  }
  function dress(n) {
    if (n.nodeType !== 1 || (n.closest && n.closest('defs,clipPath,mask,pattern,marker,.flat'))) return;
    if (/^(path|ellipse|circle|polygon)$/.test(n.tagName)) volume(n);
    else if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('path,ellipse,circle,polygon'), function (e) { if (!e.closest('defs,clipPath,mask,pattern,marker,.flat')) volume(e); });
  }
  function watch(svg) {
    if (!window.MutationObserver) return;
    new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'attributes') dress(m.target); else [].forEach.call(m.addedNodes, dress); }); }).observe(svg, { childList: true, subtree: true, attributes: true, attributeFilter: ['fill'] });
  }
  // 左上角的场景标题：前面加一条主色竖条，文字右移让位
  function headline(svg) {
    var ts = svg.querySelectorAll('text');
    for (var i = 0; i < Math.min(ts.length, 30); i++) {
      var t = ts[i], x = +t.getAttribute('x'), y = +t.getAttribute('y'), fs = +t.getAttribute('font-size');
      if (fs < 17 || fs > 21 || x < 16 || x > 30 || y < 26 || y > 42 || /middle|end/.test(t.getAttribute('text-anchor') || '') || t.closest('[transform]')) continue;
      t.parentNode.insertBefore(S('rect', { x: x, y: y - 16.5, width: 4.5, height: 20, rx: 2.2, fill: 'url(#g-brand)' }), t); t.setAttribute('x', x + 13);
      return;
    }
  }

  /* ---------- 正面头像底子：耳、脸、头发、腮红；眼睛另画。rx、ry 是脸的半宽和半高 ---------- */
  function headBase(g, cx, cy, rx, ry, o) {
    o = o || {};
    var G = S('g', null, g), n = function (v) { return v.toFixed(1); }, skin = o.skin || 'var(--skin)';
    function d(str) { return str.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { return n(cx + a * rx) + ',' + n(cy + b * ry); }); }
    ['M.96,-.16 C1.17,-.26 1.21,.12 1.1,.27 C1.06,.35 .98,.34 .94,.26 Z', 'M-.96,-.16 C-1.17,-.26 -1.21,.12 -1.1,.27 C-1.06,.35 -.98,.34 -.94,.26 Z'].forEach(function (p) { S('path', { d: d(p), fill: skin, stroke: 'var(--skin-edge)', 'stroke-width': 1.1 }, G); });
    var f = S('path', { d: d('M0,-1 C.62,-1 1,-.62 1,-.12 C1,.28 .87,.58 .58,.8 C.4,.94 .2,1 0,1 C-.2,1 -.4,.94 -.58,.8 C-.87,.58 -1,.28 -1,-.12 C-1,-.62 -.62,-1 0,-1 Z'), fill: skin, stroke: 'var(--skin-edge)', 'stroke-width': 1.2 }, G);
    if (o.blush !== false) [-.54, .54].forEach(function (k) { S('ellipse', { cx: n(cx + k * rx), cy: n(cy + .3 * ry), rx: n(.2 * rx), ry: n(.1 * ry), fill: '#ff6f7d', 'fill-opacity': .18 }, G); });
    if (o.hair !== false) S('path', { d: d('M-1.02,-.06 C-1.16,-.86 -.6,-1.15 .02,-1.14 C.64,-1.15 1.18,-.84 1.02,-.06 C.97,-.34 .87,-.52 .69,-.66 C.36,-.56 -.2,-.54 -.5,-.7 C-.76,-.54 -.95,-.34 -1.02,-.06 Z'), fill: 'url(#g-hair)' }, G);
    G.face = f;
    return G;
  }
  function eye(g, x, y, r, o) {   // r：眼白半宽
    o = o || {}; var G = S('g', null, g), h = r * .56, dx = o.dx || 0, dy = o.dy || 0;
    S('path', { d: 'M' + (x - r) + ',' + y + ' Q' + x + ',' + (y - h * 2) + ' ' + (x + r) + ',' + y + ' Q' + x + ',' + (y + h * 1.7) + ' ' + (x - r) + ',' + y + ' Z', fill: '#fff', stroke: '#5a3430', 'stroke-width': .8 }, G);
    S('circle', { cx: x + dx, cy: y + dy, r: r * .48, fill: '#5b3a24' }, G); S('circle', { cx: x + dx, cy: y + dy, r: r * (o.pupil || .22), fill: '#0d0d12' }, G); S('circle', { cx: x + dx + r * .16, cy: y + dy - r * .17, r: r * .11, fill: '#fff' }, G);
    S('path', { d: 'M' + (x - r * 1.05) + ',' + (y + r * .06) + ' Q' + x + ',' + (y - h * 2.15) + ' ' + (x + r * 1.05) + ',' + (y + r * .06), fill: 'none', stroke: '#33211f', 'stroke-width': r * .13, 'stroke-linecap': 'round' }, G);
    if (o.brow !== false) S('path', { d: 'M' + (x - r * 1.1) + ',' + (y - r * 1.08) + ' Q' + x + ',' + (y - r * 1.62) + ' ' + (x + r * 1.1) + ',' + (y - r * 1.08), fill: 'none', stroke: '#3a2830', 'stroke-width': r * .24, 'stroke-linecap': 'round' }, G);
    return G;
  }

  /* ---------- 页面挂载 ---------- */
  var ICON = {
    play: '<path d="M8.2 5.1v13.8c0 .9 1 1.4 1.7.9l10.3-6.9c.7-.4.7-1.4 0-1.8L9.9 4.2c-.7-.5-1.7 0-1.7.9z"/>',
    pause: '<rect x="6.3" y="4.8" width="4.2" height="14.4" rx="1.4"/><rect x="13.5" y="4.8" width="4.2" height="14.4" rx="1.4"/>',
    replay: '<path d="M4.2 12.3a7.9 7.9 0 1 0 2.3-6L4 8.7M4 4v4.7h4.7"/>',
    prev: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>', next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
    out: '<path d="M14.5 4H20v5.5M20 4l-8.5 8.5M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[n] + '</svg>'; }
  /* 选项打乱：按题干算出固定顺序，刷新后不变；数字型选项保持从小到大，“以上都是”类不动。返回新下标 → 原下标的排列，或 null */
  function mixOrder(q) {
    var n = q.o.length, num = q.o.filter(function (s) { return /^[<>≤≥约+−]?\s*\d/.test(s); }).length;
    if (n < 3 || num >= n - 1 || q.o.some(function (s) { return /以上|上述|都是|都对|均/.test(s) && s.length < 8; })) return null;
    var h = 2166136261, i, j, t, p = []; for (i = 0; i < q.q.length; i++) { h ^= q.q.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    for (i = 0; i < n; i++) p.push(i);
    for (i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 13), 1540483477) >>> 0; h = (h ^ (h >>> 15)) >>> 0; j = h % (i + 1); t = p[i]; p[i] = p[j]; p[j] = t; }
    return p;
  }
  function mixOpts(q) {
    if (q.mixed) return q; var p = mixOrder(q), r = {}, k; for (k in q) r[k] = q[k]; r.mixed = true; if (!p) return r;
    r.o = p.map(function (i) { return q.o[i]; }); r.a = p.indexOf(q.a); return r;
  }

  /* ---------- 页面挂载 ---------- */
  var cfg, cur = null, byId = {}, chips = [], ui = {}, tourList = null, tourIdx = 0;
  var cfg, cur = null, byId = {}, chips = [], ui = {}, tourList = null, tourIdx = 0;
  function mount(c) {
    cfg = c; if (c.quiz) c.quiz = c.quiz.map(mixOpts);
    c.items.forEach(function (it) { byId[it.id] = it; });
    window.__items = c.items.map(function (it) { return { id: it.id, name: it.name, group: it.group || '', cap: it.cap || '', tourMs: it.tourMs || c.tourMs || 9000 }; });
    window.__meta = { title: c.title, sub: c.sub || '', tableName: c.tableName || '', quiz: c.quiz || [] };
    E('link', { rel: 'icon', href: 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='9' fill='#56d8ea'/><path d='M12.5 9.5 22.5 16l-10 6.5z' fill='#10152c'/></svg>") }, document.head);
    paint();
    if (TOUR) H.classList.add('tour');
    var app = document.getElementById('app');
    app.innerHTML = '';
    var hd = E('header', { class: 'top' }, app);
    E('h1', null, hd, esc(c.title) + (c.sub ? '<small>' + esc(c.sub) + '</small>' : ''));
    E('a', { class: 'home', href: location.protocol === 'file:' ? 'https://richard2564.github.io/surgery-animations/' : './' }, hd, '全部图解');
    var lay = E('div', { class: 'layout' }, app);
    var card = E('section', { class: 'card stagecard' }, lay);
    buildNav(card, c);

    var stage = E('div', { class: 'stage', id: 'stage' }, card);
    ui.full = E('a', { id: 'full', href: '#', target: '_blank', rel: 'noopener' }, stage, '完整版 ↗');
    ui.svg = S('svg', { class: 'main', viewBox: c.viewBox || '0 0 960 540', role: 'img', 'aria-label': c.title, preserveAspectRatio: 'xMidYMid meet' }, stage);
    var bar = E('div', { class: 'bar' }, card);
    ui.prog = E('i', null, E('div', { class: 'prog', 'aria-hidden': 'true' }, bar));
    ui.play = E('button', { type: 'button', class: 'play', title: '暂停 / 播放' }, bar);
    ui.play.addEventListener('click', function () { setPlaying(!clock.playing); });
    ui.cap = E('div', { class: 'cap', 'aria-live': 'polite' }, bar);
    var tools = E('div', { class: 'tools' }, bar);
    function tool(n, title, f, cls) { var b = E('button', { type: 'button', class: 'tool' + (cls ? ' ' + cls : ''), title: title, 'aria-label': title }, tools, icon(n)); b.addEventListener('click', f); return b; }
    if (c.items.length > 1) { tool('prev', '上一个', function () { step(-1); }, 'step'); tool('next', '下一个', function () { step(1); }, 'step'); }
    ui.replay = tool('replay', '从头播放', function () { replay(); });
    if (window.self !== window.top) ui.out = E('a', { class: 'tool', title: '在浏览器里放大看', 'aria-label': '在浏览器里放大看', href: '#', target: '_blank', rel: 'noopener' }, tools, icon('out'));
    ui.shottitle = E('div', { class: 'shottitle' }, bar, esc(c.title));
    ui.ctrl = ui.extra = E('div', { class: 'ctrl' }, card);
    syncPlay();

    var panel = E('aside', { class: 'card panel' }, lay);
    var tabs = E('div', { class: 'tabs', role: 'tablist' }, panel);
    ui.panes = {};
    var tabDefs = [['info', '要点']];
    if (c.table) tabDefs.push(['table', c.tableName || '对照表']);
    if (c.quiz && c.quiz.length) tabDefs.push(['quiz', '自测 · ' + c.quiz.length + ' 题']);
    ui.tabBtns = {};
    tabDefs.forEach(function (td) {
      var b = E('button', { type: 'button', role: 'tab' }, tabs, td[1]);
      b.addEventListener('click', function () { showTab(td[0]); });
      ui.tabBtns[td[0]] = b;
      ui.panes[td[0]] = E('div', { class: 'pane', role: 'tabpanel' }, panel);
    });
    if (c.table) ui.panes.table.innerHTML = typeof c.table === 'function' ? c.table() : c.table;
    if (c.quiz && c.quiz.length) quiz(ui.panes.quiz, c.quiz);
    showTab('info');
    E('footer', { class: 'note' }, app, c.note || '示意图为教学简化，曲线、比例与位置为近似；临床要点依据人卫《外科学》第 10 版（陈孝平、张英泽、兰平主编）常见考点整理，请以所用教材为准。');

    watch(ui.svg);
    if (c.init) c.init(ui.svg, api);
    var ids = c.items.map(function (i) { return i.id; });
    if (TOUR) {
      var tl = Q.get('tour');
      tourList = tl && tl !== '1' ? tl.split(',').filter(function (x) { return byId[x]; }) : (c.tour || ids);
      tourIdx = 0;
      select(tourList[0]);
    } else select(idFromHash() || c.defaultId || ids[0]);
    window.addEventListener('hashchange', function () { var id = idFromHash(); if (id && id !== cur) select(id); });
    window.addEventListener('resize', foldNav);
    subs.push(function (t) {
      var it = byId[cur], dur = (it && it.tourMs) || cfg.tourMs || 9000, k = clamp(t / dur, 0, 1);
      ui.prog.style.transform = 'scaleX(' + (tourList ? (tourIdx + k) / tourList.length : k).toFixed(4) + ')';
      if (tourList && t > dur) { tourIdx = (tourIdx + 1) % tourList.length; select(tourList[tourIdx]); }
    });
  }
  // 导航：组名和本组第一个按钮绑在一起换行，不会落单；c.num 为真时显示题号方格
  function buildNav(card, c) {
    ui.nav = E('nav', { class: 'chips' + (c.num ? ' num' : ''), 'aria-label': '内容列表' }, card);
    ui.navIn = E('div', { class: 'cin' }, ui.nav);
    var last = null;
    c.items.forEach(function (it, i) {
      var g = it.group || '', box = ui.navIn;
      if (g !== last) { last = g; if (g) { box = E('span', { class: 'cg' }, ui.navIn); E('span', { class: 'g' }, box, esc(g)); } }
      var nx = c.items[i + 1], b = E('button', { class: nx && (nx.group || '') !== g ? 'chip ge' : 'chip', 'data-id': it.id, type: 'button', title: c.num ? '第 ' + (i + 1) + ' 题 · ' + (it.short || it.name) : it.name }, box, c.num ? String(i + 1) : esc(it.short || it.name));
      b.addEventListener('click', function () { go(it.id); });
      chips.push(b);
    });
    ui.more = E('button', { type: 'button', class: 'more' }, ui.nav, '');
    ui.more.addEventListener('click', function () { ui.nav.classList.toggle('open'); foldNav(); });
  }
  // 超过三行就折叠成两行，并把当前项滚进可见范围
  function foldNav() {
    if (!ui.nav || MODE !== 'full') return;
    var open = ui.nav.classList.contains('open');
    ui.nav.classList.remove('fold');
    if (ui.navIn.scrollHeight <= 140) return;
    ui.nav.classList.add('fold');
    ui.more.textContent = open ? '收起 ▴' : '全部 ' + chips.length + ' 项 ▾';
    var on = ui.navIn.querySelector('.chip.on');
    if (on && !open) { var a = on.getBoundingClientRect(), b = ui.navIn.getBoundingClientRect(); ui.navIn.scrollTop += a.top - b.top - 12; }
  }
  function step(d) { var ids = cfg.items.map(function (i) { return i.id; }), i = ids.indexOf(cur); go(ids[(i + d + ids.length) % ids.length]); }
  function idFromHash() { var h = decodeURIComponent(location.hash.slice(1)); return byId[h] ? h : null; }
  function go(id) {
    if (id === cur) { replay(); return; }
    history.replaceState(null, '', location.pathname + location.search + '#' + id);
    select(id);
  }
  function select(id) {
    if (!byId[id]) id = cfg.defaultId || cfg.items[0].id;
    cur = id;
    settle();
    clock.t = 0;
    chips.forEach(function (b) { var on = b.getAttribute('data-id') === id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    foldNav();
    var it = byId[id];
    var r = cfg.render(id, api) || {};
    headline(ui.svg);
    ui.panes.info.innerHTML = r.html || '';
    ui.cap.innerHTML = '<b>' + esc(it.name) + '</b>' + (r.cap || it.cap ? '<span>' + esc(r.cap || it.cap) + '</span>' : '');
    ui.full.href = location.pathname + '#' + id;
    if (ui.out) ui.out.href = location.pathname + '#' + id;
    if (cfg.afterRender) cfg.afterRender(id, ui.panes.info);
    document.title = it.name + ' · ' + cfg.title;
  }
  function replay() { settle(); clock.t = 0; if (cfg.onReplay) cfg.onReplay(cur); else select(cur); if (!clock.playing) setPlaying(true); }
  function setPlaying(p) { clock.playing = p; if (!p) settle(); syncPlay(); }
  function syncPlay() { if (!ui.play) return; ui.play.innerHTML = icon(clock.playing ? 'pause' : 'play'); ui.play.setAttribute('aria-label', clock.playing ? '暂停' : '播放'); }
  function showTab(k) {
    for (var key in ui.panes) {
      ui.panes[key].classList.toggle('on', key === k);
      ui.tabBtns[key].classList.toggle('on', key === k);
      ui.tabBtns[key].setAttribute('aria-selected', key === k);
    }
  }

  /* ---------- 自测题 ---------- */
  function quiz(box, qs) {
    var order = qs.map(function (_, i) { return i; });
    for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = order[i]; order[i] = order[j]; order[j] = tmp; }
    var k = 0, right = 0, done = 0;
    function draw() {
      var q = qs[order[k]];
      box.innerHTML = '';
      E('div', { class: 'qhead' }, box, '<span>第 ' + (k + 1) + ' / ' + qs.length + ' 题' + (q.src ? ' · ' + esc(q.src) : '') + '</span><span>答对 ' + right + ' / ' + done + '</span>');
      var pb = E('i', { style: 'width:' + (k / qs.length * 100).toFixed(1) + '%' }, E('div', { class: 'qbar', 'aria-hidden': 'true' }, box));
      E('p', { class: 'qt' }, box, esc(q.q));
      var opts = E('div', { class: 'opts' }, box);
      var answered = false;
      q.o.forEach(function (o, oi) {
        var b = E('button', { type: 'button' }, opts, '<i>' + String.fromCharCode(65 + oi) + '</i><span>' + esc(o) + '</span>');
        b.addEventListener('click', function () {
          if (answered) return;
          answered = true; done++;
          if (oi === q.a) right++;
          pb.style.width = ((k + 1) / qs.length * 100).toFixed(1) + '%';
          [].forEach.call(opts.children, function (bb, bi) { bb.disabled = true; if (bi === q.a) { bb.classList.add('ok'); bb.firstChild.textContent = '✓'; } else if (bi === oi) { bb.classList.add('no'); bb.firstChild.textContent = '✗'; } });
          var w = E('div', { class: 'why' }, box, '<b>' + (oi === q.a ? '✓ 答对了' : '✗ 正确答案：' + String.fromCharCode(65 + q.a)) + '</b><br>' + esc(q.why || ''));
          if (q.id && byId[q.id]) {
            var g = E('button', { type: 'button', class: 'btn go' }, w, '看图解：' + esc(byId[q.id].name) + ' →');
            g.addEventListener('click', function () { go(q.id); showTab('info'); });
          }
          box.querySelector('.qhead span:last-child').textContent = '答对 ' + right + ' / ' + done;
          nav.style.display = '';
        });
      });
      var nav = E('div', { class: 'qnav' }, box);
      nav.style.display = 'none';
      var nx = E('button', { type: 'button', class: 'btn' }, nav, k + 1 < qs.length ? '下一题 →' : '再做一遍');
      nx.addEventListener('click', function () { if (k + 1 < qs.length) k++; else { k = 0; right = 0; done = 0; } draw(); });
    }
    draw();
  }

  var api = {
    mixOrder: mixOrder, mixOpts: mixOpts,
    S: S, E: E, T: T, esc: esc, smooth: smooth, mirror: mirror, clamp: clamp, ease: ease, lerp: lerp, wrap: wrap, tw: tw, block: block,
    fade: fade, settle: settle, clock: clock, mode: MODE, tour: TOUR, reduced: REDUCED, ui: ui,
    onTick: function (f) { subs.push(f); },
    go: go, select: select, current: function () { return cur; }, item: function (id) { return byId[id]; },
    setPlaying: setPlaying, showTab: showTab, paint: paint, icon: icon, headBase: headBase, eye: eye,
    addControl: function (html, attrs) { if (/[上下]一/.test(html)) H.classList.add('hasstep'); var b = E('button', Object.assign({ type: 'button' }, attrs || {}), ui.extra, html); return b; },
    addCtrlLabel: function (text) { return E('span', { class: 'lbl' }, ui.extra, esc(text)); },
    addSep: function () { return E('span', { class: 'sep' }, ui.extra); },
    clearControls: function () { ui.extra.innerHTML = ''; }
  };
  api.mount = mount;
  window.Shell = api;
})();
