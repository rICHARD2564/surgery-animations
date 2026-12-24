/* 颅内血管性疾病图解：按人卫《外科学》第 10 版第二十二章（p211–221）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;
  function rnd(k) { var v = Math.sin(k * 71.3) * 43758.5; return v - Math.floor(v); }

  /* ---------- 脑底动脉环（从下往上看；约 310 × 330） ---------- */
  function willis(g, x, y, s, o) {
    o = o || {}; var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), col = o.color || 'var(--blood)', api = { g: G }, L = function (d, w, c) { return P(G, d, 'none', c || col, w, { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); };
    L('M-28,214 C-26,186 -10,172 0,156 M28,214 C26,186 10,172 0,156', 9); L('M0,156 L0,62', 11); L('M-17,186 C-40,180 -56,190 -72,186 M17,186 C40,180 56,190 72,186', 4.4); L('M0,96 h-46 M0,96 h46 M0,116 h-34 M0,116 h34', 3);
    L('M0,62 C-16,48 -34,48 -48,54 C-70,62 -88,62 -104,76 M0,62 C16,48 34,48 48,54 C70,62 88,62 104,76', 7.4); L('M-44,53 C-46,36 -48,20 -47,6 M44,53 C46,36 48,20 47,6', 4);
    api.mca = [L('M-47,0 C-70,-10 -92,-4 -116,-14 M-116,-14 C-132,-26 -140,-36 -152,-44 M-116,-14 C-132,-12 -142,-10 -156,-6', 8), L('M47,0 C70,-10 92,-4 116,-14 M116,-14 C132,-26 140,-36 152,-44 M116,-14 C132,-12 142,-10 156,-6', 8)];
    api.aca = [L('M-47,0 C-38,-22 -22,-34 -15,-46 C-12,-70 -12,-96 -13,-122', 6.4), L('M47,0 C38,-22 22,-34 15,-46 C12,-70 12,-96 13,-122', 6.4)]; L('M-15,-46 H15', 4.4);
    api.ica = [S('circle', { cx: -47, cy: 0, r: 10, fill: 'color-mix(in srgb,' + (o.color || 'var(--blood)') + ' 55%,#000)', stroke: col, 'stroke-width': 3 }, G), S('circle', { cx: 47, cy: 0, r: 10, fill: 'color-mix(in srgb,' + (o.color || 'var(--blood)') + ' 55%,#000)', stroke: col, 'stroke-width': 3 }, G)];
    api.at = function (px, py) { return [x + px * s, y + py * s]; }; return api;
  }

  /* ---------- 蛛网膜下腔出血 ---------- */
  function figSah(F, q) {
    A.ct(F, 122, 156, 1.02, 'sah', { label: false }); K.text(F, 122, 296, '脑沟、脑池高密度', { size: 14.5, bold: true, anchor: 'middle', color: C.amber });
    var Pn = K.person(F, 320, 36, .7, {}), PN = S('g', null, F), h = Pn.at('head'); for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; S('line', { x1: h[0] + 28 * Math.cos(a), y1: h[1] + 28 * Math.sin(a), x2: h[0] + 40 * Math.cos(a), y2: h[1] + 40 * Math.sin(a), stroke: C.red, 'stroke-width': 5, 'stroke-linecap': 'round' }, PN); } K.text(F, 320, 296, '头要炸开', { size: 15, bold: true, anchor: 'middle', color: C.red });
    var W = 360, X0 = 34, tot = 0; K.text(F, 34, 334, '自发性 SAH 的病因', { size: 14.5, bold: true }); [['动脉瘤 + 血管畸形 70%', .7, C.red], ['其他 30%', .3, C.mut]].forEach(function (s) { S('rect', { x: X0 + W * tot, y: 346, width: W * s[1], height: 34, fill: K.mix(s[2], 45), stroke: s[2] }, F); K.text(F, X0 + W * (tot + s[1] / 2), 368, s[0], { size: 14, bold: true, anchor: 'middle' }); tot += s[1]; }); K.text(F, 210, 408, '最常见：颅内动脉瘤破裂', { size: 16, bold: true, anchor: 'middle', color: C.red }); K.text(F, 210, 434, '约 1/3 的病人死于再出血', { size: 14.5, anchor: 'middle' });
    q.tick = function (t) { PN.setAttribute('opacity', (.5 + .5 * Math.sin(t / 200)).toFixed(2)); };
  }
  function drawHh(g, q) {
    var R = [['0', '动脉瘤未破裂', C.mut], ['1', '无症状，或轻度头痛、颈强直', C.green], ['2', '中至重度头痛、颈强直，或脑神经麻痹（Ⅲ、Ⅳ）', C.teal], ['3', '嗜睡或意识模糊，轻度局灶体征', C.amber], ['4', '昏迷，中至重度偏瘫，早期去大脑强直', C.orange], ['5', '深昏迷，去大脑强直，濒死', C.red]], BX = [];
    R.forEach(function (r, i) { var y = 54 + i * 50, w = 330 + i * 42, G = S('g', null, g); S('rect', { x: 20, y: y, width: w, height: 43, rx: 10, fill: K.mix(r[2], 14), stroke: K.mix(r[2], 65), 'stroke-width': 1.6 }, G); K.text(G, 40, y + 30, r[0], { size: 24, bold: true, color: r[2] }); K.text(G, 72, y + 28, r[1], { size: 15 }); q.show(G, 200 + i * 700); });
    X.stack(g, q, { x: 594, y: 54, w: 346, h: 293, t0: 3400, step: 1300, cards: [['决定什么时候做手术', ['**≤3 级**：争取**出血后 3 日内**手术或栓塞', '**>3 级**：可能有血管痉挛、脑积水，等好转再做'], C.red], ['决定什么时候造影', ['3 级以下：及早造影；3 级及以上：稳定后再做'], C.blue], ['加 1 级的情况', ['严重高血压、糖尿病、动脉硬化、慢阻肺', '造影见严重血管痉挛'], C.amber]] });
    X.row(g, q, { x: 20, y: 362, w: 920, h: 164, fill: true, t0: 6000, step: 900, cards: [['检查怎么选', ['**48 小时内首选 CT**，检出 ≥95%', '第一周 CT 最清楚；MRI 要 4–7 天后才敏感'], C.blue], ['找病因', ['CTA：无创首选', '**DSA**：明确动脉瘤位置、大小、数目、有无痉挛'], C.green], ['腰穿', ['已确诊的**不必再做**', '颅内压高时腰穿可诱发**脑疝**'], C.red]] });
  }

  /* ---------- 动脉瘤 ---------- */
  function figAneu(F, q) {
    var W = willis(F, 210, 190, 1.02), SP = [[-44, 28, '颈内-后交通', C.red, 22, 340, 'start'], [0, -50, '前交通', C.orange, 300, 66, 'start'], [118, -18, '大脑中', C.amber, 398, 226, 'end'], [0, 58, '基底动脉顶端', C.purple, 300, 300, 'start'], [-20, 188, '小脑后下', C.blue, 24, 420, 'start']], BL = [];
    SP.forEach(function (s, i) { var b = S('circle', { cx: s[0], cy: s[1], r: 0, fill: s[3], stroke: '#fff', 'stroke-width': 2 }, W.g), p = W.at(s[0], s[1]); BL.push([b, 700 + i * 900, i ? 10 : 14]); q.show(X.tag(F, p[0], p[1], s[4], s[5], s[2], { color: s[3], size: 14.5, anchor: s[6] }), 900 + i * 900); });
    K.text(F, 210, 34, '前循环约 90%，后循环约 10%', { size: 15.5, bold: true, anchor: 'middle' }); K.text(F, 210, 456, '后交通动脉瘤：同侧动眼神经麻痹', { size: 15, bold: true, anchor: 'middle', color: C.red });
    q.tick = function (t) { BL.forEach(function (b, i) { var u = pr(t, b[1], b[1] + 900); b[0].setAttribute('r', (b[2] * u * (1 + .08 * Math.sin(t / 260 + i))).toFixed(1)); }); };
  }
  function drawSpasm(g, q) {
    var X0 = 60, W = 850, XX = function (d) { return X0 + W * d / 21; }, y = 128, ax = S('g', null, g); [0, 3, 7, 14, 15, 21].forEach(function (d) { S('line', { x1: XX(d), x2: XX(d), y1: 72, y2: 226, stroke: 'var(--line)' }, ax); K.text(ax, XX(d) + (d === 14 ? -8 : d === 15 ? 10 : 0), 246, d ? d + ' 天' : '破裂', { size: 13.5, bold: true, anchor: 'middle' }); });
    [['急诊手术窗：3 日内（≤3 级）', 0, 3, C.green, 74], ['再出血：多在 2 周内', 0, 14, C.red, 126], ['脑血管痉挛：第 3–15 天', 3, 15, C.purple, 178]].forEach(function (b, i) { var G = S('g', null, g); S('rect', { x: XX(b[1]), y: b[4], width: XX(b[2]) - XX(b[1]), height: 38, rx: 9, fill: K.mix(b[3], 42), stroke: b[3], 'stroke-width': 1.6 }, G); K.text(G, i ? XX(b[1]) + 14 : XX(b[2]) + 12, b[4] + 26, b[0], { size: 16, bold: true, color: i ? null : b[3] }); q.show(G, 300 + i * 1100); });
    X.row(g, q, { x: 20, y: 266, w: 920, h: 260, fill: true, t0: 3400, step: 1200, cards: [['为什么会再出血', ['破口靠**血凝块**堵着，血块溶解就再破', '防：绝对卧床、镇静、通便、维持血压', '抗纤维蛋白溶解剂（氨基己酸）'], C.red], ['为什么会痉挛', ['红细胞破坏放出 5-羟色胺、儿茶酚胺等', '广泛痉挛 → **脑梗死**：意识加重、偏瘫', '药物：**尼莫地平**'], C.purple], ['怎么根治', ['**动脉瘤颈夹闭术**：可彻底消除', '高龄、危重、后循环：**血管内栓塞**', '术后都要复查脑血管造影'], C.green], ['造影阴性怎么办', ['可能因痉挛没显影', '**1 个月后**再做一次', '未破裂偶发瘤：每半年复查 CTA/MRA，增大就治'], C.blue]] });
  }

  /* ---------- 血管畸形 ---------- */
  /* ---------- 颅内血管畸形：供血动脉、引流静脉和一团缠绕的畸形血管 ---------- */
  function plAvm(F) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, R = 'var(--blood)', V = 'var(--vein)', G = S('g', { class: 'flat' }, F), sd = 23, k; function rn() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } rn();
    A.shade(G, 'M150,164 C150,120 262,116 268,162 C270,208 168,222 150,164 Z', .5, 9);
    A.tube(G, 'M262,148 C304,120 348,140 400,92', 19, V); A.tube(G, 'M254,178 C306,188 346,232 402,238', 13, V); A.tube(G, 'M20,300 C74,290 116,254 156,192', 13, R); A.tube(G, 'M20,330 C96,320 138,266 182,208', 8.5, R);
    for (k = 0; k < 30; k++) {
      var t = k / 30, a = rn() * 6.283, rr = (1 - t * .62) * (.62 + rn() * .4), x = 208 + 46 * rr * Math.cos(a), y = 166 + 36 * rr * Math.sin(a), P = [[x, y]], j, dir = rn() * 6.283; for (j = 0; j < 4; j++) { dir += (rn() - .35) * 2.3; x += 13 * Math.cos(dir); y += 11 * Math.sin(dir); var dx = (x - 208) / 50, dy = (y - 166) / 40, q = Math.hypot(dx, dy); if (q > 1) { x = 208 + 50 * dx / q; y = 166 + 40 * dy / q; dir += 1.7; } P.push([x, y]); }
      A.tube(G, Sh.smooth(P, false), 5 + rn() * 3.4, [R, V, mx(R, 62, V)][k % 3], { cap: 'round' });
    }
  }
  /* ---------- 颈动脉分叉：外膜、中膜、内膜和管腔 ---------- */
  function plFork(F) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, R = 'var(--blood)', G = S('g', { class: 'flat' }, F), D = 'M160,346 L160,220 C156,190 128,160 108,56 L160,56 C172,120 196,160 204,176 C214,150 240,110 252,56 L306,56 C300,120 268,186 252,222 L252,346 Z';
    S('rect', { x: 60, y: 60, width: 300, height: 282 }, S('clipPath', { id: 'forkC' }, G)); var I = S('g', { 'clip-path': 'url(#forkC)' }, G);
    [[21, mx(R, 40, DK)], [19, mx('var(--musc)', 88, R)], [12, mx('var(--musc)', 74, DK)], [10.4, mx('var(--musc)', 78, '#ffd9c8')], [4.4, mx('#f3d3bd', 70, R)]].forEach(function (s) { S('path', { d: D, fill: 'none', stroke: s[1], 'stroke-width': s[0], 'stroke-linejoin': 'round' }, I); });
    var q = A.solid(I, D, mx(R, 46, DK), { ao: 26, aoo: .6, rim: 0, sw: .9, edge: mx(R, 34, DK) }); A.soft(q.inner, 'M196,342 V226 C190,200 158,160 138,60 M214,342 V226 C226,196 260,150 276,60', '#ffb8a6', 7, .13, 4); q.top = I; return q;
  }
  // 粥样斑块：脂质核心 + 纤维帽。用 set 更新轮廓
  function plPlaque(F) {
    var A = window.Atlas, q = A.solid(F, 'M0,0 L1,1 L0,1 Z', '#dcb758', { ao: 9, aoo: .5, rim: 2, sw: 1.4, edge: '#7d5a12' }), cap = S('path', { d: 'M0,0', fill: 'none', stroke: '#f4e3b4', 'stroke-width': 4, 'stroke-opacity': .7 }, q.inner), g = '', sd = 31; function rn() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } rn();
    for (var i = 0; i < 90; i++) g += 'M' + (200 + rn() * 110).toFixed(1) + ',' + (84 + rn() * 130).toFixed(1) + 'l' + (rn() * 3).toFixed(1) + ',' + (rn() * 3).toFixed(1); A.line(q.inner, g, '#8f6412', 2.2, .4); A.line(q.inner, g, '#fff4cf', 1.2, .55).setAttribute('transform', 'translate(3,2)');
    return { setAttribute: function (k, d) { if (k === 'd') { q.set(d); cap.setAttribute('d', d); } } };
  }
  /* ---------- 瘤体：和主动脉同一种管壁质感；可改轮廓和颜色 ---------- */
  function plSac(g, c) { return window.Atlas.solid(g, 'M0,0 L1,1 L0,1 Z', c || 'var(--blood)', { ao: 20, aoo: .5, rim: 3.4, sw: 1.4 }); }
  function plBulge(g) {   // 顶替原来的椭圆：照旧 setAttribute(cx/cy/rx/ry) 和 style.fill
    var q = plSac(g), p = { cx: 0, cy: 0, rx: 34, ry: 30 }, st = {}; Object.defineProperty(st, 'fill', { set: function (c) { q.body.style.fill = c; } });
    return { style: st, setAttribute: function (k, v) { p[k] = +v; if (k === 'ry' || k === 'cy') q.set(window.Atlas.ell(p.cx, p.cy, p.rx, p.ry)); } };
  }
  function figAvm(F, q) {
    P(F, 'M24,250 C30,110 130,40 230,46 C330,52 396,130 396,250 Z', 'var(--wm)', 'var(--brain-edge)', 1.6); F.lastChild.setAttribute('class', 'flat'); window.Atlas.ribbon(F, F.lastChild.getAttribute('d'), { w: 13, step: 44, len: 38, ao: 26, seed: 9, skip: function (x, y) { return y > 244; } }); K.text(F, 60, 84, '大脑半球', { size: 14, bold: true });
    plAvm(F);
    q.show(X.tag(F, 60, 292, 26, 368, '供血动脉：粗大', { color: C.red, size: 14.5, anchor: 'start' }), 700); q.show(X.tag(F, 360, 142, 396, 300, '引流静脉：扩张', { color: C.blue, size: 14.5, anchor: 'end' }), 1500); q.show(X.tag(F, 208, 204, 210, 338, '畸形血管团，没有毛细血管', { color: C.purple, size: 14.5, anchor: 'middle' }), 2300); K.text(F, 210, 416, '血抄近路跑了，周围脑组织缺血（盗血）', { size: 15, bold: true, anchor: 'middle' }); K.text(F, 210, 442, '于是：出血、癫痫、进行性功能障碍', { size: 14.5, anchor: 'middle' });
    var RT = ['M20,300 C80,290 120,250 150,196 C180,150 230,170 262,150 C320,130 370,150 402,96', 'M20,330 C100,320 140,262 176,206 C210,180 230,170 256,176 C310,190 350,236 404,238'], DT = []; RT.forEach(function (d, i) { var p = P(F, d, 'none', 'none', 0), l = p.getTotalLength(); for (var j = 0; j < 9; j++) DT.push([S('circle', { r: 4, fill: '#fff', opacity: .85 }, F), p, l, j / 9]); });
    q.tick = function (t) { DT.forEach(function (d) { var u = (t / 1700 + d[3]) % 1, p = d[1].getPointAtLength(d[2] * u); d[0].setAttribute('cx', p.x.toFixed(1)); d[0].setAttribute('cy', p.y.toFixed(1)); }); };
  }
  function drawVm(g, q) {
    var R = [['占血管畸形', '44%–60%，最常见', '19%–31%'], ['长什么样', '供血动脉 + 血管团 + 引流静脉', '桑葚状，窦样腔，无明显供血动脉'], ['首发症状', '**出血**最多，20–40 岁'.replace(/\*\*/g, ''), '癫痫最常见'], ['出血特点', '脑内出血，也可入脑室、蛛网膜下腔', '反复少量，除脑干外很少致命'], ['MRI', '流空现象', '混杂信号，周边低信号环'], ['脑血管造影', '能显影，定供血和引流', '常为阴性'], ['治疗', '手术切除最佳；<3 cm 或残存者栓塞、γ 刀', '反复出血、进行性障碍、难治癫痫才切；无症状随访']];
    var gr = K.grid(g, { x: 20, y: 54, cols: [140, 390, 390], rh: 42, hh: 38, size: 15.5, head: ['', '动静脉畸形 AVM', '海绵状血管畸形 CM'], hcolor: function (c) { return [null, C.red, C.purple][c]; }, rows: R, boldCell: function (r, c) { return r === 2 || r === 5; } }); q.show(gr.g, 100); R.forEach(function (r, i) { q.at(700 + i * 1000, function () { gr.hlRow(i); }); }); q.at(8000, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 400, w: 920, h: 126, fill: true, t0: 5600, step: 1000, cards: [['正常灌注压突破', ['切掉**巨大 AVM** 后，周围长期缺血的血管受不了突然增多的血流 → **急性脑膨出或出血**；术后控制低血压'], C.red], ['深部 AVM', ['脑干、间脑等重要部位**不适宜手术**；立体定向放疗'], C.amber], ['记住', ['年轻人脑出血想 **AVM**，中老年 SAH 想**动脉瘤**'], C.blue]] });
  }

  /* ---------- 烟雾病 ---------- */
  function figMoya(F, q) {
    S('rect', { x: 22, y: 24, width: 376, height: 300, rx: 12, fill: '#d9dde0' }, F); var ink = '#23282c'; function L(d, w, o) { return P(F, d, 'none', ink, w, Object.assign({ 'stroke-linecap': 'round' }, o || {})); }
    L('M196,316 C196,270 190,246 206,222 C222,204 212,186 214,170', 13); var tip = L('M214,170 L214,150', 5); L('M206,222 C182,214 168,220 150,212', 3); L('M196,290 C170,280 150,284 120,262 C100,246 92,212 96,170', 7); L('M120,262 C130,232 128,200 142,176 M96,170 C96,140 108,112 118,92', 4);
    var SM = S('g', { opacity: 0 }, F), i; for (i = 0; i < 74; i++) { var a = -2.9 + 2.7 * rnd(i), r = 14 + 74 * rnd(i + 80), x = 216 + r * Math.cos(a) * 1.05, y = 160 + r * Math.sin(a) * .85; P(SM, 'M' + x.toFixed(1) + ',' + y.toFixed(1) + ' q' + (12 * (rnd(i + 2) - .5)).toFixed(1) + ',' + (-14 * rnd(i + 4)).toFixed(1) + ' ' + (16 * (rnd(i + 6) - .5)).toFixed(1) + ',' + (-20 * rnd(i + 8)).toFixed(1), 'none', ink, 1 + rnd(i + 9), { opacity: .5 }); }
    var OLD = L('M214,152 C250,130 300,128 356,108 M214,152 C212,120 224,90 246,52', 9, { opacity: 1 }); q.show(K.text(F, 60, 52, '颈内动脉造影', { size: 14.5, bold: true, color: '#23282c' }), 0);
    var TG = S('g', null, F); P(TG, 'M218,172 L250,226', 'none', '#a02020', 1.6); K.text(TG, 236, 244, '颈内动脉末段', { size: 15, bold: true, color: '#a02020' }); K.text(TG, 236, 264, '狭窄、闭塞', { size: 15, bold: true, color: '#a02020' }); q.show(TG, 2400); q.show(K.text(F, 300, 92, '像一团烟', { size: 17, bold: true, anchor: 'middle', color: '#7a2f8f' }), 4600);
    [['<10 岁', '缺血为主：反复 TIA、交替偏瘫', C.blue], ['30–39 岁', '出血为主：脑室、脑内、蛛网膜下腔', C.red]].forEach(function (d, i) { var G = S('g', null, F), y = 338 + i * 58; S('rect', { x: 22, y: y, width: 376, height: 50, rx: 10, fill: K.mix(d[2], 12), stroke: K.mix(d[2], 60) }, G); K.text(G, 36, y + 32, d[0], { size: 17, bold: true, color: d[2] }); K.text(G, 128, y + 32, d[1], { size: 14.5 }); q.show(G, 5200 + i * 900); });
    q.tick = function (t) { var u = pr(t, 1200, 4200); OLD.setAttribute('stroke-width', (9 * (1 - u) + .6).toFixed(1)); OLD.setAttribute('opacity', (1 - .8 * u).toFixed(2)); tip.setAttribute('stroke-width', (9 - 6 * u).toFixed(1)); SM.setAttribute('opacity', pr(t, 2600, 6000).toFixed(2)); };
  }

  /* ---------- 缺血性卒中 ---------- */
  function figCea(F, q) {
    var st = { v: 70 }, L = {}; K.text(F, 24, 28, '颈动脉分叉处的斑块', { size: 15, bold: true }); var FK = plFork(F);
    var PQ = plPlaque(FK.top), PQ2 = plPlaque(FK.top); K.text(F, 104, 48, '颈外', { size: 14.5, bold: true }); K.text(F, 286, 48, '颈内', { size: 14.5, bold: true, color: C.red }); K.text(F, 206, 362, '颈总动脉', { size: 14.5, bold: true, anchor: 'middle' }); L.v = K.text(F, 352, 200, '', { size: 30, bold: true, anchor: 'middle' }); K.text(F, 352, 224, '狭窄率', { size: 14, anchor: 'middle' }); L.t = K.text(F, 210, 402, '', { size: 16, bold: true, anchor: 'middle' }); L.u = K.text(F, 210, 430, '', { size: 14.5, anchor: 'middle' });
    q.tick = function (t) { var v = 30 + 55 * pr(t, 500, 6800), w = 46 * v / 100; PQ.setAttribute('d', 'M296,90 C' + (294 - w * 1.0) + ',120 ' + (276 - w * 1.1) + ',150 254,212 C268,186 286,150 296,90 Z'); PQ2.setAttribute('d', 'M244,88 C' + (238 + w * .5) + ',120 ' + (218 + w * .8) + ',150 206,176 C218,150 236,118 244,88 Z'); L.v.textContent = Math.round(v) + '%'; L.v.style.fill = v < 50 ? C.green : v < 70 ? C.amber : C.red; L.t.textContent = v < 50 ? '药物、随访' : v < 70 ? '有症状者：可放支架或手术' : '≥70%：无症状也要处理'; L.t.style.fill = v < 50 ? C.green : v < 70 ? C.amber : C.red; L.u.textContent = v < 50 ? '' : '内膜切除（CEA）或支架成形（CAS）'; };
  }

  /* ---------- 脑出血 ---------- */
  function drawIch(g, q) {
    S('rect', { x: 20, y: 52, width: 236, height: 282, rx: 14, class: 'pc' }, g); A.ct(g, 138, 176, 1.04, 'ich', { label: false }); K.text(g, 138, 318, '50% 在基底节', { size: 15.5, bold: true, anchor: 'middle', color: C.amber });
    var R = [['**外侧型**（壳核、皮质下）**病情加重**', '开刀', C.green], ['脑叶皮质、非优势半球，10–30 ml', '开刀', C.green], ['小脑出血 GCS ≤13、直径 ≥4 cm', '开刀', C.green], ['外侧型、病情稳定；<10 ml', '先不开', C.amber], ['丘脑、内囊、脑桥出血伴深昏迷', '不宜', C.red], ['高龄，心肺肝肾严重不全；GCS ≤5', '不宜', C.red]];
    R.forEach(function (r, i) { var y = 54 + i * 47, G = S('g', null, g); S('rect', { x: 270, y: y, width: 420, height: 41, rx: 9, fill: K.mix(r[2], 10), stroke: K.mix(r[2], 55) }, G); X.rich(G, 284, y + 26, r[0], { size: 14.5, width: 320, hl: r[2] }); K.text(G, 676, y + 27, r[1], { size: 16.5, bold: true, anchor: 'end', color: r[2] }); q.show(G, 400 + i * 950); });
    X.stack(g, q, { x: 704, y: 52, w: 236, h: 282, t0: 2600, step: 1500, cards: [['手术的目的', ['清血肿、止血、减轻占位', '**不能改善**已经损伤的神经功能'], C.red], ['预后', ['>30 ml 差；>60 ml 加 GCS ≤8 分，30 天病死率 **91%**', '脑叶好于深部'], C.purple]] });
    X.row(g, q, { x: 20, y: 346, w: 920, h: 130, fill: true, t0: 6000, step: 900, cards: [['典型病人', ['50 岁以上，**高血压**，活动中突发头痛、呕吐、偏瘫、失语'], C.blue], ['首选检查', ['**头颅 CT**：高密度影，马上和脑梗死分开；脑梗死 24–48 小时才显影'], C.green], ['淀粉样血管病', ['≥60 岁，**脑叶皮质**多发出血；不累及基底节、脑干'], C.amber]] });
    X.banner(g, q, 20, 488, 920, '2025.01 原题', '适合手术的高血压脑内血肿：**外侧型血肿，病情加重**', 8000, { size: 15.5 });
  }
  function drawDiff(g, q) {
    var R = [['年龄', '40–60 岁', '35 岁以下', '50 岁以上', '儿童或中年', '30–60 岁'], ['出血前', '无症状或动眼神经麻痹', '癫痫', '高血压史', '肢体麻木', '颅压高、病灶症状'], ['再出血', '常见且有规律', '年 2%', '可见', '可见', '少见'], ['意识障碍', '多严重', '较重', '较重', '轻重不一', '较重'], ['偏瘫', '少见', '较常见', '多见', '较常见', '常见'], ['造影或 CTA', '动脉瘤、痉挛', '畸形血管团', '粗细不均', '脑底异常血管网', '有时见肿瘤染色']], CL = [null, C.red, C.purple, C.amber, C.blue, C.teal];
    var gr = K.grid(g, { x: 20, y: 54, cols: [110, 176, 156, 150, 166, 162], rh: 52, hh: 40, size: 15, head: ['表 22-1', '动脉瘤', '动静脉畸形', '动脉硬化', '烟雾病', '肿瘤卒中'], hcolor: function (c) { return CL[c]; }, rows: R, boldCell: function (r, c) { return r === 0 || r === 5; } }); q.show(gr.g, 100); [1, 2, 3, 4, 5].forEach(function (i) { q.at(700 + i * 1300, function () { gr.hlCol(i); }); }); q.at(8800, function () { gr.hlCol(-1); });
    X.row(g, q, { x: 20, y: 420, w: 920, h: 106, fill: true, t0: 5000, step: 1100, max: 15.5, cards: [['硬脑膜动静脉瘘', ['40–50 岁女性多；**搏动性耳鸣、颅内杂音**；DSA 确诊；血管内栓塞'], C.pink], ['先按年龄想', ['儿童：烟雾病；青年：动静脉畸形；中年：动脉瘤；老年：高血压、动脉硬化'], C.acc]] });
  }

  X.page({
    title: '颅内血管性疾病图解', sub: '第二十二章：蛛网膜下腔出血、动脉瘤、动静脉畸形、烟雾病、颈动脉狭窄、高血压脑出血的手术选择',
    items: [
      { id: 'sah', name: '蛛网膜下腔出血', short: '蛛网膜下腔出血', group: '出血', ref: '211–213', exam: ['经典原题'], fig: figSah, title: '突发“头要炸开”：先想蛛网膜下腔出血', cap: '最常见病因是颅内动脉瘤破裂；48 小时内首选 CT', cards: [
        ['表现', ['突发剧烈头痛、呕吐，**脑膜刺激征阳性**', '半数一过性意识障碍；20% 抽搐', '**同侧动眼神经麻痹**提示后交通动脉瘤'], C.red],
        ['诊断', ['**48 小时内首选头颅 CT**（检出 ≥95%）', '病因：CTA 无创首选，**DSA** 最可靠'], C.blue],
        ['血在哪猜瘤在哪', ['外侧裂：大脑中动脉瘤；前纵裂：大脑前动脉瘤；环池：颈内动脉瘤；脚间池：基底动脉瘤'], C.amber],
        ['治疗', ['绝对卧床、镇痛镇静、通便、脱水', '尽早去病因：**夹闭或栓塞**'], C.green]], key: '已确诊者不再做腰穿；颅内压高时腰穿可诱发脑疝' },
      { id: 'hh', name: 'Hunt-Hess 分级', short: 'Hunt-Hess', group: '出血', ref: '212–214', tourMs: 11500, draw: drawHh, title: 'Hunt-Hess 分级：3 级是手术时机的分界', cap: '≤3 级 3 日内手术，>3 级等好转', cards: [['时机', ['**≤3 级**争取出血后 3 日内急诊手术；**>3 级**待病情好转'], C.red]], grid: [['级', '病情'], [['0', '动脉瘤未破裂'], ['1', '无症状或轻度头痛、颈强直'], ['2', '中重度头痛、颈强直，或脑神经麻痹'], ['3', '嗜睡或意识模糊，轻度局灶体征'], ['4', '昏迷，中重度偏瘫'], ['5', '深昏迷，去大脑强直']]], key: '开始嗜睡是 3 级，昏迷是 4 级' },
      { id: 'aneu', name: '颅内动脉瘤', short: '动脉瘤', group: '出血', ref: '214–215', fig: figAneu, tourMs: 11500, title: '动脉瘤好发在脑底动脉环的分叉处', cap: '颈内动脉系统约占 90%；后交通动脉瘤可致动眼神经麻痹', cards: [
        ['长在哪', ['**颈内动脉系统 90%**：后交通、前交通、大脑中', '椎-基底系统 10%'], C.red],
        ['瘤壁', ['只剩一层内膜，**瘤顶最薄**，多在此破裂'], C.amber],
        ['没破时', ['多无症状；眼眶痛加**动眼神经麻痹**是破裂前信号'], C.purple],
        ['治疗', ['**瘤颈夹闭**彻底消除', '高龄、危重、后循环：血管内栓塞'], C.green]], key: '一侧眼睑下垂、瞳孔散大加头痛，警惕后交通动脉瘤' },
      { id: 'spasm', name: '再出血与脑血管痉挛', short: '再出血与痉挛', group: '出血', ref: '214–215', exam: ['高频选择'], tourMs: 11000, draw: drawSpasm, title: '破裂后两道坎：2 周内再出血，3–15 天痉挛', cap: '痉挛用尼莫地平；再出血靠尽早夹闭或栓塞', cards: [['再出血', ['多在第一次出血后 **2 周内**'], C.red], ['痉挛', ['多在 **3–15 天**；尼莫地平'], C.purple]], key: '首次造影阴性，1 个月后复查' },
      { id: 'avm', name: '动静脉畸形', short: '动静脉畸形', group: '畸形', ref: '215–216', fig: figAvm, title: '动静脉畸形：动脉直接灌进静脉', cap: '20–40 岁脑出血或癫痫；手术切除是根治的最佳方法', cards: [
        ['首发', ['**出血** 30%–65%，20–40 岁', '额、颞部多以**癫痫**首发'], C.red],
        ['还会', ['头痛；盗血引起进行性运动、感觉、语言障碍'], C.amber],
        ['检查', ['MRI **流空现象**；DSA 看供血动脉和引流静脉'], C.blue],
        ['治疗', ['**手术切除最佳**', '脑干、间脑不宜手术', '<3 cm 或残存：栓塞、γ 刀'], C.green]], key: '容易出血的反而是体积小、部位深、单支供血、颅后窝的' },
      { id: 'vm', name: '两种血管畸形对照', short: '畸形对照', group: '畸形', ref: '215–218', tourMs: 11500, draw: drawVm, title: 'AVM 对海绵状血管畸形', cap: 'AVM 首发出血；海绵状血管畸形首发癫痫、造影常阴性', cards: [['正常灌注压突破', ['切除巨大 AVM 时或术后出现急性脑膨出、脑出血；维持低血压预防'], C.red]], key: '造影看不到、MRI 有低信号环：海绵状血管畸形' },
      { id: 'moya', name: '烟雾病', short: '烟雾病', group: '畸形', ref: '218–219', exam: ['经典原题'], fig: figMoya, tourMs: 11500, title: '烟雾病：脑底异常血管网症', cap: '颈内动脉末段狭窄闭塞，脑底长出烟雾状血管；儿童缺血，成人出血', cards: [
        ['别名', ['**脑底异常血管网症**'], C.purple],
        ['本质', ['颈内动脉颅内起始段**狭窄或闭塞**，代偿出细小血管网'], C.red],
        ['两个高峰', ['**<10 岁**：缺血；**30–39 岁**：出血多', '哭喊、吹奏（过度换气）可诱发'], C.amber],
        ['治疗', ['**脑血运重建**：颞浅动脉-大脑中动脉搭桥、贴敷术', '出血：清血肿、脑室引流'], C.green]], key: '小孩哭闹后一过性偏瘫，左右交替：烟雾病' },
      { id: 'cea', name: '颈动脉狭窄的外科治疗', short: '颈动脉狭窄', group: '缺血', ref: '220–221', fig: figCea, title: '颈动脉狭窄：有症状 50%，无症状 70%', cap: '内膜切除术或支架成形术；早期脑梗死 CT 可正常', cards: [
        ['支架（CAS）指征', ['无症状：狭窄 **≥70%**', '有症状：狭窄 **≥50%**，半年到一年内有 TIA 或脑梗死'], C.amber],
        ['内膜切除（CEA）', ['颅外段、下颌角以下、手术够得着', '无症状狭窄 **>70%** 也可做'], C.red],
        ['检查', ['颈动脉超声筛查', '卒中早期 CT 排除出血；24–48 小时显示梗死', 'MRI 4 小时内可显示缺血'], C.blue],
        ['缺血性卒中', ['占卒中 60%–70%，主因**动脉粥样硬化**'], C.purple]], key: '脑卒中早期 CT 正常，不能排除脑梗死' },
      { id: 'ich', name: '高血压脑出血的手术', short: '脑出血手术', group: '出血', ref: '221', exam: ['2025.01 选择'], tourMs: 11800, draw: drawIch, title: '脑出血开不开刀：看部位、看血量、看变化', cap: '外侧型病情加重者手术；深部出血伴深昏迷不宜', cards: [['适合', ['占位效应明显、有早期脑疝迹象；脑叶皮质出血 10–30 ml；小脑出血 ≥4 cm 且 GCS ≤13'], C.green], ['不适合', ['高龄、重要脏器严重不全；优势半球深部大量出血；GCS ≤5；脑干功能消失'], C.red]], key: '手术救命，不能恢复已经坏掉的功能' },
      { id: 'diff', name: '自发性 SAH 鉴别', short: '鉴别表', group: '出血', ref: '212、219', tourMs: 11500, draw: drawDiff, title: '自发性蛛网膜下腔出血：五种原因怎么分', cap: '动脉瘤 40–60 岁，动静脉畸形 35 岁以下，烟雾病儿童或中年', cards: [['看年龄', ['儿童烟雾病，青年动静脉畸形，中年动脉瘤，老年动脉硬化'], C.acc], ['看出血前', ['癫痫：动静脉畸形；动眼神经麻痹：动脉瘤；高血压：动脉硬化'], C.blue]], key: '出血前有癫痫的年轻人，先想动静脉畸形' }
    ],
    tableName: '数字速查',
    table: X.table(['项目', '数字或答案'], [['SAH 最常见病因', '颅内动脉瘤破裂'], ['首选检查', '48 小时内头颅 CT，检出 ≥95%'], ['动脉瘤分布', '颈内动脉系统 90%，椎-基底 10%'], ['手术时机', 'Hunt-Hess ≤3 级，出血后 3 日内'], ['再出血 / 痉挛', '2 周内 / 3–15 天'], ['痉挛用药', '尼莫地平'], ['造影阴性', '1 个月后复查'], ['AVM 出血年龄', '20–40 岁'], ['烟雾病高峰', '<10 岁，30–39 岁'], ['颈动脉狭窄处理', '有症状 ≥50%，无症状 ≥70%'], ['脑出血最多部位', '基底节 50%'], ['小脑出血手术', '直径 ≥4 cm，GCS ≤13']]),
    quiz: [
      { id: 'sah', q: '自发性蛛网膜下腔出血最常见的病因是', o: ['高血压', '颅内动脉瘤破裂', '动静脉畸形', '烟雾病'], a: 1, why: '动脉瘤和血管畸形占 70%，前者更多。' },
      { id: 'sah', q: '疑似蛛网膜下腔出血发病 6 小时，首选检查是', o: ['腰椎穿刺', '头颅 MRI', '头颅 CT', 'DSA'], a: 2, why: '48 小时内 CT 检出率 ≥95%，MRI 早期不敏感。' },
      { id: 'hh', q: '动脉瘤破裂病人嗜睡、轻度偏瘫，Hunt-Hess 分级为', o: ['1 级', '2 级', '3 级', '4 级'], a: 2, why: '嗜睡或意识模糊、轻度局灶体征为 3 级。' },
      { id: 'aneu', q: '同侧动眼神经麻痹最常见于哪处动脉瘤', o: ['前交通动脉', '颈内动脉-后交通动脉', '大脑中动脉', '小脑后下动脉'], a: 1, why: '动眼神经紧邻后交通动脉。' },
      { id: 'spasm', q: '蛛网膜下腔出血后脑血管痉挛多发生在', o: ['24 小时内', '3–15 天', '3 周后', '2 个月后'], a: 1, why: '用尼莫地平防治。' },
      { id: 'spasm', q: '动脉瘤破裂后再出血的高峰在', o: ['2 周内', '1 个月后', '3 个月后', '半年后'], a: 0, why: '破口周围血块溶解。' },
      { id: 'avm', q: '根治颅内动静脉畸形的最佳方法是', o: ['药物治疗', '手术切除', '单纯放疗', '观察'], a: 1, why: '脑干、间脑等深部重要区除外。' },
      { id: 'vm', q: '脑海绵状血管畸形最常见的症状是', o: ['癫痫', '大出血', '颅内杂音', '动眼神经麻痹'], a: 0, why: '见于 35%–55% 的病人。' },
      { id: 'moya', q: '脑底异常血管网症又称', o: ['Willis 环综合征', '烟雾病', 'Galen 静脉瘤', '海绵状血管瘤'], a: 1, why: '造影上像一团烟。' },
      { id: 'moya', q: '儿童烟雾病的主要表现是', o: ['反复脑缺血发作', '脑室出血', '颅内压增高', '视力下降'], a: 0, why: '成人则出血较多。' },
      { id: 'cea', q: '无症状颈动脉狭窄，狭窄率达到多少考虑支架', o: ['≥30%', '≥50%', '≥70%', '≥90%'], a: 2, why: '有症状者 ≥50%。' },
      { id: 'ich', q: '适合手术治疗的高血压脑内血肿是', o: ['丘脑出血，深昏迷', '脑桥出血，深昏迷', '外侧型血肿，病情加重', '外侧型血肿，病情稳定'], a: 2, why: '2025.01 原题。' },
      { id: 'ich', q: '高血压脑出血最常见的部位是', o: ['脑桥', '基底节', '小脑', '枕叶'], a: 1, why: '约占 50%。' },
      { id: 'diff', q: '25 岁，既往有癫痫发作，突发脑内出血，最可能是', o: ['动脉瘤', '动静脉畸形', '高血压脑出血', '烟雾病'], a: 1, why: '35 岁以下多见，出血前可有癫痫。' }
    ]
  });
})();
