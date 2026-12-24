/* 重症监测与心肺脑复苏图解：按人卫《外科学》第 10 版第十七章（p157–173）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, P = A.P;

  /* ---------- 胸外按压（侧视） ---------- */
  function figBasic(F, q) {
    S('rect', { x: 20, y: 330, width: 384, height: 14, rx: 4, fill: 'var(--mut)' }, F); K.text(F, 212, 366, '硬板或地面', { size: 13.5, anchor: 'middle', cls: 't-mut' });
    var AT = window.Atlas, BM = AT.flesh(F, 9); S('path', { d: 'M96,276 C104,274 112,276 120,278 L120,322 C110,324 100,322 92,318 Z' }, BM); var body = S('path', null, BM); AT.headSide(S('g', { transform: 'translate(72,292) rotate(-90) scale(1.5)' }, F), { closed: 1 });
    var spine = P(F, 'M110,324 L330,324', 'none', 'var(--bone)', 9, { 'stroke-dasharray': '12 5' }), heart = S('ellipse', { cx: 206, cy: 290, rx: 32, ry: 18, fill: 'var(--blood)', opacity: .85 }, F), ster = P(F, '', 'none', 'var(--bone)', 7, { 'stroke-linecap': 'round' });
    var arm = S('g', null, F); AT.limbOf(arm, [62, 60, 66], { fill: '#5c7fa6', r: 8, d: 'M268,104 L304,158 L322,226' }); AT.limbOf(arm, [19, 22], { r: 3, d: 'M248,66 L258,92' });
    AT.limbOf(arm, [22, 17, 13], { r: 3, skin: AT.mx('var(--skin)', 84, '#4a1c10'), d: 'M270,104 L238,180 L214,246' }); AT.limbOf(arm, [22, 17, 13], { r: 3, d: 'M248,100 L226,176 L206,246' }); AT.limbOf(arm, [30, 25], { fill: '#6c8fb6', r: 4, d: 'M250,98 L236,142' });
    AT.headSide(S('g', { transform: 'translate(236,46) scale(-1.22,1.22) rotate(24)' }, arm)); var HK = AT.flesh(arm, 3); S('path', { d: 'M184,246 C190,234 222,234 230,244 C236,253 232,263 222,264 C210,266 196,266 188,264 C180,261 180,253 184,246 Z' }, HK); AT.soft(arm, 'M190,250 C202,245 214,245 226,251 M188,257 C202,253 214,254 226,259', '#5a2a1c', 1.3, .55, .3);
    var dep = S('g', null, F); S('line', { x1: 118, x2: 178, y1: 252, y2: 252, stroke: C.red, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, dep); S('line', { x1: 118, x2: 178, y1: 272, y2: 272, stroke: C.red, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, dep); K.text(dep, 114, 244, '5–6 cm', { size: 15, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); q.show(dep, 1400);
    q.show(X.tag(F, 224, 160, 300, 60, '双臂伸直\n肩肘腕一条线', { color: C.blue, size: 14, anchor: 'start' }), 2400); q.show(X.tag(F, 206, 258, 286, 292, '胸骨下 1/2', { color: C.amber, size: 14.5, anchor: 'start' }), 800);
    S('rect', { x: 22, y: 386, width: 376, height: 70, rx: 12, fill: 'var(--pan)', stroke: 'var(--line)' }, F); var cnt = K.text(F, 92, 432, '', { size: 34, bold: true, anchor: 'middle', color: C.red }), lb = K.text(F, 268, 416, '', { size: 16, bold: true, anchor: 'middle' }), l2 = K.text(F, 268, 440, '', { size: 13.5, anchor: 'middle' });
    q.tick = function (t) {
      // 每 0.55 秒一次按压（约 110 次/分）；为了看得清，30 次按压后接 2 次吹气
      var cyc = 30 * 545 + 2400, tt = t % cyc, press = tt < 30 * 545, ph = (tt % 545) / 545, d = press ? 20 * Math.sin(Math.PI * ph) : 0, chest = 254 + d; if (!press) chest = 254 - 9 * Math.abs(Math.sin((tt - 30 * 545) / 1200 * Math.PI));
      body.setAttribute('d', 'M104,284 C124,262 160,' + chest + ' 206,' + (chest + 1) + ' C254,' + chest + ' 282,264 318,274 L402,290 L402,330 L100,330 Z'); ster.setAttribute('d', 'M168,' + (chest + 8 - d * .25) + ' L244,' + (chest + 8 - d * .25)); heart.setAttribute('cy', 292 + d * .35); heart.setAttribute('ry', (19 - d * .42).toFixed(1)); arm.setAttribute('transform', 'translate(0,' + (press ? d : -26).toFixed(1) + ')'); arm.setAttribute('opacity', press ? 1 : .35);
      cnt.textContent = press ? Math.floor(tt / 545) + 1 : '吹 ' + (tt - 30 * 545 < 1200 ? 1 : 2); lb.textContent = press ? '按压 100–120 次/分' : '人工呼吸 2 次'; l2.textContent = press ? '按下与放松 1:1，胸廓充分回弹' : '每次超过 1 秒，看到胸廓起伏';
    };
  }

  /* ---------- 开放气道 ---------- */
  function drawAirway(g, q) {
    var D = [['仰头抬颏法', C.green, '一般昏迷病人', -24], ['托下颌法', C.amber, '怀疑颈椎、脊髓损伤', 0]], HD = [];
    D.forEach(function (d, i) { var x = 20 + i * 296, G = S('g', null, g); S('rect', { x: x, y: 52, width: 286, height: 300, rx: 14, class: 'pc' }, G); K.text(G, x + 143, 80, d[0], { size: 19, bold: true, anchor: 'middle', color: d[1] }); K.text(G, x + 143, 336, d[2], { size: 15.5, bold: true, anchor: 'middle' }); var W = S('g', null, G), H = A.head(W, x + 44, 88, .68); HD.push([H, W, x + 44 + 140 * .68, 88 + 230 * .68, d[3]]); q.show(G, 200 + i * 1200); });
    K.arrow(g, 60, 138, 44, 178, { color: C.green, w: 4 }); K.arrow(g, 66, 262, 60, 226, { color: C.green, w: 4 }); q.show(K.arrow(g, 398, 262, 366, 244, { color: C.amber, w: 4 }), 2000);
    X.stack(g, q, { x: 612, y: 52, w: 328, h: 300, t0: 2400, step: 1200, cards: [['为什么会堵', ['**舌根后坠**、分泌物、呕吐物、异物', '先清异物，再开放气道'], C.red], ['器械', ['口咽或鼻咽通气管、喉罩', '**气管内插管**最常用、最确切'], C.blue], ['人工呼吸', ['口对口；口唇受伤、牙关紧闭用**口对鼻**', '专业人员用球囊面罩（EC 手法）'], C.teal]] });
    var B = [['30 : 2', '没有高级气道', C.red], ['10 次/分', '已插管：按压不停，单独给气', C.blue], ['500–600 ml', '每次潮气量，看到胸廓起伏', C.green], ['>1 秒', '每次吹气时间，平静吸气后吹', C.amber]]; B.forEach(function (b, i) { var x = 20 + i * 232, G = S('g', null, g); S('rect', { x: x, y: 366, width: 222, height: 104, rx: 12, fill: K.mix(b[2], 10), stroke: K.mix(b[2], 60), 'stroke-width': 1.6 }, G); K.text(G, x + 111, 408, b[0], { size: 27, bold: true, anchor: 'middle', color: b[2] }); X.rich(G, x + 111, 438, b[1], { size: 14.5, width: 206, anchor: 'middle' }); q.show(G, 4600 + i * 800); });
    X.banner(g, q, 20, 484, 920, '别过度通气', '通气过快、过大会抬高胸腔内压，减少回心血量，还会胃胀反流', 8000, { size: 15 });
    q.tick = function (t) { HD.forEach(function (h, i) { var u = pr(t, 1000 + i * 1200, 3400 + i * 1200); h[0].set({ tongue: 1 - u }); h[1].setAttribute('transform', h[4] ? 'rotate(' + (h[4] * .8 * u).toFixed(1) + ' ' + h[2] + ' ' + h[3] + ')' : ''); }); };
  }

  /* ---------- 电除颤 ---------- */
  function figDefib(F, q) {
    A.chest(F, 210, 46, .98, {}); var P1 = S('g', null, F), P2 = S('g', null, F); [[P1, 158, 112, '心底部'], [P2, 292, 232, '心尖部']].forEach(function (p) { S('rect', { x: p[1] - 25, y: p[2] - 17, width: 50, height: 34, rx: 7, fill: C.amber, stroke: '#7a5200', 'stroke-width': 2 }, p[0]); K.text(p[0], p[1], p[2] + 5, p[3], { size: 13, bold: true, anchor: 'middle', color: '#2b1c00' }); }); q.show(P1, 600); q.show(P2, 1400);
    q.show(X.tag(F, 134, 112, 16, 62, '胸骨右缘\n第 2 肋间', { color: C.amber, size: 14, anchor: 'start' }), 900); q.show(X.tag(F, 316, 238, 318, 300, '左腋中线\n第 5 肋间', { color: C.amber, size: 14, anchor: 'start' }), 1700);
    var BT = P(F, 'M176,128 L214,160 L204,170 L246,196 L236,206 L274,224', 'none', '#ffe14d', 6, { opacity: 0, 'stroke-linejoin': 'round' }); S('rect', { x: 20, y: 346, width: 380, height: 108, rx: 12, fill: 'var(--pan)', stroke: 'var(--line)' }, F); var E = null, kd = '', lb = K.text(F, 210, 372, '', { size: 16, bold: true, anchor: 'middle' });
    q.tick = function (t) { var u = t % 7200, k = u < 3400 ? 'vf' : u < 3800 ? 'shock' : 'normal'; BT.setAttribute('opacity', k === 'shock' ? 1 : 0); if (k !== kd) { kd = k; if (k !== 'shock') { if (E && E.g) E.g.remove(); E = A.ecg(F, 30, 384, 360, 60, k, { beats: 5, color: k === 'vf' ? C.red : C.green, sw: 2.6 }); } lb.textContent = k === 'vf' ? '室颤：可除颤' : k === 'shock' ? '放电' : '转为自主心律；先接着做 5 组 CPR'; lb.style.fill = k === 'vf' ? C.red : k === 'shock' ? C.amber : C.green; } };
  }

  /* ---------- 加强复苏流程 ---------- */
  function drawAlgo(g, q) {
    var B = function (x, y, w, h, s, c, o) { return K.box(g, x, y, w, h, s, Object.assign({ color: c, size: 15.5, bold: true }, o || {})); }, L = [];
    var a = B(350, 54, 260, 46, 'CPR 开始，接除颤仪看心律', C.blue), b = B(40, 128, 330, 54, '可除颤：室颤、无脉性室速', C.red), c = B(590, 128, 330, 54, '不可除颤：心室停搏、无脉性电活动', C.purple);
    var b1 = B(40, 206, 330, 46, '立即电除颤 1 次', C.red), b2 = B(40, 276, 330, 46, '马上 5 组 CPR（约 2 分钟）', C.blue), b3 = B(40, 346, 330, 60, '仍可除颤：再除颤 + CPR\n加肾上腺素 1 mg', C.red), b4 = B(40, 430, 330, 60, '反复不成功：胺碘酮 300 mg\n再给 150 mg', C.orange);
    var c1 = B(590, 206, 330, 46, '继续高质量 CPR', C.blue), c2 = B(590, 276, 330, 60, '尽早肾上腺素 1 mg 静推\n每 3–5 分钟重复', C.purple), c3 = B(590, 360, 330, 46, '每 2 分钟复查心律、脉搏', C.teal);
    [[a, b, 500], [a, c, 700], [b, b1, 1500], [b1, b2, 2400], [b2, b3, 3300], [b3, b4, 4300], [c, c1, 5200], [c1, c2, 6000], [c2, c3, 6900]].forEach(function (l) { q.show(K.link(g, l[0], l[1], { color: 'var(--mut)', w: 2.6 }), l[2]); });
    [[a, 0], [b, 700], [c, 900], [b1, 1600], [b2, 2500], [b3, 3400], [b4, 4400], [c1, 5300], [c2, 6100], [c3, 7000]].forEach(function (x) { q.show(x[0].g, x[1] + 100); });
    X.stack(g, q, { x: 392, y: 196, w: 176, h: 294, t0: 7400, step: 700, max: 14.5, cards: [['能量', ['双相波 **200 J**', '单相波 **360 J**'], C.amber], ['终止复苏', ['无目击者', '无旁观者 CPR', '始终未恢复自主循环', '没有可除颤心律', '**四条都符合**'], C.red]] });
  }

  /* ---------- 复苏药物 ---------- */
  function drawDrug(g, q) {
    var R = [['肾上腺素', '首选', '1 mg 静推，每 3–5 分钟重复', '缩血管提高冠脉和脑灌注；细颤变粗颤', C.red], ['胺碘酮', '抗心律失常首选', '首剂 300 mg，必要时加 150 mg，一日 ≤2 g', '室颤、无脉性室速；注意血压下降', C.orange], ['利多卡因', '替代', '1–1.5 mg/kg，5–10 分钟后 0.5–0.75，最大 3 mg/kg', '只对室性有效，对室上性无效', C.amber], ['血管加压素', '可考虑', '单用或联合肾上腺素', '并不比肾上腺素更好', C.blue]];
    var gr = K.grid(g, { x: 20, y: 54, cols: [120, 134, 356, 310], rh: 46, hh: 32, size: 15, head: ['药物', '地位', '用法', '记住'], rows: R.map(function (r) { return r.slice(0, 4); }), color: function (r, c) { return c === 0 ? R[r][4] : null; }, boldCell: function (r, c) { return c === 2 && r < 2; } }); q.show(gr.g, 100); [0, 1, 2, 3].forEach(function (i) { q.at(600 + i * 1200, function () { gr.hlRow(i); }); }); q.at(5600, function () { gr.hlRow(-1); });
    K.text(g, 20, 300, '这四样，心搏骤停时不常规用', { size: 18, bold: true, color: C.purple });
    X.row(g, q, { x: 20, y: 314, w: 920, h: 132, fill: true, t0: 4600, step: 800, cards: [['阿托品', ['只用于恢复自主心律后的**心动过缓**'], C.purple], ['钙剂', ['只在**低钙、高钾、高镁**、钙通道阻滞剂中毒'], C.purple], ['硫酸镁', ['只用于长 QT 的**尖端扭转型室速**'], C.purple], ['碳酸氢钠', ['原有**严重代酸、高钾**，或三环类、巴比妥过量'], C.purple]] });
    X.banner(g, q, 20, 460, 920, '给药途径', '首选**静脉**；建不起来用**骨髓腔**（儿童多用，效果相当）；再不行经**气管导管**，剂量 2–2.5 倍，稀释到 10 ml', 7800, { size: 15 });
  }

  /* ---------- 质量监测 ---------- */
  function drawMoni(g, q) {
    var ch = K.chart(g, { x: 70, y: 78, w: 520, h: 240, x0: 0, x1: 12, y0: 0, y1: 50, yticks: [[10, '10'], [20, '20'], [40, '40']], xticks: [[0, '开始按压'], [4, '按压改善'], [8, '恢复自主循环'], [12, '']], hlines: [{ y: 10, color: C.red, dash: '6 4' }], series: [{ pts: [[0, 6], [1.5, 7], [3, 9], [4, 14], [6, 21], [7.6, 22], [8.2, 42], [9, 45], [12, 41]], color: C.green, width: 4.4, fill: .14 }] }); K.text(g, 70, 68, 'PETCO₂（mmHg）', { size: 14.5, bold: true, cls: 't-mut' });
    q.show(K.text(g, 84, 309, '<10：按压不够', { size: 15, bold: true, color: C.red, cls: 'halo' }), 1500); q.show(K.text(g, 266, 196, '>20：灌注改善', { size: 15, bold: true, color: C.blue, cls: 'halo' }), 3600); q.show(K.text(g, 380, 96, '突然升到 40 以上', { size: 15, bold: true, color: C.green, cls: 'halo', anchor: 'middle' }), 5600);
    X.stack(g, q, { x: 612, y: 54, w: 328, h: 292, t0: 2000, step: 1500, cards: [['PETCO₂ 说明什么', ['反映心排血量和肺灌注', '**>10 mmHg** 表示复苏有效', '恢复自主循环**最早的变化**：突然升高'], C.green], ['动脉舒张压', ['持续 **<20 mmHg**，心肌供血不足，难以恢复自主循环'], C.red]] });
    X.row(g, q, { x: 20, y: 358, w: 920, h: 168, fill: true, t0: 6000, step: 900, cards: [['高质量按压六条', ['部位对、深 5–6 cm、100–120 次/分', '充分回弹、少中断、**每 2 分钟换人**'], C.blue], ['开胸心脏按压', ['血流更好，但不常规推荐', '用于**开胸手术中**停搏、严重开放性胸外伤'], C.purple], ['体外循环 CPR', ['不常规', '仅用于**病因可逆**、短期支持能救回来的'], C.amber]] });
    q.tick = function (t) { ch.to(12 * pr(t, 500, 7000)); };
  }

  /* ---------- 脑复苏 ---------- */
  function drawBrain(g, q) {
    S('rect', { x: 20, y: 52, width: 330, height: 474, rx: 14, class: 'pc' }, g); var H = A.skull ? A.skull(g, 185, 92, 1.02) : null; if (H) H.set({ swell: .4 }); var TB = [['体温', 32, 36, 28, 40, '32–36℃', C.blue], ['血糖', 7.8, 10, 4, 14, '7.8–10 mmol/L', C.amber]]; q.show(K.text(g, 185, 82, '缺血 5–7 分钟脑组织就有形态改变', { size: 14.5, bold: true, anchor: 'middle', color: C.red }), 300);
    var L = S('g', null, g); K.text(L, 185, 470, '先保灌注，再降代谢', { size: 17, bold: true, anchor: 'middle' }); K.text(L, 185, 498, '脑灌注压 = 平均动脉压 − 颅内压', { size: 14.5, anchor: 'middle' }); q.show(L, 900);
    var R = [['脉搏氧饱和度', '94%–98%', 'PaO₂ 75–100 mmHg，不要高氧', C.red], ['PaCO₂', '35–45 mmHg', '潮气量 6–8 ml/kg，避免过度通气', C.purple], ['血压', '收缩压 ≥90，MAP ≥65', '低血压直接影响神经预后', C.orange], ['脑灌注压', '60–70 mmHg', '床头抬高 30°，甘露醇、高渗盐', C.blue], ['目标体温', '32–36℃ 至少 24 小时', '72 小时内别超过 37.7℃', C.teal], ['血糖', '7.8–10 mmol/L', '脑细胞主要靠葡萄糖', C.amber], ['血红蛋白', '70–90 g/L 以上', '保证氧输送', C.pink], ['癫痫', '脑电图监测，发作才治', '不建议预防性抗癫痫', C.green]];
    var gr = K.grid(g, { x: 364, y: 54, cols: [126, 198, 252], rh: 47, hh: 32, size: 14.5, head: ['复苏后目标', '数字', '补充'], rows: R.map(function (r) { return r.slice(0, 3); }), color: function (r, c) { return c === 0 ? R[r][3] : null; }, boldCell: function (r, c) { return c === 1; } }); q.show(gr.g, 1000); R.forEach(function (r, i) { q.at(1500 + i * 950, function () { gr.hlRow(i); }); }); q.at(9200, function () { gr.hlRow(-1); });
    X.banner(g, q, 364, 476, 576, '顺序', '初步复苏 → 加强复苏 → **复苏后治疗**', 8200, { size: 15 });
  }

  /* ---------- AKI ---------- */
  function drawAki(g, q) {
    var gr = K.grid(g, { x: 20, y: 54, cols: [70, 306, 260], rh: 50, hh: 32, size: 14, head: ['分期', '血肌酐', '尿量'], rows: [['1 期', '基础值 1.5–1.9 倍，或 48 h 升 ≥26.5 μmol/L', '<0.5 ml/(kg·h) 持续 6–12 h'], ['2 期', '2.0–2.9 倍', '<0.5 ml/(kg·h) 持续 ≥12 h'], ['3 期', '≥3.0 倍，或 ≥353.6 μmol/L，或开始肾替代', '<0.3 ml/(kg·h) ≥24 h，或无尿 ≥12 h']], color: function (r, c) { return c === 0 ? [C.amber, C.orange, C.red][r] : null; } }); q.show(gr.g, 100);
    X.stack(g, q, { x: 670, y: 54, w: 270, h: 182, t0: 900, step: 900, cards: [['诊断：三条占一条', ['48 h 肌酐升 **≥26.5 μmol/L**', '7 天内升到 **≥1.5 倍**', '尿量 **<0.5 ml/(kg·h) 超过 6 h**'], C.red]] });
    K.text(g, 20, 268, '少尿了，是没血还是肾坏了', { size: 17, bold: true });
    var g2 = K.grid(g, { x: 20, y: 280, cols: [150, 200, 220], rh: 34, hh: 32, size: 14.5, head: ['', '肾前性', '急性肾小管坏死'], hcolor: function (c) { return [null, C.blue, C.red][c]; }, rows: [['尿比重', '>1.020', '<1.015'], ['尿渗透压', '>500', '<350'], ['尿钠', '<20 mmol/L', '>20 mmol/L'], ['尿/血肌酐', '>40', '<20'], ['尿沉渣', '基本正常', '颗粒管型、坏死上皮'], ['补液试验', '尿量增加', '尿量不增加']], boldCell: function (r, c) { return r === 2 || r === 0; } }); q.show(g2.g, 2200); [0, 1, 2, 3, 4, 5].forEach(function (i) { q.at(3000 + i * 800, function () { g2.hlRow(i); }); }); q.at(8000, function () { g2.hlRow(-1); });
    X.stack(g, q, { x: 604, y: 252, w: 336, h: 274, t0: 4200, step: 1100, cards: [['三类病因', ['**肾前性**：血容量不足、心排血量降低、休克', '**肾性**：肾缺血、肾毒素（氨基糖苷、对比剂、重金属）', '**肾后性**：双侧尿路梗阻、前列腺增生'], C.purple], ['怎么记', ['肾前性：肾还好，**拼命留钠留水** → 尿浓、尿钠低', '坏死：留不住 → 尿稀、尿钠高'], C.green]] });
  }
  function drawAkitx(g, q) {
    var ch = K.chart(g, { x: 70, y: 84, w: 850, h: 178, x0: 0, x1: 42, y0: 0, y1: 3400, yticks: [[400, '400'], [800, '800'], [3000, '3000']], xticks: [[0, '起病'], [7, '7 天'], [14, '14 天'], [28, '28 天'], [42, '恢复']], bands: [{ from: 0, to: 11, color: C.red, label: '少尿期 7–14 天' }, { from: 11, to: 26, color: C.blue, label: '多尿期约 14 天' }, { from: 26, to: 42, color: C.green, label: '恢复期 3–6 个月' }], series: [{ pts: [[0, 700], [1.5, 260], [5, 160], [9, 260], [11, 800], [14, 1900], [18, 3100], [22, 2900], [26, 2100], [32, 1700], [42, 1600]], color: C.acc, width: 4, fill: .12 }] }); K.text(g, 70, 62, '每日尿量（ml）', { size: 14, bold: true, cls: 't-mut' });
    X.row(g, q, { x: 20, y: 302, w: 920, h: 172, fill: true, t0: 1400, step: 1300, cards: [['少尿期补液', ['**量出为入**：前一日尿量 + 显性失水 + 约 **400 ml**', '体温每高 1℃ 加 100 ml', '主要死因：**水中毒、高钾血症**'], C.red], ['高钾怎么处理', ['10% 葡萄糖酸钙 20 ml 对抗心脏毒性', '5% 碳酸氢钠 100 ml；葡萄糖 25 g + 胰岛素 6 U', '**>6.5 mmol/L** 或心电图改变 → **紧急血液净化**'], C.orange], ['多尿期', ['24 h **>800 ml** 算开始', '头一周肌酐、血钾**还会升**', '之后防**低钾、低钠、脱水**'], C.blue], ['选哪种净化', ['血透：清小分子快', '**CRRT**：血流动力学不稳者', '腹透：出血倾向、术后、颅内出血'], C.purple]] });
    X.banner(g, q, 20, 486, 920, '酸中毒', '碳酸氢盐 **<15 mmol/L** 才补碳酸氢钠；轻度不处理', 7400, { size: 15 }); q.tick = function (t) { ch.to(42 * pr(t, 300, 6500)); };
  }

  /* ---------- ARDS ---------- */
  function figArds(F, q) {
    var st = { p: 60, f: 50, user: false }, L = {}; K.text(F, 24, 34, '算氧合指数', { size: 17, bold: true }); S('rect', { x: 24, y: 50, width: 372, height: 92, rx: 12, fill: 'var(--pan)', stroke: 'var(--line)' }, F); L.a = K.text(F, 210, 86, '', { size: 18, bold: true, anchor: 'middle' }); L.b = K.text(F, 210, 122, '', { size: 23, bold: true, anchor: 'middle' });
    var X0 = 30, W = 360, XX = function (v) { return X0 + W * cl(v, 0, 400) / 400; }; [[0, 100, '重度', C.red], [100, 200, '中度', C.orange], [200, 300, '轻度', C.amber], [300, 400, '不够诊断', C.green]].forEach(function (z) { S('rect', { x: XX(z[0]), y: 176, width: XX(z[1]) - XX(z[0]), height: 34, fill: K.mix(z[3], 45), stroke: z[3] }, F); K.text(F, (XX(z[0]) + XX(z[1])) / 2, 198, z[2], { size: 14.5, bold: true, anchor: 'middle' }); K.text(F, XX(z[1]), 230, z[1] < 400 ? String(z[1]) : '', { size: 13.5, anchor: 'middle' }); }); var PT = P(F, 'M0,0 l-9,-14 h18 Z', C.acc);
  /* ---------- 肺泡：薄的肺泡隔、上皮核、隔内毛细血管。st：air 含气，fluid 渗出加透明膜，coll 萎陷 ---------- */
  function plAlv(g, x, y, r, st, sd) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), i, s = sd || Math.round(Math.abs(x * 7 + y * 3)) % 900 + 5, J = []; function R() { s = (s * 16807) % 2147483647; return s / 2147483647; } R(); for (i = 0; i < 9; i++) J.push(.95 + R() * .1);
    function D(q) { return window.Shell.smooth(J.map(function (j, i) { var t = i / 9 * 6.2832; return [x + Math.cos(t) * q * j, y + Math.sin(t) * q * j]; }), true); }
    var w = Math.max(1.5, r * (st === 'coll' ? .34 : r > 24 ? .07 : .13)), PK = mx('#dd9aa2', 80, 'var(--pan)'), ED = mx('#8f4a55', 78, 'var(--pan)'), e = '', c = '';
    if (!document.getElementById('alvG')) { var gr = S('radialGradient', { id: 'alvG' }, S('defs', null, window.Atlas.svg || g.ownerSVGElement || G)); [[0, 'var(--air)'], [.66, 'var(--air)'], [1, mx('#dd9aa2', 36, 'var(--air)')]].forEach(function (z) { S('stop', { offset: z[0], style: 'stop-color:' + z[1] }, gr); }); }   // 气腔是空的：中间暗，靠壁透出粉色
    A.solid(G, D(r + w * .5), PK, { ao: w * 2, rim: Math.min(1.4, w * .5), sw: .9, edge: ED }); var I = A.solid(G, D(r - w * .8), st === 'fluid' ? mx('#86b3d2', 58, 'var(--pan)') : st === 'coll' ? mx('#7a3246', 72, DK) : 'var(--air)', { ao: st === 'air' ? 0 : r * .42, aoo: .4, rim: 0, sw: .8, edge: ED, fill: st === 'air' ? 'url(#alvG)' : null });
    if (st === 'fluid') { S('path', { d: D(r - w * 1.5), fill: 'none', stroke: '#eab0bb', 'stroke-width': Math.max(1.6, r * .12), 'stroke-dasharray': (r * .9).toFixed(1) + ' ' + (r * .24).toFixed(1), 'stroke-opacity': .85 }, I.inner); for (i = 0; i < 3; i++) S('circle', { cx: (x + (R() - .5) * r).toFixed(1), cy: (y + (R() - .5) * r).toFixed(1), r: Math.max(1.6, r * .11).toFixed(1), fill: '#6d55a0' }, I.inner); }
    for (i = 0; i < (r > 24 ? 7 : 4); i++) { var t = R() * 6.2832, a = x + Math.cos(t) * r, b = y + Math.sin(t) * r; e += 'M' + (a + Math.sin(t) * 2).toFixed(1) + ',' + (b - Math.cos(t) * 2).toFixed(1) + 'L' + (a - Math.sin(t) * 2).toFixed(1) + ',' + (b + Math.cos(t) * 2).toFixed(1); t = R() * 6.2832; c += 'M' + (x + Math.cos(t) * r).toFixed(1) + ',' + (y + Math.sin(t) * r).toFixed(1) + 'h.1'; }
    A.line(G, e, '#7a4a86', Math.max(1.4, w * .7), .9); if (r > 8) A.line(G, c, '#cf4a40', Math.max(2, w * .9), .95); return G;
  }
  // 能随动画改半径的一颗
  function plSac(g, x, y, r0, sd) { var W = S('g', { transform: 'translate(' + x + ',' + y + ')' }, g); plAlv(W, 0, 0, r0, 'air', sd); return { setAttribute: function (k, v) { if (k === 'r') W.setAttribute('transform', 'translate(' + x + ',' + y + ') scale(' + (v / r0).toFixed(3) + ')'); } }; }
  /* ---------- 小气道横断面：上皮、固有层、平滑肌、外膜；set(管腔半径, 外半径) ---------- */
  function plAirway(g, cx, cy) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), PK = mx('#d58f9c', 74, 'var(--pan)'), f = function (v) { return v.toFixed(1); }; function ring(r) { return A.ell(cx, cy, r, r); }
    var W = A.solid(G, ring(72), PK, { ao: 18, aoo: .45, rim: 2.4, sw: 1.4 }), M1 = A.line(G, ring(62), mx('var(--musc)', 60, DK), 9), M2 = A.line(G, ring(62), 'var(--musc)', 6.6), M3 = A.line(G, ring(62), mx('var(--musc)', 60, '#ffd9c8'), 1.4, .6), LP = A.line(G, ring(57), mx('var(--musc)', 40, PK), 1.2, .7), E1 = A.line(G, ring(56), mx('var(--muc)', 78, '#fff1ea'), 10), N = A.line(G, ring(56), '#7a4a86', 3.6), L = A.solid(G, ring(52), 'var(--air)', { fill: 'var(--air)', ao: 16, aoo: .5, rim: 0, sw: 1.2, edge: mx('var(--muc)', 50, DK) }), C = A.line(G, ring(52), mx('var(--muc)', 50, '#fff'), 2.4, .8); [M1, M2, M3].forEach(function (e) { e.setAttribute('stroke-dasharray', '19 6'); e.setAttribute('stroke-linecap', 'butt'); }); N.setAttribute('stroke-dasharray', '2.6 4.4'); N.setAttribute('stroke-linecap', 'butt'); C.setAttribute('stroke-dasharray', '1 1.6'); C.setAttribute('stroke-linecap', 'butt');
    return { set: function (rl, rw) {   // 收窄时黏膜起皱
      var k = Math.max(0, (52 - rl) / 27), s = '', p = '', i, n = 72; for (i = 0; i <= n; i++) { var t = i / n * 6.2832, q = rl * (1 + .13 * k * Math.cos(t * 9)), z = rl + 5 + 4 * k + rl * .1 * k * Math.cos(t * 9); s += (i ? 'L' : 'M') + f(cx + Math.cos(t) * q) + ',' + f(cy + Math.sin(t) * q) + ' '; p += (i ? 'L' : 'M') + f(cx + Math.cos(t) * z) + ',' + f(cy + Math.sin(t) * z) + ' '; }
      L.set(s + 'Z'); C.setAttribute('d', s + 'Z'); E1.setAttribute('d', p + 'Z'); E1.setAttribute('stroke-width', f(10 + 4 * k)); N.setAttribute('d', p + 'Z'); W.set(ring(rw)); [M1, M2, M3].forEach(function (e) { e.setAttribute('d', ring(rw - 9)); }); M1.setAttribute('stroke-width', f(9 + 4 * k)); M2.setAttribute('stroke-width', f(6.600 + 4 * k)); LP.setAttribute('d', ring(rw - 15 - 3 * k));
    } };
  }
    // 小肺示意：正常与 ARDS
    [['正常肺泡', 118, 1], ['ARDS：渗出、萎陷', 304, 0]].forEach(function (d, i) { for (var k = 0; k < 7; k++) { var a = k / 6 * 6.28, r = k === 6 ? 0 : 40; var sm = !d[2] && k % 2; plAlv(F, d[1] + r * Math.cos(a), 330 + r * Math.sin(a), sm ? 10 : 19, d[2] ? 'air' : sm ? 'coll' : 'fluid', 11 + k * 7 + i); } K.text(F, d[1], 410, d[0], { size: 14.5, bold: true, anchor: 'middle', color: i ? C.red : C.green }); }); K.text(F, 210, 446, '能通气的肺泡只剩约 1/3，所以叫“小肺”', { size: 14, anchor: 'middle' });
    function show() { var v = st.p / (st.f / 100), k = v <= 100 ? ['重度 ARDS', C.red] : v <= 200 ? ['中度 ARDS', C.orange] : v <= 300 ? ['轻度 ARDS', C.amber] : ['>300', C.green]; L.a.textContent = 'PaO₂ ' + st.p + ' ÷ FiO₂ ' + st.f + '%'; L.b.textContent = '= ' + Math.round(v) + ' mmHg，' + k[0]; L.b.style.fill = k[1]; PT.setAttribute('transform', 'translate(' + XX(v).toFixed(1) + ',172)'); }
    show(); if (Sh.mode !== 'shot') [['PaO₂', 'p', 35, 120], ['FiO₂ %', 'f', 21, 100]].forEach(function (d) { Sh.addCtrlLabel(d[0]); var e = Sh.E('input', { type: 'range', min: d[2], max: d[3], step: 1, value: st[d[1]], 'aria-label': d[0] }, Sh.ui.extra); e.addEventListener('input', function () { st.user = true; st[d[1]] = +e.value; show(); }); });
    var EX = [[90, 40], [80, 50], [60, 80], [60, 40]], last = -1; q.tick = function (t) { if (st.user) return; var k = Math.floor(t / 2400) % 4; if (k === last) return; last = k; st.p = EX[k][0]; st.f = EX[k][1]; show(); };
  }

  /* ---------- ICU 监测 ---------- */
  function drawIcu(g, q) {
    var R = [['Pcv-aCO₂', '2–5 mmHg', '≥6：全身灌注不足', C.blue], ['血乳酸', '≤2 mmol/L', '>4 持续 48 h：病死率 80% 以上；看清除率更准', C.red], ['混合静脉血氧 SvO₂', '70%–75%', '<60% 氧合受威胁，<50% 严重缺氧', C.purple], ['中心静脉血氧 ScvO₂', '70%–80%', '临床更常用', C.pink], ['氧合指数', '>300 mmHg', '≤300 考虑 ARDS', C.orange], ['潮气量', '6–10 ml/kg', 'ARDS 用小潮气量', C.teal]];
    var gr = K.grid(g, { x: 20, y: 54, cols: [180, 140, 340], rh: 40, hh: 32, size: 14.5, head: ['监测', '正常', '异常说明'], rows: R.map(function (r) { return r.slice(0, 3); }), color: function (r, c) { return c === 0 ? R[r][3] : null; } }); q.show(gr.g, 100); R.forEach(function (r, i) { q.at(600 + i * 900, function () { gr.hlRow(i); }); }); q.at(6400, function () { gr.hlRow(-1); });
    X.stack(g, q, { x: 694, y: 54, w: 246, h: 272, t0: 1800, step: 1400, cards: [['SOFA', ['6 个器官，每项 0–4 分', '感染加 **SOFA ≥2** = 脓毒症'], C.red], ['APACHE Ⅱ', ['0–71 分', '9–15 轻，16–20 中，**>20 严重**'], C.amber]] });
    X.row(g, q, { x: 20, y: 340, w: 920, h: 186, fill: true, t0: 5000, step: 900, cards: [['控制呼吸 CMV', ['没有自主呼吸的病人', '机器全包'], C.blue], ['同步间歇 SIMV', ['定次送气，其间允许自主呼吸'], C.teal], ['压力支持 PSV', ['必须**有自主呼吸**', '帮病人省力，用于脱机'], C.green], ['呼气末正压 PEEP', ['让萎陷肺泡重新张开，减少分流', '用于肺不张、ARDS'], C.purple]] });
  }

  X.page({
    title: '心肺脑复苏与重症监测图解', sub: '第十七章：高质量 CPR、电除颤、复苏药物、脑复苏目标、急性肾损伤、ARDS',
    items: [
      { id: 'basic', name: '初步复苏：高质量按压', short: '胸外按压', group: '心肺复苏', ref: '161–162', exam: ['2026.01 选择'], fig: figBasic, title: '胸外按压：C-A-B，30 比 2', cap: '胸骨下 1/2，深 5–6 cm，100–120 次/分，30:2，每 2 分钟换人', cards: [
        ['先认出来', ['无反应、无呼吸或呼吸异常', '专业人员同时摸脉搏，**不超过 10 秒**'], C.purple],
        ['顺序 C-A-B', ['按压 → 开放气道 → 人工呼吸', '非专业人员可以只按压'], C.blue],
        ['按压数字', ['胸骨下 1/2，两乳头连线中点', '深 **≥5 cm，不超过 6 cm**', '**100–120 次/分**，按放 1:1'], C.red],
        ['按压与通气', ['**30:2**，5 组一个周期，约 2 分钟换人', '尽量减少中断'], C.green]], ans: ['尽早识别心搏骤停并启动急救系统：无反应、无呼吸或异常呼吸，脉搏检查不超过 10 秒', '尽早开始 CPR，顺序为 C-A-B', '按压部位：胸骨下 1/2，两乳头连线中点；平卧硬板', '深度至少 5 cm、不超过 6 cm，频率 100–120 次/分，充分回弹，按压与放松 1:1', '按压与通气比 30:2，每 2 分钟轮换，尽量减少中断', '尽早电除颤'], key: '成人 30:2，两人也是 30:2' },
      { id: 'airway', name: '开放气道与人工通气', short: '开放气道', group: '心肺复苏', ref: '162–163', tourMs: 11800, draw: drawAirway, title: '开放气道：怀疑颈椎伤就不能仰头', cap: '仰头抬颏；颈椎伤用托下颌；插管后 10 次/分', cards: [['开放气道', ['一般用**仰头抬颏**；颈椎或脊髓损伤用**托下颌**'], C.green], ['通气', ['潮气量 500–600 ml，每次超过 1 秒，避免过度通气', '建立高级气道后 **10 次/分**，按压不中断'], C.blue]], key: '外伤病人先想颈椎：托下颌' },
      { id: 'defib', name: '电除颤', short: '电除颤', group: '心肺复苏', ref: '163', fig: figDefib, title: '电除颤：室颤、无脉性室速才电', cap: '双相波 200 J，单相波 360 J；除颤后立即 5 组 CPR', cards: [
        ['电谁', ['**室颤、无脉性室速**', '心室停搏、无脉性电活动**不能**除颤'], C.red],
        ['电极放哪', ['胸骨右缘**第 2 肋间**（心底）', '左腋中线**第 5 肋间**（心尖）'], C.amber],
        ['能量', ['双相波最大 **200 J**，单相波最大 **360 J**', '开胸直接除颤 **10–40 J**'], C.blue],
        ['放完电', ['**立即 5 组 CPR**，再看心律和脉搏', '不要停下来先摸脉'], C.green]], key: '成人心搏骤停最常见的心律失常是室颤', extra: [['操作顺序', ['去枕平卧、暴露胸部、擦干、取下金属物；非同步模式；涂导电糊；充电；喊“大家离开”；压力 10 kg；双手同时放电']]] },
      { id: 'algo', name: '加强复苏流程', short: '复苏流程', group: '心肺复苏', ref: '163–165', tourMs: 11800, draw: drawAlgo, title: '加强复苏：先分能不能电', cap: '可除颤先电后 CPR；不可除颤先 CPR 加肾上腺素', cards: [['可除颤', ['立即除颤 1 次 → 5 组 CPR → 仍可除颤再除，加肾上腺素 → 胺碘酮'], C.red], ['不可除颤', ['CPR + **尽早**肾上腺素 1 mg，每 3–5 分钟'], C.purple], ['机械通气', ['10 次/分，潮气量 500–600 ml'], C.blue]], key: '一条线是电，一条线是肾上腺素' },
      { id: 'drug', name: '复苏药物', short: '复苏药物', group: '心肺复苏', ref: '164', exam: ['高频选择'], tourMs: 11500, draw: drawDrug, title: '复苏药物：肾上腺素第一', cap: '肾上腺素 1 mg 每 3–5 分钟；胺碘酮 300 mg；阿托品、钙、镁、碱不常规用', cards: [['肾上腺素', ['首选；1 mg 静推，3–5 分钟一次；使细颤变粗颤'], C.red], ['胺碘酮', ['抗心律失常首选；300 mg，再 150 mg'], C.orange], ['不常规使用', ['阿托品、钙剂、硫酸镁、碳酸氢钠'], C.purple]], key: '心肺复苏首选肾上腺素，不再常规用阿托品' },
      { id: 'moni', name: 'CPR 质量监测', short: '质量监测', group: '心肺复苏', ref: '162、165', tourMs: 11000, draw: drawMoni, title: '按得好不好，看呼气末二氧化碳', cap: 'PETCO₂ >10 有效，突升到 40 以上提示恢复自主循环', cards: [['PETCO₂', ['<10 mmHg：按压不足；>20：改善；突升至 40 以上：自主循环恢复'], C.green], ['动脉舒张压', ['持续低于 20 mmHg，难以恢复自主循环'], C.red]], key: '自主循环恢复最早的变化是 PETCO₂ 突然升高' },
      { id: 'brain', name: '复苏后治疗与脑复苏', short: '脑复苏', group: '复苏后', ref: '165–166', tourMs: 12200, draw: drawBrain, title: '脑复苏：把八个数字守住', cap: 'SpO₂ 94–98%，PaCO₂ 35–45，MAP ≥65，体温 32–36℃，血糖 7.8–10', cards: [['任务', ['维持脑氧供需平衡，防治脑水肿和颅内压增高，减轻再灌注损伤'], C.blue], ['降颅压', ['床头抬高 30°、镇痛镇静、20% 甘露醇或 3% 高渗盐、去骨瓣减压'], C.purple], ['体温', ['恢复自主循环后仍昏迷：**32–36℃ 至少 24 小时**'], C.teal]], key: '低氧要防，高氧也要防' },
      { id: 'aki', name: '急性肾损伤的诊断', short: 'AKI 诊断', group: '器官功能', ref: '167–169', tourMs: 11500, draw: drawAki, title: '急性肾损伤：肌酐和尿量，占一条就算', cap: '48 小时升 26.5，7 天升 1.5 倍，尿量 <0.5 超 6 小时', cards: [['三类病因', ['肾前性（灌注不足）、肾性（缺血和肾毒素，肾小管坏死最常见）、肾后性（双侧梗阻）'], C.purple], ['鉴别', ['肾前性：尿比重 >1.020、尿钠 <20；肾小管坏死：尿比重 <1.015、尿钠 >20'], C.blue]], key: '尿比重固定在 1.010–1.014，是肾小管坏了' },
      { id: 'akitx', name: '急性肾衰竭的分期与处理', short: '少尿多尿', group: '器官功能', ref: '168–170', tourMs: 11000, draw: drawAkitx, title: '少尿期怕水怕钾，多尿期防丢', cap: '量出为入；血钾 >6.5 紧急透析；多尿期第一周血钾仍可升高', cards: [['少尿期', ['24 小时尿量 **<400 ml** 少尿，**<100 ml** 无尿', '水中毒、高钾血症是主要死因'], C.red], ['补液', ['前一日尿量 + 显性失水 + 约 400 ml'], C.blue], ['血液净化', ['血钾 >6.5 或心电图高钾表现；内环境严重紊乱'], C.purple]], key: '每天补液：尿量加看得见的丢失，再加 400' },
      { id: 'ards', name: 'ARDS', short: 'ARDS', group: '器官功能', ref: '171–173', fig: figArds, title: 'ARDS：吸氧也纠不过来的低氧', cap: '一周内起病，双肺阴影，不能用心衰解释，氧合指数 ≤300', cards: [
        ['诊断四条', ['诱因后 **1 周内**出现或加重', '双肺阴影（不能用积液、不张、结节解释）', '不能完全用**心衰或液体过多**解释', 'PEEP ≥5 时 **PaO₂/FiO₂ ≤300**'], C.red],
        ['分度', ['轻 200–300，中 100–200，重 **≤100**'], C.orange],
        ['病因', ['**脓毒症**最常见；肺炎、误吸、创伤、休克、大量输血、胰腺炎'], C.purple],
        ['治疗', ['病因治疗；机械通气加 **PEEP**，小潮气量', '中重度：**俯卧位通气**；再不行 VV-ECMO', '**限制液体**'], C.green]], key: '早期呼吸快，常先出现呼吸性碱中毒' },
      { id: 'icu', name: 'ICU 监测与机械通气', short: 'ICU 监测', group: '器官功能', ref: '157–160', tourMs: 11500, draw: drawIcu, title: 'ICU 监测：六个正常值，四种通气模式', cap: '乳酸 ≤2，SvO₂ 70–75%，Pcv-aCO₂ 2–5；感染加 SOFA ≥2 为脓毒症', cards: [['评分', ['SOFA ≥2 加感染 = 脓毒症；APACHE Ⅱ >20 为严重危险'], C.red], ['PEEP', ['增加功能残气量，防肺不张，减少肺内分流'], C.purple]], key: '乳酸看清除率，比单看一次数值更准' }
    ],
    tableName: '数字速查',
    table: X.table(['项目', '数字'], [['按压', '深 5–6 cm，100–120 次/分'], ['按压:通气', '30:2；插管后通气 10 次/分'], ['查脉搏', '≤10 秒'], ['换人', '每 2 分钟'], ['除颤能量', '双相 200 J，单相 360 J；胸内 10–40 J'], ['肾上腺素', '1 mg，每 3–5 分钟'], ['胺碘酮', '300 mg → 150 mg，一日 ≤2 g'], ['PETCO₂', '>10 有效；突升 >40 恢复自主循环'], ['目标体温', '32–36℃ ≥24 h'], ['脑灌注压', '60–70 mmHg'], ['少尿 / 无尿', '<400 / <100 ml/24 h'], ['急诊透析', '血钾 >6.5 mmol/L'], ['ARDS', '≤300；≤200；≤100'], ['脓毒症', '感染 + SOFA ≥2']]),
    quiz: [
      { id: 'basic', q: '成人心肺复苏，胸外按压与人工呼吸的比例是', o: ['15:2', '30:1', '30:2', '5:1'], a: 2, why: '2026.01 原题。单人、双人都是 30:2。' },
      { id: 'basic', q: '成人胸外按压的深度和频率是', o: ['3–4 cm，80 次/分', '5–6 cm，100–120 次/分', '6–8 cm，100–120 次/分', '5–6 cm，>120 次/分'], a: 1, why: '至少 5 cm，不超过 6 cm。' },
      { id: 'basic', q: '初步复苏的顺序是', o: ['A-B-C', 'C-A-B', 'B-A-C', 'C-B-A'], a: 1, why: '按压优先，尽早建立循环。' },
      { id: 'airway', q: '怀疑颈椎损伤的病人，开放气道应采用', o: ['仰头抬颏法', '仰头抬颈法', '托下颌法', '头偏一侧'], a: 2, why: '避免颈椎活动加重脊髓损伤。' },
      { id: 'airway', q: '已行气管插管的心搏骤停病人，通气频率为', o: ['5 次/分', '10 次/分', '20 次/分', '30 次/分'], a: 1, why: '持续按压，不再按 30:2 停下。' },
      { id: 'defib', q: '不适合电除颤的是', o: ['室颤', '无脉性室速', '心室停搏', '粗颤'], a: 2, why: '心室停搏和无脉性电活动属不可除颤心律。' },
      { id: 'defib', q: '电除颤后应立即', o: ['检查脉搏', '分析心律', '进行 5 组 CPR', '静推阿托品'], a: 2, why: '除颤后先 CPR 约 2 分钟，再检查。' },
      { id: 'drug', q: '心肺复苏时首选的药物是', o: ['阿托品', '肾上腺素', '碳酸氢钠', '氯化钙'], a: 1, why: '1 mg 静推，每 3–5 分钟重复。' },
      { id: 'drug', q: '反复除颤无效的室颤，首选抗心律失常药', o: ['利多卡因', '胺碘酮', '普罗帕酮', '硫酸镁'], a: 1, why: '首剂 300 mg，必要时加 150 mg。' },
      { id: 'moni', q: '心肺复苏中提示恢复自主循环最早的变化是', o: ['瞳孔缩小', 'PETCO₂ 突然升高', '皮肤转红', '自主呼吸'], a: 1, why: '可突升至 40 mmHg 以上。' },
      { id: 'brain', q: '恢复自主循环后仍昏迷的病人，目标体温应保持在', o: ['28–30℃，12 小时', '32–36℃，至少 24 小时', '36–37℃，6 小时', '30–32℃，72 小时'], a: 1, why: '2021 年欧洲复苏指南，见第 10 版 p166。' },
      { id: 'aki', q: '提示肾前性少尿的是', o: ['尿比重 1.010', '尿钠 >40 mmol/L', '尿比重 >1.020、尿钠 <20 mmol/L', '尿中肾衰竭管型'], a: 2, why: '肾功能尚好，保钠保水。' },
      { id: 'akitx', q: '急性肾衰竭少尿期，前一日尿量 200 ml，引流 300 ml，体温正常，当日补液量约', o: ['500 ml', '900 ml', '1500 ml', '2000 ml'], a: 1, why: '200 + 300 + 400 = 900 ml。' },
      { id: 'akitx', q: '少尿期应紧急血液净化的情况是', o: ['血钾 5.5 mmol/L', '血钾 6.8 mmol/L', '血钠 130 mmol/L', '碳酸氢盐 18 mmol/L'], a: 1, why: '>6.5 mmol/L 或心电图有高钾表现。' },
      { id: 'ards', q: 'PaO₂ 60 mmHg，吸入氧浓度 40%，氧合指数为', o: ['24', '100', '150', '240'], a: 2, why: '60 ÷ 0.4 = 150，中度。' },
      { id: 'ards', q: 'ARDS 最常见的病因是', o: ['脓毒症', '肺栓塞', '溺水', '脂肪栓塞'], a: 0, why: 'ICU 中约 40% 的脓毒症病人发生 ARDS。' },
      { id: 'icu', q: '脓毒症的诊断标准是', o: ['感染加 SIRS 两条', '感染加 SOFA ≥2 分', '血培养阳性', '感染加低血压'], a: 1, why: '感染引起宿主反应失调导致的器官功能障碍。' }
    ]
  });
})();
