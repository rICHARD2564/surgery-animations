/* 全身麻醉图解：按人卫《外科学》第 10 版第十五章第一至三节、第六节（p124–136、148–150）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;

  var head = A.head, tube = A.tube;

  /* ---------- ASA ---------- */
  function drawAsa(g, q) {
    var D = [['Ⅰ', '体格健康', '0.06–0.08', C.green], ['Ⅱ', '轻度并存病，代偿健全', '0.27–0.40', C.teal], ['Ⅲ', '并存病较重，活动受限，还能应付日常', '1.82–4.30', C.amber], ['Ⅳ', '丧失日常活动能力，常面临生命威胁', '7.80–23.0', C.orange], ['Ⅴ', '不管手术与否，难活过 24 小时', '9.40–50.7', C.red], ['Ⅵ', '脑死亡，器官拟用于移植', '—', C.mut]], base = 330;
    D.forEach(function (d, i) { var x = 20 + i * 154, h = 128 + i * 26, G = S('g', null, g); S('rect', { x: x, y: base - h, width: 148, height: h, rx: 10, fill: K.mix(d[3], 16), stroke: d[3], 'stroke-width': 1.8 }, G); K.text(G, x + 74, base - h + 40, d[0], { size: 34, bold: true, anchor: 'middle', color: d[3] }); X.rich(G, x + 74, base - h + 68, d[1], { size: 14.5, width: 132, anchor: 'middle', bold: true, lh: 21 }); K.text(G, x + 74, base - 12, '死亡率 ' + d[2] + (i < 5 ? '%' : ''), { size: i === 5 ? 12 : 13, anchor: 'middle' }); q.show(G, 200 + i * 900); });
    K.text(g, 20, 80, '越往右，越经不起麻醉和手术', { size: 17, bold: true }); K.arrow(g, 20, 98, 330, 98, { color: C.red, w: 3 });
    X.row(g, q, { x: 20, y: 344, w: 920, h: 182, fill: true, t0: 5800, step: 900, cards: [['怎么用', ['**Ⅰ–Ⅱ级**耐受良好，**Ⅲ级**风险较大', '**Ⅳ级**代偿不全，风险很大；**Ⅴ级**不宜择期手术', '急症在级别后加“急”或 **E**'], C.red], ['气道评估', ['张口度、**Mallampati 分级**、甲颏距、颈部活动度、上唇咬合试验', '面罩通气难：肥胖、打鼾、无牙、高龄'], C.blue], ['术前要调到', ['血红蛋白 **≥80 g/L**，白蛋白 **≥30 g/L**', '静息血压 **<140/90 mmHg**（急诊不强求）', 'β 受体拮抗剂**用到手术当天**'], C.green]] });
  }

  /* ---------- 禁食 ---------- */
  function drawFast(g, q) {
    var X0 = 250, W = 640, XX = function (h) { return X0 + W * (8 - h) / 8; }, D = [['🍗', '油炸、脂肪、肉类', 8, C.red], ['🥣', '易消化固体、牛奶、配方奶', 6, C.orange], ['🍼', '母乳', 4, C.amber], ['glass', '清饮料', 2, C.blue]], B = [], ax = S('g', null, g);
    for (var h = 0; h <= 8; h++) { S('line', { x1: XX(h), x2: XX(h), y1: 66, y2: 326, stroke: 'var(--line)' }, ax); K.text(ax, XX(h), 346, h ? h + ' 小时' : '麻醉', { size: 13.5, anchor: 'middle', bold: !h, color: h ? null : C.red }); }
    D.forEach(function (d, i) { var y = 72 + i * 64, G = S('g', null, g); K.icon(G, 48, y + 26, d[0], 32); X.rich(G, 76, y + (i < 2 ? 22 : 32), d[1], { size: 15.5, bold: true, width: 160, lh: 22 }); S('rect', { x: XX(8), y: y, width: XX(d[2]) - XX(8), height: 48, rx: 8, fill: K.mix(C.green, 26) }, G); if (d[2] < 8) K.text(G, (XX(8) + XX(d[2])) / 2, y + 31, '还可以吃喝', { size: 14, anchor: 'middle' }); var r = S('rect', { x: XX(d[2]), y: y, width: 0, height: 48, rx: 8, fill: K.mix(d[3], 55), stroke: d[3], 'stroke-width': 2 }, G); var t = K.text(G, (XX(d[2]) + XX(0)) / 2, y + 32, '禁 ' + d[2] + ' 小时', { size: 20, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 900); q.show(t, 1500 + i * 900); B.push([r, XX(0) - XX(d[2]), 700 + i * 900]); });
    X.row(g, q, { x: 20, y: 364, w: 920, h: 162, fill: true, t0: 5000, step: 1100, cards: [['清饮料包括', ['清水、**无果肉**果汁、苏打饮料、清茶、黑咖啡', '**不包括酒精**；牛奶不算清饮料'], C.blue], ['为什么', ['防反流误吸、窒息和吸入性肺炎', '正常胃排空 4–6 小时，焦虑、创伤会明显变慢'], C.amber], ['饱胃还要急诊手术', ['全麻、局麻、椎管内麻醉**都有**呕吐误吸风险', '合并排空减退者：延长禁食，加促动力药、抑酸药'], C.red]] });
    q.tick = function (t) { B.forEach(function (b) { b[0].setAttribute('width', (b[1] * pr(t, b[2], b[2] + 900)).toFixed(1)); }); };
  }

  /* ---------- 吸入药 ---------- */
  function drawMac(g, q) {
    var D = [['地氟烷', 6, .42, C.blue], ['氧化亚氮', 105, .47, C.purple], ['七氟烷', 2, .65, C.green], ['异氟烷', 1.15, 1.4, C.teal], ['恩氟烷', 1.7, 1.9, C.amber], ['氟烷', .75, 2.4, C.orange], ['乙醚', 1.9, 12, C.red]], B = [];
    K.text(g, 34, 78, '药物', { size: 14, bold: true }); K.text(g, 130, 78, 'MAC（%）越小越强', { size: 15, bold: true, color: C.red }); K.text(g, 390, 78, '血/气分配系数 越小越快', { size: 15, bold: true, color: C.blue });
    D.forEach(function (d, i) { var y = 92 + i * 33, G = S('g', null, g); S('rect', { x: 20, y: y, width: 600, height: 28, rx: 7, fill: i % 2 ? 'transparent' : 'var(--pan)' }, G); K.text(G, 34, y + 20, d[0], { size: 15, bold: true, color: d[3] }); var a = S('rect', { x: 130, y: y + 5, width: 0, height: 18, rx: 4, fill: K.mix(C.red, 60) }, G), b = S('rect', { x: 390, y: y + 5, width: 0, height: 18, rx: 4, fill: K.mix(C.blue, 60) }, G), wa = Math.min(170, 170 * Math.log(1 + d[1] * 2) / Math.log(211)), wb = 160 * Math.min(1, Math.log(1 + d[2] * 2) / Math.log(25)); K.text(G, 138 + wa, y + 20, String(d[1]), { size: 15, bold: true }); K.text(G, 398 + wb, y + 20, String(d[2]), { size: 15, bold: true }); B.push([a, wa, b, wb, 400 + i * 260]); q.show(G, 200 + i * 260); });
    var ch = K.chart(g, { x: 676, y: 92, w: 244, h: 210, x0: 0, x1: 10, y0: 0, y1: 1.05, noY: true, xticks: [[0, '开始吸'], [10, '时间']], series: [{ pts: [[0, 0], [1, .62], [2, .82], [4, .93], [7, .98], [10, 1]], color: C.blue, width: 4 }, { pts: [[0, 0], [1, .1], [2, .18], [4, .32], [7, .48], [10, .6]], color: C.red, width: 4 }] }); K.text(g, 676, 78, '脑内浓度（示意）', { size: 15, bold: true }); q.show(K.text(g, 770, 152, '血/气低：上得快', { size: 13.5, bold: true, color: C.blue, cls: 'halo' }), 2600); q.show(K.text(g, 790, 262, '血/气高：上得慢', { size: 13.5, bold: true, color: C.red, cls: 'halo' }), 2600);
    X.row(g, q, { x: 20, y: 340, w: 920, h: 186, fill: true, t0: 3600, step: 1100, cards: [['MAC 是什么', ['一个大气压下和纯氧同吸，**50% 的病人切皮时不动**的肺泡浓度', 'MAC 越小效能越强；与**油/气**分配系数成正比'], C.red], ['血/气分配系数', ['反映**可控性**：越低，诱导和苏醒越快', '氧化亚氮、地氟烷、七氟烷都低'], C.blue], ['七氟烷', ['对呼吸道**无刺激**，舒张支气管', '诱导、维持都能用，小儿常用'], C.green], ['地氟烷', ['苏醒最快，适合门诊手术', '要专用蒸发器，价格较贵'], C.teal]] });
    q.tick = function (t) { B.forEach(function (b) { var u = pr(t, b[4], b[4] + 900); b[0].setAttribute('width', (b[1] * u).toFixed(1)); b[2].setAttribute('width', (b[3] * u).toFixed(1)); }); ch.to(10 * pr(t, 2200, 6200)); };
  }

  /* ---------- 氧化亚氮 ---------- */
  /* ---------- 小血管纵切：内皮细胞、红细胞；o.gap 列出受损、收缩的内皮 ---------- */
  function plVessel(g, x, y, w, h, o) {
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), sd = 23, i, r = h / 2; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    var d = 'M' + (x + r * .5) + ',' + y + ' H' + (x + w - r * .5) + ' C' + (x + w + r * .3) + ',' + (y + h * .2) + ' ' + (x + w + r * .3) + ',' + (y + h * .8) + ' ' + (x + w - r * .5) + ',' + (y + h) + ' H' + (x + r * .5) + ' C' + (x - r * .3) + ',' + (y + h * .8) + ' ' + (x - r * .3) + ',' + (y + h * .2) + ' ' + (x + r * .5) + ',' + y + ' Z', L = A.solid(G, d, mx('var(--blood)', 60, DK), { ao: Math.min(26, h * .4), aoo: .55, rim: 0, sw: 0 });
    var n = Math.round(w * h / 460), RB = S('g', { opacity: o.rbc == null ? 1 : o.rbc }, L.inner); for (i = 0; i < n; i++) { var cx = x + 8 + (i + R() * .8) * (w - 16) / n, cy = y + h * (.2 + R() * .6), rx = 6.4, ry = 3.4 + R() * 2.4, a = (R() - .5) * 70; var E = S('g', { transform: 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + a.toFixed(0) + ')' }, RB); S('ellipse', { rx: rx, ry: ry, fill: '#cf4a40', stroke: '#7a1f1c', 'stroke-width': .8 }, E); S('ellipse', { rx: rx * .46, ry: ry * .44, fill: '#9c2c28' }, E); }
    var N = o.n || Math.round(w / 38), cw = (w - r * .6) / N; [0, 1].forEach(function (b) { for (i = 0; i < N; i++) {   // 内皮：梭形，核向腔内突
      if (!b && o.hole && x + r * .3 + (i + .5) * cw > o.hole[0] && x + r * .3 + (i + .5) * cw < o.hole[1]) continue; var bad = o.gap && o.gap.indexOf(b * 100 + i) >= 0, sh = bad ? cw * .24 : 1.2, x0 = x + r * .3 + i * cw + sh, x1 = x + r * .3 + (i + 1) * cw - sh, k = b ? -1 : 1, yy = b ? y + h : y, m = (x0 + x1) / 2, t = bad ? 7 : 6; var c = bad ? '#e07a5c' : mx('#e3a79a', 84, 'var(--pan)');
      A.solid(G, 'M' + x0 + ',' + yy + ' C' + (x0 + cw * .2) + ',' + (yy - k * 3) + ' ' + (x1 - cw * .2) + ',' + (yy - k * 3) + ' ' + x1 + ',' + yy + ' C' + (m + cw * .26) + ',' + (yy + k * 2.4) + ' ' + (m + cw * .16) + ',' + (yy + k * t) + ' ' + m + ',' + (yy + k * t) + ' C' + (m - cw * .16) + ',' + (yy + k * t) + ' ' + (m - cw * .26) + ',' + (yy + k * 2.4) + ' ' + x0 + ',' + yy + ' Z', c, { ao: 3, rim: 1, sw: .9 }); S('ellipse', { cx: m, cy: yy + k * 2.6, rx: Math.min(7, cw * .2), ry: 2.3, fill: '#6a3558', opacity: .9 }, G);
    } }); return G;
  }
  function figN2o(F, q) {
    var L = {}, N = [], O = [], i; var AX = window.Atlas, AW = S('g', { class: 'flat' }, F), PK = AX.mx('#dd9aa2', 84, 'var(--pan)'); AX.solid(AW, 'M190,14 V46 C130,56 92,104 92,160 C92,228 146,280 210,280 C274,280 328,228 328,160 C328,104 290,56 230,46 V14 L224,14 V51 C282,58 321,106 321,160 C321,223 272,273 210,273 C148,273 99,223 99,160 C99,106 138,58 196,51 V14 Z', PK, { ao: 4, rim: 1.6, sw: 1.2, edge: AX.mx('#8f4a55', 80, 'var(--pan)') }); S('circle', { cx: 210, cy: 162, r: 110, fill: 'var(--air)', 'fill-opacity': .5 }, AW); [[95, 140, 84], [102, 208, 60], [150, 262, 28], [270, 262, -28], [318, 208, -60], [325, 138, -84], [286, 74, -44], [134, 74, 44]].forEach(function (n) { S('ellipse', { rx: 8, ry: 3.4, fill: '#7a4a86', transform: 'translate(' + n[0] + ',' + n[1] + ') rotate(' + n[2] + ')' }, AW); }); K.text(F, 90, 70, '肺泡', { size: 16, bold: true });
    AX.tube(AW, 'M14,333 C110,286 310,286 406,333', 48, AX.mx('#dd9aa2', 70, 'var(--pan)'), { cap: 'round', flat: 1 }); AX.tube(AW, 'M14,333 C110,286 310,286 406,333', 40, AX.mx('var(--blood)', 52, AX.DK), { cap: 'round', flat: 1 }); var RP = S('path', { d: 'M20,331 C110,287 310,287 400,331', fill: 'none' }, AW), RL = RP.getTotalLength(); for (i = 0; i < 19; i++) { var rp = RP.getPointAtLength(RL * (i + .5) / 19), RG = S('g', { transform: 'translate(' + rp.x.toFixed(1) + ',' + (rp.y + (i * 7 % 5 - 2) * 4).toFixed(1) + ') rotate(' + (i * 47 % 90 - 45) + ')', opacity: .7 }, AW); S('ellipse', { rx: 8, ry: 5.4, fill: '#cf4a40', stroke: '#7a1f1c', 'stroke-width': .8 }, RG); S('ellipse', { rx: 3.6, ry: 2.2, fill: '#9c2c28' }, RG); } K.text(F, 34, 362, '肺毛细血管', { size: 15, bold: true });
    for (i = 0; i < 34; i++) N.push(S('circle', { r: 6, fill: C.purple }, F)); for (i = 0; i < 22; i++) O.push(S('circle', { r: 6, fill: C.red }, F));
    q.show(K.legend(F, 262, 362, [[C.purple, 'N₂O'], [C.red, 'O₂']], { size: 14 }), 0); S('rect', { x: 30, y: 384, width: 360, height: 72, rx: 12, fill: 'var(--pan)', stroke: 'var(--line)' }, F); L.a = K.text(F, 210, 414, '', { size: 17, bold: true, anchor: 'middle' }); L.b = K.text(F, 210, 440, '', { size: 14.5, anchor: 'middle' });
    var ST = [['吸入：N₂O 50%–70%，O₂ 不低于 30%', '两种气体按比例进出', null], ['停吸 N₂O：大量涌回肺泡，冲淡氧', '弥散性缺氧，SpO₂ 下降', 1], ['改吸纯氧 5–10 分钟', '把涌出来的 N₂O 吹走', 2]], rnd = function (k) { var v = Math.sin(k * 91.7) * 43758.5; return v - Math.floor(v); }, last = -1;
    q.tick = function (t) {
      var c = (t % 10800) / 3600, k = Math.floor(c), u = c - k; if (k !== last) { last = k; L.a.textContent = ST[k][0]; L.b.textContent = ST[k][1]; L.a.style.fill = [C.purple, C.red, C.green][k]; }
      N.forEach(function (d, j) { var a = rnd(j) * 6.28 + t / 2600, r = 26 + 74 * rnd(j + 50), ax = 210 + r * Math.cos(a), ay = 160 + r * Math.sin(a), bx = 34 + 352 * rnd(j + 9), w = (bx - 210) / 190, by = 312 + 20 * w * w + 8 * Math.sin(t / 400 + j), inA; if (k === 0) inA = j % 2 ? 1 : 0; else if (k === 1) inA = j % 2 ? 1 : cl(u * 2 - rnd(j), 0, 1); else inA = 1; var up = k === 2 ? cl(u * 1.9 - rnd(j + 3), 0, 1) : 0; d.setAttribute('cx', (bx + (ax - bx) * inA + (210 - ax) * up).toFixed(1)); d.setAttribute('cy', (by + (ay - by) * inA + (10 - ay) * up).toFixed(1)); d.setAttribute('opacity', up > .92 ? 0 : 1); });
      O.forEach(function (d, j) { var a = rnd(j + 200) * 6.28 - t / 3000, r = 20 + 82 * rnd(j + 250), x = 210 + r * Math.cos(a), y = 160 + r * Math.sin(a), v = k === 0 ? j < 11 : k === 1 ? j < 11 - 7 * u : j < 4 + 20 * u; d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1)); d.setAttribute('opacity', v ? 1 : 0); });
    };
  }

  /* ---------- 静脉麻醉药 ---------- */
  function drawIv(g, q) {
    var R = [['氯胺酮', '显著', '升高', '心率、血压上升', '休克病人诱导，小儿基础麻醉', '幻觉噩梦、分泌物多，颅高压慎用', C.red], ['依托咪酯', '无', '降低', '影响很小', '年老体弱、危重、心脏病', '肌阵挛；反复用抑制肾上腺皮质', C.blue], ['丙泊酚', '轻微', '降低', '明显抑制，血压下降', '诱导和维持，苏醒快而完全', '注射痛、呼吸抑制', C.amber], ['咪达唑仑', '无', '降低', '影响轻', '术前镇静、ICU 镇静', '顺行性遗忘', C.purple], ['右美托咪定', '有', '—', '心动过缓、低血压', '术中镇静、机械通气镇静', 'α₂ 激动剂，可减少阿片用量', C.teal]];
    var gr = K.grid(g, { x: 20, y: 54, cols: [112, 74, 74, 170, 236, 254], rh: 44, hh: 32, size: 14.5, head: ['药物', '镇痛', '颅内压', '循环', '最适合', '留意'], rows: R.map(function (r) { return r.slice(0, 6); }), color: function (r, c) { return c === 0 ? R[r][6] : c === 2 ? (r === 0 ? C.red : r < 4 ? C.green : null) : null; }, boldCell: function (r, c) { return c === 2 || c === 1 && r === 0; } });
    q.show(gr.g, 100); R.forEach(function (r, i) { q.at(700 + i * 1100, function () { gr.hlRow(i); }); }); q.at(6300, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 322, w: 920, h: 150, fill: true, t0: 5400, step: 900, max: 15.5, cards: [['吗啡', ['抑制呼吸；**释放组胺**，可致支气管痉挛', '扩张血管、降血压，对心肌无明显抑制'], C.red], ['芬太尼、舒芬太尼', ['芬太尼是吗啡的 **75–125 倍**；舒芬太尼再强 5–10 倍', '循环干扰小，心血管手术常用'], C.blue], ['瑞芬太尼', ['超短效，停药 **5–8 分钟**恢复自主呼吸', '停药前要先接上别的镇痛'], C.amber], ['哌替啶', ['解除平滑肌痉挛；抑制心肌', '2 岁以内不宜'], C.purple]] });
    X.banner(g, q, 20, 484, 920, '一句话', '休克用**氯胺酮**，心脏差用**依托咪酯**，要醒得快用**丙泊酚**；颅内高压别用氯胺酮', 8600, { size: 15 });
  }

  /* ---------- 肌松药 ---------- */
  /* ---------- 突触：末梢、肌膜皱褶、囊泡用有体积的画法 ---------- */
  function plTerminal(g, d, o) {   // 神经末梢：半透明胞质，内有线粒体和微管
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, c = o.c || mx('var(--cortex)', 72, 'var(--pan)'), q = A.solid(g, d, c, { ao: o.ao || 26, aoo: .5, rim: 4, sw: 1.8 });
    (o.mito || []).forEach(function (m) { var G = S('g', { transform: 'translate(' + m[0] + ',' + m[1] + ') rotate(' + m[2] + ')', opacity: .9 }, q.inner), p = A.solid(G, 'M-15,-8 H15 C24,-8 24,8 15,8 H-15 C-24,8 -24,-8 -15,-8 Z', mx('#c47f5e', 60, 'var(--pan)'), { ao: 6, rim: 1.4, sw: 1 }); A.line(p.inner, 'M-17,-7 V3 M-10,7 V-3 M-3,-7 V3 M4,7 V-3 M11,-7 V3 M17,7 V-3', mx('#c47f5e', 36, DK), 3, .8); A.line(p.inner, 'M-17,-7 V3 M-10,7 V-3 M-3,-7 V3 M4,7 V-3 M11,-7 V3 M17,7 V-3', mx('#e0a883', 60, 'var(--pan)'), 1.3, .9); });
    if (o.tub) A.line(q.inner, o.tub, mx(c, 58, DK), 1.3, .5); return q;
  }
  function plMuscle(g, d, y0, y1, x0, x1) {   // 肌纤维：皱褶边缘 + 纵行肌原纤维的横纹
    var A = window.Atlas, mx = A.mx, DK = A.DK, c = mx('var(--musc)', 76, 'var(--pan)'), q = A.solid(g, d, c, { ao: 18, aoo: .55, rim: 3.4, sw: 2 }), s = '', t = '', y, x; for (y = y0; y < y1; y += 9) s += 'M' + x0 + ',' + y + ' H' + x1 + ' '; for (x = x0 + 5; x < x1; x += 11) t += 'M' + x + ',' + (y0 - 4) + ' V' + y1 + ' ';
    A.line(q.inner, s, mx(c, 60, DK), 1.1, .42); A.line(q.inner, t, mx(c, 66, DK), 3.4, .16); return q;
  }
  function plVesicle(G, x, y, r, c) { var A = window.Atlas; S('circle', { cx: x, cy: y, r: r, fill: A.grad(c), stroke: A.mx(c, 50, A.DK), 'stroke-width': 1.2, class: 'flat' }, G); S('ellipse', { cx: x - r * .3, cy: y - r * .4, rx: r * .32, ry: r * .2, fill: '#fff', 'fill-opacity': .4, class: 'flat' }, G); }
  function drawRelax(g, q) {
    var W = [['去极化：琥珀胆碱', C.red, 20], ['非去极化：罗库溴铵等', C.blue, 486]], MM = [];
    W.forEach(function (w, i) {
      var x = w[2], G = S('g', null, g), k, R = [], A1 = []; S('rect', { x: x, y: 52, width: 454, height: 238, rx: 14, class: 'pc' }, G); K.text(G, x + 18, 80, w[0], { size: 17.5, bold: true, color: w[1] });
      plTerminal(G, 'M' + (x + 120) + ',92 C' + (x + 120) + ',118 ' + (x + 70) + ',122 ' + (x + 70) + ',142 C' + (x + 70) + ',158 ' + (x + 384) + ',158 ' + (x + 384) + ',142 C' + (x + 384) + ',122 ' + (x + 334) + ',118 ' + (x + 334) + ',92 Z', { c: 'color-mix(in srgb,var(--nerve) 40%,var(--cortex))', ao: 18, mito: [[x + 138, 118, -22], [x + 318, 118, 22]] }); K.text(G, x + 227, 114, '运动神经末梢', { size: 13.5, anchor: 'middle', bold: true, cls: 'halo' });
      for (k = 0; k < 5; k++) plVesicle(G, x + 116 + k * 56, 139, 8.6, '#4f9f77');
      var mq = plMuscle(G, 'M' + (x + 30) + ',218 H' + (x + 424) + ' V278 H' + (x + 30) + ' Z', 236, 278, x + 30, x + 424), mem = (function (u) { return { setAttribute: function (k, v) { if (k === 'fill') u.body.setAttribute('fill', v); else u.setAttribute(k, v); } }; })(mq), ml = K.text(G, x + 227, 262, '', { size: 14.5, bold: true, anchor: 'middle', cls: 'halo' });
      for (k = 0; k < 8; k++) { var rx = x + 66 + k * 46; P(G, 'M' + (rx - 11) + ',218 C' + (rx - 11) + ',234 ' + (rx + 11) + ',234 ' + (rx + 11) + ',218', 'var(--pan)', 'var(--ink)', 2); R.push(S('circle', { r: 7.5, fill: w[1], stroke: '#fff' }, G)); A1.push(S('circle', { r: 6, fill: C.green, stroke: '#fff' }, G)); }
      q.show(G, 200 + i * 700); MM.push({ x: x, R: R, A: A1, mem: mem, ml: ml, G: G });
    });
    q.show(K.legend(g, 330, 306, [[C.green, '乙酰胆碱'], [C.red, '琥珀胆碱'], [C.blue, '非去极化药']], { size: 13.5 }), 400);
    var gr = K.grid(g, { x: 20, y: 318, cols: [150, 384, 386], rh: 34, hh: 30, size: 14.5, head: ['', '去极化（琥珀胆碱）', '非去极化（维库、罗库、顺阿曲库铵）'], hcolor: function (c) { return [null, C.red, C.blue][c]; }, rows: [['肌松前肌颤', '有', '没有'], ['抗胆碱酯酶药', '不能拮抗，反而增强', '能拮抗（新斯的明）'], ['特点', '最快：1 分钟达高峰，10–12 分钟恢复', '罗库溴铵 60 秒可插管；顺阿曲库铵靠霍夫曼降解'], ['禁忌、慎用', '严重创伤、烧伤、截瘫、青光眼、颅高压（血钾↑）', '重症肌无力慎用；肝肾差慎用维库溴铵']], boldCell: function (r, c) { return c > 0 && r < 2; } }); q.show(gr.g, 2600);
    X.banner(g, q, 20, 492, 920, '红线', '肌松药**没有镇静、镇痛作用**，不能单独用；用之前必须有人工气道，能控制呼吸', 7600, { size: 14.5 });
    q.tick = function (t) {
      var c = (t % 11800) / 11800, rnd = function (k) { var v = Math.sin(k * 37.7) * 43758.5; return v - Math.floor(v); };
      MM.forEach(function (m, i) {
        m.R.forEach(function (d, k) { var u = pr(c * 9000, 300 + k * 90, 1500 + k * 90), rx = m.x + 66 + k * 46, off = i === 1 && c > .62 && k % 3 ? pr(c * 9000, 5700 + k * 60, 6900 + k * 60) : 0; d.setAttribute('cx', (m.x + 20 + rnd(k) * 414 + (rx - m.x - 20 - rnd(k) * 414) * u + off * 12).toFixed(1)); d.setAttribute('cy', (176 + 44 * u - 36 * off).toFixed(1)); });
        m.A.forEach(function (d, k) { var rx = m.x + 66 + k * 46, act = i === 1 && c > .62 && k % 3, u = act ? pr(c * 9000, 5900 + k * 60, 7200 + k * 60) : 0; d.setAttribute('cx', (rx + 16 - 16 * u + 5 * Math.sin(t / 260 + k)).toFixed(1)); d.setAttribute('cy', (184 + 7 * Math.sin(t / 330 + k * 2) + 34 * u).toFixed(1)); });
        var fas = i === 0 && c > .15 && c < .34; m.mem.setAttribute('transform', fas ? 'translate(' + (3 * Math.sin(t / 26)).toFixed(1) + ',' + (2 * Math.cos(t / 21)).toFixed(1) + ')' : ''); m.mem.setAttribute('fill', i === 0 && c > .15 ? K.mix('#ffb74d', 70) : i === 1 && c > .72 ? K.mix('#ffb74d', 70) : K.mix('var(--musc)', 70));
        m.ml.textContent = i === 0 ? (c < .15 ? '肌膜' : fas ? '去极化：肌纤维成束颤动' : '持续去极化，不再起反应：肌松') : c < .2 ? '肌膜' : c < .62 ? '受体被占住，不去极化：肌松' : c < .8 ? '给新斯的明：乙酰胆碱增多' : '乙酰胆碱抢回受体，肌力恢复';
      });
    };
  }

  /* ---------- 麻醉过程 ---------- */
  function drawStage(g, q) {
    var ch = K.chart(g, { x: 60, y: 88, w: 860, h: 158, x0: 0, x1: 100, y0: 0, y1: 10, noY: true, xticks: [[0, '给药'], [16, '插管'], [30, '切皮'], [74, '缝皮'], [100, '清醒']], bands: [{ from: 0, to: 20, color: C.blue, label: '诱导' }, { from: 20, to: 76, color: C.green, label: '维持' }, { from: 76, to: 100, color: C.amber, label: '苏醒' }], series: [{ pts: [[0, .3], [6, 3], [12, 6.4], [20, 6.8], [30, 6.2], [45, 6.6], [60, 6.4], [74, 5.8], [84, 3], [92, 1.4], [100, .4]], color: C.acc, width: 4, fill: .14 }] }); K.text(g, 60, 76, '麻醉深度', { size: 14, bold: true, cls: 't-mut' });
    var gr = K.grid(g, { x: 20, y: 286, cols: [130, 250, 236, 304], rh: 38, hh: 30, size: 14, head: ['分期（表 15-3）', '呼吸', '循环', '眼征'], rows: [['浅麻醉期', '不规则、呛咳、喉痉挛', '血压↑ 心率↑', '睫毛反射（−）眼睑反射（+）流泪'], ['手术麻醉期', '规律、气道阻力↓', '稍低但稳定', '眼睑反射（−）眼球固定于中央'], ['深麻醉期', '膈肌呼吸、频率↓', '血压↓', '对光反射（−）瞳孔散大']], color: function (r, c) { return c === 0 ? [C.amber, C.green, C.red][r] : null; } }); q.show(gr.g, 1400); [0, 1, 2].forEach(function (i) { q.at(2200 + i * 1300, function () { gr.hlRow(i); }); }); q.at(6200, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 442, w: 920, h: 84, fill: true, t0: 5600, step: 900, max: 14.5, cards: [['术中知晓', ['肌松够、镇痛够，**意识没消失**：能感知却说不出'], C.red], ['全静脉麻醉 TIVA', ['静脉麻醉药 + 镇痛药 + 肌松药，无环境污染'], C.blue], ['判断深浅', ['流泪偏**浅**，角膜干燥无光偏**深**；脑电双频指数'], C.green]] });
    q.tick = function (t) { ch.to(100 * pr(t, 300, 6500)); };
  }

  /* ---------- 气管插管 ---------- */
  function figTube(F, q) {
    var H = head(F, 78, 40, 1.16), c, G = S('g', null, F); c = tube(H); var tip = H.at(124, 322), teeth = H.at(40, 196);
    q.show(X.tag(F, teeth[0], teeth[1], 20, 330, '门齿处看刻度\n男 22–24 cm，女 20–22 cm', { color: C.red, size: 14, anchor: 'start' }), 1200);
    q.show(X.tag(F, H.at(129, 300)[0] + 12, H.at(129, 300)[1], 300, 340, '套囊\n充气封住气管', { color: C.blue, size: 14, anchor: 'start' }), 2400); q.show(X.tag(F, H.at(135, 264)[0] + 6, H.at(135, 264)[1], 322, 268, '声门', { color: C.purple, size: 14, anchor: 'start' }), 1800);
    // 气道压小表
    var PG = S('g', null, F); S('rect', { x: 22, y: 392, width: 376, height: 70, rx: 12, fill: 'var(--pan)', stroke: 'var(--line)' }, PG); var w = S('path', { fill: 'none', stroke: C.green, 'stroke-width': 3 }, PG), l = K.text(PG, 384, 414, '', { size: 15, bold: true, anchor: 'end' }), M = [['气道压正常', 1, C.green], ['突然下降：漏气、脱落', .32, C.red], ['突然升高：打折、痰堵、痉挛', 1.6, C.amber]]; q.show(PG, 200);
    q.tick = function (t) { var k = Math.floor(t / 3200) % 3, m = M[k], d = '', i; for (i = 0; i <= 120; i++) { var ph = (i / 40 + t / 900) % 1, v = ph < .4 ? Math.sin(ph / .4 * 1.57) : ph < .5 ? 1 - (ph - .4) * 10 : 0; d += (i ? ' L' : 'M') + (32 + i * 1.5).toFixed(1) + ',' + (452 - v * 26 * m[1]).toFixed(1); } w.setAttribute('d', d); w.style.stroke = m[2]; l.textContent = m[0]; l.style.fill = m[2]; c.setAttribute('rx', k === 1 ? 6 : 12); };
  }

  /* ---------- 反流误吸 ---------- */
  function figAsp(F, q) {
    var DR = [], i; A.chest(F, 224, 86, 1.12, { ribs: false }); P(F, 'M224,30 L224,90', 'none', 'var(--air)', 18); P(F, 'M246,30 C250,150 250,300 262,372', 'none', 'color-mix(in srgb,var(--musc) 60%,var(--pan))', 13, { 'stroke-linecap': 'round' }); P(F, 'M258,362 C250,392 270,410 300,404 C336,396 352,420 336,446 C310,470 250,462 236,430 C230,408 236,380 258,362 Z', 'color-mix(in srgb,var(--musc) 45%,var(--pan))', 'var(--musc-edge)', 2); P(F, 'M240,420 C262,412 310,428 338,430 C326,462 254,462 240,420 Z', '#b9c94a', 'none', 0, { opacity: .8 }); K.text(F, 372, 440, '胃液', { size: 14, bold: true, anchor: 'middle' });
    var SH = S('ellipse', { cx: 146, cy: 292, rx: 0, ry: 0, fill: '#b9c94a', opacity: .55 }, F); for (i = 0; i < 9; i++) DR.push(S('circle', { r: 6, fill: '#b9c94a', stroke: '#6f7a1c' }, F));
    q.show(X.tag(F, 146, 300, 30, 356, '右下叶最常受累', { color: C.red, size: 14.5, anchor: 'start' }), 5200); q.show(X.tag(F, 246, 40, 300, 34, '反流到咽喉部', { color: C.amber, size: 14.5, anchor: 'start' }), 1500);
    var PATH = [[262, 372], [250, 250], [246, 120], [240, 34], [226, 30], [224, 96], [206, 150], [168, 214], [146, 290]];
    q.tick = function (t) { DR.forEach(function (d, k) { var u = (t - 900 - k * 520) / 4200; if (u < 0) return d.setAttribute('opacity', 0); u = u % 1; var s = u * (PATH.length - 1), a = Math.floor(s), b = Math.min(PATH.length - 1, a + 1), f = s - a; d.setAttribute('opacity', 1); d.setAttribute('cx', PATH[a][0] + (PATH[b][0] - PATH[a][0]) * f); d.setAttribute('cy', PATH[a][1] + (PATH[b][1] - PATH[a][1]) * f); }); var v = pr(t, 4600, 8200); SH.setAttribute('rx', 46 * v); SH.setAttribute('ry', 52 * v); };
  }

  /* ---------- 呼吸道梗阻 ---------- */
  function drawAir(g, q) {
    var D = [['舌后坠', C.red, '最常见；打鼾声'], ['喉痉挛', C.purple, '吸气困难，喉鸣'], ['支气管痉挛', C.blue, '哮鸣音，重者呼吸音消失']], H = [], BR;
    D.forEach(function (d, i) {
      var x = 20 + i * 310, G = S('g', null, g); S('rect', { x: x, y: 52, width: 300, height: 268, rx: 14, class: 'pc' }, G); K.text(G, x + 16, 80, d[0], { size: 18, bold: true, color: d[1] }); K.text(G, x + 284, 80, d[2], { size: 13.5, anchor: 'end', bold: true });
      if (i < 2) H.push(head(G, x + 60, 86, .69)); else { S('circle', { cx: x + 150, cy: 200, r: 84, fill: K.mix('var(--musc)', 65), stroke: 'var(--musc-edge)', 'stroke-width': 3 }, G); S('circle', { cx: x + 150, cy: 200, r: 68, fill: '#e9b3a8' }, G); BR = blobAir(G, x + 150, 200); q.show(X.tag(G, x + 208, 142, x + 226, 116, '平滑肌收缩', { color: C.blue, size: 13, anchor: 'start' }), 3600); }
      q.show(G, 200 + i * 1000);
    });
    q.show(X.tag(g, 20 + 60 + 150 * .69, 86 + 228 * .69, 222, 300, '舌根贴住咽后壁', { color: C.red, size: 13.5, anchor: 'start' }), 1600); q.show(X.tag(g, 330 + 60 + 136 * .69, 86 + 265 * .69, 520, 300, '声门关闭', { color: C.purple, size: 13.5, anchor: 'start' }), 2600);
    X.row(g, q, { x: 20, y: 332, w: 920, h: 194, fill: true, t0: 4200, step: 1100, cards: [['舌后坠怎么办', ['**头后仰、托起下颌**', '口咽或鼻咽通气管', '全麻拔管后、镇静过深时最多见'], C.red], ['喉痉挛怎么办', ['浅麻醉下刺激喉头、肛门、尿道、宫颈诱发', '轻：**面罩加压给氧**；重：肌松药后控制通气，或**环甲膜穿刺**给氧'], C.purple], ['支气管痉挛怎么办', ['多见于**哮喘、慢阻肺**，插管诱发', '保持麻醉深度和氧合；氨茶碱、激素、支气管扩张药', '哮喘病人首选**氯胺酮、吸入麻醉药**'], C.blue]] });
    function blobAir(G, cx, cy) { return S('path', { fill: 'var(--air)', stroke: '#8e3f47', 'stroke-width': 2, 'data-c': cx + ',' + cy }, G); }
    q.tick = function (t) { var u = .5 - .5 * Math.cos(cl((t - 600) / 5200, 0, 1) * Math.PI); if (H[0]) H[0].set({ tongue: u }); if (H[1]) H[1].set({ spasm: pr(t, 1600, 4200) }); if (BR) { var c = BR.getAttribute('data-c').split(',').map(Number), v = pr(t, 2600, 6200), r = 56 - 34 * v, d = '', i; for (i = 0; i <= 60; i++) { var a = i / 60 * 6.2832, rr = r * (1 + .34 * v * Math.sin(a * 6)); d += (i ? ' L' : 'M') + (c[0] + rr * Math.cos(a)).toFixed(1) + ',' + (c[1] + rr * Math.sin(a)).toFixed(1); } BR.setAttribute('d', d + ' Z'); } };
  }

  /* ---------- 循环与低氧 ---------- */
  function drawCirc(g, q) {
    var gr = K.grid(g, { x: 20, y: 54, cols: [128, 262, 288, 242], rh: 62, hh: 32, size: 14.5, head: ['并发症', '诊断线', '常见原因', '先做什么'], rows: [['低氧血症', '吸空气 SpO₂ <90%、PaO₂ <60 mmHg；吸纯氧 PaO₂ <90 mmHg', '供氧故障、导管进一侧、肺不张、误吸、肺水肿', '查设备和导管，给氧'], ['低血压', '收缩压降幅 >30% 或 <80 mmHg', '麻醉过深、失血、过敏、牵拉内脏', '调浅麻醉、补液、升压；牵拉引起的停手加阿托品'], ['高血压', '收缩压 >160 mmHg 或升幅 >30%', '麻醉过浅、CO₂ 潴留、嗜铬细胞瘤、甲亢、氯胺酮', '去诱因，加深麻醉，再用降压药'], ['心律失常', '心率快加血压高：麻醉过浅', '低氧、CO₂ 潴留、胆心反射、眼心反射', '心动过缓停止操作，阿托品']], color: function (r, c) { return c === 0 ? [C.blue, C.red, C.orange, C.purple][r] : null; }, boldCell: function (r, c) { return c === 1; } }); q.show(gr.g, 100); [0, 1, 2, 3].forEach(function (i) { q.at(700 + i * 1300, function () { gr.hlRow(i); }); }); q.at(6000, function () { gr.hlRow(-1); });
    var RK = S('g', null, g); K.text(RK, 20, 368, '术后恶心呕吐：四个危险因素，占两条就预防', { size: 16, bold: true }); q.show(RK, 5000); [['👩', '女性'], ['🚗', '晕动病或既往发作'], ['🚭', '不吸烟'], ['💊', '用阿片类药']].forEach(function (d, i) { var x = 20 + i * 158, G = S('g', null, g); S('rect', { x: x, y: 382, width: 148, height: 78, rx: 12, fill: K.mix(C.pink, 10), stroke: K.mix(C.pink, 55) }, G); K.icon(G, x + 74, 408, d[0], 28); K.text(G, x + 74, 448, d[1], { size: 14, bold: true, anchor: 'middle' }); q.show(G, 5400 + i * 450); });
    X.stack(g, q, { x: 664, y: 346, w: 276, h: 114, t0: 7400, cards: [['预防用药', ['5-HT₃ 受体拮抗剂、糖皮质激素、氟哌利多、甲氧氯普胺；少用吸入药和阿片'], C.pink]] });
    X.banner(g, q, 20, 474, 920, '术后苏醒延迟', '最常见原因是**全麻药残余作用**；先保证循环、通气和供氧，再查血糖、电解质、体温、脑血管意外', 8200, { size: 14.5 });
  }

  /* ---------- 恶性高热 ---------- */
  function figMh(F, q) {
    var V = [], TM = K.chart(F, { x: 56, y: 40, w: 340, h: 150, x0: 0, x1: 45, y0: 36, y1: 43, yticks: [[37, '37'], [39, '39'], [42, '42℃']], xticks: [[0, '诱导'], [15, '15'], [30, '30'], [45, '分钟']], series: [{ pts: [[0, 36.6], [6, 36.8], [10, 37.3], [15, 38.3], [20, 39.3], [25, 40.3], [30, 41.2], [34, 41.6], [38, 40.4], [45, 38.4]], color: C.red, width: 4, fill: .12 }] });
    q.show(K.text(F, 66, 56, '5 分钟升 1℃，可超过 42℃', { size: 14.5, bold: true, color: C.red, cls: 'halo' }), 1600); q.show(K.text(F, 366, 92, '丹曲林', { size: 14.5, bold: true, anchor: 'middle', color: C.green, cls: 'halo' }), 6800);
    V.push(A.vital(F, 22, 226, 120, 'PETCO₂', '38', 'mmHg', C.amber)); V.push(A.vital(F, 150, 226, 120, '心率', '78', '次/分', C.green)); V.push(A.vital(F, 278, 226, 120, 'pH', '7.40', '', C.purple));
    var Pn = K.person(F, 0, 0, .92, { shirt: '#8fb8c9', shorts: 'none' }); Pn.g.setAttribute('transform', 'translate(64,396) rotate(-90) scale(.92)'); S('rect', { x: 30, y: 432, width: 366, height: 14, rx: 6, fill: 'var(--mut)' }, F); var LB = K.text(F, 210, 316, '', { size: 16, bold: true, anchor: 'middle', color: C.red });
    q.tick = function (t) { var u = pr(t, 600, 8600) * 45; TM.to(cl(t - 600, 0, 8000) / 8000 * 45); u = cl(t - 600, 0, 8000) / 8000 * 45; var v = u < 6 ? 0 : u < 34 ? (u - 6) / 28 : Math.max(.25, 1 - (u - 34) / 14); V[0].set(Math.round(38 + 62 * v)); V[1].set(Math.round(78 + 78 * v)); V[2].set((7.4 - .32 * v).toFixed(2)); var st = u > 7 && u < 36; Pn.g.setAttribute('transform', 'translate(' + (64 + (st ? 1.6 * Math.sin(t / 24) : 0)).toFixed(1) + ',396) rotate(-90) scale(.92)'); LB.textContent = u < 6 ? '吸入氟烷类 + 琥珀胆碱' : u < 34 ? '全身肌肉持续痉挛性收缩' : '停药、降温、静注丹曲林'; LB.style.fill = u < 34 ? (u < 6 ? C.blue : C.red) : C.green; };
  }

  X.page({
    title: '全身麻醉图解', sub: '第十五章第一至三节：ASA 分级、禁食、吸入药与静脉药、肌松药、插管、全麻并发症、恶性高热。2026.01 起麻醉成了选择题重灾区',
    items: [
      { id: 'asa', name: 'ASA 分级与术前评估', short: 'ASA 分级', group: '麻醉前', ref: '124–126', tourMs: 11800, draw: drawAsa, title: 'ASA 分级：越高越经不起麻醉', cap: 'Ⅰ–Ⅱ级耐受良好，Ⅲ级风险较大，Ⅳ级很大，Ⅴ级濒死，Ⅵ级脑死亡', cards: [['分级', ['Ⅰ 健康；Ⅱ 轻度并存病，代偿健全；Ⅲ 体力活动受限，能应付日常；Ⅳ 丧失日常活动能力，经常面临生命威胁；Ⅴ 难以维持 24 小时；Ⅵ 脑死亡供体'], C.amber], ['急症', ['在级别后加“急”或 E，风险比择期手术高'], C.red], ['术前准备', ['Hb ≥80 g/L，白蛋白 ≥30 g/L；戒烟至少 2 周；β 受体拮抗剂用到手术当天'], C.green]], key: '“还能应付日常活动”是Ⅲ级，“丧失日常活动能力”是Ⅳ级',
        grid: [['ASA 级别', '围手术期死亡率（%）'], [['Ⅰ', '0.06–0.08'], ['Ⅱ', '0.27–0.40'], ['Ⅲ', '1.82–4.30'], ['Ⅳ', '7.80–23.0'], ['Ⅴ', '9.40–50.7']]] },
      { id: 'fast', name: '术前禁食禁饮', short: '禁食禁饮', group: '麻醉前', ref: '126', exam: ['2026.01 选择'], tourMs: 11500, draw: drawFast, title: '禁食禁饮：2、4、6、8 小时', cap: '清饮料 2，母乳 4，配方奶和易消化固体 6，油炸脂肪肉类 8 小时', cards: [['四个数', ['清饮料 **2 小时**；母乳 **4 小时**', '易消化固体、非母乳奶制品 **6 小时**', '油炸、富含脂肪或肉类 **8 小时**'], C.red], ['清饮料', ['饮用水、无果肉果汁、苏打饮料、清茶、黑咖啡；不含酒精饮料'], C.blue]], key: '二水四母六奶八油', warn: '旧教材的“禁食 12 小时、禁水 4 小时”不能再用。', diff: '记忆卡把出处写成 p127，第 10 版在 p126。' },
      { id: 'mac', name: '吸入麻醉药', short: '吸入麻醉药', group: '麻醉药', ref: '127–128', tourMs: 11200, draw: drawMac, title: '吸入麻醉药：MAC 看强弱，血/气看快慢', cap: 'MAC 越小效能越强；血/气分配系数越低，诱导和苏醒越快', cards: [['MAC', ['使 50% 病人切皮时不动的肺泡浓度；**越小越强**，与油/气分配系数（脂溶性）成正比'], C.red], ['血/气分配系数', ['越低越容易控制，诱导恢复越快：地氟烷 0.42、氧化亚氮 0.47、七氟烷 0.65'], C.blue], ['排出', ['绝大部分以原形经呼吸道排出，小部分经肝代谢'], C.green]], key: '强弱看油，快慢看血',
        grid: [['药物', '油/气', '血/气', 'MAC（%）'], [['乙醚', '65', '12', '1.9'], ['氧化亚氮', '1.4', '0.47', '105'], ['氟烷', '224', '2.4', '0.75'], ['恩氟烷', '98', '1.9', '1.7'], ['异氟烷', '98', '1.4', '1.15'], ['七氟烷', '53.4', '0.65', '2.0'], ['地氟烷', '18.7', '0.42', '6.0']]] },
      { id: 'n2o', name: '氧化亚氮的用法', short: '氧化亚氮', group: '麻醉药', ref: '128、131', exam: ['2026.01 选择'], fig: figN2o, tourMs: 12200, title: '氧化亚氮：停药后先吸 5–10 分钟纯氧', cap: '吸入浓度 50%–70%，氧不低于 30%；停用后吸纯氧防弥散性缺氧', cards: [
        ['怎么用', ['效能很低，**不能单独维持麻醉**', '常用浓度 **50%–70%**，吸入氧浓度**不低于 30%**'], C.purple],
        ['停药时', ['N₂O 迅速弥散回肺泡，冲淡氧 → **弥散性缺氧**', '停吸后吸**纯氧 5–10 分钟**'], C.red],
        ['不能用', ['使封闭腔内压升高：**肠梗阻**、中耳', '气胸同理（教材只点名中耳、肠腔）'], C.amber],
        ['还能干什么', ['吸入 50% 可用于牙科、产科镇痛'], C.green]], key: '题目问“正确的是”，选氧浓度不低于 30%、停后吸纯氧' },
      { id: 'iv', name: '静脉麻醉药与镇痛药', short: '静脉麻醉药', group: '麻醉药', ref: '128–130', tourMs: 12200, draw: drawIv, title: '静脉麻醉药：看循环、看颅压选药', cap: '休克选氯胺酮，心功能差选依托咪酯，苏醒快选丙泊酚；颅内高压避开氯胺酮', cards: [['氯胺酮', ['镇痛强，兴奋交感，适合休克诱导和小儿基础麻醉；升颅压、眼压'], C.red], ['依托咪酯', ['循环影响最小，适合危重病人；抑制肾上腺皮质'], C.blue], ['丙泊酚', ['诱导维持都用，苏醒快；抑制循环和呼吸'], C.amber]], key: '阿片类共同的危险是呼吸抑制' },
      { id: 'relax', name: '肌肉松弛药', short: '肌松药', group: '麻醉药', ref: '129–130', tourMs: 12000, draw: drawRelax, title: '肌松药：一个让肌膜一直兴奋，一个占住受体', cap: '琥珀胆碱先肌颤后松弛，不能被新斯的明拮抗；非去极化药可以', cards: [['琥珀胆碱', ['持续去极化；有肌颤；胆碱酯酶抑制药**增强**其作用', '升血钾、眼压、颅压：**严重创伤、烧伤、截瘫、青光眼、颅高压禁用**'], C.red], ['非去极化', ['竞争受体，无肌颤；**能被新斯的明拮抗**', '罗库溴铵起效最快（1.2 mg/kg，60 秒），有特异拮抗药'], C.blue], ['加强非去极化药的', ['吸入麻醉药、链霉素、庆大霉素、多黏菌素、硫酸镁；低体温延长作用'], C.amber]], key: '颤一下再松的是琥珀胆碱' },
      { id: 'stage', name: '诱导、维持与苏醒', short: '全麻过程', group: '实施', ref: '130–132', tourMs: 11500, draw: drawStage, title: '全麻三步：诱导、维持、苏醒', cap: '流泪、血压高心率快是浅；角膜干燥、循环抑制是深', cards: [['诱导', ['先吸纯氧 **2–3 分钟**增加氧储备，再静脉诱导，给肌松药后插管'], C.blue], ['维持', ['吸入维持或全静脉麻醉（TIVA）；静脉麻醉药镇痛弱，必须加镇痛药和肌松药'], C.green], ['苏醒', ['意识、肌力、自主呼吸恢复后拔管；呼吸未恢复、循环不稳、严重低体温、昏迷者带管回 ICU'], C.amber]], key: '循环稳定性是判断麻醉深浅的重要标志' },
      { id: 'tube', name: '气管插管与喉罩', short: '气管插管', group: '实施', ref: '132–134', exam: ['2026.01 选择'], fig: figTube, tourMs: 12000, title: '气管插管：深度、确认、气道压', cap: '男 22–24 cm，女 20–22 cm；气道压突然下降先想漏气脱落', cards: [
        ['插管目的', ['保持气道通畅、便于吸痰；机械通气；给吸入药'], C.blue],
        ['确认在气管里', ['压胸有气流；**双侧胸廓起伏、呼吸音对称**；球囊随呼吸张缩；支气管镜；**规律的 PETCO₂ 波形**'], C.green],
        ['气道压变了', ['**突然下降**：套囊漏气、回路脱落', '**突然升高**：导管打折、痰堵、痉挛、插深入一侧'], C.red],
        ['插得过深', ['进入一侧主支气管（多为右侧）→ 低氧、肺不张'], C.amber],
        ['喉罩', ['不用喉镜和肌松药，刺激小；**不能防误吸**，饱胃禁用，张口要 >2 cm'], C.purple]], key: '体位变动后，一定再听一遍两肺呼吸音', extra: [['出处说明', ['“气道压突然下降＝套囊漏气或回路脱落”是 2026.01 选择题考点，教材正文没有单列这一条。']]] },
      { id: 'asp', name: '反流与误吸', short: '反流误吸', group: '并发症', ref: '134–135', exam: ['经典原题'], fig: figAsp, tourMs: 11800, title: '误吸酸性胃液：哮喘样发作', cap: 'Mendelson 综合征：支气管痉挛、发绀、心率快，右下叶多见', cards: [
        ['什么时候最易发生', ['**诱导插管前**和**苏醒拔管后**', '饱胃、贲门松弛、胃排空差'], C.amber],
        ['Mendelson 综合征', ['吸入**酸性胃液** → 支气管痉挛、哮喘样发作、发绀、心率快', 'X 线：斑片状影、肺水肿征象，常在右下叶'], C.red],
        ['怎么救', ['头偏一侧、**头低脚高**，吸引', '插管后支气管镜吸引，生理盐水 5–10 ml 反复冲洗', '激素 2–3 天、扩支气管药、抗生素'], C.green],
        ['怎么防', ['禁食；饱胃急诊尽量局麻或椎管内，保持清醒', '必须全麻：**快速顺序诱导**加按压环状软骨'], C.blue]], key: '吸入胃液后哮喘样发作，选吸入性肺炎（Mendelson 综合征）' },
      { id: 'air', name: '呼吸道梗阻', short: '呼吸道梗阻', group: '并发症', ref: '132、135', tourMs: 11500, draw: drawAir, title: '呼吸道梗阻：以声门为界分上下', cap: '舌后坠托下颌，喉痉挛加压给氧，支气管痉挛扩张支气管', cards: [['上呼吸道', ['**舌后坠最常见**；分泌物、异物、喉头水肿（婴幼儿、反复插管）、喉痉挛', '不全梗阻有鼾声；完全梗阻三凹征，有呼吸动作无气流'], C.red], ['下呼吸道', ['支气管痉挛、导管扭折、分泌物或误吸物堵塞'], C.blue]], key: '听到打鼾样声音，先托下颌' },
      { id: 'circ', name: '低氧、血压、恶心呕吐', short: '循环与低氧', group: '并发症', ref: '135–136、150', tourMs: 12200, draw: drawCirc, title: '全麻并发症：记住几条诊断线', cap: '低血压 <80 或降 30%；高血压 >160 或升 30%；低氧 SpO₂ <90%', cards: [['三条线', ['低氧：SpO₂ <90%、PaO₂ <60 mmHg（吸纯氧时 <90）', '低血压：收缩压降幅 >30% 或 <80 mmHg', '高血压：>160 mmHg 或升幅 >30%'], C.red], ['通气不足', ['CO₂ 潴留为主；麻醉药、镇痛药、肌松药残留所致，辅助或控制呼吸'], C.blue]], key: '牵拉胆囊后心率骤降是胆心反射：停止操作，静注阿托品' },
      { id: 'mh', name: '恶性高热', short: '恶性高热', group: '并发症', ref: '136', exam: ['2026.01 简答'], fig: figMh, tourMs: 12500, title: '恶性高热：肌肉强直、CO₂ 飙升、体温急升', cap: '琥珀胆碱和氟烷最易诱发；特效药丹曲林', cards: [
        ['诱因', ['携带致病基因的**易感病人**', '接触**挥发性吸入麻醉药**、**琥珀胆碱**'], C.blue],
        ['四大表现', ['肌肉**持续痉挛性收缩**', '**PaCO₂ 迅速升高**', '体温急剧升高，**1℃/5 min**，可超过 **42℃**', '**重度酸中毒**'], C.red],
        ['抢救', ['立即停用诱发药，换回路，纯氧过度通气', '特效药：**丹曲林**静脉注射', '物理降温；纠正酸中毒、高钾；碱化利尿护肾'], C.green]],
        ans: ['**定义**：携带致病基因的易感病人，在全麻中接触挥发性吸入麻醉药和（或）去极化肌松药后发生的骨骼肌异常高代谢状态；最易诱发的是**琥珀胆碱和氟烷**', '**表现**：肌肉持续痉挛性收缩；PaCO₂ 迅速升高；体温急剧升高（可达 1℃/5 min，超过 42℃）；重度酸中毒', '**处理**：立即停用诱发药物，更换呼吸回路，纯氧过度通气', '静脉注射特效药**丹曲林**', '积极降温，纠正酸中毒和高钾血症，保护肾功能，抗心律失常，监护防复发'],
        key: '四个字串起来：强、碳、热、酸', extra: [['教材写了多少', ['第 10 版 p136 只写定义、诱因、四项表现和特效药丹曲林；停药、换回路、降温、纠酸降钾、护肾是通行抢救步骤，答题时一并写上。']]] }
    ],
    tableName: '数字速查',
    table: X.table(['项目', '数字或答案'], [['禁食禁饮', '清饮料 2 h、母乳 4 h、奶和易消化固体 6 h、油炸肉类 8 h'], ['ASA Ⅲ / Ⅳ', '活动受限能应付日常 / 丧失日常活动能力'], ['N₂O', '50%–70%，氧 ≥30%，停后纯氧 5–10 min'], ['MAC', '50% 病人切皮不动的肺泡浓度，越小越强'], ['插管深度', '男 22–24 cm，女 20–22 cm'], ['罗库溴铵', '1.2 mg/kg，60 s 可插管'], ['琥珀胆碱', '1 min 达高峰，10–12 min 恢复'], ['低血压', '降幅 >30% 或收缩压 <80 mmHg'], ['高血压', '>160 mmHg 或升幅 >30%'], ['低氧', 'SpO₂ <90%，PaO₂ <60 mmHg'], ['恶性高热', '1℃/5 min，>42℃，丹曲林'], ['控制性降压', '收缩压不低于 80，平均压 50–65 mmHg']]),
    quiz: [
      { id: 'fast', q: '婴儿择期手术前，禁母乳至少', o: ['2 小时', '4 小时', '6 小时', '8 小时'], a: 1, why: '清饮料 2，母乳 4，配方奶 6，油炸肉类 8。' },
      { id: 'fast', q: '成人择期手术前 3 小时，下列哪项可以喝', o: ['牛奶', '黑咖啡', '啤酒', '肉汤'], a: 1, why: '清饮料术前 2 小时前可少量饮用，包括黑咖啡、清茶、无果肉果汁，不含酒精。' },
      { id: 'asa', q: '病人合并慢性心衰，体力活动受限，但尚能应付日常活动，ASA 分级为', o: ['Ⅱ级', 'Ⅲ级', 'Ⅳ级', 'Ⅴ级'], a: 1, why: '丧失日常活动能力、经常面临生命威胁才是Ⅳ级。' },
      { id: 'mac', q: '吸入麻醉药的麻醉效能与下列哪项成正比', o: ['血/气分配系数', '油/气分配系数', 'MAC 值', '分子量'], a: 1, why: '脂溶性越高效能越强，MAC 越小。' },
      { id: 'mac', q: '诱导和苏醒速度主要取决于', o: ['血/气分配系数', '油/气分配系数', '代谢率', 'MAC'], a: 0, why: '血/气分配系数越低，达到平衡越快。' },
      { id: 'n2o', q: '氧化亚氮的使用，正确的是', o: ['可单独用于维持麻醉', '吸入氧浓度不低于 30%，停用后吸纯氧 5–10 分钟', '肠梗阻病人首选', '停药后立即改吸空气'], a: 1, why: '2026.01 原题。停吸后吸纯氧，防弥散性缺氧。' },
      { id: 'iv', q: '休克病人麻醉诱导可选用', o: ['丙泊酚', '氯胺酮', '硫喷妥钠', '大剂量吗啡'], a: 1, why: '氯胺酮兴奋交感神经，心率、血压上升。' },
      { id: 'iv', q: '颅内压增高的病人应慎用', o: ['依托咪酯', '丙泊酚', '氯胺酮', '咪达唑仑'], a: 2, why: '氯胺酮增加脑血流量、颅内压和脑代谢率，其余三种降低颅内压。' },
      { id: 'relax', q: '关于琥珀胆碱，错误的是', o: ['肌松前有肌纤维成束震颤', '可引起血钾升高', '可被新斯的明拮抗', '主要用于气管插管'], a: 2, why: '胆碱酯酶抑制药反而增强其作用。' },
      { id: 'relax', q: '大面积烧伤病人禁用的肌松药是', o: ['罗库溴铵', '维库溴铵', '顺阿曲库铵', '琥珀胆碱'], a: 3, why: '引起血钾升高，严重创伤、烧伤、截瘫、青光眼、颅内压增高者禁用。' },
      { id: 'tube', q: '全麻机械通气中，气道压突然下降，最可能的原因是', o: ['导管打折', '支气管痉挛', '套囊漏气或回路脱落', '分泌物堵塞'], a: 2, why: '2026.01 原题。其余三项都使气道压升高。' },
      { id: 'tube', q: '成年男性经口气管插管，门齿到导管尖端的距离约为', o: ['16–18 cm', '20–22 cm', '22–24 cm', '26–28 cm'], a: 2, why: '女 20–22 cm，男 22–24 cm。' },
      { id: 'tube', q: '下列哪种病人不宜使用喉罩', o: ['短小体表手术', '饱胃急诊手术', '困难气道', '小儿短时手术'], a: 1, why: '喉罩不能完全防止误吸。' },
      { id: 'asp', q: '急诊全麻诱导时病人呕吐，随后出现哮喘样发作、发绀，首先考虑', o: ['过敏性哮喘', '急性心衰', '吸入性肺炎（Mendelson 综合征）', '喉头水肿'], a: 2, why: '酸性胃液引起支气管痉挛和化学性炎症。' },
      { id: 'air', q: '全麻拔管后出现鼾声、呼吸费力，首先应', o: ['气管切开', '托起下颌、头后仰', '静注氨茶碱', '再次插管'], a: 1, why: '舌后坠是最常见原因。' },
      { id: 'air', q: '轻度喉痉挛的首选处理是', o: ['面罩加压给氧', '立即气管切开', '静注肌松药', '静滴氨茶碱'], a: 0, why: '严重者才用肌松药后控制通气或环甲膜穿刺。' },
      { id: 'circ', q: '麻醉期间低血压的处理界线是收缩压低于', o: ['100 mmHg', '90 mmHg', '80 mmHg', '60 mmHg'], a: 2, why: '或下降幅度超过基础值 30%。' },
      { id: 'mh', q: '最容易诱发恶性高热的药物组合是', o: ['丙泊酚加芬太尼', '琥珀胆碱加氟烷', '氯胺酮加咪达唑仑', '罗库溴铵加依托咪酯'], a: 1, why: '去极化肌松药和挥发性吸入麻醉药。' },
      { id: 'mh', q: '恶性高热的特效治疗药物是', o: ['新斯的明', '纳洛酮', '丹曲林', '阿托品'], a: 2, why: '第 10 版 p136。' }
    ]
  });
})();
