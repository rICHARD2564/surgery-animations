/* 外科学图解 · 解剖示意图库（window.Anat）。每个函数画进一个 <g>，返回带 set() / at() 的对象，方便逐帧改变形
   图中方位按临床惯例：画面左侧 = 病人右侧 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, A = {}, uid = 0;
  function f(v) { return (+v).toFixed(1); }
  function grp(g, x, y, s) { return S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (s || 1) + ')' }, g); }
  function P(g, d, fill, stroke, sw, more) { var a = { d: d, fill: fill || 'none', stroke: stroke || 'none', 'stroke-width': sw || 0, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }; for (var k in more || {}) a[k] = more[k]; return S('path', a, g); }
  function clipOf(g, d) { var id = 'an' + (++uid), c = S('clipPath', { id: id }, g); S('path', { d: d }, c); return 'url(#' + id + ')'; }
  function L(a, b, t) { return a + (b - a) * t; }

  /* ---------- 心电图 ---------- */
  // kind: normal hypoK hyperK hyperK2 hypoCa hyperCa vt vf asys brady
  var ECG = {
    normal: { p: [.12, .16, .035], q: [-.08, .27, .012], r: [1, .3, .016], s: [-.2, .335, .014], t: [.28, .55, .06], st: 0 },
    hypoK: { p: [.18, .15, .035], q: [-.08, .27, .012], r: [.95, .3, .017], s: [-.22, .335, .014], t: [.07, .52, .07], u: [.2, .7, .055], st: -.12 },
    hyperK: { p: [.05, .15, .04], q: [-.05, .265, .012], r: [.8, .3, .022], s: [-.3, .35, .02], t: [.85, .5, .034], st: 0 },
    hyperK2: { p: [0, .15, .04], q: [0, .2, .012], r: [.62, .3, .06], s: [-.5, .45, .06], t: [.6, .63, .075], st: 0 },
    hypoCa: { p: [.12, .14, .035], q: [-.08, .25, .012], r: [1, .28, .016], s: [-.2, .315, .014], t: [.26, .72, .055], st: 0 },
    hyperCa: { p: [.12, .16, .035], q: [-.08, .27, .012], r: [1, .3, .016], s: [-.18, .335, .014], t: [.3, .45, .045], st: 0 }
  };
  function beat(k, u) {
    var o = ECG[k], y = 0;
    ['p', 'q', 'r', 's', 't', 'u'].forEach(function (w) { var a = o[w]; if (a) y += a[0] * Math.exp(-Math.pow((u - a[1]) / a[2], 2)); });
    if (o.st) y += o.st * (1 / (1 + Math.exp(-(u - .345) / .008))) * (1 / (1 + Math.exp((u - .5) / .03)));
    return y;
  }
  function wave(k, t) {
    if (k === 'vf') return .42 * Math.sin(t * 27) * (.6 + .4 * Math.sin(t * 3.1)) + .25 * Math.sin(t * 41 + 1) + .16 * Math.sin(t * 17 + 2);
    if (k === 'vt') { var v = (t * 2.7) % 1; return .95 * Math.exp(-Math.pow((v - .35) / .13, 2)) - .55 * Math.exp(-Math.pow((v - .72) / .15, 2)); }
    if (k === 'asys') return .015 * Math.sin(t * 5);
    var rate = k === 'brady' ? .55 : k === 'hyperK2' ? .8 : 1;
    return beat(k === 'brady' ? 'normal' : k, (t * rate) % 1);
  }
  A.wave = wave;
  // 画一条心电图：o:{beats, color, sw, paper, label}
  A.ecg = function (g, x, y, w, h, kind, o) {
    o = o || {}; var G = S('g', null, g), n = Math.round(w * 1.5), d = '', B = o.beats || w / 95, amp = h * .52, base = y + h * .7, i;
    if (o.paper !== false) {
      S('rect', { x: x, y: y, width: w, height: h, rx: 6, fill: 'color-mix(in srgb,var(--cb) 7%,var(--pan))', stroke: 'color-mix(in srgb,var(--cb) 30%,var(--pan))' }, G);
      for (i = 1; i * 12 < w; i++) S('line', { x1: x + i * 12, y1: y, x2: x + i * 12, y2: y + h, stroke: 'color-mix(in srgb,var(--cb) ' + (i % 5 ? 10 : 22) + '%,var(--pan))', 'stroke-width': .8 }, G);
      for (i = 1; i * 12 < h; i++) S('line', { x1: x, y1: y + i * 12, x2: x + w, y2: y + i * 12, stroke: 'color-mix(in srgb,var(--cb) ' + (i % 5 ? 10 : 22) + '%,var(--pan))', 'stroke-width': .8 }, G);
    }
    for (i = 0; i <= n; i++) { var u = i / n; d += (i ? ' L' : 'M') + f(x + u * w) + ',' + f(base - amp * wave(kind, u * B + (o.phase || 0))); }
    var clip = 'an' + (++uid), c = S('clipPath', { id: clip }, G), r = S('rect', { x: x, y: y - 10, width: w, height: h + 20 }, c);
    var p = P(G, d, 'none', o.color || 'var(--ink)', o.sw || 2, { 'clip-path': 'url(#' + clip + ')' });
    var api = { g: G, path: p, base: base, amp: amp, X: function (b) { return x + b / B * w; }, Y: function (v) { return base - amp * v; } };
    api.reveal = function (u) { r.setAttribute('width', f(Math.max(0, Math.min(1, u)) * w)); };
    // 逐帧滚动
    api.scroll = function (t) { var s = ''; for (var j = 0; j <= n; j++) { var q = j / n; s += (j ? ' L' : 'M') + f(x + q * w) + ',' + f(base - amp * wave(kind, q * B + t)); } p.setAttribute('d', s); };
    return api;
  };

  /* ---------- 颅脑冠状面（局部坐标：中线 x=0，头顶 y=0，宽约 300，高约 335） ---------- */
  // set({edh, sdh, shift, uncus, tonsil, mass, swell})，各为 0–1；病变画在画面右侧（病人左侧）
  A.skull = function (g, x, y, s, o) {
    o = o || {}; var G = grp(g, x, y, s), id;
    var OUT = 'M0,0 C86,0 143,52 143,128 C143,176 130,212 106,234 C82,250 52,254 26,263 L26,335 L-26,335 L-26,263 C-52,254 -82,250 -106,234 C-130,212 -143,176 -143,128 C-143,52 -86,0 0,0 Z';
    var INN = 'M0,10 C79,10 132,58 132,128 C132,172 120,204 99,224 C76,239 46,243 17,256 L17,335 L-17,335 L-17,256 C-46,243 -76,239 -99,224 C-120,204 -132,172 -132,128 C-132,58 -79,10 0,10 Z';
    P(G, OUT, 'var(--bone)', 'var(--bone-edge)', 1.4);
    P(G, INN, 'color-mix(in srgb,var(--csf) 85%,var(--pan))', 'var(--dura)', 1.6);
    var cp = clipOf(G, INN), B = S('g', { 'clip-path': cp }, G), br = 'var(--brain)', be = 'var(--brain-edge)';
    var cereb = P(B, '', br, be, 1.3), stem = P(B, '', 'color-mix(in srgb,var(--brain) 80%,var(--gm))', be, 1.3), hl = P(B, '', br, be, 1.5), hr = P(B, '', br, be, 1.5);
    var gy = P(B, '', 'none', be, 1, { opacity: .75 }), vent = P(B, '', 'var(--csf)', 'var(--csf-edge)', 1), falx = P(B, '', 'none', 'var(--dura)', 2.4), tent = P(B, 'M-128,186 C-90,188 -58,176 -31,158 M128,186 C90,188 58,176 31,158', 'none', 'var(--dura)', 3);
    var mass = P(B, '', 'color-mix(in srgb,var(--acc) 60%,var(--pan))', 'var(--acc)', 1.6), hem = P(B, '', 'var(--blood)', 'none', 0), sub = P(B, '', 'var(--blood)', 'none', 0), n3 = P(B, '', 'none', 'var(--nerve)', 3.2);
    var api = { g: G, inner: B, st: { edh: 0, sdh: 0, shift: 0, uncus: 0, tonsil: 0, mass: 0, swell: 0 } };
    api.set = function (v) {
      var st = api.st, k; for (k in v) st[k] = v[k];
      var sh = -20 * st.shift, e = st.edh * 46, c = st.sdh * 26, un = st.uncus, to = st.tonsil, sw = st.swell;
      // 右侧半球外缘随血肿内移
      var ox = function (yy, base) { var b = 0; if (e) b += e * Math.exp(-Math.pow((yy - 122) / 38, 2)); if (c) b += c * (yy > 40 ? 1 : .5); return base - b; };
      hl.setAttribute('d', 'M' + f(-3 + sh * .5) + ',14 C-70,12 -128,60 -129,126 C-129,150 -127,168 -124,181 C-92,184 -60,172 ' + f(-34 + sh * .15) + ',154 C' + f(-22 + sh) + ',146 ' + f(-8 + sh) + ',134 ' + f(-3 + sh) + ',118 Z');
      var tip = [L(34, 10, un), L(154, 178, un)];
      hr.setAttribute('d', 'M' + f(3 + sh * .5) + ',14 C70,12 ' + f(ox(60, 124)) + ',58 ' + f(ox(122, 129)) + ',122 C' + f(ox(150, 130)) + ',150 ' + f(ox(168, 127)) + ',168 124,181 C92,184 ' + f(62 - 6 * un) + ',' + f(172 + 6 * un) + ' ' + f(tip[0] + 14 * un) + ',' + f(tip[1] + 4 * un) + ' C' + f(tip[0] - 2 * un) + ',' + f(tip[1] + 2 * un) + ' ' + f(tip[0] - 4 * un) + ',' + f(tip[1] - 14 * un) + ' ' + f(L(26, 18, un) + sh * .4) + ',' + f(L(148, 150, un)) + ' C' + f(18 + sh) + ',142 ' + f(8 + sh) + ',134 ' + f(3 + sh) + ',118 Z');
      gy.setAttribute('d', 'M-60,30 q8,14 -4,28 M-98,66 q18,6 20,22 M-118,112 q22,0 28,14 M-104,152 q16,-8 30,0 M-30,26 q-4,16 6,26' + ' M' + f(60 - e * .1) + ',30 q-8,14 4,28 M' + f(98 - e * .5 - c) + ',66 q-18,6 -20,22 M' + f(116 - e * .9 - c) + ',112 q-22,0 -28,14 M' + f(104 - e * .4 - c * .6) + ',152 q-16,-8 -30,0 M30,26 q4,16 -6,26');
      var vs = 1 - .55 * Math.max(st.shift, sw);
      vent.setAttribute('d', 'M' + f(-6 + sh) + ',84 C' + f(-26 + sh) + ',70 ' + f(-40 + sh) + ',74 ' + f(-44 + sh) + ',84 C' + f(-34 + sh) + ',86 ' + f(-20 + sh) + ',94 ' + f(-6 + sh) + ',98 Z M' + f(6 + sh) + ',84 C' + f(6 + 20 * vs + sh) + ',70 ' + f(6 + 34 * vs + sh) + ',74 ' + f(6 + 38 * vs + sh) + ',84 C' + f(6 + 28 * vs + sh) + ',86 ' + f(6 + 14 * vs + sh) + ',94 ' + f(6 + sh) + ',98 Z M' + f(-2.5 + sh) + ',106 L' + f(2.5 + sh) + ',106 L' + f(2 + sh) + ',130 L' + f(-2 + sh) + ',130 Z');
      falx.setAttribute('d', 'M0,10 C' + f(sh * .1) + ',40 ' + f(sh * .5) + ',62 ' + f(sh * .75) + ',78');
      var bx = sh * .55 - 9 * un;
      stem.setAttribute('d', 'M' + f(-21 + bx) + ',128 C' + f(-25 + bx) + ',148 ' + f(-19 + bx) + ',164 ' + f(-22 + bx * .8) + ',180 C-31,194 -29,212 -16,226 C-11,240 -11,254 -10,' + f(268) + ' L-10,335 L10,335 L10,268 C11,254 11,240 16,226 C29,212 31,194 ' + f(22 + bx * .8) + ',180 C' + f(19 + bx - 5 * un) + ',164 ' + f(24 + bx) + ',148 ' + f(20 + bx) + ',128 Z');
      cereb.setAttribute('d', 'M-26,186 C-60,176 -104,186 -114,204 C-108,226 -74,236 -44,238 C-30,240 -24,' + f(244 + 10 * to) + ' ' + f(-20 + 4 * to) + ',' + f(250 + 34 * to) + ' C' + f(-13) + ',' + f(252 + 36 * to) + ' -12,' + f(242 + 14 * to) + ' -14,228 Z M26,186 C60,176 104,186 114,204 C108,226 74,236 44,238 C30,240 24,' + f(244 + 10 * to) + ' ' + f(20 - 4 * to) + ',' + f(250 + 34 * to) + ' C13,' + f(252 + 36 * to) + ' 12,' + f(242 + 14 * to) + ' 14,228 Z');
      hem.setAttribute('d', e ? 'M126,70 C138,100 138,146 126,176 C' + f(126 - e * 1.15) + ',150 ' + f(126 - e * 1.15) + ',94 126,70 Z' : '');
      sub.setAttribute('d', c ? 'M60,24 C110,42 134,84 133,128 C133,152 129,172 124,182 C' + f(122 - c * .8) + ',170 ' + f(128 - c) + ',150 ' + f(129 - c) + ',126 C' + f(128 - c) + ',86 ' + f(108 - c * .4) + ',48 60,24 Z' : '');
      mass.setAttribute('d', st.mass ? Sh.smooth([[70, 96 - 22 * st.mass], [70 + 26 * st.mass, 90], [70 + 24 * st.mass, 112], [72, 100 + 24 * st.mass], [70 - 24 * st.mass, 110], [70 - 22 * st.mass, 88]], true) : '');
      n3.setAttribute('d', 'M' + f(16 + bx) + ',160 C' + f(28 - 4 * un) + ',' + f(162 + 12 * un) + ' 40,' + f(156 + 8 * un) + ' 52,150');
      return api;
    };
    if (o.nerve === false) n3.setAttribute('opacity', 0);
    api.n3 = n3; api.set({});
    api.at = function (px, py) { return [x + px * s, y + py * s]; };
    return api;
  };

  /* ---------- 头颅 CT 轴位（中心 0,0，半径约 100） ---------- */
  // kind: normal edh sdh ich sah contusion dai swell
  A.ct = function (g, x, y, s, kind, o) {
    o = o || {}; var G = grp(g, x, y, s), sh = kind === 'edh' || kind === 'sdh' ? -9 : kind === 'ich' ? -6 : 0;
    S('rect', { x: -98, y: -112, width: 196, height: 224, rx: 12, fill: '#050607' }, G);
    S('ellipse', { cx: 0, cy: 0, rx: 84, ry: 102, fill: '#f1f1ee' }, G);
    var inn = 'M0,-93 C46,-93 76,-52 76,0 C76,52 46,93 0,93 C-46,93 -76,52 -76,0 C-76,-52 -46,-93 0,-93 Z';
    P(G, inn, '#6b7075'); var B = S('g', { 'clip-path': clipOf(G, inn) }, G);
    [[-52, -48, 12], [-60, -14, -8], [-60, 28, 8], [-46, 58, -14], [52, -48, -12], [60, -14, 8], [60, 28, -8], [46, 58, 14], [-24, -74, 8], [24, -74, -8], [-22, 76, -8], [22, 76, 8]].forEach(function (a) { P(B, 'M' + a[0] + ',' + a[1] + ' q' + (a[0] < 0 ? 8 : -8) + ',' + (a[2] / 2) + ' ' + (a[0] < 0 ? 14 : -14) + ',' + a[2], 'none', kind === 'swell' ? '#666b70' : '#4d5257', 1.8); });
    P(B, 'M0,-93 L0,-40 M0,44 L0,93', 'none', '#8a9095', 1.6);
    var vs = kind === 'swell' ? .45 : 1, vc = '#22272b';
    var vr = kind === 'edh' || kind === 'sdh' || kind === 'ich' ? .6 : 1;
    P(B, 'M' + (-3 + sh) + ',-30 C' + (-10 + sh) + ',-44 ' + (-24 * vs + sh) + ',-46 ' + (-28 * vs + sh) + ',-38 C' + (-22 * vs + sh) + ',-28 ' + (-8 + sh) + ',-18 ' + (-3 + sh) + ',-12 Z M' + (3 + sh) + ',-30 C' + (10 + sh) + ',-44 ' + (24 * vs * vr + sh) + ',-46 ' + (28 * vs * vr + sh) + ',-38 C' + (22 * vs * vr + sh) + ',-28 ' + (8 + sh) + ',-18 ' + (3 + sh) + ',-12 Z', vc);
    P(B, 'M' + (-7 + sh) + ',22 C' + (-20 * vs + sh) + ',26 ' + (-32 * vs + sh) + ',40 ' + (-30 * vs + sh) + ',52 C' + (-20 * vs + sh) + ',44 ' + (-12 + sh) + ',34 ' + (-7 + sh) + ',30 Z M' + (7 + sh) + ',22 C' + (20 * vs * vr + sh) + ',26 ' + (32 * vs * vr + sh) + ',40 ' + (30 * vs * vr + sh) + ',52 C' + (20 * vs * vr + sh) + ',44 ' + (12 + sh) + ',34 ' + (7 + sh) + ',30 Z', vc);
    P(B, 'M' + (-2 + sh) + ',-8 L' + (2 + sh) + ',-8 L' + (2 + sh) + ',14 L' + (-2 + sh) + ',14 Z', vc);
    var w = '#f4f2ec', les = S('g', null, B);
    if (kind === 'edh') P(les, 'M70,-46 C82,-16 82,18 70,44 C40,30 38,-28 70,-46 Z', w);
    if (kind === 'sdh') P(les, 'M22,-92 C62,-80 78,-40 77,2 C76,42 62,72 40,86 C56,64 62,36 62,2 C62,-36 48,-70 22,-92 Z', w);
    if (kind === 'ich') { P(les, Sh.smooth([[24, -20], [42, -24], [52, -8], [48, 14], [32, 20], [22, 6]], true), '#3f4549', 'none', 0, { transform: 'translate(-3,-1) scale(1.18)', 'transform-origin': '37px -2px' }); P(les, Sh.smooth([[26, -16], [40, -20], [48, -6], [45, 11], [33, 16], [25, 4]], true), w); }
    if (kind === 'sah') { P(les, 'M0,-26 L10,-10 L30,-14 L52,-24 L34,-4 L16,4 L10,20 L0,12 L-10,20 L-16,4 L-34,-4 L-52,-24 L-30,-14 L-10,-10 Z', w, w, 2); P(les, 'M0,-88 L0,-34 M52,-24 L70,-34 M-52,-24 L-70,-34', 'none', w, 3.4); }
    if (kind === 'contusion') { P(les, Sh.smooth([[-34, -78], [-14, -74], [-12, -58], [-30, -52], [-46, -62]], true), '#4a4f53'); [[-32, -70, 5], [-22, -64, 4], [-38, -62, 3.4], [-26, -56, 3], [-18, -72, 2.6]].forEach(function (d) { S('circle', { cx: d[0], cy: d[1], r: d[2], fill: w }, les); }); P(les, Sh.smooth([[-70, -10], [-54, -16], [-46, -2], [-56, 12], [-70, 10]], true), '#4a4f53'); [[-62, -6, 4.4], [-56, 3, 3.4], [-65, 5, 2.8]].forEach(function (d) { S('circle', { cx: d[0], cy: d[1], r: d[2], fill: w }, les); }); }
    if (kind === 'dai') [[-22, -40, 2.4], [16, -52, 2.2], [-6, 4, 2.6], [34, -30, 2], [-38, 20, 2.2], [8, 34, 2.4], [28, 22, 1.8]].forEach(function (d) { S('circle', { cx: d[0], cy: d[1], r: d[2], fill: w }, les); });
    if (kind === 'csdh') P(les, 'M22,-92 C62,-80 78,-40 77,2 C76,42 62,72 40,86 C52,64 54,36 54,2 C54,-36 44,-70 22,-92 Z', '#54595e');
    if (o.label !== false) { T(G, -90, -98, 'R', { 'font-size': 12, fill: '#cfd4d8' }); T(G, 82, -98, 'L', { 'font-size': 12, fill: '#cfd4d8' }); }
    return { g: G, les: les };
  };

  /* ---------- 胸廓正面（中线 x=0，宽约 260，高约 262） ---------- */
  // set({r 右肺萎陷 0–1, l 左肺萎陷, shift 纵隔移位 −1…1（正 = 移向画面右侧 = 病人左侧）, blood 右胸积血 0–1, bloodL, dia 右膈压低 0–1, breathe 呼吸幅度})
  A.chest = function (g, x, y, s, o) {
    o = o || {}; var G = grp(g, x, y, s), i;
    P(G, 'M-24,-14 C-26,12 -52,20 -92,30 C-120,40 -130,62 -128,96 C-122,150 -116,206 -114,262 L114,262 C116,206 122,150 128,96 C130,62 120,40 92,30 C52,20 26,12 24,-14 Z', 'var(--skin)', 'var(--skin-edge)', 1.3);
    var CR = 'M-20,38 C-52,30 -78,52 -90,104 C-98,146 -101,182 -98,226 C-78,196 -44,190 -14,206 C-16,160 -16,90 -20,38 Z', CL = 'M20,38 C52,30 78,52 90,104 C98,146 101,182 98,226 C78,200 50,196 26,210 C30,176 22,120 20,38 Z';
    var cavR = P(G, CR, 'var(--air)', 'var(--dura)', 1.6), cavL = P(G, CL, 'var(--air)', 'var(--dura)', 1.6);
    var BR = S('g', { 'clip-path': clipOf(G, CR) }, G), BL = S('g', { 'clip-path': clipOf(G, CL) }, G);
    var bR = S('rect', { x: -110, y: 240, width: 110, height: 0, fill: 'var(--blood)', 'fill-opacity': .85 }, BR), bL = S('rect', { x: 0, y: 240, width: 110, height: 0, fill: 'var(--blood)', 'fill-opacity': .85 }, BL);
    var LR = S('g', null, G), LL = S('g', null, G);
    var pr = P(LR, 'M-21,42 C-51,34 -75,55 -87,105 C-95,146 -98,180 -95,220 C-76,194 -44,187 -17,202 C-18,160 -18,90 -21,42 Z', 'var(--lung)', 'var(--lung-edge)', 1.4); P(LR, 'M-88,118 C-66,112 -42,116 -18,124 M-92,176 C-72,150 -48,128 -20,108', 'none', 'var(--lung-edge)', 1, { opacity: .8 });
    P(LL, 'M21,42 C51,34 75,55 87,105 C95,146 98,180 95,220 C77,197 52,192 29,205 C32,184 34,164 26,146 C20,120 20,90 21,42 Z', 'var(--lung)', 'var(--lung-edge)', 1.4); P(LL, 'M92,180 C72,150 48,124 22,100', 'none', 'var(--lung-edge)', 1, { opacity: .8 });
    var M = S('g', null, G);
    P(M, 'M-6,-14 L-6,72 L-26,96 M6,-14 L6,72 L26,96 M0,80 L-16,100 M0,80 L16,100', 'none', 'var(--mut)', 2.4);
    P(M, 'M-6,-14 L6,-14 L6,72 L-6,72 Z', 'color-mix(in srgb,var(--air) 70%,var(--pan2))', 'var(--mut)', 1.4); for (i = 0; i < 8; i++) P(M, 'M-5.5,' + (-6 + i * 10) + ' L5.5,' + (-6 + i * 10), 'none', 'var(--mut)', 1.4);
    P(M, 'M-15,112 C-26,132 -24,166 -10,184 C10,200 44,198 48,178 C50,156 34,126 12,110 C4,104 -8,104 -15,112 Z', 'color-mix(in srgb,var(--blood) 62%,var(--pan))', 'var(--blood)', 1.6); P(M, 'M2,110 C0,88 12,78 20,88 C28,98 26,110 24,118', 'none', 'color-mix(in srgb,var(--blood) 80%,var(--pan))', 7);
    var ribs = S('g', { opacity: o.ribs == null ? .55 : o.ribs }, G), RB = [];
    for (i = 0; i < 9; i++) { var yy = 34 + i * 21, wx = [52, 74, 86, 93, 98, 102, 104, 105, 104][i], pth = function (d) { return 'M' + d * 14 + ',' + (yy + (i > 5 ? 12 : 6)) + ' C' + d * (wx * .5) + ',' + (yy - 6) + ' ' + d * wx + ',' + (yy - 2) + ' ' + d * (wx + 3) + ',' + (yy + 15); }; RB.push([P(ribs, pth(-1), 'none', 'var(--bone-edge)', 4.6), P(ribs, pth(1), 'none', 'var(--bone-edge)', 4.6)]); }
    P(ribs, 'M-6,40 L6,40 L7,150 L0,164 L-7,150 Z', 'var(--bone)', 'var(--bone-edge)', 1.4); P(ribs, 'M-6,34 C-40,24 -70,26 -98,36 M6,34 C40,24 70,26 98,36', 'none', 'var(--bone-edge)', 6);
    var dR = P(G, '', 'none', 'var(--musc-edge)', 4), dL = P(G, '', 'none', 'var(--musc-edge)', 4);
    if (o.sides !== false) { T(G, -122, 6, '右', { 'font-size': 13, class: 't-mut' }); T(G, 110, 6, '左', { 'font-size': 13, class: 't-mut' }); }
    var api = { g: G, st: { r: 0, l: 0, shift: 0, blood: 0, bloodL: 0, dia: 0 }, ribs: RB, ribG: ribs, med: M, cavR: cavR, cavL: cavL, lungR: LR, lungL: LL, pr: pr };
    api.set = function (v) {
      var st = api.st, k; for (k in v) st[k] = v[k];
      var kr = 1 - .68 * st.r, kl = 1 - .68 * st.l, m = 24 * st.shift;
      LR.setAttribute('transform', 'translate(' + f(-24 + m * .8) + ',112) scale(' + f(kr * 100) / 100 + ') translate(24,-112)');
      LL.setAttribute('transform', 'translate(' + f(24 + m * .9) + ',112) scale(' + f((kl - (m > 0 ? m / 24 * .22 : 0)) * 100) / 100 + ',' + f(kl * 100) / 100 + ') translate(-24,-112)');
      M.setAttribute('transform', 'translate(' + f(m) + ',0)');
      bR.setAttribute('y', f(240 - 190 * st.blood)); bR.setAttribute('height', f(190 * st.blood)); bL.setAttribute('y', f(240 - 190 * st.bloodL)); bL.setAttribute('height', f(190 * st.bloodL));
      var d = 20 * st.dia; dR.setAttribute('d', 'M-99,230 C-80,' + f(192 + d) + ' -44,' + f(188 + d) + ' -12,208'); dL.setAttribute('d', 'M99,230 C80,200 50,196 24,212');
      return api;
    };
    api.set({}); api.at = function (px, py) { return [x + px * s, y + py * s]; };
    return api;
  };

  /* ---------- 泌尿系正面（中线 x=0，宽约 220，高约 340） ---------- */
  A.uro = function (g, x, y, s, o) {
    o = o || {}; var G = grp(g, x, y, s), hy = [o.hydroR || 0, o.hydroL || 0];
    P(G, 'M-8,0 L-8,150 L-34,196 M8,0 L8,150 L34,196', 'none', 'color-mix(in srgb,var(--blood) 45%,var(--pan))', 9, { opacity: .5 });
    var KD = 'M-58,20 C-84,16 -98,42 -96,70 C-95,98 -80,118 -60,112 C-48,108 -46,96 -52,84 C-58,72 -56,60 -50,50 C-44,36 -46,24 -58,20 Z';
    var kr = P(G, KD, 'var(--kid)', 'var(--kid-edge)', 1.8), kl = P(G, KD, 'var(--kid)', 'var(--kid-edge)', 1.8, { transform: 'scale(-1,1)' });
    function pelvis(h) { var a = 6 + 9 * h; return 'M-42,72 C-50,' + f(66 - a * .4) + ' -56,' + f(62 - a) + ' -66,' + f(56 - a) + ' C' + f(-74 - a * .5) + ',' + f(60 - a * .3) + ' ' + f(-76 - a * .6) + ',' + f(76 + a * .3) + ' -66,' + f(84 + a) + ' C-56,' + f(82 + a * .6) + ' -48,' + f(82 + a * .3) + ' -40,82 Z'; }
    var ur = 'M-42,77 C-34,96 -34,120 -36,150 C-38,186 -40,214 -18,238', col = 'var(--fat-edge)';
    var uR = P(G, ur, 'none', col, 5 + 6 * hy[0]), uL = P(G, ur, 'none', col, 5 + 6 * hy[1], { transform: 'scale(-1,1)' });
    var pR = P(G, pelvis(hy[0]), 'var(--fat)', col, 1.4), pL = P(G, pelvis(hy[1]), 'var(--fat)', col, 1.4, { transform: 'scale(-1,1)' });
    var urine = o.urine || 'var(--fat)', bl = P(G, '', 'var(--blad)', 'var(--blad-edge)', 3.4), fill = P(G, '', urine, 'none', 0, { opacity: .85 });
    var pro = P(G, 'M-17,294 C-20,304 -14,316 0,317 C14,316 20,304 17,294 C10,290 -10,290 -17,294 Z', 'color-mix(in srgb,var(--cn) 45%,var(--pan))', 'var(--cn)', 1.4), uth = P(G, 'M0,288 L0,340', 'none', col, 4.6);
    var api = { g: G, kr: kr, kl: kl, uR: uR, uL: uL, pR: pR, pL: pL, bl: bl, fill: fill, pro: pro, uth: uth };
    api.set = function (v) { var u = v.full == null ? .5 : v.full, h = 24 + 26 * u, w = 38 + 8 * u; bl.setAttribute('d', 'M0,290 C-' + f(w) + ',290 -' + f(w + 6) + ',' + f(290 - h) + ' -' + f(w * .55) + ',' + f(290 - h * 1.5) + ' C-10,' + f(288 - h * 1.72) + ' 10,' + f(288 - h * 1.72) + ' ' + f(w * .55) + ',' + f(290 - h * 1.5) + ' C' + f(w + 6) + ',' + f(290 - h) + ' ' + f(w) + ',290 0,290 Z'); fill.setAttribute('d', 'M0,286 C-' + f(w - 6) + ',286 -' + f(w) + ',' + f(290 - h * .9) + ' -' + f(w * .9) + ',' + f(290 - h * .95) + ' L' + f(w * .9) + ',' + f(290 - h * .95) + ' C' + f(w) + ',' + f(290 - h * .9) + ' ' + f(w - 6) + ',286 0,286 Z'); return api; };
    api.hydro = function (r, l) { pR.setAttribute('d', pelvis(r)); uR.setAttribute('stroke-width', f(5 + 6 * r)); pL.setAttribute('d', pelvis(l)); uL.setAttribute('stroke-width', f(5 + 6 * l)); };
    // 结石：side 'R'|'L'，u 为输尿管上的位置 0–1；或直接给坐标
    api.stone = function (side, u, r) { var pt = typeof u === 'number' ? uR.getPointAtLength(uR.getTotalLength() * u) : { x: u[0], y: u[1] }, sx = side === 'L' && typeof u === 'number' ? -pt.x : pt.x, Q = S('g', { transform: 'translate(' + f(sx) + ',' + f(pt.y) + ')' }, G); r = r || 5; P(Q, Sh.smooth([[-r, -1], [-r * .3, -r], [r * .8, -r * .7], [r, r * .4], [r * .1, r], [-r * .8, r * .6]], true), '#e9e3d2', '#6b5b3a', 1.4); return Q; };
    api.set({ full: o.full }); api.at = function (px, py) { return [x + px * s, y + py * s]; };
    if (o.sides !== false) { T(G, -104, 10, '右', { 'font-size': 13, class: 't-mut' }); T(G, 92, 10, '左', { 'font-size': 13, class: 't-mut' }); }
    return api;
  };

  /* ---------- 四腔心示意（宽约 300，高约 300；画面左 = 右心） ---------- */
  A.heart = function (g, x, y, s, o) {
    o = o || {}; var G = grp(g, x, y, s), V = 'color-mix(in srgb,var(--vein) 34%,var(--pan))', R = 'color-mix(in srgb,var(--blood) 34%,var(--pan))', W = 'var(--musc)', E = 'var(--musc-edge)';
    var api = { g: G };
    // 大血管（先画，压在心腔后面）
    api.svc = P(G, 'M-92,-150 L-92,-88', 'none', V, 26); P(G, 'M-105,-150 L-105,-80 M-79,-150 L-79,-84', 'none', 'var(--vein)', 1.6);
    api.ivc = P(G, 'M-96,40 L-96,128', 'none', V, 26); P(G, 'M-109,30 L-109,128 M-83,40 L-83,128', 'none', 'var(--vein)', 1.6);
    api.ao = P(G, 'M12,-20 C12,-70 6,-112 20,-128 C40,-146 78,-140 84,-108', 'none', R, 28); P(G, 'M-2,-24 C-2,-72 -10,-116 12,-138 C40,-162 96,-152 98,-108 M26,-24 C26,-70 22,-104 32,-116 C44,-128 66,-124 70,-108', 'none', 'var(--blood)', 1.6);
    api.pa = P(G, 'M-24,-16 C-26,-56 -20,-84 14,-96 C34,-102 46,-98 60,-92', 'none', V, 24); P(G, 'M-36,-16 C-40,-66 -30,-96 10,-108 C36,-115 52,-110 66,-104 M-12,-18 C-14,-48 -8,-74 18,-84 C36,-90 46,-86 56,-80', 'none', 'var(--vein)', 1.6);
    api.ra = P(G, 'M-48,-88 C-84,-100 -122,-78 -124,-36 C-124,-8 -108,8 -84,10 L-14,10 L-14,-76 C-24,-84 -36,-88 -48,-88 Z', V, 'var(--vein)', 3);
    api.la = P(G, 'M36,-84 C74,-96 118,-74 118,-34 C118,-8 104,8 82,10 L14,10 L14,-72 C20,-80 28,-84 36,-84 Z', R, 'var(--blood)', 3);
    api.rv = P(G, 'M-108,18 L-14,18 L-6,120 C-14,134 -30,138 -44,132 C-84,112 -108,70 -108,18 Z', V, W, 8);
    api.lv = P(G, 'M14,18 L106,18 C112,76 82,128 34,150 C18,156 4,146 2,128 Z', R, W, 17);
    api.sept = P(G, 'M0,18 L-2,126', 'none', W, 17); api.atr = P(G, 'M0,-74 L0,12', 'none', E, 7);
    P(G, 'M-104,14 L-72,22 M-20,14 L-52,22', 'none', E, 4); P(G, 'M20,14 L50,24 M100,14 L70,24', 'none', E, 4);
    api.at = function (px, py) { return [x + px * s, y + py * s]; };
    if (o.label !== false) [['右心房', -70, -34, 'var(--vein)'], ['左心房', 66, -34, 'var(--blood)'], ['右心室', -58, 62, 'var(--vein)'], ['左心室', 56, 70, 'var(--blood)']].forEach(function (l) { var t = T(G, l[1], l[2], l[0], { 'font-size': 14, 'font-weight': 700, 'text-anchor': 'middle' }); t.style.fill = 'color-mix(in srgb,' + l[3] + ' 60%,var(--ink))'; });
    // 缺损口
    api.hole = function (px, py, w, h) { return S('rect', { x: px - w / 2, y: py - h / 2, width: w, height: h, rx: 3, fill: 'var(--pan)', stroke: 'var(--sym)', 'stroke-width': 2 }, G); };
    return api;
  };

  /* ---------- 皮肤断面（宽 w，高约 150：表皮、乳头层、网状层、皮下脂肪、筋膜、肌肉） ---------- */
  A.skin = function (g, x, y, w, o) {
    o = o || {}; var G0 = grp(g, x, y, 1), H = o.h || 170, G = S('g', { 'clip-path': clipOf(G0, 'M-1,-40 L' + (w + 1) + ',-40 L' + (w + 1) + ',' + (H + 1) + ' L-1,' + (H + 1) + ' Z') }, G0), k = H / 170, i, ep = 14 * k, pa = 30 * k, de = 74 * k, fa = 132 * k, fs = 137 * k;
    S('rect', { x: 0, y: fs, width: w, height: H - fs, fill: 'var(--musc)' }, G); S('rect', { x: 0, y: fa, width: w, height: 5 * k, fill: 'var(--dura)' }, G);
    S('rect', { x: 0, y: de, width: w, height: fa - de, fill: 'var(--fat)' }, G); for (i = 0; i < w / 22; i++) for (var j = 0; j < 3; j++) S('ellipse', { cx: 11 + i * 22 + (j % 2) * 9, cy: de + (10 + j * 18) * k, rx: 11, ry: 8 * k, fill: 'none', stroke: 'var(--fat-edge)', 'stroke-width': .8 }, G);
    var dm = 'M0,' + ep, n = Math.round(w / 26); for (i = 0; i < n; i++) { var a = i * w / n, b = w / n; dm += ' C' + f(a + b * .25) + ',' + f(ep + 9 * k) + ' ' + f(a + b * .4) + ',' + f(ep + 9 * k) + ' ' + f(a + b * .5) + ',' + f(ep + 2) + ' C' + f(a + b * .6) + ',' + f(ep - 2) + ' ' + f(a + b * .85) + ',' + f(ep - 2) + ' ' + f(a + b) + ',' + ep; }
    P(G, 'M0,' + de + ' L0,' + ep + dm.slice(dm.indexOf(' ')) + ' L' + w + ',' + de + ' Z', 'color-mix(in srgb,var(--skin2) 78%,var(--blood))');
    P(G, dm + ' L' + w + ',0 L0,0 Z', 'var(--skin)', 'var(--skin-edge)', 1);
    S('line', { x1: 0, y1: pa, x2: w, y2: pa, stroke: 'var(--skin-edge)', 'stroke-dasharray': '4 4', 'stroke-width': 1 }, G);
    var api = { g: G, y: { ep: ep, pa: pa, de: de, fa: fa, H: H }, w: w };
    if (o.hair !== false) (o.hairs || [.22, .7]).forEach(function (u) { var hx = w * u; P(G, 'M' + (hx - 4) + ',0 C' + (hx - 5) + ',' + 40 * k + ' ' + (hx - 7) + ',' + 66 * k + ' ' + (hx - 6) + ',' + 80 * k + ' C' + (hx - 4) + ',' + 90 * k + ' ' + (hx + 4) + ',' + 90 * k + ' ' + (hx + 6) + ',' + 80 * k + ' C' + (hx + 7) + ',' + 66 * k + ' ' + (hx + 5) + ',' + 40 * k + ' ' + (hx + 4) + ',0 Z', 'color-mix(in srgb,var(--skin) 60%,var(--pan))', 'var(--skin-edge)', 1); P(G, 'M' + hx + ',' + 80 * k + ' C' + hx + ',' + 30 * k + ' ' + (hx + 2) + ',0 ' + (hx + 9) + ',' + (-24 * k), 'none', '#4a3238', 2.2); });
    S('rect', { x: 0, y: 0, width: w, height: H, fill: 'none', stroke: 'var(--line)', rx: 2 }, G);
    return api;
  };

  /* ---------- 体表分区（正、背面，用于九分法）。每人高 340，中线 x=0 ---------- */
  // 返回 zones: [{id, el, name}]；id 前缀 f=前 b=后
  A.body9 = function (g, x, y, s, side, o) {
    o = o || {}; var G = grp(g, x, y, s), Z = {}, front = side === 'f', p = side;
    function z(id, d, name) { var e = P(G, d, 'var(--skin)', 'var(--skin-edge)', 1.4); e.setAttribute('data-z', p + id); Z[p + id] = { el: e, name: name }; return e; }
    function two(id, d, name) { z(id + 'R', d, (front ? '右' : '左') + name); var m = d.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g, function (_, a, b) { return f(-a) + ',' + b; }); z(id + 'L', m, (front ? '左' : '右') + name); }
    z('head', front ? 'M-23,26 C-26,4 -14,-4 0,-4 C14,-4 26,4 23,26 C16,16 -16,16 -23,26 Z' : 'M0,-4 C16,-4 27,8 26,28 C25,42 14,54 0,54 C-14,54 -25,42 -26,28 C-27,8 -16,-4 0,-4 Z', '头（发部）');
    if (front) z('face', 'M-23,26 C-16,16 16,16 23,26 C25,42 14,56 0,56 C-14,56 -25,42 -23,26 Z', '面');
    z('neck', 'M-10,53 L10,53 L12,70 L-12,70 Z', '颈');
    z('trunk', front ? 'M-12,70 L12,70 C30,72 44,74 46,84 L41,112 C38,140 35,164 36,196 L-36,196 C-35,164 -38,140 -41,112 L-46,84 C-44,74 -30,72 -12,70 Z' : 'M-12,70 L12,70 C30,72 44,74 46,84 L41,112 C38,140 35,160 36,182 L-36,182 C-35,160 -38,140 -41,112 L-46,84 C-44,74 -30,72 -12,70 Z', front ? '躯干前面' : '躯干后面');
    if (front) z('peri', 'M-10,196 L10,196 L4,212 L-4,212 Z', '会阴'); else two('butt', 'M-1,183 L-36,183 C-40,196 -40,208 -36,216 L-1,216 Z', '臀');
    two('uarm', 'M-46,84 C-54,82 -60,92 -62,108 L-68,138 L-54,142 L-42,112 Z', '上臂'); two('farm', 'M-68,138 L-54,142 L-60,184 L-72,182 Z', '前臂'); two('hand', 'M-73,183 L-59,185 C-58,198 -60,210 -66,212 C-74,212 -77,198 -73,183 Z', '手');
    two('thigh', front ? 'M-36,197 L-11,197 L-4,213 L-6,266 L-31,266 C-36,240 -38,216 -36,197 Z' : 'M-36,217 L-3,217 L-6,266 L-31,266 C-35,248 -37,232 -36,217 Z', '大腿'); two('leg', 'M-31,267 L-6,267 L-10,322 L-24,322 C-30,302 -33,284 -31,267 Z', '小腿'); two('foot', 'M-24,323 L-10,323 L-9,336 C-16,342 -30,342 -30,334 Z', '足');
    if (front) { S('circle', { cx: -8, cy: 32, r: 1.8, fill: '#3b2c22' }, G); S('circle', { cx: 8, cy: 32, r: 1.8, fill: '#3b2c22' }, G); P(G, 'M-6,44 Q0,47 6,44', 'none', '#a2574c', 1.5); }
    return { g: G, z: Z, paint: function (id, c, op) { var q = Z[id]; if (q) { q.el.setAttribute('fill', c || 'var(--skin)'); q.el.setAttribute('fill-opacity', op == null ? 1 : op); } } };
  };
  // 每个小区占成人体表的百分比（九分法拆到前、后各一半；女性臀 6、足 6）
  A.pct = function (id, sex) {
    var k = id.slice(1).replace(/[RL]$/, ''), female = sex === 'f';
    return { head: 1.5, face: 3, neck: 1.5, trunk: 13, peri: 1, butt: female ? 3 : 2.5, uarm: 1.75, farm: 1.5, hand: 1.25, thigh: 5.25, leg: 3.25, foot: female ? 1.5 : 1.75 }[k];
  };

  // 可点选的烧伤面积图：正面、背面各一个人形，点一下算进、再点一下去掉。o:{sex, x1, x2, y, s, onChange(total, list)}
  A.burnPick = function (g, o) {
    var F = A.body9(g, o.x1, o.y, o.s, 'f'), B = A.body9(g, o.x2, o.y, o.s, 'b'), on = {}, api = { sex: o.sex || 'm', on: on };
    function each(fn) { [F, B].forEach(function (b) { for (var k in b.z) fn(k, b.z[k], b); }); }
    function upd() { var t = 0, l = []; each(function (k, z, b) { b.paint(k, on[k] ? 'var(--lesion)' : 'var(--skin)'); if (on[k]) { t += A.pct(k, api.sex); l.push(z.name); } }); api.total = Math.round(t * 100) / 100; if (o.onChange) o.onChange(api.total, l); }
    each(function (k, z) { z.el.style.cursor = 'pointer'; S('title', null, z.el).textContent = z.name; z.el.addEventListener('click', function () { api.user = true; on[k] = !on[k]; upd(); }); });
    api.set = function (ids) { for (var k in on) delete on[k]; ids.forEach(function (i) { on[i] = true; }); upd(); };
    api.setSex = function (s) { api.sex = s; upd(); };
    K.text(g, o.x1, o.y + 340 * o.s + 20, '正面', { size: 13.5, anchor: 'middle', cls: 't-mut' }); K.text(g, o.x2, o.y + 340 * o.s + 20, '背面', { size: 13.5, anchor: 'middle', cls: 't-mut' });
    upd(); return api;
  };
  A.both = function (p, list) { var r = []; list.forEach(function (n) { r.push(p + n + 'R', p + n + 'L'); }); return r; };

  /* ---------- 颈前部与甲状腺（中线 x=0，宽约 260，高约 250） ---------- */
  A.neck = function (g, x, y, s, o) {
    o = o || {}; var G = grp(g, x, y, s), api = { g: G }, i;
    P(G, 'M-66,-10 C-62,26 -66,70 -78,120 C-94,150 -124,164 -140,172 L-140,236 L140,236 L140,172 C124,164 94,150 78,120 C66,70 62,26 66,-10 Z', 'var(--skin)', 'var(--skin-edge)', 1.3);
    [-1, 1].forEach(function (d) { P(G, 'M' + d * 46 + ',-6 C' + d * 44 + ',50 ' + d * 50 + ',120 ' + d * 34 + ',206', 'none', 'color-mix(in srgb,var(--blood) 75%,var(--pan))', 9); P(G, 'M' + d * 58 + ',-6 C' + d * 57 + ',50 ' + d * 62 + ',120 ' + d * 46 + ',206', 'none', 'color-mix(in srgb,var(--vein) 70%,var(--pan))', 11); });
    P(G, 'M-15,70 L15,70 L15,232 L-15,232 Z', 'color-mix(in srgb,var(--air) 60%,var(--pan2))', 'var(--mut)', 1.4); for (i = 0; i < 13; i++) P(G, 'M-14,' + (78 + i * 12) + ' Q0,' + (82 + i * 12) + ' 14,' + (78 + i * 12), 'none', 'var(--mut)', 2.4);
    api.thc = P(G, 'M-25,8 L-22,46 C-14,56 14,56 22,46 L25,8 C16,14 6,14 0,22 C-6,14 -16,14 -25,8 Z', 'color-mix(in srgb,var(--csf) 60%,var(--pan))', 'var(--csf-edge)', 1.6); api.cri = P(G, 'M-17,58 Q0,64 17,58 L17,69 Q0,74 -17,69 Z', 'color-mix(in srgb,var(--csf) 60%,var(--pan))', 'var(--csf-edge)', 1.6);
    // 神经：喉返（虚线，在后方）、喉上神经外支
    api.rln = [P(G, 'M-20,232 C-20,190 -21,150 -19,96 L-17,72', 'none', 'var(--nerve)', 3, { 'stroke-dasharray': '6 4' }), P(G, 'M20,232 C20,190 21,150 19,96 L17,72', 'none', 'var(--nerve)', 3, { 'stroke-dasharray': '6 4' })];
    api.sln = [P(G, 'M-44,0 C-40,16 -34,28 -28,44 L-20,60', 'none', 'var(--sym)', 2.6), P(G, 'M44,0 C40,16 34,28 28,44 L20,60', 'none', 'var(--sym)', 2.6), P(G, 'M-42,6 C-36,8 -30,6 -26,4', 'none', 'var(--sym)', 2.6), P(G, 'M42,6 C36,8 30,6 26,4', 'none', 'var(--sym)', 2.6)];
    var ga = S('g', null, G), LOBE = 'M-12,88 C-22,84 -26,70 -28,54 C-30,42 -40,42 -44,56 C-50,80 -52,112 -44,132 C-38,144 -24,140 -18,126 C-14,118 -12,110 -10,106 Z'; api.gland = ga;
    api.lobeR = P(ga, LOBE, 'color-mix(in srgb,var(--blood) 48%,var(--skin))', 'var(--musc-edge)', 1.6, { 'fill-opacity': o.op || .92 }); api.lobeL = P(ga, LOBE, 'color-mix(in srgb,var(--blood) 48%,var(--skin))', 'var(--musc-edge)', 1.6, { transform: 'scale(-1,1)', 'fill-opacity': o.op || .92 }); api.isth = P(ga, 'M-14,88 C-6,92 6,92 14,88 L12,107 C6,110 -6,110 -12,107 Z', 'color-mix(in srgb,var(--blood) 48%,var(--skin))', 'var(--musc-edge)', 1.4, { 'fill-opacity': o.op || .92 });
    api.pt = [[-35, 74], [-34, 122], [35, 74], [34, 122]].map(function (a) { return S('ellipse', { cx: a[0], cy: a[1], rx: 5, ry: 3.8, fill: '#e8b730', stroke: '#8a6a12', 'stroke-width': 1 }, G); });
    api.sta = [P(G, 'M-46,18 C-40,30 -38,40 -37,50', 'none', 'var(--blood)', 3), P(G, 'M46,18 C40,30 38,40 37,50', 'none', 'var(--blood)', 3)]; api.ita = [P(G, 'M-47,146 C-40,140 -36,134 -30,128', 'none', 'var(--blood)', 3), P(G, 'M47,146 C40,140 36,134 30,128', 'none', 'var(--blood)', 3)];
    api.at = function (px, py) { return [x + px * s, y + py * s]; };
    return api;
  };

  /* ---------- 腰椎矢状面与穿刺（皮肤在右侧；宽约 330，高约 240） ---------- */
  A.lumbar = function (g, x, y, s, o) {
    o = o || {}; var G0 = grp(g, x, y, s), i, H = 240, G = S('g', { 'clip-path': clipOf(G0, 'M0,0 L330,0 L330,240 L0,240 Z') }, G0), api = { g: G0 };
    S('rect', { x: 0, y: 0, width: 330, height: H, fill: 'color-mix(in srgb,var(--musc) 35%,var(--pan))' }, G);
    S('rect', { x: 284, y: 0, width: 30, height: H, fill: 'var(--fat)' }, G); S('rect', { x: 314, y: 0, width: 16, height: H, fill: 'var(--skin)', stroke: 'var(--skin-edge)' }, G);
    S('rect', { x: 272, y: 0, width: 12, height: H, fill: 'color-mix(in srgb,var(--bone) 55%,var(--musc))' }, G);            // 棘上韧带
    for (i = 0; i < 4; i++) { var yy = -38 + i * 78; P(G, 'M8,' + (yy + 6) + ' C14,' + (yy + 14) + ' 14,' + (yy + 46) + ' 8,' + (yy + 54) + ' L84,' + (yy + 54) + ' C78,' + (yy + 46) + ' 78,' + (yy + 14) + ' 84,' + (yy + 6) + ' Z', 'var(--bone)', 'var(--bone-edge)', 1.4); P(G, 'M12,' + (yy + 58) + ' L82,' + (yy + 58) + ' L82,' + (yy + 80) + ' L12,' + (yy + 80) + ' Z', 'color-mix(in srgb,var(--csf) 45%,var(--pan))', 'var(--csf-edge)', 1); }
    S('rect', { x: 86, y: 0, width: 5, height: H, fill: 'var(--dura)', opacity: .6 }, G);
    api.sas = S('rect', { x: 96, y: 0, width: 50, height: H, fill: 'var(--csf)' }, G); for (i = 0; i < 5; i++) P(G, 'M' + (102 + i * 9) + ',0 C' + (106 + i * 9) + ',80 ' + (100 + i * 9) + ',160 ' + (104 + i * 9) + ',240', 'none', 'var(--nerve)', 2.2, { opacity: .8 });
    api.dura = P(G, 'M94,0 L94,240 M148,0 L148,240', 'none', 'var(--dura)', 3.4);
    api.eds = S('rect', { x: 150, y: 0, width: 16, height: H, fill: 'color-mix(in srgb,var(--fat) 75%,var(--pan))' }, G);
    api.lf = S('rect', { x: 166, y: 0, width: 9, height: H, fill: 'var(--sym)', 'fill-opacity': .85 }, G);
    for (i = 0; i < 4; i++) { var y2 = -46 + i * 78; P(G, 'M175,' + (y2 + 20) + ' L196,' + (y2 + 18) + ' L268,' + (y2 + 34) + ' C276,' + (y2 + 40) + ' 276,' + (y2 + 58) + ' 266,' + (y2 + 62) + ' L200,' + (y2 + 50) + ' L166,' + (y2 + 52) + ' L166,' + (y2 + 22) + ' Z', 'var(--bone)', 'var(--bone-edge)', 1.4); }
    api.gapY = o.gapY || 126; var nd = S('g', null, G0); api.needle = nd; S('line', { x1: 0, y1: 0, x2: 230, y2: 0, stroke: 'var(--ink)', 'stroke-width': 3.2 }, nd); S('rect', { x: 226, y: -7, width: 26, height: 14, rx: 3, fill: 'var(--acc)' }, nd); S('path', { d: 'M0,0 L10,-3 L10,3 Z', fill: 'var(--ink)' }, nd);
    // 针尖所在的横坐标
    api.tip = function (tx) { nd.setAttribute('transform', 'translate(' + f(tx) + ',' + api.gapY + ')'); return api; };
    api.tip(340); api.at = function (px, py) { return [x + px * s, y + py * s]; };
    api.LAY = { skin: 322, sub: 299, supra: 278, inter: 222, lf: 170, epi: 158, dura: 148, sas: 122 };
    return api;
  };

  /* ---------- 主动脉（中线 x=0，宽约 220，高约 340） ---------- */
  // set({from, to, p})：假腔沿中心线从 from 到 to，p 为进度
  A.aorta = function (g, x, y, s, o) {
    o = o || {}; var G = grp(g, x, y, s), MAIN = 'M-22,118 C-32,84 -34,40 -14,20 C8,0 44,2 52,34 C58,64 50,110 46,160 C42,216 32,262 18,330', wall = 'var(--blood)', lum = 'color-mix(in srgb,var(--blood) 38%,var(--pan))';
    P(G, 'M-62,122 C-74,150 -60,196 -22,206 C20,208 32,176 24,146 C18,126 2,112 -20,112 C-42,110 -56,112 -62,122 Z', 'color-mix(in srgb,var(--musc) 70%,var(--pan))', 'var(--musc-edge)', 1.6);
    [['M-14,22 C-20,2 -28,-12 -34,-26', 13], ['M10,8 C10,-8 8,-18 8,-30', 9.5], ['M32,10 C38,-4 42,-14 46,-26', 9.5]].forEach(function (b) { P(G, b[0], 'none', wall, b[1] + 3); P(G, b[0], 'none', lum, b[1]); });
    P(G, 'M-26,104 C-44,104 -52,116 -56,130 M-14,108 C2,112 8,126 10,140', 'none', wall, 3.4);
    [[36, 240, 1], [32, 262, -1], [30, 262, 1]].forEach(function (b) { P(G, 'M' + b[0] + ',' + b[1] + ' l' + b[2] * 34 + ',10', 'none', wall, 8); P(G, 'M' + b[0] + ',' + b[1] + ' l' + b[2] * 34 + ',10', 'none', lum, 5); });
    var ow = P(G, MAIN, 'none', wall, 33), lm = P(G, MAIN, 'none', lum, 28); P(G, 'M18,330 L-6,344 M18,330 L38,344', 'none', wall, 15); P(G, 'M18,330 L-6,344 M18,330 L38,344', 'none', lum, 11);
    P(G, 'M-78,212 C-40,196 60,196 104,214', 'none', 'var(--musc-edge)', 3.4, { 'stroke-dasharray': '8 5' });
    var fl = P(G, MAIN, 'none', 'color-mix(in srgb,var(--deep) 72%,#000)', 11, { opacity: 0 }), len = lm.getTotalLength(), off = 7.5;
    // 假腔沿外侧壁：把中心线整体外移
    function shifted(a, b) { var d = '', n = 60; for (var i = 0; i <= n; i++) { var u = L(a, b, i / n) * len, p = lm.getPointAtLength(u), q = lm.getPointAtLength(Math.min(len, u + 1)), dx = q.x - p.x, dy = q.y - p.y, m = Math.sqrt(dx * dx + dy * dy) || 1; d += (i ? ' L' : 'M') + f(p.x + dy / m * off) + ',' + f(p.y - dx / m * off); } return d; }
    var api = { g: G, main: lm, wall: ow, fl: fl };
    api.set = function (a, b, p) { if (p <= 0.01) { fl.setAttribute('opacity', 0); return api; } fl.setAttribute('d', shifted(a, L(a, b, p))); fl.setAttribute('opacity', 1); return api; };
    api.pt = function (u) { var p = lm.getPointAtLength(len * u); return [p.x, p.y]; }; api.at = function (px, py) { return [x + px * s, y + py * s]; };
    api.tear = function (u) { var p = api.pt(u); return P(G, 'M' + f(p[0] - 5) + ',' + f(p[1] - 5) + ' l10,10 M' + f(p[0] + 5) + ',' + f(p[1] - 5) + ' l-10,10', 'none', 'var(--sym)', 4); };
    return api;
  };

  /* ---------- 乳房矢状断面（宽约 230，高约 250；乳头朝左） ---------- */
  A.breast = function (g, x, y, s, o) {
    o = o || {}; var G = grp(g, x, y, s), api = { g: G }, i;
    S('rect', { x: 170, y: 0, width: 16, height: 250, fill: 'var(--musc)', stroke: 'var(--musc-edge)' }, G); S('rect', { x: 187, y: 14, width: 10, height: 100, fill: 'color-mix(in srgb,var(--musc) 75%,var(--pan))', stroke: 'var(--musc-edge)' }, G);
    for (i = 0; i < 4; i++) S('ellipse', { cx: 212, cy: 30 + i * 62, rx: 11, ry: 17, fill: 'var(--bone)', stroke: 'var(--bone-edge)' }, G);
    var SK = 'M168,8 C130,30 70,70 34,118 C26,126 22,130 14,132 C10,136 10,146 16,148 C24,150 28,152 34,160 C64,206 120,226 168,232 Z'; P(G, SK, 'var(--fat)', 'var(--skin-edge)', 3);
    api.coop = [[78, 82, 150, 62], [58, 104, 152, 92], [62, 186, 150, 176], [96, 206, 152, 204]].map(function (c) { return P(G, 'M' + c[0] + ',' + c[1] + ' Q' + (c[0] + c[2]) / 2 + ',' + ((c[1] + c[3]) / 2 + 5) + ' ' + c[2] + ',' + c[3], 'none', 'var(--bone-edge)', 2.4); });
    api.lob = [[118, 84], [130, 112], [132, 140], [126, 168], [112, 192]].map(function (c) { P(G, 'M' + c[0] + ',' + c[1] + ' C' + (c[0] - 40) + ',' + c[1] + ' 60,138 20,140', 'none', 'var(--cb)', 2.6); var q = S('g', null, G);[[0, 0], [10, -6], [10, 7], [19, 0]].forEach(function (e) { S('circle', { cx: c[0] + e[0], cy: c[1] + e[1], r: 7, fill: 'color-mix(in srgb,var(--cb) 45%,var(--pan))', stroke: 'var(--cb)' }, q); }); return q; });
    P(G, 'M34,118 C26,126 22,130 14,132 C10,136 10,146 16,148 C24,150 28,152 34,160', 'color-mix(in srgb,var(--cb) 50%,var(--skin))', 'var(--skin-edge)', 2.4);
    api.at = function (px, py) { return [x + px * s, y + py * s]; };
    return api;
  };

  /* ---------- 监护仪小条：数值 + 名称 ---------- */
  A.vital = function (g, x, y, w, name, val, unit, c) {
    var G = S('g', null, g); S('rect', { x: x, y: y, width: w, height: 44, rx: 8, fill: 'color-mix(in srgb,' + c + ' 9%,var(--pan))', stroke: 'color-mix(in srgb,' + c + ' 45%,var(--pan))' }, G);
    T(G, x + 9, y + 15, name, { 'font-size': 11, class: 't-mut' }); var t = T(G, x + 9, y + 36, val, { 'font-size': 19, 'font-weight': 700 }); t.style.fill = c; T(G, x + w - 8, y + 36, unit || '', { 'font-size': 10.5, 'text-anchor': 'end', class: 't-mut' });
    return { g: G, set: function (v) { t.textContent = v; } };
  };
  /* ---------- 头颈矢状面（脸朝左；约 230 × 330） ---------- */
  A.head = function (g, x, y, s) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), api = { g: G };
    P(G, 'M70,330 C74,280 74,250 66,232 C52,232 44,226 42,216 C38,212 36,206 40,202 C32,200 30,194 38,190 C32,186 34,180 40,176 C26,176 12,172 14,164 C22,148 36,132 40,112 C36,84 44,52 78,32 C130,6 196,22 214,84 C226,134 214,176 198,206 C190,240 196,290 204,330 Z', 'var(--skin)', 'var(--skin-edge)', 2);
    P(G, 'M58,74 C78,40 150,30 184,66 C206,96 204,146 176,160 C150,170 120,150 96,150 C66,148 50,110 58,74 Z', 'color-mix(in srgb,var(--brain) 70%,var(--skin))', 'var(--skin-edge)', 1.4);
    api.nose = P(G, 'M36,172 C50,160 96,152 134,158 C146,162 154,172 156,186 L156,248 C156,258 150,262 146,256 L142,236 C142,214 138,196 126,186 C104,178 60,180 40,178 Z', 'var(--air)', 'var(--mut)', 1.2);
    P(G, 'M38,194 C62,190 104,190 128,196 C136,206 140,220 140,236 L128,240 C120,214 96,202 40,202 Z', 'var(--air)', 'none');
    P(G, 'M44,184 C70,180 108,180 124,188 C134,196 138,206 136,212 C130,206 122,196 110,194 C88,190 62,190 44,191 Z', '#d58d8d', 'var(--skin-edge)', 1);
    api.tr = P(G, 'M126,248 L146,250 C144,280 138,300 134,330 L108,330 C114,300 122,276 126,248 Z', 'var(--air)', 'var(--csf-edge)', 2.4);
    P(G, 'M150,256 C152,284 150,306 148,330 L158,330 C162,300 162,280 160,252 Z', 'color-mix(in srgb,var(--musc) 60%,var(--skin))', 'var(--musc-edge)', 1.2);
    api.ton = P(G, '', '#c96b6f', '#8e3f47', 1.8);
    api.epi = P(G, 'M126,244 C124,232 130,222 138,220 C140,230 138,240 134,246 Z', '#e9b3a8', '#8e3f47', 1.4);
    api.vc = P(G, '', 'none', '#f7efe6', 4.4);
    api.set = function (o) {
      var b = o.tongue || 0, v = o.spasm || 0; api.ton.setAttribute('d', 'M50,214 C54,204 ' + (84 + 10 * b) + ',198 ' + (112 + 18 * b) + ',' + (206 + 2 * b) + ' C' + (126 + 24 * b) + ',' + (212 + 2 * b) + ' ' + (128 + 28 * b) + ',' + (226 + 6 * b) + ' ' + (124 + 28 * b) + ',' + (240 + 2 * b) + ' C' + (112 + 20 * b) + ',248 90,238 74,234 C60,230 48,226 50,214 Z');
      api.vc.setAttribute('d', 'M125,262 L' + (131 + 4 * v) + ',' + (266 - 2 * v) + ' M146,264 L' + (140 - 4 * v) + ',' + (267 - 2 * v)); return api;
    };
    api.set({}); api.at = function (px, py) { return [x + px * s, y + py * s]; };
    return api;
  };
  A.tube = function (H, col) { var G = H.g; P(G, 'M6,196 C44,192 92,190 122,206 C140,218 140,240 137,262 C134,284 128,300 124,322', 'none', '#fff', 11, { opacity: .9 }); P(G, 'M6,196 C44,192 92,190 122,206 C140,218 140,240 137,262 C134,284 128,300 124,322', 'none', col || '#3f7fb5', 7.5); var c = S('ellipse', { cx: 129, cy: 300, rx: 12, ry: 13, fill: 'var(--air)', stroke: '#3f7fb5', 'stroke-width': 2, transform: 'rotate(12 129 300)', 'fill-opacity': .8 }, G); return c; };

  /* ---------- 男性盆腔矢状面（腹侧在左；约 380 × 345） ---------- */
  // set({full 膀胱充盈 0–1, bph 前列腺增大 0–1})；seg(a,b,色,宽) 取尿道一段：前列腺部 0–.13，膜部 .13–.19，球部 .19–.42，阴茎部 .42–1
  A.pelvis = function (g, x, y, s, o) {
    o = o || {}; var G = grp(g, x, y, s), api = { g: G };
    P(G, 'M36,0 C28,60 24,112 42,152 C50,174 46,192 38,208 C24,240 14,300 18,332 C22,350 44,352 52,336 C62,300 74,264 84,250 C78,278 74,312 90,330 C106,348 134,342 142,320 C150,300 146,278 150,264 C182,270 218,274 248,278 C268,304 340,300 380,258 L380,0 Z', 'var(--skin)', 'var(--skin-edge)', 1.8);
    api.rect = P(G, 'M300,0 C286,40 256,80 246,124 C240,160 246,196 262,226 C266,240 262,262 256,276', 'none', 'var(--musc)', 34, { opacity: .85 }); P(G, 'M300,0 C286,40 256,80 246,124 C240,160 246,196 262,226 C266,240 262,262 256,276', 'none', 'color-mix(in srgb,var(--musc) 40%,var(--pan))', 20);
    P(G, 'M330,40 C318,80 312,120 322,160 C328,186 322,204 314,216', 'none', 'var(--bone)', 22); P(G, 'M330,40 C318,80 312,120 322,160 C328,186 322,204 314,216', 'none', 'var(--bone-edge)', 1.4);
    api.pub = S('ellipse', { cx: 94, cy: 152, rx: 20, ry: 34, fill: 'var(--bone)', stroke: 'var(--bone-edge)', 'stroke-width': 2, transform: 'rotate(24 94 152)' }, G);
    api.ugd = P(G, 'M112,190 C140,200 200,206 238,212', 'none', 'var(--musc-edge)', 9);
    api.scr = P(G, 'M92,288 C88,318 100,330 116,328 C130,326 134,308 128,290 C120,276 98,274 92,288 Z', 'color-mix(in srgb,var(--fat) 40%,var(--bone))', 'var(--bone-edge)', 1.6); P(G, 'M126,284 C140,292 138,320 122,330', 'none', 'color-mix(in srgb,var(--musc) 60%,var(--fat))', 7);
    api.bl = P(G, '', 'var(--blad)', 'var(--blad-edge)', 6); api.ur = P(G, '', 'var(--fat)', 'none', 0, { opacity: .9 });
    api.pro = P(G, '', 'color-mix(in srgb,var(--cn) 48%,var(--pan))', 'var(--cn)', 2);
    var UP = 'M178,150 C179,164 177,182 174,202 C170,218 150,232 126,232 C100,232 80,220 68,238 C54,262 44,300 36,336';
    P(G, UP, 'none', 'color-mix(in srgb,var(--musc) 55%,var(--skin))', 21, { opacity: .55 }); api.uw = P(G, UP, 'none', 'var(--fat-edge)', 9); api.uth = P(G, UP, 'none', 'color-mix(in srgb,var(--fat) 70%,var(--pan))', 5.5); api.pin = P(G, '', 'none', 'color-mix(in srgb,var(--cn) 48%,var(--pan))', 5);
    var n = api.uth.getTotalLength();
    api.pt = function (u) { var p = api.uth.getPointAtLength(n * u); return [p.x, p.y]; };
    api.seg = function (a, b, c, w, m) { var d = '', i, p; for (i = 0; i <= 30; i++) { p = api.pt(L(a, b, i / 30)); d += (i ? ' L' : 'M') + f(p[0]) + ',' + f(p[1]); } return P(G, d, 'none', c, w, m || {}); };
    api.set = function (v) {
      var u = v.full == null ? .4 : v.full, b = v.bph || 0, w = 34 + 34 * u, h = 40 + 74 * u, cy = 146 - 10 * b;
      api.bl.setAttribute('d', 'M178,' + f(cy + 4) + ' C' + f(178 - w) + ',' + f(cy) + ' ' + f(178 - w * 1.25) + ',' + f(cy - h) + ' ' + f(172 - w * .3) + ',' + f(cy - h) + ' C' + f(178 + w * .9) + ',' + f(cy - h * 1.02) + ' ' + f(178 + w * 1.1) + ',' + f(cy - 6) + ' 178,' + f(cy + 4) + ' Z');
      api.ur.setAttribute('d', 'M178,' + f(cy - 2) + ' C' + f(182 - w) + ',' + f(cy - 6) + ' ' + f(184 - w * 1.2) + ',' + f(cy - h * .82) + ' ' + f(172 - w * .3) + ',' + f(cy - h * .84) + ' C' + f(178 + w * .84) + ',' + f(cy - h * .86) + ' ' + f(178 + w * .98) + ',' + f(cy - 12) + ' 178,' + f(cy - 2) + ' Z');
      var r = 21 + 15 * b, q = 19 + 13 * b; api.pro.setAttribute('d', 'M' + f(178 - r) + ',' + f(172) + ' C' + f(178 - r) + ',' + f(172 - q * 1.25) + ' ' + f(178 + r * 1.1) + ',' + f(172 - q * 1.25) + ' ' + f(178 + r * 1.1) + ',172 C' + f(178 + r * 1.1) + ',' + f(172 + q) + ' ' + f(178 - r) + ',' + f(172 + q) + ' ' + f(178 - r) + ',172 Z');
      api.pin.setAttribute('d', b > .05 ? 'M173.5,152 V192 M182.5,152 V192' : ''); api.pin.setAttribute('stroke-width', f(5.2 * b)); return api;
    };
    api.set({ full: o.full, bph: o.bph }); api.at = function (px, py) { return [x + px * s, y + py * s]; };
    return api;
  };

  A.P = P; A.grp = grp; A.clipOf = clipOf; A.f = f; A.lerp = L;
  window.Anat = A;
})();
