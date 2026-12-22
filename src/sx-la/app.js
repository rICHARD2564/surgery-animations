/* 局部麻醉与椎管内麻醉图解：按人卫《外科学》第 10 版第十五章第四、五节（p136–148）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;
  function rnd(k) { var v = Math.sin(k * 57.31) * 43758.5; return v - Math.floor(v); }

  /* ---------- 局麻药 ---------- */
  function drawDrug(g, q) {
    var R = [['普鲁卡因', '酯类', '1', '0.75–1 h', '1000 mg', '局部浸润', '表面麻醉、硬膜外', C.blue], ['丁卡因', '酯类', '8', '2–3 h', '表面 40、阻滞 80 mg', '表面、神经阻滞、椎管内', '局部浸润', C.red], ['利多卡因', '酰胺类', '2', '1–2 h', '表面 100、浸润阻滞 400 mg', '各种方法都行', '反复用会快速耐药', C.green], ['布比卡因', '酰胺类', '8', '5–6 h', '150 mg', '神经阻滞、椎管内、分娩镇痛', '心脏毒性大', C.amber], ['罗哌卡因', '酰胺类', '8', '4–6 h', '150 mg', '硬膜外镇痛、分娩镇痛', '心脏毒性较低', C.purple]];
    var gr = K.grid(g, { x: 20, y: 54, cols: [104, 82, 74, 94, 196, 206, 164], rh: 45, hh: 34, size: 14.5, head: ['药物', '分类', '效能', '作用时间', '成人一次限量', '用在哪', '不能用 / 注意'], rows: R.map(function (r) { return r.slice(0, 7); }), color: function (r, c) { return c === 0 ? R[r][7] : c === 6 && r < 2 ? C.red : null; }, boldCell: function (r, c) { return c === 4 || c === 6 && r < 2; } });
    q.show(gr.g, 100); R.forEach(function (r, i) { q.at(700 + i * 1100, function () { gr.hlRow(i); }); }); q.at(6400, function () { gr.hlRow(-1); });
    var M = [['解离常数 pKa', '越大，起效越慢', C.red], ['脂溶性', '越高，效能越强', C.amber], ['血浆蛋白结合率', '越高，作用越久', C.green]]; M.forEach(function (m, i) { var x = 20 + i * 309, G = S('g', null, g); S('rect', { x: x, y: 326, width: 302, height: 70, rx: 12, fill: K.mix(m[2], 10), stroke: K.mix(m[2], 60), 'stroke-width': 1.6 }, G); K.text(G, x + 18, 354, m[0], { size: 16.5, bold: true, color: m[2] }); K.text(G, x + 18, 380, m[1], { size: 15.5, bold: true }); K.arrow(G, x + 236, 376, x + 236 + (i ? 40 : 40), i ? 342 : 342, { color: m[2], w: 4 }); q.show(G, 5200 + i * 900); });
    X.banner(g, q, 20, 410, 920, '2026.01 原题', '哪种局麻药不适用于局部浸润麻醉？**丁卡因**。反过来，**普鲁卡因**黏膜穿透力差，不用于表面麻醉和硬膜外麻醉', 7600, { size: 15 });
    X.row(g, q, { x: 20, y: 462, w: 920, h: 64, fill: true, t0: 8200, step: 700, max: 14.5, cards: [['', ['**肝功能差**少用酰胺类；**假性胆碱酯酶少**（肝硬化、晚期妊娠）少用酯类'], C.blue], ['', ['加肾上腺素 **1:20 万–1:40 万**：延缓吸收、延长时间、减少毒性反应'], C.teal]] });
  }

  /* ---------- 四种方法 ---------- */
  function drawMethod(g, q) {
    var D = [['表面麻醉', C.blue, '眼、鼻、咽喉、气管、尿道', '丁卡因 1%–2%，利多卡因 2%–4%'], ['局部浸润', C.green, '沿切口逐层注射', '普鲁卡因 0.5%，利多卡因 0.25%–0.5%'], ['区域阻滞', C.amber, '围着肿块四周和底部打', '乳腺良性肿瘤、头皮手术'], ['神经阻滞', C.purple, '打在神经干、丛、节周围', '一处注药，管一大片']], DP = [];
    D.forEach(function (d, i) {
      var x = 20 + i * 233, cx = x + 110, G = S('g', null, g); S('rect', { x: x, y: 54, width: 221, height: 274, rx: 14, class: 'pc' }, G); K.text(G, cx, 82, d[0], { size: 18, bold: true, anchor: 'middle', color: d[1] });
      A.skin(G, x + 12, 140, 197, { h: 104, hairs: i ? [.08] : [] }); var L = S('g', null, G), k;
      if (i === 0) { for (k = 0; k < 9; k++) DP.push([S('circle', { r: 3.6, fill: d[1] }, L), x + 34 + k * 19, 92, 138, k, 0]); S('rect', { x: x + 14, y: 138, width: 193, height: 8, fill: d[1], opacity: .55 }, L); }
      if (i === 1) { [0, 1, 2, 3, 4].forEach(function (n) { S('ellipse', { cx: x + 44 + n * 33, cy: 150, rx: 19, ry: 12, fill: d[1], opacity: .55 }, L); }); }
      if (i === 2) { S('circle', { cx: cx, cy: 184, r: 24, fill: '#d98f5a', stroke: '#8a5530', 'stroke-width': 2 }, L); P(L, 'M' + (cx - 48) + ',150 C' + (cx - 48) + ',236 ' + (cx + 48) + ',236 ' + (cx + 48) + ',150', 'none', d[1], 15, { opacity: .6, 'stroke-linecap': 'round' }); }
      if (i === 3) { P(L, 'M' + (x + 14) + ',216 C' + (x + 60) + ',202 ' + (x + 150) + ',232 ' + (x + 208) + ',212', 'none', 'var(--nerve)', 9); S('ellipse', { cx: cx - 20, cy: 214, rx: 34, ry: 20, fill: d[1], opacity: .55 }, L); }
      if (i) { var nx = [0, x + 176, cx + 48, cx - 20][i], ny = [0, 150, 156, 206][i], N = S('g', null, G); P(N, 'M' + nx + ',' + ny + ' l22,-62', 'none', '#c9d3da', 3); S('rect', { x: nx + 16, y: ny - 90, width: 15, height: 34, rx: 3, fill: '#8fa2ae', transform: 'rotate(19 ' + (nx + 22) + ' ' + (ny - 70) + ')' }, N); }
      L.setAttribute('opacity', 0); q.show(G, 200 + i * 1000); q.show(L, 900 + i * 1000); X.rich(G, cx, 274, d[2], { size: 14.5, bold: true, width: 206, anchor: 'middle' }); X.rich(G, cx, 300, d[3], { size: 13.5, width: 206, anchor: 'middle', lh: 19 });
    });
    X.row(g, q, { x: 20, y: 340, w: 920, h: 186, fill: true, t0: 4600, step: 1100, cards: [['浸润麻醉五条注意', ['药液要有一定**容积和张力**', '不超限量，宜**降低浓度**', '每次注药前**都要回抽**', '脑组织、实质脏器无痛觉，不用打', '加肾上腺素 2.5–5 μg/ml'], C.green], ['过敏反应', ['**酯类**多见，酰胺类罕见', '荨麻疹、喉头水肿、支气管痉挛、低血压', '**不必常规皮试**（假阳性达 40%）；酯类过敏改用酰胺类'], C.red], ['区域阻滞的好处', ['不把药打进肿瘤', '不影响局部解剖'], C.amber]] });
    q.tick = function (t) { DP.forEach(function (d) { var u = ((t + d[4] * 170) % 1500) / 1500; d[0].setAttribute('cx', d[1]); d[0].setAttribute('cy', (d[2] + (d[3] - d[2]) * u).toFixed(1)); d[0].setAttribute('opacity', 1 - u * .5); }); };
  }

  /* ---------- 颈丛臂丛 ---------- */
  function figPlex(F, q) {
    P(F, 'M40,20 C50,70 48,110 40,140 C36,156 34,300 40,440 L250,440 C246,380 240,330 252,300 C290,306 340,318 398,330 L400,250 C350,236 296,214 262,180 C230,150 178,140 160,120 C150,100 150,60 156,20 Z', 'var(--skin)', 'var(--skin-edge)', 2);
    P(F, 'M66,176 C120,190 180,176 250,168', 'none', 'var(--bone-edge)', 15, { 'stroke-linecap': 'round' }); P(F, 'M66,176 C120,190 180,176 250,168', 'none', 'var(--bone)', 11, { 'stroke-linecap': 'round' }); K.text(F, 92, 204, '锁骨', { size: 13.5, bold: true, cls: 'halo' });
    P(F, 'M112,20 C112,80 92,140 78,170', 'none', 'color-mix(in srgb,var(--musc) 60%,transparent)', 20, { 'stroke-linecap': 'round' }); K.text(F, 62, 66, '胸锁乳突肌', { size: 13, bold: true, cls: 'halo', anchor: 'middle' });
    [[92, 0], [106, 8], [120, 14], [134, 18], [148, 22]].forEach(function (r) { P(F, 'M' + (122 - r[1] * .4) + ',' + r[0] + ' C160,' + (r[0] + 12) + ' 190,' + (158 + r[1] * .5) + ' 214,' + (182 + r[1] * .3) + ' C250,218 292,252 398,' + (276 + r[1]), 'none', 'var(--nerve)', 3); });
    P(F, 'M150,440 C160,300 190,220 224,204 C262,214 300,262 398,292', 'none', 'var(--blood)', 5, { opacity: .55 }); K.text(F, 122, 86, 'C₅–T₁', { size: 14, bold: true, cls: 'halo', anchor: 'middle', color: C.amber });
    [[158, 126, '1', C.red, 250, 60, '肌间沟径路\n肩部手术'], [206, 172, '2', C.blue, 276, 122, '锁骨上径路\n肘、前臂、手'], [296, 258, '3', C.green, 300, 392, '腋径路\n前臂、手']].forEach(function (p, i) { var G = S('g', null, F), rg = S('circle', { cx: p[0], cy: p[1], r: 20, fill: 'none', stroke: p[3], 'stroke-width': 2.4, opacity: .8 }, G); S('circle', { cx: p[0], cy: p[1], r: 12, fill: p[3] }, G); K.text(G, p[0], p[1] + 5, p[2], { size: 14, bold: true, anchor: 'middle', color: 'var(--pan)' }); X.tag(G, p[0] + 12, p[1], p[4], p[5], p[6], { color: p[3], size: 15, anchor: 'start' }); q.show(G, 900 + i * 1300); });
  }

  /* ---------- 指神经阻滞 ---------- */
  function figFinger(F, q) {
    var G = S('g', null, F); P(G, 'M70,430 L70,300 C64,262 66,230 74,200 L70,96 C70,78 98,78 100,96 L104,190 L108,190 L108,62 C108,44 138,44 138,62 L140,188 L144,188 L150,72 C150,54 180,54 180,72 L176,196 L180,198 L196,116 C200,100 226,104 224,122 L208,236 C206,300 206,360 204,430 Z', 'var(--skin)', 'var(--skin-edge)', 2);
    var TIP = P(G, 'M108,150 L108,62 C108,44 138,44 138,62 L139,150 Z', '#5a5f8c', 'none', 0, { opacity: 0 }); P(G, 'M114,196 L114,76 M132,196 L132,76', 'none', 'var(--nerve)', 3); P(G, 'M119,196 L119,84 M127,196 L127,84', 'none', 'var(--blood)', 2.4);
    var DR = [S('ellipse', { cx: 108, cy: 186, rx: 0, ry: 0, fill: C.blue, opacity: .5 }, G), S('ellipse', { cx: 139, cy: 186, rx: 0, ry: 0, fill: C.blue, opacity: .5 }, G)]; q.show(X.tag(F, 108, 186, 22, 250, '指根两侧注药', { color: C.blue, size: 14, anchor: 'start' }), 1500);
    var CS = S('g', null, F); S('circle', { cx: 316, cy: 140, r: 74, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2.4 }, CS); S('circle', { cx: 316, cy: 134, r: 27, fill: 'var(--bone)', stroke: 'var(--bone-edge)', 'stroke-width': 2 }, CS); K.text(CS, 316, 139, '指骨', { size: 13, bold: true, anchor: 'middle', color: '#4a3a1a' }); [[268, 108], [364, 108], [272, 176], [360, 176]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 7.5, fill: 'var(--nerve)', stroke: '#8a6a12' }, CS); }); K.text(CS, 316, 84, '背侧', { size: 13, anchor: 'middle', bold: true, cls: 'halo' }); K.text(CS, 316, 204, '掌侧', { size: 13, anchor: 'middle', bold: true, cls: 'halo' }); K.text(CS, 316, 242, '每指 4 根指神经', { size: 15, bold: true, anchor: 'middle', color: C.amber }); q.show(CS, 900);
    var BX = S('g', null, F); S('rect', { x: 226, y: 278, width: 176, height: 170, rx: 12, fill: K.mix(C.red, 10), stroke: C.red, 'stroke-width': 2 }, BX); K.text(BX, 314, 306, '误加肾上腺素', { size: 16, bold: true, anchor: 'middle', color: C.red }); S('circle', { cx: 314, cy: 366, r: 34, fill: '#d99a8a', stroke: 'var(--blood)', 'stroke-width': 6 }, BX); var LU = S('circle', { cx: 314, cy: 366, r: 28, fill: 'var(--blood)' }, BX); K.text(BX, 314, 430, '小动脉收缩，指端坏死', { size: 14, bold: true, anchor: 'middle' }); q.show(BX, 4200);
    q.tick = function (t) { var u = pr(t, 1500, 3200), v = pr(t, 5000, 8000); DR.forEach(function (d) { d.setAttribute('rx', 15 * u); d.setAttribute('ry', 19 * u); }); LU.setAttribute('r', (28 - 24 * v).toFixed(1)); TIP.setAttribute('opacity', (.85 * v).toFixed(2)); };
  }

  /* ---------- 局麻药毒性 ---------- */
  function figTox(F, q) {
    var LV = [[60, 118, '全面抑制', '呼吸循环衰竭、心搏骤停', C.purple], [118, 190, '抽搐惊厥', '意识丧失、面肌和四肢震颤', C.red], [190, 262, '兴奋', '血压升高、心率快', C.orange], [262, 344, '先兆', '眩晕、多语、嗜睡、寒战、惊恐', C.amber], [344, 404, '治疗浓度', '只有局部麻醉', C.green]], RW = [];
    K.text(F, 34, 38, '血药浓度往上走', { size: 15.5, bold: true }); LV.forEach(function (l) { var G = S('g', null, F); S('rect', { x: 64, y: l[0], width: 332, height: l[1] - l[0] - 5, rx: 9, fill: K.mix(l[4], 13), stroke: K.mix(l[4], 55) }, G); K.text(G, 80, l[0] + 25, l[2], { size: 17, bold: true, color: l[4] }); K.text(G, 80, l[0] + 46, l[3], { size: 14 }); RW.push([G, l]); });
    S('rect', { x: 26, y: 60, width: 22, height: 340, rx: 11, fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2 }, F); var M = S('rect', { x: 30, width: 14, rx: 7, fill: C.red }, F), E = A.ecg(F, 26, 412, 370, 52, 'normal', { beats: 5, color: C.green, sw: 2.2 }); var last = '';
    q.tick = function (t) { var u = cl((t - 500) / 7600, 0, 1), y = 392 - 322 * u; M.setAttribute('y', y); M.setAttribute('height', 396 - y); RW.forEach(function (r) { r[0].setAttribute('opacity', y < r[1][1] ? 1 : .3); }); var kd = u > .93 ? 'asys' : u > .8 ? 'brady' : 'normal'; if (kd !== last) { last = kd; if (E && E.g) E.g.remove(); E = A.ecg(F, 26, 412, 370, 52, kd, { beats: 5, color: kd === 'normal' ? C.green : C.red, sw: 2.2 }); } };
  }

  /* ---------- 穿刺层次 ---------- */
  var LAYN = [['皮肤', 'skin', C.amber], ['皮下组织', 'sub', C.orange], ['棘上韧带', 'supra', C.blue], ['棘间韧带', 'inter', C.teal], ['黄韧带', 'lf', C.red], ['硬膜外间隙', 'epi', C.green], ['硬脊膜和蛛网膜', 'dura', C.purple], ['蛛网膜下腔', 'sas', C.blue]];
  function figLayer(F, q) {
    var B = A.lumbar(F, 24, 40, 1.13, { gapY: 128 }), ST = LAYN.map(function (l) { return A.lumbar.LAY ? A.lumbar.LAY[l[1]] : B.LAY[l[1]]; }), now = K.text(F, 210, 346, '', { size: 22, bold: true, anchor: 'middle' }), sub = K.text(F, 210, 374, '', { size: 15.5, bold: true, anchor: 'middle' });
    K.text(F, 24, 28, '椎体', { size: 13.5, bold: true }); K.text(F, 396, 28, '皮肤侧', { size: 13.5, bold: true, anchor: 'end' });
    var D1 = S('g', null, F), D2 = S('g', null, F); [[D1, 44, '第一次落空感', '破黄韧带 → 硬膜外麻醉到此为止', C.green], [D2, 0, '第二次落空感', '破硬脊膜，见脑脊液 → 腰麻', C.purple]].forEach(function (d, i) { S('rect', { x: 24, y: 392 + i * 36, width: 372, height: 31, rx: 8, fill: K.mix(d[4], 15), stroke: d[4] }, d[0]); K.text(d[0], 36, 413 + i * 36, d[2], { size: 14.5, bold: true, color: d[4] }); K.text(d[0], 140, 413 + i * 36, d[3], { size: 13.5 }); }); q.show(D1, 5600); q.show(D2, 7000);
    q.tick = function (t) { var u = cl((t - 700) / 7600, 0, 1) * (ST.length - 1), a = Math.floor(u), f = u - a, x = ST[a] + (ST[Math.min(ST.length - 1, a + 1)] - ST[a]) * cl(f * 1.6 - .3, 0, 1); if (t < 700) x = 340; B.tip(x); var k = t < 700 ? 0 : f > .6 ? Math.min(ST.length - 1, a + 1) : a; now.textContent = (k + 1) + '. ' + LAYN[k][0]; now.style.fill = LAYN[k][2]; sub.textContent = ['', '', '老年人常钙化', '较疏松', '有韧性，刺破有落空感', '负压，内有脂肪和静脉丛', '血供差，破口愈合慢', '脑脊液流出'][k]; };
  }

  /* ---------- 平面与节段 ---------- */
  function drawLevel(g, q) {
    S('rect', { x: 20, y: 52, width: 440, height: 474, rx: 14, class: 'pc' }, g); var H = K.person(g, 210, 62, 1.32, {}), CP = S('clipPath', { id: 'lvBand' }, g), BD = S('rect', {}, CP); var HB = K.person(S('g', { 'clip-path': 'url(#lvBand)', opacity: .72 }, g), 210, 62, 1.32, { skin: C.blue, shirt: C.blue, shorts: 'none' });
    [['T₂', '胸骨角', 92, C.purple], ['T₄', '两乳头连线', 112, C.red], ['T₆', '剑突下', 136, C.orange], ['T₈', '季肋部肋缘', 154, C.amber], ['T₁₀', '平脐', 177, C.green], ['T₁₂', '耻骨联合上 2–3 cm', 205, C.teal], ['L₁–₃', '大腿前面', 252, C.blue], ['L₄–₅', '小腿前面、足背', 300, C.blue]].forEach(function (d, i) { var y = 62 + d[2] * 1.32, G = S('g', null, g), ly = [168, 200, 236, 270, 302, 338, 394, 458][i]; S('line', { x1: 152, x2: 266, y1: y, y2: y, stroke: d[3], 'stroke-width': 2.4, 'stroke-dasharray': i < 6 ? '' : '4 4' }, G); P(G, 'M266,' + y + ' L308,' + (ly - 5), 'none', d[3], 1.4); K.text(G, 312, ly, d[0], { size: 16.5, bold: true, color: d[3] }); K.text(G, 312 + (i === 5 ? 34 : 46), ly, d[1], { size: i === 5 ? 12.5 : 13.5 }); q.show(G, 200 + i * 520); });
    K.text(g, 40, 512, 'S₁–₅：大腿和小腿后面、肛门会阴', { size: 14, bold: true });
    var TR = K.text(g, 88, 100, '', { size: 14.5, bold: true, anchor: 'middle', color: C.blue }); K.text(g, 88, 122, '麻醉平面（示例）', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    var EX = [['T₄–T₁₀', 112, 177], ['T₁₀ 以下', 177, 340], ['S 鞍区', 206, 232]];
    X.stack(g, q, { x: 474, y: 52, w: 466, h: 474, t0: 4200, step: 1200, cards: [['谁先被阻滞', ['**交感神经**最先，平面比感觉高 **2–4 个节段**', '感觉神经居中', '**运动神经**最迟，平面比感觉低 **1–4 个节段**'], C.red], ['平面怎么写', ['感觉消失的上界平乳头、下界平脐 → **T₄–T₁₀**', '用针刺法测皮肤痛觉'], C.blue], ['对循环', ['交感阻滞 → 血管扩张 → **低血压**', '平面到 **T₄** 以上阻滞心动加速神经 → **心动过缓**'], C.orange], ['对呼吸', ['胸神经阻滞：胸式呼吸减弱', '膈神经 **C₃–₅** 没被阻滞，就还能维持基本通气'], C.purple], ['对胃肠膀胱', ['迷走亢进：肠蠕动增强、恶心呕吐；**尿潴留**'], C.green]] });
    q.tick = function (t) { var k = Math.floor(t / 3000) % 3, e = EX[k]; TR.textContent = e[0]; BD.setAttribute('x', 210 - 45 * 1.32); BD.setAttribute('width', 90 * 1.32); BD.setAttribute('y', 62 + e[1] * 1.32); BD.setAttribute('height', (e[2] - e[1]) * 1.32); };
  }

  /* ---------- 腰麻 ---------- */
  function drawSpinal(g, q) {
    S('rect', { x: 20, y: 52, width: 560, height: 236, rx: 14, class: 'pc' }, g); K.text(g, 36, 78, '重比重药液往低处流：仰卧时最低点在 T₅ 和 S₄', { size: 15.5, bold: true });
    // 仰卧侧面的椎管曲线：左侧头，右侧骶
    var CUR = 'M60,176 C96,150 120,150 150,172 C196,216 250,232 300,206 C350,172 392,152 440,176 C480,200 510,214 548,204'; P(g, CUR, 'none', 'var(--dura)', 30, { 'stroke-linecap': 'round' }); var line = P(g, CUR, 'none', 'var(--csf)', 24, { 'stroke-linecap': 'round' }), len = line.getTotalLength();
    [[112, 138, 'C₃'], [236, 258, 'T₅ 最低'], [398, 138, 'L₃ 最高'], [520, 246, 'S₄']].forEach(function (p) { K.text(g, p[0], p[1], p[2], { size: 14, bold: true, anchor: 'middle', color: p[2].indexOf('最') > 0 ? C.red : null }); }); K.text(g, 40, 212, '头', { size: 14, bold: true }); K.text(g, 552, 176, '尾', { size: 14, bold: true });
    var DP = [], i; for (i = 0; i < 46; i++) DP.push(S('circle', { r: 4.2, fill: C.blue, opacity: 0 }, g)); q.show(X.tag(g, 372, 164, 330, 112, 'L₃–₄ 注药', { color: C.blue, size: 14, anchor: 'end' }), 600);
    X.stack(g, q, { x: 594, y: 52, w: 346, h: 236, t0: 1000, step: 1400, cards: [['在哪里穿', ['成人 **L₃–₄**；**禁忌在 L₁–₂ 及以上**穿刺', '两髂嵴最高点连线过 **L₄ 棘突或 L₃–₄ 间隙**', '儿童在 **L₃ 以下**'], C.red], ['平面分级', ['**≤T₁₀** 低平面；T₄–T₁₀ 中平面；**≥T₄** 高平面，已不用'], C.purple]] });
    X.row(g, q, { x: 20, y: 300, w: 920, h: 226, fill: true, t0: 4400, step: 1200, cards: [['调平面', ['**剂量**是主要因素', '其次：穿刺间隙、体位、注药速度（每 5 秒 1 ml）', '必须在 **5–10 分钟内**调好', '重比重药 + 头低位 → 平面上升'], C.blue], ['能做', ['**2–3 小时以内**的下腹部、盆腔、下肢、肛门会阴手术', '剖宫产、阑尾、疝、半月板、痔、肛瘘'], C.green], ['不能做', ['中枢神经系统疾病、脱髓鞘病变', '**凝血功能障碍、休克、脓毒症**', '穿刺部位感染、脊柱外伤或结核', '急性心衰、冠心病发作；精神病等不能配合者'], C.red], ['常用药', ['布比卡因 10–15 mg', '丁卡因 8–15 mg', '普鲁卡因 100–150 mg；加葡萄糖变重比重'], C.amber]] });
    q.tick = function (t) { DP.forEach(function (d, k) { var side = k % 3 ? -1 : 1, st = 372 / 560, a = pr(t, 900 + k * 60, 4600 + k * 60), u0 = .60, tar = side < 0 ? .20 + .22 * rnd(k) : .84 + .1 * rnd(k), u = u0 + (tar - u0) * a, p = line.getPointAtLength(len * u); d.setAttribute('cx', p.x.toFixed(1)); d.setAttribute('cy', (p.y + (rnd(k + 9) - .5) * 12 + 5 * a).toFixed(1)); d.setAttribute('opacity', t > 900 + k * 60 ? .9 : 0); }); };
  }

  /* ---------- 硬膜外 ---------- */
  function drawEpi(g, q) {
    S('rect', { x: 20, y: 52, width: 322, height: 300, rx: 14, class: 'pc' }, g); var B = A.lumbar(g, 30, 84, .91, { gapY: 128 }); K.text(g, 36, 76, '针尖停在硬膜外间隙', { size: 15.5, bold: true, color: C.green }); var DP = [], i; for (i = 0; i < 26; i++) DP.push(S('circle', { r: 3.6, fill: C.green, opacity: 0 }, g)); K.text(g, 180, 334, '靠容积向上下扩散，呈节段性', { size: 14, bold: true, anchor: 'middle' });
    var gr = K.grid(g, { x: 356, y: 54, cols: [112, 226, 246], rh: 41, hh: 32, size: 14.5, head: ['', '腰麻', '硬膜外麻醉'], hcolor: function (c) { return [null, C.purple, C.green][c]; }, rows: [['药打在', '蛛网膜下腔', '硬膜外间隙'], ['落空感', '两次，见脑脊液', '一次，回抽无脑脊液'], ['药量', '小（约 1/5–1/4），浓度高', '大，先给试验剂量 3–5 ml'], ['平面', '以下全麻，按剂量定', '节段性，按容积定'], ['时间', '2–3 小时以内', '不限，可置管持续'], ['最凶险', '平面过高', '误入成全脊髓麻醉'], ['术后头痛', '有（3%–30%）', '一般没有']], boldCell: function (r, c) { return r === 1 || r === 5; } }); q.show(gr.g, 1800); [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { q.at(2600 + i * 850, function () { gr.hlRow(i); }); }); q.at(8800, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 386, w: 920, h: 140, fill: true, t0: 6200, step: 900, cards: [['怎么知道进了硬膜外', ['**阻力消失法**：落空感，注液无阻力，回抽无脑脊液', '**毛细管负压法**：管内液体被吸进去'], C.green], ['试验剂量', ['2% 利多卡因 **3–5 ml**，看 **5–10 分钟**', '很快出现平面、下肢不能动、血压降：导管进了蛛网膜下腔，**立即停药**'], C.red], ['用在哪', ['横膈以下腹部、腰部、下肢和胸壁手术', '颈部、上肢现已不用'], C.blue]] });
    q.tick = function (t) { B.tip(t < 700 ? 340 : 340 - (340 - 158) * pr(t, 700, 2400)); DP.forEach(function (d, k) { var u = pr(t, 2500 + k * 40, 5200 + k * 40), s = k % 2 ? 1 : -1; d.setAttribute('cx', (30 + (152 + rnd(k) * 12) * .91).toFixed(1)); d.setAttribute('cy', (84 + 128 * .91 + s * u * (14 + 78 * rnd(k + 5))).toFixed(1)); d.setAttribute('opacity', t > 2500 + k * 40 ? .95 : 0); }); };
  }

  /* ---------- 全脊麻 ---------- */
  function figTotal(F, q) {
    var H = K.person(F, 116, 30, 1.18, {}), CP = S('clipPath', { id: 'tsBand' }, F), BD = S('rect', { x: 20, width: 200 }, CP), HB = K.person(S('g', { 'clip-path': 'url(#tsBand)', opacity: .66 }, F), 116, 30, 1.18, { skin: C.red, shirt: C.red, shorts: 'none' }), V = [A.vital(F, 236, 40, 162, '血压', '120/76', 'mmHg', C.red), A.vital(F, 236, 92, 162, '呼吸', '16', '次/分', C.blue), A.vital(F, 236, 144, 162, '心率', '80', '次/分', C.green)], LB = K.text(F, 317, 232, '', { size: 17, bold: true, anchor: 'middle' }), L2 = K.text(F, 317, 258, '', { size: 14, anchor: 'middle' }), last = -1;
    var R = S('g', null, F); S('rect', { x: 236, y: 284, width: 162, height: 156, rx: 12, fill: K.mix(C.green, 11), stroke: C.green, 'stroke-width': 1.8 }, R); ['面罩加压给氧', '气管插管，控制呼吸', '加速补液', '血管加压药'].forEach(function (s, i) { K.text(R, 248, 314 + i * 34, (i + 1) + '. ' + s, { size: 14, bold: true }); }); q.show(R, 6600);
    var ST = [[0, '硬膜外给药', '误入蛛网膜下腔', C.blue], [2200, '下肢全瘫、胸闷', '平面几分钟内冲到胸段', C.amber], [4200, '呼吸困难、意识模糊', '全部脊神经被阻滞', C.orange], [6200, '呼吸停止', '不救就心搏骤停', C.red]];
    q.tick = function (t) { var u = pr(t, 1000, 6200), top = 300 - 250 * u; BD.setAttribute('y', 30 + top * 1.18); BD.setAttribute('height', (346 - top) * 1.18); var k = 0; ST.forEach(function (s, i) { if (t >= s[0]) k = i; }); if (k !== last) { last = k; LB.textContent = ST[k][1]; LB.style.fill = ST[k][3]; L2.textContent = ST[k][2]; } var r = pr(t, 7600, 9600); V[0].set(Math.round(120 - 66 * u + 42 * r) + '/' + Math.round(76 - 46 * u + 26 * r)); V[1].set(String(Math.round(16 * (1 - u) + 12 * r))); V[2].set(String(Math.round(80 - 38 * u + 30 * r))); };
  }

  /* ---------- 并发症 ---------- */
  function drawComp(g, q) {
    var D = [['腰麻', C.purple, 20, [['术中', ['**血压下降、心率减慢**：先补液 200–300 ml，去氧肾上腺素；心率慢用阿托品', '**呼吸抑制**：平面过高', '**恶心呕吐**：低血压缺氧、迷走亢进、牵拉内脏']], ['术后', ['**硬脊膜穿破后头痛**', '**尿潴留**（较常见）', '神经并发症：**展神经麻痹**、粘连性蛛网膜炎、马尾综合征', '化脓性脑脊膜炎']]]], ['硬膜外麻醉', C.green, 486, [['术中', ['**全脊髓麻醉**（最危急）', '**局麻药毒性反应**：静脉丛丰富，导管入血管', '血压下降、呼吸抑制、恶心呕吐']], ['术后', ['神经损伤、短暂神经综合征', '**硬膜外血肿**：麻醉久不退或退后又无力；**8 小时内**减压，超过 24 小时难恢复', '**脊髓前动脉综合征**：运动障碍为主，一般无感觉障碍', '硬膜外脓肿；导管拔出困难或折断']]]]];
    D.forEach(function (d, i) { K.text(g, d[2] + 8, 76, d[0], { size: 20, bold: true, color: d[1] }); X.stack(g, q, { x: d[2], y: 88, w: 454, h: 390, t0: 600 + i * 3400, step: 1700, max: 16, cards: d[3].map(function (c, k) { return [c[0], c[1], k ? C.blue : d[1]]; }) }); });
    X.banner(g, q, 20, 488, 920, '记法', '腰麻怕**头痛**，硬膜外怕**全脊麻和血肿**；两者共有：低血压、呼吸抑制、恶心呕吐', 7800, { size: 15 });
  }
  function figPdph(F, q) {
    var A1 = K.person(F, 110, 30, .96, {}), LK = [], i, a = A1.at([0, 196]); K.text(F, 110, 392, '坐起、站立：加重', { size: 15.5, bold: true, anchor: 'middle', color: C.red }); var PN = S('g', null, F); [[-1, 0], [1, 0], [0, -1], [-.7, -.7], [.7, -.7]].forEach(function (d) { var h = A1.at('head'); S('line', { x1: h[0] + d[0] * 32, y1: h[1] + d[1] * 32, x2: h[0] + d[0] * 46, y2: h[1] + d[1] * 46, stroke: C.red, 'stroke-width': 4, 'stroke-linecap': 'round' }, PN); });
    for (i = 0; i < 10; i++) LK.push(S('circle', { r: 4, fill: 'var(--csf-edge)' }, F)); q.show(X.tag(F, a[0] + 6, a[1], 168, 252, '脑脊液从针孔漏出\n颅内压下降', { color: C.blue, size: 14, anchor: 'start' }), 1400);
    var L = S('g', { transform: 'translate(210,346) rotate(-90) scale(.56)' }, F), Pp = K.person(L, 0, 0, 1, {}); S('rect', { x: 206, y: 372, width: 196, height: 9, rx: 4, fill: 'var(--mut)' }, F); K.text(F, 306, 408, '平卧：减轻或消失', { size: 15.5, bold: true, anchor: 'middle', color: C.green });
    var B = S('g', null, F); S('rect', { x: 210, y: 40, width: 190, height: 150, rx: 12, fill: 'var(--pan)', stroke: 'var(--line)' }, B); [['3%–30%', '发生率'], ['2–7 天', '麻醉后出现'], ['4 天内', '半数消失']].forEach(function (r, k) { K.text(B, 224, 74 + k * 46, r[0], { size: 19, bold: true, color: C.amber }); K.text(B, 312, 74 + k * 46, r[1], { size: 14 }); }); q.show(B, 2600); K.text(F, 210, 450, '年轻女性多见', { size: 14.5, bold: true, anchor: 'middle' });
    q.tick = function (t) { LK.forEach(function (d, k) { var u = ((t + k * 260) % 2600) / 2600; d.setAttribute('cx', (a[0] + 4 + 26 * u).toFixed(1)); d.setAttribute('cy', (a[1] + 6 + 46 * u * u).toFixed(1)); d.setAttribute('opacity', 1 - u); }); PN.setAttribute('opacity', .55 + .45 * Math.sin(t / 240)); };
  }

  /* ---------- 选麻醉 ---------- */
  function drawChoose(g, q) {
    var R = [['乳房手术', 'T₄–₅', '向头'], ['胃、胆囊、脾、肝、胰', 'T₈–₉', '向头'], ['小肠', 'T₉–₁₀', '向头'], ['肾、肾上腺、输尿管上段', 'T₁₀–₁₁', '向头'], ['阑尾', 'T₁₁–₁₂', '向头'], ['子宫、直肠', 'T₁₂–L₁ 加 L₄–₅', '双管'], ['腹股沟疝、髋关节', 'L₁–₂', '向头'], ['大腿 / 小腿', 'L₂–₃ / L₃–₄', '向头'], ['肛门会阴', 'L₃–₄ 或骶管', '向尾']], gr = K.grid(g, { x: 20, y: 54, cols: [214, 158, 88], rh: 37, hh: 32, size: 14.5, head: ['手术', '硬膜外穿刺间隙', '置管'], rows: R, boldCell: function (r, c) { return c === 1; }, color: function (r, c) { return r === 3 ? C.red : c === 0 ? C.blue : r === 8 && c === 2 ? C.amber : null; } }); q.show(gr.g, 100); [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach(function (i) { q.at(500 + i * 620, function () { gr.hlRow(i); }); }); q.at(6400, function () { gr.hlRow(3); });
    X.stack(g, q, { x: 494, y: 54, w: 446, h: 365, t0: 1400, step: 1800, cards: [['2026.01：肾切除 + 血压 180/100', ['选**硬膜外联合全身麻醉（或全麻）**', '侧卧腰桥位，平面要到 T₈–L₁，血压高，需要控制气道和循环', '单用腰麻波动大；硬膜外在 **T₁₀–₁₁ 向头端**置管，选项写“朝下”就错'], C.red], ['2026.01：食指骨折', ['**指神经阻滞或臂丛阻滞**，不加肾上腺素'], C.amber], ['甲状腺手术', ['颈丛阻滞或全麻；**不能同时做双侧深丛阻滞**'], C.blue], ['饱胃急诊', ['尽量局麻、椎管内，保持清醒'], C.green]] });
    X.row(g, q, { x: 20, y: 432, w: 920, h: 94, fill: true, t0: 8200, step: 700, max: 15, cards: [['先看部位', ['表浅小手术局麻；上肢臂丛；下腹下肢腰麻；上腹硬膜外或全麻；开胸开颅全麻'], C.purple], ['再看病人', ['休克、凝血差、脊柱感染：不做椎管内麻醉；心肺差要保气道：全麻'], C.teal]] });
  }

  X.page({
    title: '局部麻醉与椎管内麻醉图解', sub: '第十五章第四、五节：局麻药怎么选、毒性反应、指神经阻滞、穿刺层次、麻醉平面、腰麻与硬膜外并发症',
    items: [
      { id: 'drug', name: '五种局麻药', short: '局麻药', group: '局部麻醉', ref: '137–138', exam: ['2026.01 选择'], tourMs: 11800, draw: drawDrug, title: '五种局麻药：丁卡因不浸润，普鲁卡因不表面', cap: '利多卡因 400 mg，布比、罗哌卡因 150 mg，普鲁卡因 1000 mg', cards: [['分类', ['**酯类**：普鲁卡因、丁卡因；**酰胺类**：利多卡因、布比卡因、罗哌卡因'], C.blue], ['三条规律', ['pKa 越大起效越慢；脂溶性越高效能越强；蛋白结合率越高作用越久'], C.amber]], key: '丁卡因：不用于局部浸润。普鲁卡因：不用于表面麻醉和硬膜外麻醉',
        grid: [['药物', '一次限量（成人）', '不能用'], [['普鲁卡因', '1000 mg', '表面、硬膜外'], ['丁卡因', '表面 40、神经阻滞 80 mg', '局部浸润'], ['利多卡因', '表面 100、浸润和阻滞 400 mg', '—'], ['布比卡因', '150 mg', '心脏毒性大'], ['罗哌卡因', '150 mg', '—']]], diff: '记忆卡写普鲁卡因“需皮试”；第 10 版 p141 明确不必常规做局麻药皮肤试验，假阳性率达 40%。' },
      { id: 'method', name: '局麻方法与过敏', short: '局麻方法', group: '局部麻醉', ref: '138、141', tourMs: 11500, draw: drawMethod, title: '局麻四法：抹、浸、围、堵神经', cap: '注药前都要回抽；酯类易过敏；不必常规皮试', cards: [['四种方法', ['表面麻醉、局部浸润、区域阻滞、神经阻滞'], C.blue], ['浸润麻醉注意', ['有一定容积和张力；降低浓度；注药前回抽；脑和实质脏器不用打；可加肾上腺素'], C.green], ['过敏', ['酯类多，酰胺类罕见；停药、吸氧、补液、升压、激素、抗组胺'], C.red]], key: '区域阻滞是围着肿块打，药不进肿瘤' },
      { id: 'plex', name: '颈丛与臂丛阻滞', short: '颈丛臂丛', group: '局部麻醉', ref: '139', fig: figPlex, title: '臂丛三条路：肌间沟、锁骨上、腋', cap: '锁骨上易气胸，肌间沟可致全脊麻，三条路都可能局麻药中毒', cards: [
        ['肌间沟径路', ['可用于**肩部**手术', '易误入**蛛网膜下腔 → 全脊麻**或高位硬膜外', '可致膈神经、喉返神经麻痹，霍纳综合征'], C.red],
        ['锁骨上径路', ['肘、前臂、手', '**最易发生气胸**'], C.blue],
        ['腋径路', ['前臂、手；以腋动脉搏动定位', '没有膈神经麻痹、气胸'], C.green],
        ['颈丛阻滞', ['C₁–₄，用于甲状腺手术、气管切开', '深丛并发症：毒性反应、误入椎管、霍纳、**喉返神经麻痹、膈神经麻痹**'], C.purple]], key: '不能同时做双侧颈深丛阻滞：怕两侧膈神经或喉返神经都麻痹' },
      { id: 'finger', name: '指神经阻滞', short: '指神经阻滞', group: '局部麻醉', ref: '140', exam: ['2026.01 选择'], fig: figFinger, title: '手指、足趾、阴茎：禁加肾上腺素', cap: '指根两侧各注 1% 利多卡因 1 ml 左右；每指四根神经', cards: [
        ['做法', ['**指根**部两侧注射，每侧掌侧 1 ml、背侧 0.5 ml（1% 利多卡因）', '或掌骨间阻滞 4–6 ml'], C.blue],
        ['红线', ['手指、足趾、阴茎局麻**禁加肾上腺素**', '药量也不能太多，防血管收缩或受压致**缺血坏死**'], C.red],
        ['肋间神经阻滞', ['距后正中线 6–8 cm，肋骨下缘进针', '警惕**气胸**和局麻药毒性反应（吸收快）'], C.amber]], key: '食指骨折手术：指神经阻滞或臂丛阻滞，药里不加肾上腺素' },
      { id: 'tox', name: '局麻药毒性反应', short: '毒性反应', group: '局部麻醉', ref: '140–141', exam: ['预测：简答', '经典原题'], fig: figTox, tourMs: 11500, title: '局麻药中毒：先惊厥，后抑制', cap: '中枢比心血管更敏感；停药、吸氧、地西泮，脂肪乳解救', cards: [
        ['四个原因', ['超过耐受量；**误入血管**；注药处血供丰富；病人体质差'], C.amber],
        ['中枢：先兴奋后抑制', ['眩晕、多语、寒战、惊恐 → 震颤、**抽搐惊厥** → 呼吸循环衰竭'], C.red],
        ['心血管', ['血管扩张、收缩力降、心率慢、传导阻滞、血压降、停搏'], C.purple],
        ['抢救', ['**停药、吸氧**', '**地西泮** 0.1 mg/kg 或咪达唑仑 3–5 mg', '反复惊厥：插管条件下琥珀胆碱', '去甲肾上腺素、阿托品；停搏即 CPR', '**20% 脂肪乳** 1.5 ml/kg'], C.green]],
        ans: ['**原因**：一次用量超过耐受量；意外注入血管内；注药部位血供丰富、吸收快；病人体质衰弱、耐受性降低', '**中枢神经系统**（更敏感）：轻者眩晕、多语、嗜睡、寒战、惊恐不安、定向障碍，早期可血压升高、心率快；继而震颤、意识丧失、抽搐或惊厥；最后全面抑制', '**心血管系统**：外周血管扩张、心肌收缩力下降、心率慢、房室传导阻滞、血压下降，甚至心搏骤停', '**预防**：不超限量，注药前回抽，酌减剂量，加适量肾上腺素，术前用苯二氮䓬类', '**治疗**：立即停药、吸氧；地西泮或咪达唑仑控制抽搐；反复惊厥者插管条件下用琥珀胆碱并控制呼吸；升压、阿托品；心搏骤停即行复苏；可用 20% 脂肪乳'],
        key: '误将局麻药静注，最易出现的即时反应选惊厥（中枢比心血管敏感，p140）' },
      { id: 'layer', name: '穿刺层次', short: '穿刺层次', group: '椎管内', ref: '141–143', exam: ['高频选择'], fig: figLayer, tourMs: 11500, title: '穿刺一路经过什么', cap: '皮肤、皮下、棘上、棘间、黄韧带、硬膜外间隙，再破硬脊膜蛛网膜到蛛网膜下腔', cards: [
        ['五层进硬膜外', ['皮肤 → 皮下 → **棘上韧带 → 棘间韧带 → 黄韧带** → 硬膜外间隙'], C.green],
        ['再破两层进蛛网膜下腔', ['**硬脊膜、蛛网膜**；见脑脊液'], C.purple],
        ['脊髓到哪里为止', ['成人 **L₁ 下缘或 L₂ 上缘** → 腰麻在 **L₂ 以下**', '新生儿 L₃ 下缘 → 儿童在 L₃ 以下'], C.red],
        ['骶管', ['硬膜囊止于 **S₂** → 骶管穿刺针不超过 S₂ 水平'], C.blue],
        ['侧入法', ['避开棘上韧带，适合老年钙化、肥胖者'], C.amber]], key: '硬膜外一次落空感，腰麻两次落空感' },
      { id: 'level', name: '麻醉平面与节段', short: '麻醉平面', group: '椎管内', ref: '142–143', exam: ['高频选择'], tourMs: 12500, draw: drawLevel, title: '平面对标志：T₄ 乳头，T₁₀ 脐', cap: 'T₂ 胸骨角，T₄ 乳头，T₆ 剑突，T₈ 肋缘，T₁₀ 平脐，T₁₂ 耻骨联合上', cards: [['体表对应', ['**T₂** 胸骨角；**T₄** 乳头连线；**T₆** 剑突下；**T₈** 肋缘；**T₁₀** 平脐；**T₁₂** 耻骨联合上 2–3 cm', 'L₁–₃ 大腿前；L₄–₅ 小腿前和足背；S₁–₅ 大小腿后面和会阴'], C.blue], ['先后', ['交感最先、高 2–4 个节段；运动最迟、低 1–4 个节段'], C.red]], key: '低血压的根子是交感神经阻滞，血管扩张' },
      { id: 'spinal', name: '蛛网膜下腔麻醉', short: '腰麻', group: '椎管内', ref: '143–144', tourMs: 12000, draw: drawSpinal, title: '腰麻：剂量定平面，5–10 分钟内调好', cap: '成人 L₃–₄ 穿刺；2–3 小时以内的下腹下肢会阴手术', cards: [['穿刺点', ['成人一般 L₃–₄，禁忌 L₁–₂ 及以上'], C.red], ['影响平面', ['药物**剂量**最主要；穿刺间隙、体位、注药速度可调节'], C.blue], ['禁忌', ['中枢神经系统疾病、凝血障碍、休克、穿刺部位感染、脓毒症、脊柱外伤或结核、急性心衰或冠心病发作、脱髓鞘神经病'], C.red]], key: '休克和凝血障碍，椎管内麻醉都不能做' },
      { id: 'epi', name: '硬膜外麻醉', short: '硬膜外', group: '椎管内', ref: '144–146', tourMs: 12000, draw: drawEpi, title: '硬膜外麻醉与腰麻对照', cap: '一次落空感、回抽无脑脊液；先给试验剂量；靠容积扩散', cards: [['影响平面', ['局麻药**容积**、穿刺间隙、导管方向、注药方式、病人情况'], C.green], ['试验剂量', ['2% 利多卡因 3–5 ml，观察 5–10 分钟，排除误入蛛网膜下腔'], C.red], ['腰硬联合', ['起效快、镇痛完善，又能调平面、做长手术'], C.blue]], key: '腰麻看剂量，硬膜外看容积' },
      { id: 'total', name: '全脊髓麻醉', short: '全脊麻', group: '并发症', ref: '147', exam: ['预测：简答'], fig: figTotal, title: '全脊麻：大剂量药误入蛛网膜下腔', cap: '几分钟内呼吸困难、血压下降、意识消失；先通气再升压', cards: [
        ['怎么发生', ['硬膜外用药**大部分或全部误入蛛网膜下腔**，全部脊神经被阻滞'], C.amber],
        ['表现', ['注药后**数分钟内**：呼吸困难、血压下降、意识模糊或消失', '继而呼吸停止、心搏骤停'], C.red],
        ['抢救', ['立即**面罩加压给氧，气管插管控制呼吸**', '加速补液，用血管加压药', '停搏即行心肺复苏'], C.green],
        ['预防', ['注药前回抽', '先给**试验剂量**，观察 5–10 分钟'], C.blue]], key: '臂丛肌间沟径路、骶管针过深，也可能造成全脊麻' },
      { id: 'pdph', name: '硬脊膜穿破后头痛', short: '腰麻后头痛', group: '并发症', ref: '146–147', exam: ['历年高频'], fig: figPdph, title: '腰麻后头痛：站着疼，躺着好', cap: '脑脊液外漏致低颅压；26G 细针预防，自体血填充治顽固者', cards: [
        ['机制', ['穿刺孔不易愈合，脑脊液漏出 → **颅内压降低**、颅内血管扩张'], C.blue],
        ['特点', ['抬头、坐立加重，**平卧减轻**'], C.red],
        ['预防', ['**26G** 圆锥形非切割型细针', '针口斜面与**脊髓长轴平行**', '避免反复穿刺'], C.green],
        ['治疗', ['平卧、腹带、镇痛、补液', '重者硬膜外注生理盐水、5% 葡萄糖或右旋糖酐 **15–30 ml**', '必要时**自体血填充**'], C.amber]], key: '与体位有关的头痛', diff: '记忆卡写术后 1–3 天出现；第 10 版 p146 是麻醉后 2–7 天。' },
      { id: 'comp', name: '椎管内麻醉并发症', short: '并发症总表', group: '并发症', ref: '146–148', exam: ['历年高频简答'], tourMs: 12500, draw: drawComp, title: '椎管内麻醉并发症：术中、术后各背一栏', cap: '腰麻后头痛、尿潴留；硬膜外最怕全脊麻和血肿',
        ans: ['**腰麻术中**：血压下降、心率减慢；呼吸抑制；恶心呕吐', '**腰麻术后**：硬脊膜穿破后头痛；尿潴留；神经并发症（脑神经麻痹、粘连性蛛网膜炎、马尾综合征）；化脓性脑脊膜炎', '**硬膜外术中**：全脊髓麻醉；局麻药毒性反应；血压下降；呼吸抑制；恶心呕吐', '**硬膜外术后**：神经损伤；短暂神经综合征；硬膜外血肿；脊髓前动脉综合征；硬膜外脓肿；导管拔出困难或折断'], cards: [['硬膜外血肿', ['麻醉作用持久不退，或消退后再出现肌无力、截瘫；**8 小时内**椎板切开减压'], C.red]], key: '“麻醉退了又瘫”想到硬膜外血肿，争分夺秒减压' },
      { id: 'choose', name: '这台手术选什么麻醉', short: '选麻醉', group: '并发症', ref: '139–140、145', exam: ['2026.01 选择两题'], tourMs: 12800, draw: drawChoose, title: '选麻醉：先看部位，再看病人', cap: '肾手术 T₁₀–₁₁ 向头置管；重度高血压选硬膜外联合全麻', cards: [['两道原题', ['肾切除合并血压 180/100：硬膜外联合全身麻醉（或全麻）', '食指骨折：指神经阻滞或臂丛阻滞'], C.red]], grid: [['手术部位', '硬膜外穿刺间隙（表 15-5）'], [['上腹部', 'T₈–₉ 向头'], ['肾、输尿管上段', 'T₁₀–₁₁ 向头'], ['阑尾', 'T₁₁–₁₂ 向头'], ['腹股沟疝、髋', 'L₁–₂ 向头'], ['肛门会阴', 'L₃–₄ 向尾或骶管']]], key: '选项里“进针朝下”多是错的：除肛门会阴外都向头端置管' }
    ],
    tableName: '数字速查',
    table: X.table(['项目', '数字或答案'], [['利多卡因限量', '表面 100 mg；浸润、神经阻滞 400 mg'], ['布比 / 罗哌卡因', '各 150 mg'], ['普鲁卡因 / 丁卡因', '1000 mg / 表面 40、阻滞 80 mg'], ['加肾上腺素', '1:20 万–1:40 万；指、趾、阴茎禁用'], ['中毒止惊', '地西泮 0.1 mg/kg；脂肪乳 20%，1.5 ml/kg'], ['脊髓下端', '成人 L₁ 下缘或 L₂ 上缘，新生儿 L₃ 下缘'], ['腰麻穿刺', 'L₃–₄'], ['T₄ / T₆ / T₁₀', '乳头 / 剑突 / 脐'], ['交感 / 运动平面', '比感觉高 2–4 / 低 1–4 个节段'], ['调平面时间', '5–10 分钟'], ['试验剂量', '2% 利多卡因 3–5 ml，看 5–10 分钟'], ['腰麻后头痛', '3%–30%，2–7 天，26G 针'], ['硬膜外血肿', '8 小时内减压']]),
    quiz: [
      { id: 'drug', q: '不适用于局部浸润麻醉的局麻药是', o: ['普鲁卡因', '丁卡因', '利多卡因', '罗哌卡因'], a: 1, why: '2026.01 原题。丁卡因毒性强，不用于局部浸润。' },
      { id: 'drug', q: '不用于表面麻醉的是', o: ['丁卡因', '利多卡因', '普鲁卡因', '复方局麻药乳膏'], a: 2, why: '普鲁卡因黏膜穿透力差。' },
      { id: 'drug', q: '成人局部浸润麻醉，利多卡因一次限量是', o: ['100 mg', '150 mg', '400 mg', '1000 mg'], a: 2, why: '表面麻醉 100 mg，浸润和神经阻滞 400 mg。' },
      { id: 'drug', q: '属于酯类局麻药的是', o: ['利多卡因', '布比卡因', '罗哌卡因', '普鲁卡因'], a: 3, why: '普鲁卡因、丁卡因是酯类，酯类更易过敏。' },
      { id: 'finger', q: '食指骨折手术，合适的麻醉是', o: ['指神经阻滞，药中加肾上腺素', '指神经阻滞或臂丛阻滞，不加肾上腺素', '颈丛阻滞', '硬膜外麻醉'], a: 1, why: '2026.01 考点。指端加肾上腺素可致缺血坏死。' },
      { id: 'plex', q: '最容易引起气胸的臂丛阻滞入路是', o: ['肌间沟', '锁骨上', '腋径路', '指根部'], a: 1, why: '针在第一肋和胸膜顶附近。' },
      { id: 'plex', q: '不能同时进行双侧颈深丛阻滞，主要是怕', o: ['双侧气胸', '双侧膈神经或喉返神经麻痹', '低血压', '霍纳综合征'], a: 1, why: '双侧麻痹会影响呼吸和发声。' },
      { id: 'tox', q: '误将局麻药静脉注射，最易出现的即时反应是', o: ['心肌抑制', '过敏反应', '惊厥', '血压骤降'], a: 2, why: '第 10 版 p140：中枢神经系统更为敏感，先兴奋、惊厥，后抑制。' },
      { id: 'tox', q: '局麻药中毒引起抽搐，首选', o: ['苯巴比妥', '地西泮或咪达唑仑', '肾上腺素', '新斯的明'], a: 1, why: '先停药、吸氧，再用苯二氮䓬类控制抽搐。' },
      { id: 'layer', q: '硬膜外穿刺依次经过', o: ['皮肤、皮下、棘间、棘上、黄韧带', '皮肤、皮下、棘上、棘间、黄韧带', '皮肤、皮下、黄、棘上、棘间韧带', '皮肤、皮下、棘上、黄、棘间韧带'], a: 1, why: '由外向内：棘上、棘间、黄韧带。' },
      { id: 'layer', q: '成人腰麻应选择哪个间隙以下穿刺', o: ['T₁₂', 'L₁', 'L₂', 'L₅'], a: 2, why: '成人脊髓止于 L₁ 下缘或 L₂ 上缘。' },
      { id: 'level', q: '痛觉消失上界平脐，对应的脊神经节段是', o: ['T₆', 'T₈', 'T₁₀', 'T₁₂'], a: 2, why: 'T₄ 乳头，T₆ 剑突，T₁₀ 脐。' },
      { id: 'level', q: '椎管内麻醉最先被阻滞的是', o: ['运动神经', '感觉神经', '交感神经', '三者同时'], a: 2, why: '交感纤维最细，平面比感觉高 2–4 个节段。' },
      { id: 'spinal', q: '影响腰麻平面的主要因素是', o: ['药物剂量', '病人身高', '针的粗细', '注药速度'], a: 0, why: '剂量越大平面越高。' },
      { id: 'epi', q: '硬膜外麻醉注入试验剂量后 5 分钟，双下肢不能活动、血压下降，说明', o: ['药量不足', '局麻药过敏', '导管误入蛛网膜下腔', '正常反应'], a: 2, why: '应立即停止给药并准备抢救。' },
      { id: 'total', q: '全脊髓麻醉时首要的处理是', o: ['静注阿托品', '维持通气：面罩加压给氧、气管插管', '头低位', '静注地西泮'], a: 1, why: '呼吸停止是最直接的威胁，同时补液升压。' },
      { id: 'pdph', q: '腰麻后头痛的特点是', o: ['平卧时加重', '坐起或站立时加重，平卧减轻', '与体位无关', '伴高热'], a: 1, why: '低颅压性头痛。' },
      { id: 'comp', q: '硬膜外麻醉消退后，病人再次出现下肢无力，首先考虑', o: ['短暂神经综合征', '硬膜外血肿', '马尾综合征', '局麻药残留'], a: 1, why: '争取在血肿形成后 8 小时内椎板切开减压。' },
      { id: 'choose', q: '肾切除术病人，血压 180/100 mmHg，较合适的麻醉是', o: ['蛛网膜下腔麻醉', '硬膜外 T₁₀–₁₁ 进针向下置管', '硬膜外联合全身麻醉', '仅用吸入麻醉药'], a: 2, why: '2026.01 考点。侧卧位、平面要求高、血压高，全麻能控制气道和循环。' }
    ]
  });
})();
