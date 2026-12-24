/* 原题陷阱速刷 · 共用引擎：左侧题卡（可点选作答）、右侧陷阱拆解与图解、作答记录；附常用绘图小件
   题目数据：{ id, name, short, group, kind:'orig'|'recall'|'err'|'adapt', src, q, o:[...], a, neg, tm,
              why, traps:[[序号|[序号…]|'!', 文字], …], key, ref:[章节, 印刷页码], more, v:{q,o,a,why}, dh, draw(g, w, h, H) } */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var LET = 'ABCDEFGH';
  var AUTO = Sh.mode === 'shot' || Sh.tour;
  var KIND = { orig: ['var(--acc)', '原卷原题'], recall: ['var(--stt)', '回忆真题'], err: ['var(--cn)', '经典原题'], adapt: ['var(--sym)', '按考点改写'] };
  var REVEAL = 4200, TOUR_MS = 13000, PDF_OFFSET = 39;
  function tw(s) { return Sh.tw(s); }
  var cfg, items, byId = {}, L = {}, st = null, store = {}, KEY;

  function load() { try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { } }

  function mount(c) {
    cfg = c; items = c.items; KEY = 'sx-trap-' + c.key;
    items.forEach(function (it, i) { it.n = i + 1; byId[it.id] = it; mixItem(it); });
    load();
    var quiz = [];
    items.forEach(function (it) {
      quiz.push({ mixed: true, src: it.src || '原题', q: it.q, o: it.o, a: it.a, why: plain(it.why), id: it.id });
      if (it.v) quiz.push({ mixed: true, src: '变式', q: it.v.q, o: it.v.o, a: it.v.a, why: it.v.why, id: it.id });
    });
    Sh.mount({
      title: c.title, sub: c.sub, num: true, viewBox: '0 0 960 540', defaultId: items[0].id,
      items: items.map(function (it) { return { id: it.id, name: it.name, short: it.short, group: it.group, cap: '', tourMs: it.tourMs || TOUR_MS }; }),
      init: init, render: render, table: c.table, tableName: c.tableName, quiz: quiz, note: c.note
    });
  }
  // 自编题和选项补全的题把选项打乱；回忆原题保持原来的顺序
  function mixItem(it) {
    if (it.v) it.v = Sh.mixOpts(it.v);
    if (it.kind !== 'adapt' && !/补全/.test(it.src || '')) return;
    var p = Sh.mixOrder(it); if (!p) return; var f = function (i) { return p.indexOf(i); };
    it.o = p.map(function (i) { return it.o[i]; }); it.a = f(it.a);
    if (it.tm != null) it.tm = [].concat(it.tm).map(f);
    (it.traps || []).forEach(function (r) { if (r[0] !== '!') r[0] = Array.isArray(r[0]) ? r[0].map(f).sort() : f(r[0]); });
  }
  function plain(s) { return String(s || '').replace(/<[^>]+>/g, ''); }

  function init(svg) {
    var d = S('defs', null, svg);
    var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
    S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
    if (cfg.defs) cfg.defs(d);
    L.root = S('g', null, svg);
    Sh.onTick(tick);
    if (!AUTO) {
      L.bReveal = Sh.addControl('揭晓答案', { title: '不作答，直接看答案和陷阱拆解（回车键）' });
      L.bReveal.addEventListener('click', function () { if (st && !st.revealed) reveal(-1); });
      if (Sh.mode !== 'embed') { L.bPrev = Sh.addControl('← 上一题'); L.bPrev.addEventListener('click', function () { step(-1); }); }
      L.bNext = Sh.addControl('下一题 →'); L.bNext.addEventListener('click', function () { step(1); });
      if (Sh.mode !== 'embed') {
        Sh.addSep();
        L.score = Sh.addCtrlLabel('');
        L.bClear = Sh.addControl('清空记录', { title: '清空本页的作答记录' });
        L.bClear.addEventListener('click', function () { store = {}; save(); marks(); });
      }
      document.addEventListener('keydown', onKey);
    }
    marks();
  }
  function marks() {
    var ok = 0, no = 0;
    [].forEach.call(document.querySelectorAll('.chip'), function (b) { var r = store[b.getAttribute('data-id')]; b.classList.toggle('ok', r === 'ok'); b.classList.toggle('no', r === 'no'); });
    for (var k in store) { if (!byId[k]) continue; if (store[k] === 'ok') ok++; else if (store[k] === 'no') no++; }
    if (L.score) L.score.textContent = '已做 ' + (ok + no) + ' / ' + items.length + '，答对 ' + ok + (no ? '，答错 ' + no + '（红色标记）' : '');
  }
  function step(d) { var i = items.indexOf(st.it); Sh.go(items[(i + d + items.length) % items.length].id); }
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || !st) return;
    var tg = e.target && e.target.tagName;
    if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
    var k = (e.key || '').toLowerCase(), i = k.length === 1 ? 'abcdefgh'.indexOf(k) : -1;
    if (i >= 0 && i < st.it.o.length) { if (!st.revealed) { reveal(i); e.preventDefault(); } return; }
    if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
    else if (e.key === 'Enter' && tg !== 'BUTTON' && tg !== 'A' && !st.revealed) { reveal(-1); e.preventDefault(); }
  }

  /* ---------- 绘制 ---------- */
  function render(id) {
    var it = byId[id];
    L.root.innerHTML = '';
    st = { it: it, revealed: false, chosen: -1, rAt: 0, intro: [], opts: [], rows: [], dg: null, dtick: null, dStart: 0 };
    drawCard(it); drawRight(it);
    if (L.bReveal) L.bReveal.disabled = false;
    return { html: info(it), cap: AUTO ? '倒数 3 秒后揭晓答案' : '先作答，答完这里显示答案和题眼' };
  }
  function layout(it, fs, ofs) {
    var lh = Math.round(fs * 1.6), olh = Math.round(ofs * 1.45), stem = Sh.wrap(it.q + '（　）', 440 / fs), y0 = 54 + Math.round(fs * 1.55), y = y0 + (stem.length - 1) * lh + Math.round(fs * .9);
    var opts = it.o.map(function (o, i) { var lines = Sh.wrap(o, (isTrap(it, i) ? 362 : 392) / ofs), h = 14 + lines.length * olh, p = { y: y, h: h, lines: lines }; y += h; return p; });
    return { fs: fs, lh: lh, ofs: ofs, olh: olh, stem: stem, y0: y0, opts: opts, end: y };
  }
  function drawCard(it) {
    var g = S('g', null, L.root), kd = KIND[it.kind] || KIND.recall, src = it.src || kd[1];
    var tt = T(g, 26, 40, src, { 'font-size': 13, 'font-weight': 700 }); tt.style.fill = kd[0];
    T(g, 468, 40, '第 ' + it.n + ' / ' + items.length + ' 题', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' });
    S('path', { d: 'M26,51 H468 M504,51 H934', class: 'qrule', fill: 'none' }, g); S('path', { d: 'M486,28 V516', class: 'qsplit', fill: 'none' }, g);
    // 字号从大往小试，再把剩下的高度分给各个选项，版面不留大片空白
    var sizes = [[20.5, 18], [19.5, 17.5], [18.5, 17], [17.5, 16.5], [17, 16], [16.5, 15.5], [16, 15], [15.5, 14.5], [14.5, 13.5], [13.5, 12.5], [12.5, 12]], lay, END = 488;
    for (var k = 0; k < sizes.length; k++) { lay = layout(it, sizes[k][0], sizes[k][1]); if (lay.end <= END) break; }
    var ex = Math.max(0, Math.min(20, (END - lay.end) / (it.o.length + .6))); lay.opts.forEach(function (p, i) { p.y += ex * (i + .3); p.h += ex; });
    var sg = S('g', { opacity: 0 }, g); st.intro.push(sg);
    lay.stem.forEach(function (ln, i) { T(sg, 26, lay.y0 + i * lay.lh, ln, { 'font-size': lay.fs, class: 'qstem' }); });
    it.o.forEach(function (o, i) {
      var p = lay.opts[i], cy = p.y + p.h / 2 - (p.lines.length - 1) * lay.olh / 2;
      var og = S('g', { opacity: 0, class: AUTO ? 'opt' : 'opt live' }, g); st.intro.push(og);
      var r = S('rect', { x: 26, y: p.y, width: 442, height: p.h, class: 'oq', fill: 'var(--pan)', stroke: 'var(--line)', 'stroke-width': 1.2 }, og);
      S('path', { d: 'M26,' + p.y.toFixed(1) + ' H468' + (i === it.o.length - 1 ? ' M26,' + (p.y + p.h).toFixed(1) + ' H468' : ''), class: 'qline', fill: 'none' }, og);
      var bc = S('circle', { cx: 42, cy: cy, r: 11.5, fill: 'none', stroke: 'var(--mut)', 'stroke-width': 1.1 }, og);
      var bt = T(og, 42, cy + 4.6, LET[i], { 'font-size': 13, 'text-anchor': 'middle', 'font-weight': 700 });
      p.lines.forEach(function (ln, j) { T(og, 64, cy + lay.ofs * .36 + j * lay.olh, ln, { 'font-size': lay.ofs }); });
      var tag = null;
      if (isTrap(it, i)) { tag = T(og, 462, p.y + p.h / 2 + 4, '陷阱', { 'font-size': 12, 'text-anchor': 'end', 'font-weight': 700, opacity: 0, class: 'halo' }); tag.style.fill = 'var(--acc)'; }
      if (!AUTO) og.addEventListener('click', function () { if (!st.revealed) reveal(i); });
      st.opts.push({ g: og, r: r, bc: bc, bt: bt, tag: tag });
    });
    st.hint = T(g, 247, 514, AUTO ? '' : '点选项作答（也可按键盘 A–' + LET[it.o.length - 1] + '）', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut', opacity: 0 });
    st.intro.push(st.hint);
  }
  function isTrap(it, i) { return it.tm != null && [].concat(it.tm).indexOf(i) >= 0; }
  function rowsOf(it) {
    var out = [{ lab: LET[it.a], col: 'var(--ok)', t: plain(it.why) }];
    (it.traps || []).forEach(function (tr) {
      var x = tr[0], lab, col;
      if (x === '!') { lab = '!'; col = 'var(--bg2)'; }
      else {
        var a = [].concat(x);
        var run = a.length > 2 && a.every(function (v, j) { return j === 0 || v === a[j - 1] + 1; });
        lab = run ? LET[a[0]] + '–' + LET[a[a.length - 1]] : a.map(function (v) { return LET[v]; }).join('/');
        col = it.neg ? 'var(--stt)' : 'var(--acc)';
      }
      out.push({ lab: lab, col: col, t: tr[1] });
    });
    return out;
  }
  function drawRight(it) {
    var g = S('g', null, L.root), ph = S('g', null, g); st.ph = ph;
    if (AUTO) {
      S('circle', { cx: 719, cy: 236, r: 58, fill: 'none', stroke: 'var(--line)', 'stroke-width': 2 }, ph);
      st.ring = S('circle', { cx: 719, cy: 236, r: 58, fill: 'none', stroke: 'var(--brand)', 'stroke-width': 3.4, 'stroke-linecap': 'round', transform: 'rotate(-90 719 236)', 'stroke-dasharray': '389.6 389.6', 'stroke-dashoffset': 389.6 }, ph);
      st.cd = T(ph, 719, 254, '?', { 'font-size': 50, 'text-anchor': 'middle', class: 'ttl' });
      T(ph, 719, 336, '先自己想一想，再看陷阱拆解', { 'font-size': 16, 'text-anchor': 'middle', class: 't-mut' });
    } else {
      T(ph, 719, 262, '?', { 'font-size': 84, 'text-anchor': 'middle', class: 'ttl qmark' });
      T(ph, 719, 318, '先在左边作答', { 'font-size': 17, 'text-anchor': 'middle', 'font-weight': 700 });
      T(ph, 719, 344, '作答后这里显示陷阱拆解和图解', { 'font-size': 14, 'text-anchor': 'middle', class: 't-mut' });
    }
    var rc = S('g', null, g);
    var head = S('g', { opacity: 0 }, rc); st.rows.push(head);
    T(head, 504, 41, '陷阱拆解', { 'font-size': 17, class: 'ttl' });
    var lg = [['var(--ok)', '答案'], [it.neg ? 'var(--stt)' : 'var(--acc)', it.neg ? '正确表述' : '错误选项']], lx = 934;
    lg.reverse().forEach(function (a) { var t = T(head, lx, 40, a[1], { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' }); lx -= tw(a[1]) * 12 + 6; S('circle', { cx: lx - 4, cy: 36, r: 4, fill: a[0] }, head); lx -= 18; });
    var rows = rowsOf(it), dh = it.draw ? (it.dh || 250) : 0, lim = 516 - dh, fs, y, built;
    (it.draw ? [16.5, 16, 15.5, 15, 14.5, 14, 13.5, 13, 12.5, 12] : [18, 17.5, 17, 16.5, 16, 15.5, 15, 14.5, 14, 13.5, 13, 12.5, 12]).some(function (f) {
      fs = f; y = 62; built = rows.map(function (r) {
        var bw = Math.max(23, tw(r.lab) * 12.5 + 12), w = 932 - (504 + bw + 11), lines = Sh.wrap(r.t, w / f), lh = Math.round(f * 1.5);
        var o = { r: r, y: y, bw: bw, lines: lines, lh: lh, h: Math.max(26, lines.length * lh + 4) }; y += o.h + 6; return o;
      });
      return y + 2 <= lim;
    });
    var sp = Math.max(0, Math.min(it.draw ? 9 : 20, (lim - y - (it.draw ? 26 : 10)) / (built.length + .5)));
    built.forEach(function (b, i) {
      var rg = S('g', { opacity: 0 }, rc), by = b.y + sp * i, ty = by + 4 + fs * 1.02; st.rows.push(rg);
      if (i) S('path', { d: 'M504,' + (by - 3 - sp / 2).toFixed(1) + ' H934', class: 'qline', fill: 'none' }, rg);
      S('rect', { x: 504, y: ty - fs * .36 - 11, width: b.bw, height: 22, rx: 2.5, fill: b.r.col }, rg);
      T(rg, 504 + b.bw / 2, ty - fs * .36 + 4.4, b.r.lab, { 'font-size': 12.5, 'text-anchor': 'middle', 'font-weight': 700, fill: 'var(--on)' });
      b.lines.forEach(function (ln, j) { T(rg, 504 + b.bw + 11, ty + j * b.lh, ln, { 'font-size': fs }); });
    });
    y += sp * (built.length - 1);
    var room = lim - (y + 4), top = Math.max(y + 4, lim - Math.max(0, room) * .5), sc = Math.min(1, (516 - top) / (dh || 1)), dx = 508 + (422 - 422 * sc) / 2;
    st.dg = S('g', { opacity: 0, transform: 'translate(' + dx.toFixed(1) + ',' + top.toFixed(1) + ') scale(' + sc.toFixed(3) + ')' }, rc);
    if (it.draw) {
      var res = it.draw(st.dg, 422, dh, H) || {};
      st.dtick = res.tick || (res.els ? seqFn(res.els, res.gap || 380) : null);
    }
  }
  function seqFn(els, gap) { return function (t) { els.forEach(function (el, i) { if (!el.__on && t > i * gap) { el.__on = 1; Sh.fade(el, 1, 380); } }); }; }

  function reveal(choice) {
    if (!st || st.revealed) return;
    var it = st.it;
    st.revealed = true; st.chosen = choice; st.rAt = Sh.clock.t;
    Sh.settle();
    st.intro.forEach(function (el) { el.__on = 1; el.setAttribute('opacity', 1); });
    st.opts.forEach(function (o, i) {
      o.g.classList.remove('live');
      if (i === it.a) {
        o.r.setAttribute('fill', 'var(--okbg)'); o.r.setAttribute('stroke', 'var(--ok)'); o.r.setAttribute('stroke-width', 2.4);
        o.bc.setAttribute('fill', 'var(--ok)'); o.bc.setAttribute('stroke', 'var(--ok)'); o.bt.textContent = '✓'; o.bt.setAttribute('fill', 'var(--on)');
      } else if (i === choice) {
        o.r.setAttribute('fill', 'var(--nobg)'); o.r.setAttribute('stroke', 'var(--acc)'); o.r.setAttribute('stroke-width', 2.4);
        o.bc.setAttribute('fill', 'var(--acc)'); o.bc.setAttribute('stroke', 'var(--acc)'); o.bt.textContent = '✗'; o.bt.setAttribute('fill', 'var(--on)');
      } else Sh.fade(o.g, o.tag ? .85 : .5, 300);
      if (o.tag && i !== it.a) {
        if (i !== choice) { o.r.setAttribute('stroke', 'var(--acc)'); o.r.setAttribute('stroke-dasharray', '5 3'); o.r.setAttribute('stroke-width', 1.6); }
        Sh.fade(o.tag, 1, 300);
      }
    });
    st.hint.textContent = choice < 0 ? '正确答案：' + LET[it.a] : (choice === it.a ? '✓ 答对了' : '✗ 你选了 ' + LET[choice] + '，正确答案是 ' + LET[it.a]);
    st.hint.style.fill = choice >= 0 && choice !== it.a ? 'var(--acc)' : 'var(--ok)';
    st.hint.setAttribute('font-weight', 700);
    Sh.fade(st.ph, 0, 250);
    if (Sh.ui && Sh.ui.cap) Sh.ui.cap.innerHTML = '<b><i>题 ' + it.n + '</i>' + esc(it.name) + '：答案 ' + LET[it.a] + '</b><span>' + esc(it.key) + '</span>';
    if (choice >= 0 && !AUTO) { store[it.id] = choice === it.a ? 'ok' : 'no'; save(); marks(); }
    if (L.bReveal) L.bReveal.disabled = true;
    if (!AUTO) { var d = document.querySelector('.pane details'); if (d) d.open = true; }
    if (!Sh.clock.playing) { st.rows.forEach(function (r) { r.setAttribute('opacity', 1); }); st.dg.setAttribute('opacity', 1); st.dg.__on = 1; if (st.dtick) st.dtick(1e6); }
  }
  function tick(t) {
    if (!st) return;
    st.intro.forEach(function (el, i) { if (!el.__on && t > 60 + i * 130) { el.__on = 1; Sh.fade(el, 1, 330); } });
    if (AUTO && !st.revealed) {
      var left = REVEAL - t;
      if (left <= 3000 && left > 0) { st.ring.setAttribute('stroke-dashoffset', (389.6 * left / 3000).toFixed(1)); st.cd.textContent = Math.ceil(left / 1000); }
      if (t >= REVEAL) reveal(-1);
    }
    if (st.revealed) {
      var u = t - st.rAt;
      st.rows.forEach(function (el, i) { if (!el.__on && u > 120 + i * 300) { el.__on = 1; Sh.fade(el, 1, 330); } });
      var d0 = 120 + st.rows.length * 300;
      if (!st.dg.__on && u > d0) { st.dg.__on = 1; Sh.fade(st.dg, 1, 400); st.dStart = st.rAt + d0; }
      if (st.dg.__on && st.dtick) st.dtick(t - st.dStart);
    }
  }
  function info(it) {
    var kd = KIND[it.kind] || KIND.recall;
    var h = '<h2>' + esc(it.name) + '</h2><p class="en">' + esc(it.src || kd[1]) + '</p>';
    h += '<h3>题目</h3><p>' + esc(it.q) + '（　）</p><ul class="olist">' + it.o.map(function (o, i) { return '<li>' + LET[i] + '. ' + esc(o) + '</li>'; }).join('') + '</ul>';
    h += '<details><summary>答案与陷阱拆解</summary><p><b>答案：' + LET[it.a] + '. ' + esc(it.o[it.a]) + '</b></p><p>' + it.why + '</p>';
    var rows = rowsOf(it).slice(1);
    if (rows.length) h += '<ul>' + rows.map(function (r) { return '<li><b>' + esc(r.lab === '!' ? '注意' : r.lab) + '</b>：' + esc(r.t) + '</li>'; }).join('') + '</ul>';
    if (it.more) h += it.more;
    h += '<div class="box tip"><b class="t">题眼</b>' + esc(it.key) + '</div>';
    if (it.ref) h += '<p>教材：《外科学》第 10 版 ' + esc(it.ref[0]) + '，p' + it.ref[1] + '</p>';
    h += '</details>';
    if (it.v) h += '<h3>变式题</h3><p>' + esc(it.v.q) + '（　）</p><ul class="olist">' + it.v.o.map(function (o, i) { return '<li>' + LET[i] + '. ' + esc(o) + '</li>'; }).join('') + '</ul><details><summary>变式题答案</summary><p><b>' + LET[it.v.a] + '. ' + esc(it.v.o[it.v.a]) + '</b>——' + esc(it.v.why) + '</p></details>';
    return h;
  }

  /* ---------- 绘图小件（坐标都在图解框内：宽 422，高 dh） ---------- */
  var H = {
    tw: tw,
    lbl: function (g, x, y, s, o) {
      o = o || {};
      var t = T(g, x, y, s, { 'font-size': o.size || 13, 'text-anchor': o.anchor || 'start', 'font-weight': o.w || (o.bold === false ? 400 : 700) });
      if (o.color) t.style.fill = o.color;
      if (o.halo) t.setAttribute('class', 'halo');
      return t;
    },
    txt: function (g, x, y, s, o) { o = o || {}; var a = {}; if (o.color) a.fill = o.color; if (o.anchor) a['text-anchor'] = o.anchor; if (o.w) a['font-weight'] = o.w; return Sh.block(g, x, y, s, { size: o.size || 12.5, lh: o.lh, width: o.width || 200, attrs: a }); },
    rr: function (g, x, y, w, h, o) { o = o || {}; return S('rect', { x: x, y: y, width: w, height: h, rx: o.rx == null ? 8 : o.rx, fill: o.fill || 'var(--pan)', stroke: o.stroke || 'var(--line)', 'stroke-width': o.sw || 1.2, 'stroke-dasharray': o.dash || null, opacity: o.op }, g); },
    path: function (g, d, o) { o = o || {}; return S('path', { d: d, fill: o.fill || 'none', stroke: o.stroke || 'var(--mut)', 'stroke-width': o.sw || 1.6, 'stroke-dasharray': o.dash || null, 'marker-end': o.arrow ? 'url(#tA)' : null, 'marker-start': o.both ? 'url(#tA)' : null, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: o.op }, g); },
    arrow: function (g, x1, y1, x2, y2, o) { o = o || {}; o.arrow = true; return H.path(g, 'M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, o); },
    grp: function (g, op) { return S('g', { opacity: op == null ? 0 : op }, g); },
    // 带标题的小卡片
    card: function (g, x, y, w, h, title, color, o) {
      o = o || {};
      H.rr(g, x, y, w, h, { fill: o.fill || 'var(--pan2)', stroke: o.hi ? color : 'var(--line)', sw: o.hi ? 2.4 : 1.2, rx: 10 });
      if (title) H.lbl(g, x + (o.center ? w / 2 : 10), y + 19, title, { size: o.size || 13.5, color: color, anchor: o.center ? 'middle' : 'start' });
    },
    // 圆角标签（胶囊）
    pill: function (g, x, y, s, color, o) {
      o = o || {}; var size = o.size || 12, w = tw(s) * size + 16;
      var ax = o.anchor === 'middle' ? x - w / 2 : o.anchor === 'end' ? x - w : x;
      S('rect', { x: ax, y: y - size - 3, width: w, height: size + 9, rx: (size + 9) / 2, fill: o.solid ? color : 'var(--pan)', stroke: color, 'stroke-width': 1.2 }, g);
      var t = T(g, ax + w / 2, y + 0.5, s, { 'font-size': size, 'text-anchor': 'middle', 'font-weight': 700 }); t.style.fill = o.solid ? 'var(--on)' : color;
      return w;
    },
    // 阶梯：rows=[[名称, 说明]]，hi=高亮行
    ladder: function (g, x, y, w, rows, hi, o) {
      o = o || {}; var rh = o.rh || 34, cols = o.colors, els = [], nw = o.nw || 74;
      rows.forEach(function (r, i) {
        var G = S('g', { opacity: 0 }, g), yy = y + i * (rh + 4), on = [].concat(hi).indexOf(i) >= 0;
        S('rect', { x: x, y: yy, width: w, height: rh, rx: 8, fill: on ? 'var(--okbg)' : 'var(--pan)', stroke: on ? 'var(--ok)' : 'var(--line)', 'stroke-width': on ? 2.2 : 1 }, G);
        S('rect', { x: x, y: yy, width: nw, height: rh, rx: 8, fill: cols ? cols[i] : 'var(--pan2)' }, G);
        H.lbl(G, x + nw / 2, yy + rh / 2 + 4.5, r[0], { size: o.ns || 13, anchor: 'middle', color: o.ncolor ? o.ncolor[i] : null });
        Sh.block(G, x + nw + 10, yy + rh / 2 + (r[1].length * 12.5 > (w - nw - 18) ? -3 : 4.5), r[1], { size: o.size || 12.5, lh: 15, width: w - nw - 18 });
        els.push(G);
      });
      return els;
    },
    // 脊髓节段尺：返回 y(节段名) 与区段辅助
    spine: function (g, x, y, h, o) {
      o = o || {}; var segs = [], names = [];
      [['C', 8], ['T', 12], ['L', 5], ['S', 5]].forEach(function (p) { for (var i = 1; i <= p[1]; i++) names.push(p[0] + i); });
      var sh = h / names.length, w = o.w || 26;
      var cols = { C: 'color-mix(in srgb,var(--stt) 18%,var(--pan))', T: 'color-mix(in srgb,var(--sym) 16%,var(--pan))', L: 'color-mix(in srgb,var(--dcml) 18%,var(--pan))', S: 'color-mix(in srgb,var(--cn) 16%,var(--pan))' };
      names.forEach(function (n, i) {
        S('rect', { x: x, y: y + i * sh, width: w, height: sh, fill: cols[n[0]], stroke: 'var(--line)', 'stroke-width': .6 }, g);
        if ((o.labels || ['C1', 'C4', 'C8', 'T1', 'T4', 'T8', 'T12', 'L1', 'L5', 'S1', 'S5']).indexOf(n) >= 0) H.lbl(g, x - 5, y + i * sh + sh / 2 + 4, n, { size: 11, anchor: 'end', color: 'var(--mut)', w: 600 });
      });
      function idx(n) { return names.indexOf(n); }
      return { top: function (n) { return y + idx(n) * sh; }, bot: function (n) { return y + (idx(n) + 1) * sh; }, mid: function (n) { return y + (idx(n) + .5) * sh; }, x: x, w: w, sh: sh };
    },
    // 脊髓横断面（后方在上）。返回各部分元素，便于着色
    cord: function (g, cx, cy, s, o) {
      o = o || {}; var P = {};
      function E(nm, sx, sy, rx, ry, rot, cls) {
        var e = S('ellipse', { cx: cx + sx * s, cy: cy + sy * s, rx: rx * s, ry: ry * s, transform: rot ? 'rotate(' + rot + ' ' + (cx + sx * s) + ' ' + (cy + sy * s) + ')' : null }, g);
        e.setAttribute('fill', cls); P[nm] = e; return e;
      }
      S('ellipse', { cx: cx, cy: cy, rx: 100 * s, ry: 74 * s, fill: 'var(--wm)', stroke: 'var(--edge)', 'stroke-width': 1.6 }, g);
      var tr = o.tract || {};
      E('dcR', -9, -36, 8.5, 33, 0, tr.dc || 'color-mix(in srgb,var(--dcml) 22%,var(--wm))'); E('dcL', 9, -36, 8.5, 33, 0, tr.dc || 'color-mix(in srgb,var(--dcml) 22%,var(--wm))');
      E('cstR', -66, -12, 17, 20, 0, tr.cst || 'color-mix(in srgb,var(--mot) 20%,var(--wm))'); E('cstL', 66, -12, 17, 20, 0, tr.cst || 'color-mix(in srgb,var(--mot) 20%,var(--wm))');
      E('sttR', -66, 30, 15, 17, 0, tr.stt || 'color-mix(in srgb,var(--stt) 20%,var(--wm))'); E('sttL', 66, 30, 15, 17, 0, tr.stt || 'color-mix(in srgb,var(--stt) 20%,var(--wm))');
      var gm = 'var(--gm)';
      E('phR', -22, -34, 7.5, 27, -24, gm); E('phL', 22, -34, 7.5, 27, 24, gm);
      E('ahR', -30, 24, 19, 21, 0, gm); E('ahL', 30, 24, 19, 21, 0, gm);
      E('lhR', -42, 2, 7, 6, 0, gm); E('lhL', 42, 2, 7, 6, 0, gm);
      S('rect', { x: cx - 36 * s, y: cy - 5 * s, width: 72 * s, height: 13 * s, rx: 6 * s, fill: gm }, g);
      P.comm = S('rect', { x: cx - 14 * s, y: cy + 8 * s, width: 28 * s, height: 5 * s, rx: 2 * s, fill: 'color-mix(in srgb,var(--stt) 30%,var(--wm))' }, g);
      P.canal = S('circle', { cx: cx, cy: cy + 1.5 * s, r: 3.2 * s, fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': .8 }, g);
      if (o.labels !== false) {
        H.lbl(g, cx, cy - 80 * s, '后', { size: 11, anchor: 'middle', color: 'var(--mut)' });
        H.lbl(g, cx, cy + 88 * s, '前', { size: 11, anchor: 'middle', color: 'var(--mut)' });
        H.lbl(g, cx - 108 * s, cy + 4, '右', { size: 11, anchor: 'end', color: 'var(--mut)' });
        H.lbl(g, cx + 108 * s, cy + 4, '左', { size: 11, color: 'var(--mut)' });
      }
      P.at = function (sx, sy) { return [cx + sx * s, cy + sy * s]; };
      return P;
    },
    // 对比栏：cols=[{t,c,lines:[...],icon(g,x,y,w)}]
    cols: function (g, x, y, w, h, cols, hi, o) {
      o = o || {}; var n = cols.length, gap = o.gap || 10, cw = (w - gap * (n - 1)) / n, els = [];
      cols.forEach(function (c, i) {
        var G = S('g', { opacity: 0 }, g), xx = x + i * (cw + gap), on = [].concat(hi).indexOf(i) >= 0;
        H.rr(G, xx, y, cw, h, { fill: on ? 'color-mix(in srgb,' + c.c + ' 9%,var(--pan))' : 'var(--pan2)', stroke: on ? c.c : 'var(--line)', sw: on ? 2.4 : 1.2, rx: 10 });
        H.lbl(G, xx + cw / 2, y + 21, c.t, { size: o.ts || 14, anchor: 'middle', color: c.c });
        var yy = y + 30 + (c.iconH || 0);
        if (c.icon) c.icon(G, xx, y + 28, cw);
        (c.lines || []).forEach(function (s) { yy = Sh.block(G, xx + 10, yy + 14, s, { size: o.size || 12, lh: o.lh || 15, width: cw - 18 }) - 10; });
        els.push(G);
      });
      return els;
    },
    // 勾叉表：cells[r][c] = 1 有 / 0 缺 / 文本（派生表现）
    grid: function (g, x, y, cw, rh, rowL, colL, cells, o) {
      o = o || {}; var lw = o.lw || 50, els = [];
      colL.forEach(function (c, j) { H.lbl(g, x + lw + j * cw + cw / 2, y + 14, c, { size: 12.5, anchor: 'middle' }); });
      rowL.forEach(function (r, i) {
        var G = S('g', { opacity: 0 }, g), yy = y + 24 + i * rh;
        S('rect', { x: x, y: yy, width: lw + colL.length * cw, height: rh - 4, rx: 7, fill: 'var(--pan2)', stroke: 'var(--line)' }, G);
        H.lbl(G, x + lw / 2, yy + rh / 2 + 3, r, { size: 13, anchor: 'middle' });
        cells[i].forEach(function (v, j) {
          var cx = x + lw + j * cw + cw / 2, cy = yy + rh / 2 - 2;
          if (v === 1) { S('circle', { cx: cx, cy: cy, r: 10, fill: 'var(--okbg)', stroke: 'var(--ok)' }, G); H.lbl(G, cx, cy + 4.5, '✓', { size: 13, anchor: 'middle', color: 'var(--ok)' }); }
          else if (v === 0) { S('circle', { cx: cx, cy: cy, r: 10, fill: 'var(--nobg)', stroke: 'var(--acc)' }, G); H.lbl(G, cx, cy + 4.5, '✗', { size: 13, anchor: 'middle', color: 'var(--acc)' }); }
          else H.lbl(G, cx, cy + 4, v, { size: 11.5, anchor: 'middle', color: 'var(--warn)' });
        });
        els.push(G);
      });
      return els;
    },
    // 数轴：返回 x(值)
    axis: function (g, x, y, w, min, max, ticks, unit) {
      H.path(g, 'M' + x + ',' + y + ' L' + (x + w) + ',' + y, { stroke: 'var(--mut)', sw: 1.4 });
      var fx = function (v) { return x + (v - min) / (max - min) * w; };
      ticks.forEach(function (v) { H.path(g, 'M' + fx(v) + ',' + (y - 4) + ' L' + fx(v) + ',' + (y + 4), { stroke: 'var(--mut)', sw: 1.2 }); H.lbl(g, fx(v), y + 18, String(v), { size: 11, anchor: 'middle', color: 'var(--mut)', w: 600 }); });
      if (unit) H.lbl(g, x + w, y - 10, unit, { size: 11, anchor: 'end', color: 'var(--mut)', w: 600 });
      return fx;
    },
    // 大脑外侧面（左半球，额叶在左）。hl={lobe:颜色}，返回定位函数
    brain: function (g, x, y, s, o) {
      o = o || {}; var P = function (pts) { return Sh.smooth(pts.map(function (p) { return [x + p[0] * s, y + p[1] * s]; }), true); };
      var out = [[20, 112], [26, 70], [52, 36], [98, 16], [152, 10], [206, 18], [250, 40], [280, 76], [290, 112], [280, 142], [252, 154], [226, 168], [196, 172], [160, 170], [124, 176], [92, 170], [62, 158], [38, 142]];
      var id = 'bc' + Math.random().toString(36).slice(2, 7);
      var cp = S('clipPath', { id: id }, g); S('path', { d: P(out) }, cp);
      S('path', { d: P(out), fill: 'var(--tis)', stroke: 'var(--edge)', 'stroke-width': 1.6 }, g);
      var lobes = {
        frontal: [[0, 0], [168, 0], [150, 60], [132, 116], [80, 120], [0, 130]],
        parietal: [[168, 0], [300, 0], [250, 44], [238, 98], [206, 104], [132, 116], [150, 60]],
        temporal: [[80, 120], [132, 116], [206, 104], [238, 98], [252, 154], [226, 200], [40, 200], [40, 140]],
        occipital: [[250, 44], [300, 0], [320, 200], [252, 154], [238, 98]]
      };
      var E = {}, hl = o.hl || {};
      for (var k in lobes) {
        var d = 'M' + lobes[k].map(function (p) { return (x + p[0] * s) + ',' + (y + p[1] * s); }).join(' L') + 'Z';
        E[k] = S('path', { d: d, fill: hl[k] || 'none', 'fill-opacity': hl[k] ? .28 : 0, 'clip-path': 'url(#' + id + ')' }, g);
      }
      H.path(g, P([[166, 12], [156, 44], [146, 80], [134, 114]]).replace(/Z$/, ''), { stroke: 'var(--edge)', sw: 1.6 });
      H.path(g, 'M' + (x + 78 * s) + ',' + (y + 122 * s) + ' C' + (x + 130 * s) + ',' + (y + 108 * s) + ' ' + (x + 180 * s) + ',' + (y + 106 * s) + ' ' + (x + 214 * s) + ',' + (y + 96 * s), { stroke: 'var(--edge)', sw: 1.6 });
      S('ellipse', { cx: x + 244 * s, cy: y + 178 * s, rx: 40 * s, ry: 22 * s, fill: 'var(--gm)', opacity: .7, stroke: 'var(--edge)' }, g);
      S('path', { d: 'M' + (x + 196 * s) + ',' + (y + 168 * s) + ' C' + (x + 204 * s) + ',' + (y + 196 * s) + ' ' + (x + 206 * s) + ',' + (y + 214 * s) + ' ' + (x + 202 * s) + ',' + (y + 232 * s) + ' L' + (x + 220 * s) + ',' + (y + 232 * s) + ' C' + (x + 222 * s) + ',' + (y + 210 * s) + ' ' + (x + 222 * s) + ',' + (y + 190 * s) + ' ' + (x + 214 * s) + ',' + (y + 168 * s) + ' Z', fill: 'var(--tis2)', stroke: 'var(--edge)' }, g);
      E.at = function (px, py) { return [x + px * s, y + py * s]; };
      return E;
    },
    // 眼（正面）：dx 为瞳孔水平偏移（正值＝向图右）
    eye: function (g, cx, cy, dx, o) {
      o = o || {}; var r = o.r || 18;
      S('ellipse', { cx: cx, cy: cy, rx: r * 1.5, ry: r * .82, fill: '#fbfaf7', stroke: 'var(--skin-edge)', 'stroke-width': 1.4 }, g);
      var iris = S('circle', { cx: cx + dx, cy: cy, r: r * .62, fill: '#6a4a2c' }, g);
      var pup = S('circle', { cx: cx + dx, cy: cy, r: r * .26, fill: '#111' }, g);
      return { iris: iris, pup: pup, move: function (d) { iris.setAttribute('cx', cx + d); pup.setAttribute('cx', cx + d); } };
    },
    // 小人（站立）：返回身体组，可整体摇摆
    stick: function (g, x, y, s, color) {
      var G = S('g', null, g), c = color || 'var(--ink)';
      S('circle', { cx: x, cy: y - 62 * s, r: 9 * s, fill: 'none', stroke: c, 'stroke-width': 2.2 }, G);
      H.path(G, 'M' + x + ',' + (y - 53 * s) + ' L' + x + ',' + (y - 18 * s) + ' M' + x + ',' + (y - 44 * s) + ' L' + (x - 16 * s) + ',' + (y - 28 * s) + ' M' + x + ',' + (y - 44 * s) + ' L' + (x + 16 * s) + ',' + (y - 28 * s) + ' M' + x + ',' + (y - 18 * s) + ' L' + (x - 10 * s) + ',' + y + ' M' + x + ',' + (y - 18 * s) + ' L' + (x + 10 * s) + ',' + y, { stroke: c, sw: 2.4 });
      return G;
    },
    // 轴位脑切片（CT / T1 / T2 模式），返回 {g, at}
    slice: function (g, cx, cy, r, mode) {
      var C = mode === 'ct' ? { skull: '#f2f2f2', brain: '#6f6f6f', wm: '#7c7c7c', csf: '#2b2b2b', bg: '#0b0b0b' }
        : mode === 't2' ? { skull: '#1c1c1c', brain: '#7a7a7a', wm: '#5b5b5b', csf: '#f0f0f0', bg: '#0b0b0b' }
          : { skull: '#222', brain: '#8a8a8a', wm: '#b4b4b4', csf: '#1a1a1a', bg: '#0b0b0b' };
      var G = S('g', null, g);
      S('rect', { x: cx - r * 1.12, y: cy - r * 1.3, width: r * 2.24, height: r * 2.6, rx: 8, fill: C.bg }, G);
      S('ellipse', { cx: cx, cy: cy, rx: r * .95, ry: r * 1.18, fill: C.skull }, G);
      S('ellipse', { cx: cx, cy: cy, rx: r * .86, ry: r * 1.08, fill: C.brain }, G);
      S('ellipse', { cx: cx, cy: cy, rx: r * .62, ry: r * .82, fill: C.wm }, G);
      S('path', { d: 'M' + cx + ',' + (cy - r * 1.06) + ' L' + cx + ',' + (cy - r * .28) + ' M' + cx + ',' + (cy + r * .5) + ' L' + cx + ',' + (cy + r * 1.06), stroke: C.csf, 'stroke-width': 2.4 }, G);
      [-1, 1].forEach(function (k) { S('path', { d: 'M' + (cx + k * r * .07) + ',' + (cy - r * .42) + ' C' + (cx + k * r * .3) + ',' + (cy - r * .46) + ' ' + (cx + k * r * .26) + ',' + (cy - r * .1) + ' ' + (cx + k * r * .1) + ',' + (cy - r * .06) + ' C' + (cx + k * r * .2) + ',' + (cy + r * .18) + ' ' + (cx + k * r * .3) + ',' + (cy + r * .36) + ' ' + (cx + k * r * .2) + ',' + (cy + r * .44) + ' C' + (cx + k * r * .12) + ',' + (cy + r * .3) + ' ' + (cx + k * r * .06) + ',' + (cy + r * .1) + ' ' + (cx + k * r * .03) + ',' + (cy - r * .02) + ' Z', fill: C.csf }, G); });
      return { g: G, C: C, at: function (px, py) { return [cx + px * r, cy + py * r]; } };
    },
    // 曲线图：fn(0..1)→0..1
    plot: function (g, x, y, w, h, fn, o) {
      o = o || {}; var pts = [];
      for (var i = 0; i <= 120; i++) { var u = i / 120; pts.push((x + u * w).toFixed(1) + ',' + (y + h - fn(u) * h).toFixed(1)); }
      return S('polyline', { points: pts.join(' '), fill: 'none', stroke: o.color || 'var(--acc)', 'stroke-width': o.sw || 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
    },
    // 逐个淡入
    seq: seqFn,
    // 描线动画：返回 tick 片段
    draw: function (el, t, t0, ms) { var L0 = el.__len || (el.__len = el.getTotalLength ? el.getTotalLength() : 300); el.setAttribute('stroke-dasharray', L0 + ' ' + L0); el.setAttribute('stroke-dashoffset', (L0 * (1 - Sh.ease((t - t0) / ms))).toFixed(1)); }
  };

  window.Trap = { mount: mount, H: H, LET: LET, AUTO: AUTO };
})();
