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
      var d = tw.to - tw.cur, step = dt / tw.ms;
      if (Math.abs(d) <= step) { tw.cur = tw.to; tweens.delete(el); } else tw.cur += (d > 0 ? 1 : -1) * step;
      el.setAttribute(tw.attr, tw.cur.toFixed(3));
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
  // 淡入淡出：暂停时立即生效
  function fade(el, to, ms, attr) {
    if (!el) return;
    attr = attr || 'opacity';
    if (!clock.playing || ms === 0) { tweens.delete(el); el.setAttribute(attr, to); return; }
    var tw = tweens.get(el);
    var cur = tw ? tw.cur : parseFloat(el.getAttribute(attr));
    if (isNaN(cur)) cur = 1;
    if (Math.abs(cur - to) < 1e-3) { tweens.delete(el); el.setAttribute(attr, to); return; }
    tweens.set(el, { cur: cur, to: to, ms: ms || 300, attr: attr });
  }
  function settle() { tweens.forEach(function (tw, el) { el.setAttribute(tw.attr, tw.to); }); tweens.clear(); }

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
  function mount(c) {
    cfg = c; if (c.quiz) c.quiz = c.quiz.map(mixOpts);
    c.items.forEach(function (it) { byId[it.id] = it; });
    window.__items = c.items.map(function (it) { return { id: it.id, name: it.name, group: it.group || '', cap: it.cap || '', tourMs: it.tourMs || c.tourMs || 9000 }; });
    window.__meta = { title: c.title, sub: c.sub || '', tableName: c.tableName || '', quiz: c.quiz || [] };
    var app = document.getElementById('app');
    app.innerHTML = '';
    var hd = E('header', { class: 'top' }, app);
    E('h1', null, hd, esc(c.title) + (c.sub ? '<small>' + esc(c.sub) + '</small>' : ''));
    E('a', { class: 'home', href: './' }, hd, '全部图解');
    var lay = E('div', { class: 'layout' }, app);
    var card = E('section', { class: 'card stagecard' }, lay);
    var nav = E('nav', { class: 'chips', 'aria-label': '内容列表' }, card);
    var lastGroup = null;
    c.items.forEach(function (it) {
      if (it.group && it.group !== lastGroup) { E('span', { class: 'g' }, nav, esc(it.group)); lastGroup = it.group; }
      var b = E('button', { class: 'chip', 'data-id': it.id, type: 'button' }, nav, esc(it.short || it.name));
      b.addEventListener('click', function () { go(it.id); });
      chips.push(b);
    });
    var stage = E('div', { class: 'stage', id: 'stage' }, card);
    ui.shottitle = E('div', { class: 'shottitle' }, stage, esc(c.title));
    ui.full = E('a', { id: 'full', href: '#', target: '_blank', rel: 'noopener' }, stage, '完整版 ↗');
    ui.svg = S('svg', { class: 'main', viewBox: c.viewBox || '0 0 960 540', role: 'img', 'aria-label': c.title, preserveAspectRatio: 'xMidYMid meet' }, stage);
    ui.cap = E('div', { class: 'cap', 'aria-live': 'polite' }, card);
    ui.ctrl = E('div', { class: 'ctrl' }, card);
    ui.play = E('button', { type: 'button', title: '暂停/播放动画' }, ui.ctrl, '');
    ui.play.addEventListener('click', function () { setPlaying(!clock.playing); });
    ui.replay = E('button', { type: 'button', title: '从头播放' }, ui.ctrl, '↺ 重播');
    ui.replay.addEventListener('click', function () { replay(); });
    ui.extra = E('span', { style: 'display:contents' }, ui.ctrl);
    syncPlay();

    var panel = E('aside', { class: 'card panel' }, lay);
    var tabs = E('div', { class: 'tabs', role: 'tablist' }, panel);
    ui.panes = {};
    var tabDefs = [['info', '要点']];
    if (c.table) tabDefs.push(['table', c.tableName || '对照表']);
    if (c.quiz && c.quiz.length) tabDefs.push(['quiz', '自测（' + c.quiz.length + '题）']);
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

    if (c.init) c.init(ui.svg, api);
    var ids = c.items.map(function (i) { return i.id; });
    if (TOUR) {
      var tl = Q.get('tour');
      tourList = tl && tl !== '1' ? tl.split(',').filter(function (x) { return byId[x]; }) : (c.tour || ids);
      tourIdx = 0;
      select(tourList[0]);
    } else select(idFromHash() || c.defaultId || ids[0]);
    window.addEventListener('hashchange', function () { var id = idFromHash(); if (id && id !== cur) select(id); });
    subs.push(function (t) {
      if (!tourList) return;
      var it = byId[cur], dur = (it && it.tourMs) || cfg.tourMs || 9000;
      if (t > dur) { tourIdx = (tourIdx + 1) % tourList.length; select(tourList[tourIdx]); }
    });
  }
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
    var it = byId[id];
    var r = cfg.render(id, api) || {};
    ui.panes.info.innerHTML = r.html || '';
    ui.cap.innerHTML = '<b>' + esc(it.name) + '</b>' + (r.cap || it.cap ? '<span>' + esc(r.cap || it.cap) + '</span>' : '');
    ui.full.href = location.pathname + '#' + id;
    if (cfg.afterRender) cfg.afterRender(id, ui.panes.info);
    document.title = it.name + ' · ' + cfg.title;
  }
  function replay() { settle(); clock.t = 0; if (cfg.onReplay) cfg.onReplay(cur); else select(cur); if (!clock.playing) setPlaying(true); }
  function setPlaying(p) { clock.playing = p; if (!p) settle(); syncPlay(); }
  function syncPlay() { if (ui.play) ui.play.textContent = clock.playing ? '❚❚ 暂停' : '▶ 播放'; }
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
      E('p', { class: 'qt' }, box, esc(q.q));
      var opts = E('div', { class: 'opts' }, box);
      var answered = false;
      q.o.forEach(function (o, oi) {
        var b = E('button', { type: 'button' }, opts, String.fromCharCode(65 + oi) + '. ' + esc(o));
        b.addEventListener('click', function () {
          if (answered) return;
          answered = true; done++;
          if (oi === q.a) right++;
          [].forEach.call(opts.children, function (bb, bi) { bb.disabled = true; if (bi === q.a) bb.classList.add('ok'); else if (bi === oi) bb.classList.add('no'); });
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
    setPlaying: setPlaying, showTab: showTab,
    addControl: function (html, attrs) { var b = E('button', Object.assign({ type: 'button' }, attrs || {}), ui.extra, html); return b; },
    addCtrlLabel: function (text) { return E('span', { class: 'lbl' }, ui.extra, esc(text)); },
    addSep: function () { return E('span', { class: 'sep' }, ui.extra); },
    clearControls: function () { ui.extra.innerHTML = ''; }
  };
  api.mount = mount;
  window.Shell = api;
})();
