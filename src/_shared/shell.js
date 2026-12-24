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
  function paint() {
    if (document.getElementById('paint')) return;
    var svg = S('svg', { id: 'paint', width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute' }, document.body), d = S('defs', null, svg);
    function stops(g, list) { list.forEach(function (s) { S('stop', { offset: s[0], style: 'stop-color:' + s[1] + (s[2] != null ? ';stop-opacity:' + s[2] : '') }, g); }); }
    TISSUE.forEach(function (n) {   // 左上受光、右下收暗
      stops(S('radialGradient', { id: 'g-' + n, cx: .34, cy: .24, r: .92 }, d), [[0, 'color-mix(in srgb,var(--hi) var(--hi-p),var(--' + n + '))'], [.52, 'var(--' + n + ')'], [1, 'color-mix(in srgb,var(--lo) var(--lo-p),var(--' + n + '))']]);
    });
    stops(S('linearGradient', { id: 'g-hair', x1: .2, y1: 0, x2: .7, y2: 1 }, d), [[0, '#5b4a40'], [1, '#2a211d']]);
    stops(S('radialGradient', { id: 'g-iris', cx: .5, cy: .5, r: .5 }, d), [[0, '#2a170d'], [.42, '#8a5c3a'], [.74, '#6a4227'], [.93, '#3a2213'], [1, '#24150e']]);
    stops(S('linearGradient', { id: 'g-shirt', x1: .1, y1: 0, x2: .7, y2: 1 }, d), [[0, '#a9b7c9'], [.55, '#8496ae'], [1, '#5f7089']]);
    stops(S('linearGradient', { id: 'g-cloth', x1: 0, y1: 0, x2: .3, y2: 1 }, d), [[0, '#8a99ad'], [1, '#55647a']]);
  }

  /* ---------- 场景修饰：给组织、器官和血管加明暗。只改外观，不动坐标和内容 ---------- */
  var VOL = {}, volN = 0, SKIP = /^(none|transparent|currentColor|url\(|var\(--(pan2?|line|scr|ink|mut|on|air|card|bg)\b|#f{3,6}$|#0{3,6}$|#111|#222|rgb\(1[0-9],)/i;
  // “管”：两缘收暗、偏左上一道高光；“体”：右下收暗、左上一线轮廓光。都从透明度算出来，形状怎么动都跟得上
  function fx(kind, r) {
    var id = 'fx-' + kind + r, f; if (document.getElementById(id)) return 'url(#' + id + ')';
    f = S('filter', { id: id, filterUnits: 'userSpaceOnUse', x: -1500, y: -1500, width: 4000, height: 4000, 'color-interpolation-filters': 'sRGB' }, document.querySelector('#paint defs'));
    function p(n, a) { return S(n, a, f); }
    function ramp(src, k, m, out) { var c = p('feComponentTransfer', { 'in': src, result: out }); S('feFuncA', { type: 'linear', slope: k, intercept: m }, c); }
    function ink(cls, mask, out) { p('feFlood', { class: cls, result: 'c' }); p('feComposite', { 'in': 'c', in2: mask, operator: 'in', result: 'd' }); p('feComposite', { 'in': 'd', in2: 'SourceAlpha', operator: 'in', result: out }); }
    p('feGaussianBlur', { 'in': 'SourceAlpha', stdDeviation: r, result: 'b' });
    if (kind === 'tube') {
      ramp('b', -2.1, 2, 'e'); ink('fx-lo', 'e', 'lo');
      p('feOffset', { 'in': 'b', dx: -.62 * r, dy: -.62 * r, result: 'o' }); ramp('o', 9, -8.1, 'h'); p('feGaussianBlur', { 'in': 'h', stdDeviation: r * .32, result: 'h2' }); ink('fx-hi', 'h2', 'hi');
    } else {
      p('feOffset', { 'in': 'b', dx: -.55 * r, dy: -.7 * r, result: 'o' }); ramp('o', -1.55, 1.5, 'e'); ink('fx-lo', 'e', 'lo');
      p('feOffset', { 'in': 'SourceAlpha', dx: r * .3, dy: r * .38, result: 's' }); p('feComposite', { 'in': 'SourceAlpha', in2: 's', operator: 'out', result: 'm' }); p('feGaussianBlur', { 'in': 'm', stdDeviation: r * .13, result: 'm2' }); ink('fx-rim', 'm2', 'hi');
    }
    if (kind === 'flesh' || kind === 'cloth') { p('feMorphology', { 'in': 'SourceAlpha', operator: 'dilate', radius: .6, result: 'g' }); p('feFlood', { class: kind === 'cloth' ? 'fx-edgec' : 'fx-edge', result: 'c' }); p('feComposite', { 'in': 'c', in2: 'g', operator: 'in', result: 'ed' }); }
    var mg = p('feMerge', {}); (kind === 'flesh' || kind === 'cloth' ? ['ed'] : []).concat(['SourceGraphic', 'lo', 'hi']).forEach(function (n) { S('feMergeNode', { 'in': n }, mg); });
    return 'url(#' + id + ')';
  }
  var TUBE = /var\(--(blood|vein|musc|gut|mus|bone|fat|skin2?|lung|edge|gm|wm|tis2?|dura|muc|kid|blad|lym|nerve|deep|lesion|cb|mot|stt|cn|sym|org|vis|ok|cell|csf)(-edge)?\)|^#(e0605a|c0122c|8d1f2d|e9d9a0|5b82d6|f4d35e)$/;
  function tube(el) {
    var w = +el.getAttribute('stroke-width'), st = el.getAttribute('stroke') || (/\bwl\b/.test(el.getAttribute('class') || '') ? 'var(--skin)' : null), fl = el.getAttribute('fill');
    if (el.__tw && !(w >= 6.5)) { el.style.filter = ''; el.__tw = 0; return; }
    if (!(w >= 6.5) || !st || !TUBE.test(st) || (el.style.filter && !el.__tw) || (fl && fl !== 'none' && el.tagName === 'path') || el.getAttribute('stroke-dasharray') || +(el.getAttribute('stroke-opacity') || 1) < .6) return;
    if (/^M[^A-Za-z]+A[^A-Za-z]+$/.test((el.getAttribute('d') || '').trim())) return;   // 单段圆弧是环形图
    var r = w < 8.5 ? 1.5 : w < 12 ? 2.1 : w < 17 ? 3 : w < 24 ? 4.2 : w < 34 ? 6 : 8.5;
    if (el.__tw !== r) { el.__tw = r; el.style.filter = fx('tube', r); }
  }
  function solid(el, b) { var m = Math.min(b.width, b.height); if (!el.style.filter && m >= 27) el.style.filter = fx('vol', m < 60 ? 3 : m < 130 ? 5 : 8); }
  function volume(el) {
    if (el.__own == null) el.__own = !!el.style.fill;   // 页面自己用内联样式上色的，不碰
    if (el.__own) return;
    if (el.style.fill) { el.style.fill = ''; el.style.filter = ''; }
    var f = el.getAttribute('fill'), m, op = el.getAttribute('fill-opacity');
    if (!f || SKIP.test(f) || (op != null && +op < .6)) return;
    if ((m = f.match(/ (\d+)%,var\(--pan2?\)\)$/)) && +m[1] < 17) return;   // 淡底色块保持平涂
    var b; try { b = el.getBBox(); } catch (e) { return; }
    if (b.width < 27 || b.height < 27) return;
    if (TISSUE.indexOf((f.match(/^var\(--([\w-]+)\)$/) || [])[1]) >= 0) { solid(el, b); return; }   // 组织色的渐变由样式表给
    if (!VOL[f]) {
      var id = VOL[f] = 'v-' + (++volN), g = S('radialGradient', { id: id, cx: .34, cy: .24, r: .92 }, document.querySelector('#paint defs'));
      [[0, 'color-mix(in srgb,#fff var(--vh),' + f + ')'], [.5, f], [1, 'color-mix(in srgb,#120a08 var(--vl),' + f + ')']].forEach(function (s) { S('stop', { offset: s[0], style: 'stop-color:' + s[1] }, g); });
    }
    el.style.fill = 'url(#' + VOL[f] + ')'; solid(el, b);
  }
  // 细长的圆头空槽（量表、进度条）：不当面板处理，留出能看见的底
  function gauge(e) {
    if (e.__g || !/^var\(--pan2?\)$/.test(e.getAttribute('fill') || '')) return; var w = +e.getAttribute('width'), h = +e.getAttribute('height'), a = Math.min(w, h), r = +e.getAttribute('rx');
    if (a >= 8 && a <= 46 && Math.max(w, h) >= a * 3 && r >= a * .38) { e.__g = 1; e.classList.add('gauge'); }
  }
  // 带色底和边框的大面板：改成淡淡一层底色加顶上一条细线（描边从左上角起笔，虚线只画出上边）
  var TONE = /^color-mix\(in srgb, ?(.+?) (\d+)%, ?(var\(--pan2?\)|transparent)\)$/;
  function kpan(e) {
    var m = TONE.exec(e.getAttribute('fill') || ''), w = +e.getAttribute('width'), h = +e.getAttribute('height'), st = e.getAttribute('stroke');
    var on = m && +m[2] <= 22 && w >= 140 && h >= 70 && st && st !== 'none' && !(e.getAttribute('stroke-dasharray')) && !/\b(kc|kb|pc|oq|gauge)\b/.test(e.getAttribute('class') || '');
    if (!on) { if (e.__k) { e.__k = 0; e.classList.remove('kpan'); } return; }
    var k = m[1] + w; if (e.__k === k) return; e.__k = k; e.style.setProperty('--kp', m[1]); e.style.setProperty('--kw', w + 'px'); e.classList.add('kpan');
  }
  // 胶片、屏幕在亮色主题下也是黑底：落在上面的字和标记换用深色主题那套颜色（.onfilm）
  function film(e) {
    if (!/^(var\(--scr\)|#(0[\da-f]|1[\da-f]){3}|#[01]{3}|black)$/i.test(e.getAttribute('fill') || '') || +e.getAttribute('width') < 80 || +e.getAttribute('height') < 50) return;
    var svg = e.ownerSVGElement, b = svg && e.getBoundingClientRect(); if (!b || !b.width) return;
    (function mark(n) {
      [].forEach.call(n.children, function (c) {
        if (c === e || c.tagName === 'defs') return;
        var r = c.getBoundingClientRect(); if (!r.width && !r.height) return;
        if (r.left > b.left - 3 && r.right < b.right + 3 && r.top > b.top - 3 && r.bottom < b.bottom + 3) c.classList.add('onfilm');
        else if (c.tagName === 'g' && r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top) mark(c);
      });
    })(svg);
  }
  function dress(n) {
    if (n.nodeType !== 1 || (n.closest && n.closest('defs,clipPath,mask,pattern,marker,.flat'))) return;
    function one(e) { if (e.tagName !== 'line' && e.tagName !== 'polyline') volume(e); if (e.tagName === 'path' || e.tagName === 'line' || e.tagName === 'polyline') tube(e); }
    if (n.tagName === 'rect') { gauge(n); kpan(n); film(n); } else if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('rect'), function (e) { gauge(e); kpan(e); film(e); });
    if (/^(path|ellipse|circle|polygon|line|polyline)$/.test(n.tagName)) one(n);
    else if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('path,ellipse,circle,polygon,line,polyline'), function (e) { if (!e.closest('defs,clipPath,mask,pattern,marker,.flat')) one(e); });
  }
  function watch(svg) {
    if (!window.MutationObserver) return;
    new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'attributes') dress(m.target); else [].forEach.call(m.addedNodes, dress); }); }).observe(svg, { childList: true, subtree: true, attributes: true, attributeFilter: ['fill', 'stroke', 'stroke-width'] });
  }
  // 左上角的场景标题：换成宋体
  function headline(svg) {
    var ts = svg.querySelectorAll('text');
    for (var i = 0; i < Math.min(ts.length, 30); i++) {
      var t = ts[i], x = +t.getAttribute('x'), y = +t.getAttribute('y'), fs = +t.getAttribute('font-size');
      if (fs < 17 || fs > 21 || x < 16 || x > 30 || y < 26 || y > 42 || /middle|end/.test(t.getAttribute('text-anchor') || '') || t.closest('[transform]')) continue;
      t.classList.add('ttl'); if (fs < 20) t.setAttribute('font-size', Math.min(20.5, fs + 1.5));
      return;
    }
  }

  /* ---------- 正面头像底子、眼睛：画法在 Atlas（本文件末尾）。rx、ry 是脸的半宽和半高 ---------- */
  function headBase(g, cx, cy, rx, ry, o) {
    o = o || {};
    var A = window.Atlas, G = S('g', null, g), P = { cx: cx, top: cy - ry, chin: cy + ry, hw: rx, eyeY: cy - .1 * ry, eyeX: .46 * rx, noseY: cy + .3 * ry, mouthY: cy + .56 * ry, mouthW: .34 * rx };
    var F = A.faceBase(G, P, { skin: o.skin, blush: o.blush === false ? 0 : 1, nose: 0, fold: 0, socket: 0 });
    if (o.hair !== false) A.faceHair(G, P);
    G.face = F.face;
    return G;
  }
  function eye(g, x, y, r, o) {   // r：眼白半宽；o.side −1 左 / 1 右，缺省按 x 在脸的哪一侧猜不出来时当右侧
    o = o || {}; var A = window.Atlas, G = S('g', null, g), s = o.side || 1;
    A.eyeball(G, x, y, r, s, { dx: o.dx, dy: o.dy, pupil: o.pupil });
    if (o.brow !== false) A.brow(G, x, y - r * 1.32, r * 1.08, s);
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
    E('link', { rel: 'icon', href: 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='3' fill='#86c1cc'/><path d='M12.5 9.5 22.5 16l-10 6.5z' fill='#14171b'/></svg>") }, document.head);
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
    ui.cap.innerHTML = '<b><i>' + (cfg.num ? '题 ' : '图 ') + (cfg.items.indexOf(it) + 1) + '</i>' + esc(it.name) + '</b>' + (r.cap || it.cap ? '<span>' + esc(r.cap || it.cap) + '</span>' : '');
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
    setPlaying: setPlaying, showTab: showTab, paint: paint, icon: icon, headBase: headBase, eye: eye, fx: fx,
    addControl: function (html, attrs) { if (/[上下]一/.test(html)) H.classList.add('hasstep'); var b = E('button', Object.assign({ type: 'button' }, attrs || {}), ui.extra, html); return b; },
    addCtrlLabel: function (text) { return E('span', { class: 'lbl' }, ui.extra, esc(text)); },
    addSep: function () { return E('span', { class: 'sep' }, ui.extra); },
    clearControls: function () { ui.extra.innerHTML = ''; }
  };
  api.mount = mount;
  window.Shell = api;
})();
/* 图谱画笔：血管用“圆柱”，器官用“受光面 + 背光 + 轮廓光”三层。各绘图库都用它上明暗 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, uid = 0, A = {}, DK = '#170b08';
  function mx(a, p, b) { return 'color-mix(in srgb,' + a + ' ' + p + '%,' + b + ')'; }
  function f(v) { return (+v).toFixed(1); }
  A.mx = mx; A.DK = DK; A.f = f;

  /* ---------- 基础：滤镜与渐变 ---------- */
  function defs() { if (!document.getElementById('paint')) Sh.paint(); return document.querySelector('#paint defs'); }
  function blur(sd) {
    var id = 'bl-' + String(sd).replace('.', '_');
    if (!document.getElementById(id)) { var fl = S('filter', { id: id, filterUnits: 'userSpaceOnUse', x: -1200, y: -1200, width: 3600, height: 3600 }, defs()); S('feGaussianBlur', { stdDeviation: sd }, fl); }
    return 'url(#' + id + ')';
  }
  var GR = {};
  function grad(c, o) {   // 左上受光、右下收暗
    o = o || {}; var k = c + (o.k || '');
    if (!GR[k]) {
      var id = GR[k] = 'ag-' + (++uid), g = S('radialGradient', { id: id, cx: o.cx || .34, cy: o.cy || .22, r: o.r || .95 }, defs());
      [[0, mx('var(--hi)', o.hi || 34, c)], [.42, c], [1, mx('var(--lo)', o.lo || 40, c)]].forEach(function (s) { S('stop', { offset: s[0], style: 'stop-color:' + s[1] }, g); });
    }
    return 'url(#' + GR[k] + ')';
  }
  A.blur = blur; A.grad = grad;

  // 圆柱：外暗内亮，高光偏左上并柔化。o:{flat, cap, ends:[起点切口, 终点切口]}
  A.tube = function (g, d, w, c, o) {
    o = o || {}; var G = S('g', { class: 'flat' }, g), L = [], base, E = S('g', null, G);
    base = S('path', { d: d, fill: 'none', stroke: mx(c, 46, DK), 'stroke-width': f(w), 'stroke-linecap': o.cap || 'butt', 'stroke-linejoin': 'round' }, G); L.push(base);
    var N = 0; try { N = base.getTotalLength(); } catch (e) { }
    [[w - Math.min(2, w * .2), mx(c, 84, DK), 0, 0], [w * .66, c, .04, .05], [w * .4, mx(c, 78, 'var(--hi)'), .1, .07], [w * .14, mx(c, 52, 'var(--hi)'), .15, .035]].forEach(function (l, k) {
      if (l[0] <= .4 || (k > 1 && o.flat)) return;
      var a = { d: d, fill: 'none', stroke: l[1], 'stroke-width': f(l[0]), 'stroke-linecap': o.cap || 'butt', 'stroke-linejoin': 'round' }, cut = w * (.1 + .07 * k);
      if (k) { a.transform = 'translate(' + f(-l[2] * w) + ',' + f(-l[2] * w) + ')'; if (!o.cap && N > cut * 3) { a['stroke-dasharray'] = f(N - 2 * cut) + ' ' + f(N * 2); a['stroke-dashoffset'] = f(-cut); } if (w > 9) a.filter = blur(f(Math.max(.4, l[3] * w))); }
      L.push(S('path', a, G));
    });
    if (o.ends && N) [0, 1].forEach(function (k) {
      if (!o.ends[k]) return;
      var p = base.getPointAtLength(k ? N : 0), q = base.getPointAtLength(k ? N - 2 : 2), an = Math.atan2(p.y - q.y, p.x - q.x) * 180 / Math.PI + 90;
      var e = S('g', { transform: 'translate(' + f(p.x) + ',' + f(p.y) + ') rotate(' + f(an) + ')' }, G);
      S('ellipse', { rx: f(w / 2), ry: f(w * .19), fill: mx(c, 74, 'var(--hi)'), stroke: mx(c, 46, DK), 'stroke-width': .9 }, e); S('ellipse', { rx: f(w * .36), ry: f(w * .115), fill: mx(c, 40, DK) }, e);
    });
    G.set = function (d2) { L.forEach(function (p) { p.setAttribute('d', d2); p.removeAttribute('stroke-dasharray'); }); };
    return G;
  };
  // 实体：底色渐变 + 内侧背光 + 左上轮廓光。o:{edge, sw, ao 背光宽, aoo, rim, fill}
  A.solid = function (g, d, c, o) {
    o = o || {}; var id = 'as-' + (++uid), G = S('g', { class: 'flat' }, g), ps = [], ao = o.ao == null ? 14 : o.ao;
    ps.push(S('path', { d: d }, S('clipPath', { id: id }, G)));
    var b = S('path', { d: d, fill: o.fill || grad(c, o.g), stroke: 'none' }, G), C = S('g', { 'clip-path': 'url(#' + id + ')' }, G); ps.push(b);
    if (ao) ps.push(S('path', { d: d, fill: 'none', stroke: mx(c, 26, DK), 'stroke-width': ao, 'stroke-opacity': o.aoo || .5, class: 'at-ao', filter: blur(f(ao / 3.2)), transform: 'translate(' + f(-ao * .16) + ',' + f(-ao * .22) + ')' }, C));
    if (o.rim !== 0) { var r = o.rim || 2.6; ps.push(S('path', { d: d, fill: 'none', stroke: mx(c, 30, '#fff'), 'stroke-width': r, class: 'at-rim', filter: blur(f(r * .36)), transform: 'translate(' + f(r * .75) + ',' + f(r * .95) + ')' }, C)); }
    var IN = S('g', null, C);
    ps.push(S('path', { d: d, fill: 'none', stroke: o.edge || mx(c, 48, DK), 'stroke-width': o.sw == null ? 1.1 : o.sw, 'stroke-linejoin': 'round' }, G));
    G.body = b; G.inner = IN; G.line = ps[ps.length - 1];
    G.set = function (d2) { ps.forEach(function (p) { p.setAttribute('d', d2); }); };
    return G;
  };
  // 内影滤镜：一整块复合形状共用一圈内影，拼接处不留缝
  A.inner = function (r) {
    var id = 'ain-' + r; if (!document.getElementById(id)) {
      var fl = S('filter', { id: id, filterUnits: 'userSpaceOnUse', x: -1500, y: -1500, width: 4000, height: 4000, 'color-interpolation-filters': 'sRGB' }, defs()), p = function (n, a) { return S(n, a, fl); };
      p('feGaussianBlur', { 'in': 'SourceAlpha', stdDeviation: r * .6, result: 'b' }); p('feOffset', { 'in': 'b', dx: r * -.16, dy: r * -.2, result: 'o' });
      S('feFuncA', { type: 'linear', slope: -1.9, intercept: 1.8 }, p('feComponentTransfer', { 'in': 'o', result: 'e' }));
      p('feFlood', { class: 'fx-lo', result: 'c' }); p('feComposite', { 'in': 'c', in2: 'e', operator: 'in', result: 'd' }); p('feComposite', { 'in': 'd', in2: 'SourceAlpha', operator: 'in', result: 'lo' });
      var m = p('feMerge', {}); S('feMergeNode', { 'in': 'SourceGraphic' }, m); S('feMergeNode', { 'in': 'lo' }, m);
    }
    return 'url(#' + id + ')';
  };
  // 软影：落在别的结构上的投影
  A.shade = function (g, d, op, sd, fill) { return S('path', { d: d, fill: fill || DK, 'fill-opacity': op == null ? .3 : op, class: 'flat at-sh', filter: blur(sd || 4) }, g); };
  A.line = function (g, d, c, w, op) { return S('path', { d: d, fill: 'none', stroke: c, 'stroke-width': w || 1, 'stroke-opacity': op == null ? 1 : op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); };

  window.Atlas = A;
})();
(function () {
  'use strict';
  var A = window.Atlas, Sh = window.Shell, S = Sh.S, mx = A.mx, DK = A.DK, uid = 0;
  function n(v) { return (+v).toFixed(2).replace(/\.?0+$/, ''); }
  // 柔和的一笔：肌肉起伏、眼窝、鼻侧的明暗都用它
  function soft(g, d, c, w, op, sd, fill) { return S('path', { d: d, fill: fill ? c : 'none', stroke: fill ? 'none' : c, 'stroke-width': w, 'fill-opacity': fill ? op : null, 'stroke-opacity': fill ? null : op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', filter: sd ? A.blur(sd) : null }, g); }
  A.soft = soft;
  function mir(d) { return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { return n(-a) + ',' + b; }); }
  A.mir = mir;
  var SHD = '#4a1c10', LIT = '#fff4e6';

  /* ---------- 正面的脸。P：{cx, top, chin, hw 半宽, eyeY, eyeX, noseY 鼻底, mouthY, mouthW}；o.part 可以只画一部分 ---------- */
  A.facePath = function (P) {
    var H = P.chin - P.top, w = P.hw, T = P.top, x = function (v) { return n(P.cx + v * w); }, y = function (v) { return n(T + v * H); };
    var R = [[.6, 0, .97, .15, .985, .41], [.98, .53, .94, .645, .84, .75], [.72, .872, .47, .985, .2, .998], [.13, 1.001, .06, 1, 0, 1]], d = 'M' + x(0) + ',' + y(0), i, a;
    R.forEach(function (c) { d += ' C' + x(c[0]) + ',' + y(c[1]) + ' ' + x(c[2]) + ',' + y(c[3]) + ' ' + x(c[4]) + ',' + y(c[5]); });
    for (i = R.length - 1; i >= 0; i--) { a = R[i]; var p = i ? R[i - 1].slice(4) : [0, 0]; d += ' C' + x(-a[2]) + ',' + y(a[3]) + ' ' + x(-a[0]) + ',' + y(a[1]) + ' ' + x(-p[0]) + ',' + y(p[1]); }
    return d + ' Z';
  };
  A.hairPath = function (P) {
    var H = P.chin - P.top, w = P.hw, x = function (v) { return n(P.cx + v * w); }, y = function (v) { return n(P.top + v * H); };
    return 'M' + x(-1.0) + ',' + y(.43) + ' C' + x(-1.2) + ',' + y(.12) + ' ' + x(-.78) + ',' + y(-.105) + ' ' + x(.02) + ',' + y(-.105) + ' C' + x(.8) + ',' + y(-.105) + ' ' + x(1.2) + ',' + y(.12) + ' ' + x(1.0) + ',' + y(.43) + ' C' + x(.985) + ',' + y(.36) + ' ' + x(.95) + ',' + y(.29) + ' ' + x(.86) + ',' + y(.245) + ' C' + x(.76) + ',' + y(.195) + ' ' + x(.68) + ',' + y(.17) + ' ' + x(.55) + ',' + y(.158) + ' C' + x(.28) + ',' + y(.185) + ' ' + x(-.12) + ',' + y(.192) + ' ' + x(-.42) + ',' + y(.128) + ' C' + x(-.6) + ',' + y(.165) + ' ' + x(-.78) + ',' + y(.21) + ' ' + x(-.87) + ',' + y(.265) + ' C' + x(-.95) + ',' + y(.31) + ' ' + x(-.985) + ',' + y(.37) + ' ' + x(-1.0) + ',' + y(.43) + ' Z';
  };
  A.faceBase = function (g, P, o) {
    o = o || {}; var G = S('g', { class: 'flat' }, g), H = P.chin - P.top, w = P.hw, cx = P.cx, sk = o.skin || 'var(--skin)', dk = mx(sk, 42, SHD), id = 'fb' + (++uid), F = A.facePath(P), k = w / 23;
    function X(v) { return n(cx + v * w); } function Y(v) { return n(P.top + v * H); }
    // 耳
    [-1, 1].forEach(function (s) {
      var a = P.eyeY - .035 * H, b = P.noseY + .015 * H, h = b - a, ex = cx + s * w * .96, q = function (u, v) { return n(ex + s * u * w) + ',' + n(a + v * h); };
      S('path', { d: 'M' + q(0, .05) + ' C' + q(.1, -.14) + ' ' + q(.27, -.02) + ' ' + q(.25, .3) + ' C' + q(.24, .55) + ' ' + q(.16, .7) + ' ' + q(.13, .88) + ' C' + q(.1, 1.06) + ' ' + q(.01, 1.03) + ' ' + q(-.01, .86) + ' Z', fill: A.grad(sk), stroke: mx(sk, 58, SHD), 'stroke-width': n(.75 * k) }, G);
      soft(G, 'M' + q(.05, .2) + ' C' + q(.12, .04) + ' ' + q(.2, .14) + ' ' + q(.185, .34) + ' C' + q(.18, .52) + ' ' + q(.1, .58) + ' ' + q(.09, .74), dk, n(.9 * k), .65); soft(G, 'M' + q(.06, .42) + ' C' + q(.11, .36) + ' ' + q(.12, .52) + ' ' + q(.06, .6), dk, n(1.3 * k), .5, n(.5 * k));
    });
    var c = S('clipPath', { id: id }, G); S('path', { d: F }, c);
    var f = S('path', { d: F, fill: A.grad(sk, { cx: .38, cy: .3, r: .82, hi: 40, lo: 34, k: 'f' }), stroke: mx(sk, 55, SHD), 'stroke-width': n(.85 * k), class: 'b-face' }, G), I = S('g', { 'clip-path': 'url(#' + id + ')' }, G);
    soft(I, 'M' + X(1.06) + ',' + Y(.2) + ' C' + X(.84) + ',' + Y(.4) + ' ' + X(.9) + ',' + Y(.66) + ' ' + X(.52) + ',' + Y(.93) + ' L' + X(.3) + ',' + Y(1.06) + ' L' + X(1.2) + ',' + Y(1.06) + ' Z', dk, 0, .5, n(2.4 * k), 1);   // 右侧面、下颌的暗面
    soft(I, 'M' + X(-1.02) + ',' + Y(.4) + ' C' + X(-.98) + ',' + Y(.68) + ' ' + X(-.7) + ',' + Y(.92) + ' ' + X(-.2) + ',' + Y(1.02), dk, n(3 * k), .34, n(1.5 * k));
    [-1, 1].forEach(function (s) {
      if (o.socket !== 0) S('ellipse', { cx: n(cx + s * P.eyeX), cy: n(P.eyeY - .008 * H), rx: n(w * .285), ry: n(H * .062), fill: dk, 'fill-opacity': .36, filter: A.blur(n(1.5 * k)) }, I);   // 眼窝
      S('ellipse', { cx: n(cx + s * w * .56), cy: n(P.noseY - .035 * H), rx: n(w * .24), ry: n(H * .062), fill: '#d8564c', 'fill-opacity': o.blush === 0 ? 0 : .15, filter: A.blur(n(2 * k)) }, I);   // 颊部血色
      soft(I, 'M' + n(cx + s * w * .3) + ',' + n(P.noseY - .015 * H) + ' C' + n(cx + s * w * .42) + ',' + n(P.noseY + .03 * H) + ' ' + n(cx + s * w * .5) + ',' + n(P.mouthY - .03 * H) + ' ' + n(cx + s * w * .5) + ',' + n(P.mouthY + .008 * H), dk, n(1 * k), o.fold === 0 ? 0 : .26, n(.6 * k));   // 鼻唇沟
    });
    S('ellipse', { cx: X(-.12), cy: Y(.24), rx: n(w * .42), ry: n(H * .055), fill: LIT, 'fill-opacity': .2, filter: A.blur(n(2 * k)) }, I);
    [-1, 1].forEach(function (s) { S('ellipse', { cx: n(cx + s * w * .53 - w * .06), cy: n(P.eyeY + .115 * H), rx: n(w * .17), ry: n(H * .028), fill: LIT, 'fill-opacity': s < 0 ? .3 : .18, filter: A.blur(n(1.3 * k)) }, I); });
    S('ellipse', { cx: X(-.03), cy: n(P.chin - .085 * H), rx: n(w * .2), ry: n(H * .034), fill: LIT, 'fill-opacity': .22, filter: A.blur(n(1.3 * k)) }, I);
    // 鼻
    G.face = f; G.inner = I; G.clip = 'url(#' + id + ')'; if (o.nose === 0) return G;
    var ny = P.noseY, nh = ny - P.eyeY, nx = function (v) { return n(cx + v * w); };
    soft(I, 'M' + nx(.1) + ',' + n(P.eyeY - .02 * H) + ' C' + nx(.13) + ',' + n(P.eyeY + nh * .4) + ' ' + nx(.16) + ',' + n(ny - nh * .3) + ' ' + nx(.235) + ',' + n(ny - nh * .12) + ' C' + nx(.2) + ',' + n(ny + nh * .06) + ' ' + nx(.05) + ',' + n(ny) + ' ' + nx(.06) + ',' + n(ny - nh * .3) + ' Z', dk, 0, .42, n(.8 * k), 1);
    soft(I, 'M' + nx(-.13) + ',' + n(P.eyeY) + ' C' + nx(-.12) + ',' + n(P.eyeY + nh * .4) + ' ' + nx(-.15) + ',' + n(ny - nh * .3) + ' ' + nx(-.22) + ',' + n(ny - nh * .14), dk, n(1.1 * k), .2, n(.6 * k));
    soft(I, 'M' + nx(-.02) + ',' + n(P.eyeY - .01 * H) + ' L' + nx(-.015) + ',' + n(ny - nh * .3), LIT, n(2 * k), .42, n(.7 * k)); S('ellipse', { cx: nx(-.03), cy: n(ny - nh * .2), rx: n(w * .07), ry: n(nh * .1), fill: LIT, 'fill-opacity': .5, filter: A.blur(n(.6 * k)) }, I);
    [-1, 1].forEach(function (s) { soft(I, 'M' + nx(s * .2) + ',' + n(ny - nh * .24) + ' C' + nx(s * .29) + ',' + n(ny - nh * .16) + ' ' + nx(s * .27) + ',' + n(ny + nh * .04) + ' ' + nx(s * .17) + ',' + n(ny + nh * .005), dk, n(.95 * k), .72); S('ellipse', { cx: nx(s * .105), cy: n(ny + nh * .005), rx: n(w * .056), ry: n(nh * .05), fill: mx(sk, 18, '#2a0f0a'), 'fill-opacity': .8 }, I); });
    soft(I, 'M' + nx(-.06) + ',' + n(ny + nh * .035) + ' Q' + nx(0) + ',' + n(ny + nh * .1) + ' ' + nx(.06) + ',' + n(ny + nh * .035), dk, n(.8 * k), .5);
    S('ellipse', { cx: nx(.03), cy: n(ny + nh * .2), rx: n(w * .17), ry: n(nh * .09), fill: dk, 'fill-opacity': .3, filter: A.blur(n(.9 * k)) }, I);
    G.face = f; G.inner = I; G.clip = 'url(#' + id + ')';
    return G;
  };
  A.faceHair = function (g, P, o) {
    o = o || {}; var H = P.chin - P.top, w = P.hw, k = w / 23, D = A.hairPath(P), G = S('g', { class: 'flat' }, g), id = 'fh' + (++uid), x = function (v) { return n(P.cx + v * w); }, y = function (v) { return n(P.top + v * H); };
    S('path', { d: D }, S('clipPath', { id: id }, G)); S('path', { d: A.facePath(P) }, S('clipPath', { id: id + 'c' }, G)); soft(S('g', { 'clip-path': 'url(#' + id + 'c)' }, G), D, '#1d0e08', n(2.4 * k), .34, n(1.3 * k)).setAttribute('transform', 'translate(0,' + n(1.4 * k) + ')');
    S('path', { d: D, fill: o.color || 'url(#g-hair)' }, G); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G), a = '', b = '';
    for (var i = 0; i < 15; i++) { var t = i / 14, s = (t - .5) * 2, d = 'M' + x(-.34 + s * .1) + ',' + y(-.09) + ' C' + x(-.3 + s * .75) + ',' + y(-.09 + Math.abs(s) * .04) + ' ' + x(s * 1.02 - .06) + ',' + y(.03 + Math.abs(s) * .08) + ' ' + x(s * 1.06) + ',' + y(.18 + Math.abs(s) * .2); if (i % 2) a += d; else b += d; }
    A.line(I, a, '#120a07', n(.7 * k), .5); A.line(I, b, '#a98a74', n(.55 * k), .34); soft(I, 'M' + x(-.72) + ',' + y(.06) + ' C' + x(-.4) + ',' + y(-.055) + ' ' + x(.15) + ',' + y(-.06) + ' ' + x(.55) + ',' + y(.0), '#c8a88e', n(2.4 * k), .34, n(1.3 * k));
    return G;
  };
  A.brow = function (g, x, y, r, s) { return S('path', { d: 'M' + n(x - s * r * .98) + ',' + n(y + r * .12) + ' C' + n(x - s * r * .5) + ',' + n(y - r * .34) + ' ' + n(x + s * r * .35) + ',' + n(y - r * .42) + ' ' + n(x + s * r * 1.12) + ',' + n(y + r * .14) + ' C' + n(x + s * r * .4) + ',' + n(y - r * .14) + ' ' + n(x - s * r * .4) + ',' + n(y - r * .04) + ' ' + n(x - s * r * .95) + ',' + n(y + r * .34) + ' Z', fill: '#2c1d17', 'fill-opacity': .82 }, g); };
  // 眼：x、y 为瞳孔中心，r 为眼裂半宽；返回 {g, sclera, iris}
  A.eyeball = function (g, x, y, r, s, o) {
    o = o || {}; var G = S('g', { class: 'flat' }, g), id = 'ey' + (++uid), sk = o.skin || 'var(--skin)', dk = mx(sk, 34, '#2a0f0a'), h = r * .5, D = 'M' + n(x - s * r) + ',' + n(y + h * .24) + ' C' + n(x - s * r * .55) + ',' + n(y - h * 1.05) + ' ' + n(x + s * r * .45) + ',' + n(y - h * 1.16) + ' ' + n(x + s * r) + ',' + n(y - h * .08) + ' C' + n(x + s * r * .5) + ',' + n(y + h * .98) + ' ' + n(x - s * r * .5) + ',' + n(y + h * 1.02) + ' ' + n(x - s * r) + ',' + n(y + h * .24) + ' Z';
    S('path', { d: D }, S('clipPath', { id: id }, G)); var sc = S('path', { d: D, fill: o.white || '#f3ece4' }, G), I = S('g', { 'clip-path': 'url(#' + id + ')' }, G), dx = o.dx || 0, dy = o.dy || 0, ir = r * .5;
    var iris = S('g', { transform: dx || dy ? 'translate(' + n(dx) + ',' + n(dy) + ')' : null }, I); S('circle', { cx: x, cy: y, r: n(ir), fill: '#5a3a26', stroke: '#24150e', 'stroke-width': n(r * .07) }, iris); S('circle', { cx: x, cy: n(y + ir * .3), r: n(ir * .62), fill: '#9a6a44', 'fill-opacity': .55, filter: A.blur(n(Math.max(.2, r * .08))) }, iris); var pu = S('circle', { cx: x, cy: y, r: n(r * (o.pupil || .23)), fill: '#0b0706' }, iris); S('circle', { cx: n(x - r * .15), cy: n(y - r * .17), r: n(r * .095), fill: '#fff', 'fill-opacity': .92 }, iris);
    soft(I, 'M' + n(x - r) + ',' + n(y - h * .5) + ' C' + n(x - r * .4) + ',' + n(y - h * 1.1) + ' ' + n(x + r * .4) + ',' + n(y - h * 1.1) + ' ' + n(x + r) + ',' + n(y - h * .5), '#1a0c08', n(r * .3), .34, n(Math.max(.25, r * .09)));
    S('circle', { cx: n(x - s * r * .9), cy: n(y + h * .22), r: n(r * .09), fill: '#d58a80' }, I);
    A.line(G, 'M' + n(x - s * r * 1.02) + ',' + n(y + h * .24) + ' C' + n(x - s * r * .55) + ',' + n(y - h * 1.08) + ' ' + n(x + s * r * .45) + ',' + n(y - h * 1.2) + ' ' + n(x + s * r * 1.08) + ',' + n(y - h * .06), '#22110c', n(r * .135), .92); A.line(G, 'M' + n(x + s * r) + ',' + n(y - h * .08) + ' C' + n(x + s * r * .5) + ',' + n(y + h) + ' ' + n(x - s * r * .5) + ',' + n(y + h * 1.04) + ' ' + n(x - s * r) + ',' + n(y + h * .24), dk, n(r * .06), .6);
    A.line(G, 'M' + n(x - s * r * .86) + ',' + n(y - h * .66) + ' C' + n(x - s * r * .4) + ',' + n(y - h * 1.72) + ' ' + n(x + s * r * .55) + ',' + n(y - h * 1.78) + ' ' + n(x + s * r * 1.12) + ',' + n(y - h * .52), dk, n(r * .075), .6);
    G.sclera = sc; G.iris = iris; G.pupil = pu; return G;
  };
  A.lips = function (g, x, y, w, sk, tint) {   // tint：指定唇色（发绀、樱桃红）
    var c = tint || '#a8534b', G = S('g', { class: 'flat' }, g); sk = sk || 'var(--skin)';
    soft(G, 'M' + n(x - w * .62) + ',' + n(y + w * .62) + ' Q' + x + ',' + n(y + w * .86) + ' ' + n(x + w * .62) + ',' + n(y + w * .62), mx(sk, 42, SHD), n(w * .16), .4, n(w * .1));
    S('path', { d: 'M' + n(x - w) + ',' + n(y + w * .03) + ' C' + n(x - w * .6) + ',' + n(y - w * .16) + ' ' + n(x - w * .3) + ',' + n(y - w * .34) + ' ' + n(x - w * .15) + ',' + n(y - w * .32) + ' Q' + x + ',' + n(y - w * .22) + ' ' + n(x + w * .15) + ',' + n(y - w * .32) + ' C' + n(x + w * .3) + ',' + n(y - w * .34) + ' ' + n(x + w * .6) + ',' + n(y - w * .16) + ' ' + n(x + w) + ',' + n(y + w * .03) + ' Q' + x + ',' + n(y + w * .16) + ' ' + n(x - w) + ',' + n(y + w * .03) + ' Z', fill: mx(c, tint ? 94 : 74, sk) }, G);
    S('path', { d: 'M' + n(x - w * .94) + ',' + n(y + w * .04) + ' C' + n(x - w * .55) + ',' + n(y + w * .5) + ' ' + n(x + w * .55) + ',' + n(y + w * .5) + ' ' + n(x + w * .94) + ',' + n(y + w * .04) + ' Q' + x + ',' + n(y + w * .16) + ' ' + n(x - w * .94) + ',' + n(y + w * .04) + ' Z', fill: mx(c, tint ? 80 : 56, sk) }, G);
    S('ellipse', { cx: n(x - w * .1), cy: n(y + w * .26), rx: n(w * .34), ry: n(w * .07), fill: LIT, 'fill-opacity': .34, filter: A.blur(n(w * .05)) }, G);
    return G;
  };

  /* ---------- 正面全身。坐标与旧人形一致：头顶 y≈4，下颌 61.5，会阴 224，足底 342；o.map 可以把整套图形变形到别的比例 ---------- */
  var NECK = [[8.8, 50], [8.8, 58, 9.4, 64, 12.5, 68], [18, 73.6, 29, 73, 38, 76.4]];
  var ARMO = [[46, 78.2, 51.6, 83, 53.8, 91], [56.6, 102, 60.2, 116, 62.8, 130], [64.2, 138, 65.6, 143, 67.2, 149], [70.6, 160, 72.2, 176, 71.6, 190], [71.6, 194, 71.9, 197, 72.6, 200], [74.8, 204, 76.3, 209, 76, 214.5], [75.8, 219, 75.2, 223, 74.4, 227.5], [74, 230.6, 72.9, 233.4, 71.3, 233.2], [69.9, 233, 69.5, 231, 69.5, 229.2], [69.2, 232.2, 68.3, 235, 66.5, 234.8], [64.9, 234.6, 64.7, 232, 64.7, 229.8], [64.2, 232.4, 63.3, 234.2, 61.9, 233.6], [60.5, 233, 60.7, 230, 60.8, 227.4], [60.2, 229.4, 59.3, 230.6, 58.2, 229.8], [57.1, 229, 57.5, 225.6, 57.7, 222.5], [57.8, 219, 57.7, 216, 57.5, 213.5], [56.7, 216, 56, 218.8, 55, 220.6], [54.1, 222, 52.5, 221.3, 52.7, 219.2], [53, 214.8, 54.1, 209, 56.7, 204.5], [58.1, 201.5, 58.6, 199, 58.5, 196], [57.8, 182, 55.2, 168, 52, 155], [48.4, 140, 44.5, 124, 41.4, 110.5]];
  var SIDE = [[41.6, 124, 39, 139, 36.4, 153], [34.6, 163, 34.4, 174, 36, 185], [37.6, 193, 39.9, 199, 40.8, 205]];
  var LEG = [[42.9, 226, 39, 256, 35.3, 278], [34.3, 284, 34.9, 288.5, 35.2, 293], [36.2, 304, 33.6, 316, 31, 325], [31, 329, 33.8, 331.5, 36, 335], [37.8, 338.5, 36.4, 341.8, 31, 342], [25, 342.4, 19.6, 341.8, 18.4, 338.6], [17.8, 335.5, 19.4, 331, 19.8, 326], [17.8, 314, 14.9, 302, 15.6, 290], [15.6, 283, 14.3, 276, 13.2, 268], [11.2, 254, 6.6, 238, 2.2, 224]];
  A.symPath = function (h) {
    var d = 'M' + h[0].join(','), i, p = h[0], back = []; for (i = 1; i < h.length; i++) { var c = h[i]; d += ' C' + c[0] + ',' + c[1] + ' ' + c[2] + ',' + c[3] + ' ' + c[4] + ',' + c[5]; back.push([p, c]); p = [c[4], c[5]]; }
    d += ' L' + -p[0] + ',' + p[1]; for (i = back.length - 1; i >= 0; i--) { var a = back[i][0], q = back[i][1]; d += ' C' + -q[2] + ',' + q[3] + ' ' + -q[0] + ',' + q[1] + ' ' + -a[0] + ',' + a[1]; } return d + ' Z';
  };
  function open(p0, h) { return 'M' + p0.join(',') + h.map(function (c) { return ' C' + c[0] + ',' + c[1] + ' ' + c[2] + ',' + c[3] + ' ' + c[4] + ',' + c[5]; }).join(''); }
  A.fig = {
    sil: A.symPath(NECK.concat(ARMO, SIDE, LEG)), trunk: A.symPath(NECK.concat([[37.5, 88, 39.5, 98, 41.4, 110.5]], SIDE, [[30, 212, 14, 219, 2.2, 224]])),
    arm: open([38, 76.4], ARMO) + ' C39.5,98 37.5,88 38,76.4 Z', hand: open([72.2, 198], ARMO.slice(4, 20)) + ' Z', leg: open([40.8, 205], LEG) + ' C14,219 30,212 40.8,205 Z'
  };
  var PF = { cx: 0, top: 7, chin: 61.6, hw: 22.6, eyeY: 33, eyeX: 10, noseY: 43.4, mouthY: 50, mouthW: 7.4 };
  var TEE = 'M-14,70.5 C-6,79 6,79 14,70.5 C24,73.5 33,74 40,77.4 C49,80.8 53,89 55.4,98 L59.8,114 C53.6,118.6 47.6,120.4 42,119.6 L40.6,112 C40.8,130 37.8,148 36.6,158 C35.2,172 36,184 38.6,199 C20,205 -20,205 -38.6,199 C-36,184 -35.2,172 -36.6,158 C-37.8,148 -40.8,130 -40.6,112 L-42,119.6 C-47.6,120.4 -53.6,118.6 -59.8,114 L-55.4,98 C-53,89 -49,80.8 -40,77.4 C-33,74 -24,73.5 -14,70.5 Z';
  var SHO = 'M-36.4,188 C-20,192 20,192 36.4,188 C39.4,198 42.2,206 42.4,218 L40.2,250 C32,254 17,254 8.4,250 L1.8,229 L-1.8,229 L-8.4,250 C-17,254 -32,254 -40.2,250 L-42.4,218 C-42.2,206 -39.4,198 -36.4,188 Z';
  A.cloth = function (G, D, c, folds, hem, k) { k = k || 1; var q = A.solid(G, D, c, { ao: 9 * k, aoo: .45, rim: 1.6 * k, sw: .8 * k }), f2 = q.inner; folds.forEach(function (d) { soft(f2, d, mx(c, 48, DK), 2.2 * k, .34, 1.1 * k); soft(f2, d, mx(c, 55, '#fff'), 1.3 * k, .24, .8 * k).setAttribute('transform', 'translate(' + n(-1.8 * k) + ',' + n(-.6 * k) + ')'); }); if (hem) A.line(f2, hem, mx(c, 60, DK), 2.4 * k, .55); return q; };
  A.skinBody = function (G, o) {
    o = o || {}; var W = o.map || function (d) { return d; }, k = o.k || 1, sk = o.skin || 'var(--skin)', dk = mx(sk, 44, SHD);
    var q0 = A.solid(G, W(A.fig.sil), sk, { g: { cx: .38, cy: .2, r: .86, hi: 30, lo: 34, k: 'p' }, fill: o.fill, ao: 8 * k, aoo: .42, rim: 1.7 * k, sw: .8 * k, edge: mx(sk, 52, SHD) }), I = q0.inner;
    if (o.lod) return q0;
    function sd(d, w, op, b) { [d, mir(d)].forEach(function (q) { soft(I, W(q), dk, n(w * k), op, n(b * k)); }); }
    function lt(d, w, op, b) { soft(I, W(d), LIT, n(w * k), op, n(b * k)); }
    function glow(x, y, rx, ry, op, b) { var d = 'M' + n(x - rx) + ',' + y + ' C' + n(x - rx) + ',' + n(y - ry * 1.3) + ' ' + n(x + rx) + ',' + n(y - ry * 1.3) + ' ' + n(x + rx) + ',' + y + ' C' + n(x + rx) + ',' + n(y + ry * 1.3) + ' ' + n(x - rx) + ',' + n(y + ry * 1.3) + ' ' + n(x - rx) + ',' + y + ' Z'; soft(I, W(d), LIT, 0, op, n(b * k), 1); }
    if (o.back) {   // 背面：斜方肌、肩胛骨、脊柱沟、臀裂与臀沟、腘窝、小腿肌腹、跟腱
      soft(I, W('M0,60 V184'), dk, n(2.4 * k), .4, n(1.2 * k)); sd('M9,60 C13,72 24,78 36,80', 2.4, .22, 1.3); sd('M12,92 C20,90 28,94 32,102 C32,112 28,122 22,130 C16,122 12,106 12,92', 2.4, .34, 1.3); sd('M41.4,111 C40,122 36,134 31,142', 3, .24, 1.6); sd('M7,184 C10,178 14,176 18,178', 2, .3, 1);
      soft(I, W('M0,188 V226'), dk, n(2 * k), .62, n(.6 * k)); sd('M2,227 C12,234 26,234 38,224', 2.4, .5, .9); sd('M20,276 C24,280 29,280 33,276', 1.8, .4, .8); sd('M26,288 C28,302 28,312 27,320', 2, .26, 1); sd('M24,322 L24,334 M29,322 L29,334', 1.1, .34, .5); sd('M52.5,154 C57,157.5 62,157 66.5,153', 1.6, .34, .7);
      glow(-24, 90, 9, 7, .2, 2.6); glow(18, 90, 9, 7, .1, 2.6); glow(-22, 206, 13, 12, .24, 3.4); glow(18, 206, 13, 12, .15, 3.4); glow(-27, 302, 5, 11, .24, 2); glow(23, 302, 5, 11, .16, 2); lt('M-54,100 C-57,114 -60,128 -62,142', 4, .22, 1.8);
      ['M69.5,229.2 C69.8,224 69.6,220 69,217', 'M64.7,229.8 C65.2,224 65.2,220 64.8,217', 'M60.8,227.4 C61.4,223 61.4,220 61,217'].forEach(function (d) { sd(d, .75, .7, 0); });
      return q0;
    }
    soft(I, W('M-9.5,52 C-6,65 6,66 9.5,52 L10.5,63 C5,71 -5,71 -10.5,63 Z'), dk, 0, .62, n(1.3 * k), 1);   // 颏下影
    sd('M8.6,60 C6.4,66 4,71 2.4,75.5', 1.2, .34, .5); sd('M4,77.4 C12,75.8 23,76.6 33,79.4', 1.5, .5, .5); [1, -1].forEach(function (s) { lt('M' + s * 5 + ',75.6 C' + s * 13 + ',74 ' + s * 23 + ',74.8 ' + s * 32 + ',77.2', 1.3, .42, .5); });
    sd('M41.4,111 C40.6,106 39.6,101 38,96', 1.5, .5, .6); sd('M37,82 C40.5,90 42.5,99 44.5,110', 4, .2, 2.2);   // 腋前襞、三角肌内缘
    if (!o.shirt) {
      sd('M39.6,106 C35.6,117 25,120.6 12,118.2 C7,117.2 3.6,114.6 2.2,110.6', 3, .32, 1.5); soft(I, W('M0,84 V170'), dk, n(1.7 * k), .27, n(.9 * k));
      sd('M4,128 C12,131 20,139 25,150', 1.8, .2, 1); sd('M15.5,136 C17.5,152 16.5,170 11.5,186', 2, .18, 1.1); sd('M38.5,122 C35,132 33.5,142 33.5,152', 3, .18, 1.4);
      glow(-21, 101, 11, 7.5, .2, 3); glow(16, 101, 11, 7.5, .1, 3); glow(-7, 146, 5, 16, .13, 2.5);
      soft(I, W('M-1.4,177.4 C-1.4,174.6 1.4,174.6 1.4,177.4 C1.4,180.4 -1.4,180.4 -1.4,177.4 Z'), dk, 0, .8, 0, 1); lt('M-1.6,180 Q0,181.4 1.6,180', .7, .4, 0);
    }
    sd('M33,238 C30,254 28,264 28.5,274', 2.4, .2, 1.3); sd('M17,272 C19,277.5 20,280 19.5,284', 1.6, .3, .7); sd('M31.5,278 C32,282 31.5,286 29.5,289.5 C26.5,292.5 22.5,292 20,289', 1.5, .42, .7);
    [-1, 1].forEach(function (s) { glow(s * 25.4 - 1, 282, 4, 4.6, .26, 1.3); lt('M' + n(s * 25.5 - 2) + ',236 C' + n(s * 25 - 2) + ',250 ' + n(s * 24.5 - 2) + ',262 ' + n(s * 24.5 - 1.5) + ',270', 5, .16, 2.2); lt('M' + n(s * 24.5 - 1) + ',295 C' + n(s * 25 - 1) + ',306 ' + n(s * 25.5 - 1) + ',316 ' + n(s * 26 - 1) + ',324', 2.4, .22, 1); });
    sd('M18.5,298 C19.5,306 21.5,313 23.5,318', 2.4, .22, 1.2); sd('M20.5,327.5 Q25.5,331 31,327', 1.3, .34, .6); [22, 25, 28, 31].forEach(function (x) { sd('M' + x + ',341.6 L' + n(x + .4) + ',338.4', .7, .6, 0); });
    sd('M55.5,94 C58,102 58.5,110 56,119', 1.8, .22, 1.1); sd('M52.5,154 C57,157.5 62,157 66.5,153', 1.4, .3, .7); sd('M61,164 C63.5,176 64.5,186 65,196', 1.6, .22, 1); sd('M59,199.4 Q65,201.6 72,199.2', 1, .36, .5);
    lt('M50,104 C53,116 56,128 58,140', 4, .16, 1.8); lt('M-54,100 C-57,114 -60,128 -62,142', 4, .24, 1.8); [1, -1].forEach(function (s) { lt('M' + n(s * 64) + ',166 C' + n(s * 66.5) + ',176 ' + n(s * 67) + ',184 ' + n(s * 67) + ',192', 2.6, .2, 1.2); });
    ['M69.5,229.2 C69.8,224 69.6,220 69,217', 'M64.7,229.8 C65.2,224 65.2,220 64.8,217', 'M60.8,227.4 C61.4,223 61.4,220 61,217', 'M57.5,213.5 C58.2,210.5 59,209 60,207.5'].forEach(function (d) { sd(d, .75, .7, 0); });
    return q0;
  };
  A.person = function (g, o) {
    o = o || {}; var G = S('g', { class: 'flat' }, g), sk = o.skin || 'var(--skin)'; A.skinBody(G, o);
    if (o.shorts !== 'none') A.cloth(G, SHO, o.shorts || '#7388a0', ['M-34,194 C-18,197.4 18,197.4 34,194', 'M0,204 C.6,212 .4,220 0,228', 'M-6,229 C-15,221 -26,217 -38,217', 'M6,229 C15,221 26,217 38,217']);
    if (o.shirt) A.cloth(G, TEE, o.shirt, ['M-30,120 C-33,140 -32,164 -34,184', 'M30,120 C33,140 32,164 34,184', 'M-14,152 C-4,160 4,174 6,192', 'M18,140 C13,152 12,162 14,174', 'M-39.6,86 C-42,95 -42,103 -40.6,112', 'M39.6,86 C42,95 42,103 40.6,112'], 'M-14,70.5 C-6,79 6,79 14,70.5');
    A.faceBase(G, PF, { skin: sk }); A.lips(G, 0, 50, 7, sk);
    var mouth = S('path', { d: 'M-6.8,50.2 Q0,51.6 6.8,50.2', fill: 'none', stroke: '#6d2a26', 'stroke-width': .95, 'stroke-linecap': 'round' }, G);
    var eyes = [-1, 1].map(function (s) { var e = A.eyeball(G, s * 10, 33, 4.7, s, { skin: sk }).sclera; e.setAttribute('cx', s * 10); e.setAttribute('cy', 33); return e; });
    [-1, 1].forEach(function (s) { A.brow(G, s * 10.2, 26.8, 5.4, s); });
    if (!o.skin) A.faceHair(G, PF); else S('path', { d: A.hairPath(PF), fill: sk }, G);
    return { g: G, eyes: eyes, mouth: mouth, body: A.fig.sil, face: A.facePath(PF) };
  };
})();
(function () {
  'use strict';
  var A = window.Atlas, S = window.Shell.S, DK = A.DK, uid = 0, LT = '#fff3ea';
  /* ---------- 脑表面：按真实脑沟画。标准坐标：外侧面 x 26–448、y 10–222，前方在左；o.map 映射到别的脑轮廓 ---------- */
  // 每组：[线宽, [路径…]]，由深到浅
  var LAT = [[3.1, ['M106,161 C130,154 150,147 172,143 C205,137 240,132 268,124 C282,120 292,112 299,101', 'M262,10 C257,24 254,36 249,48 C244,62 238,68 234,82 C230,96 224,104 221,116 C219,122 217,127 213,132', 'M130,197 C150,186 168,180 190,176 C222,171 250,169 276,160 C300,152 318,144 334,130 C343,121 348,110 345,97']],
    [2.3, ['M230,14 C227,32 222,42 217,56 C211,70 207,80 204,92 C200,104 197,114 192,126', 'M293,17 C289,34 284,46 279,58 C273,72 269,80 266,92 C262,104 260,110 256,119', 'M218,45 C200,41 184,46 168,48 C146,50 124,56 104,66 C90,72 76,82 63,95', 'M206,90 C190,87 176,92 160,94 C140,97 118,104 98,114 C84,120 70,128 57,132', 'M160,211 C184,204 206,202 230,200 C262,197 290,193 316,184 C334,178 348,170 361,159', 'M275,63 C292,55 306,56 320,60 C336,64 350,66 366,62 C380,58 392,60 403,69', 'M270,106 C271,90 284,80 298,82 C313,84 319,96 314,110', 'M332,85 C344,77 360,80 368,92 C375,104 370,118 359,127']],
    [1.7, ['M168,143 C166,134 162,126 155,117', 'M150,148 C142,142 134,138 123,136', 'M190,68 C176,65 162,70 147,72', 'M133,78 C116,82 100,92 85,101', 'M52,146 C66,150 80,148 95,142', 'M206,21 C190,21 176,26 161,30', 'M143,34 C126,38 112,44 97,53', 'M39,105 C48,98 54,92 58,83', 'M36,128 C44,126 50,122 56,115', 'M316,27 C321,36 322,42 319,51', 'M345,37 C349,46 351,51 350,59', 'M397,75 C391,90 394,104 401,117', 'M379,131 C396,125 412,130 429,126', 'M375,161 C394,157 412,162 433,156', 'M425,99 C417,110 419,118 428,122', 'M384,187 C398,183 410,185 421,180', 'M121,176 C130,177 138,182 142,190', 'M206,187 C218,182 232,184 244,187', 'M286,177 C300,174 312,168 322,160', 'M182,114 C178,120 176,126 178,134', 'M240,99 C236,106 234,112 235,120', 'M298,66 C300,72 300,76 297,82', 'M250,86 C247,94 245,100 246,106', 'M180,77 C172,82 162,84 152,84', 'M298,206 C314,203 330,200 344,195', 'M392,92 C384,90 380,86 378,80', 'M74,112 C68,106 64,104 58,106', 'M296,130 C304,126 310,122 314,117']]];
  var MED = [[3.1, ['M92,126 C100,98 130,80 170,70 C214,60 262,60 300,64 C326,68 345,62 352,44 C354,38 354,34 353,29', 'M395,55 C388,74 384,92 378,112 C376,118 374,122 371,127', 'M350,141 C372,128 392,130 410,136 C424,142 434,144 447,141']],
    [2.2, ['M236,9 C239,26 236,36 231,47', 'M331,93 C346,88 358,90 367,99', 'M70,73 C92,54 120,44 150,38 C174,32 200,28 224,31', 'M204,187 C240,190 280,184 320,182 C352,180 380,176 411,169', 'M42,100 C52,92 64,92 76,98']],
    [1.6, ['M362,34 C368,44 370,54 367,66', 'M404,84 C412,97 420,104 429,110', 'M359,163 C384,157 408,158 431,161', 'M110,64 C126,58 140,54 156,54', 'M180,50 C198,46 212,44 226,48', 'M264,20 C268,32 270,42 266,52', 'M300,16 C304,28 306,40 302,52', 'M54,122 C64,116 74,118 82,124', 'M50,142 C64,146 80,146 96,140', 'M386,70 C378,72 372,78 370,86', 'M414,120 C424,120 432,122 440,126', 'M300,194 C322,192 344,190 362,186', 'M330,16 C336,24 338,32 336,42', 'M90,40 C100,44 106,50 108,58']]];
  // 俯视（前方在上，x ±50、y −62…58）：只写右半，左半镜像
  var TOPR = [[2.6, ['M3,6 C10,1 17,4 25,9 C32,13 38,9 45,5']], [2, ['M4,-9 C12,-13 20,-9 28,-5 C35,-2 40,-7 46,-9', 'M4,20 C11,15 18,18 25,22 C32,26 38,22 44,20', 'M14,-15 C15,-26 13,-38 13,-51', 'M27,-12 C28,-22 26,-32 24,-45']], [1.4, ['M37,-14 C36,-22 34,-30 32,-37', 'M7,-24 C6,-34 6,-42 6,-51', 'M20,-30 C19,-36 18,-42 18,-48', 'M9,30 C15,27 21,29 26,33 C31,36 35,34 39,31', 'M6,42 C12,38 18,41 23,45', 'M17,31 C17,38 15,44 13,51', 'M29,36 C28,41 26,45 23,49', 'M12,10 C13,14 13,17 12,19', 'M33,12 C35,16 35,19 33,23', 'M34,-4 C35,0 35,4 34,9']]];
  var TOP = TOPR.map(function (q) { return [q[0], q[1].concat(q[1].map(function (d) { return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, c) { return (-a * .97).toFixed(1) + ',' + (+c + 1.2).toFixed(1); }); }))]; });
  function mapD(d, f) { return f ? d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { var p = f(+a, +b); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }) : d; }
  function cortex(g, L, o) {
    o = o || {}; var k = o.k || 1, op = o.op || 1, id = 'cx' + (++uid), G = S('g', { class: 'flat gyri' }, g), c = S('clipPath', { id: id }, G); S('path', { d: o.clip }, c); var I = S('g', { 'clip-path': 'url(#' + id + ')', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, G);
    var all = L.map(function (q) { return [q[0] * k, q[1].map(function (d) { return mapD(d, o.map); }).join(' ')]; }), n = function (v) { return v.toFixed(2); };
    all.forEach(function (q) { S('path', { d: q[1], stroke: DK, 'stroke-width': n(q[0] * 4.6), 'stroke-opacity': n(.17 * op), class: 'gy-s', filter: A.blur(n(q[0] * 1.35)) }, I); });   // 沟旁变暗，回顶自然鼓起
    all.forEach(function (q) { S('path', { d: q[1], stroke: LT, 'stroke-width': n(q[0] * .8), 'stroke-opacity': n(.42 * op), class: 'gy-h', filter: A.blur(n(q[0] * .16)), transform: 'translate(' + n(q[0] * .85) + ',' + n(q[0] * .8) + ')' }, I); });
    all.forEach(function (q) { S('path', { d: q[1], stroke: DK, 'stroke-width': n(q[0]), 'stroke-opacity': n(.62 * op), class: 'gy-l' }, I); });
    var w = (o.ao || 24) * k; S('path', { d: o.clip, stroke: DK, 'stroke-width': n(w), class: 'at-ao', filter: A.blur((w / 3.2).toFixed(1)), transform: 'translate(' + n(-w * .16) + ',' + n(-w * .22) + ')' }, I); S('path', { d: o.clip, stroke: LT, 'stroke-width': n(3.2 * k), class: 'at-rim', filter: A.blur(n(1.1 * k)), transform: 'translate(' + n(2.3 * k) + ',' + n(2.9 * k) + ')' }, I);
    return G;
  }
  A.brainLat = function (g, o) { return cortex(g, LAT, o); };
  A.brainMed = function (g, o) { return cortex(g, MED, o); };
  // 小脑：一层层横向的叶片
  A.cerebellum = function (g, x, y, rx, ry, o) {
    o = o || {}; var n = function (v) { return v.toFixed(1); }, P = function (a, b) { return n(x + a * rx) + ',' + n(y + b * ry); }, d = 'M' + P(-1, .05) + ' C' + P(-1, -.7) + ' ' + P(-.45, -1) + ' ' + P(.1, -.98) + ' C' + P(.7, -.94) + ' ' + P(1.04, -.5) + ' ' + P(1, .1) + ' C' + P(.96, .7) + ' ' + P(.4, 1.02) + ' ' + P(-.1, 1) + ' C' + P(-.62, .98) + ' ' + P(-.98, .62) + ' ' + P(-1, .05) + ' Z', q = A.solid(g, d, o.fill || 'var(--cortex)', { ao: ry * .5, rim: 2, sw: 1.1 }), s = '', i;
    for (i = -3; i <= 3; i++) { var t = i / 3.6; s += 'M' + P(-1.05, t * .62 + .1) + ' C' + P(-.5, t * 1.02 + .02) + ' ' + P(.4, t * 1.06 - .04) + ' ' + P(1.05, t * .7 - .02); }
    A.soft(q.inner, s, DK, ry * .16, .3, ry * .06); A.line(q.inner, s, DK, Math.max(.8, ry * .035), .6); A.line(q.inner, s, LT, Math.max(.6, ry * .03), .3).setAttribute('transform', 'translate(0,' + n(ry * .05) + ')'); return q;
  };
  A.brainTop = function (g, o) { var G = cortex(g, TOP, Object.assign({ k: .8, ao: 15 }, o)); A.soft(G.lastChild, mapD('M0,-62 C1,-30 -1,10 0,60', o.map), DK, 5, .5, 1.6); A.line(G.lastChild, mapD('M0,-62 C1,-30 -1,10 0,60', o.map), DK, 2, .85); return G; };
  A.ell = function (cx, cy, rx, ry) { return 'M' + (cx - rx) + ',' + cy + ' C' + (cx - rx) + ',' + (cy - ry * .552) + ' ' + (cx - rx * .552) + ',' + (cy - ry) + ' ' + cx + ',' + (cy - ry) + ' C' + (cx + rx * .552) + ',' + (cy - ry) + ' ' + (cx + rx) + ',' + (cy - ry * .552) + ' ' + (cx + rx) + ',' + cy + ' C' + (cx + rx) + ',' + (cy + ry * .552) + ' ' + (cx + rx * .552) + ',' + (cy + ry) + ' ' + cx + ',' + (cy + ry) + ' C' + (cx - rx * .552) + ',' + (cy + ry) + ' ' + (cx - rx) + ',' + (cy + ry * .552) + ' ' + (cx - rx) + ',' + cy + ' Z'; };
  // 按外框线性映射：b = [x0, x1, y0, y1]
  A.latBox = function (b) { return function (x, y) { return [b[0] + (x - 26) / 422 * (b[1] - b[0]), b[2] + (y - 10) / 212 * (b[3] - b[2])]; }; };
  A.pieces = function (P, v) { for (var i = 1; i < P.length - 1 && v > P[i][0]; i++); var a = P[i - 1], b = P[i]; return a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]); };

  /* ---------- 脑切面的皮质带：沿轮廓一圈灰质，按间隔向内折成沟 ---------- */
  A.ribbon = function (g, d, o) {
    o = o || {}; var w = o.w || 7, step = o.step || 27, len = o.len || 17, c = o.c || 'var(--gm)', id = 'rb' + (++uid), G = S('g', { class: 'flat ribbon' }, g), cp = S('clipPath', { id: id }, G), cq = S('path', { d: d }, cp);
    var I = S('g', { 'clip-path': 'url(#' + id + ')', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, G), p = S('path', { d: d, stroke: c, 'stroke-width': w * 2 }, I), q = o.ao || 16;
    var a1 = S('path', { stroke: c, 'stroke-width': (w * 1.75).toFixed(1) }, I), a2 = S('path', { stroke: DK, 'stroke-width': (w * .62).toFixed(1), 'stroke-opacity': .2, filter: A.blur((w * .2).toFixed(1)) }, I), a3 = S('path', { stroke: o.line || DK, 'stroke-width': (w * .2).toFixed(2), 'stroke-opacity': .7 }, I), a4 = o.ao === 0 ? null : S('path', { d: d, stroke: DK, 'stroke-width': q, class: 'at-ao', filter: A.blur((q / 3.2).toFixed(1)), transform: 'translate(' + (-q * .16).toFixed(1) + ',' + (-q * .22).toFixed(1) + ')' }, I);
    G.set = function (d2) {
      var seed = o.seed || 5, i, a, b, m = 40, ar = 0, s = '', L, k; function R() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; } R();
      [cq, p, a4].forEach(function (e) { if (e) e.setAttribute('d', d2); }); L = p.getTotalLength(); if (!L) return;
      for (i = 0; i < m; i++) { a = p.getPointAtLength(L * i / m); b = p.getPointAtLength(L * ((i + 1) % m) / m); ar += a.x * b.y - b.x * a.y; }
      var sg = ar > 0 ? 1 : -1, N = Math.max(4, Math.round(L / step));
      for (k = 0; k < N; k++) {
        i = L * (k + .5 + (R() - .5) * .5) / N; a = p.getPointAtLength(i); b = p.getPointAtLength(Math.min(L, i + 1.5)); var tx = b.x - a.x, ty = b.y - a.y, z = Math.hypot(tx, ty) || 1, r1 = R(), r2 = R(), r3 = R(), r4 = R(); tx /= z; ty /= z; var nx = -ty * sg, ny = tx * sg;
        if (o.skip && o.skip(a.x, a.y)) continue;
        var l = len * (.62 + r1 * .62), e = (r2 - .5) * l * .7;
        s += 'M' + a.x.toFixed(1) + ',' + a.y.toFixed(1) + ' Q' + (a.x + nx * l * .55 - tx * e * .5).toFixed(1) + ',' + (a.y + ny * l * .55 - ty * e * .5).toFixed(1) + ' ' + (a.x + nx * l + tx * e).toFixed(1) + ',' + (a.y + ny * l + ty * e).toFixed(1);
        if (r3 > .62) s += 'M' + (a.x + nx * l * .6).toFixed(1) + ',' + (a.y + ny * l * .6).toFixed(1) + ' l' + (tx * l * .42 * (r4 > .5 ? 1 : -1) + nx * l * .2).toFixed(1) + ',' + (ty * l * .42 * (r4 > .5 ? 1 : -1) + ny * l * .2).toFixed(1);
      }
      a1.setAttribute('d', s || 'M0,0'); a2.setAttribute('d', s || 'M0,0'); a3.setAttribute('d', s || 'M0,0');
    };
    G.set(d); return G;
  };
})();
(function () {
  'use strict';
  var A = window.Atlas, S = window.Shell.S, mx = A.mx, DK = A.DK, MU = 'var(--musc)', LT = '#fff3ea';
  // 心脏外观（正面）：轮廓约 x −72…78、y −66…95；o.vessels=false 不画大血管
  A.heartExt = function (g, o) {
    o = o || {}; var B = S('g', { class: 'flat' }, g), OUT = 'M-8,-62C-40,-70 -72,-44 -72,-6C-72,40 -30,70 26,92C34,95 40,92 44,84C70,44 78,4 66,-28C56,-56 20,-66 -8,-62Z';
    if (o.vessels !== false) {
      A.tube(B, 'M-46,-104 C-46,-84 -46,-70 -44,-50', 15, 'var(--vein)', { ends: [1, 0] }); [['M2,-112 L6,-98', 6], ['M18,-115 L19,-100', 5], ['M34,-111 L31,-97', 5.5]].forEach(function (t) { A.tube(B, t[0], t[1], 'var(--blood)', { ends: [1, 0] }); });
      A.tube(B, 'M-14,-50C-20,-84 -8,-99 16,-98C38,-96 46,-84 48,-66', 19, 'var(--blood)'); A.tube(B, 'M16,-48C14,-64 20,-76 44,-80', 17, 'var(--vein)', { ends: [0, 1] });
    }
    var q = A.solid(B, OUT, o.color || MU, { ao: 24, aoo: .5, rim: 3.4, sw: 1.2 });
    ['M-60,-20 C-44,14 -14,44 28,74', 'M-66,2 C-46,34 -12,58 26,82', 'M-46,-34 C-34,2 -8,34 26,64', 'M56,-34 C62,0 54,36 40,70', 'M46,-42 C52,-6 46,32 36,66'].forEach(function (d) { A.line(q.inner, d, mx(MU, 48, DK), 1, .22); });
    var LAD = 'M19,-49C16,-18 24,24 36,68C39,80 37,88 30,91', RCA = 'M-16,-58C-46,-52 -64,-26 -60,10C-56,34 -36,50 -16,60', LCX = 'M19,-49C38,-56 58,-46 65,-20';
    A.soft(q.inner, [LAD, RCA, LCX].join(' '), 'var(--fat)', 9, .5, 2.4);
    A.solid(B, 'M-70,-16 C-82,-44 -64,-72 -38,-70 C-24,-68 -20,-58 -26,-50 C-40,-46 -56,-36 -70,-16 Z', mx(MU, 86, DK), { ao: 9, rim: 2, sw: 1 }); A.solid(B, 'M30,-54 C38,-70 58,-68 66,-52 C70,-42 66,-34 60,-36 C52,-46 42,-50 30,-54 Z', mx(MU, 86, DK), { ao: 7, rim: 1.8, sw: 1 });
    var BR = 'M20,-14C34,-8 44,6 50,24 M23,14C34,20 40,32 44,46 M-60,6 C-50,10 -42,18 -36,28 M-56,-22 C-46,-16 -38,-8 -32,2';
    A.line(B, [LAD, RCA, LCX, BR].join(' '), mx('var(--blood)', 42, DK), 4.4, .8); A.line(B, [LAD, RCA, LCX, BR].join(' '), 'var(--blood)', 3, 1); A.line(B, [LAD, RCA, LCX].join(' '), mx('var(--blood)', 50, '#fff'), .9, .6).setAttribute('transform', 'translate(-.6,-.6)');
    B.body = q.body; return B;
  };
})();
(function () {
  'use strict';
  var A = window.Atlas, Sh = window.Shell, S = Sh.S, mx = A.mx, DK = A.DK, uid = 0, SK = 'var(--skin)', ED = '#4a1c10', LT = '#fff4e6';
  function n(v) { return (+v).toFixed(1); }
  var dk = mx(SK, 42, ED);
  // 一整块皮肤：组内几个形状先合成一块，再统一勾边、上明暗，拼接处没有缝
  A.flesh = function (g, r, cls) { var G = S('g', { class: 'flat ' + (cls || '') }, g); G.style.fill = SK; G.style.filter = Sh.fx('flesh', r || 4); return G; };
  function crease(g, d, w, op, b) { return A.soft(g, d, dk, w || 1, op == null ? .55 : op, b == null ? .4 : b); }
  function glow(g, x, y, rx, ry, op, b) { return S('ellipse', { cx: x, cy: y, rx: rx, ry: ry, fill: LT, 'fill-opacity': op, filter: A.blur(b || 3) }, g); }

  /* ---------- 手（右手，指尖朝上，拇指在画面左）。o.dorsal 手背；o.mirror 左右翻转 ---------- */
  // 坐标：腕 y 0–76，掌 y −106…0，指根 y −104；fingers[i].set(0–1 屈曲)，thumb(角度, x, y, 长度比)
  function fingerD(w, L) {
    var a = w / 2; return 'M' + n(-a) + ',12 C' + n(-a - .3) + ',' + n(-L * .12) + ' ' + n(-a * .92) + ',' + n(-L * .24) + ' ' + n(-a * .97) + ',' + n(-L * .4) + ' C' + n(-a * 1.02) + ',' + n(-L * .5) + ' ' + n(-a * .86) + ',' + n(-L * .58) + ' ' + n(-a * .88) + ',' + n(-L * .7) + ' C' + n(-a * .9) + ',' + n(-L * .82) + ' ' + n(-a * .78) + ',' + n(-L) + ' 0,' + n(-L) + ' C' + n(a * .78) + ',' + n(-L) + ' ' + n(a * .9) + ',' + n(-L * .82) + ' ' + n(a * .88) + ',' + n(-L * .7) + ' C' + n(a * .86) + ',' + n(-L * .58) + ' ' + n(a * 1.02) + ',' + n(-L * .5) + ' ' + n(a * .97) + ',' + n(-L * .4) + ' C' + n(a * .92) + ',' + n(-L * .24) + ' ' + n(a + .3) + ',' + n(-L * .12) + ' ' + n(a) + ',12 Z';
  }
  A.fingerD = fingerD;
  A.hand = function (g, o) {
    o = o || {}; var W = S('g', { class: 'flat' }, g), M = A.flesh(W, 4), D = S('g', null, W), i;
    var PALM = 'M-27,78 C-27.5,52 -29,30 -33,10 C-38,-2 -47,-14 -50,-31 C-51.5,-46 -47,-58 -45,-72 C-44,-86 -45.5,-98 -43,-108 C-34,-114 -22,-111 -17,-110 L20,-109 C32,-108 41,-103 43,-94 C47,-76 47,-50 42,-30 C38,-12 33,0 31,14 C29,32 28,54 28,78 Z';
    S('path', { d: PALM }, M);
    var FS = [[-33, -102, 19.5, 72, -6], [-11.5, -107, 20.5, 81, -1.5], [10.5, -104, 19.5, 75, 3.5], [31, -95, 16.5, 59, 10]], id = 'hd' + (++uid);
    var pc = S('clipPath', { id: id + 'p' }, D); S('path', { d: PALM }, pc);
    var thenar = S('g', null, D), hypo = S('g', null, D), pR = S('path', { d: 'M-46,-2 C-50,-40 -50,-78 -43,-108 L10,-110 L10,-2 Z', class: 'shade', opacity: 0, 'clip-path': 'url(#' + id + 'p)' }, D), pU = S('path', { d: 'M10,-110 L20,-109 C32,-108 41,-103 43,-94 C47,-76 47,-50 42,-30 L36,-2 L10,-2 Z', class: 'shade', opacity: 0, 'clip-path': 'url(#' + id + 'p)' }, D), hollow = [S('ellipse', { cx: -27, cy: -40, rx: 15, ry: 26, fill: dk, 'fill-opacity': .6, opacity: 0, filter: A.blur(5) }, D), S('ellipse', { cx: 33, cy: -42, rx: 9, ry: 24, fill: dk, 'fill-opacity': .6, opacity: 0, filter: A.blur(4) }, D)];
    if (o.dorsal) {
      crease(D, 'M-25,-8 L-32,-92 M-6,-6 L-11,-96 M9,-6 L11,-94 M20,-8 L30,-86', 3.4, .2, 1.8); A.soft(D, 'M-28,-10 L-35,-90 M-9,-8 L-14,-94 M6,-8 L8,-92 M17,-10 L27,-84', LT, 2, .26, 1);
      FS.forEach(function (f) { glow(D, f[0] - 2, f[1] + 6, 6, 5, .32, 2); crease(D, 'M' + n(f[0] - 7) + ',' + n(f[1] + 13) + ' Q' + f[0] + ',' + n(f[1] + 17) + ' ' + n(f[0] + 7) + ',' + n(f[1] + 13), 1.6, .3, .8); }); crease(D, 'M-26,8 C-10,12 12,12 27,8', 1.2, .3, .8);
    } else {
      glow(thenar, -29, -44, 15, 26, .32, 5); S('ellipse', { cx: -28, cy: -38, rx: 19, ry: 29, fill: '#d2675a', 'fill-opacity': .13, filter: A.blur(4) }, thenar); glow(hypo, 29, -46, 8, 25, .26, 4); S('ellipse', { cx: 31, cy: -42, rx: 11, ry: 28, fill: '#d2675a', 'fill-opacity': .12, filter: A.blur(4) }, hypo);
      crease(D, 'M-40,-88 C-22,-86 -6,-66 -8,-34 C-9,-20 -12,-12 -15,-4', 1.5, .62); crease(D, 'M-43,-80 C-26,-84 2,-74 27,-46', 1.3, .55); crease(D, 'M43,-74 C28,-78 6,-88 -14,-106', 1.3, .55); crease(D, 'M-30,8 C-12,13 12,13 30,8 M-29,15 C-12,20 12,20 29,15', 1.1, .45);
    }
    var fingers = FS.map(function (f, k) {
      var P0 = 'translate(' + f[0] + ',' + f[1] + ') rotate(' + f[4] + ')', w = f[2], r = S('path', { transform: P0 }, M), G = S('g', { transform: P0 }, D), cid = id + k, cp = S('clipPath', { id: cid }, G), cq = S('path', null, cp), a = w / 2;
      var sh = S('rect', { x: -a, width: w, class: 'shade', opacity: 0, 'clip-path': 'url(#' + cid + ')' }, G), shL = S('rect', { x: -a, width: a, class: 'shade', opacity: 0, 'clip-path': 'url(#' + cid + ')' }, G), shU = S('rect', { x: 0, width: a, class: 'shade', opacity: 0, 'clip-path': 'url(#' + cid + ')' }, G);
      var cr = [crease(G, '', 1.1, .5, .3), crease(G, '', 1.1, .5, .3)], nail = S('path', { fill: mx('#f3cdbf', 78, SK), stroke: dk, 'stroke-width': .7, 'stroke-opacity': .6, opacity: 0 }, G), pad = glow(G, -1, 0, a * .5, 7, .3, 2);
      var q = { r: r, f: f };
      q.set = function (fl) {
        var L = f[3] * (1 - .55 * fl), d = fingerD(w, L); r.setAttribute('d', d); cq.setAttribute('d', d); [sh, shL, shU].forEach(function (e) { e.setAttribute('y', n(-L - 2)); e.setAttribute('height', n(L + 6)); });
        [.4, .7].forEach(function (u, j) { var y = -L * u, z = a * .74; cr[j].setAttribute('d', o.dorsal ? 'M' + n(-z) + ',' + n(y - 1.6) + ' Q0,' + n(y - 4) + ' ' + n(z) + ',' + n(y - 1.6) + ' M' + n(-z) + ',' + n(y + 1.6) + ' Q0,' + n(y + 3.6) + ' ' + n(z) + ',' + n(y + 1.6) : 'M' + n(-z) + ',' + n(y) + ' Q0,' + n(y + 1.8) + ' ' + n(z) + ',' + n(y)); });
        var nl = o.dorsal ? 1 : fl, nh = o.dorsal ? 15 : 13 * Math.max(.4, fl), nw = a * .62, ny = -L + 2.6; nail.setAttribute('opacity', n(Math.min(1, nl * 1.3))); nail.setAttribute('d', 'M' + n(-nw) + ',' + n(ny + 4) + ' C' + n(-nw) + ',' + n(ny - 1.5) + ' ' + n(nw) + ',' + n(ny - 1.5) + ' ' + n(nw) + ',' + n(ny + 4) + ' L' + n(nw * .9) + ',' + n(ny + nh - 3) + ' C' + n(nw * .7) + ',' + n(ny + nh) + ' ' + n(-nw * .7) + ',' + n(ny + nh) + ' ' + n(-nw * .9) + ',' + n(ny + nh - 3) + ' Z');
        pad.setAttribute('cy', n(-L * .86)); pad.setAttribute('opacity', o.dorsal ? 0 : n(1 - fl));
      };
      q.over = function (u, c) { var L = f[3]; return S('rect', { x: n(-a - 1), y: n(-L - 2), width: n(w + 2), height: n(L * u + 2), rx: 3, fill: c, 'fill-opacity': .8, opacity: 0, 'clip-path': 'url(#' + cid + ')' }, G); }; q.joint = function (u) { var t = f[4] * Math.PI / 180, y = -f[3] * u; return [f[0] - y * Math.sin(t), f[1] + y * Math.cos(t)]; };
      q.sh = sh; q.shL = shL; q.shU = shU; q.set(0); return q;
    });
    // 拇指单独成组：对掌时能压在掌面上
    var th = A.flesh(W, 3.4), TD = 'M-13,16 C-16,2 -14,-12 -11.5,-24 C-10,-32 -11.5,-38 -10.5,-47 C-9.5,-57 -6,-65 0,-65 C6.5,-65 10,-56 10.5,-46 C11,-38 10,-31 12,-22 C14.5,-10 18,2 17,16 C10,24 -8,24 -13,16 Z', tw = S('g', null, W), thP = S('path', { d: TD }, th), tc = S('clipPath', { id: id + 't' }, tw); S('path', { d: TD }, tc);
    var thS = S('rect', { x: -18, y: -68, width: 40, height: 74, class: 'shade', opacity: 0, 'clip-path': 'url(#' + id + 't)' }, tw); crease(tw, 'M-9,-36 Q0,-33 9,-36 M-9,-33 Q0,-30 9,-33', 1, .42, .3);
    if (o.dorsal) S('path', { d: 'M-6,-52 C-6,-61 6,-61 6,-52 L5.4,-43 C4,-40 -4,-40 -5.4,-43 Z', fill: mx('#f3cdbf', 78, SK), stroke: dk, 'stroke-width': .7, 'stroke-opacity': .6 }, tw); else glow(tw, -1, -52, 5, 8, .3, 2);
    // 拇指根部与手掌的接缝用一层柔和的皮肤色盖住
    var web = S('ellipse', { cx: -38, cy: -22, rx: 13, ry: 15, fill: mx(SK, 97, LT), 'fill-opacity': .95, filter: A.blur(3.4) }, W);
    var api = { g: W, fingers: fingers, thumbOver: function (u, c) { return S('rect', { x: -18, y: -68, width: 40, height: n(68 * u), fill: c, 'fill-opacity': .8, opacity: 0, 'clip-path': 'url(#' + id + 't)' }, tw); },
      thumb: function (a, bx, by, sc) { var t = 'translate(' + (bx == null ? -40 : bx) + ',' + (by == null ? -26 : by) + ') rotate(' + a.toFixed(1) + ') scale(1,' + (sc || 1).toFixed(2) + ')'; th.setAttribute('transform', t); tw.setAttribute('transform', t); web.setAttribute('opacity', a > -10 ? 0 : 1); web.setAttribute('cx', n((bx == null ? -40 : bx) + 5)); web.setAttribute('cy', n((by == null ? -26 : by) + 6)); },
      atrophy: function (w, v) { (w === 'thenar' ? thenar : hypo).setAttribute('opacity', n(1 - v)); hollow[w === 'thenar' ? 0 : 1].setAttribute('opacity', n(v)); },
      shade: function (list, v) { var m = { pR: pR, pU: pU, thumb: thS }; list.forEach(function (k) { var e = m[k]; if (!e) { var p = k.split(':'), fo = fingers[+p[0]]; e = p[1] === 'L' ? fo.shL : p[1] === 'U' ? fo.shU : fo.sh; } Sh.fade(e, v == null ? 1 : v, 400); }); } };
    api.thumb(-40); return api;
  };

  /* ---------- 前臂 + 手，侧面，指向右；腕在原点。set(腕角, 掌指角) ---------- */
  A.sideArm = function (g) {
    var W = S('g', { class: 'flat' }, g), M = A.flesh(W, 5), D = S('g', null, W); S('path', { d: 'M-222,-27 C-176,-33 -128,-27 -78,-18 C-48,-13 -22,-12.5 0,-12 C12,-11 12,12 0,13 C-24,14 -54,18 -92,26 C-140,35 -190,33 -222,28 Z' }, M);
    var H = S('g', null, M), F = S('g', null, H), HD = S('g', null, D), FD = S('g', null, HD);
    S('path', { d: 'M-5,-12.5 C10,-16 30,-19 48,-18 C58,-17.5 68,-15 72,-9 C74,0 72,9 64,12 C46,17 20,17 -4,13 C-13,8 -13,-7 -5,-12.5 Z' }, H); S('path', { d: 'M12,10 C24,14 38,20 50,27 C58,31 68,34 72,39 C73,43.5 67,45 60,43 C46,40 30,34 16,24 C8,18 4,10 12,10 Z' }, H);
    S('path', { d: 'M62,-13 C78,-14.5 90,-13 100,-10.5 C112,-9 124,-6 129,-2.5 C132,1 129,5 122,5.5 C110,7 98,7 88,9 C78,11 68,12 62,11 C54,6 54,-8 62,-13 Z' }, F);
    A.soft(D, 'M-200,-16 C-150,-20 -90,-12 -30,-6', LT, 7, .22, 3.4); A.soft(D, 'M-190,18 C-140,24 -80,14 -20,8', dk, 8, .2, 4); crease(D, 'M2,-9 C5,-3 5,3 2,9', 1.2, .4, .7);
    A.soft(HD, 'M8,-9 C26,-13 44,-13 60,-11', LT, 4, .26, 2); crease(HD, 'M20,12 C32,14 44,20 54,27', 1.4, .5, .6); S('path', { d: 'M62,37 C66,37 70,38.5 71,41 C68,43 63,42 61,40 Z', fill: mx('#f3cdbf', 78, SK), 'fill-opacity': .9 }, HD);
    crease(FD, 'M92,-11 C95,-6 95,1 92,7 M110,-8 C112,-4 112,1 110,5', 1, .45, .3); crease(FD, 'M70,2 C88,0 106,0 124,1', 1, .5, .3); S('path', { d: 'M117,-7 C123,-6 128,-4 129,-2 C126,-1 121,-2 117,-3 Z', fill: mx('#f3cdbf', 78, SK), stroke: dk, 'stroke-width': .5, 'stroke-opacity': .5 }, FD);
    return { g: W, set: function (a, fl) { var r = 'rotate(' + a.toFixed(1) + ')', f = 'rotate(' + (fl || 0).toFixed(1) + ' 62 0)'; [H, HD].forEach(function (e) { e.setAttribute('transform', r); }); [F, FD].forEach(function (e) { e.setAttribute('transform', f); }); } };
  };

  /* ---------- 小腿 + 足，侧面，足尖向右；踝在原点。set(角度)，shade('lat'|'dor'|'sole', v) ---------- */
  A.FOOT = { leg: 'M-25,-214 C-40,-178 -40,-132 -26,-88 C-18,-60 -15,-36 -15.5,-6 C-16,8 15,8 14.5,-8 C14,-40 17,-82 21,-130 C23,-162 23,-190 21,-214 Z', foot: 'M-14.5,-22 C-17,-12 -25,-2 -29.5,8 C-32.5,17 -28,25 -18,25.5 C-8,26 2,22 14,20.5 C28,19 40,23 54,25 C66,26 80,26 87,21 C92,16.5 88,10.5 79,8 C60,3 42,-6 28,-14 C20,-19 15.5,-23 13.5,-30 C8,-38 -10,-38 -14.5,-22 Z', detail: footDetail };
  function footDetail(D, FD) {
    A.soft(D, 'M-16,-196 C-26,-164 -26,-130 -16,-92', LT, 8, .24, 4); A.soft(D, 'M12,-200 C12,-150 8,-90 6,-30', LT, 3, .2, 1.6); A.soft(D, 'M-4,-120 C-6,-80 -6,-50 -8,-24', dk, 4, .2, 2.4);
    glow(FD, 0, -4, 6, 6, .34, 1.8); crease(FD, 'M-8,2 C-4,7 5,7 9,1', 1.4, .42, .8); A.soft(FD, 'M18,-16 C34,-6 52,3 74,9', LT, 4, .24, 2); crease(FD, 'M66,18 C72,16 78,17 82,21 M58,20 C62,17 66,17 70,19', 1, .5, .3); S('path', { d: 'M78,9.5 C83,10.5 87,12.5 88,15 C84,15.5 80,14.5 77,12.5 Z', fill: mx('#f3cdbf', 78, SK), stroke: dk, 'stroke-width': .5, 'stroke-opacity': .5 }, FD);
  }
  A.sideFoot = function (g) {
    var W = S('g', { class: 'flat' }, g), M = A.flesh(W, 5), D = S('g', null, W), id = 'ft' + (++uid), LG = A.FOOT.leg;
    var FT = A.FOOT.foot;
    S('path', { d: LG }, M); var F = S('g', null, M), FD = S('g', null, D); S('path', { d: FT }, F);
    var c1 = S('clipPath', { id: id + 'a' }, D); S('path', { d: LG }, c1); var c2 = S('clipPath', { id: id + 'b' }, FD); S('path', { d: FT }, c2);
    footDetail(D, FD);
    var shL = S('path', { d: 'M0,-150 C10,-120 14,-60 16,2 L0,2 Z', class: 'shade', opacity: 0, 'clip-path': 'url(#' + id + 'a)' }, D);
    var shD = S('path', { d: 'M12,-32 C20,-18 42,-8 62,2 C74,5 90,8 90,16 L70,14 C50,10 28,2 8,-8 Z', class: 'shade', opacity: 0, 'clip-path': 'url(#' + id + 'b)' }, FD), shS = S('path', { d: 'M-34,15 C-10,20 10,13 30,14 C50,16 70,18 94,14 L94,30 L-34,30 Z', class: 'shade', opacity: 0, 'clip-path': 'url(#' + id + 'b)' }, FD);
    return { g: W, set: function (a) { var t = 'rotate(' + a.toFixed(1) + ')'; F.setAttribute('transform', t); FD.setAttribute('transform', t); }, shade: function (k, v) { Sh.fade({ lat: shL, dor: shD, sole: shS }[k], v, 400); } };
  };

  /* ---------- 侧脸（面向右，半径约 21）。第二个 circle 是睁开的眼，页面用它做闭眼动画 ---------- */
  A.headSide = function (hd, o) {
    o = o || {}; S('circle', { cx: -4, cy: -4, r: 8, fill: 'none' }, hd);
    A.solid(hd, 'M2,-21.5 C11,-21.5 16.8,-16 17.4,-8.5 C17.7,-6 17,-4.6 17.3,-3 C18.4,0 21.2,3.2 22.2,5.6 C22.7,7.2 21.4,8 19.1,8.2 C18.8,9 19.1,9.6 20,10.8 C20.5,11.6 19.8,12.2 18.8,12.4 C19.8,13 20,14.2 18.9,15 C18.1,15.8 18.1,16.6 18.6,18 C19,20.6 16.8,22.4 13.4,22.4 C9,22.4 5,20.2 1.6,16.4 C-3,17 -10,16 -16.5,11.5 C-21,4 -21.5,-6 -17,-13.5 C-13,-19.5 -6,-21.5 2,-21.5 Z', o.skin || SK, { ao: 7, aoo: .42, rim: 1.7, sw: .8, edge: mx(SK, 52, ED) });
    A.soft(hd, 'M19,8.2 C17,8.6 15.6,8 15.6,6.4', dk, .9, .7, 0); A.soft(hd, 'M18.6,12.4 L14.8,12.9', '#7a322c', .95, .85, 0); A.soft(hd, 'M2,16 C6,14.6 9.5,11 11,6', dk, 2.2, .24, 1.2); A.soft(hd, 'M9,2 C11,4.6 14,5.2 16,3.4', dk, 1.4, .2, .7);
    if (o.closed) A.line(hd, 'M9,-1.6 C10.6,.2 13.6,.2 15.6,-1.4', '#2a1712', 1.1, .9); else { S('circle', { cx: 12.3, cy: -1.7, r: 1.75, fill: '#2a1a12' }, hd); A.line(hd, 'M8.8,-2.4 C10.4,-4.2 13.6,-4.4 15.6,-2.6', '#2a1712', 1, .9); } S('path', { d: 'M7.6,-7.2 C10.4,-9.6 14.4,-9.4 16.6,-7 C14,-8 11,-8 7.8,-6 Z', fill: '#2c1d17', 'fill-opacity': .85 }, hd);
    A.solid(hd, 'M-3.6,-3.4 C-6.6,-3 -7.2,1.6 -5.6,5.4 C-4.6,8.2 -1.8,8.2 -1.4,5.4 C-1.2,3.4 .4,1.6 .2,-.8 C0,-2.8 -1.6,-3.8 -3.6,-3.4 Z', o.skin || SK, { ao: 3, rim: .8, sw: .8, edge: dk }); A.soft(hd, 'M-4.4,-1.2 C-5.4,1 -4.8,3.6 -3.4,5.2', dk, .8, .6, .3);
    if (o.hair !== false) { S('path', { d: 'M17.2,-9.4 C16.6,-18.6 10,-24.6 1,-24.6 C-11.5,-24.6 -21.8,-17 -21.8,-4 C-21.8,3 -19.7,8.2 -16.6,11.8 C-13.5,10.2 -11.6,6.5 -10.6,3 C-9,4.6 -7.6,3 -6.6,-1 L-5.6,-5 C-4.6,-2.2 -3,-1.6 -1.8,-3.2 C-1,-6.6 .6,-9.8 4,-11.8 C9,-11.2 13.5,-11.2 17.2,-9.4 Z', fill: 'url(#g-hair)' }, hd); A.line(hd, 'M14,-13 C8,-17 -2,-19 -10,-15 M13,-16 C6,-21 -6,-22 -14,-15 M-12,-12 C-17,-7 -18,0 -16,7 M-7,-13 C-13,-9 -15,-2 -13,5', '#b0937d', .7, .3); A.soft(hd, 'M9,-20 C2,-22.6 -8,-21 -14,-14', '#c8a88e', 2.2, .34, 1.2); }
    return hd;
  };
  // 俯视的头（面朝上方，半宽 r）
  A.headTop = function (g, x, y, r) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (r / 50).toFixed(3) + ')', class: 'flat' }, g), M = A.flesh(G, 4);
    S('path', { d: 'M0,-60 C28,-60 47,-36 48,-4 C49,30 30,56 0,56 C-30,56 -49,30 -48,-4 C-47,-36 -28,-60 0,-60 Z' }, M); S('path', { d: 'M-8,-56 C-7,-66 -4,-71 0,-71 C4,-71 7,-66 8,-56 Z' }, M); [-1, 1].forEach(function (k) { S('path', { d: 'M' + k * 45 + ',-8 C' + k * 56 + ',-14 ' + k * 62 + ',-2 ' + k * 57 + ',8 C' + k * 54 + ',14 ' + k * 47 + ',14 ' + k * 45 + ',8 Z' }, M); });
    var H = 'M0,-46 C26,-47 45,-28 46,-2 C47,32 29,57 0,57 C-29,57 -47,32 -46,-2 C-45,-28 -26,-47 0,-46 Z'; S('path', { d: H, fill: 'url(#g-hair)' }, G); var d = '', i; for (i = 0; i < 14; i++) { var a = i / 14 * 6.283, c = Math.cos(a), s = Math.sin(a); d += 'M' + n(6 + c * 5) + ',' + n(12 + s * 5) + ' C' + n(6 + c * 20 - s * 7) + ',' + n(12 + s * 20 + c * 7) + ' ' + n(c * 34 - s * 8) + ',' + n(6 + s * 40 + c * 8) + ' ' + n(c * 41) + ',' + n(5 + s * 46); } A.line(G, d, '#b0937d', .9, .34); A.soft(G, 'M-30,-22 C-20,-36 0,-40 16,-36', '#c8a88e', 5, .3, 2.6);
    return G;
  };

  /* ---------- 仰卧：下肢（侧面，髋在原点，足尖朝上，向右伸 len）；躯干、头、另一条腿 ---------- */
  A.supineLeg = function (g, x, y, len, o) {
    var k = len / 250, G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + k.toFixed(3) + ',' + ((o && o.t) || k).toFixed(3) + ')', class: 'flat' }, g), M = A.flesh(G, 5);
    S('path', { d: 'M-8,-19 C26,-23 66,-19 98,-13 C106,-15 116,-15 124,-11 C152,-9.5 196,-9 224,-9 C230,-9.5 233,-13 235,-19 L240,-36 C242,-43 251,-43 253,-36 L257,-8 C260,4 256,13 247,14 C237,14.5 230,10 221,10 C196,17 166,19 140,13 C128,10 116,11 104,14 C70,22 26,22 -8,18 C-20,12 -20,-12 -8,-19 Z' }, M);
    A.soft(G, 'M6,-10 C40,-13 74,-10 98,-6', LT, 7, .24, 3.4); glow(G, 112, -8, 9, 4.6, .34, 2); crease(G, 'M100,-4 C108,2 118,2 126,-3', 1.4, .34, .9); A.soft(G, 'M132,-4 C160,-3 190,-3 218,-3', LT, 3, .24, 1.6); A.soft(G, 'M134,8 C160,13 190,12 214,6', dk, 4, .24, 2.2); glow(G, 236, 1, 4, 4, .34, 1.4); crease(G, 'M240,-34 L252,-33', 1, .4, .4); S('path', { d: 'M243,-41 C246,-43 250,-42 251.5,-39 L246,-36 Z', fill: mx('#f3cdbf', 78, SK), 'fill-opacity': .9 }, G);
    return G;
  };
  // 躯干仰卧：肩在左、髋在 (x, y)，床面约 y+14；w 为髋到颈根的长度
  A.supineBody = function (g, x, y, w, o) {
    o = o || {}; var k = w / 130, G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + k.toFixed(3) + ')', class: 'flat' }, g), c = o.shirt || '#7f93ac', B = S('g', null, G);
    B.style.filter = Sh.fx('vol', 5); S('path', { d: 'M14,-18 C-12,-26 -34,-22 -60,-26 C-92,-31 -118,-30 -132,-20 C-139,-12 -139,4 -131,12 C-100,18 -40,18 12,17 C22,10 23,-10 14,-18 Z', fill: c, stroke: mx(c, 55, DK), 'stroke-width': 1 }, B); A.soft(G, 'M-20,-14 C-34,-8 -48,-10 -60,-16 M-6,2 C-20,8 -40,8 -56,4', mx(c, 45, DK), 2.4, .3, 1.2);
    var N = A.flesh(G, 3); S('path', { d: 'M-126,-13 C-136,-15 -144,-14 -150,-12 L-150,8 C-142,10 -134,10 -126,8 Z' }, N); G.insertBefore(N, B);
    var H = S('g', { transform: 'translate(-164,-6) rotate(-90) scale(1.05)' }, G); A.headSide(H, {});
    var Ar = A.flesh(G, 3); S('path', { d: 'M-104,-6 C-80,-8 -54,-6 -36,-3 C-20,-3 -6,-4 6,-4 C16,-6 26,-4 28,0 C27,6 18,8 6,7 C-8,8 -24,8 -38,9 C-60,12 -84,12 -104,8 C-112,4 -112,-4 -104,-6 Z' }, Ar); var SL = S('g', null, G); SL.style.filter = Sh.fx('vol', 3); S('path', { d: 'M-122,-10 C-104,-13 -84,-11 -70,-9 L-70,12 C-86,15 -106,15 -122,10 C-130,5 -130,-6 -122,-10 Z', fill: c, stroke: mx(c, 55, DK), 'stroke-width': 1 }, SL); return G;
  };
})();
/* 会动的肢体和局部特写。姿势（关节坐标、角度）由页面给，轮廓和明暗在这里统一处理 */
(function () {
  'use strict';
  var A = window.Atlas, Sh = window.Shell, S = Sh.S, mx = A.mx, DK = A.DK, uid = 0;
  var SK = 'var(--skin)', ED = '#4a1c10', LT = '#fff4e6', dk = mx(SK, 42, ED), NAIL = mx('#f3cdbf', 78, SK);
  function n(v) { return (+v).toFixed(1); }
  function crease(g, d, w, op, b) { return A.soft(g, d, dk, w || 1, op == null ? .55 : op, b == null ? .4 : b); }
  function glow(g, x, y, rx, ry, op, b) { return S('ellipse', { cx: x, cy: y, rx: rx, ry: ry, fill: LT, 'fill-opacity': op, filter: A.blur(b || 3) }, g); }
  function clothG(g, c, r) { var G = S('g', { class: 'flat' }, g); G.style.fill = c; G.style.filter = Sh.fx('cloth', r || 4); return G; }
  // 同一个动作同时作用到皮肤层和细节层
  function both(a, b) { return { setAttribute: function (k, v) { a.setAttribute(k, v); b.setAttribute(k, v); } }; }
  A.both = both;

  /* ---------- 一串关节连成的肢体。P 关节坐标，W 各关节处的粗细，B 每一段肌腹向两侧鼓出多少 [右侧, 左侧] ---------- */
  A.limbPath = function (P, W, B) {
    var d = '', i;
    function seg(p, q, a, b, m) {
      var L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L;
      function at(t, s) { return n(p[0] + ux * L * t - uy * s) + ',' + n(p[1] + uy * L * t + ux * s); }
      return 'M' + at(0, a) + ' C' + at(.3, a + m[0]) + ' ' + at(.68, b + m[0] * .7) + ' ' + at(1, b) + ' A' + n(b) + ',' + n(b) + ' 0 0 0 ' + at(1, -b) + ' C' + at(.68, -b - m[1] * .7) + ' ' + at(.3, -a - m[1]) + ' ' + at(0, -a) + ' A' + n(a) + ',' + n(a) + ' 0 0 0 ' + at(0, a) + ' Z';
    }
    for (i = 0; i < P.length - 1; i++) d += seg(P[i], P[i + 1], W[i] / 2, W[i + 1] / 2, (B && B[i]) || [0, 0]);
    return d;
  };
  // 顶替页面里用粗线画的肢体：照旧 setAttribute('d' 或 'points', …)，折线自动换算成有粗细的轮廓。o.fill 是衣料色，缺省为皮肤
  A.limbOf = function (g, W, o) {
    o = o || {}; var M = o.fill ? clothG(g, o.fill, o.r || 3) : A.flesh(g, o.r || 3, o.skin), p = S('path', null, M);
    function put(v) {
      var d = ''; v.split('M').forEach(function (s) { var q = (s.match(/-?[\d.]+/g) || []).map(Number), P = [], i; for (i = 0; i + 1 < q.length; i += 2) P.push([q[i], q[i + 1]]); if (P.length > 1) d += A.limbPath(P, W, o.belly); });
      p.setAttribute('d', d);
    }
    var api = { g: M, path: p, setAttribute: function (k, v) { if (k === 'd' || k === 'points') put(String(v)); else M.setAttribute(k, v); } };
    if (o.d) put(o.d); return api;
  };

  // 弯曲的躯干：d 是任意曲线，沿线取点，粗细按 W 插值
  A.limbCurve = function (g, W, o) {
    o = o || {}; var M = o.fill ? clothG(g, o.fill, o.r || 5) : A.flesh(g, o.r || 5, o.skin), p = S('path', null, M), h = S('path', { fill: 'none', stroke: 'none' }, S('defs', null, g)), N = 10;
    return { g: M, setAttribute: function (k, v) {
      if (k !== 'd') { M.setAttribute(k, v); return; } h.setAttribute('d', v); var L = h.getTotalLength(), P = [], w = [], i;
      for (i = 0; i <= N; i++) { var q = h.getPointAtLength(L * i / N), t = i / N * (W.length - 1), a = Math.min(W.length - 2, Math.floor(t)); P.push([q.x, q.y]); w.push(W[a] + (W[a + 1] - W[a]) * (t - a)); }
      p.setAttribute('d', A.limbPath(P, w)); } };
  };

  /* ---------- 坐位的腿（膝反射）。hip、K 是髋和膝，len 小腿长，w 膝部粗细；返回能转动的小腿 ---------- */
  A.seatedLeg = function (g, hip, K, len, w) {
    var W = S('g', { class: 'flat' }, g), M = A.flesh(W, 4.4), D = S('g', null, W), L = K.x - hip.x, x = hip.x, y = K.y, kx = K.x, k = len / 205;
    S('path', { d: 'M' + n(x - 6) + ',' + n(y - w * .66) + ' C' + n(x + L * .28) + ',' + n(y - w * .84) + ' ' + n(x + L * .66) + ',' + n(y - w * .7) + ' ' + n(kx - w * .3) + ',' + n(y - w * .52) + ' C' + n(kx + w * .3) + ',' + n(y - w * .52) + ' ' + n(kx + w * .52) + ',' + n(y - w * .12) + ' ' + n(kx + w * .44) + ',' + n(y + w * .24) + ' C' + n(kx + w * .2) + ',' + n(y + w * .5) + ' ' + n(kx - w * .3) + ',' + n(y + w * .5) + ' ' + n(kx - w * .6) + ',' + n(y + w * .44) + ' C' + n(x + L * .6) + ',' + n(y + w * .62) + ' ' + n(x + L * .3) + ',' + n(y + w * .64) + ' ' + n(x - 6) + ',' + n(y + w * .58) + ' Z' }, M);
    var tf = 'translate(' + n(kx) + ',' + n(y + len) + ') scale(' + k.toFixed(3) + ')', F = S('g', null, M), FD = S('g', null, D), f = S('g', { transform: tf }, F), fd = S('g', { transform: tf }, FD);
    S('path', { d: A.FOOT.leg }, f); S('path', { d: A.FOOT.foot }, f); A.FOOT.detail(fd, fd);
    A.soft(D, 'M' + n(x + L * .2) + ',' + n(y - w * .46) + ' C' + n(x + L * .45) + ',' + n(y - w * .56) + ' ' + n(x + L * .7) + ',' + n(y - w * .44) + ' ' + n(kx - w * .5) + ',' + n(y - w * .28), LT, w * .22, .26, w * .1); A.soft(D, 'M' + n(x + L * .1) + ',' + n(y + w * .34) + ' C' + n(x + L * .4) + ',' + n(y + w * .4) + ' ' + n(x + L * .7) + ',' + n(y + w * .34) + ' ' + n(kx - w * .7) + ',' + n(y + w * .24), dk, w * .2, .24, w * .1);
    A.cloth(W, 'M' + n(x - 12) + ',' + n(y - w * .84) + ' C' + n(x + L * .06) + ',' + n(y - w * .96) + ' ' + n(x + L * .14) + ',' + n(y - w * .94) + ' ' + n(x + L * .24) + ',' + n(y - w * .88) + ' C' + n(x + L * .2) + ',' + n(y - w * .3) + ' ' + n(x + L * .2) + ',' + n(y + w * .3) + ' ' + n(x + L * .23) + ',' + n(y + w * .74) + ' C' + n(x + L * .1) + ',' + n(y + w * .8) + ' ' + n(x) + ',' + n(y + w * .76) + ' ' + n(x - 12) + ',' + n(y + w * .66) + ' Z', '#7388a0', ['M' + n(x) + ',' + n(y - w * .5) + ' C' + n(x + L * .08) + ',' + n(y - w * .2) + ' ' + n(x + L * .1) + ',' + n(y + w * .2) + ' ' + n(x + L * .16) + ',' + n(y + w * .5)], null, .7);
    return { shank: both(F, FD) };
  };

  /* ---------- 屈肘的手臂。Sd 肩、E 肘 [x, y]；前臂沿 +x 画长 len，页面转动返回的 fore。o.fist 握拳，缺省手半张 ---------- */
  A.armRig = function (g, Sd, E, len, w, o) {
    o = o || {}; var W = S('g', { class: 'flat' }, g), M = A.flesh(W, 4), D = S('g', null, W), F = S('g', null, M), FD = S('g', null, D), a = w * .44, b = w * .27, x = E[0], y = E[1], X = function (t) { return n(x + len * t); }, Y = function (v) { return n(y + v); };
    S('path', { d: A.limbPath([Sd, E], [w * 1.1, w * .84], [o.belly || [w * .14, w * .06]]) }, M);
    S('path', { d: 'M' + X(-.04) + ',' + Y(-a * .9) + ' C' + X(.16) + ',' + Y(-a * 1.34) + ' ' + X(.44) + ',' + Y(-a * 1.12) + ' ' + X(.98) + ',' + Y(-b) + ' L' + X(.98) + ',' + Y(b) + ' C' + X(.5) + ',' + Y(a * 1.1) + ' ' + X(.18) + ',' + Y(a * 1.2) + ' ' + X(-.04) + ',' + Y(a * .9) + ' C' + X(-.14) + ',' + Y(a * .5) + ' ' + X(-.14) + ',' + Y(-a * .5) + ' ' + X(-.04) + ',' + Y(-a * .9) + ' Z' }, F);
    var h = S('g', { transform: 'translate(' + X(1) + ',' + Y(0) + ') scale(' + (w / 25).toFixed(3) + ')' }, F), hd = S('g', { transform: h.getAttribute('transform') }, FD);
    if (o.fist) {
      S('path', { d: 'M-4,-6.6 C2,-10 8,-13.6 15,-12.6 C22,-11.6 26,-7 26,-1 C26,6 23,11 16,12.4 C8,14 2,11 -4,6.6 Z' }, h);
      crease(hd, 'M25,-5 C19,-8.6 12.6,-5.6 12.6,-.6 C12.6,3.4 17,4.6 20,2.2', 1, .6, .2); crease(hd, 'M2,5.6 C7,9.6 13,10.6 18,7.4 C20,5.8 20,3.6 18,3', 1, .55, .2); crease(hd, 'M12,-12 C14,-9.6 15,-8 15,-6 M18.6,-11 C20,-9 20.4,-7.6 20.4,-6', .8, .4, .3);
    } else {
      S('path', { d: 'M-4,-6.6 C2,-8.4 8,-9.6 13,-9.4 C20,-9 27,-6.6 33,-2.6 C37,.4 38,4 35,5.4 C32,6.4 29,4 25,3 C27,6 27,9 24,9.6 C20,10.2 17,8.6 14,8 C8,8.6 2,8.4 -4,6.6 Z' }, h); S('path', { d: 'M2,-5 C6,-11 12,-15 17,-15.6 C21,-15.8 22,-12 19,-10 C15,-8 12,-5 10,-1 Z' }, h);
      crease(hd, 'M14,-3.4 C20,-3.4 27,-1.6 33,2 M13,2 C17,1.6 22,1.8 25,3', .9, .5, .2);
    }
    A.soft(FD, 'M' + X(.04) + ',' + Y(-a * .62) + ' C' + X(.3) + ',' + Y(-a * .84) + ' ' + X(.6) + ',' + Y(-a * .6) + ' ' + X(.94) + ',' + Y(-b * .5), LT, w * .18, .26, w * .09); A.soft(FD, 'M' + X(.08) + ',' + Y(a * .62) + ' C' + X(.35) + ',' + Y(a * .74) + ' ' + X(.6) + ',' + Y(a * .56) + ' ' + X(.92) + ',' + Y(b * .5), dk, w * .16, .24, w * .09);
    return { fore: both(F, FD), wrist: [x + len, y] };
  };
  // 检查者的手指：握住一段肢体（指尖朝 dir 方向，num 根并排）。x、y 为第一根指尖，w 指宽，len 露出的长度
  A.tips = function (g, x, y, num, w, len, vertical) {
    var G = S('g', null, g), i; for (i = 0; i < num; i++) {
      var M = A.flesh(G, 1.8, 'var(--skin2)'), L = len * (1 - Math.abs(i - (num - 1) / 2) * .08), px = vertical ? x + i * w * .94 : x, py = vertical ? y : y + i * w * .94, a = vertical ? (len > 0 ? 180 : 0) : (len > 0 ? 90 : -90);
      var T0 = 'translate(' + n(px) + ',' + n(py) + ') rotate(' + a + ')', l = Math.abs(L); S('path', { transform: T0, d: 'M' + n(-w * .5) + ',' + n(l - w * .4) + ' C' + n(-w * .44) + ',' + n(l * .6) + ' ' + n(-w * .5) + ',' + n(w) + ' ' + n(-w * .46) + ',' + n(w * .5) + ' C' + n(-w * .44) + ',' + n(-w * .1) + ' ' + n(w * .44) + ',' + n(-w * .1) + ' ' + n(w * .46) + ',' + n(w * .5) + ' C' + n(w * .5) + ',' + n(w) + ' ' + n(w * .44) + ',' + n(l * .6) + ' ' + n(w * .5) + ',' + n(l - w * .4) + ' C' + n(w * .46) + ',' + n(l + w * .2) + ' ' + n(-w * .46) + ',' + n(l + w * .2) + ' ' + n(-w * .5) + ',' + n(l - w * .4) + ' Z' }, M);
      S('path', { transform: T0, d: 'M' + n(-w * .28) + ',' + n(w * .42) + ' C' + n(-w * .28) + ',' + n(w * .06) + ' ' + n(w * .28) + ',' + n(w * .06) + ' ' + n(w * .28) + ',' + n(w * .42) + ' L' + n(w * .24) + ',' + n(w * .78) + ' Q0,' + n(w * .92) + ' ' + n(-w * .24) + ',' + n(w * .78) + ' Z', fill: NAIL, 'fill-opacity': .9 }, G);
    }
    return G;
  };
  // 托在足跟下的手
  A.cup = function (g, x, y, s) { var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (s || 1) + ')', class: 'flat' }, g), M = A.flesh(G, 2.4, 'var(--skin2)'); S('path', { d: 'M-24,3 C-12,3 -2,3 6,0 C13,-3 17,-8 19,-14 C21,-19 28,-18 28,-12 C28,-2 22,8 12,13 C2,17 -14,16 -24,14 Z' }, M); crease(G, 'M8,3 C14,0 19,-5 21,-11 M4,8 C12,6 19,0 23,-7', .9, .5, .2); return G; };

  /* ---------- 足内侧面（巴宾斯基征）。返回 set(拇趾角度, [四趾角度]) ---------- */
  A.footMed = function (g) {
    var W = S('g', { class: 'flat' }, g), sm = [0, 1, 2, 3].map(function (i) { var G = S('g', null, W), l = 27 - i * 2.4; S('path', { d: 'M-8,-6.6 C2,-7.4 ' + n(l - 10) + ',-7 ' + n(l - 4) + ',-6.4 C' + n(l + 2) + ',-5 ' + n(l + 2) + ',4 ' + n(l - 4) + ',5.6 C' + n(l - 12) + ',7 2,7 -8,6.4 Z', fill: A.grad(mx(SK, 90, ED)), stroke: dk, 'stroke-width': .9 }, G); S('path', { d: 'M' + n(l - 9) + ',-6.2 C' + n(l - 3) + ',-6.2 ' + n(l) + ',-3.6 ' + n(l) + ',-1.6 C' + n(l - 4) + ',-2 ' + n(l - 7) + ',-3 ' + n(l - 9) + ',-4 Z', fill: NAIL }, G); return G; });
    var M = A.flesh(W, 5.5), D = S('g', null, W); S('path', { d: 'M28,-152 C27,-122 24,-94 19,-72 C14,-58 3,-48 0,-30 C-2,-12 6,2 26,5 C44,7 62,4 78,-1 C100,-8 122,-6 142,2 C160,8 184,10 204,5 C212,2 212,-27 205,-33 C186,-42 160,-50 136,-62 C116,-72 97,-84 89,-100 C83,-116 80,-134 80,-152 Z' }, M);
    var B = S('g', null, M), BD = S('g', null, D); S('path', { d: 'M-12,-15 C4,-17 14,-13 22,-13.5 C33,-14 41,-9 41,-1 C41,7 34,11 22,11 C10,12 0,14 -12,13 Z' }, B); S('path', { d: 'M25,-13 C33,-13 40,-9 40.4,-3.6 C35,-4.6 29,-6.6 25,-9 Z', fill: NAIL, stroke: dk, 'stroke-width': .6, 'stroke-opacity': .5 }, BD); crease(BD, 'M12,-12 C14,-8 14,-4 12,0 M15,-12.5 C17,-8.5 17,-5 15.5,-2', 1, .4, .3); A.soft(BD, 'M2,-8 C12,-9 20,-8 30,-6', LT, 5, .28, 2.2);
    glow(D, 57, -62, 12, 13, .36, 3.6); crease(D, 'M42,-54 C46,-42 64,-42 70,-54', 3, .34, 1.8); A.soft(D, 'M24,-140 C24,-116 20,-90 16,-72', dk, 6, .22, 3.4); A.soft(D, 'M52,-146 C52,-120 52,-100 54,-82', LT, 9, .22, 4.6); A.soft(D, 'M96,-74 C120,-58 156,-46 194,-34', LT, 8, .3, 4); A.soft(D, 'M70,-6 C94,-20 124,-20 150,-4', dk, 11, .34, 5.5); crease(D, 'M10,-8 C22,2 44,2 62,-3', 2, .28, 1.2); glow(D, 18, -26, 9, 12, .26, 4);
    [26, 38].forEach(function (x, i) { A.soft(D, 'M' + (98 + i * 14) + ',' + (-70 + i * 8) + ' C' + (120 + i * 10) + ',' + (-54 + i * 6) + ' 150,-42 186,' + (-30 - i * 4), dk, 1.4, .16, .8); });
    return function (b, a) {
      var t = 'translate(203,-16) rotate(' + b.toFixed(1) + ')'; B.setAttribute('transform', t); BD.setAttribute('transform', t);
      sm.forEach(function (e, i) { e.setAttribute('transform', 'translate(' + (194 - i * 6) + ',' + (-21 + i * 2) + ') rotate(' + a[i].toFixed(1) + ')'); });
    };
  };
  /* ---------- 足背（趾朝上，拇趾在画面左）。set(张开, 蜷曲)；tint(颜色) 盖一层色 ---------- */
  A.footTop = function (g) {
    var W = S('g', { class: 'flat' }, g), M = A.flesh(W, 5), D = S('g', null, W), OUT = 'M-34,-42 C-39,-33 -35,-20 -30,-6 C-25,8 -25,24 -26,40 C-27,57 -20,72 -3,73 C14,74 21,60 21,44 C21,28 27,12 33,-4 C38,-16 43,-26 39,-35 C31,-47 15,-55 0,-57 C-13,-59 -28,-55 -34,-42 Z';
    S('path', { d: OUT }, M);
    var TO = [[-22, -50, 23, 34, -3], [-1.5, -54, 14.5, 28, 1], [12.5, -50.5, 13.5, 25, 5], [24.5, -44.5, 12.5, 22, 10], [35, -35, 12, 18, 16]];
    function toeD(w, l) { var a = w / 2; return 'M' + n(-a * .92) + ',10 C' + n(-a * .94) + ',2 ' + n(-a * .8) + ',' + n(-l * .3) + ' ' + n(-a * .86) + ',' + n(-l * .5) + ' C' + n(-a * 1.1) + ',' + n(-l * .86) + ' ' + n(-a * .6) + ',' + n(-l) + ' 0,' + n(-l) + ' C' + n(a * .6) + ',' + n(-l) + ' ' + n(a * 1.1) + ',' + n(-l * .86) + ' ' + n(a * .86) + ',' + n(-l * .5) + ' C' + n(a * .8) + ',' + n(-l * .3) + ' ' + n(a * .94) + ',2 ' + n(a * .92) + ',10 Z'; }
    var toes = TO.map(function (o, i) {
      var a = S('g', null, M), b = S('g', null, D), w = o[2] * .3, l = o[3], h = l * .34; S('path', { d: toeD(o[2], l) }, a);
      S('path', { d: 'M' + n(-w) + ',' + n(-l + 3 + h * .3) + ' C' + n(-w) + ',' + n(-l + 1.6) + ' ' + n(w) + ',' + n(-l + 1.6) + ' ' + n(w) + ',' + n(-l + 3 + h * .3) + ' L' + n(w * .9) + ',' + n(-l + h) + ' Q0,' + n(-l + h + 3) + ' ' + n(-w * .9) + ',' + n(-l + h) + ' Z', fill: NAIL, stroke: dk, 'stroke-width': .6, 'stroke-opacity': .55 }, b);
      crease(b, 'M' + n(-w) + ',' + n(-l * .42) + ' Q0,' + n(-l * .5) + ' ' + n(w) + ',' + n(-l * .42), 1, .34, .4); return { a: a, b: b, o: o };
    });
    crease(D, 'M-10,-52 C-10,-46 -10,-42 -11,-38 M6,-54 C6,-48 5,-44 4,-40 M19,-49 C18,-44 17,-40 15,-37 M31,-41 C29,-37 27,-34 24,-31', 2, .4, 1);
    A.soft(D, 'M-24,-38 C-18,-10 -14,14 -10,30 M-6,-42 C-4,-16 -4,8 -4,26 M9,-40 C8,-16 6,6 2,24 M22,-32 C18,-12 12,8 6,24', LT, 3, .2, 1.6); glow(D, -3, 42, 14, 18, .24, 6); A.soft(D, 'M-22,30 C-20,54 -12,66 -2,67 C10,66 17,54 17,34', dk, 5, .22, 3); glow(D, -24, 28, 4, 8, .22, 2.6);
    function put(fan, curl) { toes.forEach(function (t, i) { var r = (fan || 0) * (i ? i * 7 - 4 : -4) + t.o[4], s = 1 - (curl || 0) * (i ? .45 : .3), q = 'translate(' + t.o[0] + ',' + t.o[1] + ') rotate(' + n(r) + ') scale(1,' + s.toFixed(2) + ')'; t.a.setAttribute('transform', q); t.b.setAttribute('transform', q); }); }
    put(0, 0);
    return { g: W, set: put, tint: function (c) { var T = S('g', { fill: c, 'fill-opacity': .72, opacity: 0 }, W); S('path', { d: OUT }, T); toes.forEach(function (t) { S('path', { d: toeD(t.o[2], t.o[3]), transform: t.a.getAttribute('transform') }, T); }); return T; } };
  };
  // 小腿正面（胫前缘），膝下为原点，向下约 146
  A.shinFront = function (g) {
    var W = S('g', { class: 'flat' }, g), M = A.flesh(W, 4), D = S('g', null, W); S('path', { d: 'M-22,-6 C-28,22 -29,48 -21,74 C-16,92 -13,102 -12,112 C-11,118 -13,122 -15,127 C-19,136 -20,142 -15,145 C-6,149 8,149 16,145 C21,142 20,135 16,127 C13,121 12,117 13,110 C14,98 18,88 22,70 C28,46 27,20 22,-6 Z' }, M);
    A.soft(D, 'M-2,0 C-1,34 -1,70 0,104', LT, 5, .3, 2.2); A.soft(D, 'M6,4 C8,34 7,66 5,100', dk, 5, .2, 3); A.soft(D, 'M-18,20 C-20,44 -16,66 -11,88', dk, 4, .18, 2.4); glow(D, -10, 111, 3.4, 4.4, .34, 1.4); glow(D, 10, 108, 3.4, 4.4, .24, 1.4); crease(D, 'M-9,120 Q0,124 10,119', 1.4, .34, .8);
    crease(D, 'M-8,146 L-7.6,140 M-2,147 L-2,141 M4,147 L3.6,141 M10,146 L9.2,140.5', 1, .55, .2); return W;
  };

  /* ---------- 拇指、示指夹纸（侧面看）。x、y：纸下缘的参照点；返回 set(末节屈曲 0–1) ---------- */
  A.pinch = function (g, x, y) {
    var W = S('g', { transform: 'translate(' + x + ',' + y + ')', class: 'flat' }, g), B = A.flesh(W, 4, mx(SK, 82, ED)), M, D, T0, TD, tp, nail;
    [[46, 0, 21, 13], [40, 16, 18, 12]].forEach(function (e) { S('ellipse', { cx: e[0], cy: e[1], rx: e[2], ry: e[3] }, B); });
    M = A.flesh(W, 4); D = S('g', null, W); S('path', { d: 'M-14,-38 C6,-42 24,-37 40,-33 L42,-11 C32,-4 27,8 33,24 C28,42 8,47 -14,45 Z' }, M); S('path', { d: A.limbPath([[26, -21], [78, -23.5], [126, -22.5], [164, -20]], [25, 20.5, 18.5, 14.5], [[1, 1.4], [.4, .8], [0, 0]]) }, M);
    A.soft(D, 'M20,-29 C60,-34 100,-31 150,-26', LT, 5, .3, 2.2); crease(D, 'M76,-15 C78,-18 78,-21 77,-24 M80,-15 C82,-18 82,-21 81,-24 M125,-14.5 C127,-17 127,-20 126,-23 M128.5,-14.5 C130.5,-17 130.5,-20 129.5,-23', .9, .45, .3); S('path', { d: 'M151,-28.5 C159,-28.5 168,-25 170,-20.5 C165,-21 157,-22.5 151,-25 Z', fill: NAIL, stroke: dk, 'stroke-width': .6, 'stroke-opacity': .55 }, D);
    T0 = A.flesh(W, 3.6); TD = S('g', null, W); tp = S('path', null, T0); nail = S('path', { d: 'M-15,5.6 C-8,6.6 -1,5.6 3,2 C2,7.6 -5,10 -15,8.8 Z', fill: NAIL, stroke: dk, 'stroke-width': .6, 'stroke-opacity': .55 }, TD); var hl = A.soft(TD, '', LT, 4.4, .3, 2);
    return function (b) {
      var ip = [104, 18 + 8 * b], tip = [156 - 28 * b, 8 - 8 * b], a = Math.atan2(tip[1] - ip[1], tip[0] - ip[0]) * 180 / Math.PI;
      tp.setAttribute('d', A.limbPath([[22, 34], ip, tip], [27, 19, 15.5], [[1.4, .6], [.6, .8]])); nail.setAttribute('transform', 'translate(' + n(tip[0]) + ',' + n(tip[1]) + ') rotate(' + n(a) + ')');
      hl.setAttribute('d', 'M34,27 L' + n(ip[0] - 6) + ',' + n(ip[1] - 5) + ' L' + n(tip[0] - 8) + ',' + n(tip[1] - 3));
    };
  };
  /* ---------- 手的桡侧面：握拳（1）到张开（0） ---------- */
  A.gripHand = function (g, x, y) {
    var W = S('g', { transform: 'translate(' + x + ',' + y + ')', class: 'flat' }, g), D2 = Math.PI / 180, F = [[1, 7, 31, 22, 16, 78], [3, 3, 34, 24, 18, 88], [4, -5, 32, 23, 17, 100]].map(function (f) { return { f: f, p: S('path', null, A.flesh(W, 3, f[5] < 100 ? mx(SK, f[5], ED) : null)) }; });
    var M = A.flesh(W, 4.4), D = S('g', null, W), last = F[2].p.parentNode; S('path', { d: 'M-108,-17 C-92,-19 -78,-18 -66,-19 C-44,-27 -18,-27 4,-19 C13,-15 14,9 7,18 C-10,26 -40,25 -62,17 C-78,14 -94,16 -108,16 Z' }, M); M.appendChild(F[2].p); last.remove();
    A.soft(D, 'M-100,-9 C-70,-12 -40,-18 -4,-12', LT, 6, .26, 3); A.soft(D, 'M-100,9 C-74,8 -48,16 -14,15', dk, 6, .22, 3.4); crease(D, 'M-66,-14 C-62,-5 -62,5 -66,13', 1.2, .36, .6);
    var T0 = A.flesh(W, 3.2), tp = S('path', null, T0), nail = S('path', { d: 'M-11,-7.4 C-4,-7.4 4,-5 5.6,-.6 C1,-1.4 -6,-2.6 -11,-4.2 Z', fill: NAIL, stroke: dk, 'stroke-width': .6, 'stroke-opacity': .5 }, W);
    return function (c) {
      F.forEach(function (o) { var f = o.f, a1 = 92 * c, a2 = a1 + 98 * c, a3 = a2 + 66 * c, p = [f[0], f[1]], q = [p[0] + f[2] * Math.cos(a1 * D2), p[1] + f[2] * Math.sin(a1 * D2)], r = [q[0] + f[3] * Math.cos(a2 * D2), q[1] + f[3] * Math.sin(a2 * D2)], s = [r[0] + f[4] * Math.cos(a3 * D2), r[1] + f[4] * Math.sin(a3 * D2)]; o.p.setAttribute('d', A.limbPath([p, q, r, s], [23, 19, 17, 13.5])); });
      var a = [-38, 12], m = [-12 + 6 * c, 27 - 2 * c], t = [18 + 14 * c, 38 - 22 * c], an = Math.atan2(t[1] - m[1], t[0] - m[0]) * 180 / Math.PI; tp.setAttribute('d', A.limbPath([a, m, t], [21, 17.5, 14.5], [[1, .5], [.5, .5]])); nail.setAttribute('transform', 'translate(' + n(t[0]) + ',' + n(t[1]) + ') rotate(' + n(an) + ')');
    };
  };

  /* ---------- 眼周特写：横裁的一条脸，眼珠由页面画。原点在两眼中点，ex 眼距一半，r 眼裂半宽，box [x0, y0, x1, y1] ---------- */
  A.eyePatch = function (g, ex, r, box, o) {
    o = o || {}; var k = r / 42, x0 = box[0], y0 = box[1], x1 = box[2], y1 = box[3], c = 16 * k, G = S('g', { class: 'flat' }, g), id = 'ep' + (++uid), q = function (a, b) { return n(a * k) + ',' + n(b * k); };
    var R = 'M' + n(x0 + c) + ',' + y0 + ' H' + n(x1 - c) + ' Q' + x1 + ',' + y0 + ' ' + x1 + ',' + n(y0 + c) + ' V' + n(y1 - c) + ' Q' + x1 + ',' + y1 + ' ' + n(x1 - c) + ',' + y1 + ' H' + n(x0 + c) + ' Q' + x0 + ',' + y1 + ' ' + x0 + ',' + n(y1 - c) + ' V' + n(y0 + c) + ' Q' + x0 + ',' + y0 + ' ' + n(x0 + c) + ',' + y0 + ' Z';
    S('path', { d: R }, S('clipPath', { id: id }, G)); S('path', { d: R, fill: A.grad(SK, { cx: .44, cy: .3, r: .85, hi: 26, lo: 22, k: 'ep' }) }, G); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G);
    A.soft(I, 'M' + n(x1 + 20) + ',' + n(y0 - 20) + ' L' + n(x1 - 14 * k) + ',' + n(y0 - 20) + ' C' + n(x1 - 34 * k) + ',' + n(-10 * k) + ' ' + n(x1 - 22 * k) + ',' + n(30 * k) + ' ' + n(x1 - 34 * k) + ',' + n(y1 + 20) + ' L' + n(x1 + 20) + ',' + n(y1 + 20) + ' Z', dk, 0, .42, n(11 * k), 1); A.soft(I, 'M' + n(x0) + ',' + n(y0 - 10) + ' V' + n(y1 + 10), dk, 14 * k, .3, n(8 * k));
    [-1, 1].forEach(function (s) {
      var e = s * ex; S('ellipse', { cx: n(e - s * 8 * k), cy: n(-6 * k), rx: n(50 * k), ry: n(31 * k), fill: dk, 'fill-opacity': .34, filter: A.blur(n(8 * k)) }, I); S('ellipse', { cx: n(e + s * 6 * k), cy: n(-27 * k), rx: n(36 * k), ry: n(8 * k), fill: LT, 'fill-opacity': .26, filter: A.blur(n(4.5 * k)) }, I); S('ellipse', { cx: n(e + s * 2 * k), cy: n(40 * k), rx: n(38 * k), ry: n(12 * k), fill: LT, 'fill-opacity': .13, filter: A.blur(n(6 * k)) }, I);
      A.soft(I, 'M' + n(e - s * 38 * k) + ',' + n(8 * k) + ' C' + n(e - s * 22 * k) + ',' + n(33 * k) + ' ' + n(e + s * 16 * k) + ',' + n(34 * k) + ' ' + n(e + s * 40 * k) + ',' + n(14 * k), dk, 2.2 * k, .24, n(1.4 * k));   // 下睑沟
      A.soft(I, 'M' + n(e - s * 38 * k) + ',' + n(-12 * k) + ' C' + n(e - s * 20 * k) + ',' + n(-31 * k) + ' ' + n(e + s * 20 * k) + ',' + n(-32 * k) + ' ' + n(e + s * 45 * k) + ',' + n(-8 * k), dk, 1.7 * k, .6, n(.4 * k));   // 上睑褶
      if (o.brow !== 0) { var by = o.brow == null ? -47 * k : o.brow; A.brow(I, e, by, 42 * k, s); var hs = '', i; for (i = 0; i < 26; i++) { var u = i / 25, bx = e + s * (-38 + 78 * u) * k, b2 = by + (3 - 9 * Math.sin(u * 2.6 + .25)) * k + 3 * k; hs += 'M' + n(bx) + ',' + n(b2 + 4 * k) + ' l' + n(s * (3 + 5 * u) * k) + ',' + n(-(7 - 4 * u) * k); } A.line(I, hs, '#1c110c', n(1.1 * k), .5); }
    });
    // 鼻梁和鼻尖
    A.soft(I, 'M' + q(9, -34) + ' C' + q(15, -14) + ' ' + q(14, 14) + ' ' + q(24, 42) + ' C' + q(30, 56) + ' ' + q(22, 66) + ' ' + q(12, 62) + ' C' + q(10, 40) + ' ' + q(6, 0) + ' ' + q(9, -34) + ' Z', dk, 0, .46, n(4 * k), 1); A.soft(I, 'M' + q(-12, -30) + ' C' + q(-13, -4) + ' ' + q(-14, 20) + ' ' + q(-23, 44), dk, 4 * k, .24, n(3 * k)); A.soft(I, 'M' + q(-1, -34) + ' C' + q(-1, -6) + ' ' + q(-1, 20) + ' ' + q(-2, 40), LT, 9 * k, .46, n(3.4 * k)); S('ellipse', { cx: n(-3 * k), cy: n(51 * k), rx: n(9 * k), ry: n(7 * k), fill: LT, 'fill-opacity': .4, filter: A.blur(n(3.4 * k)) }, I);
    [-1, 1].forEach(function (s) { A.soft(I, 'M' + q(s * 21, 42) + ' C' + q(s * 31, 48) + ' ' + q(s * 30, 64) + ' ' + q(s * 18, 65), dk, 2 * k, .62, n(.6 * k)); S('ellipse', { cx: n(s * 11 * k), cy: n(66 * k), rx: n(6 * k), ry: n(3 * k), fill: mx(SK, 18, '#2a0f0a'), 'fill-opacity': .75 }, I); }); A.soft(I, 'M' + q(-7, 67) + ' Q' + q(0, 72) + ' ' + q(7, 67), dk, 1.5 * k, .5, n(.5 * k));
    S('path', { d: R, fill: 'none', stroke: mx(SK, 60, ED), 'stroke-width': 1 }, G);
    return G;
  };
  // 眼裂里的球面感：上睑投影和眼角。画在虹膜之后、眼睑之前；ig 是裁在眼裂里的组
  A.eyeShade = function (ig, x, r, s) {
    A.soft(ig, 'M' + n(x - r) + ',' + n(-r * .16) + ' C' + n(x - r * .5) + ',' + n(-r * .56) + ' ' + n(x + r * .5) + ',' + n(-r * .56) + ' ' + n(x + r) + ',' + n(-r * .16), '#1a0c08', r * .26, .42, n(r * .08)); [-1, 1].forEach(function (k) { S('ellipse', { cx: n(x + k * r * .92), cy: 0, rx: n(r * .24), ry: n(r * .3), fill: '#6d3a30', 'fill-opacity': .26, filter: A.blur(n(r * .07)) }, ig); }); S('circle', { cx: n(x - s * r * .9), cy: n(r * .05), r: n(r * .085), fill: '#d58a80' }, ig);
  };

  // 躯干特写：把全身人形按给定的对应点放大。xs 横向倍数，ys [[人形 y, 画面 y], …]，box 裁切框
  A.chest = function (g, cx, xs, ys, box, o) {
    var id = 'ch' + (++uid), W = S('g', { class: 'flat' }, g); S('rect', { x: box[0], y: box[1], width: box[2], height: box[3], rx: 8 }, S('clipPath', { id: id }, W)); W.setAttribute('clip-path', 'url(#' + id + ')');
    var map = function (d) { return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { return n(cx + a * xs) + ',' + n(A.pieces(ys, +b)); }); };
    A.skinBody(W, Object.assign({ map: map, k: xs }, o)); return W;
  };
  // 一节指端（宽约 48）：nail 为真画指甲面，否则画指腹
  A.fingertip = function (g, x, y, nail) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ')', class: 'flat' }, g), M = A.flesh(G, 5), D = S('g', null, G); S('path', { d: 'M-23,42 C-22,26 -25,12 -24,-6 C-24,-28 -13,-37 0,-37 C13,-37 24,-28 24,-6 C25,12 22,26 23,42 Z' }, M);
    if (nail) { S('path', { d: 'M-15,-8 C-15,-27 -8,-32 0,-32 C8,-32 15,-27 15,-8 C15,4 13,12 8,15 Q0,19 -8,15 C-13,12 -15,4 -15,-8 Z', fill: '#f6d3c8', stroke: dk, 'stroke-width': 1, 'stroke-opacity': .6 }, D); S('path', { d: 'M-9,14 Q0,3 9,14 Q0,18.5 -9,14 Z', fill: '#fdf1ea', 'fill-opacity': .8 }, D); A.soft(D, 'M-8,-20 C-9,-8 -8,2 -6,9', '#fff', 3.4, .5, 1.4); }
    else { glow(D, -3, -12, 13, 15, .28, 5); A.line(D, 'M-13,-2 C-12,-16 -6,-24 1,-24 C9,-24 14,-15 14,-3 M-9,0 C-8,-11 -4,-17 1,-17 C7,-17 10,-10 10,-1 M-4,2 C-4,-5 -2,-10 1,-10 C5,-10 6,-5 6,1', dk, .8, .32); }
    crease(D, 'M-19,30 Q0,35 19,30', 1.4, .5, .4); return G;
  };
  // 耳廓（右耳，侧面观），约 46 × 74
  A.ear = function (g, x, y, s) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (s || 1) + ')', class: 'flat' }, g), M = A.flesh(G, 4.4), D = S('g', null, G);
    S('path', { d: 'M12,-22 C8,-36 -8,-40 -18,-31 C-29,-21 -27,-3 -20,10 C-16,18 -14,26 -7,33 C0,38 9,34 9,25 C9,18 12,14 15,8 C20,-2 17,-12 12,-22 Z' }, M);
    crease(D, 'M10,-20 C6,-31 -7,-34 -15,-26 C-23,-17 -21,-3 -15,8 C-13,12 -11,16 -9,19', 3, .5, 1.2); A.soft(D, 'M12,-23 C7,-35 -8,-38 -17,-29 C-26,-20 -24,-3 -17,10', LT, 2, .4, .9); crease(D, 'M-11,-20 C-2,-24 5,-17 3,-8 C2,-1 -6,3 -9,9', 2.4, .5, 1); S('path', { d: 'M8,-4 C2,-9 -7,-4 -7,5 C-7,14 0,19 7,14 C10,11 7,7 9,3 Z', fill: mx(SK, 34, '#2a0f0a'), 'fill-opacity': .72, filter: A.blur(1.4) }, D); A.soft(D, 'M9,-3 C12,1 12,6 8,10', LT, 2.6, .4, 1); glow(D, -1, 27, 5, 4.4, .34, 1.8); return G;
  };

  // 头的背面（半宽 r）
  A.headBack = function (g, x, y, r) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (r / 38).toFixed(3) + ')', class: 'flat' }, g), M = A.flesh(G, 4), i, d = ''; S('path', { d: 'M-15,26 C-14,38 -17,48 -26,56 L26,56 C17,48 14,38 15,26 Z' }, M); [-1, 1].forEach(function (s) { S('path', { d: 'M' + s * 34 + ',-6 C' + s * 43 + ',-12 ' + s * 48 + ',0 ' + s * 43 + ',12 C' + s * 40 + ',18 ' + s * 34 + ',17 ' + s * 32 + ',12 Z' }, M); });
    S('path', { d: 'M0,-46 C24,-46 38,-28 37,-4 C36,14 30,28 20,35 C10,38 -10,38 -20,35 C-30,28 -36,14 -37,-4 C-38,-28 -24,-46 0,-46 Z', fill: 'url(#g-hair)' }, G);
    for (i = -7; i <= 7; i++) d += 'M' + n(i * .6) + ',-20 C' + n(i * 3) + ',-34 ' + n(i * 5.2) + ',' + n(-22 + Math.abs(i) * 1.6) + ' ' + n(i * 4.8) + ',' + n(8 + (7 - Math.abs(i)) * 3.4); A.line(G, d, '#b0937d', .8, .3); A.soft(G, 'M-20,-30 C-10,-40 8,-40 18,-32', '#c8a88e', 4, .3, 2); return G;
  };

  /* ---------- 两三岁幼儿，正面。头顶 y=26，脚底 y=386，中线 x=0；belly(b) 把一侧肚子撑大 ---------- */
  A.toddler = function (G) {
    function TD(b) { return 'M-20,130 C-22,146 -34,150 -47,154 C-60,158 -65,170 -66,184 C-60,196 -58,214 -58,232 C-60,262 -60,284 -54,304 H54 C60,284 ' + n(61 + b * 1.1) + ',262 ' + n(58 + b * 1.7) + ',232 C' + n(59 + b) + ',212 60,196 66,184 C65,170 60,158 47,154 C34,150 22,146 20,130 Z'; }
    var W = S('g', { class: 'flat' }, G), M = A.flesh(W, 7), D, P = { cx: 0, top: 28, chin: 142, hw: 52, eyeY: 91, eyeX: 21.5, noseY: 109, mouthY: 122, mouthW: 12 };
    [-1, 1].forEach(function (s) { S('path', { d: A.limbPath([[s * 53, 170], [s * 80, 210], [s * 87, 246]], [32, 28, 20]) }, M); S('path', { d: 'M' + s * 78 + ',240 C' + s * 76 + ',252 ' + s * 80 + ',266 ' + s * 88 + ',267 C' + s * 98 + ',266 ' + s * 100 + ',254 ' + s * 97 + ',241 Z M' + s * 80 + ',244 C' + s * 72 + ',248 ' + s * 71 + ',256 ' + s * 75 + ',260 C' + s * 79 + ',259 ' + s * 81 + ',254 ' + s * 82 + ',250 Z' }, M); S('path', { d: A.limbPath([[s * 28, 296], [s * 32, 334], [s * 28, 368]], [46, 38, 27]) }, M); S('path', { d: 'M' + s * 16 + ',364 C' + s * 14 + ',376 ' + s * 16 + ',386 ' + s * 28 + ',386 C' + s * 44 + ',387 ' + s * 52 + ',382 ' + s * 48 + ',375 C' + s * 44 + ',370 ' + s * 42 + ',368 ' + s * 41 + ',362 Z' }, M); });
    var B = S('path', { d: TD(0) }, M); D = S('g', null, W);
    [-1, 1].forEach(function (s) { glow(D, s * 28, 184, 4.4, 3.6, .5, 1); S('circle', { cx: s * 28, cy: 184, r: 3, fill: '#a8604e', 'fill-opacity': .75 }, D); A.soft(D, 'M' + s * 51 + ',178 C' + s * 55 + ',190 ' + s * 57 + ',200 ' + s * 57 + ',212', dk, 3, .32, 1.4); crease(D, 'M' + s * 72 + ',218 C' + s * 78 + ',222 ' + s * 86 + ',222 ' + s * 92 + ',217 M' + s * 77 + ',240 C' + s * 83 + ',243 ' + s * 91 + ',243 ' + s * 97 + ',240 M' + s * 14 + ',340 C' + s * 24 + ',346 ' + s * 38 + ',346 ' + s * 48 + ',340 M' + s * 16 + ',364 C' + s * 24 + ',368 ' + s * 34 + ',368 ' + s * 41 + ',364', 1.6, .36, .8); crease(D, 'M' + s * 84 + ',266 V' + 256 + ' M' + s * 89 + ',267 V256 M' + s * 93.5 + ',265 V256 M' + s * 34 + ',385 v-5 M' + s * 40 + ',385 v-5 M' + s * 45 + ',383 v-4', 1.1, .5, .3); });
    A.soft(D, 'M-40,206 C-46,232 -44,256 -38,272', LT, 9, .2, 5); A.soft(D, 'M-2,256 C-4,262 4,262 2,256', dk, 2.6, .55, .8); A.soft(D, 'M-24,148 C-14,156 14,156 24,148', dk, 6, .3, 3);
    var NP = A.cloth ? S('g', null, W) : W; A.cloth(NP, 'M-57,280 C-30,293 30,293 57,280 C61,300 58,318 49,326 C34,318 18,326 8,336 H-8 C-18,326 -34,318 -49,326 C-58,318 -61,300 -57,280 Z', '#dfe8ec', ['M-50,300 C-36,304 -24,312 -14,326', 'M50,300 C36,304 24,312 14,326', 'M-6,300 C-3,310 -3,320 -4,330']); [-1, 1].forEach(function (s) { S('path', { d: 'M' + s * 57 + ',283 L' + s * 38 + ',288 L' + s * 39 + ',297 L' + s * 58.5 + ',294 Z', fill: '#8fb8cc', stroke: '#5d8398', 'stroke-width': .8 }, NP); });
    A.faceBase(W, P, { blush: 1 }); A.faceHair(W, P); [-1, 1].forEach(function (s) { A.eyeball(W, s * 21.5, 92, 11, s); A.brow(W, s * 22, 76, 11, s); }); A.lips(W, 0, 122, 12);
    return { g: W, belly: function (b) { B.setAttribute('d', TD(b)); } };
  };

  /* ---------- 婴儿的头（半宽约 32） ---------- */
  A.babyHead = function (g) {
    [-1, 1].forEach(function (s) { A.solid(g, 'M' + s * 30 + ',-4 C' + s * 37 + ',-8 ' + s * 40 + ',1 ' + s * 36 + ',8 C' + s * 34 + ',12 ' + s * 30 + ',11 ' + s * 29 + ',8 Z', SK, { ao: 3, rim: .8, sw: .8, edge: dk }); });
    var f = A.solid(g, 'M0,-31 C19,-31 32,-18 32.5,0 C33,10 30,16 24,22 C17,28.5 8,30.5 0,30.5 C-8,30.5 -17,28.5 -24,22 C-30,16 -33,10 -32.5,0 C-32,-18 -19,-31 0,-31 Z', SK, { ao: 9, aoo: .34, rim: 2, sw: .9, edge: mx(SK, 55, ED) }), I = f.inner;
    [-1, 1].forEach(function (s) { S('ellipse', { cx: s * 19, cy: 13, rx: 8, ry: 6, fill: '#d8564c', 'fill-opacity': .26, filter: A.blur(3) }, I); A.soft(I, 'M' + s * 17 + ',-7 Q' + s * 12 + ',-9.5 ' + s * 6.5 + ',-7', '#6a4a3a', 1.3, .55, .3); }); glow(I, -6, -18, 14, 6, .3, 4);
    A.soft(I, 'M-2,9 Q0,10.6 2,9', dk, 1.3, .6, .3); glow(I, -.6, 6, 2, 1.6, .5, .7); A.soft(I, 'M-5,21 Q0,23 5,21', dk, 2, .24, 1);
    A.line(g, 'M-2,-31 C2,-34 7,-32 8,-27 M-4,-31 C-8,-33 -12,-31 -13,-26 M0,-31 C1,-28 0,-25 -2,-23 M-17,-25 C-20,-22 -22,-19 -23,-15 M17,-25 C20,-22 22,-19 23,-15 M-11,-28 C-15,-25 -17,-21 -18,-17 M12,-28 C15,-25 17,-21 18,-17', '#3c2a22', 1.1, .45);
    return f;
  };

  /* ---------- 整条下肢侧面（趾向右）：正常 / 远端萎缩。原点在大腿上端，向下约 236 ---------- */
  A.legSide = function (g, thin) {
    var W = S('g', { class: 'flat' }, g), M = A.flesh(W, 5), D = S('g', null, W);
    S('path', { d: thin ? 'M-27,0 C-33,40 -27,84 -19,106 C-16,120 -11,150 -9,180 C-8,196 -8,206 -9,214 C-14,220 -17,229 -12,233.5 C-6,236 1,235 6,231 C12,225 19,227 25,232 C32,236 42,235 43,229 C44,223 35,219 28,212 C22,205 14,203 9,198 C7,184 8,160 9,140 C10,124 14,114 18,104 C25,82 31,40 28,0 Z' : 'M-27,0 C-33,40 -27,84 -20,106 C-28,122 -30,150 -20,180 C-15,196 -12,206 -12,214 C-16,220 -19,228 -15,233 C-6,238 4,233 12,232 C24,231 36,234 42,229 C45,222 34,217 22,212 C14,208 11,204 10,198 C10,184 14,160 15,140 C16,124 17,114 19,104 C25,82 31,40 28,0 Z' }, M);
    A.soft(D, 'M-14,10 C-18,46 -14,76 -8,96', LT, 9, .24, 4.4); glow(D, 11, 104, 6, 8, .32, 2.8); crease(D, 'M3,96 C1,104 3,113 9,117', 1.6, .3, .9); A.soft(D, thin ? 'M-3,126 C-2,150 -1,172 0,192' : 'M-12,126 C-16,144 -14,160 -8,178', LT, thin ? 3 : 7, .26, thin ? 1.6 : 3.4); A.soft(D, thin ? 'M5,126 C4,150 5,172 6,192' : 'M10,126 C9,150 6,172 5,192', dk, 3, .22, 2); glow(D, 0, 211, 4, 4, .36, 1.6); crease(D, 'M-5,215 C-2,219 5,218 7,214', 1.2, .36, .7); A.soft(D, thin ? 'M12,205 C22,208 30,216 38,226' : 'M12,206 C22,212 32,219 40,225', LT, 3, .28, 1.6); crease(D, 'M34,231 C36,228 39,227 42,228', .9, .5, .2);
    return W;
  };
  // 高足弓（弓形足），画在原页面坐标里
  A.footCavus = function (g) { var W = S('g', { class: 'flat' }, g), M = A.flesh(W, 3.6); S('path', { d: 'M484,146 C483,166 480,180 472,192 C464,204 464,222 474,227 C484,230 492,226 498,217 C506,204 520,200 532,208 C542,215 548,225 560,227 C572,229 580,224 578,217 C574,209 562,207 552,200 C540,190 528,180 522,166 C519,158 518,152 518,146 Z' }, M); glow(W, 499, 188, 5, 5.4, .36, 1.8); crease(W, 'M492,194 C495,199 504,199 507,193', 1.3, .36, .7); A.soft(W, 'M520,172 C530,188 546,200 566,212', LT, 4, .3, 2); A.soft(W, 'M494,150 C493,166 492,176 488,186', dk, 3, .2, 1.8); crease(W, 'M562,224 C565,220 569,219 573,220', .9, .5, .2); return W; };
})();
/* 神经轴示意：冠状位大脑、脑干、小脑、脊髓；肌腹 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, A = window.Atlas, mx = A.mx, DK = '#170b08', BR = 'M330,62 C268,54 202,68 188,126 C178,170 198,212 248,226 C278,234 300,228 314,238 L346,238 C360,228 382,234 412,226 C462,212 482,170 472,126 C458,68 392,54 330,62 Z', TS = 'var(--tis2)';
  // 冠状切面的大脑，外接椭圆 cx,cy,rx,ry。o.lite：小图，沟回画稀一些
  A.coronal = function (g, cx, cy, rx, ry, o) {
    o = o || {}; var G = S('g', { class: 'flat', transform: 'translate(' + cx + ',' + cy + ') scale(' + (rx / 143).toFixed(4) + ',' + (ry / 91).toFixed(4) + ') translate(-330,-147)' }, g);
    S('path', { d: BR, fill: 'url(#g-wm)' }, G); A.ribbon(G, BR, { w: o.lite ? 11 : 8.5, step: o.lite ? 40 : 28, len: o.lite ? 28 : 24, seed: 7, skip: function (x, y) { return Math.abs(x - 330) < 16 || y > 222; } });
    S('path', { d: BR, fill: 'none', stroke: mx('var(--gm)', 52, DK), 'stroke-width': o.lite ? 3 : 1.8 }, G); A.line(G, 'M330,64 L330,128', DK, o.lite ? 4 : 2.6, .55);
    [-1, 1].forEach(function (s) {
      var H = S('g', { transform: s < 0 ? null : 'translate(660,0) scale(-1,1)' }, G);
      S('path', { d: 'M318,128 C304,132 298,148 304,158 C312,154 318,146 322,136 Z', fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': o.lite ? 2.4 : 1.3 }, H);
      S('ellipse', { cx: 312, cy: 192, rx: 15, ry: 22, fill: 'var(--gm)', stroke: mx('var(--gm)', 60, DK), 'stroke-width': 1.2 }, H); S('path', { d: 'M262,152 C244,170 246,202 266,212 C276,194 278,170 262,152 Z', fill: 'var(--gm)', stroke: mx('var(--gm)', 60, DK), 'stroke-width': 1.2 }, H);
    });
    return G;
  };
  // 梭形肌腹，两端收成肌腱
  A.belly = function (g, x, y, rx, ry, c) {
    var d = 'M' + (x - rx) + ',' + y + ' C' + (x - rx * .6) + ',' + (y - ry * .3) + ' ' + (x - rx * .55) + ',' + (y - ry) + ' ' + x + ',' + (y - ry) + ' C' + (x + rx * .55) + ',' + (y - ry) + ' ' + (x + rx * .6) + ',' + (y - ry * .3) + ' ' + (x + rx) + ',' + y + ' C' + (x + rx * .6) + ',' + (y + ry * .3) + ' ' + (x + rx * .55) + ',' + (y + ry) + ' ' + x + ',' + (y + ry) + ' C' + (x - rx * .55) + ',' + (y + ry) + ' ' + (x - rx * .6) + ',' + (y + ry * .3) + ' ' + (x - rx) + ',' + y + ' Z', q = A.solid(g, d, c || '#a8493f', { ao: ry * .8, rim: 1.2, sw: .8 }), i, s = '';
    for (i = -2; i <= 2; i++) s += 'M' + (x - rx * .8) + ',' + y + ' C' + (x - rx * .4) + ',' + (y + i * ry * .42) + ' ' + (x + rx * .4) + ',' + (y + i * ry * .42) + ' ' + (x + rx * .8) + ',' + y; A.line(q.inner, s, '#4a1612', Math.max(.5, ry * .06), .6); return q;
  };
  // 病例页的神经轴：坐标固定（大脑中心 520,112）
  A.neuraxis = function (g) {
    var G = S('g', { class: 'flat' }, g), i, r = '';
    A.coronal(G, 520, 112, 118, 66); A.cerebellum(G, 489, 251, 34, 22); A.cerebellum(G, 551, 251, 34, 22);
    for (i = 0; i < 11; i++) { var y = 288 + i * 13; r += 'M' + (i < 5 ? 506 : 510) + ',' + y + ' l-13,7 M' + (i < 5 ? 534 : 530) + ',' + y + ' l13,7 '; } A.line(G, r, 'var(--edge)', 1.3, .6);
    A.line(G, 'M516,444 C514,458 510,470 506,480 M518,448 C517,462 515,474 514,484 M520,450 V486 M522,448 C523,462 525,474 526,484 M524,444 C526,458 530,470 534,480', 'var(--edge)', 1.4, .75);
    [['M512,310 C490,316 466,320 440,326'], ['M528,310 C550,316 574,320 600,326'], ['M513,430 C498,446 478,458 456,470'], ['M527,430 C542,446 566,460 602,489']].forEach(function (d) { A.line(G, d[0], mx('var(--org)', 60, DK), 3.8, .8); A.line(G, d[0], 'var(--org)', 2.2); });
    A.solid(G, 'M509,268 L531,268 C532,284 537,296 537,312 C537,328 532,336 531,346 L530,400 C531,410 534,418 533,428 C532,440 526,448 520,460 C514,448 508,440 507,428 C506,418 509,410 510,400 L509,346 C508,336 503,328 503,312 C503,296 508,284 509,268 Z', TS, { ao: 9, rim: 1.6, sw: 1 });
    A.solid(G, 'M500,241 L540,241 C540,254 536,264 532,275 L508,275 C504,264 500,254 500,241 Z', TS, { ao: 9, rim: 1.6, sw: 1 }); A.line(G, 'M513,246 C512,256 513,264 515,272 M527,246 C528,256 527,264 525,272', DK, 1, .4);
    A.solid(G, 'M499,170 C506,178 534,178 541,170 L544,207 L496,207 Z', TS, { ao: 9, rim: 1.6, sw: 1 }); A.line(G, 'M520,178 V204', DK, 1.6, .5);
    A.solid(G, 'M496,204 L544,204 C559,212 559,236 544,243 L496,243 C481,236 481,212 496,204 Z', TS, { ao: 10, rim: 1.8, sw: 1 }); A.line(G, 'M488,216 C504,222 536,222 552,216 M486,224 C504,230 536,230 554,224 M489,232 C504,238 536,238 551,232', DK, .9, .34);
    S('rect', { x: 600, y: 484, width: 9, height: 13, rx: 2, fill: 'var(--cn)', stroke: mx('var(--cn)', 50, DK) }, G); A.belly(G, 642, 499, 30, 11);
    return G;
  };
})();
/* 小插图：宿主、虫媒、器具、症状。每幅画在 100×100 的框里，原点居中，替代各系统长相不一的表情符号 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, A = window.Atlas, mx = A.mx, DK = '#24150f', SK = 'var(--skin)', I = {}, uid = 0;
  var FREE = 'color-mix(in srgb,var(--ink) 66%,var(--stage-a))';                          // 直接画在底色上的细线
  function b(G, col, d, r) { var M = S('g', { class: 'flat' }, G); M.style.fill = col; M.style.filter = Sh.fx('cloth', r || 3); [].concat(d).forEach(function (x) { S('path', { d: x }, M); }); return M; }
  function l(G, d, w, col, op) { return A.line(G, d, col || DK, w || 1.6, op); }
  function so(G, d, col, w, op, sd) { return A.soft(G, d, col, w, op, sd); }
  function dot(G, x, y, r, col, o) { return S('circle', Object.assign({ cx: x, cy: y, r: r, fill: col }, o || {}), G); }
  function eye(G, x, y, r) { dot(G, x, y, r, '#1a0f0b'); dot(G, x - r * .3, y - r * .35, r * .32, '#fff'); }
  function sub(G, t) { return S('g', { transform: t }, G); }
  function rr(x, y, w, h, r) { return 'M' + (x + r) + ',' + y + ' H' + (x + w - r) + ' Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + ' V' + (y + h - r) + ' Q' + (x + w) + ',' + (y + h) + ' ' + (x + w - r) + ',' + (y + h) + ' H' + (x + r) + ' Q' + x + ',' + (y + h) + ' ' + x + ',' + (y + h - r) + ' V' + (y + r) + ' Q' + x + ',' + y + ' ' + (x + r) + ',' + y + ' Z'; }
  function glass(G, d) { S('path', { d: d, fill: '#bfd6e2', 'fill-opacity': .2, stroke: mx('#b9c9d2', 78, 'var(--ink)'), 'stroke-width': 2.4, 'stroke-linejoin': 'round', class: 'flat' }, G); }
  function clip(G, d) { var id = 'ic' + (++uid); S('path', { d: d }, S('clipPath', { id: id }, G)); return S('g', { 'clip-path': 'url(#' + id + ')' }, G); }

  /* ---------- 动物宿主 ---------- */
  I.rat = function (G) {
    l(G, 'M-27,18 C-40,30 -54,20 -49,4 C-47,-3 -42,-5 -39,-2', 3.6, '#6f4c42'); l(G, 'M-27,18 C-40,30 -54,20 -49,4 C-47,-3 -42,-5 -39,-2', 2, '#c39484');
    b(G, '#6f5d50', ['M31,-12 C28,-20 34,-24 38,-20 C41,-17 39,-11 36,-9 Z', 'M27,14 C28,21 29,25 35,25 C36,28 24,28 23,26 C22,22 22,18 23,14 Z', 'M-6,18 C-12,24 -8,26 -2,26 C-1,29 -16,29 -17,26 C-19,22 -14,18 -12,16 Z'], 2);
    b(G, '#8d7868', ['M-31,14 C-36,-6 -21,-23 0,-22 C12,-21 20,-18 27,-12 C36,-11 45,-3 49,6 C50,10 47,13 42,13 C37,15 32,17 27,18 C19,22 -4,25 -18,23 C-26,22 -29,19 -31,14 Z', 'M17,17 C18,23 20,26 27,26 C29,29 15,30 13,27 C11,24 11,20 13,16 Z', 'M-20,17 C-27,22 -25,27 -16,27 L1,27 C2,24 -6,23 -7,18 Z'], 4);
    b(G, '#b89487', 'M18,-14 C13,-25 22,-31 28,-25 C32,-20 30,-12 25,-9 Z', 2); so(G, 'M22,-14 C19,-20 23,-25 26,-22', '#6d3f38', 2.6, .5, 1.2);
    so(G, 'M-14,20 C2,22 16,19 28,15', '#e9d8c4', 5, .42, 3); l(G, 'M-24,-6 l-5,3 M-17,-14 l-5,2 M-8,-18 l-6,1 M2,-19 l-6,0 M10,-17 l-6,-1 M-22,4 l-5,2 M-12,-8 l-5,2 M-2,-11 l-6,1 M6,-8 l-5,0 M-10,2 l-5,1', 1, '#4a372c', .42);
    eye(G, 36.5, -2, 2.2); dot(G, 49, 7, 1.9, '#5a2d2a'); l(G, 'M43,9 L55,3 M43,10 L56,10 M42,11 L54,17', .9, FREE, .75); l(G, 'M47,11 C44,13 41,12.5 39,11', 1, DK, .6);
  };
  I.pig = function (G) {
    l(G, 'M-37,-6 C-45,-12 -51,-4 -45,-1 C-40,1 -40,-8 -47,-12', 2.8, '#a96f63'); b(G, '#b27a6c', ['M-20,14 L-19,33 L-10,33 L-8,16 Z', 'M22,12 L25,33 L33,33 L33,10 Z'], 2);
    b(G, '#dca697', ['M-39,1 C-41,-19 -20,-27 4,-25 C16,-25 24,-23 30,-18 C37,-16 42,-10 44,-4 C49,-5 51,-1 51,4 C51,10 48,12 44,11 L40,11 C35,16 30,18 24,18 C14,23 -14,24 -26,19 C-34,15 -38,9 -39,1 Z', 'M-32,10 L-32,34 L-22,34 L-19,17 Z', 'M9,15 L11,34 L21,34 L22,14 Z'], 4.6);
    b(G, '#c98a7c', 'M20,-18 C15,-29 27,-36 34,-31 C35,-24 31,-17 27,-14 Z', 2.2); S('ellipse', { cx: 48.4, cy: 3.6, rx: 3.2, ry: 6.4, fill: '#b9766a', stroke: '#8a4d43', 'stroke-width': .9 }, G); dot(G, 48.2, 1.2, 1, '#5a2a24'); dot(G, 48.2, 6, 1, '#5a2a24');
    eye(G, 38, -6, 1.9); l(G, 'M43,12 C39,13.5 36,12 34,9', 1.1, '#8a4d43'); so(G, 'M-24,17 C-8,21 12,20 24,15', '#8a4d43', 5, .26, 3); l(G, 'M-32,30 H-22 M11,30 H21', 3, '#6d4038', .5); so(G, 'M-28,-14 C-14,-21 4,-21 18,-17', '#fff', 4, .26, 2.4);
  };
  I.dog = function (G) {
    b(G, '#8c6843', ['M12,8 L10,35 C10,38 1,38 2,34 L3,10 Z', 'M-14,6 C-18,16 -14,22 -15,28 L-13,35 C-13,38 -22,38 -22,34 L-24,24 Z'], 2.4);
    b(G, '#b98e60', ['M-35,-6 C-31,-14 -10,-16 8,-14 C13,-19 15,-29 21,-34 C27,-38 35,-36 39,-30 L48,-26 C51,-23 50,-18 46,-17 C41,-15 36,-13.5 33,-11 C32,-4 28,3 26,7 L25,34 C27,38 16,38 16,34 L15,12 C6,15 -8,13 -16,11 C-18,16 -23,20 -24,26 L-22,34 C-21,38 -31,38 -31,34 L-34,21 C-38,10 -39,2 -35,-6 Z', 'M-35,-3 C-46,-9 -50,-22 -46,-32 C-44,-35 -41,-32 -41,-29 C-42,-20 -38,-13 -30,-9 Z'], 4);
    b(G, '#7d5835', 'M23,-34 C15,-32 12,-20 17,-13 C22,-12 27,-20 28,-31 Z', 2.4); eye(G, 34, -27.5, 2); S('ellipse', { cx: 48.6, cy: -24, rx: 2.8, ry: 2.3, fill: '#1f1410' }, G); l(G, 'M47,-18.5 C43,-18 40,-18.5 37,-20', 1.2, DK, .7);
    so(G, 'M-22,10 C-8,13 8,13 17,9', '#5a3a20', 5, .3, 3); so(G, 'M-26,-9 C-12,-12 4,-11 12,-9', '#fff', 3.4, .24, 2); l(G, 'M17,30 V34 M21,30 V34 M-30,31 V34 M-26,31 V34', .9, DK, .4);
  };
  I.cat = function (G) {
    b(G, '#a5743f', 'M-12,36 C-34,40 -46,24 -36,8 C-34,4 -28,6 -30,11 C-36,22 -28,30 -12,27 Z', 2.4);
    b(G, '#c79660', ['M-16,36 C-26,30 -24,6 -13,-4 C-8,-8 -5,-11 -4,-15 C-7,-24 -6,-34 -2,-40 L6,-32 C10,-34 17,-34 21,-32 L29,-40 C33,-33 33,-23 31,-16 C28,-9 23,-6 19,-5 C24,6 26,20 26,33 C26,38 14,38 10,36 Z'], 4.2);
    l(G, 'M8,-32 L9,-26 M13,-33 V-26 M18,-32 L17,-26 M-14,2 C-9,4 -6,8 -5,12 M-18,12 C-12,14 -9,18 -8,22 M-19,22 C-14,24 -11,27 -10,31', 2.2, '#7a4f28', .62); S('path', { d: 'M4,-17 C8,-10 19,-10 23,-17 C22,-8 18,-5.5 13.5,-5.5 C9,-5.5 5,-8 4,-17 Z', fill: '#f0dcc0', 'fill-opacity': .8 }, G); so(G, 'M12,2 C16,14 18,24 18,34', '#f0dcc0', 7, .42, 3);
    [6, 21].forEach(function (x) { S('ellipse', { cx: x, cy: -21, rx: 3.6, ry: 3, fill: '#c6cc62', stroke: DK, 'stroke-width': .9 }, G); S('ellipse', { cx: x, cy: -21, rx: 1.1, ry: 2.6, fill: '#120a06' }, G); }); S('path', { d: 'M11.5,-15 H15.5 L13.5,-12.5 Z', fill: '#b5655c' }, G); l(G, 'M13.5,-12.5 V-10.5 M13.5,-10.5 C12,-9 10.5,-9 9.5,-10 M13.5,-10.5 C15,-9 16.5,-9 17.5,-10', .9, DK, .7); l(G, 'M4,-14 L-10,-17 M4,-12 L-9,-10 M23,-14 L37,-17 M23,-12 L36,-10', .8, FREE, .8); l(G, 'M4,30 V36 M9,31 V37 M17,31 V37 M21,31 V37', 1, DK, .4);
  };
  function scallop(cx, cy, rx, ry, k, q) { var d = '', i, P = []; for (i = 0; i <= k; i++) { var a = i / k * 6.2832; P.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } d = 'M' + A.f(P[0][0]) + ',' + A.f(P[0][1]); for (i = 1; i <= k; i++) { var m = (i - .5) / k * 6.2832; d += ' Q' + A.f(cx + (rx + q) * Math.cos(m)) + ',' + A.f(cy + (ry + q) * Math.sin(m)) + ' ' + A.f(P[i][0]) + ',' + A.f(P[i][1]); } return d + ' Z'; }
  I.sheep = function (G) {
    b(G, '#7d6856', ['M-20,14 L-19,35 H-12 L-10,14 Z', 'M12,14 L14,35 H20 L22,12 Z'], 2); b(G, '#a48d76', ['M-32,10 L-30,36 H-22 L-20,14 Z', 'M2,14 L4,36 H11 L13,14 Z'], 2.2);
    b(G, '#ebe3d3', scallop(-7, -3, 32, 19, 15, 9), 4.6); b(G, '#c5ad94', ['M24,-19 C33,-24 43,-14 48,-1 C49,6 44,10 39,9 C32,7 26,1 23,-5 Z'], 2.8); b(G, '#b2977d', 'M27,-14 C18,-18 12,-11 14,-7 C20,-4 27,-6 30,-10 Z', 2); b(G, '#ebe3d3', scallop(27, -19, 7, 5, 7, 4), 2);
    eye(G, 38, -6, 1.9); l(G, 'M47,3 C45,5 43,5 42,4 M45,8 C42,8 40,7 38,6', 1.1, '#5a3d2c'); l(G, 'M-28,-8 q4,-6 8,0 q-2,4 -6,2 M-12,-14 q4,-6 8,0 q-2,4 -6,2 M4,-9 q4,-6 8,0 q-2,4 -6,2 M-20,5 q4,-6 8,0 q-2,4 -6,2 M-3,4 q4,-6 8,0 q-2,4 -6,2', 1.3, '#9c8c74', .7); l(G, 'M-30,33 H-22 M4,33 H11', 3, '#3d2c22', .55);
  };
  I.chicken = function (G) {
    l(G, 'M-4,20 L-5,35 M8,20 L8,35 M-5,35 L-13,38 M-5,35 L2,38 M8,35 L1,38 M8,35 L16,38', 2.8, '#c98f35'); b(G, '#6d4630', ['M-22,-6 C-32,-14 -44,-10 -48,-22 C-42,-26 -38,-24 -34,-20 C-38,-28 -34,-36 -26,-36 C-24,-26 -20,-18 -12,-12 Z'], 3);
    b(G, '#d8b27f', 'M-26,-14 C-30,2 -24,18 -4,22 C12,25 25,15 28,0 C29,-8 27,-16 29,-23 C29,-33 17,-36 12,-28 C8,-20 5,-12 -6,-11 C-14,-10 -20,-12 -26,-14 Z', 4.4); b(G, '#b8864f', 'M-20,-2 C-9,-9 6,-6 13,2 C7,14 -10,15 -20,-2 Z', 2.6); l(G, 'M-12,2 C-6,6 0,7 6,6 M-8,-2 C-2,1 5,2 10,1 M-8,6 C-4,9 0,10 4,9', 1.2, '#7a5226', .7);
    b(G, '#c8443a', ['M12,-29 C8,-37 14,-41 17,-36 C18,-43 25,-42 24,-35 C29,-38 32,-32 28,-28 Z', 'M28,-20 C34,-19 33,-9 28,-10 C25,-12 25,-18 28,-20 Z'], 1.8); b(G, '#dba33c', 'M28,-26 L39,-22 L28,-19 Z', 1.4); eye(G, 22, -26, 1.9); l(G, 'M15,-14 q2,3 5,3 M10,-6 q2,3 5,3 M19,-6 q2,3 5,3', 1, '#8a6233', .6);
  };
  I.pigeon = function (G) {
    l(G, 'M-2,18 L-3,33 M7,17 L7,33 M-3,33 L-10,36 M-3,33 L4,36 M7,33 L1,36 M7,33 L14,36', 2.4, '#b9544a'); b(G, '#5e6873', 'M-24,6 L-49,19 C-46,24 -36,22 -18,17 Z', 2.4);
    b(G, '#8f9ba8', 'M-32,8 C-22,-4 -8,-9 2,-13 C8,-16 9,-22 11,-28 C14,-37 26,-37 30,-29 C32,-24 31,-17 29,-10 C26,8 13,20 -6,20 C-20,20 -28,15 -32,8 Z', 4.4); so(G, 'M12,-17 C18,-14 24,-14 30,-17 M12,-12 C18,-8 24,-8 29,-11', '#3f8a72', 4.4, .6, 1.6); so(G, 'M13,-8 C18,-4 23,-4 27,-6', '#8a4f8e', 4, .5, 1.6);
    b(G, '#aab4be', 'M-38,12 C-28,-4 -8,-10 8,-2 C4,12 -12,18 -38,12 Z', 2.6); l(G, 'M-20,-3 C-17,3 -17,8 -19,14 M-12,-6 C-8,0 -8,7 -10,14', 3, '#3d454e', .8); S('path', { d: 'M30,-28 L40,-24 L30,-22 Z', fill: '#4a4038' }, G); dot(G, 31.5, -27, 1.7, '#e8e4da'); dot(G, 24, -28, 2.5, '#d2722f'); dot(G, 24, -28, 1.2, '#1a0f0b');
  };
  I.crab = function (G) {
    var c = '#b9583f'; [-1, 1].forEach(function (s) { var H = sub(G, 'scale(' + s + ',1)'); l(H, 'M20,-2 L36,-8 L47,3 M21,4 L36,3 L46,15 M19,9 L32,13 L39,25 M14,13 L23,20 L27,32', 5, mx(c, 62, DK)); l(H, 'M20,-2 L36,-8 L47,3 M21,4 L36,3 L46,15 M19,9 L32,13 L39,25 M14,13 L23,20 L27,32', 2.9, mx(c, 88, '#fff')); l(H, 'M17,-9 L30,-17 L33,-26', 7.2, mx(c, 62, DK)); l(H, 'M17,-9 L30,-17 L33,-26', 4.8, c); b(H, c, ['M29,-24 C24,-36 33,-47 41,-42 L35,-34 C37,-32 40,-33 43,-37 C47,-29 40,-20 33,-21 Z'], 2.4); });
    b(G, c, 'M-25,-2 C-24,-15 -13,-18 0,-18 C13,-18 24,-15 25,-2 C25,10 13,18 0,18 C-13,18 -25,10 -25,-2 Z', 4.4); [-6, 6].forEach(function (x) { l(G, 'M' + x + ',-17 V-23', 2.4, mx(c, 70, DK)); dot(G, x, -24, 2.5, '#1c100c'); }); so(G, 'M-14,-8 C-6,-12 6,-12 14,-8', '#fff', 3, .3, 1.8); l(G, 'M-11,1 C-6,5 -4,9 -4,13 M11,1 C6,5 4,9 4,13 M-4,0 H4', 1.5, '#6d2a1b', .7);
  };
  I.fish = function (G) {
    b(G, '#6f8c96', ['M4,-14 C0,-28 -16,-28 -21,-22 C-16,-19 -14,-15 -14,-12 Z', 'M2,13 C-2,22 -12,24 -16,20 C-12,17 -10,14 -10,11 Z', 'M-28,0 L-48,-17 C-44,-6 -44,6 -48,17 Z'], 2.6); b(G, '#9db2b8', 'M46,1 C36,-14 14,-20 -6,-16 C-18,-13 -26,-6 -34,0 C-26,7 -18,14 -6,16 C14,20 36,15 46,1 Z', 4.4);
    so(G, 'M-26,3 C-8,12 18,13 38,5', '#f2ede0', 7, .55, 3); l(G, 'M24,-12 C18,-5 18,6 24,13', 1.7, '#40555d'); var d = '', i, j; for (i = 0; i < 6; i++) for (j = 0; j < 3; j++) { var x = 12 - i * 6.5 - (j % 2) * 3, y = -8 + j * 6; if (Math.abs(y) < 13 - i * 1.3) d += 'M' + x + ',' + (y - 2.8) + ' q-4,2.8 0,5.6 '; } l(G, d, 1.1, '#4d646c', .7); eye(G, 34, -4, 2.9); l(G, 'M45,3 C42,5 40,5 38,4', 1.2, '#40555d'); l(G, 'M-46,-10 L-34,-2 M-46,0 H-34 M-46,10 L-34,2', 1, '#40555d', .6);
  };

  /* ---------- 螺、蚊、虫卵、尾蚴 ---------- */
  I.snail = function (G) {   // 钉螺、川卷螺：细长的塔形螺
    b(G, '#b9a186', 'M-22,36 C-14,27 4,24 18,25 C24,18 34,18 38,24 C44,27 48,32 47,36 C40,40 -16,40 -22,36 Z', 3); l(G, 'M35,22 L43,8 M30,20 L31,6', 2.4, '#a08667'); dot(G, 32, 21, 1.3, '#1a0f0b'); dot(G, 38, 23, 1.3, '#1a0f0b');
    var x0 = -30, y0 = -42, x1 = 14, y1 = 22, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, N = 7, P = [], i; function pt(s, w) { return [x0 + ux * L * s - uy * w, y0 + uy * L * s + ux * w]; }
    for (i = 0; i <= N; i++) { var t = i / N, s = Math.pow(t, 1.45); P.push([s, 1.6 + 17 * Math.pow(t, 1.2)]); } function f(p) { return A.f(p[0]) + ',' + A.f(p[1]); }
    var d = 'M' + f(pt(0, 0)); for (i = 1; i <= N; i++) d += ' Q' + f(pt((P[i - 1][0] + P[i][0]) / 2, P[i][1] * 1.13)) + ' ' + f(pt(P[i][0], P[i][1] * .92)); d += ' Q' + f(pt(1.12, 4)) + ' ' + f(pt(1, -P[N][1] * .92)); for (i = N; i >= 1; i--) d += ' Q' + f(pt((P[i - 1][0] + P[i][0]) / 2, -P[i][1] * 1.13)) + ' ' + f(pt(P[i - 1][0], -P[i - 1][1] * .92)); b(G, '#a37f52', d + ' Z', 3.6);
    var q = ''; for (i = 1; i < N; i++) q += 'M' + f(pt(P[i][0], P[i][1] * .95)) + ' Q' + f(pt(P[i][0] + .07 * (i / N + .4), 0)) + ' ' + f(pt(P[i][0] - .035, -P[i][1] * .95)) + ' '; l(G, q, 1.7, '#5c4023', .8); so(G, 'M' + f(pt(.1, 1)) + ' L' + f(pt(.95, 7)), '#fff', 3.4, .32, 1.8); S('ellipse', { rx: 8.5, ry: 11.5, transform: 'translate(' + f(pt(.93, -5)) + ') rotate(-28)', fill: '#3a2616', stroke: '#d9bf95', 'stroke-width': 2.2 }, G);
  };
  function mosq(G, o) {   // 侧面，头向左。o:{tilt 停落角度, spots 翅斑, bands 白纹}
    var leg = o.bands ? '#2b2526' : '#6d574a', R = sub(G, o.tilt ? 'rotate(' + -o.tilt + ' 0 -4)' : ''), F = 'M-3,0 L-17,-15 L-28,36 M2,1 L-2,-17 L-9,38 M7,0 L22,-24 L34,8 L46,14', L2 = 'M-1,0 L-11,-18 L-20,36 M5,1 L12,-20 L16,38 M9,-1 L29,-20 L43,20 L49,25';
    [L2, F].forEach(function (d, k) { l(G, d, k ? 2 : 1.6, o.bands ? mx('var(--ink)', 46, leg) : mx('var(--ink)', 34, leg), k ? 1 : .7); if (o.bands) S('path', { d: d, fill: 'none', stroke: '#f2efe8', 'stroke-width': 2, 'stroke-dasharray': '3 7' }, G); });
    S('path', { d: 'M4,-11 C16,-28 38,-30 52,-19 C44,-9 22,-5 5,-7 Z', fill: '#cfdbe0', 'fill-opacity': .5, stroke: mx('#8b989e', 80, 'var(--ink)'), 'stroke-width': 1 }, R); l(R, 'M6,-9 C22,-20 38,-22 50,-19 M8,-8 C24,-13 36,-14 46,-15 M20,-17 L24,-10 M32,-20 L35,-13', .9, '#6d7a80', .7); if (o.spots) [[18, -20], [28, -23.5], [38, -23], [47, -19.5], [30, -14]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 3, ry: 1.7, fill: '#2c2420' }, R); });
    var c = o.bands ? '#3a3233' : '#8a6f5c', BD = b(R, c, ['M8,-6 C22,-8 38,-4 49,5 C44,9 24,9 9,2 Z'], 2.2); l(R, 'M18,-6 C17,-1 17,3 19,6 M26,-5 C25,0 25,5 27,8 M34,-3 C33,1 33,5 35,8 M41,0 C40,3 40,6 42,8', o.bands ? 2.2 : 1.6, o.bands ? '#f2efe8' : '#4a372c', .85);
    b(R, mx(c, 86, DK), ['M-9,-3 C-8,-16 8,-18 13,-7 C13,2 -2,5 -9,-3 Z'], 2.6); if (o.bands) l(R, 'M-4,-12 C0,-9 4,-8 9,-9', 1.5, '#f2efe8', .9); b(R, mx(c, 78, DK), A.ell(-13, -4, 5.2, 5), 1.6); dot(R, -14.5, -5, 2.6, '#7d2a22'); l(R, 'M-17,-2 L-37,17', 2.2, mx('var(--ink)', 34, '#4a372c')); l(R, 'M-16,-7 C-24,-12 -30,-11 -34,-8 M-15,-8 C-20,-16 -27,-18 -32,-16 M-24,-12 l-2,-4 M-28,-11 l-3,-3 M-23,-15 l0,-4', 1.1, mx('var(--ink)', 34, '#4a372c'), .9); return BD;
  }
  I.mosq = function (G) { mosq(G, {}); }; I.mosqA = function (G) { mosq(G, { tilt: 32, spots: 1 }); }; I.mosqAe = function (G) { mosq(G, { bands: 1 }); };
  I.ovum = function (G) {   // 日本血吸虫卵：椭圆、一侧小棘、内含毛蚴
    var R = sub(G, 'rotate(24)'); b(R, '#d3b266', ['M0,-40 C21,-40 31,-20 31,1 C31,24 18,40 0,40 C-18,40 -31,24 -31,1 C-31,-20 -21,-40 0,-40 Z', 'M29,14 C35,14 38,18 36,21 C33,23 28,22 27,20 Z'], 4); S('path', { d: 'M0,-34 C17,-34 25,-17 25,1 C25,20 14,34 0,34 C-14,34 -25,20 -25,1 C-25,-17 -17,-34 0,-34 Z', fill: '#ecd9a0', 'fill-opacity': .75, stroke: '#8a6a2c', 'stroke-width': 1.6 }, R);
    b(R, '#b88d48', 'M0,-27 C9,-24 17,-10 17,5 C17,20 10,28 0,28 C-10,28 -17,20 -17,5 C-17,-10 -9,-24 0,-27 Z', 3); [[-6, -8, 3.6], [6, -6, 3.2], [-5, 6, 4], [7, 8, 4.2], [-2, 18, 3.6], [1, -17, 2.6]].forEach(function (p) { dot(R, p[0], p[1], p[2], '#7d5a24', { 'fill-opacity': .5 }); });
  };
  I.ovumT = function (G) {   // 带绦虫、棘球绦虫卵：圆形，胚膜厚、有放射状条纹，内含六钩蚴
    b(G, '#b0793f', A.ell(0, 0, 36, 36), 4); var d = '', i; for (i = 0; i < 48; i++) { var a = i / 48 * 6.283; d += 'M' + A.f(26 * Math.cos(a)) + ',' + A.f(26 * Math.sin(a)) + ' L' + A.f(34.5 * Math.cos(a)) + ',' + A.f(34.5 * Math.sin(a)) + ' '; } l(G, d, 1.2, '#5a3514', .75); b(G, '#e4c994', A.ell(0, 0, 25, 25), 3); dot(G, 0, 1, 18, '#cba768', { 'fill-opacity': .7 });
    [-1, 0, 1].forEach(function (k) { l(sub(G, 'rotate(' + k * 58 + ')'), 'M-3,-14 C-4,-8 -4,-4 -3,0 M3,-14 C4,-8 4,-4 3,0 M-3,0 C-5,1 -6,-1 -5.5,-2.5 M3,0 C5,1 6,-1 5.5,-2.5', 1.6, '#5a3514'); });
  };
  I.cerc = function (G) {   // 尾蚴：体部 + 分叉的尾
    var R = sub(G, 'rotate(38)'), c = '#b4c9c4'; l(R, 'M0,2 C-3,10 4,18 0,28', 5.5, mx(c, 56, '#31443f')); l(R, 'M0,2 C-3,10 4,18 0,28', 3.4, c); l(R, 'M0,27 C-4,33 -10,38 -15,44 M0,27 C4,33 9,38 13,45', 3.8, mx(c, 56, '#31443f')); l(R, 'M0,27 C-4,33 -10,38 -15,44 M0,27 C4,33 9,38 13,45', 1.9, c);
    b(R, c, 'M0,-44 C9,-42 13,-28 12,-14 C11,-2 6,6 0,6 C-6,6 -11,-2 -12,-14 C-13,-28 -9,-42 0,-44 Z', 3); dot(R, 0, -36, 3.4, 'none', { stroke: '#5d7a72', 'stroke-width': 1.6 }); dot(R, 0, -18, 3.6, 'none', { stroke: '#5d7a72', 'stroke-width': 1.6 }); [[-5, -8], [5, -8], [-4, -1], [4, -1]].forEach(function (p) { dot(R, p[0], p[1], 2.3, '#6f8f86', { 'fill-opacity': .8 }); });
  };
  I.meat = function (G) {   // 含囊尾蚴的猪肉（“米猪肉”）
    b(G, '#e9d5b8', 'M-46,-2 C-46,-24 -16,-33 8,-29 C32,-26 48,-12 46,6 C44,24 22,32 -2,30 C-26,30 -46,18 -46,-2 Z', 4); b(G, '#b4564d', 'M-38,-2 C-37,-19 -14,-26 8,-22 C28,-19 40,-9 38,5 C36,18 18,24 -2,22 C-22,22 -39,13 -38,-2 Z', 3.4); l(G, 'M-30,-8 C-16,-14 0,-12 12,-16 M-32,4 C-14,-2 6,2 30,-6 M-22,14 C-4,8 14,14 28,8', 1.7, '#e8c4b4', .6);
    [[-20, -10, 6], [4, -9, 5.5], [22, 0, 6], [-8, 6, 6.4], [10, 14, 5.2], [-26, 7, 4.6]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: p[2], ry: p[2] * .8, fill: '#f6efe2', stroke: '#8a5a4a', 'stroke-width': 1.2 }, G); dot(G, p[0] + 1, p[1], 1.3, '#a98a6a'); });
  };
  A.ICON = I; A.iconKit = { b: b, l: l, so: so, dot: dot, eye: eye, sub: sub, rr: rr, glass: glass, clip: clip, FREE: FREE, DK: DK, SK: SK };
})();
/* 小插图第二部分：人与症状、器官、器具；A.icon(g, x, y, 名称或表情符号, 字号) */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, A = window.Atlas, mx = A.mx, I = A.ICON, k = A.iconKit, b = k.b, l = k.l, so = k.so, dot = k.dot, eye = k.eye, sub = k.sub, rr = k.rr, glass = k.glass, clip = k.clip, FREE = k.FREE, DK = k.DK, SK = k.SK;

  /* ---------- 人 ---------- */
  // 半身像（面向读者）。o:{hair 头发颜色, long 长发, r 头半宽, h 头半高, cy, c 衣服, eyes 0 闭眼, mouth, flush, extra}
  function bust(G, o) {
    o = o || {}; var r = o.r || 18, h = o.h || 23, cy = o.cy == null ? -17 : o.cy, s = 3, H;
    if (o.long) b(G, 'url(#g-hair)', 'M0,' + (cy - h - 3) + ' C18,' + (cy - h - 3) + ' ' + (r + 6) + ',' + (cy - h * .4) + ' ' + (r + 5) + ',' + (cy + 4) + ' C' + (r + 6) + ',' + (cy + 18) + ' ' + (r + 7) + ',' + (cy + 28) + ' ' + (r + 1) + ',' + (cy + 34) + ' H' + (-r - 1) + ' C' + (-r - 7) + ',' + (cy + 28) + ' ' + (-r - 6) + ',' + (cy + 18) + ' ' + (-r - 5) + ',' + (cy + 4) + ' C' + (-r - 6) + ',' + (cy - h * .4) + ' -18,' + (cy - h - 3) + ' 0,' + (cy - h - 3) + ' Z', 3);
    var ny = cy + h, NK = A.flesh(G, 3); S('path', { d: 'M' + -r * .46 + ',' + (ny - 8) + ' V' + (ny + 6) + ' C' + -r * .5 + ',' + (ny + 11) + ' ' + -r + ',' + (ny + 12) + ' ' + -r * 1.1 + ',' + (ny + 16) + ' H' + r * 1.1 + ' C' + r + ',' + (ny + 12) + ' ' + r * .5 + ',' + (ny + 11) + ' ' + r * .46 + ',' + (ny + 6) + ' V' + (ny - 8) + ' Z' }, NK);
    var w = o.w || 38, Y = ny + 9, C = b(G, o.c || '#6b87a6', 'M' + -w + ',48 C' + -w + ',' + (Y + 12) + ' ' + -w * .72 + ',' + (Y + 4) + ' ' + -r * .82 + ',' + (Y - 1) + ' C' + -r * .4 + ',' + (Y + 9) + ' ' + r * .4 + ',' + (Y + 9) + ' ' + r * .82 + ',' + (Y - 1) + ' C' + w * .72 + ',' + (Y + 4) + ' ' + w + ',' + (Y + 12) + ' ' + w + ',48 Z', 4);
    H = sub(G, 'scale(' + (1 / s).toFixed(4) + ')'); var F = Sh.headBase(H, 0, cy * s, r * s, h * s, { hair: !o.hair, blush: o.flush ? undefined : false }); if (o.hair) { var P = { cx: 0, top: (cy - h) * s, chin: (cy + h) * s, hw: r * s, eyeY: (cy - .1 * h) * s, eyeX: .46 * r * s, noseY: (cy + .3 * h) * s, mouthY: (cy + .56 * h) * s, mouthW: .34 * r * s }; S('path', { d: A.hairPath(P), fill: o.hair, class: 'flat' }, H); }
    [-1, 1].forEach(function (d) { var x = d * r * s * .42, y = (cy - .08 * h) * s, q = r * s * .22; if (o.eyes === 0) { A.line(H, 'M' + (x - q) + ',' + y + ' Q' + x + ',' + (y + q * .7) + ' ' + (x + q) + ',' + y, '#2a1712', 3, .9); A.brow(H, x, y - q * 1.5, q * 1.1, d); } else { Sh.eye(H, x, y, q, { side: d, pupil: o.pupil }); } });
    if (o.long) [-1, 1].forEach(function (d) { S('path', { d: 'M' + d * 6 + ',' + (cy - h - 2) + ' C' + d * (r + 3) + ',' + (cy - h) + ' ' + d * (r + 5) + ',' + (cy - h * .3) + ' ' + d * (r + 3) + ',' + (cy + 12) + ' C' + d * (r + 3) + ',' + (cy + 22) + ' ' + d * (r + 1) + ',' + (cy + 28) + ' ' + d * (r - 3) + ',' + (cy + 31) + ' C' + d * r + ',' + (cy + 16) + ' ' + d * (r - 1) + ',' + (cy + 2) + ' ' + d * (r - 3) + ',' + (cy - 8) + ' C' + d * (r - 7) + ',' + (cy - 15) + ' ' + d * (r - 12) + ',' + (cy - 18) + ' ' + d * 6 + ',' + (cy - h - 2) + ' Z', fill: 'url(#g-hair)' }, G); });
    if (o.flush) [-1, 1].forEach(function (d) { S('ellipse', { cx: d * r * s * .5, cy: (cy + .34 * h) * s, rx: r * s * .26, ry: h * s * .15, fill: '#d9473c', 'fill-opacity': .5, filter: A.blur(5), class: 'flat' }, H); });
    if (o.mouth !== false) A.lips(H, 0, (cy + .55 * h) * s, r * s * (o.mw || .3)); if (o.wrinkle) { A.soft(H, 'M-24,' + (cy * s - 38) + ' Q0,' + (cy * s - 44) + ' 24,' + (cy * s - 38) + ' M-20,' + (cy * s - 29) + ' Q0,' + (cy * s - 35) + ' 20,' + (cy * s - 29) + ' M-20,' + (cy * s + 24) + ' Q-28,' + (cy * s + 34) + ' -26,' + (cy * s + 46) + ' M20,' + (cy * s + 24) + ' Q28,' + (cy * s + 34) + ' 26,' + (cy * s + 46), '#5a2a1c', 2.6, .5, .6); }
    return { H: H, C: C, cy: cy, r: r, h: h, s: s };
  }
  I.asym = function (G) { bust(G, {}); };
  I.child = function (G) { bust(G, { r: 21, h: 23.5, cy: -17, w: 31, c: '#c98b4a', mw: .24 }); l(G, 'M-26,32 C-10,38 10,38 26,32 M-30,42 C-12,47 12,47 30,42', 2.6, '#f0dcb8', .8); };
  I.woman = function (G) { bust(G, { r: 17, h: 22, cy: -18, w: 34, c: '#a2596a', long: 1 }); };
  I.elder = function (G) { bust(G, { hair: '#c9c5bc', c: '#7a7466', wrinkle: 1 }); };
  I.fever = function (G) { var B = bust(G, { flush: 1, c: '#8295a5' }), y = B.cy + 13; so(G, 'M-12,' + (B.cy - 15) + ' h1 M12,' + (B.cy - 12) + ' h1', '#9fd0ea', 3, .9, .2); l(G, 'M2,' + y + ' L28,' + (y + 11), 4.6, '#8fa0aa'); l(G, 'M2,' + y + ' L28,' + (y + 11), 2.8, '#f4f1ea'); l(G, 'M2,' + y + ' L18,' + (y + 6.8), 1.3, '#c5362c'); };
  I.delir = function (G) { var B = bust(G, { pupil: .5, c: '#8295a5' }); l(G, 'M-34,-34 c5,-7 13,-3 11,3 c-2,5 -9,3 -8,-1 c1,-3 5,-2 4,0 M34,-34 c-5,-7 -13,-3 -11,3 c2,5 9,3 8,-1 c-1,-3 -5,-2 -4,0', 2, '#d8a03a'); l(G, 'M-14,-46 l-3,-5 M0,-47 v-5 M14,-46 l3,-5', 2, '#d8a03a'); return B; };
  I.nurse = function (G) {
    bust(sub(G, 'translate(-4,-2)'), { r: 15, h: 19, cy: -25, w: 36, c: '#a2596a', long: 1, eyes: 0 }); b(G, '#e8e0d0', 'M-22,22 C-14,10 8,8 22,14 C34,20 34,36 22,42 C4,49 -18,44 -24,36 C-27,31 -26,26 -22,22 Z', 3.4); var H = sub(G, 'translate(-10,24) rotate(-24) scale(.36)'); A.babyHead(H); l(G, 'M4,14 C2,24 4,34 10,43 M16,13 C13,22 15,32 20,41', 1.4, '#a79b86', .7);
    A.limbOf(G, [11, 9, 7], { fill: '#a2596a', r: 2.4, d: 'M28,22 L22,40 L2,44' }); var M = A.flesh(G, 2); S('path', { d: 'M4,40 C-4,38 -12,38 -15,41 C-16,45 -10,48 2,48.5 Z' }, M);
  };
  I.babe = function (G) { var B = b(G, '#e4d8bf', 'M-24,8 C-30,22 -26,42 -14,47 H14 C26,42 30,22 24,8 C16,18 -16,18 -24,8 Z', 4); l(G, 'M-20,18 C-6,28 10,30 22,20 M-22,30 C-6,38 8,38 23,30', 1.5, '#a79b86', .7); A.babyHead(sub(G, 'translate(0,-13) scale(.92)')); return B; };
  I.stand = function (G) {
    b(G, '#4c5d72', 'M-12,4 L-13,45 H-2.5 L0,16 L2.5,45 H13 L12,4 Z', 3); b(G, '#3a2f2a', ['M-14,43 H-2 V48 H-16 C-17,45 -15,44 -14,43 Z', 'M14,43 H2 V48 H16 C17,45 15,44 14,43 Z'], 1.4); var M = A.flesh(G, 2); S('path', { d: 'M-4,-30 V-18 H4 V-30 Z' }, M); S('path', { d: A.ell(-20, 13, 3, 4.4) }, M); S('path', { d: A.ell(20, 13, 3, 4.4) }, M);
    b(G, '#7f98b0', 'M-14,-21 C-9,-23 -6,-23 -4.6,-24 C-3,-19 3,-19 4.6,-24 C6,-23 9,-23 14,-21 C20,-19 21,-12 22,-4 L23.5,9 L17,10.5 L13.5,-7 V8 H-13.5 V-7 L-17,10.5 L-23.5,9 L-22,-4 C-21,-12 -20,-19 -14,-21 Z', 3); Sh.headBase(sub(G, 'scale(.25)'), 0, -148, 32, 42, { blush: false }); [-1, 1].forEach(function (d) { dot(G, d * 3.4, -37.6, .9, '#2a1712'); });
  };
  I.walk = function (G) {
    A.limbOf(G, [12, 10, 7], { fill: mx('#4c5d72', 78, DK), r: 2.4, d: 'M-1,4 L-9,24 L-23,38' }); b(G, '#2f2622', 'M-29,36 L-19,41 L-16,47 L-24,45 L-32,40 Z', 1.4); A.limbOf(G, [9, 7, 5], { fill: mx('#7f98b0', 72, DK), r: 2, d: 'M0,-18 L-12,-4 L-10,8' });
    A.limbOf(G, [13, 11, 8], { fill: '#4c5d72', r: 2.6, d: 'M2,4 L14,22 L12,42' }); b(G, '#3a2f2a', 'M8,40 H16 C20,42 25,43 26,47 H8 Z', 1.4); b(G, '#7f98b0', 'M-7,-22 C-2,-26 8,-26 11,-20 C13,-12 11,-2 11,8 H-8 C-9,-2 -10,-14 -7,-22 Z', 3); A.limbOf(G, [9, 8, 6], { fill: '#8fa7bd', r: 2, d: 'M3,-18 L11,-3 L23,2' }); A.limbOf(G, [6, 4], { r: 1.2, d: 'M22,2 L28,1' });
    A.headSide(sub(G, 'translate(4,-36) scale(.56)'));
  };
  var SHT = '#7f98b0', TRS = '#4c5d72', SHOE = '#3a2f2a';
  I.run = function (G) {
    A.limbOf(G, [8, 7, 5], { fill: mx(SHT, 72, DK), r: 2, d: 'M4,-20 L-11,-13 L-15,1' }); A.limbOf(G, [12, 10, 7], { fill: mx(TRS, 78, DK), r: 2.4, d: 'M-5,5 L-13,24 L-35,24' }); b(G, '#2f2622', 'M-33,19 L-33,30 C-36,33 -42,34 -45,31 C-43,28 -41,24 -41,18 Z', 1.4);
    A.limbOf(G, [13, 11, 8], { fill: TRS, r: 2.6, d: 'M-2,5 L17,15 L15,36' }); b(G, SHOE, 'M11,34 H19 C23,36 29,37 30,41 H11 Z', 1.4); A.limbOf(G, [20, 18], { fill: SHT, r: 3, d: 'M5,-20 L-3,4' }); A.limbOf(G, [9, 8, 6], { fill: '#8fa7bd', r: 2, d: 'M6,-20 L18,-7 L30,-15' }); A.limbOf(G, [6, 4], { r: 1.2, d: 'M29,-14 L34,-19' });
    A.headSide(sub(G, 'translate(12,-37) rotate(8) scale(.54)'));
  };
  I.sitting = function (G) {
    l(G, 'M-26,-24 L-22,14 H16 M-22,14 L-25,46 M14,14 L17,46', 5, '#5e4630'); l(G, 'M-26,-24 L-22,14 H16', 2.4, '#a58358'); A.limbOf(G, [13, 11], { fill: TRS, r: 2.6, d: 'M-10,8 L16,8' }); A.limbOf(G, [11, 8], { fill: TRS, r: 2.4, d: 'M16,8 L18,38' }); b(G, SHOE, 'M13,36 H22 C26,38 32,39 33,44 H13 Z', 1.4);
    A.limbOf(G, [19, 20], { fill: SHT, r: 3, d: 'M-6,-18 L-11,8' }); A.limbOf(G, [9, 8, 6], { fill: '#8fa7bd', r: 2, d: 'M-6,-17 L-1,-2 L13,3' }); A.limbOf(G, [6, 4], { r: 1.2, d: 'M12,2.6 L19,4' }); A.headSide(sub(G, 'translate(0,-35) rotate(10) scale(.54)'));
  };
  I.bed = function (G) {
    b(G, '#6d5540', [rr(-48, 32, 96, 6, 2), rr(-46, 36, 5, 12, 1), rr(41, 36, 5, 12, 1)], 2); b(G, '#d9dfe2', ['M-46,33 L-46,24 L-40,-18 L-31,-20 L-14,20 H47 V33 Z'], 3); b(G, '#f1ece0', 'M-44,-20 C-40,-28 -26,-26 -24,-16 C-20,-6 -26,0 -34,-2 C-42,-4 -46,-12 -44,-20 Z', 2.6);
    A.limbOf(G, [19, 18], { fill: SHT, r: 3, d: 'M-22,-4 L-6,15' }); A.headSide(sub(G, 'translate(-28,-19) rotate(-38) scale(.52)')); b(G, '#8ea9bd', 'M-10,8 C2,5 20,12 34,12 C40,11 43,6 46,8 C48,14 48,20 48,26 H-14 C-16,20 -14,12 -10,8 Z', 3); l(G, 'M-2,10 C2,14 4,20 3,25 M14,12 C16,16 17,21 16,25', 1.2, '#4a6478', .6); A.limbOf(G, [8, 7, 5], { fill: '#8fa7bd', r: 2, d: 'M-19,-4 L-8,7 L4,5' }); A.limbOf(G, [5, 4], { r: 1.2, d: 'M4,5 L10,5' });
  };
  function side(G, o) { var H = A.headSide(sub(G, 'translate(' + (o.x == null ? -12 : o.x) + ',' + (o.y || -4) + ') scale(1.62)'), o); b(G, o.c || '#8295a5', 'M-46,48 C-46,34 -36,28 -22,24 C-14,28 -4,28 2,25 C12,30 16,38 16,48 Z', 3.6); return H; }
  I.cough = function (G) { side(G, { x: -14 }); S('path', { d: 'M19,14.5 C15,14 12,15 11,17 C12,20.5 16,21 18.5,20 Z', fill: '#3a0d10' }, G); var d = '', R = 7, i; for (i = 0; i < 17; i++) { R = (R * 137 + 41) % 997; var a = (R % 100) / 100 - .5, t = .25 + (R % 61) / 61 * .75; dot(G, 21 + 28 * t, 17 + 26 * a * t, 1.1 + (R % 5) * .35, '#8fb8cc', { 'fill-opacity': 1 - t * .5 }); } l(G, 'M22,8 L36,1 M24,26 L38,33', 1.6, FREE, .7); };
  I.vomit = function (G) { var H = sub(G, 'rotate(14 -10 30)'); side(H, { x: -14, closed: 1 }); S('path', { d: 'M20,17 C32,16 39,27 41,46 L30,47 C30,34 27,26 17,23 Z', fill: '#c2ab48', stroke: '#7d6a22', 'stroke-width': 1.2, class: 'flat' }, G); [[27, 24, 1.8], [33, 33, 2], [36, 41, 1.7], [24, 20, 1.3]].forEach(function (p) { dot(G, p[0], p[1], p[2], '#8a5a30'); }); };
  I.sneeze = function (G) { side(G, { x: -16, closed: 1 }); b(G, '#efeae0', 'M12,2 C20,-4 30,0 32,8 C36,14 32,24 24,25 C16,28 8,20 10,12 C8,8 9,4 12,2 Z', 2.6); l(G, 'M16,4 C20,10 20,16 17,22 M24,3 C27,9 27,16 24,22', 1.3, '#a79f8f', .8); var M = A.flesh(G, 2.2); S('path', { d: 'M14,46 C14,36 16,28 20,22 C24,19 30,20 32,24 C34,30 32,38 31,46 Z' }, M); l(G, 'M22,23 C21,27 22,30 24,33 M27,22 C27,26 27,29 28,32', 1, '#5a2a1c', .6); };
  I.speak = function (G) { side(G, { x: -16 }); S('path', { d: 'M17,14.5 C13,14 10,15 9,17 C10,20 14,20.5 16.5,19.5 Z', fill: '#3a0d10' }, G); l(G, 'M24,10 C28,14 28,20 24,24 M31,5 C38,12 38,22 31,29 M38,0 C48,10 48,24 38,34', 2.6, FREE); };
  I.mask = function (G) { var B = bust(G, { mouth: false, c: '#8295a5' }), y = B.cy; b(G, '#cfe0e6', 'M-13,' + (y + 3) + ' C-5,' + y + ' 5,' + y + ' 13,' + (y + 3) + ' C14,' + (y + 12) + ' 9,' + (y + 21) + ' 0,' + (y + 22) + ' C-9,' + (y + 21) + ' -14,' + (y + 12) + ' -13,' + (y + 3) + ' Z', 2.4); l(G, 'M-11,' + (y + 9) + ' C-4,' + (y + 7) + ' 4,' + (y + 7) + ' 11,' + (y + 9) + ' M-10,' + (y + 14) + ' C-4,' + (y + 12) + ' 4,' + (y + 12) + ' 10,' + (y + 14), 1, '#7f98a4', .8); l(G, 'M-13,' + (y + 4) + ' L-18,' + (y + 1) + ' M13,' + (y + 4) + ' L18,' + (y + 1), 1.2, '#b4c4ca'); };
  I.wade = function (G) {   // 赤脚站在疫水里
    var M = A.flesh(G, 4); S('path', { d: 'M-26,-46 C-28,-26 -26,-14 -21,2 C-20,18 -20,30 -18,42 H-8 C-7,28 -5,16 -5,2 C-3,-16 -4,-32 -5,-46 Z' }, M); S('path', { d: 'M26,-46 C28,-26 26,-14 21,2 C20,18 20,30 18,42 H8 C7,28 5,16 5,2 C3,-16 4,-32 5,-46 Z' }, M); so(G, 'M-20,-30 C-20,-14 -16,0 -15,14 M20,-30 C20,-14 16,0 15,14', '#fff', 3.6, .26, 2);
    S('path', { d: 'M-48,12 C-38,7 -30,7 -20,12 C-10,17 -2,17 8,12 C18,7 28,7 48,12 V46 H-48 Z', fill: '#5a97bf', 'fill-opacity': .62, class: 'flat' }, G); l(G, 'M-48,12 C-38,7 -30,7 -20,12 C-10,17 -2,17 8,12 C18,7 28,7 48,12', 2, '#bfe0f2'); l(G, 'M-40,24 q8,-4 16,0 M14,28 q8,-4 16,0 M-14,38 q8,-4 16,0', 1.4, '#cfe8f5', .8); [[-36, 33, 30], [34, 38, -40], [-2, 26, 80]].forEach(function (p) { I.cerc(sub(G, 'translate(' + p[0] + ',' + p[1] + ') rotate(' + p[2] + ') scale(.2)')); });
  };
  I.palm = function (G) { var M = A.flesh(G, 3.6); S('path', { d: 'M-15,46 C-16,34 -25,24 -33,11 C-38,3 -30,-3 -24,3 L-16,12 L-20,-22 C-21,-31 -10,-33 -9,-24 L-6,-3 L-6,-34 C-6,-43 5,-43 5,-34 L5,-3 L10,-30 C12,-38 21,-36 20,-28 L15,1 L23,-14 C27,-21 34,-17 31,-10 L23,14 C20,27 17,34 17,46 Z' }, M); l(G, 'M-17,18 C-6,14 6,14 18,10 M-14,26 C-4,24 6,22 16,21 M-15,14 C-8,22 -6,32 -7,42', 1.6, '#5a2a1c', .5); l(G, 'M-15,-8 l6,-1 M-6,-14 H5 M6,-12 l8,1 M17,2 l6,2', 1.2, '#5a2a1c', .45); };
  I.care = function (G) { I.heart(sub(G, 'translate(0,-15) scale(.56)')); var M = A.flesh(G, 3); S('path', { d: 'M-48,20 C-38,14 -26,12 -16,16 C-6,20 6,20 12,18 C18,17 20,22 15,25 C26,22 34,12 41,8 C47,6 49,12 45,17 C36,28 24,38 10,40 C-4,42 -18,40 -28,38 L-48,42 Z' }, M); l(G, 'M15,25 C8,28 0,28 -6,27', 1.5, '#5a2a1c', .6); b(G, '#e9e6df', rr(-50, 14, 11, 32, 2), 1.8); };

  /* ---------- 器官 ---------- */
  I.heart = function (G) { A.heartExt(sub(G, 'translate(2,8) scale(.43)')); };
  I.pulse = function (G) { A.heartExt(sub(G, 'translate(2,0) scale(.4)')); l(G, 'M-48,34 H-24 L-18,26 L-12,44 L-4,12 L4,46 L10,34 H48', 4.4, 'var(--stage-a)'); l(G, 'M-48,34 H-24 L-18,26 L-12,44 L-4,12 L4,46 L10,34 H48', 2.6, 'var(--ok)'); };
  I.lungs = function (G) {
    b(G, '#cc857d', ['M-7,-12 C-11,-32 -21,-42 -29,-37 C-41,-27 -48,8 -46,32 C-44,42 -34,39 -25,34 C-15,29 -8,27 -7,16 C-6,6 -5,-4 -7,-12 Z', 'M7,-12 C11,-32 21,-42 29,-37 C41,-27 48,8 46,32 C44,42 34,39 25,34 C18,30 15,26 15,20 C15,12 8,10 7,2 C6,-3 6,-8 7,-12 Z'], 5); l(G, 'M-45,18 C-32,14 -20,4 -8,-2 M-28,9 C-20,14 -14,18 -8,18 M45,20 C32,14 20,2 9,-10', 1.6, '#6d332f', .7);
    l(G, 'M0,-46 V-20 M0,-22 C-4,-16 -10,-12 -17,-8 M0,-22 C4,-16 10,-12 17,-8 M-17,-8 L-26,-14 M-17,-8 L-24,4 M17,-8 L26,-14 M17,-8 L25,4', 6.4, '#6d6457'); l(G, 'M0,-46 V-20 M0,-22 C-4,-16 -10,-12 -17,-8 M0,-22 C4,-16 10,-12 17,-8', 4, '#e4dac6'); l(G, 'M-17,-8 L-26,-14 M-17,-8 L-24,4 M17,-8 L26,-14 M17,-8 L25,4', 2.6, '#e4dac6'); l(G, 'M-3,-41 H3 M-3,-36 H3 M-3,-31 H3 M-3,-26 H3', 1, '#8a7d68');
  };
  I.brain = function (G) {
    b(G, '#a98d82', 'M8,18 C16,22 16,34 12,46 H25 C27,34 27,24 24,16 Z', 2.6); b(G, '#b98f86', 'M18,14 C32,10 44,14 43,24 C41,34 26,38 15,32 C8,27 10,17 18,14 Z', 3); l(G, 'M16,20 C26,18 36,18 42,21 M14,26 C24,25 34,26 41,28', 1.2, '#5f3a35', .7);
    b(G, '#d3a59c', 'M-46,6 C-52,-18 -34,-40 -8,-42 C20,-45 46,-30 48,-6 C49,8 42,17 30,17 C22,17 18,15 11,18 C6,30 -14,32 -24,23 C-36,24 -44,18 -46,6 Z', 5); l(G, 'M-24,23 C-20,14 -8,8 6,6 C16,4 26,2 32,-6', 2.6, '#6d3f3a', .8); l(G, 'M0,-42 C4,-34 -4,-28 0,-20 C4,-12 -2,-6 2,2 M14,-40 C18,-32 10,-26 16,-18 C20,-12 14,-6 18,0 M-14,-39 C-10,-32 -18,-28 -14,-20 C-10,-14 -18,-10 -14,-2 C-12,2 -14,6 -18,10 M-28,-32 C-24,-26 -32,-22 -28,-14 C-26,-8 -34,-6 -30,2 M-42,-12 C-36,-10 -38,-2 -44,0 M30,-34 C32,-26 26,-22 32,-14 M44,-18 C38,-14 40,-6 46,-4 M-38,14 C-32,12 -28,14 -26,18 M-10,16 C-4,12 4,14 6,18', 1.6, '#7d4a44', .75);
  };
  I.bone = function (G) { b(sub(G, 'rotate(-48)'), '#e6d9bd', 'M-28,-5 C-31,-9 -31,-15 -37,-16 C-46,-17 -50,-8 -45,-1 C-50,4 -48,14 -40,15 C-33,16 -31,9 -28,6 C-12,3 12,3 28,6 C31,9 33,16 40,15 C48,14 50,4 45,-1 C50,-8 46,-17 37,-16 C31,-15 31,-9 28,-5 C12,-2 -12,-2 -28,-5 Z', 3.6); so(sub(G, 'rotate(-48)'), 'M-24,-2 C-8,0 8,0 24,-2', '#fff', 2, .5, 1); l(sub(G, 'rotate(-48)'), 'M-40,-6 C-38,-3 -38,1 -40,5 M40,-6 C38,-3 38,1 40,5', 1.2, '#a08d63', .7); };
  I.liver = function (G) { b(G, '#9a4436', 'M-47,2 C-49,-16 -40,-28 -22,-29 C-4,-30 14,-28 30,-23 C40,-20 49,-16 48,-11 C42,-4 32,-1 24,4 C14,10 6,20 -6,26 C-18,32 -34,33 -41,25 C-46,18 -47,10 -47,2 Z', 5); so(G, 'M-36,-16 C-22,-23 -4,-23 12,-20', '#fff', 6, .24, 3.4); l(G, 'M4,-29 C6,-18 6,-6 2,12', 1.6, '#5a201a', .7); b(G, '#5c8a52', 'M-8,18 C-3,16 2,20 1,27 C0,35 -9,38 -13,32 C-15,26 -13,20 -8,18 Z', 2.6); l(G, 'M-4,18 C-2,12 0,10 4,8 C6,16 6,24 4,36', 5.4, '#3f6038'); l(G, 'M-4,18 C-2,12 0,10 4,8 C6,16 6,24 4,36', 3.2, '#7fae6c'); };
  I.kidney = function (G) { l(G, 'M4,6 C-6,14 -12,26 -12,46', 7, '#7d6226'); l(G, 'M4,6 C-6,14 -12,26 -12,46', 4.4, '#e0bf62'); l(G, 'M6,2 C-8,4 -24,2 -40,-2', 8, '#26415f'); l(G, 'M6,2 C-8,4 -24,2 -40,-2', 5.4, '#5b8fc4'); l(G, 'M6,-6 C-8,-8 -24,-12 -40,-14', 7, '#6d1c1a'); l(G, 'M6,-6 C-8,-8 -24,-12 -40,-14', 4.6, '#c8453c'); b(G, '#a35248', 'M10,-42 C32,-43 42,-20 41,3 C40,28 26,43 8,40 C-5,37 -4,24 1,16 C5,10 5,3 2,-3 C-6,-15 -7,-40 10,-42 Z', 5); so(G, 'M18,-32 C28,-24 31,-8 30,6', '#fff', 5, .24, 3); };
  I.gut = function (G) { A.tube(G, 'M-36,-26 C-14,-40 16,-38 31,-27 C44,-15 30,-7 12,-10 C-6,-13 -31,-15 -34,-1 C-36,13 -12,11 6,10 C26,9 40,14 34,27 C26,40 -8,38 -30,31', 15, '#cc857d', { cap: 'round' }); l(G, 'M-20,-39 q3,5 1,10 M-2,-41 q2,6 0,11 M18,-37 q-1,6 -5,9 M-18,-17 q3,5 1,10 M0,-17 q2,6 -1,11 M-10,5 q3,5 1,10 M10,4 q2,6 0,11 M14,28 q2,6 -1,10 M-8,28 q3,5 1,10', 1.4, '#7d3a34', .6); };
  I.eso = function (G) { A.tube(G, 'M-6,-48 C-4,-24 -8,-4 -6,14 C-4,30 2,36 6,48', 24, '#cc857d', {}); S('path', { d: 'M2,-6 L9,-10 L7,-3 L13,2 L7,5 L8,12 L2,8 L-2,2 Z', fill: '#4a0f12', stroke: '#e6a59a', 'stroke-width': 1.6 }, G); [[18, 2, 3.4], [26, 8, 2.8], [21, 13, 2.6], [32, 15, 2.2], [28, 0, 2]].forEach(function (p) { dot(G, p[0], p[1], p[2], '#c2ab48'); }); };
  I.leg = function (G) { var M = A.flesh(G, 4); S('path', { d: 'M-24,-48 C-26,-30 -20,-20 -20,-6 C-22,8 -14,20 -12,34 C-14,40 -15,46 -10,47 H26 C30,41 18,36 8,33 C6,20 10,8 9,-6 C10,-20 14,-32 14,-48 Z' }, M); so(G, 'M-10,8 C-6,20 -6,28 0,36 M2,2 C2,14 0,24 4,34', '#5f7fa6', 6, .55, 3); so(G, 'M-12,-40 C-12,-28 -10,-16 -10,-6', '#fff', 4, .3, 2.2); S('ellipse', { cx: -3, cy: -12, rx: 7, ry: 8, fill: '#fff', 'fill-opacity': .16, filter: A.blur(2) }, G); };
  I.eye = function (G) { A.eyeball(G, 0, 4, 40, 1); A.brow(G, 0, -36, 40, 1); };
  I.ear = function (G) { A.ear(G, 2, 0, 1.2); };
  I.sex = function (G) { l(G, 'M-15,14 V44 M-27,31 H-3', 8, DK, .55); l(G, 'M-15,14 V44 M-27,31 H-3', 5, '#c65a64'); dot(G, -15, -4, 18, 'none', { stroke: DK, 'stroke-width': 8, 'stroke-opacity': .55 }); dot(G, -15, -4, 18, 'none', { stroke: '#c65a64', 'stroke-width': 5 }); l(G, 'M25,-15 L42,-34 M28,-36 H43 V-21', 8, DK, .55); l(G, 'M25,-15 L42,-34 M28,-36 H43 V-21', 5, '#5b8fc4'); dot(G, 13, -2, 18, 'none', { stroke: DK, 'stroke-width': 8, 'stroke-opacity': .55 }); dot(G, 13, -2, 18, 'none', { stroke: '#5b8fc4', 'stroke-width': 5 }); S('path', { d: 'M-7.4,12.4 A18,18 0 0 0 2.6,0', fill: 'none', stroke: '#c65a64', 'stroke-width': 5 }, G); };

  /* ---------- 自然物 ---------- */
  function drop(G, x, y, s2, c) { var D = sub(G, 'translate(' + x + ',' + y + ') scale(' + s2 + ')'); b(D, c, 'M0,-40 C10,-22 27,-6 27,12 C27,29 14,40 0,40 C-14,40 -27,29 -27,12 C-27,-6 -10,-22 0,-40 Z', 5); so(D, 'M-15,10 C-15,20 -9,28 0,30', '#fff', 4.6, .5, 1.6); }
  I.drop = function (G) { drop(G, 0, 0, 1, '#5b9ac4'); }; I.blood = function (G) { drop(G, 0, 0, 1, '#b3272c'); }; I.sweat = function (G) { drop(G, -18, 8, .72, '#6fa9cf'); drop(G, 16, -14, .52, '#6fa9cf'); drop(G, 22, 26, .4, '#6fa9cf'); };
  function water(G, y, h2) { var d = 'M-48,' + y + ' C-38,' + (y - 6) + ' -30,' + (y - 6) + ' -20,' + y + ' C-10,' + (y + 6) + ' -2,' + (y + 6) + ' 8,' + y + ' C18,' + (y - 6) + ' 28,' + (y - 6) + ' 48,' + y; S('path', { d: d + ' V' + h2 + ' H-48 Z', fill: '#5a97bf', 'fill-opacity': .78, class: 'flat' }, G); l(G, d, 2.4, '#bfe0f2'); }
  I.water = function (G) { water(G, -16, 34); l(G, 'M-40,0 q8,-5 16,0 t16,0 M4,8 q8,-5 16,0 t16,0 M-34,22 q8,-5 16,0 t16,0', 1.8, '#cfe8f5', .85); [[-20, 10, 20, .3], [24, 22, -60, .3], [22, -4, 100, .26]].forEach(function (p) { I.cerc(sub(G, 'translate(' + p[0] + ',' + p[1] + ') rotate(' + p[2] + ') scale(' + p[3] + ')')); }); };
  I.drown = function (G) { var M = A.flesh(sub(G, 'translate(4,-14) scale(.78)'), 4); S('path', { d: 'M-10,50 C-10,38 -12,28 -20,16 C-26,6 -18,2 -13,8 L-7,14 L-10,-14 C-10,-21 -2,-22 -1,-15 L1,0 L2,-22 C2,-29 10,-29 10,-22 L10,1 L14,-16 C16,-22 23,-20 22,-14 L18,8 L23,0 C27,-5 32,-1 30,4 L22,24 C18,34 16,42 16,50 Z' }, M); water(G, 14, 44); l(G, 'M-16,12 q-8,-5 -4,-12 M28,10 q8,-5 5,-12', 2.4, '#9fcbe4'); l(G, 'M-40,28 q8,-5 16,0 t16,0 M4,34 q8,-5 16,0 t16,0', 1.8, '#cfe8f5', .85); };
  I.snow = function (G) { var i; for (i = 0; i < 6; i++) { var R = sub(G, 'rotate(' + i * 60 + ')'); l(R, 'M0,0 V-44 M0,-20 L-9,-29 M0,-20 L9,-29 M0,-32 L-7,-39 M0,-32 L7,-39', 6, mx('#3f6f92', 70, 'var(--stage-a)')); } for (i = 0; i < 6; i++) l(sub(G, 'rotate(' + i * 60 + ')'), 'M0,0 V-44 M0,-20 L-9,-29 M0,-20 L9,-29 M0,-32 L-7,-39 M0,-32 L7,-39', 3.2, '#bfe0f2'); };
  I.bolt = function (G) { b(G, '#e2ac38', 'M10,-46 L-27,6 H-5 L-14,46 L27,-10 H4 Z', 4); };
  I.flame = function (G) { b(G, '#d4602c', 'M3,-47 C12,-30 32,-18 31,10 C31,32 15,44 0,44 C-17,44 -31,32 -30,11 C-29,-2 -19,-9 -16,-21 C-11,-15 -8,-10 -7,-4 C1,-14 6,-28 3,-47 Z', 4.6); b(G, '#f0bb4c', 'M2,-6 C9,6 18,13 17,26 C16,37 7,42 0,42 C-9,42 -17,36 -16,25 C-14,13 -4,9 2,-6 Z', 3); };
  I.moon = function (G) { b(G, '#dcc07a', 'M14,-40 C-14,-38 -34,-18 -32,8 C-30,32 -6,46 20,38 C0,32 -12,18 -11,-2 C-10,-20 2,-32 14,-40 Z', 4.4); dot(G, -20, 6, 2.6, '#a98c4a', { 'fill-opacity': .5 }); dot(G, -14, 24, 3.2, '#a98c4a', { 'fill-opacity': .5 }); };
  I.mist = function (G) { var R = 11, i; for (i = 0; i < 26; i++) { R = (R * 131 + 57) % 1009; var x = -44 + (R % 89), y = -24 + (R * 7 % 50), q = 1.6 + (R % 7) * .55; dot(G, x, y, q, i % 5 ? '#9fc0cf' : '#c65a50', { 'fill-opacity': .85 }); } l(G, 'M-46,34 C-24,26 -6,42 16,34 C28,30 36,32 46,36 M-40,-36 C-20,-44 0,-30 20,-37 C30,-40 38,-38 44,-35', 2.2, FREE, .6); };

  /* ---------- 器具 ---------- */
  I.syringe = function (G) { var R = sub(G, 'rotate(-45)'); l(R, 'M34,0 H50', 2, '#aab6be'); b(R, '#c9d2d6', ['M28,-4 L35,-1.5 V1.5 L28,4 Z', rr(-48, -9, 5, 18, 1.5), rr(-44, -2.4, 18, 4.8, 1)], 1.6); glass(R, rr(-26, -9, 54, 18, 3)); S('path', { d: rr(-10, -7.4, 37, 14.8, 2), fill: '#d8925a', 'fill-opacity': .85 }, R); b(R, '#4a4542', rr(-15, -7.6, 6, 15.2, 1.5), 1.4); b(R, '#c9d2d6', rr(-29, -13, 4, 26, 1.5), 1.4); l(R, 'M-4,-9 v5 M4,-9 v7 M12,-9 v5 M20,-9 v7', 1.4, '#2f3a40', .8); };
  I.tap = function (G) { S('path', { d: 'M12,2 C10,18 15,30 11,46 H25 C22,32 27,18 24,2 Z', fill: '#6fb0da', 'fill-opacity': .85, class: 'flat' }, G); l(G, 'M16,6 C15,20 18,30 16,42', 2, '#e2f2fb', .9); b(G, '#a9b4bb', ['M-46,-22 H4 C18,-22 27,-14 27,-1 V4 H9 V0 C9,-4 7,-6 3,-6 H-46 Z', rr(-23, -36, 8, 15, 1.5), rr(-36, -43, 34, 8, 4)], 3.4); so(G, 'M-42,-18 H4 C14,-18 21,-12 22,-4', '#fff', 2.6, .5, 1.2); b(G, '#8b969d', rr(-50, -26, 6, 24, 1.5), 1.6); l(G, 'M4,47 l-5,-4 M32,47 l5,-4 M18,48 v-1', 2, '#8fc3e4'); };
  I.bottle = function (G) { b(G, '#7d4520', 'M-11,-26 C-22,-20 -25,-14 -25,-6 V38 C-25,43 -22,45 -18,45 H18 C22,45 25,43 25,38 V-6 C25,-14 22,-20 11,-26 Z', 4.6); b(G, '#e9e4d8', [rr(-13, -46, 26, 15, 2.5), rr(-10, -32, 20, 7, 1)], 2.2); l(G, 'M-8,-44 V-33 M-3,-44 V-33 M3,-44 V-33 M8,-44 V-33', 1.2, '#a79f8f', .8); S('path', { d: rr(-19, -2, 38, 32, 2), fill: '#efe6d0' }, G); l(G, 'M-13,7 H13 M-13,14 H13 M-13,21 H4', 2.2, '#8a5a34', .8); so(G, 'M-20,-8 V34', '#fff', 3, .35, 1.4); };
  I.cal = function (G) { b(G, '#f0ebdf', rr(-37, -34, 74, 76, 5), 3.6); S('path', { d: 'M-37,-16 V-29 Q-37,-34 -32,-34 H32 Q37,-34 37,-29 V-16 Z', fill: '#b8473c' }, G); l(G, 'M-20,-42 V-27 M20,-42 V-27', 5, '#5a5048'); var i, j; for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) S('path', { d: rr(-30 + i * 12.6, -9 + j * 12.2, 9.4, 8.6, 1.5), fill: [0, 3, 7, 14].indexOf(i + j * 5) >= 0 ? '#b8473c' : '#cfc6b4' }, G); };
  I.lens = function (G) { l(G, 'M12,14 L38,42', 12, '#3f2a1c'); l(G, 'M14,16 L37,41', 8, '#8a5f38'); dot(G, -8, -9, 27, '#cfe2ea', { 'fill-opacity': .3 }); dot(G, -8, -9, 27, 'none', { stroke: '#4e585e', 'stroke-width': 8.4 }); dot(G, -8, -9, 27, 'none', { stroke: '#aeb9bf', 'stroke-width': 5.2 }); l(G, 'M-25,-14 C-23,-23 -17,-28 -8,-28', 3, '#fff', .8); };
  I.pill = function (G) { var R = sub(G, 'translate(-4,-6) rotate(-38)'); b(R, '#c4493e', 'M0,-14 H-22 C-41,-14 -41,14 -22,14 H0 Z', 3.4); b(R, '#eee4cf', 'M0,-14 H22 C41,-14 41,14 22,14 H0 Z', 3.4); so(R, 'M-24,-7 H24', '#fff', 3.6, .55, 1.4); b(G, '#ece7da', A.ell(25, 28, 16, 12), 3); l(G, 'M12,31 L37,24', 1.8, '#9c937f', .8); };
  I.cut = function (G) { var R = sub(G, 'rotate(-40)'), c = '#b4bfc5'; [1, -1].forEach(function (s2) { var H = sub(R, 'scale(1,' + s2 + ')'); b(H, s2 > 0 ? c : mx(c, 82, DK), 'M-8,-4 C2,-5 30,-9 46,-9 C48,-8 47,-5 45,-4 C28,0 8,5 -4,6 Z', 2); l(H, 'M-4,3 C-12,4 -18,8 -25,11', 7, '#4e585e'); l(H, 'M-4,3 C-12,4 -18,8 -25,11', 4.6, c); S('ellipse', { cx: -36, cy: 15, rx: 11, ry: 8.4, fill: 'none', stroke: '#4e585e', 'stroke-width': 7 }, H); S('ellipse', { cx: -36, cy: 15, rx: 11, ry: 8.4, fill: 'none', stroke: c, 'stroke-width': 4.6 }, H); }); dot(R, -1, 0, 3.2, '#5e686e'); };
  I.shield = function (G) { var d = 'M0,-44 C12,-36 26,-33 38,-33 C40,0 28,30 0,46 C-28,30 -40,0 -38,-33 C-26,-33 -12,-36 0,-44 Z'; b(G, '#5d84a3', d, 4.6); S('path', { d: 'M0,-36 C10,-30 21,-27 31,-26.5 C32,0 22,24 0,37 Z', fill: '#fff', 'fill-opacity': .16 }, G); S('path', { d: 'M-6,-20 H6 V-6 H20 V6 H6 V20 H-6 V6 H-20 V-6 H-6 Z', fill: '#f1ece0', stroke: '#2f4a5e', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, G); };
  I.ambu = function (G) { b(G, '#ece5d6', 'M-48,-26 H12 C15,-26 15,-24 15,-22 H24 C30,-22 34,-18 37,-11 L42,1 C48,3 50,6 50,12 V24 H-48 Z', 4); S('path', { d: 'M-48,9 H48.5 C49.5,11 50,13 50,16 H-48 Z', fill: '#c4433a' }, G); S('path', { d: 'M20,-15 H25 C28,-15 30,-13 32,-9 L36,1 H20 Z', fill: '#5d7f94', stroke: '#2f3f49', 'stroke-width': 1.2 }, G); S('path', { d: 'M-22,-18 H-14 V-11 H-7 V-3 H-14 V4 H-22 V-3 H-29 V-11 H-22 Z', fill: '#c4433a' }, G); b(G, '#d8503f', rr(-6, -33, 12, 7, 2), 1.4); [-26, 28].forEach(function (x) { dot(G, x, 25, 10.4, '#26211f'); dot(G, x, 25, 5, '#b7bfc3'); dot(G, x, 25, 1.6, '#26211f'); }); };
  I.hosp = function (G) { b(G, '#cfc6b4', 'M-46,-10 H46 V44 H-46 Z', 3); b(G, '#e4dccb', 'M-18,-42 H18 V44 H-18 Z', 3); b(G, '#8a7d6b', ['M-49,-15 H-18 V-9 H-49 Z', 'M18,-15 H49 V-9 H18 Z', 'M-21,-46 H21 V-40 H-21 Z'], 1.4); S('path', { d: 'M-4,-34 H4 V-27 H11 V-19 H4 V-12 H-4 V-19 H-11 V-27 H-4 Z', fill: '#c4433a' }, G); var i, j; for (i = 0; i < 2; i++) for (j = 0; j < 3; j++) [-1, 1].forEach(function (s2) { S('path', { d: rr(s2 * (26 + i * 12) - 3.6, 0 + j * 14, 7.2, 8.4, .8), fill: '#5d7f94' }, G); }); S('path', { d: rr(-8, 22, 16, 22, 1), fill: '#5a4a3c' }, G); l(G, 'M0,23 V44', 1.4, '#e4dccb', .7); for (i = 0; i < 2; i++) S('path', { d: rr(-10 + i * 12, -3, 8, 9, .8), fill: '#5d7f94' }, G); };
  I.mon = function (G) { b(G, '#a9b0b2', [rr(-46, -36, 92, 62, 6), 'M-10,26 H10 L14,40 H-14 Z', rr(-26, 38, 52, 6, 3)], 3.6); S('path', { d: rr(-39, -29, 78, 48, 3), fill: '#10191c' }, G); l(G, 'M-37,-8 H-22 L-18,-12 L-14,-8 L-10,-24 L-5,6 L-1,-8 H10 L14,-12 L18,-8 L22,-24 L27,6 L31,-8 H37', 2.4, '#5fd38a'); l(G, 'M-37,11 C-31,4 -27,4 -23,11 C-17,4 -13,4 -9,11 C-3,4 1,4 5,11 C11,4 15,4 19,11 C25,4 29,4 33,11', 1.8, '#6fb7e8'); };
  I.gaugeP = function (G) { b(G, '#a9b4bb', A.ell(0, -4, 40, 40), 4); dot(G, 0, -4, 32, '#f0ebdf'); var d = '', i; for (i = 0; i <= 8; i++) { var a = (150 + i * 30) / 57.3; d += 'M' + A.f(27 * Math.cos(a)) + ',' + A.f(-4 + 27 * Math.sin(a)) + ' L' + A.f(22 * Math.cos(a)) + ',' + A.f(-4 + 22 * Math.sin(a)) + ' '; } l(G, d, 2, '#4a423a'); S('path', { d: 'M24.2,-18 A28,28 0 0 1 24.2,10', fill: 'none', stroke: '#c4433a', 'stroke-width': 4.4 }, G); l(G, 'M0,-4 L-17,-15', 3, '#26211f'); dot(G, 0, -4, 3.6, '#26211f'); l(G, 'M18,30 C12,36 4,38 -4,37 M-4,37 l6,-5 M-4,37 l7,3', 2.6, '#3f8a5c'); };
  I.shirt = function (G) { b(G, '#6b86a6', 'M-17,-38 C-9,-28 9,-28 17,-38 L46,-24 L36,0 L24,-6 V42 H-24 V-6 L-36,0 L-46,-24 Z', 4.6); l(G, 'M-24,-6 C-20,-12 -18,-20 -19,-28 M24,-6 C20,-12 18,-20 19,-28 M-14,6 C-10,18 -12,30 -16,38 M10,-6 C14,8 12,24 16,38', 1.6, '#33475e', .55); so(G, 'M-8,-16 C-2,0 -4,20 0,34', '#cfe2f2', 5, .4, 2.6); [[-12, 12], [8, 2], [2, 24], [14, 18]].forEach(function (p) { drop(G, p[0], p[1], .1, '#8fc3e4'); }); };
  I.gauze = function (G) { var R = sub(G, 'rotate(-32)'); b(R, '#d9b48c', rr(-48, -17, 96, 34, 15), 3.6); b(R, '#f0ebdf', rr(-19, -17, 38, 34, 2), 2); var d = '', i; for (i = -14; i <= 14; i += 7) d += 'M' + i + ',-15 V15 '; for (i = -10; i <= 10; i += 5) d += 'M-17,' + i + ' H17 '; l(R, d, .9, '#b7ad98', .8); [-40, -33, -26, 26, 33, 40].forEach(function (x) { dot(R, x, -6, 1.5, '#8f6a45'); dot(R, x, 6, 1.5, '#8f6a45'); }); };
  I.gram = function (G) { glass(G, 'M-15,-44 V34 H15 V-44'); S('path', { d: 'M-13.5,-4 H13.5 V33 H-13.5 Z', fill: '#a8242a', class: 'flat' }, G); S('ellipse', { cx: 0, cy: -4, rx: 13.5, ry: 3.2, fill: '#cf5a55' }, G); l(G, 'M-15,-32 h9 M-15,-24 h6 M-15,-16 h9 M-15,-8 h6 M-15,0 h9 M-15,8 h6 M-15,16 h9 M-15,24 h6', 1.8, '#f0ebdf', .9); b(G, '#a9b4bb', rr(-26, 34, 52, 9, 3), 2.2); l(G, 'M-15,-44 L-21,-47', 2.4, '#b9c9d2'); };
  I.fall = function (G) { l(G, 'M-40,-40 V36 H44', 3.4, FREE); l(G, 'M-40,-20 h-5 M-40,0 h-5 M-40,20 h-5 M-20,36 v5 M4,36 v5 M28,36 v5', 2, FREE); l(G, 'M-34,-30 L-16,-20 L4,-2 L22,8 L38,24', 4.4, '#c4433a'); [[-34, -30], [-16, -20], [4, -2], [22, 8]].forEach(function (p) { dot(G, p[0], p[1], 4.2, '#c4433a', { stroke: 'var(--stage-a)', 'stroke-width': 1.6 }); }); S('path', { d: 'M43,30 L30,24 L38,15 Z', fill: '#c4433a' }, G); };
  I.knife = function (G) { var R = sub(G, 'rotate(-42)'); b(R, '#c3ccd1', 'M-6,-9 H34 C46,-8 50,0 52,8 C36,11 14,11 -6,9 Z', 3); so(R, 'M0,-4 H34', '#fff', 2, .6, .8); b(R, '#5d3d28', 'M-6,-8 H-42 C-50,-8 -52,6 -46,9 C-42,11 -38,8 -32,8 C-24,8 -20,10 -6,9 Z', 3); b(R, '#8b969d', rr(-9, -13, 5, 26, 2), 1.6); [-18, -28, -38].forEach(function (x) { dot(R, x, 0, 1.9, '#d9c39c'); }); };
  I.hole = function (G) { var F = A.flesh(G, 4.4); S('path', { d: rr(-46, -38, 92, 76, 14) }, F); var d = 'M-22,-16 L-10,-22 L-2,-16 L10,-24 L20,-14 L30,-12 L24,0 L30,10 L18,14 L10,24 L-4,17 L-14,22 L-20,10 L-31,4 L-25,-6 Z'; S('path', { d: d, fill: '#4a0f12', stroke: '#c8584e', 'stroke-width': 5, 'stroke-linejoin': 'round' }, G); var Q = clip(G, d); b(Q, '#d48f88', 'M-30,30 C-20,6 10,2 34,12 V34 H-30 Z', 3); l(Q, 'M-40,-9 C-20,-14 -12,-14 -8,-13 M40,-8 C28,-10 20,-11 14,-11 M-40,7 C-28,3 -20,3 -14,4 M40,8 C30,4 24,4 18,5', 7, '#6d6048'); l(Q, 'M-40,-9 C-20,-14 -12,-14 -8,-13 M40,-8 C28,-10 20,-11 14,-11 M-40,7 C-28,3 -20,3 -14,4 M40,8 C30,4 24,4 18,5', 4.8, '#e9dcc0'); };
  I.nail = function (G) { var R = sub(G, 'rotate(38)'); b(R, '#a4afb6', ['M-14,-46 H14 C17,-46 17,-38 14,-38 H5 V28 L0,46 L-5,28 V-38 H-14 C-17,-38 -17,-46 -14,-46 Z'], 3); l(R, 'M-5,-26 L5,-22 M-5,-18 L5,-14 M-5,-10 L5,-6 M-5,-2 L5,2 M-5,6 L5,10 M-5,14 L5,18', 1.6, '#4e585e', .8); so(R, 'M-2,-34 V26', '#fff', 1.8, .6, .6); };
  I.drum = function (G) { l(G, 'M-14,12 L-36,34', 12, '#8a7d62'); l(G, 'M-14,12 L-36,34', 8.4, '#ece0c4'); b(G, '#ece0c4', [A.ell(-41, 32, 6.5, 6), A.ell(-34, 40, 6.5, 6)], 2); b(G, '#a9622e', 'M-7,-34 C14,-48 44,-34 43,-6 C42,14 20,24 -4,20 C-16,18 -24,10 -25,0 C-26,-14 -20,-26 -7,-34 Z', 5.4); so(G, 'M2,-28 C14,-34 28,-28 32,-16', '#f3c98a', 5, .6, 2.4); l(G, 'M-12,-6 q4,3 8,1 M6,6 q4,3 8,1 M18,-8 q4,3 8,1', 1.6, '#5e2f12', .6); };
  I.bowl = function (G) { l(G, 'M22,-8 L44,-36', 5, '#6d787f'); l(G, 'M22,-8 L44,-36', 2.8, '#c3ccd1'); S('ellipse', { cx: 0, cy: -4, rx: 44, ry: 11, fill: '#5d7487' }, G); S('ellipse', { cx: 0, cy: -3, rx: 39, ry: 8.5, fill: '#f0e4c8' }, G); b(G, '#7c95a9', 'M-44,-4 C-30,8 30,8 44,-4 C43,18 28,33 12,35 V40 H-12 V35 C-28,33 -43,18 -44,-4 Z', 4.4); l(G, 'M-38,8 C-20,18 20,18 38,8', 2, '#dfe8ee', .5); l(G, 'M-16,-20 C-20,-26 -12,-30 -16,-38 M0,-20 C-4,-26 4,-30 0,-38', 2.4, FREE, .6); [[-14, -4], [6, -6], [16, -1], [-24, -2]].forEach(function (p) { dot(G, p[0], p[1], 2, '#cfb88a'); }); };
  I.milk = function (G) { glass(G, rr(-17, -16, 34, 60, 6)); S('path', { d: 'M-14.5,2 H14.5 V37 Q14.5,41.5 10,41.5 H-10 Q-14.5,41.5 -14.5,37 Z', fill: '#f5f0e4', class: 'flat' }, G); l(G, 'M17,-6 h-8 M17,4 h-6 M17,14 h-8 M17,24 h-6 M17,34 h-8', 1.6, '#5d7487', .8); b(G, '#d28f3f', rr(-19, -25, 38, 10, 2.5), 2.2); b(G, '#e2b98c', 'M-13,-25 C-13,-33 -5,-33 -5,-38 C-6,-47 6,-47 5,-38 C5,-33 13,-33 13,-25 Z', 2.4); };
  I.glass = function (G) { S('path', { d: 'M-20,-14 L-15,39 H15 L20,-14 Z', fill: '#7fb6d9', 'fill-opacity': .75, class: 'flat' }, G); S('ellipse', { cx: 0, cy: -14, rx: 20, ry: 4.4, fill: '#b9dcf0' }, G); glass(G, 'M-24,-42 L-17,42 H17 L24,-42 Z'); S('ellipse', { cx: 0, cy: -42, rx: 24, ry: 5, fill: 'none', stroke: '#b9c9d2', 'stroke-width': 2 }, G); l(G, 'M-15,-30 L-11,28', 3, '#fff', .55); };
  I.car = function (G) { b(G, '#9a5a48', 'M-48,12 C-49,0 -42,-5 -32,-7 C-24,-20 -14,-25 2,-25 C17,-25 24,-19 32,-7 C44,-5 49,2 49,13 V21 H-48 Z', 4.4); S('path', { d: 'M-24,-7 C-19,-16 -12,-19 -3,-19 V-7 Z M2,-19 C13,-19 18,-15 24,-7 H2 Z', fill: '#8fb0c0', stroke: '#3a2a24', 'stroke-width': 1.4 }, G); [-27, 28].forEach(function (x) { dot(G, x, 21, 10.5, '#26211f'); dot(G, x, 21, 5, '#b7bfc3'); }); l(G, 'M-46,34 q6,-6 12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0', 2.2, FREE, .7); l(G, 'M0,-6 V14', 1.2, '#5a2f22', .6); };
  I.nosmk = function (G) { b(G, '#efe9dc', rr(-28, -2, 40, 10, 1), 2); b(G, '#c98a45', rr(12, -2, 16, 10, 1), 2); S('path', { d: rr(-32, -2, 5, 10, 1), fill: '#c4433a' }, G); l(G, 'M-30,-8 C-36,-16 -26,-20 -31,-28 M-22,-8 C-27,-14 -18,-18 -22,-25', 2.2, FREE, .6); dot(G, 0, 0, 40, 'none', { stroke: '#7d221c', 'stroke-width': 8.4 }); dot(G, 0, 0, 40, 'none', { stroke: '#c4433a', 'stroke-width': 6 }); l(G, 'M-28,-28 L28,28', 6, '#c4433a'); };
  I.plug = function (G) { b(G, '#e9e2d2', 'M-30,-24 V26 C-30,40 30,40 30,26 V-24 Z', 4.4); b(G, '#f4efe4', A.ell(0, -24, 30, 12.5), 2.4); l(G, 'M0,-24 C5,-27 9,-23 4,-21 C-4,-18 -13,-21 -11,-26 C-8,-32 12,-32 18,-26 C22,-20 10,-15 -4,-16 C-16,-17 -22,-22 -20,-27', 1.6, '#a79f8f'); var d = '', i; for (i = -24; i <= 24; i += 8) d += 'M' + i + ',-12 V34 '; l(G, d + 'M-30,-6 C-14,4 14,4 30,-6 M-30,6 C-14,16 14,16 30,6 M-30,18 C-14,28 14,28 30,18', .9, '#b7ad98', .8); };
  I.wc = function (G) { b(G, '#d9d3c5', rr(-38, -40, 22, 44, 3), 3); b(G, '#ece7da', 'M-28,2 H38 C40,18 28,28 16,30 L20,46 H-14 L-12,30 C-22,24 -28,14 -28,2 Z', 4.4); b(G, '#f6f2e8', rr(-30, -4, 72, 8, 4), 2.2); l(G, 'M-33,-32 h7', 3, '#8b969d'); so(G, 'M-18,10 C-14,18 -8,22 0,24', '#8b8372', 5, .4, 2.6); };

  /* ---------- 表情符号 → 插图 ---------- */
  var M = { '🫁': 'lungs', '🧍': 'stand', '🐌': 'snail', '🦟': 'mosq', '🐀': 'rat', '🫀': 'heart', '❤️': 'heart', '❤': 'sex', '🥚': 'ovum', '🐖': 'pig', '🧠': 'brain', '🦴': 'bone', '💧': 'drop', '🧒': 'child', '💉': 'syringe', '🤒': 'fever', '🚿': 'tap', '🔍': 'lens', '⚡': 'bolt', '💊': 'pill', '✂️': 'cut', '✂': 'cut', '🐕': 'dog', '👁': 'eye', '👂': 'ear', '🛡️': 'shield', '🚑': 'ambu', '😷': 'cough', '🫘': 'kidney', '🩸': 'blood', '🍽️': 'gut', '🖐': 'palm', '🤱': 'nurse', '🙂': 'asym', '🚶': 'walk', '🧑‍🌾': 'wade', '🕊️': 'pigeon', '🐈': 'cat', '🦀': 'crab', '🐟': 'fish', '🥩': 'meat', '🐑': 'sheep', '🐔': 'chicken', '🧴': 'bottle', '📅': 'cal', '👴': 'elder', '👶': 'babe', '🔥': 'flame', '🏥': 'hosp', '💨': 'mist', '🌊': 'drown', '❄️': 'snow', '🗣': 'speak', '💢': 'gut', '🦵': 'leg', '💤': 'syringe', '📟': 'mon', '🎯': 'gaugeP', '🌙': 'moon', '👕': 'shirt', '🩹': 'gauze', '💓': 'pulse', '🧪': 'gram', '📉': 'fall', '🔪': 'knife', '🕳️': 'hole', '🔩': 'nail', '🍗': 'drum', '🥣': 'bowl', '🍼': 'milk', '👩': 'woman', '🚗': 'car', '🚭': 'nosmk', '🧻': 'plug', '🤧': 'sneeze', '😵': 'delir', '💦': 'sweat', '🤮': 'vomit', '🚽': 'wc', '🤝': 'care' };
  A.capsule = function (g, x, y, w) { var G = S('g', { transform: 'translate(' + x + ',' + y + ') rotate(-35) scale(' + (w / 40).toFixed(3) + ')', class: 'flat' }, S('g', null, g)); S('path', { d: 'M0,-9 H-11 C-24,-9 -24,9 -11,9 H0 Z', fill: '#c4493e' }, G); S('path', { d: 'M0,-9 H11 C24,-9 24,9 11,9 H0 Z', fill: '#efe5d0' }, G); S('path', { d: 'M-12,-5 H12', fill: 'none', stroke: '#fff', 'stroke-width': 2.4, 'stroke-opacity': .55, 'stroke-linecap': 'round' }, G); S('path', { d: 'M-11,-9 H11 C24,-9 24,9 11,9 H-11 C-24,9 -24,-9 -11,-9 Z M0,-9 V9', fill: 'none', stroke: '#4a2a20', 'stroke-width': 1.3 }, G); return G.parentNode; };
  // 返回外层 g：页面照旧可以改它的 opacity、transform
  A.icon = function (g, x, y, key, size) { var f = I[key] || I[M[key]]; if (!f) return null; var G = S('g', { class: 'icon flat' }, g); f(S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + ((size || 28) * .0125).toFixed(4) + ')' }, G)); return G; };
})();
