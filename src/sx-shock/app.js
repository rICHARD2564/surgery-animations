/* 外科休克图解：按人卫《外科学》第 10 版第五章（p28–36）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr;

  /* ---------- 微循环 ---------- */
  function drawMicro(g, q) {
    S('rect', { x: 20, y: 52, width: 920, height: 250, rx: 14, class: 'pc' }, g);
    var art = 'var(--lesion)', vei = '#5f8fe0';
    A.P(g, 'M40,178 L236,178', 'none', K.mix(art, 45), 34); A.P(g, 'M724,178 L920,178', 'none', K.mix(vei, 45), 34);
    var NET = [[92, -70], [130, -34], [150, 0], [130, 34], [92, 70]].map(function (a) { return 'M236,178 C' + (236 + a[0]) + ',' + (178 + a[1] * 1.25) + ' ' + (724 - a[0]) + ',' + (178 + a[1] * 1.25) + ' 724,178'; });
    var net = NET.map(function (d) { return A.P(g, d, 'none', K.mix(art, 30), 11); });
    var shunt = A.P(g, 'M170,164 C190,64 770,64 790,164', 'none', K.mix(C.purple, 40), 13);
    K.text(g, 52, 218, '微动脉', { size: 14, bold: true, color: C.red }); K.text(g, 908, 218, '微静脉', { size: 14, bold: true, anchor: 'end', color: C.blue }); K.text(g, 480, 84, '动静脉短路', { size: 13, bold: true, anchor: 'middle', color: C.purple });
    function sph(x) { var G = S('g', null, g), a = S('path', { fill: C.amber }, G), b = S('path', { fill: C.amber }, G); return function (c) { var e = 18 - 17 * c; a.setAttribute('d', 'M' + (x - 11) + ',150 L' + (x + 11) + ',150 L' + x + ',' + (178 - e) + ' Z'); b.setAttribute('d', 'M' + (x - 11) + ',206 L' + (x + 11) + ',206 L' + x + ',' + (178 + e) + ' Z'); }; }
    var pre = sph(236), post = sph(724); K.text(g, 236, 236, '前括约肌', { size: 13, bold: true, anchor: 'middle', color: C.amber }); K.text(g, 724, 236, '后括约肌', { size: 13, bold: true, anchor: 'middle', color: C.amber });
    var fl = NET.map(function (d, i) { return K.flow(g, d, 9, { color: art, r: 4.4, period: 3600 + i * 260 }); }), fs = K.flow(g, 'M50,172 L170,164 C190,64 770,64 790,164 L910,172', 14, { color: '#c98cff', r: 4, period: 4200 }), fa = K.flow(g, 'M44,184 L232,184', 5, { color: art, r: 4.4, period: 2600 });
    var clot = S('g', { opacity: 0 }, g); [[360, 118], [420, 152], [500, 178], [580, 206], [540, 122], [450, 232], [620, 160], [390, 196]].forEach(function (p) { S('path', { d: Sh.smooth([[p[0] - 11, p[1] - 3], [p[0] - 2, p[1] - 9], [p[0] + 11, p[1] - 3], [p[0] + 8, p[1] + 8], [p[0] - 7, p[1] + 8]], true), fill: '#7d1624', stroke: 'var(--lesion)' }, clot); });
    var big = K.text(g, 480, 278, '', { size: 19, bold: true, anchor: 'middle' });
    var D = [['微循环收缩期', '只出不进', C.amber, ['休克早期、代偿期', '儿茶酚胺使小动脉、**前括约肌强烈收缩**，后括约肌相对开放', '血液重新分布，**保心、脑**；组织液回吸收', '此时去除病因、积极复苏，容易纠正']], ['微循环扩张期', '只进不出', C.red, ['无氧代谢，乳酸、组胺、缓激肽堆积', '**前括约肌舒张、后括约肌仍收缩** → 血淤在毛细血管', '血浆外渗、血液浓缩，血压进行性下降']], ['微循环衰竭期', '不可逆', C.purple, ['淤血处于高凝状态，**微血栓、DIC**', '溶酶体破裂，细胞自溶', '多器官功能受损']]];
    var r = X.row(g, q, { x: 20, y: 316, w: 920, h: 208, fill: true, t0: 300, step: 3600, cards: D.map(function (d) { return [d[0] + '：' + d[1], d[3], d[2]]; }) });
    q.tick = function (t) {
      var ph = t < 3900 ? 0 : t < 7500 ? 1 : 2, u1 = pr(t, 3600, 4400), u2 = pr(t, 7300, 8200);
      pre(ph === 0 ? .92 : .92 - .85 * u1); post(ph === 0 ? .35 : .35 + .57 * u1);
      big.textContent = D[ph][1]; big.style.fill = D[ph][2];
      r.cards.forEach(function (c, i) { c.rect.setAttribute('stroke-width', i === ph ? 3 : 1.3); });
      fl.forEach(function (f, i) { f.on = ph > 0 || i === 2; f.tick(ph === 1 ? t * .35 : ph === 2 ? 7500 * .35 : t); });
      net.forEach(function (n) { n.setAttribute('stroke-width', (ph === 0 ? 8 : 8 + 13 * u1).toFixed(1)); n.setAttribute('stroke', K.mix(ph === 2 ? '#7d1624' : art, 30)); });
      fs.on = ph < 2; fs.tick(t); fa.tick(ph === 2 ? 0 : t); clot.setAttribute('opacity', u2);
    };
  }

  function drawTypes(g, q) {
    var gr = K.grid(g, { x: 20, y: 54, cols: [150, 262, 176, 160, 172], rh: 68, hh: 32, size: 13.5, head: ['', '2025.01 配伍题的题干', '认它的特征', '心排血量 / 阻力', '首要处理'], rows: [
      ['低血容量性（失血、创伤）', '车祸脾破裂，血压 70/40，心率 140', '湿冷苍白，静脉塌陷，CVP 低', '低排 / 高阻', '扩容，同时止血手术'],
      ['感染性', '重症胆管炎，高热寒战，血压 85/55', '有感染灶，SIRS', '早期可高排低阻，多数低排高阻', '扩容加抗菌药，引流病灶'],
      ['心源性', '急性心肌梗死，血压 80/50', 'CVP 高，颈静脉怒张', '低排 / 高阻', '强心、恢复冠脉血流'],
      ['过敏性', '青霉素皮试后呼吸困难、血压骤降', '接触过敏原后数分钟内', '血管扩张、通透性高', '停药，肌注肾上腺素'],
      ['神经性', '高位脊髓损伤，血压 75/50，心率 50', '**低血压而心率不快**，皮肤温暖'.replace(/\*/g, ''), '血管张力丧失，阻力低', '扩容加缩血管药']], color: function (r, c) { return c === 0 ? [C.red, C.amber, C.purple, C.teal, C.blue][r] : null; }, boldCell: function (r, c) { return c === 2 && r === 4; } });
    q.show(gr.g, 200); gr.rows.forEach(function (r, i) { q.at(900 + i * 1700, function () { gr.hlRow(i); }); }); q.at(9600, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 440, 920, '秒判', '休克大多心率快；**血压低、心率反而 50**，就是高位脊髓损伤的神经性休克', 7600, { size: 15 });
    q.show(K.text(g, 24, 512, '外科最常见的两类：低血容量性、感染性。教材第 28 页列出五类名称，表内后三行按题干和病理生理整理。', { size: 13, cls: 't-mut' }), 8600);
  }

  function drawStage(g, q) {
    var ch = K.chart(g, { x: 84, y: 92, w: 410, h: 176, x0: 0, x1: 50, y0: 20, y1: 180, grid: true, xticks: [[0, '0'], [20, '20%'], [40, '40%'], [50, '']], yticks: [[70, '70'], [90, '90'], [120, '120'], [160, '160']], xlabel: '失血占全身血量', bands: [{ from: 0, to: 20, color: C.amber, label: '轻度（代偿期）' }, { from: 20, to: 40, color: C.orange, label: '中度' }, { from: 40, to: 50, color: C.red, label: '重度' }], series: [{ pts: [[0, 120], [10, 122], [20, 116], [28, 90], [40, 70], [50, 36]], color: C.red, width: 3.4 }, { pts: [[0, 74], [12, 88], [20, 100], [30, 132], [40, 164], [50, 176]], color: C.blue, width: 3, dash: '7 4' }] });
    q.show(K.legend(g, 96, 330, [[C.red, '收缩压 mmHg'], [C.blue, '脉率 次/分', 'dash']], { size: 13.5 }), 300);
    var m = K.text(g, 300, 124, '脉率先变，血压后变', { size: 14.5, bold: true, color: C.acc, cls: 'halo' }); q.show(m, 1800);
    X.stack(g, q, { x: 512, y: 56, w: 428, h: 288, t0: 900, step: 1500, cards: [
      ['代偿期（早期）', ['兴奋、烦躁，皮肤苍白、四肢厥冷', '心率快、**脉压小**，血压正常或稍高，尿量减少'], C.amber],
      ['失代偿期', ['淡漠、反应迟钝 → 昏迷；发绀、脉细速', '收缩压 **<90 mmHg**，少尿或无尿', '出现**瘀斑或消化道出血**，提示 DIC'], C.red],
      ['诊断失代偿的一句话', ['神志淡漠 + 皮肤苍白 + 呼吸浅快 + 收缩压 <90 + 少尿'], C.blue]] });
    var gr = K.grid(g, { x: 20, y: 358, cols: [104, 126, 232, 250, 208], rh: 42, hh: 30, size: 13, head: ['表 5-1', '失血量', '脉搏', '收缩压', '尿量'], rows: [['轻度', '<800 ml（<20%）', '<100 次/分，尚有力', '正常或稍高，脉压缩小', '正常或减少'], ['中度', '800–1600 ml', '100–200 次/分', '70–90 mmHg，脉压小', '少尿'], ['重度', '>1600 ml（>40%）', '细弱或摸不清', '<70 mmHg 或测不到', '少尿或无尿']], color: function (r, c) { return c < 2 ? [C.amber, C.orange, C.red][r] : null; }, boldCell: function (r, c) { return c === 1; } });
    q.show(gr.g, 5400); q.tick = function (t) { ch.to(50 * pr(t, 400, 6000)); };
  }

  function figMon(F, q) {
    var P = K.person(F, 116, 66, 1.05, {}), M = [['head', 'ring', { r: 31, color: C.purple }], ['mouth', 'ring', { r: 11, color: C.pink }], ['armL', 'ring', { r: 13, color: C.red }], ['handR', 'ring', { r: 13, color: C.blue }], ['abd', 'ring', { r: 18, color: C.amber }]].map(function (m) { return P.mark(m[0], m[1], m[2]); });
    var D = [['神志', '脑灌注', C.purple], ['皮肤温度、色泽', '体表灌注', C.pink], ['血压', '收缩压 <90，脉压 <20', C.red], ['脉率', '变化早于血压', C.blue], ['尿量', '<25 未纠正，>30 ml/h 好转', C.amber]];
    D.forEach(function (d, i) { var G = S('g', null, F), y = 62 + i * 80; S('rect', { x: 222, y: y, width: 184, height: 62, rx: 10, fill: K.mix(d[2], 10), stroke: K.mix(d[2], 55) }, G); K.text(G, 236, y + 26, d[0], { size: 15, bold: true, color: d[2] }); K.text(G, 236, y + 48, d[1], { size: 12.5 }); q.show(G, 500 + i * 900); q.show(M[i], 500 + i * 900); });
  }

  /* ---------- CVP × 血压 ---------- */
  function drawCvp(g, q) {
    S('rect', { x: 20, y: 52, width: 360, height: 474, rx: 14, class: 'pc' }, g);
    // 测压管
    var tx = 104, y0 = 410, Y = function (v) { return y0 - v * 13; }; S('rect', { x: tx - 15, y: Y(24), width: 30, height: 24 * 13, rx: 8, fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 1.6 }, g);
    S('rect', { x: tx - 14, y: Y(10), width: 28, height: 5 * 13, fill: C.green, 'fill-opacity': .22 }, g); var col = S('rect', { x: tx - 12, y: Y(7), width: 24, height: 7 * 13, rx: 5, fill: 'var(--vein)' }, g);
    [0, 5, 10, 15, 20].forEach(function (v) { S('line', { x1: tx + 15, x2: tx + 21, y1: Y(v), y2: Y(v), stroke: 'var(--mut)' }, g); T(g, tx + 26, Y(v) + 4, v, { 'font-size': 12, class: 't-mut' }); }); K.text(g, tx, 442, 'CVP cmH₂O', { size: 13.5, bold: true, anchor: 'middle', color: C.blue }); K.text(g, tx, 462, '正常 5–10', { size: 13, anchor: 'middle', color: C.green });
    var cv = K.text(g, tx, 80, '', { size: 18, bold: true, anchor: 'middle' });
    // 血压表
    var bx = 270, by = 240, R = 74, ang = function (v) { return (-210 + (v - 40) / 120 * 240) * Math.PI / 180; }; S('circle', { cx: bx, cy: by, r: R + 14, fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2 }, g);
    function arc(a, b, c) { var p = function (v) { return (bx + Math.cos(ang(v)) * R).toFixed(1) + ',' + (by + Math.sin(ang(v)) * R).toFixed(1); }; A.P(g, 'M' + p(a) + ' A' + R + ',' + R + ' 0 0 1 ' + p(b), 'none', c, 9); } arc(40, 90, C.red); arc(90, 140, C.green); arc(140, 160, C.amber);
    var nd = S('line', { x1: bx, y1: by, stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' }, g); S('circle', { cx: bx, cy: by, r: 6, fill: 'var(--ink)' }, g); K.text(g, bx, by + 58, '收缩压', { size: 13.5, bold: true, anchor: 'middle', color: C.red }); var bv = K.text(g, bx, 138, '', { size: 18, bold: true, anchor: 'middle' });
    var ans = K.text(g, 200, 506, '', { size: 19, bold: true, anchor: 'middle' });
    var D = [['低', '低', 2, 70, '血容量严重不足', '充分补液', C.red], ['低', '正常', 3, 116, '血容量不足', '适当补液', C.orange], ['高', '低', 18, 74, '心功能不全或血容量相对过多', '强心，纠正酸中毒，舒张血管', C.purple], ['高', '正常', 17, 118, '容量血管过度收缩', '舒张血管', C.blue], ['正常', '低', 7, 78, '心功能不全或血容量不足', '补液试验', C.amber]];
    var gr = K.grid(g, { x: 394, y: 54, cols: [70, 76, 200, 200], rh: 66, hh: 34, size: 14.5, center0: true, head: ['CVP', '血压', '原因', '处理原则'], rows: D.map(function (d) { return [d[0], d[1], d[4], d[5]]; }), color: function (r, c) { return c === 3 ? D[r][6] : c < 2 ? (D[r][c] === '低' ? C.red : D[r][c] === '高' ? C.blue : C.green) : null; }, boldCell: function (r, c) { return c !== 2; } });
    q.show(gr.g, 100); X.banner(g, q, 394, 432, 546, '记法', '**CVP 低就补**（血压也低多补，血压正常少补）；**CVP 高不补**（血压低强心，血压正常扩血管）；CVP 正常血压低，做试验', 800, { size: 14 });
    var st = { c: 7, b: 116 };
    q.tick = function (t) { var k = Math.min(4, Math.floor(t / 2100)), d = D[k]; gr.hlRow(k); st.c += (d[2] - st.c) * .12; st.b += (d[3] - st.b) * .12; col.setAttribute('y', Y(st.c)); col.setAttribute('height', st.c * 13); nd.setAttribute('x2', bx + Math.cos(ang(st.b)) * 60); nd.setAttribute('y2', by + Math.sin(ang(st.b)) * 60); cv.textContent = 'CVP ' + d[0]; cv.style.fill = d[0] === '低' ? C.red : d[0] === '高' ? C.blue : C.green; bv.textContent = '血压' + d[1]; bv.style.fill = d[1] === '低' ? C.red : C.green; ans.textContent = d[5]; ans.style.fill = d[6]; };
  }
  function drawTest(g, q) {
    var R = [['血容量不足', C.blue, [[0, 78], [3, 80], [10, 104]], [[0, 7], [10, 7.3]], '血压升高，CVP 不变 → 继续补液', '容量补进去就被用掉了，心脏泵得动'], ['心功能不全', C.red, [[0, 78], [10, 79]], [[0, 7], [3, 8], [10, 11.5]], '血压不变，CVP 升高 3–5 cmH₂O → 停止快补，强心', '液体堆在右心前面，泵不出去']], CH = [];
    R.forEach(function (r, i) {
      var y = 52 + i * 238, G = S('g', null, g); S('rect', { x: 20, y: y, width: 920, height: 226, rx: 14, class: 'pc' }, G); K.text(G, 40, y + 30, r[0], { size: 18, bold: true, color: r[1] });
      var a = K.chart(G, { x: 92, y: y + 62, w: 208, h: 108, x0: 0, x1: 10, y0: 60, y1: 120, grid: true, yticks: [[80, '80'], [100, '100']], xticks: [[0, '0'], [10, '10 min']], series: [{ pts: r[2], color: C.red, width: 3.6 }] }), b = K.chart(G, { x: 366, y: y + 62, w: 208, h: 108, x0: 0, x1: 10, y0: 0, y1: 16, grid: true, yticks: [[5, '5'], [10, '10']], xticks: [[0, '0'], [10, '10 min']], series: [{ pts: r[3], color: C.blue, width: 3.6 }] });
      K.text(G, 196, y + 52, '血压 mmHg', { size: 13, bold: true, anchor: 'middle', color: C.red }); K.text(G, 470, y + 52, 'CVP cmH₂O', { size: 13, bold: true, anchor: 'middle', color: C.blue }); CH.push([a, b, 700 + i * 3400]);
      X.stack(G, q, { x: 610, y: y + 20, w: 314, h: 186, t0: 2600 + i * 3400, cards: [[r[4].split(' → ')[0], ['**' + r[4].split(' → ')[1] + '**', r[5]], r[1]]], max: 16 }); q.show(G, 100 + i * 3400);
    });
    q.tick = function (t) { CH.forEach(function (c) { var v = 10 * pr(t, c[2], c[2] + 2000); c[0].to(v); c[1].to(v); }); };
  }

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
  function figHemo(F, q) {
    plVessel(F, 16, 73, 390, 46, { n: 10, rbc: .5, hole: [190, 236] }); var a = K.flow(F, 'M20,96 L205,96 C212,84 210,60 214,18', 12, { color: 'var(--lesion)', r: 5, period: 2600 }), b = K.flow(F, 'M20,104 L400,104', 9, { color: 'var(--lesion)', r: 5, period: 3400 });
    K.text(F, 236, 40, '出血不停，补液补不满', { size: 13.5, bold: true, anchor: 'start', color: C.red });
    // 血红蛋白标尺
    var x = 74, Y = function (v) { return 410 - (v - 40) * 2.5; }, Z = [[40, 70, C.red, '低于 70 g/L', '输浓缩红细胞'], [70, 100, C.amber, '70–100 g/L', '看出血是否停止、代偿能力'], [100, 128, C.green, '高于 100 g/L', '不必输血']];
    K.text(F, x + 18, 182, 'Hb', { size: 14.5, bold: true, anchor: 'middle' });
    Z.forEach(function (z, i) { var G = S('g', null, F); S('rect', { x: x, y: Y(z[1]), width: 36, height: Y(z[0]) - Y(z[1]), fill: K.mix(z[2], 50), stroke: z[2] }, G); var m = (Y(z[0]) + Y(z[1])) / 2; K.text(G, x + 52, m - 4, z[3], { size: 16, bold: true, color: z[2] }); K.text(G, x + 52, m + 18, z[4], { size: 13.5 }); q.show(G, 900 + i * 1100); });
    K.text(F, 210, 450, '快速失血超过全身血量 20% 就休克', { size: 14.5, bold: true, anchor: 'middle', color: C.acc });
    q.tick = function (t) { a.tick(t); b.tick(t); };
  }

  /* ---------- 暖休克与冷休克 ---------- */
  function drawSeptic(g, q) {
    [[20, '暖休克（高动力型）', C.orange, '#e58a62', '高排低阻'], [500, '冷休克（低动力型）', C.blue, '#8794ad', '低排高阻']].forEach(function (d, i) {
      var G = S('g', null, g); S('rect', { x: d[0], y: 52, width: 440, height: 330, rx: 14, class: 'pc' }, G); K.text(G, d[0] + 20, 80, d[1], { size: 18, bold: true, color: d[2] }); K.pill(G, d[0] + 420, 80, d[4], { color: d[2], solid: true, anchor: 'end', size: 14 });
      var P = K.person(G, d[0] + 92, 98, .78, { skin: d[3] }); if (i) { P.mark('chest', 'ecchy', { r: 26, n: 6 }); P.mark('thighR', 'ecchy', { r: 16, n: 4, sy: 1.6 }); P.mark('thighL', 'ecchy', { r: 16, n: 4, sy: 1.6 }); } else P.mark('chest', 'flush', { rx: 34, ry: 40, op: .3 });
      var L = i ? [['神志', '躁动、淡漠或嗜睡'], ['皮肤', '苍白、发绀，花斑，湿冷'], ['毛细血管充盈', '延长'], ['脉搏', '细速'], ['脉压', '<30 mmHg'], ['尿量', '<25 ml/h'], ['病原', '革兰氏阴性菌，多见']] : [['神志', '清醒'], ['皮肤', '淡红或潮红，温暖干燥'], ['毛细血管充盈', '1–2 秒'], ['脉搏', '慢、搏动清楚'], ['脉压', '>30 mmHg'], ['尿量', '>30 ml/h'], ['病原', '部分革兰氏阳性菌早期，少见']];
      L.forEach(function (l, k) { var y = 116 + k * 37; K.text(G, d[0] + 184, y, l[0], { size: 12.5, cls: 't-mut' }); K.text(G, d[0] + 184 + (k === 2 ? 88 : 46), y, l[1], { size: 14.5, bold: true }); S('line', { x1: d[0] + 184, x2: d[0] + 424, y1: y + 11, y2: y + 11, stroke: 'var(--line)' }, G); }); q.show(G, 200 + i * 2600);
    });
    X.row(g, q, { x: 20, y: 394, w: 920, h: 132, fill: true, t0: 5200, step: 1100, cards: [['为什么会“暖”', ['血管**扩张、阻力低**，动静脉短路开放，心排血量正常或增高；细胞照样缺氧'], C.orange], ['会不会变', ['革兰氏阳性菌休克加重后也变成**冷休克**'], C.blue], ['诊断三条同时有', ['**SIRS + 感染证据 + 休克表现**'], C.purple]] });
  }
  function drawBundle(g, q) {
    var ST = [['测乳酸', '>2 mmol/L 要复查', C.purple], ['抽血培养', '在用抗生素之前', C.blue], ['广谱抗菌药', '先经验、后按药敏', C.red], ['快速补晶体', '30 ml/kg：低血压或乳酸 ≥4', C.green], ['缩血管药', '维持 MAP ≥65 mmHg', C.amber]];
    S('line', { x1: 60, x2: 900, y1: 100, y2: 100, stroke: 'var(--mut)', 'stroke-width': 4 }, g); var bar = S('line', { x1: 60, x2: 60, y1: 100, y2: 100, stroke: C.acc, 'stroke-width': 7, 'stroke-linecap': 'round' }, g); K.text(g, 60, 76, '第 0 分钟', { size: 13.5, bold: true }); K.text(g, 900, 76, '1 小时内全部启动', { size: 14.5, bold: true, anchor: 'end', color: C.acc });
    ST.forEach(function (s, i) { var x = 20 + i * 186, G = S('g', null, g); S('circle', { cx: x + 88, cy: 100, r: 15, fill: s[2] }, G); var n = K.text(G, x + 88, 106, String(i + 1), { size: 16, bold: true, anchor: 'middle' }); n.style.fill = 'var(--on)'; K.box(G, x, 128, 176, 84, s[0] + '\n' + s[1], { color: s[2], size: 16, sub: true }); q.show(G, 500 + i * 900); });
    X.row(g, q, { x: 20, y: 230, w: 920, h: 296, fill: true, t0: 5000, step: 900, cards: [
      ['扩容与控制感染', ['平衡盐为主，配适量胶体、血浆或全血；按 **CVP** 调速，防心肾负担', '**处理原发灶最关键**：引流脓肿、解除梗阻、切坏死肠段', '休克未纠正：重点抗休克，同时抗感染；**纠正后重点抗感染**'], C.green],
      ['纠酸与血管活性药', ['酸中毒重且早：另开一路滴 5% NaHCO₃ **200 ml**，按血气再补', '扩容纠酸后仍不好转：用血管扩张剂（山莨菪碱、酚妥拉明），可联合去甲肾上腺素、多巴胺、间羟胺', '心功能差：多巴酚丁胺、强心苷'], C.amber],
      ['激素与其他', ['糖皮质激素限**早期、大剂量、不超过 48 小时**', '超时会有急性胃黏膜损害、免疫抑制', '营养支持，处理 DIC 和器官障碍', '病死率 30%–50%'], C.purple]] });
    q.tick = function (t) { bar.setAttribute('x2', 60 + 840 * pr(t, 400, 4800)); };
  }
  function drawTx(g, q) {
    var D = [['紧急处理', '止血、制动、保持气道通畅；头躯干抬高 20°–30°，下肢抬高 15°–20°；吸氧保温', C.red], ['补充血容量（关键）', '先晶体，可联合胶体、成分输血；第 1 个小时是黄金时段，按血压、尿量、CVP 判断', C.blue], ['积极处理原发病', '恢复血容量后尽快手术；内出血不止时，边抗休克边手术', C.orange], ['纠正酸碱失衡', '主张“宁酸毋碱”，根本在改善灌注；补碱前先保证通气', C.purple], ['血管活性药', '多巴胺小剂量强心、扩内脏血管；去甲肾上腺素升压；酚妥拉明、山莨菪碱扩血管；强心药用于容量够而血压仍低', C.amber], ['治疗 DIC', '诊断明确用肝素，必要时抗纤溶、抗血小板', C.pink], ['糖皮质激素', '用于感染性及较重休克：早期、大剂量、不超过 48 小时', C.teal]];
    D.forEach(function (d, i) {
      var y = 54 + i * 67, G = S('g', null, g); S('rect', { x: 20 + i * 14, y: y, width: 920 - i * 14, height: 59, rx: 11, fill: K.mix(d[2], 8), stroke: K.mix(d[2], 50) }, G); S('circle', { cx: 48 + i * 14, cy: y + 30, r: 16, fill: d[2] }, G); var n = K.text(G, 48 + i * 14, y + 36, String(i + 1), { size: 17, bold: true, anchor: 'middle' }); n.style.fill = 'var(--on)';
      K.text(G, 76 + i * 14, y + 36, d[0], { size: 17, bold: true, color: d[2] }); var ls = X.lines(d[1], 640 - i * 12, 14).length; X.rich(G, 280 + i * 12, y + (ls > 1 ? 26 : 35), d[1], { size: 14, lh: 20, width: 640 - i * 12 }); q.show(G, 400 + i * 1000);
    });
  }
  function figSirs(F, q) {
    var D = [['体温', '>38℃ 或 <36℃', C.red], ['心率', '>90 次/分', C.pink], ['呼吸', '>20 次/分，或 PaCO₂ <32 mmHg', C.teal], ['白细胞', '>12 或 <4 ×10⁹/L，或未成熟 >10%', C.purple]];
    D.forEach(function (d, i) { var G = S('g', null, F), y = 40 + i * 86; S('rect', { x: 20, y: y, width: 380, height: 74, rx: 12, fill: K.mix(d[2], 9), stroke: K.mix(d[2], 55), 'stroke-width': 1.5 }, G); S('circle', { cx: 56, cy: y + 37, r: 20, fill: d[2] }, G); var n = K.text(G, 56, y + 44, String(i + 1), { size: 19, bold: true, anchor: 'middle' }); n.style.fill = 'var(--on)'; K.text(G, 90, y + 30, d[0], { size: 16, bold: true, color: d[2] }); K.text(G, 90, y + 55, d[1], { size: 15, bold: true }); q.show(G, 400 + i * 1000); });
    q.show(K.text(F, 210, 424, '符合 2 项或以上 = SIRS', { size: 20, bold: true, anchor: 'middle', color: C.acc }), 4600);
    q.show(K.text(F, 210, 452, 'SIRS + 感染证据 + 休克 = 感染性休克', { size: 14.5, bold: true, anchor: 'middle' }), 5600);
  }

  X.page({
    title: '外科休克图解', sub: '第五章：微循环三期、五类休克、CVP 与血压四格表、补液试验、失血性与感染性休克',
    items: [
      { id: 'micro', name: '微循环三期', short: '微循环三期', group: '机制与判断', ref: '28–29', tourMs: 14000, draw: drawMicro, title: '微循环三期：只出不进 → 只进不出 → 微血栓', cap: '收缩期前括约肌收缩；扩张期前括约肌舒张、后括约肌仍收缩；衰竭期 DIC',
        cards: [['收缩期（代偿期）：只出不进', ['小动脉和**前括约肌收缩**，后括约肌相对开放，保心脑'], C.amber], ['扩张期：只进不出', ['酸性产物、组胺使**前括约肌舒张**，后括约肌仍收缩，血液淤滞、血浆外渗'], C.red], ['衰竭期：不可逆', ['高凝、**微血栓、DIC**，溶酶体破裂，多器官受损'], C.purple]], key: '休克的本质是组织氧供不足、需求增加；特征是产生炎症介质' },
      { id: 'types', name: '五类休克怎么认', short: '五类休克', group: '机制与判断', ref: '28', exam: ['2025.01 配伍'], tourMs: 12500, draw: drawTypes, title: '五类休克：题干一句话对号入座', cap: '低血容量性、感染性、心源性、过敏性、神经性；外科最常见前两类',
        grid: [['类型', '题干', '特征'], [['低血容量性', '车祸脾破裂 70/40，心率 140', '湿冷，CVP 低'], ['感染性', '重症胆管炎，高热寒战 85/55', '感染灶加 SIRS'], ['心源性', '急性心梗 80/50', 'CVP 高'], ['过敏性', '青霉素皮试后', '数分钟内'], ['神经性', '高位脊髓损伤 75/50，心率 50', '低血压而心率不快']]], key: '血压低、心率反而慢，是高位脊髓损伤的神经性休克' },
      { id: 'stage', name: '休克分期与失血量', short: '分期与失血量', group: '机制与判断', ref: '30–31', tourMs: 12500, draw: drawStage, title: '分期与失血量：脉率先变，血压后变', cap: '轻度 <800 ml，中度 800–1600 ml，重度 >1600 ml；收缩压 <90 进入失代偿',
        cards: [['代偿期', ['兴奋烦躁、苍白、四肢冷、心率快、**脉压小**、尿少，血压正常或稍高'], C.amber], ['失代偿期', ['淡漠、发绀、脉细速、收缩压 **<90 mmHg**、少尿或无尿', '瘀斑、消化道出血提示 DIC；进行性呼吸困难、吸氧无效提示 **ARDS**'], C.red]],
        grid: [['', '失血量', '脉搏', '收缩压', '尿量'], [['轻度', '<20%，<800 ml', '<100', '正常或稍高，脉压小', '正常或减少'], ['中度', '20%–40%，800–1600 ml', '100–200', '70–90', '少尿'], ['重度', '>40%，>1600 ml', '细弱或摸不清', '<70 或测不到', '少尿或无尿']]],
        key: '血压正常不等于没休克：先看脉率和脉压', more: '<h3>休克指数</h3><p>脉率 ÷ 收缩压，正常 0.5。第 10 版写在第四十七章 p503：指数 = 1，约失血 800–1000 ml（20%–30%）；指数 &gt;1.5，约失血 1200–2000 ml（30%–50%）。旧版教材的分法是 &gt;1.0–1.5 有休克、&gt;2.0 严重休克，两种都认得即可。</p>' },
      { id: 'mon', name: '休克监测', short: '监测', group: '机制与判断', ref: '30–32', fig: figMon, title: '休克监测：五个一般指标加 CVP、乳酸', cap: '尿量 >30 ml/h 提示好转；CVP 正常 5–10 cmH₂O；乳酸看预后', cards: [
        ['一般监测', ['收缩压 **<90**、脉压 **<20 mmHg** 是休克存在的表现', '尿量 **<25 ml/h** 且比重高：肾仍缺血；**>30 ml/h**：已好转', '血压正常但尿少、比重低：想到**急性肾衰竭**'], C.red],
        ['中心静脉压', ['正常 **5–10 cmH₂O**，反映全身血容量与右心功能的关系', '**<5** 血容量不足；**>15** 心功能不全、静脉过度收缩或肺循环阻力高；**>20** 充血性心衰'], C.blue],
        ['血气与乳酸', ['PaO₂ **<60 mmHg**，吸纯氧无改善：ARDS 先兆', '乳酸持续升高，死亡风险增加'], C.purple],
        ['好转的样子', ['神志清楚、四肢温暖干燥、压甲后很快转红、脉压增大'], C.green]], key: '判断复苏够不够，最实用的是尿量' },
      { id: 'cvp', name: 'CVP 与血压四格表', short: 'CVP×血压', group: '补液决策', ref: '31、34', exam: ['2026.01 简答 5 分'], tourMs: 13500, draw: drawCvp, title: 'CVP 与血压：该补液，还是该强心', cap: '低低充分补，低正适当补，高低强心，高正扩血管，正低做补液试验',
        grid: [['CVP', '血压', '原因', '处理原则'], [['低', '低', '血容量严重不足', '充分补液'], ['低', '正常', '血容量不足', '适当补液'], ['高', '低', '心功能不全或血容量相对过多', '给强心药，纠正酸中毒，舒张血管'], ['高', '正常', '容量血管过度收缩', '舒张血管'], ['正常', '低', '心功能不全或血容量不足', '补液试验']]],
        ans: ['CVP 低、血压低：血容量严重不足 → **充分补液**', 'CVP 低、血压正常：血容量不足 → **适当补液**', 'CVP 高、血压低：心功能不全或血容量相对过多 → **强心、纠正酸中毒、舒张血管**', 'CVP 高、血压正常：容量血管过度收缩 → **舒张血管**', 'CVP 正常、血压低：心功能不全或血容量不足 → **补液试验**（等渗盐水 250 ml，5–10 分钟静注）'], key: 'CVP 低就补，CVP 高不补，CVP 正常做试验' },
      { id: 'test', name: '补液试验', short: '补液试验', group: '补液决策', ref: '34', exam: ['2025.01 简答', '2025.01 单选'], tourMs: 11500, draw: drawTest, title: '补液试验：250 ml 等渗盐水，5–10 分钟静注', cap: '血压升、CVP 不变是容量不足；血压不变、CVP 升 3–5 是心功能不全',
        cards: [['做法', ['等渗盐水 **250 ml**，**5–10 分钟**内静脉注入，看血压和 CVP'], C.blue], ['血容量不足', ['血压升高而 CVP 不变 → 继续补液'], C.green], ['心功能不全', ['血压不变而 CVP 升高 **3–5 cmH₂O**（0.29–0.49 kPa）→ 停止快补，强心'], C.red]], ans: ['用于 CVP 正常而血压低时，鉴别血容量不足和心功能不全', '取等渗盐水 250 ml，5–10 分钟内静脉注入', '血压升高而 CVP 不变，提示血容量不足', '血压不变而 CVP 升高 3–5 cmH₂O，提示心功能不全'], key: '目的只有一个：判断是缺水还是泵不动' },
      { id: 'tx', name: '休克治疗总则', short: '治疗总则', group: '治疗', ref: '32–33', exam: ['押题：简答'], tourMs: 12500, draw: drawTx, title: '休克的治疗：七条编号要点', cap: '紧急处理、扩容、原发病、纠酸、血管活性药、DIC、激素',
        ans: ['紧急治疗：处理原发伤病、止血、制动，保持呼吸道通畅，头躯干抬高 20°–30°、下肢抬高 15°–20°，吸氧、保温', '补充血容量：是关键；晶体液为第一线，可联合胶体、成分输血，争取在第 1 小时内复苏', '积极处理原发病：恢复血容量后及时手术，必要时抗休克与手术同时进行', '纠正酸碱平衡失调：宁酸毋碱，根本是改善灌注', '应用心血管活性药物：多巴胺、去甲肾上腺素、多巴酚丁胺；酚妥拉明、山莨菪碱；强心苷', '治疗 DIC、改善微循环：肝素等', '糖皮质激素：早期、大剂量、不超过 48 小时'], key: '治休克的重点是恢复灌注、给组织供氧，目的是防 MODS', warn: '血管收缩剂不能代替扩容。扩容没完成时可以小剂量、短时间用。' },
      { id: 'hemo', name: '失血性休克', short: '失血性', group: '治疗', ref: '33–34', fig: figHemo, title: '失血性休克：扩容与止血同时抓', cap: '失血超过 20% 即休克；Hb >100 不输，<70 输，70–100 看情况', cards: [
        ['常见来源', ['大血管破裂、**肝脾破裂**、食管胃底静脉曲张破裂'], C.red],
        ['补充血容量', ['快速建立多条静脉通路，先**平衡盐**加人工胶体', '胶体更快恢复血管内容量，维持更久', '用血压结合 CVP 指导'], C.blue],
        ['止血', ['充分补液反应仍差 → 多半还在**活动性出血**', '肝脾破裂、上消化道大出血：边扩容边**紧急手术**'], C.orange],
        ['创伤性休克不一样', ['先扩容、镇痛、固定；危及生命的气胸、连枷胸立即处理', '较复杂手术一般等**血压稳定或初步回升后**再做'], C.purple]], key: '单纯失血：不止血就补不满，边补边手术；创伤性：多数先稳血压再手术' },
      { id: 'septic', name: '感染性休克：暖与冷', short: '暖休克与冷休克', group: '治疗', ref: '34–35', exam: ['经典原题'], tourMs: 12500, draw: drawSeptic, title: '感染性休克：暖休克高排低阻，冷休克低排高阻', cap: '暖休克少见，见于部分革兰氏阳性菌早期；冷休克多见',
        grid: [['', '冷休克（低动力型）', '暖休克（高动力型）'], [['神志', '躁动、淡漠或嗜睡', '清醒'], ['皮肤', '苍白、发绀，花斑，湿冷', '淡红或潮红，温暖干燥'], ['充盈时间', '延长', '1–2 秒'], ['脉搏', '细速', '慢、搏动清楚'], ['脉压', '<30', '>30'], ['尿量', '<25 ml/h', '>30 ml/h']]], key: '暖 = 扩血管 = 高排低阻；冷 = 缩血管 = 低排高阻', warn: '问“暖休克的血流动力学特点”，要答“高排低阻”，不能只答“搏动正常”。' },
      { id: 'bundle', name: '感染性休克的治疗', short: '1 小时集束化', group: '治疗', ref: '35–36', tourMs: 12500, draw: drawBundle, title: '感染性休克：1 小时集束化治疗', cap: '测乳酸、血培养、广谱抗菌药、30 ml/kg 晶体、缩血管药维持 MAP ≥65',
        ans: ['补充血容量：平衡盐为主，配合胶体、血浆或全血，监测 CVP', '控制感染：用抗菌药并**处理原发感染灶**（手术或穿刺引流）', '纠正酸碱失衡：另一通路滴 5% 碳酸氢钠 200 ml，按血气再补', '心血管活性药物：扩容、纠酸后未好转时用', '糖皮质激素：早期、大剂量、≤48 小时', '营养支持，处理 DIC 和重要器官功能障碍'], key: '单靠抗生素不行，必须尽早处理原发病灶' },
      { id: 'sirs', name: 'SIRS 诊断标准', short: 'SIRS', group: '治疗', ref: '34', exam: ['2025.01 简答', '2025.01 名解'], fig: figSirs, title: 'SIRS：四条里占两条', cap: '体温、心率、呼吸、白细胞，≥2 项', cards: [
        ['定义', ['感染、创伤、烧伤、休克等严重打击引起的**失控性全身炎症反应**，持续进展可致 MODS'], C.blue],
        ['四条标准', ['体温 **>38℃ 或 <36℃**', '心率 **>90 次/分**', '呼吸 **>20 次/分**或过度通气，PaCO₂ **<32 mmHg**（4.3 kPa）', '白细胞 **>12×10⁹/L 或 <4×10⁹/L**，或未成熟白细胞 **>10%**'], C.purple],
        ['感染性休克 =', ['SIRS + 细菌学感染证据 + 休克表现，三者同时存在'], C.red]], ans: ['SIRS 指机体对感染、创伤、烧伤、休克等严重打击产生的失控性全身炎症反应', '具备以下 2 项或以上：①体温 >38℃ 或 <36℃；②心率 >90 次/分；③呼吸 >20 次/分或 PaCO₂ <32 mmHg；④白细胞 >12×10⁹/L 或 <4×10⁹/L，或未成熟白细胞 >10%'], key: '38 和 36，90，20 和 32，12 和 4 和 10%' }
    ],
    tableName: '休克数字速查',
    table: X.table(['项目', '数值'], [['收缩压 / 脉压', '<90 / <20 mmHg 提示休克'], ['尿量', '<25 ml/h 未纠正；>30 ml/h 好转'], ['CVP', '正常 5–10；<5 不足；>15 心功能不全；>20 充血性心衰（cmH₂O）'], ['失血量', '轻 <800，中 800–1600，重 >1600 ml'], ['即刻休克', '迅速失血 >20%'], ['输血', 'Hb <70 输；>100 不输；70–100 看情况'], ['补液试验', '250 ml，5–10 min；CVP 升 3–5 是心功能不全'], ['多巴胺', '<10 强心扩内脏血管；>15 μg/(kg·min) 缩血管'], ['感染性休克扩容', '30 ml/kg，MAP ≥65 mmHg'], ['5% NaHCO₃', '200 ml 起'], ['激素', '≤48 小时']]) + '<h3>体位</h3><p>头和躯干抬高 20°–30°，下肢抬高 15°–20°。</p>',
    quiz: [
      { id: 'micro', q: '微循环“只出不进”见于休克的', o: ['收缩期', '扩张期', '衰竭期', 'DIC 期'], a: 0, why: '前括约肌收缩、后括约肌相对开放。扩张期是“只进不出”。' },
      { id: 'types', q: '高位脊髓损伤，血压 75/50 mmHg，心率 50 次/分，属于', o: ['心源性休克', '失血性休克', '神经性休克', '过敏性休克'], a: 2, why: '交感张力丧失，血管扩张，心率不快。2025.01 配伍题。' },
      { id: 'types', q: '外科最常见的两类休克是', o: ['心源性和神经性', '低血容量性和感染性', '过敏性和感染性', '低血容量性和心源性'], a: 1, why: '第 10 版 p28 原文。' },
      { id: 'stage', q: '休克代偿期的表现不包括', o: ['脉压减小', '心率加快', '收缩压低于 70 mmHg', '精神紧张、烦躁'], a: 2, why: '收缩压 <70 属重度失代偿。代偿期血压正常或稍高。' },
      { id: 'stage', q: '成人脾破裂，表情淡漠，脉搏 120 次/分，血压 80/60，估计失血量', o: ['<400 ml', '400–800 ml', '800–1600 ml', '>2000 ml'], a: 2, why: '收缩压 70–90、脉搏 100–200 为中度，失血 20%–40%。' },
      { id: 'mon', q: '抗休克治疗中，提示休克好转的尿量是维持在', o: ['15 ml/h 以上', '20 ml/h 以上', '30 ml/h 以上', '100 ml/h 以上'], a: 2, why: '第 10 版 p31：维持在 30 ml/h 以上则休克已好转。' },
      { id: 'mon', q: 'CVP 22 cmH₂O 提示', o: ['血容量不足', '正常', '充血性心力衰竭', '感染性休克早期'], a: 2, why: '>15 提示心功能不全或静脉过度收缩，>20 为充血性心衰。' },
      { id: 'cvp', q: 'CVP 低、血压正常，处理原则是', o: ['充分补液', '适当补液', '强心', '舒张血管'], a: 1, why: '血容量不足但尚能代偿，适当补液。' },
      { id: 'cvp', q: 'CVP 18 cmH₂O、血压 80/50 mmHg，处理错误的是', o: ['给强心药', '纠正酸中毒', '快速大量补液', '舒张血管'], a: 2, why: '心功能不全或血容量相对过多，再快补会加重心衰。' },
      { id: 'test', q: '补液试验的正确做法是', o: ['5% 葡萄糖 500 ml 半小时滴完', '等渗盐水 250 ml 于 5–10 分钟静脉注入', '20% 甘露醇 250 ml 快滴', '等渗盐水 1000 ml 于 5 分钟静注'], a: 1, why: '第 10 版 p34 表 5-2 注。' },
      { id: 'test', q: '补液试验后血压不变，CVP 升高 4 cmH₂O，提示', o: ['血容量不足', '心功能不全', '血管过度收缩', '感染未控制'], a: 1, why: 'CVP 升高 3–5 而血压不升，说明心脏泵不动。' },
      { id: 'tx', q: '关于休克时纠正酸中毒，正确的是', o: ['一律早期大量补碱', '宁碱毋酸', '宁酸毋碱，根本是改善灌注', '不需处理'], a: 2, why: '酸性环境有利于氧释放，且补碱要以通气良好为前提。' },
      { id: 'hemo', q: '失血性休克，血红蛋白 110 g/L，出血已止，应', o: ['立即输全血', '输浓缩红细胞', '不必输血，继续晶胶体扩容', '输血浆'], a: 2, why: '>100 g/L 不必输血；<70 可输浓缩红细胞。' },
      { id: 'hemo', q: '肝脾破裂致失血性休克，充分补液后血压仍不稳，应', o: ['继续观察', '加大升压药', '抗休克同时紧急手术止血', '先纠正酸中毒再手术'], a: 2, why: '对充分补液反应差，说明仍有活动性出血。' },
      { id: 'septic', q: '暖休克的血流动力学特点是', o: ['低排高阻', '高排低阻', '低排低阻', '高排高阻'], a: 1, why: '外周血管扩张、阻力低，心排血量正常或增高。' },
      { id: 'septic', q: '冷休克的表现是', o: ['皮肤潮红温暖', '脉压 >30 mmHg', '尿量 >30 ml/h', '皮肤湿冷、花斑样发绀'], a: 3, why: '其余三项是暖休克的表现。' },
      { id: 'bundle', q: '感染性休克用抗菌药之前应先', o: ['等药敏结果', '抽血培养', '用足激素', '纠正贫血'], a: 1, why: '1 小时集束化：测乳酸 → 血培养 → 广谱抗菌药 → 扩容 → 缩血管药。' },
      { id: 'sirs', q: '下列不符合 SIRS 标准的是', o: ['体温 35.8℃', '心率 86 次/分', '呼吸 24 次/分', '白细胞 3.2×10⁹/L'], a: 1, why: '心率须 >90 次/分。' }
    ]
  });
})();
