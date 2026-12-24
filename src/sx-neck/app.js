/* 颈部疾病图解：按人卫《外科学》第 10 版第二十五章（p232–244）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;

  /* 声带（从上往下看，上方是前）：set(左开, 右开, 松弛)；0 = 中线，1 = 张开 */
  // 喉镜所见（上为前）：会厌、室带、声带、杓状软骨、声门下气管环。set(画面左、右侧外展 0–1, 松弛)
  function cords(g, x, y, s) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat', transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), MC = '#b8666b', B = A.solid(G, A.ell(0, 0, 62, 70), MC, { ao: 26, aoo: .6, rim: 3, sw: 2, edge: '#54212a' }), I = B.inner;
    [1, -1].forEach(function (k) { A.soft(I, 'M' + k * 47 + ',-8 C' + k * 52 + ',18 ' + k * 46 + ',44 ' + k * 30 + ',58', '#2f0b12', 13, .5, 5); A.solid(I, 'M' + k * 6 + ',-46 C' + k * 24 + ',-34 ' + k * 42 + ',-6 ' + k * 49 + ',34 C' + k * 52 + ',46 ' + k * 40 + ',52 ' + k * 34 + ',42 C' + k * 34 + ',12 ' + k * 22 + ',-22 ' + k * 6 + ',-46 Z', mx(MC, 84, '#ffd9d0'), { ao: 10, aoo: .5, rim: 2, sw: 1, edge: '#7a3a42' }); });   // 梨状隐窝、室带
    var gl = A.solid(I, 'M0,-48 L1,46 L-1,46 Z', '#120709', { ao: 0, rim: 0, sw: 1, edge: '#54212a' }); [-6, 10, 25, 39].forEach(function (v, i) { A.line(gl.inner, 'M-34,' + (v - 5) + ' Q0,' + (v + 9) + ' 34,' + (v - 5), '#c98f88', 4.4, .3 - i * .05); }); A.soft(gl.inner, 'M0,-10 V46', '#000', 16, .5, 6);
    var mk = function () { return A.solid(I, 'M0,0 L1,0 L0,1 Z', '#f6ede4', { ao: 7, aoo: .32, rim: 1.6, sw: 1.1, edge: '#b98f84' }); }, a = mk(), b = mk(), va = A.line(I, 'M0,0', '#d38a82', .8, .7), AR = [-1, 1].map(function (k) { var W = S('g', null, I); A.solid(W, 'M' + k * -4 + ',-6 C' + k * 6 + ',-14 ' + k * 22 + ',-8 ' + k * 24 + ',4 C' + k * 24 + ',14 ' + k * 6 + ',16 ' + k * -3 + ',9 Z', mx(MC, 72, '#ffd9d0'), { ao: 8, aoo: .45, rim: 2.2, sw: 1.1, edge: '#7a3a42' }); return W; });
    A.solid(G, 'M-41,-52 C-30,-72 30,-72 41,-52 C36,-41 22,-47 0,-47 C-22,-47 -36,-41 -41,-52 Z', '#dc9a8f', { ao: 11, aoo: .5, rim: 2.6, sw: 1.3, edge: '#8a4a44' }); A.line(G, 'M-26,-56 C-16,-62 -8,-60 0,-55 C8,-60 16,-62 26,-56 M-16,-52 C-10,-56 -4,-56 0,-52 M16,-52 C10,-56 4,-56 0,-52', '#b0544f', .9, .6);   // 会厌
    return { g: G, set: function (l, r, lax) {
      lax = lax || 0; var xl = -3 - 27 * l, xr = 3 + 27 * r, bw = 9 * lax; gl.set('M0,-46 Q' + (xl * .5 - bw) + ',0 ' + xl + ',46 L' + xr + ',46 Q' + (xr * .5 + bw) + ',0 0,-46 Z'); a.set('M0,-46 Q' + (xl * .5 - bw) + ',0 ' + xl + ',46 L' + (xl - 17) + ',44 Q' + (xl * .5 - 15 - bw * .4) + ',-6 -4,-48 Z'); b.set('M0,-46 Q' + (xr * .5 + bw) + ',0 ' + xr + ',46 L' + (xr + 17) + ',44 Q' + (xr * .5 + 15 + bw * .4) + ',-6 4,-48 Z');
      va.setAttribute('d', 'M-3,-40 Q' + (xl * .5 - 8 - bw * .7) + ',-2 ' + (xl - 9) + ',36 M3,-40 Q' + (xr * .5 + 8 + bw * .7) + ',-2 ' + (xr + 9) + ',36'); AR[0].setAttribute('transform', 'translate(' + (xl - 1) + ',48)'); AR[1].setAttribute('transform', 'translate(' + (xr + 1) + ',48)');
    } };
  }

  /* ---------- 解剖 ---------- */
  function figAnat(F, q) {
    var N = A.neck(F, 210, 54, 1.42), t = function (px, py, lx, ly, s, c, a, ms) { var p = N.at(px, py); q.show(X.tag(F, p[0], p[1], lx, ly, s, { color: c, size: 14, anchor: a || 'start' }), ms); };
    t(-19, 170, 20, 412, '喉返神经\n走气管食管沟', C.amber, 'start', 900); t(28, 44, 300, 60, '喉上神经外支\n贴着上极', C.purple, 'start', 2000); t(-34, 122, 20, 330, '甲状旁腺\n背面，常 4 枚', C.green, 'start', 3100); t(37, 44, 318, 118, '甲状腺上动脉', C.red, 'start', 4000); t(40, 140, 316, 330, '甲状腺下动脉', C.red, 'start', 4600); K.text(F, 210, 456, '峡部在第 2–4 气管软骨环前', { size: 14.5, bold: true, anchor: 'middle' });
    q.tick = function (t0) { var k = Math.floor(t0 / 400) % 2; N.rln.forEach(function (r) { r.setAttribute('stroke-width', t0 < 2000 ? 3 + 2 * k : 3); }); N.sln.forEach(function (r) { r.setAttribute('stroke-width', t0 > 2000 && t0 < 3100 ? 2.6 + 2.4 * k : 2.6); }); N.pt.forEach(function (r) { r.setAttribute('rx', t0 > 3100 && t0 < 4000 ? 5 + 3 * k : 5); }); };
  }

  /* ---------- 单纯性甲状腺肿 ---------- */
  function figGoiter(F, q) {
    var B = [['缺碘', 60, C.blue], ['甲状腺素↓', 156, C.amber], ['TSH↑', 254, C.red], ['代偿性肿大', 352, C.purple]]; B.forEach(function (b, i) { q.show(K.box(F, b[1] - 42, 20, 84, 38, b[0], { color: b[2], size: 14, bold: true }).g, 200 + i * 600); if (i) q.show(K.arrow(F, b[1] - 55, 39, b[1] - 44, 39, { color: C.mut, w: 3 }), 200 + i * 600); });
    var N = A.neck(F, 210, 96, 1.2), ga = N.gland, nd = [[-40, 78, 0], [-30, 110, 0], [36, 90, 0], [30, 122, 0]].map(function (n) { return S('circle', { cx: n[0], cy: n[1], r: 0, fill: '#d9905a', stroke: '#8a4a22', 'stroke-width': 1.4 }, ga); }), lb = K.text(F, 210, 408, '', { size: 16.5, bold: true, anchor: 'middle' });
    q.show(X.tag(F, 210, 300, 22, 372, '压气管：呼吸困难', { color: C.red, size: 13.5, anchor: 'start' }), 5400); q.show(X.tag(F, 233, 320, 398, 372, '压喉返神经：声嘶', { color: C.amber, size: 13.5, anchor: 'end' }), 6200); K.text(F, 210, 440, '随吞咽上下移动', { size: 15, bold: true, anchor: 'middle', color: C.green });
    q.tick = function (t) { var u = pr(t, 1600, 4200), v = pr(t, 4400, 6800), k = 1 + .42 * u, sw = 4 * Math.sin(t / 700); ga.setAttribute('transform', 'translate(0,' + (sw - 98 * (k - 1)).toFixed(1) + ') scale(' + k.toFixed(3) + ')'); nd.forEach(function (n, i) { n.setAttribute('r', ((9 - i % 2 * 2) * v).toFixed(1)); }); lb.textContent = v > .1 ? '时间久了：结节性甲状腺肿' : '早期：弥漫、对称、柔软'; lb.style.fill = v > .1 ? C.purple : C.blue; };
  }

  /* ---------- 甲亢 ---------- */
  function drawHyper(g, q) {
    var D = [['原发性甲亢', C.red, '最常见（Graves 病）', ['20–40 岁', '双侧**弥漫、对称**肿大', '常伴**突眼**']], ['继发性甲亢', C.amber, '结节性甲状腺肿多年后', ['40 岁以上', '**结节性**、不对称，无突眼', '易发生**心肌损害**']], ['高功能腺瘤', C.blue, '自主性高功能结节', ['少见，无突眼', '周围腺体正常或**萎缩**']]];
    D.forEach(function (d, i) { var x = 20 + i * 204, G = S('g', null, g), N; S('rect', { x: x, y: 52, width: 196, height: 284, rx: 14, class: 'pc' }, G); K.text(G, x + 98, 80, d[0], { size: 17.5, bold: true, anchor: 'middle', color: d[1] }); K.text(G, x + 98, 100, d[2], { size: 13, anchor: 'middle' }); var cp = A.clipOf(G, 'M' + (x + 10) + ',108 h176 v110 h-176 Z'), I = S('g', { 'clip-path': cp }, G); N = A.neck(I, x + 98, 96, .62); if (i === 0) N.gland.setAttribute('transform', 'translate(0,-34) scale(1.38)'); if (i === 1) { N.gland.setAttribute('transform', 'translate(0,-24) scale(1.26)'); [[-38, 74, 8], [-28, 104, 6], [34, 96, 9], [40, 70, 5]].forEach(function (n) { S('circle', { cx: n[0], cy: n[1], r: n[2], fill: '#d9905a', stroke: '#8a4a22' }, N.gland); }); } if (i === 2) { N.gland.setAttribute('opacity', .55); S('circle', { cx: 34, cy: 96, r: 15, fill: C.red, stroke: '#7a1a1a', 'stroke-width': 2 }, N.g); }
      var y = 246; d[3].forEach(function (s) { y = X.rich(G, x + 14, y, '• ' + s, { size: 14, width: 174, lh: 20, hl: d[1] === C.amber ? C.acc : C.amber }) + 3; }); q.show(G, 200 + i * 1000); });
    // BMR 计算器
    var st = { hr: 110, pp: 60, user: false }, L = {}; S('rect', { x: 634, y: 52, width: 306, height: 284, rx: 14, class: 'pc' }, g); K.text(g, 787, 80, '基础代谢率', { size: 17.5, bold: true, anchor: 'middle' }); K.text(g, 787, 104, '（脉率 + 脉压）− 111', { size: 16, bold: true, anchor: 'middle', color: C.amber }); L.f = K.text(g, 787, 136, '', { size: 15.5, anchor: 'middle' }); L.v = K.text(g, 787, 190, '', { size: 48, bold: true, anchor: 'middle' }); L.t = K.text(g, 787, 220, '', { size: 18, bold: true, anchor: 'middle' });
    var X0 = 656, W = 262, XX = function (v) { return X0 + W * cl(v + 10, 0, 90) / 90; }; [[-10, 10, '正常', C.green], [20, 30, '轻', C.amber], [30, 60, '中', C.orange], [60, 80, '重', C.red]].forEach(function (z) { S('rect', { x: XX(z[0]), y: 252, width: XX(z[1]) - XX(z[0]), height: 26, fill: K.mix(z[3], 48), stroke: z[3] }, g); K.text(g, (XX(z[0]) + XX(z[1])) / 2, 270, z[2], { size: 13.5, bold: true, anchor: 'middle' }); }); [10, 20, 30, 60].forEach(function (v) { K.text(g, XX(v), 296, '+' + v, { size: 12.5, anchor: 'middle' }); }); var PT = P(g, 'M0,0 l-8,-12 h16 Z', C.acc); K.text(g, 787, 322, '安静、空腹时测', { size: 13, anchor: 'middle', cls: 't-mut' });
    function show() { var b = st.hr + st.pp - 111, k = b <= 10 ? ['正常（±10%）', C.green] : b < 20 ? ['临界', C.teal] : b < 30 ? ['轻度甲亢', C.amber] : b < 60 ? ['中度甲亢', C.orange] : ['重度甲亢', C.red]; L.f.textContent = '脉率 ' + st.hr + '，脉压 ' + st.pp; L.v.textContent = (b > 0 ? '+' : '') + b + '%'; L.v.style.fill = k[1]; L.t.textContent = k[0]; L.t.style.fill = k[1]; PT.setAttribute('transform', 'translate(' + XX(b).toFixed(1) + ',249)'); }
    show(); if (Sh.mode !== 'shot') [['脉率', 'hr', 60, 160], ['脉压', 'pp', 30, 100]].forEach(function (d) { Sh.addCtrlLabel(d[0]); var e = Sh.E('input', { type: 'range', min: d[2], max: d[3], step: 1, value: st[d[1]], 'aria-label': d[0] }, Sh.ui.extra); e.addEventListener('input', function () { st.user = true; st[d[1]] = +e.value; show(); }); });
    X.row(g, q, { x: 20, y: 348, w: 920, h: 178, fill: true, t0: 3800, step: 1100, cards: [['最重要的两个指标', ['**脉率增快、脉压增大**：判断病情和疗效', '脉率常 >100 次/分，睡着也快'], C.red], ['化验', ['**TSH** 是筛查第一线指标', '早期 **T₃** 升得早；**FT₃、FT₄** 直接反映功能', '摄碘：2 h >25% 或 24 h >50%，高峰提前'], C.blue], ['手术指征', ['**继发性甲亢、高功能腺瘤**', '**中度以上**原发性甲亢', '压迫症状、胸骨后；药物或碘 131 复发、难坚持；疑恶变'], C.green], ['不能做', ['老年、严重器质性疾病不能耐受', '妊娠早、晚期为相对禁忌'], C.purple]] });
    var EX = [[120, 70], [75, 40], [100, 36], [104, 50]], last = -1; q.tick = function (t) { if (st.user) return; var k = Math.floor(t / 2200) % 4; if (k === last) return; last = k; st.hr = EX[k][0]; st.pp = EX[k][1]; show(); };
  }

  /* ---------- 术前碘剂 ---------- */
  function drawPrep(g, q) {
    var X0 = 60, W = 520, BY = 262, n = 14, BR = [], i; K.text(g, 60, 74, '复方碘化钾溶液：每次几滴（每日 3 次）', { size: 15.5, bold: true }); S('line', { x1: X0 - 6, x2: X0 + W, y1: BY, y2: BY, stroke: 'var(--mut)', 'stroke-width': 1.5 }, g);
    for (i = 0; i < n; i++) { var v = Math.min(16, 3 + i), x = X0 + i * W / n; var r = S('rect', { x: x + 3, y: BY, width: W / n - 6, height: 0, rx: 4, fill: K.mix(C.amber, 60) }, g), t = K.text(g, x + W / n / 2, BY - v * 10 - 6, String(v), { size: 14, bold: true, anchor: 'middle' }); BR.push([r, v * 10, 500 + i * 230]); q.show(t, 900 + i * 230); K.text(g, x + W / n / 2, BY + 18, String(i + 1), { size: 12, anchor: 'middle', cls: 't-mut' }); } K.text(g, X0 + W, BY + 38, '第几天；到 16 滴后维持，共约 2 周', { size: 13.5, anchor: 'end', cls: 't-mut' });
    X.stack(g, q, { x: 606, y: 52, w: 334, h: 254, t0: 2600, step: 1300, cards: [['碘剂的作用（历年简答）', ['抑制甲状腺素**释放**（**不抑制合成**）', '**减少血流**，腺体缩小变硬，术中少出血', '有助于预防术后甲状腺危象'], C.amber], ['谁不能随便吃碘', ['**不准备手术的不要吃**：停药后大量释放，症状更重', '继发性甲亢、高功能腺瘤不常规用'], C.red]] });
    X.row(g, q, { x: 20, y: 318, w: 920, h: 158, fill: true, t0: 5200, step: 1100, cards: [['① 抗甲状腺药 + 碘剂', ['先控制症状，再加服碘剂 **2 周**', '因为抗甲状腺药会让腺体**充血肿大**', '原发性甲亢的标准做法'], C.green], ['② 单用抗甲状腺药', ['用于**继发性甲亢、高功能腺瘤**，控制到正常再手术'], C.blue], ['③ β 受体拮抗剂', ['不能用碘或药物过敏者；合并心动过速者', '术前**不用阿托品**'], C.purple], ['术前检查', ['颈部 X 线或 CT、心电图和超声、**喉镜看声带**、基础代谢率'], C.teal]] });
    X.banner(g, q, 20, 488, 920, '2025.01 选择', '术前脉率应降到 **90 次/分以下**，基础代谢率 **<+20%**（旧版教材的数字，第 10 版 p235 没写）', 8600, { size: 14.5 });
    q.tick = function (t) { BR.forEach(function (b) { var u = pr(t, b[2], b[2] + 420); b[0].setAttribute('y', (BY - b[1] * u).toFixed(1)); b[0].setAttribute('height', (b[1] * u).toFixed(1)); }); };
  }

  /* ---------- 并发症时间轴 ---------- */
  function drawComp(g, q) {
    var X0 = 200, W = 700, XX = function (h) { return X0 + W * Math.log(1 + h / 4) / Math.log(1 + 72 / 4); }, ax = S('g', null, g); [0, 6, 12, 24, 36, 48, 72].forEach(function (h) { S('line', { x1: XX(h), x2: XX(h), y1: 60, y2: 262, stroke: 'var(--line)' }, ax); K.text(ax, XX(h), 280, h ? h + ' h' : '手术', { size: 13.5, bold: true, anchor: 'middle' }); });
    [['呼吸困难、窒息', 0, 48, C.red, '最严重；出血多在 24 h 内'], ['喉返神经损伤', 0, 6, C.amber, '切断、缝扎者术中或术后立即'], ['喉上神经损伤', 0, 6, C.purple, '处理上极时'], ['甲状腺危象', 12, 36, C.orange, '12–36 h'], ['甲状旁腺功能减退', 24, 72, C.blue, '1–3 天']].forEach(function (b, i) { var y = 64 + i * 40, G = S('g', null, g); K.text(G, 190, y + 21, b[0], { size: 15.5, bold: true, anchor: 'end', color: b[3] }); S('rect', { x: XX(b[1]), y: y, width: XX(b[2]) - XX(b[1]), height: 30, rx: 8, fill: K.mix(b[3], 45), stroke: b[3], 'stroke-width': 1.6 }, G); K.text(G, i === 1 || i === 2 ? XX(b[2]) + 10 : XX(b[1]) + 12, y + 21, b[4], { size: 14, bold: true }); q.show(G, 300 + i * 900); });
    X.row(g, q, { x: 20, y: 298, w: 920, h: 228, fill: true, t0: 4600, step: 900, max: 15.5, cards: [['喉返神经', ['**单侧：声音嘶哑**', '**双侧：失音、严重呼吸困难、窒息** → 气管切开', '挫夹牵拉多 3–6 个月恢复'], C.amber], ['喉上神经', ['**外支**：环甲肌瘫痪，**音调降低**', '**内支**：喉黏膜没感觉，**饮水呛咳**', '多可自行恢复'], C.purple], ['低钙', ['口周、肢端麻木 → **手足抽搐** → 喉痉挛', '急救：**10% 葡萄糖酸钙 10–20 ml 缓慢静推**', '平时口服钙，重者加骨化三醇'], C.blue], ['危象', ['**高热 >39℃、脉快 >120 次/分**', '烦躁、谵妄、大汗、呕吐、水泻', '死亡率 8%–25%'], C.orange]] });
  }
  function figDys(F, q) {
    var N = A.neck(F, 210, 34, 1.16), HM = S('ellipse', { cx: 210, cy: 34 + 116 * 1.16, rx: 0, ry: 0, fill: '#8d1626', opacity: .82 }, F), TR = S('rect', { x: 192, y: 150, width: 36, height: 150, fill: 'none', stroke: C.red, 'stroke-width': 0 }, F);
    var L = [['出血、血肿压气管', C.red, '24 小时内最多'], ['喉头水肿', C.amber, '手术创伤、插管'], ['气管塌陷', C.purple, '长期受压软化'], ['双侧喉返神经损伤', C.blue, '声带靠中线']], G = L.map(function (l, i) { var x = 20 + (i % 2) * 192, y = 332 + Math.floor(i / 2) * 66, B = S('g', null, F); S('rect', { x: x, y: y, width: 184, height: 58, rx: 10, fill: K.mix(l[1], 12), stroke: l[1], 'stroke-width': 1.8 }, B); K.text(B, x + 10, y + 24, (i + 1) + ' ' + l[0], { size: 14.5, bold: true, color: l[1] }); K.text(B, x + 10, y + 45, l[2], { size: 13 }); q.show(B, 400 + i * 1300); return B; }), V = cords(F, 356, 84, .62), VL = K.text(F, 356, 146, '声带', { size: 13, bold: true, anchor: 'middle' });
    q.tick = function (t) { var k = Math.floor(t / 2600) % 4; HM.setAttribute('rx', k === 0 ? 62 * pr(t % 2600, 100, 1500) : 0); HM.setAttribute('ry', k === 0 ? 46 * pr(t % 2600, 100, 1500) : 0); N.cri.setAttribute('fill', k === 1 ? C.red : 'var(--cart)'); TR.setAttribute('stroke-width', k === 2 ? 3 : 0); TR.setAttribute('x', k === 2 ? 192 + 11 * pr(t % 2600, 100, 1300) : 192); TR.setAttribute('width', k === 2 ? 36 - 22 * pr(t % 2600, 100, 1300) : 36); var o = k === 3 ? .06 : .55 + .35 * Math.sin(t / 420); V.set(o, o, 0); VL.textContent = k === 3 ? '两侧都不张开' : '声带正常开合'; G.forEach(function (b, i) { b.firstChild.setAttribute('stroke-width', i === k ? 3.6 : 1.6); }); };
  }
  function drawNerve(g, q) {
    var D = [['正常', C.green, '发音合拢，吸气张开'], ['一侧喉返神经损伤', C.amber, '一侧不动：声嘶'], ['双侧喉返神经损伤', C.red, '都靠中线：窒息'], ['喉上神经外支损伤', C.purple, '合得拢但松弛：音调低']], V = [];
    D.forEach(function (d, i) { var x = 20 + i * 233, G = S('g', null, g); S('rect', { x: x, y: 52, width: 221, height: 240, rx: 14, class: 'pc' }, G); K.text(G, x + 110, 80, d[0], { size: 16.5, bold: true, anchor: 'middle', color: d[1] }); V.push(cords(G, x + 110, 172, 1.08)); K.text(G, x + 110, 278, d[2], { size: 14.5, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 900); });
    X.row(g, q, { x: 20, y: 304, w: 920, h: 222, fill: true, t0: 4000, step: 1200, cards: [['喉返神经', ['来自迷走，走**气管食管沟**，穿行于**甲状腺下动脉**分支间', '支配声带运动'], C.amber], ['喉上神经', ['**外支**管环甲肌：声带紧张', '**内支**管声门上方感觉', '处理**上极**时容易伤'], C.purple], ['手术时怎么护', ['在两层被膜之间，**紧贴固有被膜**分离', '上动脉**贴近上极**结扎', '术中神经监测'], C.green], ['甲状旁腺', ['在腺叶背面，常 4 枚', '切下标本**马上检查**有没有误切', '误切了立即移植到**胸锁乳突肌**'], C.blue]] });
    q.tick = function (t) { var o = .5 + .5 * Math.sin(t / 620), m = Math.max(0, o * 1.1 - .1); V[0].set(m, m, 0); V[1].set(.36, m, 0); V[2].set(.07, .07, 0); V[3].set(m, m, 1); };
  }
  function figStorm(F, q) {
    var V = [A.vital(F, 24, 26, 180, '体温', '37.0', '℃', C.red), A.vital(F, 216, 26, 180, '脉率', '88', '次/分', C.orange)], ch = K.chart(F, { x: 50, y: 112, w: 346, h: 166, x0: 0, x1: 48, y0: 36.5, y1: 41, yticks: [[37, '37'], [39, '39'], [41, '41']], xticks: [[0, '术后'], [12, '12 h'], [36, '36 h'], [48, '48 h']], bands: [{ from: 12, to: 36, color: C.red, label: '危象高发' }], series: [{ pts: [[0, 37], [8, 37.2], [12, 37.8], [18, 39.4], [24, 40.4], [30, 40.6], [38, 39], [48, 37.6]], color: C.red, width: 4, fill: .12 }] }); q.show(ch.hline(39, C.amber, '39℃', { size: 13 }), 1500);
    var S2 = S('g', null, F); [['😵', '烦躁谵妄'], ['💦', '大汗'], ['🤮', '呕吐'], ['🚽', '水泻']].forEach(function (d, i) { K.icon(S2, 62 + i * 98, 356, d[0], 36); K.text(S2, 62 + i * 98, 398, d[1], { size: 14.5, bold: true, anchor: 'middle' }); }); q.show(S2, 3400); K.text(F, 210, 440, '根源：术前准备不足 + 手术应激', { size: 15.5, bold: true, anchor: 'middle', color: C.red });
    q.tick = function (t) { var h = 48 * pr(t, 500, 8400), y = h < 8 ? 37.1 : h < 24 ? 37.2 + 3.2 * (h - 8) / 16 : h < 30 ? 40.5 : 40.6 - 3 * (h - 30) / 18; ch.to(h); V[0].set(y.toFixed(1)); V[1].set(String(Math.round(88 + (y - 37) * 20))); };
  }

  /* ---------- 甲状腺癌 ---------- */
  function drawCancer(g, q) {
    var R = [['乳头状癌', '30–50 岁女性，最常见', '较早**颈淋巴结**转移'.replace(/\*\*/g, ''), '最好', '手术，TSH 抑制，碘 131', C.green], ['滤泡状癌', '40–60 岁女性', '血行转移到肺、骨', '次之', '同上', C.amber], ['髓样癌', 'C 细胞来源，分泌降钙素', '淋巴、血行都可', '中等', '全切或近全切', C.orange], ['未分化癌', '70 岁左右', '早期就广泛转移', '很差，3–6 个月', '不以手术为主，外放疗', C.red]];
    var gr = K.grid(g, { x: 20, y: 54, cols: [112, 220, 212, 156, 220], rh: 47, hh: 34, size: 15, head: ['病理类型', '特点', '怎么转移', '预后', '治疗'], rows: R.map(function (r) { return r.slice(0, 5); }), color: function (r, c) { return c === 0 || c === 3 ? R[r][5] : null; } }); q.show(gr.g, 100); [0, 1, 2, 3].forEach(function (i) { q.at(700 + i * 1200, function () { gr.hlRow(i); }); }); q.at(5600, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 290, w: 920, h: 184, fill: true, t0: 4800, step: 1000, max: 15.5, cards: [['全切或近全切（占一条）', ['颈部放射史、远处转移、双侧癌', '肉眼腺外侵犯、**直径 >4 cm**', '不良亚型、双侧多发淋巴结转移'], C.red], ['腺叶加峡部切除', ['**直径 <1 cm** 且没有任何危险因素', '最小范围也是**腺叶**'], C.green], ['淋巴结', ['至少清**同侧中央区（Ⅵ区）**', '侧颈区只在证实转移后清（Ⅱ–Ⅴ区）'], C.blue], ['TSH 抑制目标', ['高危 **<0.1**，中危 0.1–0.5，低危 0.5–2 mU/L'], C.purple]] });
    X.banner(g, q, 20, 486, 920, '髓样癌的线索', '颈部肿块加**腹泻、面部潮红、多汗**，查血清**降钙素**', 8800, { size: 15 });
  }
  function drawItis(g, q) {
    var R = [['病因', '上呼吸道病毒感染后 1–2 周', '自身免疫'], ['表现', '突然肿胀、发硬、疼痛，向耳颞放射，发热', '无痛，弥漫对称，质硬、光滑'], ['化验', 'T₃、T₄ 高，摄碘率低（分离现象）；血沉快', 'TPOAb、TgAb 升高，摄碘减少'], ['结局', '约 3 个月自愈，多不减退', '甲减的常见原因'], ['治疗', '非甾体抗炎药，重者泼尼松 1–2 个月；抗生素无效', '多不治；甲减用左甲状腺素钠'], ['手术', '不需要', '压迫症状、疑恶变']];
    var gr = K.grid(g, { x: 20, y: 54, cols: [90, 420, 410], rh: 41, hh: 36, size: 15, head: ['', '亚急性甲状腺炎', '桥本甲状腺炎'], hcolor: function (c) { return [null, C.red, C.blue][c]; }, rows: R, boldCell: function (r, c) { return r === 2; } }); q.show(gr.g, 100); R.forEach(function (r, i) { q.at(600 + i * 900, function () { gr.hlRow(i); }); }); q.at(6200, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 350, w: 920, h: 176, fill: true, t0: 4600, step: 1100, cards: [['甲状腺腺瘤', ['40 岁以下女性，单发、光滑、随吞咽动', '**突然增大伴胀痛**：囊内出血'], C.amber], ['腺瘤为什么要切', ['可引起**甲亢**，可**恶变**', '切腺叶或部分腺叶，**立即冰冻**'], C.red], ['记住分离现象', ['T₃、T₄ 升高，摄碘率**显著降低** → 亚急性甲状腺炎', '甲亢是两样都高'], C.green]] });
  }
  function drawNodule(g, q) {
    var B = function (x, y, w, h, s, c) { return K.box(g, x, y, w, h, s, { color: c, size: 15, bold: true }); }, a = B(330, 54, 300, 42, '发现甲状腺结节', C.blue), b = B(330, 118, 300, 46, '查 TSH + 颈部超声（首选）', C.teal), c1 = B(40, 194, 260, 56, 'TSH 降低\n做核素显像', C.purple), c2 = B(330, 194, 300, 56, '超声可疑\n超声引导细针抽吸', C.amber), c3 = B(660, 194, 260, 56, '超声像良性\n定期随访', C.green), d1 = B(40, 282, 260, 46, '热结节：恶性风险低', C.green), d2 = B(330, 282, 142, 56, '良性\n随访', C.green), d3 = B(488, 282, 142, 56, '可疑或恶性\n手术', C.red), d4 = B(660, 282, 260, 56, '不确定：重复穿刺\n查 BRAF 等分子标志物', C.orange);
    [[a, b, 600], [b, c1, 1400], [b, c2, 1600], [b, c3, 1800], [c1, d1, 2800], [c2, d2, 3400], [c2, d3, 3600], [c2, d4, 4000]].forEach(function (l) { q.show(K.link(g, l[0], l[1], { color: 'var(--mut)', w: 2.4 }), l[2]); }); [[a, 100], [b, 700], [c1, 1500], [c2, 1700], [c3, 1900], [d1, 2900], [d2, 3500], [d3, 3700], [d4, 4100]].forEach(function (x) { q.show(x[0].g, x[1]); });
    X.row(g, q, { x: 20, y: 356, w: 920, h: 170, fill: true, t0: 5000, step: 1000, cards: [['提示恶性', ['**长得快**、质硬、固定、边界不清', '持续**声嘶**、颈淋巴结肿大', '儿童、男性；头颈放射史、家族史'], C.red], ['甲状腺球蛋白', ['**不能**区分良恶性', '用于分化型癌**术后监测复发**'], C.purple], ['降钙素', ['怀疑**髓样癌**时查'], C.orange], ['2026.01 选择', ['结节伴呼吸不畅建议手术，理由是**压迫症状**'], C.acc]] });
  }

  /* ---------- 甲旁亢 ---------- */
  function figPth(F, q) {
    var L = {}; K.box(F, 134, 20, 152, 42, 'PTH 升高', { color: C.red, size: 18, bold: true }); [['骨', '溶骨，骨钙入血', 80, '🦴'], ['肾', '留钙排磷', 210, '🫘'], ['肠', '多吸收钙', 340, '🍽️']].forEach(function (d, i) { var G = S('g', null, F); S('rect', { x: d[2] - 60, y: 108, width: 120, height: 104, rx: 12, class: 'pc' }, G); K.icon(G, d[2], 142, d[3], 34); K.text(G, d[2], 180, d[0], { size: 15.5, bold: true, anchor: 'middle' }); K.text(G, d[2], 201, d[1], { size: 13, anchor: 'middle' }); K.arrow(F, 210 + (d[2] - 210) * .32, 64, d[2], 104, { color: C.red, w: 3 }); q.show(G, 500 + i * 700); });
    [['血钙', 1, C.red, 110], ['血磷', -1, C.blue, 310]].forEach(function (d) { var x = d[3]; S('rect', { x: x - 28, y: 244, width: 56, height: 130, rx: 10, fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2 }, F); L[d[0]] = S('rect', { x: x - 25, width: 50, rx: 8, fill: d[2], opacity: .8 }, F); S('line', { x1: x - 40, x2: x + 40, y1: 310, y2: 310, stroke: 'var(--ink)', 'stroke-dasharray': '5 4' }, F); K.text(F, x, 398, d[0] + (d[1] > 0 ? ' ↑' : ' ↓'), { size: 18, bold: true, anchor: 'middle', color: d[2] }); }); K.text(F, 210, 314, '正常线', { size: 13, anchor: 'middle', cls: 't-mut' }); K.text(F, 210, 438, '甲状旁腺素：升血钙，降血磷', { size: 16.5, bold: true, anchor: 'middle', color: C.amber });
    q.tick = function (t) { var u = pr(t, 2400, 6200), a = 62 + 48 * u, b = 62 - 36 * u; L['血钙'].setAttribute('y', 371 - a); L['血钙'].setAttribute('height', a); L['血磷'].setAttribute('y', 371 - b); L['血磷'].setAttribute('height', b); };
  }

  /* ---------- 颈部肿块 ---------- */
  function drawMass(g, q) {
    S('rect', { x: 20, y: 52, width: 370, height: 474, rx: 14, class: 'pc' }, g); var G = S('g', { transform: 'translate(205,84)' }, g); P(G, 'M-86,0 C-92,60 -74,104 -66,120 C-62,170 -66,230 -76,268 C-100,296 -140,306 -172,314 L-172,400 L172,400 L172,314 C140,306 100,296 76,268 C66,230 62,170 66,120 C74,104 92,60 86,0 Z', 'var(--skin)', 'var(--skin-edge)', 2);
    var Z = [['颌下颏下区', 'M-60,112 C-36,150 36,150 60,112 L38,162 C16,176 -16,176 -38,162 Z', C.amber, 0, 142], ['颈前正中区', 'M-26,174 C-12,182 12,182 26,174 L24,296 C10,306 -10,306 -24,296 Z', C.red, 0, 240], ['颈侧区', 'M-60,130 L-34,170 L-30,296 L-70,290 C-62,240 -60,180 -60,130 Z M60,130 L34,170 L30,296 L70,290 C62,240 60,180 60,130 Z', C.blue, 0, 0], ['锁骨上窝', 'M-76,298 L-36,304 C-50,326 -96,334 -132,326 C-108,318 -88,308 -76,298 Z M76,298 L36,304 C50,326 96,334 132,326 C108,318 88,308 76,298 Z', C.purple, 0, 0]], PA = Z.map(function (z) { return P(G, z[1], z[2], z[2], 1.6, { 'fill-opacity': .28 }); }); [['颌下颏下', 0, 148, 'middle'], ['颈前正中', 0, 240, 'middle'], ['颈侧', -48, 224, 'middle'], ['颈侧', 48, 224, 'middle'], ['锁骨上窝', -92, 352, 'middle'], ['锁骨上窝', 92, 352, 'middle']].forEach(function (d) { K.text(G, d[1], d[2], d[0], { size: 14, bold: true, anchor: d[3], cls: 'halo' }); });
    var R = [['颌下颏下区', '颌下腺炎、颏下皮样囊肿', '急慢性淋巴结炎'], ['颈前正中区', '甲状舌管囊肿、各种甲状腺疾病', '—'], ['颈侧区', '胸腺咽管囊肿、囊状淋巴管瘤、颈动脉体瘤、血管瘤', '淋巴结炎、结核、转移癌、恶性淋巴瘤'], ['锁骨上窝', '—', '转移性肿瘤、淋巴结结核'], ['颈后区', '纤维瘤、脂肪瘤', '急慢性淋巴结炎'], ['腮腺区', '腮腺炎、腮腺混合瘤或癌', '—']], CL = [C.amber, C.red, C.blue, C.purple, C.teal, C.green];
    var gr = K.grid(g, { x: 402, y: 54, cols: [104, 230, 204], rh: 47, hh: 34, size: 14.5, head: ['表 25-2', '单发', '多发'], rows: R, color: function (r, c) { return c === 0 ? CL[r] : null; } }); q.show(gr.g, 300); [0, 1, 2, 3, 4, 5].forEach(function (i) { q.at(900 + i * 1200, function () { gr.hlRow(i); PA.forEach(function (p, k) { p.setAttribute('fill-opacity', k === i ? .72 : .2); }); }); }); q.at(8300, function () { gr.hlRow(-1); PA.forEach(function (p) { p.setAttribute('fill-opacity', .4); }); });
    X.stack(g, q, { x: 402, y: 382, w: 538, h: 144, t0: 5600, step: 1300, max: 15, cards: [['转移癌从哪来', ['85% 来自头颈部，尤其**鼻咽癌、甲状腺癌**；**左锁骨上** → 先查胃肠、胰腺'], C.purple], ['发病率排队', ['慢性淋巴结炎 > 甲状腺疾病 > 转移性肿瘤；确诊靠穿刺或切除活检'], C.blue]] });
  }
  function drawCyst(g, q) {
    S('rect', { x: 20, y: 52, width: 330, height: 330, rx: 14, class: 'pc' }, g); var H = A.head(g, 74, 62, .92), CY = S('circle', { r: 13, fill: '#f0d27a', stroke: '#a9762a', 'stroke-width': 2.4 }, H.g); P(H.g, 'M96,206 C92,220 84,232 80,246', 'none', '#a9762a', 2.6, { 'stroke-dasharray': '5 4' }); P(H.g, 'M86,248 C94,252 102,252 108,248', 'none', 'var(--bone)', 7, { 'stroke-linecap': 'round' }); K.text(g, 40, 362, '伸舌时囊肿往上跑', { size: 15.5, bold: true, color: C.amber });
    X.stack(g, q, { x: 362, y: 52, w: 578, h: 178, t0: 800, step: 1400, cards: [['甲状舌管囊肿', ['15 岁以下儿童，男孩是女孩的 2 倍；**颈前正中、舌骨下方** 1–2 cm 圆形囊性肿块', '**随伸舌、缩舌上下移动**（甲状腺结节只随吞咽动）', '完整切除，连**部分舌骨**一起切，向上到舌根，否则复发'], C.amber]] });
    var ST = [['无痛、可推动', C.green], ['粘连成团', C.amber], ['寒性脓肿', C.orange], ['窦道、溃疡', C.red]]; ST.forEach(function (s, i) { var x = 366 + i * 146, G = S('g', null, g); S('rect', { x: x, y: 244, width: 136, height: 138, rx: 12, class: 'pc' }, G); if (i < 2) [[-22, -6], [14, -14], [2, 18]].forEach(function (p) { S('ellipse', { cx: x + 68 + p[0] * (i ? .62 : 1.2), cy: 306 + p[1] * (i ? .7 : 1.2), rx: i ? 19 : 14, ry: i ? 15 : 11, fill: '#d9b98a', stroke: '#8d6a3b', 'stroke-width': 1.8 }, G); }); if (i === 2) { S('ellipse', { cx: x + 68, cy: 306, rx: 40, ry: 29, fill: '#d9b98a', stroke: '#8d6a3b', 'stroke-width': 2 }, G); S('ellipse', { cx: x + 68, cy: 308, rx: 28, ry: 18, fill: '#efe7a8' }, G); } if (i === 3) { S('ellipse', { cx: x + 68, cy: 308, rx: 36, ry: 24, fill: '#c98070', stroke: '#7a2f28', 'stroke-width': 2 }, G); S('ellipse', { cx: x + 68, cy: 308, rx: 14, ry: 9, fill: '#5a1d1a' }, G); P(G, 'M' + (x + 68) + ',312 C' + (x + 72) + ',330 ' + (x + 60) + ',340 ' + (x + 68) + ',352', 'none', '#efe7a8', 5); } K.text(G, x + 68, 268, String(i + 1), { size: 15, bold: true, anchor: 'middle', color: s[1] }); K.text(G, x + 68, 372, s[0], { size: 14, bold: true, anchor: 'middle', color: s[1] }); q.show(G, 2400 + i * 800); if (i) q.show(K.arrow(g, x - 12, 306, x - 1, 306, { color: C.mut, w: 3 }), 2400 + i * 800); });
    X.row(g, q, { x: 20, y: 394, w: 920, h: 132, fill: true, t0: 5800, step: 1000, max: 15.5, cards: [['颈淋巴结结核', ['儿童、青年；多经扁桃体、龋齿侵入，只有约 5% 继发于肺结核；四个阶段可同时存在'], C.blue], ['寒性脓肿没破', ['从**周围正常皮肤**进针抽脓，注入 5% 异烟肼；**不切开**'], C.red], ['全身治疗', ['口服异烟肼 6–12 个月；切除淋巴结时别伤**副神经**'], C.green]] });
    q.tick = function (t) { var u = .5 + .5 * Math.sin(t / 760); CY.setAttribute('cx', 78); CY.setAttribute('cy', (262 - 16 * u).toFixed(1)); };
  }

  X.page({
    title: '颈部疾病图解', sub: '第二十五章：甲状腺解剖、甲亢手术、术后并发症、甲状腺癌、甲旁亢、颈部肿块。2025.01 考了 2 道简答',
    items: [
      { id: 'anat', name: '甲状腺的解剖要点', short: '解剖', group: '甲状腺', ref: '232–233', fig: figAnat, title: '两层被膜之间，藏着旁腺和喉返神经', cap: '喉返神经走气管食管沟；喉上神经近上极；旁腺在背面', cards: [
        ['被膜', ['内层固有被膜、外层外科被膜', '两层之间有**甲状旁腺、喉返神经** → 紧贴固有被膜分离'], C.blue],
        ['血供', ['上动脉来自**颈外动脉**，下动脉来自**甲状颈干**', '上下动脉全扎了，残留腺体仍有血供'], C.red],
        ['两条神经', ['**喉返神经**：声带运动', '**喉上神经**：内支感觉，外支环甲肌'], C.amber],
        ['静脉', ['上、中静脉入颈内静脉，下静脉入无名静脉'], C.purple],
        ['淋巴', ['**Ⅵ区**（中央区）最先转移'], C.green]], key: '处理上极防喉上神经，处理下动脉防喉返神经', extra: [['颈部淋巴结分区', ['Ⅰ颏下颌下；Ⅱ、Ⅲ、Ⅳ颈内静脉上中下组；Ⅴ颈后三角；Ⅵ中央区；Ⅶ胸骨上切迹到无名动脉上缘']]] },
      { id: 'goiter', name: '单纯性甲状腺肿', short: '甲状腺肿', group: '甲状腺', ref: '233–234', exam: ['2026.01 选择'], fig: figGoiter, title: '缺碘，TSH 升高，甲状腺越长越大', cap: '手术看压迫、胸骨后、巨大、继发甲亢、疑恶变', cards: [
        ['病因', ['**缺碘**（地方性）；青春期、妊娠需要多；药物或酶缺陷'], C.blue],
        ['表现', ['没有全身症状；压气管、食管、喉返神经'], C.amber],
        ['手术指征', ['**气管、食管、喉返神经受压**有症状', '**胸骨后**甲状腺肿', '**巨大**，影响生活工作', '继发**甲亢**；疑**恶变**'], C.red],
        ['药物', ['20 岁以下弥漫性：小剂量左甲状腺素钠抑制 TSH'], C.green]], ans: ['因气管、食管或喉返神经受压引起临床症状者', '胸骨后甲状腺肿', '巨大甲状腺肿影响生活和工作者', '结节性甲状腺肿继发甲状腺功能亢进者', '结节性甲状腺肿怀疑或证实有恶变者'], key: '结节伴呼吸不畅：压迫症状，是手术指征（2026.01）' },
      { id: 'hyper', name: '甲亢的分类与基础代谢率', short: '甲亢分类', group: '甲亢', ref: '234–235', exam: ['2025.01 选择'], tourMs: 12200, draw: drawHyper, title: '甲亢三类：原发最多，继发伤心，腺瘤少见', cap: '基础代谢率 =（脉率 + 脉压）− 111；中度以上原发性甲亢可手术',
        ans: ['继发性甲亢或高功能腺瘤', '中度及中度以上的原发性甲亢', '腺体较大伴有压迫症状，或胸骨后甲状腺肿等类型甲亢', '抗甲状腺药物或 ¹³¹I 治疗后复发，或坚持长期用药有困难', '怀疑或证实合并甲状腺恶性肿瘤'], cards: [['基础代谢率', ['正常 ±10%；轻 +20%–30%；中 +30%–60%；重 >+60%'], C.amber], ['三类', ['原发性：弥漫对称、突眼；继发性：结节、不对称、心肌损害；高功能腺瘤：无突眼'], C.red]], key: '最常见的是原发性甲亢（Graves 病）' },
      { id: 'prep', name: '术前准备与碘剂', short: '碘剂', group: '甲亢', ref: '235', exam: ['历年高频简答', '2025.01 选择'], tourMs: 12500, draw: drawPrep, title: '碘剂：从 3 滴加到 16 滴，吃两周', cap: '抑制释放不抑制合成；不手术的人不要吃碘',
        ans: ['碘剂抑制甲状腺素的**释放**（不抑制合成）', '减少甲状腺的血流量，使腺体充血减少、**缩小变硬**，有利于手术、减少出血', '有助于预防术后甲状腺危象', '用法：复方碘化钾溶液，每日 3 次，由每次 3 滴起逐日增加 1 滴，至每次 16 滴维持，约 2 周', '仅用于原发性甲亢的术前准备；不准备手术者不用'], cards: [['药物准备三法', ['抗甲状腺药加碘剂；单用抗甲状腺药（继发性、高功能腺瘤）；β 受体拮抗剂'], C.green]], key: '停碘后，存着的甲状腺素会一下子放出来', diff: '记忆卡写“脉率 <90 次/分、BMR <+20%”出自 p235–236；第 10 版这两页没有这两个数字，它们来自旧版教材和真题，考试照样会问。' },
      { id: 'comp', name: '甲亢术后并发症', short: '术后并发症', group: '甲亢', ref: '236', exam: ['2025.01 简答'], tourMs: 12500, draw: drawComp, title: '甲亢术后五大并发症：按时间排队', cap: '窒息 48 h 内，危象 12–36 h，低钙 1–3 天',
        ans: ['**术后呼吸困难和窒息**：最严重，多在 48 小时内。原因：出血及血肿压迫气管（多在 24 小时内）、喉头水肿、气管塌陷、双侧喉返神经损伤', '**喉返神经损伤**：一侧声音嘶哑；双侧失音、严重呼吸困难甚至窒息，需气管切开', '**喉上神经损伤**：外支损伤音调降低；内支损伤饮水呛咳', '**甲状旁腺功能减退**：术后 1–3 天，口周及肢端麻木、手足抽搐；10% 葡萄糖酸钙静推', '**甲状腺危象**：术后 12–36 小时，高热 >39℃、脉快 >120 次/分，烦躁、谵妄、大汗、呕吐、水泻'], cards: [['五条', ['呼吸困难和窒息、喉返神经损伤、喉上神经损伤、甲状旁腺功能减退、甲状腺危象'], C.red]], key: '先写五条名称，再给第一条补四个原因' },
      { id: 'dys', name: '术后呼吸困难与窒息', short: '术后窒息', group: '甲亢', ref: '236', exam: ['2025.01 简答', '预测：病例'], fig: figDys, tourMs: 12400, title: '术后喘不上气：先想血肿，床旁就拆线', cap: '四个原因：血肿、喉头水肿、气管塌陷、双侧喉返神经损伤', cards: [
        ['怎么认', ['术后 24 小时内进行性呼吸困难、烦躁、发绀', '**颈部肿胀**，切口渗血'], C.red],
        ['血肿怎么救', ['**立即床旁拆线、敞开切口、清除血肿**', '仍不缓解：气管插管或切开', '情况好转后再去手术室止血'], C.green],
        ['其他原因', ['喉头水肿：激素，必要时气管切开', '气管塌陷、双侧喉返神经损伤：**气管切开**'], C.blue],
        ['预防', ['仔细止血；半卧位；床旁备拆线和气管切开包'], C.amber]], key: '别先送手术室，在床旁就拆', extra: [['出处说明', ['第 10 版 p236 写了四个原因和“如不及时发现、处理可危及生命”；床旁拆线、清血肿是历年标准答案的抢救步骤。']]] },
      { id: 'nerve', name: '喉返与喉上神经损伤', short: '神经损伤', group: '甲亢', ref: '233、236', exam: ['高频选择'], tourMs: 11800, draw: drawNerve, title: '看声带就知道伤了哪根神经', cap: '单侧喉返声嘶，双侧窒息；外支音调低，内支呛咳', cards: [['喉返神经', ['单侧：声音嘶哑；双侧：失音、呼吸困难、窒息'], C.amber], ['喉上神经', ['外支：环甲肌瘫痪，声带松弛，音调降低；内支：喉黏膜感觉丧失，饮水呛咳'], C.purple]], key: '唱不上高音是外支，喝水呛是内支' },
      { id: 'storm', name: '甲状腺危象', short: '甲状腺危象', group: '甲亢', ref: '236', exam: ['预测：病例'], fig: figStorm, title: '甲状腺危象：高热、脉快、大汗、上吐下泻', cap: '术后 12–36 小时，体温 >39℃、脉率 >120 次/分', cards: [
        ['什么时候', ['术后 **12–36 小时**；术前准备不足、应激'], C.amber],
        ['表现', ['**高热 >39℃、脉快 >120 次/分**', '烦躁、谵妄、大汗、呕吐、水泻 → 昏迷、休克'], C.red],
        ['药物四样', ['抗甲状腺药（**丙硫氧嘧啶**）', '**碘剂**', '**普萘洛尔**', '**氢化可的松**'], C.green],
        ['一般治疗', ['镇静（苯巴比妥钠 100 mg）、降温、给氧、大量葡萄糖、纠正水电酸碱'], C.blue]], ans: ['一般治疗：镇静、降温（保持 37℃ 左右）、充分供氧、补充能量、维持水电解质及酸碱平衡', '抗甲状腺药物：丙硫氧嘧啶', '碘剂：复方碘化钾或饱和碘化钾溶液', 'β 受体拮抗剂：普萘洛尔', '肾上腺皮质激素：氢化可的松'], key: '预防的关键是术前准备充分' },
      { id: 'cancer', name: '甲状腺癌', short: '甲状腺癌', group: '甲状腺', ref: '237–240', exam: ['历年高频简答'], tourMs: 12500, draw: drawCancer, title: '甲状腺癌四型：乳头状最多也最好', cap: '乳头状走淋巴，滤泡状走血液，髓样分泌降钙素，未分化最凶',
        ans: ['**乳头状癌**：最常见，30–50 岁女性，分化好、恶性程度低，较早出现颈淋巴结转移，预后较好', '**滤泡状癌**：40–60 岁女性，有血管侵犯倾向，易经血行转移到肺、骨，预后不如乳头状癌', '**髓样癌**：来源于滤泡旁细胞（C 细胞），分泌降钙素，恶性程度中等，可有淋巴和血行转移', '**未分化癌**：70 岁左右老年人，高度恶性，早期转移，平均存活 3–6 个月'], cards: [['手术', ['最小范围为腺叶加峡部；>4 cm、腺外侵犯、远处转移等全切或近全切'], C.red], ['术后', ['TSH 抑制治疗；¹³¹I；外放疗主要用于未分化癌'], C.purple]], key: '乳头淋巴，滤泡血；髓样降钙，未分化快' },
      { id: 'itis', name: '甲状腺炎与腺瘤', short: '甲状腺炎', group: '甲状腺', ref: '236–237', tourMs: 11000, draw: drawItis, title: '两种甲状腺炎：一个疼，一个不疼', cap: '亚急性：病毒后疼痛、分离现象；桥本：抗体高、常致甲减', cards: [['亚急性甲状腺炎', ['疼痛放射到耳颞；T₃、T₄ 高而摄碘低；自限'], C.red], ['桥本甲状腺炎', ['无痛、质硬；TPOAb、TgAb 高；甲减常见原因'], C.blue], ['腺瘤', ['最常见良性肿瘤；可甲亢、可恶变，早期手术'], C.amber]], key: '感冒后脖子疼、摄碘率低：亚急性甲状腺炎' },
      { id: 'nodule', name: '甲状腺结节怎么查', short: '甲状腺结节', group: '甲状腺', ref: '240–241', exam: ['2026.01 选择'], tourMs: 11500, draw: drawNodule, title: '结节先查 TSH 和超声，可疑就穿刺', cap: '超声首选；细针抽吸是术前首选病理诊断；球蛋白不能分良恶性', cards: [['首选影像', ['所有结节首选**颈部超声**'], C.teal], ['术前病理', ['**超声引导细针抽吸活检**'], C.amber], ['核素显像', ['TSH 降低时做；热结节恶性风险低'], C.purple]], key: '约 8%–16% 的结节是癌' },
      { id: 'pth', name: '甲状旁腺功能亢进', short: '甲旁亢', group: '其他', ref: '241–242', exam: ['2025.01 选择'], fig: figPth, title: '甲旁亢：血钙高、血磷低，骨头变脆肾长石头', cap: 'PTH 升血钙降血磷；腺瘤最多；手术治疗', cards: [
        ['作用', ['**升高血钙、降低血磷**（2025.01 原题）', '不受垂体控制，与血钙负反馈'], C.red],
        ['原发性：病因', ['**腺瘤 85%**，增生 12%，癌 1%–2%'], C.amber],
        ['三型', ['**骨型**最常见：骨痛、骨折，中指桡侧骨膜下吸收', '肾型：结石；混合型'], C.blue],
        ['诊断', ['血钙是首要指标，**PTH** 最可靠', '定位：超声；⁹⁹ᵐTc-MIBI 找异位'], C.purple],
        ['治疗', ['**手术**；术后血钙下降往往表示成功'], C.green]], key: '反复肾结石加骨痛，查血钙和 PTH', extra: [['继发性甲旁亢', ['慢性肾衰竭低钙刺激所致；PTH >800 ng/L、药物抵抗、症状重者手术']]] },
      { id: 'mass', name: '常见颈部肿块', short: '颈部肿块', group: '其他', ref: '243–244', exam: ['2025.01 简答'], tourMs: 12800, draw: drawMass, title: '颈部肿块：先看长在哪一区', cap: '正中想甲状舌管囊肿和甲状腺，侧区想淋巴结，锁骨上想转移癌',
        ans: ['**肿瘤**：原发良性（甲状腺腺瘤、血管瘤等）；原发恶性（甲状腺癌、恶性淋巴瘤、唾液腺癌）；转移性（原发灶多在口腔、鼻咽、甲状腺、肺、乳房、胃肠道、胰腺）', '**炎症**：急慢性淋巴结炎、淋巴结结核、软组织感染', '**先天性畸形**：甲状舌管囊肿或瘘、胸腺咽管囊肿或瘘、囊状淋巴管瘤、颏下皮样囊肿'], cards: [['三大类', ['肿瘤、炎症、先天性畸形'], C.red]], grid: [['部位', '单发', '多发'], [['颌下颏下区', '颌下腺炎、颏下皮样囊肿', '急慢性淋巴结炎'], ['颈前正中区', '甲状舌管囊肿、甲状腺疾病', ''], ['颈侧区', '胸腺咽管囊肿、囊状淋巴管瘤、颈动脉体瘤、血管瘤', '淋巴结炎、结核、转移瘤、淋巴瘤'], ['锁骨上窝', '', '转移瘤、结核'], ['颈后区', '纤维瘤、脂肪瘤', '淋巴结炎'], ['腮腺区', '腮腺炎、腮腺混合瘤或癌', '']]], key: '答题按“肿瘤、炎症、先天畸形”三类写，每类举两个' },
      { id: 'cyst', name: '甲状舌管囊肿与淋巴结结核', short: '囊肿与结核', group: '其他', ref: '243–244', tourMs: 11800, draw: drawCyst, title: '伸舌头会动的囊肿，和不能切开的脓肿', cap: '甲状舌管囊肿随伸舌移动，要切部分舌骨；寒性脓肿穿刺不切开', cards: [['甲状舌管囊肿', ['颈前正中舌骨下；随伸缩舌移动；切除含部分舌骨'], C.amber], ['颈淋巴结结核', ['胸锁乳突肌前后缘多个淋巴结；寒性脓肿从正常皮肤进针穿刺抽吸'], C.blue]], key: '随吞咽动是甲状腺，随伸舌动是甲状舌管囊肿' }
    ],
    tableName: '数字速查',
    table: X.table(['项目', '数字或答案'], [['基础代谢率', '（脉率 + 脉压）− 111；轻 20–30，中 30–60，重 >60'], ['摄碘率诊断甲亢', '2 h >25% 或 24 h >50%'], ['碘剂用法', '3 滴起，逐日加 1，至 16 滴，约 2 周'], ['术前脉率（真题）', '<90 次/分'], ['窒息', '术后 48 h 内；出血 24 h 内'], ['危象', '12–36 h，>39℃，>120 次/分'], ['低钙抽搐', '1–3 天；10% 葡萄糖酸钙 10–20 ml'], ['全切指征', '直径 >4 cm 等'], ['TSH 抑制', '高危 <0.1 mU/L'], ['甲旁亢病因', '腺瘤 85%'], ['颈部转移癌来源', '85% 头颈部；左锁骨上想胃肠胰']]),
    quiz: [
      { id: 'goiter', q: '甲状腺结节病人出现呼吸不畅，建议手术，依据的指征是', o: ['怀疑恶变', '压迫症状', '继发甲亢', '影响美观'], a: 1, why: '2026.01 原题。气管受压引起临床症状。' },
      { id: 'hyper', q: '最常见的甲状腺功能亢进是', o: ['继发性甲亢', '高功能腺瘤', '原发性甲亢（Graves 病）', '甲状腺癌'], a: 2, why: '2025.01 原题。' },
      { id: 'hyper', q: '脉率 110 次/分，血压 130/70 mmHg，基础代谢率为', o: ['+39%', '+49%', '+59%', '+69%'], a: 2, why: '脉压 60；110 + 60 − 111 = +59%，中度。' },
      { id: 'prep', q: '甲亢术前准备，脉率应降至每分钟', o: ['80 次以下', '90 次以下', '100 次以下', '110 次以下'], a: 1, why: '2025.01 原题。同时基础代谢率 <+20%。' },
      { id: 'prep', q: '术前用碘剂的作用，错误的是', o: ['抑制甲状腺素释放', '抑制甲状腺素合成', '减少腺体充血', '使腺体缩小变硬'], a: 1, why: '碘剂只抑制释放，不抑制合成。' },
      { id: 'prep', q: '甲亢病人术前不宜使用', o: ['普萘洛尔', '丙硫氧嘧啶', '阿托品', '镇静药'], a: 2, why: '阿托品可引起心动过速。' },
      { id: 'dys', q: '甲亢术后 6 小时，病人呼吸困难、颈部肿胀，首先应', o: ['吸氧观察', '静注葡萄糖酸钙', '立即拆开切口清除血肿', '送手术室探查'], a: 2, why: '血肿压迫气管，床旁立即敞开切口。' },
      { id: 'comp', q: '甲状腺术后最严重的并发症是', o: ['喉返神经损伤', '呼吸困难和窒息', '手足抽搐', '声音嘶哑'], a: 1, why: '多发生在术后 48 小时内。' },
      { id: 'nerve', q: '甲状腺术后饮水呛咳，损伤的是', o: ['喉返神经', '喉上神经内支', '喉上神经外支', '舌下神经'], a: 1, why: '内支管喉黏膜感觉。' },
      { id: 'nerve', q: '甲状腺术后音调降低，损伤的是', o: ['喉上神经外支', '喉上神经内支', '单侧喉返神经', '双侧喉返神经'], a: 0, why: '环甲肌瘫痪，声带松弛。' },
      { id: 'comp', q: '甲状腺术后第 2 天手足抽搐，应立即静脉注射', o: ['地西泮', '10% 葡萄糖酸钙', '苯妥英钠', '硫酸镁'], a: 1, why: '甲状旁腺功能减退，低血钙。' },
      { id: 'storm', q: '甲亢术后 20 小时，体温 40℃、脉率 140 次/分、大汗谵妄，诊断为', o: ['切口感染', '甲状腺危象', '肺部感染', '输液反应'], a: 1, why: '术后 12–36 小时，高热、脉快。' },
      { id: 'cancer', q: '最常见且预后最好的甲状腺癌是', o: ['乳头状癌', '滤泡状癌', '髓样癌', '未分化癌'], a: 0, why: '虽较早淋巴转移，预后仍好。' },
      { id: 'cancer', q: '分泌降钙素的甲状腺癌是', o: ['乳头状癌', '滤泡状癌', '髓样癌', '未分化癌'], a: 2, why: '来源于滤泡旁细胞。' },
      { id: 'itis', q: '血清 T₃、T₄ 升高而摄碘率显著降低，见于', o: ['原发性甲亢', '亚急性甲状腺炎', '桥本甲状腺炎', '高功能腺瘤'], a: 1, why: '分离现象。' },
      { id: 'nodule', q: '甲状腺结节的首选影像检查是', o: ['CT', 'MRI', '超声', '核素显像'], a: 2, why: 'TSH 降低时再做核素显像。' },
      { id: 'pth', q: '甲状旁腺素对血钙、血磷的作用是', o: ['升血钙、升血磷', '升血钙、降血磷', '降血钙、升血磷', '降血钙、降血磷'], a: 1, why: '2025.01 原题。' },
      { id: 'mass', q: '左锁骨上窝无痛质硬淋巴结，首先应查', o: ['鼻咽', '甲状腺', '胃肠道和胰腺', '口腔'], a: 2, why: '经胸导管转移至左锁骨上淋巴结。' },
      { id: 'cyst', q: '儿童颈前正中圆形肿块，随伸舌上下移动，诊断为', o: ['甲状腺腺瘤', '甲状舌管囊肿', '皮样囊肿', '淋巴结炎'], a: 1, why: '手术要切除部分舌骨以防复发。' },
      { id: 'cyst', q: '颈淋巴结结核形成寒性脓肿，未破溃，宜', o: ['切开引流', '热敷', '从周围正常皮肤进针穿刺抽脓并注药', '仅口服青霉素'], a: 2, why: '切开易形成经久不愈的窦道。' }
    ]
  });
})();
