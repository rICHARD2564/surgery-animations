/* 外科学图解 · 解剖示意图库（window.Anat）。每个函数画进一个 <g>，返回带 set() / at() 的对象，方便逐帧改变形
   图中方位按临床惯例：画面左侧 = 病人右侧 */
(function () {
  'use strict';
  var A = window.Atlas, mx = A.mx, S = window.Shell.S, DK = A.DK;
  /* ---------- 心脏四腔剖面（A.heart 坐标：房室环 y=14，室间隔 x=0，心尖约 (46,162)） ---------- */
  A.heart = function (g, o) {
    o = o || {}; var R = {}, VE = 'var(--h-ven)', AR = 'var(--h-art)', MU = 'var(--musc)', V = 'var(--vein)', B = 'var(--blood)', IV = '#efe2cf';
    var G = S('g', { class: 'flat' }, g);
    // 后方：下腔静脉、肺静脉、主动脉
    R.ivc = A.tube(G, 'M-97,2 L-97,132', 27, V, { ends: [0, 1] });
    A.tube(G, 'M158,-66 C142,-61 126,-55 98,-50', 15, B, { ends: [1, 0] }); A.tube(G, 'M159,-16 C142,-19 126,-24 98,-28', 15, B, { ends: [1, 0] });
    A.tube(G, 'M17,-160 C18,-150 22,-142 28,-130', 12, B, { ends: [1, 0] }); A.tube(G, 'M47,-162 C46,-154 46,-148 47,-136', 10, B, { ends: [1, 0] }); A.tube(G, 'M76,-160 C72,-152 68,-146 63,-133', 10.5, B, { ends: [1, 0] });
    R.ao = A.tube(G, 'M12,-14 C12,-70 6,-112 20,-128 C40,-146 78,-140 85,-108 C88,-92 88,-78 88,-60', 29, B);
    R.pa = A.tube(G, 'M-24,-10 C-26,-56 -20,-84 14,-96 C34,-102 46,-98 64,-91', 25, V, { ends: [0, 1] }); A.tube(G, 'M-34,-97 C-22,-98 -8,-96 8,-92', 14, V, { ends: [1, 0] });
    R.svc = A.tube(G, 'M-92,-156 C-91,-130 -92,-100 -94,-70', 27, V, { ends: [1, 0] });
    // 心房：外壁连成一整块，腔再挖出来
    var dA = 'M-108,-93 C-131,-88 -146,-62 -145,-34 C-144,-8 -132,14 -106,20 L98,20 C122,16 135,-8 134,-38 C133,-70 108,-95 70,-99 C46,-102 22,-96 2,-80 C-18,-98 -42,-104 -66,-101 C-82,-99 -94,-97 -108,-93 Z';
    var am = A.solid(G, dA, MU, { ao: 12, rim: 2.6, edge: mx(MU, 48, DK), sw: 1.1 });
    function atr(d, c) { return A.solid(am.inner, d, c, { ao: 22, aoo: .6, rim: 1.8, edge: mx(MU, 45, DK), sw: 1 }); }
    var ra = atr('M-103,-85 C-122,-80 -136,-58 -135,-33 C-134,-9 -121,9 -100,12 L-12,12 C-8,-8 -8,-50 -11,-68 C-24,-84 -44,-93 -65,-92 C-80,-91 -91,-89 -103,-85 Z', VE);
    var la = atr('M12,-66 C24,-82 46,-91 69,-89 C101,-85 123,-64 124,-37 C125,-11 111,9 92,12 L12,12 C8,-8 8,-48 12,-66 Z', AR); R.ra = ra.body; R.la = la.body;
    ['M-128,-56 C-117,-53 -108,-48 -103,-40', 'M-131,-38 C-120,-36 -110,-31 -105,-24', 'M-129,-20 C-119,-19 -111,-14 -107,-8'].forEach(function (d) { A.line(ra.inner, d, mx(MU, 55, VE), 2.2, .5); });   // 梳状肌
    S('ellipse', { cx: -17, cy: -34, rx: 5, ry: 12, fill: mx(VE, 62, DK), 'fill-opacity': .5 }, ra.inner);   // 卵圆窝
    A.shade(la.inner, 'M112,-58 C122,-50 122,-18 110,-10 C104,-26 104,-44 112,-58 Z', .35, 4);   // 肺静脉开口
    // 心室肌
    var dV = 'M-128,12 C-133,58 -104,108 -56,137 C-28,153 6,170 40,167 C88,162 130,108 130,40 C130,28 127,19 121,11 C80,16 40,14 0,15 C-44,15 -90,16 -128,12 Z';
    var vt = A.solid(G, dV, MU, { ao: 26, aoo: .5, rim: 3.4 });
    ['M124,48 C120,92 90,140 48,158', 'M116,60 C110,98 84,136 50,150', 'M-120,44 C-112,86 -78,118 -36,140'].forEach(function (d) { A.line(vt.inner, d, mx(MU, 55, DK), 1, .28); });
    // 心腔
    function cav(d, c) { var q = A.solid(vt.inner, d, c, { ao: 18, aoo: .6, rim: 1.6, edge: mx(MU, 45, DK), sw: 1.2 }); return q; }
    var dRV = 'M-115,17 C-118,58 -94,98 -52,121 C-40,128 -24,134 -17,127 C-11,118 -13,64 -13,17 Z', dLV = 'M16,17 C12,56 12,104 27,133 C33,143 44,145 53,137 C84,110 104,66 105,17 Z';
    var rv = cav(dRV, VE), lv = cav(dLV, AR); R.rv = rv.body; R.lv = lv.body;
    // 肉柱、乳头肌、腱索、瓣叶
    ['M-98,64 C-90,66 -84,70 -80,76', 'M-84,88 C-76,88 -70,92 -66,98', 'M-60,110 C-54,106 -48,106 -42,110', 'M-13,92 C-22,92 -30,96 -36,104', 'M-13,66 C-20,67 -26,70 -30,75'].forEach(function (d) { A.line(rv.inner, d, mx(MU, 74, DK), 4.6, .6); A.line(rv.inner, d, mx(MU, 88, 'var(--hi)'), 2, .55); });
    ['M18,96 C24,98 28,104 30,112', 'M92,72 C86,74 82,80 80,86', 'M30,130 C34,124 40,122 46,124', 'M74,108 C70,108 66,112 64,116'].forEach(function (d) { A.line(lv.inner, d, mx(MU, 74, DK), 4.6, .6); A.line(lv.inner, d, mx(MU, 88, 'var(--hi)'), 2, .55); });
    function pap(I, d) { A.solid(I, d, MU, { ao: 6, rim: 1.4, sw: .8 }); }
    function cho(I, a) { a.forEach(function (l) { A.line(I, l, IV, .8, .8); }); }
    cho(rv.inner, ['M-70,72 L-86,32', 'M-70,72 L-74,34', 'M-69,72 L-58,34', 'M-28,84 L-48,34', 'M-28,84 L-38,32']); pap(rv.inner, 'M-90,102 C-84,88 -76,76 -70,70 C-66,78 -66,92 -72,108 Z'); pap(rv.inner, 'M-16,106 C-20,94 -25,86 -28,82 C-33,90 -34,102 -28,114 Z');
    cho(lv.inner, ['M42,78 L30,32', 'M42,78 L42,36', 'M43,78 L52,38', 'M80,72 L70,38', 'M80,72 L82,34', 'M81,72 L93,30']); pap(lv.inner, 'M22,120 C28,102 36,86 42,76 C48,88 48,108 40,124 Z'); pap(lv.inner, 'M92,92 C90,82 85,74 80,70 C74,80 70,96 72,110 Z');
    function leaf(d) { S('path', { d: d, fill: IV, stroke: mx(IV, 50, DK), 'stroke-width': .8, 'stroke-linejoin': 'round' }, G); }
    leaf('M-116,11 C-104,14 -88,20 -74,37 C-90,32 -104,26 -116,19 Z'); leaf('M-10,11 C-22,14 -38,21 -50,38 C-36,33 -20,27 -10,20 Z');
    leaf('M14,11 C28,14 44,22 55,40 C40,35 24,28 14,20 Z'); leaf('M107,11 C94,14 80,21 68,40 C82,35 98,27 107,19 Z');
    // 房室沟脂肪
    ['M-134,8 C-126,2 -118,6 -112,12 C-118,20 -128,20 -133,16 Z', 'M126,6 C118,2 110,6 104,12 C110,20 121,20 128,15 Z'].forEach(function (d) { A.solid(G, d, 'var(--fat)', { ao: 5, rim: 1.2, sw: .8 }); });
    R.g = G; return R;
  };
})();
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, Atlas = window.Atlas, A = {}, uid = 0;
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
    var cereb = P(B, '', br, be, 1.3), stem = P(B, '', 'color-mix(in srgb,var(--brain) 80%,var(--gm))', be, 1.3), hl = P(B, 'M0,0 L1,1 L0,1 Z', 'var(--wm)', be, 1.5, { class: 'flat' }), hr = P(B, 'M0,0 L1,1 L0,1 Z', 'var(--wm)', be, 1.5, { class: 'flat' }), RL = Atlas.ribbon(B, 'M0,0 L1,1 L0,1 Z', { w: 8, step: 27, len: 24, seed: 11, ao: 18, skip: function (x, y) { return x > -16 && y > 20 || y > 176; } }), RR = Atlas.ribbon(B, 'M0,0 L1,1 L0,1 Z', { w: 8, step: 27, len: 24, seed: 23, ao: 18, skip: function (x, y) { return x < 16 && y > 20 || y > 176; } });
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
      RL.set(hl.getAttribute('d')); RR.set(hr.getAttribute('d')); if (0) gy.setAttribute('d', 'M-60,30 q8,14 -4,28 M-98,66 q18,6 20,22 M-118,112 q22,0 28,14 M-104,152 q16,-8 30,0 M-30,26 q-4,16 6,26' + ' M' + f(60 - e * .1) + ',30 q-8,14 4,28 M' + f(98 - e * .5 - c) + ',66 q-18,6 -20,22 M' + f(116 - e * .9 - c) + ',112 q-22,0 -28,14 M' + f(104 - e * .4 - c * .6) + ',152 q-16,-8 -30,0 M30,26 q4,16 -6,26');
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
    Atlas.heartExt(S('g', { transform: 'translate(10,150) scale(.52)' }, M));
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
    o = o || {}; var G = grp(g, x, y, s), hy = [o.hydroR || 0, o.hydroL || 0], mx = Atlas.mx, DK = Atlas.DK, KD = 'var(--kid)', CO = 'var(--fat-edge)', i;
    // 后方大血管：腹主动脉、下腔静脉、肾动静脉
    var V = S('g', { class: 'flat', opacity: .82 }, G);
    ['M-8,60 C-22,56 -36,58 -52,66', 'M-8,60 C6,55 28,54 52,64'].forEach(function (d) { Atlas.tube(V, d, 5.5, 'var(--vein)'); }); Atlas.tube(V, 'M-9,0 V150 C-9,164 -24,182 -36,198', 10, 'var(--vein)', { ends: [1, 0] }); Atlas.tube(V, 'M-9,146 C-8,162 8,184 22,200', 8, 'var(--vein)');
    ['M8,52 C-10,50 -30,54 -52,62', 'M8,52 C22,49 38,52 52,59'].forEach(function (d) { Atlas.tube(V, d, 4, 'var(--blood)'); }); Atlas.tube(V, 'M8,0 V146 C8,162 24,182 36,198', 9.5, 'var(--blood)', { ends: [1, 0] }); Atlas.tube(V, 'M8,142 C7,160 -8,182 -20,198', 7.5, 'var(--blood)');
    var KP = 'M-58,18 C-84,13 -100,40 -98,69 C-97,99 -80,121 -59,114 C-47,109 -45,96 -51,85 C-57,73 -56,61 -50,51 C-44,36 -45,23 -58,18 Z';
    function kidney(m) {
      var q = S('g', { transform: m < 0 ? 'scale(-1,1)' : null }, G);
      Atlas.solid(q, 'M-60,20 C-70,2 -50,-4 -42,4 C-36,12 -42,24 -52,24 Z', 'var(--fat)', { ao: 6, rim: 1.4, sw: .9 });   // 肾上腺
      var k = Atlas.solid(q, KP, KD, { ao: 13, aoo: .55, rim: 2.4, sw: 1.2 }), J = k.inner; Atlas.line(J, KP, mx(KD, 60, '#ffe6da'), 1.6, .5).setAttribute('transform', 'translate(3.4,1.6) scale(.965,.97)');
      for (i = 0; i < 8; i++) {   // 肾锥体
        var a = (100 + i * 23) * Math.PI / 180, cx = -61, cy = 67, c = Math.cos(a), t = Math.sin(a), rx = 29, ry = 40, px = -t, py = c, bx = cx + c * rx, by = cy + t * ry, ax = cx + c * 10, ay = cy + t * 16, w = 6.4;
        P(J, 'M' + f(ax) + ',' + f(ay) + ' C' + f(ax + (bx - ax) * .5 + px * w * .5) + ',' + f(ay + (by - ay) * .5 + py * w * .5) + ' ' + f(bx + px * w) + ',' + f(by + py * w) + ' ' + f(bx + px * w * .8 + c * 1.5) + ',' + f(by + py * w * .8 + t * 1.5) + ' C' + f(bx + c * 5) + ',' + f(by + t * 5) + ' ' + f(bx + c * 5) + ',' + f(by + t * 5) + ' ' + f(bx - px * w * .8 + c * 1.5) + ',' + f(by - py * w * .8 + t * 1.5) + ' C' + f(bx - px * w) + ',' + f(by - py * w) + ' ' + f(ax + (bx - ax) * .5 - px * w * .5) + ',' + f(ay + (by - ay) * .5 - py * w * .5) + ' ' + f(ax) + ',' + f(ay) + ' Z', mx(KD, 58, '#3a0d08'), mx(KD, 36, DK), .7);
        Atlas.line(J, 'M' + f(ax) + ',' + f(ay) + ' L' + f(bx) + ',' + f(by) + ' M' + f(ax + px) + ',' + f(ay + py) + ' L' + f(bx + px * 3.4) + ',' + f(by + py * 3.4) + ' M' + f(ax - px) + ',' + f(ay - py) + ' L' + f(bx - px * 3.4) + ',' + f(by - py * 3.4), mx(KD, 50, '#ffd8c8'), .6, .35);
      }
      return q;
    }
    var kr = kidney(1), kl = kidney(-1);
    function pelvis(h) { var a = 6 + 9 * h; return 'M-42,72 C-50,' + f(66 - a * .4) + ' -56,' + f(62 - a) + ' -66,' + f(56 - a) + ' C' + f(-74 - a * .5) + ',' + f(60 - a * .3) + ' ' + f(-76 - a * .6) + ',' + f(76 + a * .3) + ' -66,' + f(84 + a) + ' C-56,' + f(82 + a * .6) + ' -48,' + f(82 + a * .3) + ' -40,82 Z'; }
    var ur = 'M-42,77 C-34,96 -34,120 -36,150 C-38,186 -40,214 -18,238', FT = 'filter:' + Sh.fx('tube', 1.35), UF = 'var(--ureter)';
    var uR = P(G, ur, 'none', UF, 5.4 + 6 * hy[0], { style: FT, class: 'flat' }), uL = P(G, ur, 'none', UF, 5.4 + 6 * hy[1], { transform: 'scale(-1,1)', style: FT, class: 'flat' });
    var PF = 'filter:' + Atlas.inner(5), pR = P(G, pelvis(hy[0]), 'var(--fat)', CO, 1.2, { style: PF, class: 'flat' }), pL = P(G, pelvis(hy[1]), 'var(--fat)', CO, 1.2, { transform: 'scale(-1,1)', style: PF, class: 'flat' });
    var urine = o.urine || 'var(--fat)', bl = P(G, '', mx('var(--musc)', 64, 'var(--blad)'), mx('var(--musc)', 78, 'var(--blad)'), 7, { style: 'filter:' + Atlas.inner(8), class: 'flat' }), fill = P(G, '', urine, 'none', 0, { opacity: .9, style: 'filter:' + Atlas.inner(7), class: 'flat' });
    var pro = P(G, 'M-18,293 C-22,304 -15,317 0,318 C15,317 22,304 18,293 C10,289 -10,289 -18,293 Z', mx('var(--cn)', 48, 'var(--musc)'), mx('var(--cn)', 50, DK), 1.2, { style: 'filter:' + Atlas.inner(5), class: 'flat' }), uth = P(G, 'M0,288 L0,340', 'none', UF, 5, { style: FT, class: 'flat' });
    var api = { g: G, kr: kr, kl: kl, uR: uR, uL: uL, pR: pR, pL: pL, bl: bl, fill: fill, pro: pro, uth: uth };
    api.set = function (v) { var u = v.full == null ? .5 : v.full, h = 24 + 26 * u, w = 38 + 8 * u; bl.setAttribute('d', 'M0,290 C-' + f(w) + ',290 -' + f(w + 6) + ',' + f(290 - h) + ' -' + f(w * .55) + ',' + f(290 - h * 1.5) + ' C-10,' + f(288 - h * 1.72) + ' 10,' + f(288 - h * 1.72) + ' ' + f(w * .55) + ',' + f(290 - h * 1.5) + ' C' + f(w + 6) + ',' + f(290 - h) + ' ' + f(w) + ',290 0,290 Z'); fill.setAttribute('d', 'M0,286 C-' + f(w - 6) + ',286 -' + f(w) + ',' + f(290 - h * .9) + ' -' + f(w * .9) + ',' + f(290 - h * .95) + ' L' + f(w * .9) + ',' + f(290 - h * .95) + ' C' + f(w) + ',' + f(290 - h * .9) + ' ' + f(w - 6) + ',286 0,286 Z'); return api; };
    api.hydro = function (r, l) { pR.setAttribute('d', pelvis(r)); uR.setAttribute('stroke-width', f(5.4 + 6 * r)); pL.setAttribute('d', pelvis(l)); uL.setAttribute('stroke-width', f(5.4 + 6 * l)); };
    // 结石：side 'R'|'L'，u 为输尿管上的位置 0–1；或直接给坐标
    api.stone = function (side, u, r) { var pt = typeof u === 'number' ? uR.getPointAtLength(uR.getTotalLength() * u) : { x: u[0], y: u[1] }, sx = side === 'L' && typeof u === 'number' ? -pt.x : pt.x, Q = S('g', { transform: 'translate(' + f(sx) + ',' + f(pt.y) + ')', class: 'flat' }, G); r = r || 5; P(Q, Sh.smooth([[-r, -1], [-r * .3, -r], [r * .8, -r * .7], [r, r * .4], [r * .1, r], [-r * .8, r * .6]], true), '#e9dfc2', '#6b5b3a', 1, { style: 'filter:' + Atlas.inner(3) }); return Q; };
    api.set({ full: o.full }); api.at = function (px, py) { return [x + px * s, y + py * s]; };
    if (o.sides !== false) { T(G, -110, 10, '右', { 'font-size': 13, class: 't-mut' }); T(G, 98, 10, '左', { 'font-size': 13, class: 't-mut' }); }
    return api;
  };

  /* ---------- 四腔心示意（宽约 300，高约 300；画面左 = 右心） ---------- */
  A.heart = function (g, x, y, s, o) {
    o = o || {}; var G = grp(g, x, y, s), H = Atlas.heart(G, o), api = { g: G };
    ['svc', 'ivc', 'ao', 'pa', 'ra', 'la', 'rv', 'lv'].forEach(function (k) { api[k] = H[k]; });
    api.at = function (px, py) { return [x + px * s, y + py * s]; };
    if (o.label !== false) [['右心房', -74, -30], ['左心房', 66, -30], ['右心室', -52, 60], ['左心室', 60, 62]].forEach(function (l) { T(G, l[1], l[2], l[0], { 'font-size': 14, 'font-weight': 700, 'text-anchor': 'middle', class: 'onfig' }); });
    // 缺损口：把间隔挖通，两侧留圆钝的断端
    api.hole = function (px, py, w, h) {
      var Q = S('g', { class: 'flat' }, G), id = 'hg' + (++uid), lg = S('linearGradient', { id: id, x1: 0, y1: 0, x2: 1, y2: 0 }, Q);
      S('stop', { offset: 0, style: 'stop-color:var(--h-ven)' }, lg); S('stop', { offset: 1, style: 'stop-color:var(--h-art)' }, lg);
      S('rect', { x: px - w / 2 - 1, y: py - h / 2, width: w + 2, height: h, fill: 'url(#' + id + ')' }, Q);
      [-1, 1].forEach(function (k) { S('path', { d: 'M' + (px - w / 2) + ',' + (py + k * h / 2) + ' Q' + px + ',' + (py + k * (h / 2 - 7)) + ' ' + (px + w / 2) + ',' + (py + k * h / 2), fill: 'var(--musc)', stroke: 'var(--sym)', 'stroke-width': 2, 'stroke-linecap': 'round' }, Q); });
      return Q;
    };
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
    o = o || {}; var G = grp(g, x, y, s), Z = {}, front = side === 'f', p = side, FG = Atlas.fig, cid = 'z9' + (++uid), PF = { cx: 0, top: 7, chin: 61.6, hw: 22.6, eyeY: 33, eyeX: 10, noseY: 43.4, mouthY: 50, mouthW: 7.4 };
    P(S('clipPath', { id: cid }, G), FG.sil); var BG = S('g', { class: 'flat' }, G); Atlas.skinBody(BG, { back: !front });
    var HB = 'M0,.5 C15,.5 26.5,11 25.6,31 C25,43 19,54 10.5,59.500 C4,62.500 -4,62.500 -10.5,59.500 C-19,54 -25,43 -25.6,31 C-26.5,11 -15,.5 0,.5 Z'.replace(/\.500/g, '.5');
    if (front) { Atlas.faceBase(BG, PF, {}); Atlas.lips(BG, 0, 50, 7); Atlas.line(BG, 'M-6.8,50.2 Q0,51.6 6.8,50.2', '#6d2a26', .95); [-1, 1].forEach(function (k) { Atlas.eyeball(BG, k * 10, 33, 4.7, k); Atlas.brow(BG, k * 10.2, 26.8, 5.4, k); }); Atlas.faceHair(BG, PF); }
    else { [-1, 1].forEach(function (k) { Atlas.solid(BG, 'M' + k * 22 + ',29 C' + k * 28 + ',26 ' + k * 29 + ',36 ' + k * 25 + ',43 Z', 'var(--skin)', { ao: 3, rim: .8, sw: .8 }); }); Atlas.solid(BG, HB, '#4a372e', { ao: 12, rim: 2.4, sw: .8, fill: 'url(#g-hair)' }); Atlas.line(BG, 'M0,3 C-9,14 -15,30 -12,52 M0,3 C-4,16 -6,34 -4,57 M0,3 C5,16 7,34 5,57 M0,3 C10,14 16,30 13,52 M-3,3 C-14,10 -21,22 -20,38 M4,3 C15,10 22,22 21,38', '#a98a74', .8, .32); }
    function z(id, d, name, free) { var e = P(G, d, 'var(--skin)', 'var(--skin-edge)', .9, { class: 'flat z9', 'stroke-dasharray': '2.4 2' }); if (!free) e.setAttribute('clip-path', 'url(#' + cid + ')'); e.setAttribute('data-z', p + id); Z[p + id] = { el: e, name: name }; return e; }
    function two(id, d, name) { z(id + 'R', d, (front ? '右' : '左') + name); z(id + 'L', Atlas.mir(d), (front ? '左' : '右') + name); }
    if (front) { z('face', Atlas.facePath(PF), '面', 1); z('head', Atlas.hairPath(PF), '头（发部）', 1); G.insertBefore(Z.fface.el, null); G.insertBefore(Z.fhead.el, null); } else z('head', HB, '头（发部）', 1);
    var nk = z('neck', 'M-15,54 L15,54 L17,71 L-17,71 Z', '颈'); G.insertBefore(nk, Z[p + 'head'].el); if (front) G.insertBefore(nk, Z.fface.el);
    z('trunk', front ? 'M-17,71 L17,71 L41,75 L44,98 L41.4,111 L45,130 L46,205 L40.8,205 C30,212 14,219 6,221 L-6,221 C-14,219 -30,212 -40.8,205 L-46,205 L-45,130 L-41.4,111 L-44,98 L-41,75 Z' : 'M-17,71 L17,71 L41,75 L44,98 L41.4,111 L45,130 L45,188 L-45,188 L-45,130 L-41.4,111 L-44,98 L-41,75 Z', front ? '躯干前面' : '躯干后面');
    if (front) z('peri', 'M-6,214 L6,214 L3,230 L-3,230 Z', '会阴'); else two('butt', 'M0,188 L-46,188 L-46,221 C-32,233 -12,233 0,227 Z', '臀');
    two('uarm', 'M-41,75 L-64,70 L-82,150 L-50,157 L-41.4,111 L-44,98 Z', '上臂'); two('farm', 'M-82,150 L-50,157 L-54,199 L-84,199 Z', '前臂'); two('hand', 'M-86,199 L-50,199 L-50,240 L-86,240 Z', '手');
    two('thigh', front ? 'M-46,205 L-40.8,205 C-30,212 -14,219 -6,221 L-2,228 L-2,284 L-46,284 Z' : 'M-46,221 C-32,233 -12,233 0,227 L0,284 L-46,284 Z', '大腿'); two('leg', 'M-46,284 L-2,284 L-2,327 L-46,327 Z', '小腿'); two('foot', 'M-46,327 L-2,327 L-2,346 L-46,346 Z', '足');
    return { g: G, z: Z, paint: function (id, c, op) { var q = Z[id]; if (q) { q.el.setAttribute('fill', c || 'var(--skin)'); q.el.setAttribute('fill-opacity', (op == null ? 1 : op) * .8); } } };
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
    o = o || {}; var G = grp(g, x, y, s), api = { g: G }, i, mx = Atlas.mx, DK = Atlas.DK, id = 'nk' + (++uid), MU = 'var(--musc)', CT = 'var(--cart)', B = S('g', { class: 'flat' }, G);
    // 皮肤轮廓向下淡出，不留生硬的切边
    var rg = S('radialGradient', { id: id + 'g', gradientUnits: 'userSpaceOnUse', cx: 0, cy: 74, r: 178 }, B); S('stop', { offset: .72, 'stop-color': '#fff' }, rg); S('stop', { offset: 1, 'stop-color': '#000' }, rg);
    S('rect', { x: -200, y: -20, width: 400, height: 280, fill: 'url(#' + id + 'g)' }, S('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -200, y: -20, width: 400, height: 280 }, B));
    var M = S('g', { mask: 'url(#' + id + ')' }, B), sk = Atlas.solid(M, 'M-67,-12 C-62,20 -63,56 -69,88 C-75,114 -94,132 -122,143 C-146,152 -160,160 -170,176 L-176,250 L176,250 L170,176 C160,160 146,152 122,143 C94,132 75,114 69,88 C63,56 62,20 67,-12 Z', 'var(--skin)', { ao: 26, rim: 3.4, sw: 1.1, edge: mx('var(--skin)', 52, '#4a1c10') });
    [-1, 1].forEach(function (k) { var d = 'M' + k * 34 + ',214 C' + k * 64 + ',204 ' + k * 96 + ',196 ' + k * 150 + ',172'; Atlas.soft(sk.inner, d, mx('var(--skin)', 44, '#4a1c10'), 7, .5, 2.4).setAttribute('transform', 'translate(0,5)'); Atlas.soft(sk.inner, d, '#fff4e6', 5, .34, 2); });
    // 切开颈阔肌、牵开胸锁乳突肌后的术野
    var WN = 'M-60,-12 C-55,30 -56,80 -52,120 C-48,160 -42,196 -37,240 L37,240 C42,196 48,160 52,120 C56,80 55,30 60,-12 Z'; S('path', { d: WN, fill: mx(MU, 46, DK), stroke: mx('var(--skin)', 40, '#4a1c10'), 'stroke-width': 1.4, style: 'filter:' + Atlas.inner(11) }, M);
    ['M-67,-12 C-62,30 -63,80 -60,120 C-56,160 -48,200 -41,240 L-27,240 C-37,196 -46,158 -50,118 C-54,80 -53,30 -57,-12 Z'].forEach(function (d) { [d, Atlas.mir(d)].forEach(function (q, k) { var m = Atlas.solid(M, q, MU, { ao: 6, rim: 1.6, sw: .9 }), a = 'M-61,-10 C-57,30 -58,80 -54,120 C-50,160 -42,200 -34,238 M-59,-10 C-55,30 -56,80 -52,120 C-48,160 -40,200 -31,238'; Atlas.line(m.inner, k ? Atlas.mir(a) : a, mx(MU, 50, DK), .7, .5); }); });
    [1, -1].forEach(function (d) { Atlas.tube(B, 'M' + d * 46 + ',-10 C' + d * 44 + ',50 ' + d * 50 + ',120 ' + d * 34 + ',212', 9, 'var(--blood)', { ends: [1, 0] }); Atlas.tube(B, 'M' + d * 57.5 + ',-10 C' + d * 56.5 + ',50 ' + d * 61 + ',120 ' + d * 45 + ',212', 11.5, 'var(--vein)', { ends: [1, 0] }); });
    // 气管与软骨环
    Atlas.tube(M, 'M0,66 V244', 31, mx('var(--gut)', 70, CT)); var rd = ''; for (i = 0; i < 13; i++) rd += 'M-15,' + (78 + i * 12.6) + ' C-9,' + (83 + i * 12.6) + ' 9,' + (83 + i * 12.6) + ' 15,' + (78 + i * 12.6);
    Atlas.line(M, rd, mx(CT, 44, DK), 7.4, .8); Atlas.line(M, rd, CT, 5.8, 1); Atlas.line(M, rd, mx(CT, 40, '#fff'), 1.8, .7).setAttribute('transform', 'translate(-1,-1.4)');
    api.thc = Atlas.solid(B, 'M-26,6 C-25,20 -24,34 -22,46 C-14,56 14,56 22,46 C24,34 25,20 26,6 C17,12 6,13 0,23 C-6,13 -17,12 -26,6 Z', CT, { ao: 9, rim: 2, sw: 1.1 }).body; Atlas.soft(B, 'M0,24 V50', mx(CT, 46, DK), 2, .5, .8);
    api.cri = Atlas.solid(B, 'M-17,57 C-10,62 10,62 17,57 L17.5,69 C10,75 -10,75 -17.5,69 Z', CT, { ao: 5, rim: 1.4, sw: 1 }).body; Atlas.soft(B, 'M-20,51 C-10,58 10,58 20,51', MU, 3, .6, .7);
    // 神经：喉返（虚线，在后方）、喉上神经外支
    api.rln = [P(G, 'M-20,232 C-20,190 -21,150 -19,96 L-17,72', 'none', 'var(--nerve)', 3, { 'stroke-dasharray': '6 4' }), P(G, 'M20,232 C20,190 21,150 19,96 L17,72', 'none', 'var(--nerve)', 3, { 'stroke-dasharray': '6 4' })];
    api.sln = [P(G, 'M-44,0 C-40,16 -34,28 -28,44 L-20,60', 'none', 'var(--sym)', 2.6), P(G, 'M44,0 C40,16 34,28 28,44 L20,60', 'none', 'var(--sym)', 2.6), P(G, 'M-42,6 C-36,8 -30,6 -26,4', 'none', 'var(--sym)', 2.6), P(G, 'M42,6 C36,8 30,6 26,4', 'none', 'var(--sym)', 2.6)];
    var ga = S('g', null, G), TH = mx('var(--blood)', 50, 'var(--skin2)'), TE = mx(TH, 48, DK), ST = 'filter:' + Atlas.inner(9), LOBE = 'M-12,88 C-22,84 -26,70 -28,54 C-30,41 -41,41 -45,56 C-51,80 -53,112 -45,132 C-38,145 -24,141 -18,126 C-14,118 -12,110 -10,106 Z'; api.gland = ga;
    function lobe(d, tr) { return P(ga, d, Atlas.grad(TH, { k: 'th' }), TE, 1.2, { 'fill-opacity': o.op || .96, transform: tr, class: 'flat', style: ST }); }
    api.lobeR = lobe(LOBE); api.lobeL = lobe(LOBE, 'scale(-1,1)'); api.isth = lobe('M-15,87 C-6,92 6,92 15,87 L13,108 C6,111 -6,111 -13,108 Z');
    [1, -1].forEach(function (k) { Atlas.line(ga, 'M' + -k * 40 + ',58 C' + -k * 36 + ',74 ' + -k * 38 + ',96 ' + -k * 33 + ',116 M' + -k * 44 + ',84 C' + -k * 38 + ',90 ' + -k * 34 + ',88 ' + -k * 28 + ',92 M' + -k * 40 + ',122 C' + -k * 34 + ',116 ' + -k * 30 + ',118 ' + -k * 24 + ',114', mx(TH, 40, DK), 1, .4).setAttribute('class', 'flat'); });
    api.pt = [[-35, 74], [-34, 122], [35, 74], [34, 122]].map(function (a) { return S('ellipse', { cx: a[0], cy: a[1], rx: 5, ry: 3.8, fill: '#e2ae3c', stroke: '#7a5a14', 'stroke-width': .8, class: 'flat', style: 'filter:' + Atlas.inner(2.4) }, G); });
    function art(d) { return P(G, d, 'none', 'var(--blood)', 3.4, { class: 'flat', style: 'filter:' + Sh.fx('tube', .9) }); }
    api.sta = [art('M-46,18 C-40,30 -38,40 -37,50'), art('M46,18 C40,30 38,40 37,50')]; api.ita = [art('M-47,146 C-40,140 -36,134 -30,128'), art('M47,146 C40,140 36,134 30,128')];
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
    api.gapY = o.gapY || 126; var nd = S('g', null, G0); api.needle = nd; Atlas.line(nd, 'M0,0 L206,0', '#4b555c', 4).setAttribute('stroke-linecap', 'butt'); Atlas.line(nd, 'M3,-.6 L206,-.6', '#e8eef1', 2.2).setAttribute('stroke-linecap', 'butt'); S('path', { d: 'M-1,2 L10,-2 L10,2 Z', fill: '#f6fafb', stroke: '#4b555c', 'stroke-width': .6, class: 'flat' }, nd); Atlas.solid(nd, 'M203,-3 L210,-7.5 L224,-7.5 C227,-7.5 227,7.5 224,7.5 L210,7.5 L203,3 Z', '#5f9fb5', { ao: 4, rim: 1.4, sw: 1 });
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
    Atlas.heartExt(S('g', { transform: 'translate(-24,156) scale(.62)' }, G), { vessels: false });
    [['M-14,22 C-20,2 -28,-12 -34,-26', 13], ['M10,8 C10,-8 8,-18 8,-30', 9.5], ['M32,10 C38,-4 42,-14 46,-26', 9.5]].forEach(function (b) { P(G, b[0], 'none', wall, b[1] + 3); P(G, b[0], 'none', lum, b[1]); });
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
    P(G, 'M58,74 C78,40 150,30 184,66 C206,96 204,146 176,160 C150,170 120,150 96,150 C66,148 50,110 58,74 Z', 'var(--cortex)', 'var(--brain-edge)', 1.4, { class: 'flat' }); Atlas.brainLat(G, { clip: G.lastChild.getAttribute('d'), k: .36, map: Atlas.latBox([54, 202, 40, 163]) });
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
