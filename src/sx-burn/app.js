/* 创伤与烧伤图解：按人卫《外科学》第 10 版第九章（p64–71）、第十章（p72–85）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr, both = A.both;
  var RED = 'var(--lesion)';

  /* ---------- 九分法（可点选） ---------- */
  function drawNine(g, q) {
    S('rect', { x: 20, y: 52, width: 400, height: 474, rx: 14, class: 'pc' }, g);
    var big = K.text(g, 220, 508, '', { size: 22, bold: true, anchor: 'middle', color: C.red });
    var P = A.burnPick(g, { x1: 124, x2: 316, y: 76, s: 1.12, onChange: function (t) { if (big) big.textContent = '合计 ' + t + '%'; } });
    var DEMO = [['fhead', 'bhead', 'fface', 'fneck', 'bneck'], both('f', ['uarm', 'farm', 'hand']).concat(both('b', ['uarm', 'farm', 'hand'])), ['ftrunk', 'btrunk', 'fperi'], both('b', ['butt', 'thigh', 'leg', 'foot']).concat(both('f', ['thigh', 'leg', 'foot'])), ['btrunk'].concat(both('b', ['butt', 'thigh', 'leg']))], NM = ['头面颈 1×9', '双上肢 2×9', '躯干加会阴 3×9', '双下肢含臀 5×9+1', '2026.01 真题'], cap = K.text(g, 220, 482, '', { size: 14.5, bold: true, anchor: 'middle' }), last = -1;
    var gr = K.grid(g, { x: 434, y: 54, cols: [112, 298, 96], rh: 58, hh: 32, size: 14, head: ['部位', '拆开', '合计'], rows: [['头面颈', '发部 3 + 面部 3 + 颈部 3', '9%'], ['双上肢', '双手 5 + 双前臂 6 + 双上臂 7', '18%'], ['躯干、会阴', '前 13 + 后 13 + 会阴 1', '27%'], ['双下肢、臀', '双臀 5 + 双大腿 21 + 双小腿 13 + 双足 7（女：臀 6、足 6）', '46%']], boldCell: function (r, c) { return c === 2; }, color: function (r, c) { return c === 2 ? C.amber : null; } });
    q.show(gr.g, 200);
    var r = X.stack(g, q, { x: 434, y: 330, w: 506, h: 196, t0: 5200, step: 1400, cards: [['口诀', ['三三三，五六七，**十三十三会阴一**，五（臀）七（足）十三（小腿）二十一（大腿）'], C.amber], ['2026.01 真题', ['后背 13 + 双臀 5 + 双大腿后面 10.5 + 双小腿后面 6.5 = **35%**', '四肢只伤一面，按该部位的**一半**算'], C.red]] });
    if (Sh.mode !== 'shot') { Sh.addCtrlLabel('点人形的部位来累加：'); ['男', '女'].forEach(function (s, i) { Sh.addControl(s).addEventListener('click', function () { P.user = true; P.setSex(i ? 'f' : 'm'); }); }); Sh.addControl('清空').addEventListener('click', function () { P.user = true; P.set([]); cap.textContent = '点选部位'; }); }
    q.tick = function (t) { if (P.user) { if (cap.textContent.indexOf('×9') > 0 || cap.textContent.indexOf('真题') > 0) cap.textContent = '你选的面积'; return; } var k = Math.min(4, Math.floor(t / 1700)); if (k === last) return; last = k; P.set(DEMO[k]); cap.textContent = NM[k]; gr.hlRow(k < 4 ? k : -1); };
  }
  function figChild(F, q) {
    // 大人与小孩头身比例
    K.person(F, 128, 60, .98, {}); var G = S('g', null, F), P = K.person(G, 296, 178, .62, {}); S('circle', { cx: 296, cy: 192, r: 28, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.3 }, G); S('path', { d: 'M268,190 C266,164 284,160 296,160 C308,160 326,164 324,190 C316,176 276,176 268,190 Z', fill: 'url(#g-hair)' }, G); S('circle', { cx: 286, cy: 194, r: 2, fill: '#3b2c22' }, G); S('circle', { cx: 306, cy: 194, r: 2, fill: '#3b2c22' }, G);
    K.text(F, 128, 420, '成人', { size: 15, bold: true, anchor: 'middle' }); K.text(F, 296, 420, '小儿：头大腿短', { size: 15, bold: true, anchor: 'middle' });
    q.show(X.tag(F, 318, 178, 336, 128, '9 +（12 − 年龄）', { color: C.red, size: 14, anchor: 'end' }), 1200); q.show(X.tag(F, 310, 340, 392, 446, '46 −（12 − 年龄）', { color: C.blue, size: 14, anchor: 'end' }), 2400);
  }

  /* ---------- 三度四分法 ---------- */
  function drawDepth(g, q) {
    var D = [['Ⅰ度', C.amber, 12, '红斑，烧灼感'], ['浅Ⅱ度', C.orange, 34, '大水疱，剧痛，基底红润'], ['深Ⅱ度', C.red, 62, '小水疱，痛觉迟钝，红白相间'], ['Ⅲ度', C.purple, 118, '焦痂如皮革，无痛，栓塞血管网']], y0 = 128;
    D.forEach(function (d, i) {
      var x = 20 + i * 233, G = S('g', null, g); A.skin(G, x, y0, 218, { h: 170, hairs: [.2, .8] }); K.text(G, x + 109, 80, d[0], { size: 20, bold: true, anchor: 'middle', color: d[1] });
      var L = S('g', null, G), dep = S('rect', { x: x, y: y0, width: 218, height: 0, fill: i === 3 ? '#2a1712' : RED, 'fill-opacity': i === 3 ? .78 : .5 }, L);
      if (i === 1) S('path', { d: 'M' + (x + 34) + ',' + (y0 + 14) + ' C' + (x + 40) + ',' + (y0 - 38) + ' ' + (x + 178) + ',' + (y0 - 38) + ' ' + (x + 184) + ',' + (y0 + 14) + ' Z', fill: '#f0d98a', 'fill-opacity': .85, stroke: '#c9a13b', 'stroke-width': 1.6 }, L);
      if (i === 2) [[50, 13], [106, 15], [160, 12]].forEach(function (b) { S('path', { d: 'M' + (x + b[0] - b[1]) + ',' + (y0 + 12) + ' C' + (x + b[0] - b[1]) + ',' + (y0 - 12) + ' ' + (x + b[0] + b[1]) + ',' + (y0 - 12) + ' ' + (x + b[0] + b[1]) + ',' + (y0 + 12) + ' Z', fill: '#f0d98a', 'fill-opacity': .85, stroke: '#c9a13b' }, L); });
      if (i === 3) S('path', { d: 'M' + (x + 40) + ',' + (y0 + 90) + ' C' + (x + 80) + ',' + (y0 + 60) + ' ' + (x + 120) + ',' + (y0 + 64) + ' ' + (x + 180) + ',' + (y0 + 30) + ' M' + (x + 90) + ',' + (y0 + 66) + ' L' + (x + 82) + ',' + (y0 + 26) + ' M' + (x + 128) + ',' + (y0 + 60) + ' L' + (x + 150) + ',' + (y0 + 88), fill: 'none', stroke: '#c0303a', 'stroke-width': 3.4 }, L);
      K.text(G, x + 109, y0 + 194, d[3], { size: 13.5, bold: true, anchor: 'middle' }); q.show(G, 100); L.setAttribute('opacity', 0); q.show(L, 700 + i * 1500); D[i].dep = dep;
    });
    var gr = K.grid(g, { x: 20, y: 336, cols: [84, 209, 209, 209, 209], rh: 38, hh: 28, size: 13.5, head: ['', 'Ⅰ度', '浅Ⅱ度', '深Ⅱ度', 'Ⅲ度'], hcolor: function (i) { return [null, C.amber, C.orange, C.red, C.purple][i]; }, rows: [['伤到', '表皮浅层，生发层健在', '生发层、真皮乳头层', '真皮网状层', '皮肤全层，可达肌肉骨骼'], ['愈合', '3 天左右脱屑', '10 天至 2 周', '3–4 周', '小于 3 cm 才能自愈，多需植皮'], ['瘢痕', '无', '无，可有色素改变', '明显瘢痕', '瘢痕挛缩'], ['面积', '不计入', '计入', '计入', '计入']], boldCell: function (r, c) { return r === 1 || r === 3 && c === 1; }, color: function (r, c) { return r === 3 && c === 1 ? C.acc : null; } });
    q.show(gr.g, 1200); [0, 1, 2, 3].forEach(function (i) { q.at(900 + i * 1500, function () { gr.hlCol(i + 1); }); }); q.at(7200, function () { gr.hlCol(-1); });
    q.tick = function (t) { D.forEach(function (d, i) { d.dep.setAttribute('height', (d[2] * pr(t, 700 + i * 1500, 1700 + i * 1500)).toFixed(1)); }); };
  }

  /* ---------- 补液计算器 ---------- */
  function drawFluid(g, q) {
    var st = { kg: 60, area: 40, user: false }, L = {}; S('rect', { x: 20, y: 52, width: 520, height: 474, rx: 14, class: 'pc' }, g);
    L.in = K.text(g, 40, 84, '', { size: 17, bold: true }); L.f1 = K.text(g, 40, 112, '', { size: 14.5 });
    var X0 = 80, W = 430, Y0 = 330, H = 170; S('line', { x1: X0, x2: X0 + W, y1: Y0, y2: Y0, stroke: 'var(--mut)', 'stroke-width': 1.4 }, g); [0, 8, 24].forEach(function (h) { var xx = X0 + W * h / 24; S('line', { x1: xx, x2: xx, y1: Y0, y2: Y0 + 6, stroke: 'var(--mut)' }, g); T(g, xx, Y0 + 22, h === 0 ? '受伤时' : h + ' h', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' }); });
    var a = S('rect', { fill: K.mix(C.red, 55), stroke: C.red }, g), b = S('rect', { fill: K.mix(C.orange, 50), stroke: C.orange }, g), w = S('rect', { fill: K.mix(C.blue, 45), stroke: C.blue }, g); L.a = K.text(g, X0 + W / 6, 0, '', { size: 15, bold: true, anchor: 'middle' }); L.b = K.text(g, X0 + W * 2 / 3, 0, '', { size: 15, bold: true, anchor: 'middle' }); L.w = K.text(g, X0 + W / 2, 0, '', { size: 13, anchor: 'middle' });
    K.text(g, X0 - 10, 176, '速度', { size: 12.5, anchor: 'end', cls: 't-mut' });
    var R = [['第 1 个 24 h 总量', C.acc], ['其中前 8 h 补失液量', C.red], ['晶体 : 胶体', C.purple], ['第 2 个 24 h', C.blue]].map(function (r, i) { var y = 372 + i * 38; K.text(g, 40, y + 20, r[0], { size: 14.5 }); return K.text(g, 520, y + 20, '', { size: 17, bold: true, anchor: 'end', color: r[1] }); });
    function show() {
      var loss = st.kg * st.area * 1.5, half = loss / 2, rate = half / 8, k = H / Math.max(rate * 1.18, 1), bh = Math.min(30, 2000 / 24 * k), h1 = rate * k * .78, h2 = half / 16 * k * .78;
      L.in.textContent = '体重 ' + st.kg + ' kg，Ⅱ、Ⅲ度面积 ' + st.area + '%'; L.f1.textContent = '失液量 = ' + st.kg + ' × ' + st.area + ' × 1.5 = ' + Math.round(loss) + ' ml';
      w.setAttribute('x', X0); w.setAttribute('width', W); w.setAttribute('y', Y0 - bh); w.setAttribute('height', bh); a.setAttribute('x', X0); a.setAttribute('width', W / 3); a.setAttribute('y', Y0 - bh - h1); a.setAttribute('height', h1); b.setAttribute('x', X0 + W / 3); b.setAttribute('width', W * 2 / 3); b.setAttribute('y', Y0 - bh - h2); b.setAttribute('height', h2);
      L.w.setAttribute('y', Y0 - bh / 2 + 5); L.w.textContent = '基础水分 2000 ml，24 小时匀着输'; L.a.setAttribute('y', Y0 - bh - h1 / 2 + 5); L.a.textContent = '前 8 h：' + Math.round(half); L.b.setAttribute('y', Y0 - bh - h2 / 2 + 5); L.b.textContent = '后 16 h：' + Math.round(half);
      R[0].textContent = Math.round(loss) + ' + 2000 = ' + Math.round(loss + 2000) + ' ml'; R[1].textContent = Math.round(half) + ' ml'; R[2].textContent = Math.round(loss * 2 / 3) + ' : ' + Math.round(loss / 3) + ' ml'; R[3].textContent = Math.round(half) + ' + 2000 = ' + Math.round(half + 2000) + ' ml';
    }
    show();
    X.stack(g, q, { x: 554, y: 52, w: 386, h: 474, t0: 700, step: 1300, cards: [
      ['成人公式（第三军医大学）', ['第 1 个 24 h：体重 × Ⅱ、Ⅲ度面积 × **1.5 ml**（平衡盐 1、胶体 0.5）+ 基础水分 **2000 ml**', '**前 8 h 补失液量的一半**，后 16 h 补另一半'], C.red],
      ['第 2 个 24 h', ['平衡盐和胶体减半、匀着输，基础水分仍 2000 ml'], C.blue],
      ['小儿', ['2 岁以下 ×**2**，2 岁以上 ×**1.75**；晶体、胶体 1 : 1', '基础量：第一个 10 kg 100 ml/kg，第二个 10 kg 50，之后 20'], C.purple],
      ['看尿量调速度', ['成人 **0.5–1.0** ml/(kg·h)，小儿 **1.0–1.5** ml/(kg·h)', '每 1–2 小时评估，按 10%–20% 加减'], C.green]] });
    if (Sh.mode !== 'shot') [['体重', 'kg', 30, 100, 1], ['面积', 'area', 5, 95, 1]].forEach(function (d) { Sh.addCtrlLabel(d[0]); var e = Sh.E('input', { type: 'range', min: d[2], max: d[3], step: d[4], value: st[d[1]], 'aria-label': d[0] }, Sh.ui.extra); e.addEventListener('input', function () { st.user = true; st[d[1]] = +e.value; show(); }); });
    var last = -1, EX = [[60, 40], [60, 24], [70, 50], [50, 30]]; q.tick = function (t) { if (st.user) return; var k = Math.floor(t / 3000) % EX.length; if (k === last) return; last = k; st.kg = EX[k][0]; st.area = EX[k][1]; show(); };
  }
  function drawPhase(g, q) {
    var ch = K.chart(g, { x: 60, y: 96, w: 860, h: 170, x0: 0, x1: 40, y0: 0, y1: 10, noY: true, xticks: [[0, '受伤'], [3, '2–3 h'], [7, '6–8 h'], [12, '48 h'], [17, '7 天'], [22, '14 天'], [31, '3–4 周']], bands: [{ from: 0, to: 12, color: C.red, label: '体液渗出与回吸收期' }, { from: 12, to: 24, color: C.amber, label: '急性感染期' }, { from: 24, to: 32, color: C.green, label: '创面修复期' }, { from: 32, to: 40, color: C.blue, label: '康复期' }], series: [{ pts: [[0, .4], [3, 6.2], [7, 9.2], [10, 5], [12, 2.6], [15, .8], [18, .3]], color: C.red, width: 3.6, fill: .15 }, { pts: [[8, .3], [14, 2.6], [17, 6.6], [20, 7.4], [22, 6.4], [27, 2.4], [33, .6]], color: C.amber, width: 3.6 }] });
    q.show(K.legend(g, 70, 308, [[C.red, '体液渗出'], [C.amber, '感染风险']], { size: 13.5 }), 300);
    X.row(g, q, { x: 20, y: 328, w: 920, h: 198, fill: true, t0: 1000, step: 1500, cards: [['渗出期', ['渗出 **2–3 小时最急剧，6–8 小时达高峰**，持续 24–48 小时', '主要矛盾：**低血容量性休克**，及时补液'], C.red], ['急性感染期', ['**7–14 天**是早期感染高发期', '感染是烧伤**最常见的并发症和主要死因**', '尽早切痂，封闭创面'], C.amber], ['修复期', ['浅Ⅱ、深Ⅱ度多能自愈', '**Ⅲ度和严重感染的深Ⅱ度**要植皮'], C.green], ['康复期', ['伤后早期就开始康复', '瘢痕、挛缩、心理'], C.blue]] });
    q.tick = function (t) { ch.to(40 * pr(t, 300, 6500)); };
  }
  function drawFirst(g, q) {
    var D = [['脱', '迅速脱离热源，脱掉或剪开热液浸湿的衣物', '👕', C.red], ['冲', '立即冷疗：流动冷水冲或泡 0.5–1 小时以上，到不剧痛', '🚿', C.blue], ['查', '看气道、大出血、气胸、中毒，再估面积深度', '🔍', C.purple], ['盖', '干净敷料或被单包好创面', '🩹', C.green], ['送', '建静脉通道补液；没条件口服含盐饮料；大面积送专科', '🚑', C.orange]];
    D.forEach(function (d, i) { var x = 20 + i * 186, G = S('g', null, g); S('rect', { x: x, y: 60, width: 176, height: 206, rx: 14, fill: K.mix(d[3], 8), stroke: K.mix(d[3], 55), 'stroke-width': 1.5 }, G); K.icon(G, x + 128, 100, d[2], 34); K.text(G, x + 16, 112, d[0], { size: 34, bold: true, color: d[3] }); X.rich(G, x + 14, 152, d[1], { size: 14.5, width: 150, lh: 22 }); q.show(G, 300 + i * 1100); if (i) q.show(K.arrow(g, x - 11, 164, x + 1, 164, { color: C.mut, w: 3, hl: 8 }), 300 + i * 1100); });
    X.row(g, q, { x: 20, y: 282, w: 920, h: 244, fill: true, t0: 6000, step: 1100, cards: [['不能做的事（常考错误选项）', ['涂**龙胆紫、红药水、酱油、牙膏**：掩盖创面深度，增加感染', '着火时**奔跑、呼喊**：助燃，加重吸入性损伤', '强行剥下粘住的衣物', '单纯大量喝白开水：可致水中毒'], C.red], ['冷疗的好处', ['阻止热力继续加深创面', '减轻疼痛，减少渗出和水肿', '越早越好，是伤后即刻**最重要的救护措施**'], C.blue], ['水疱怎么处理', ['完整水疱：抽液，**保留疱皮**', '已污染、破碎的疱皮清除', '常规注射破伤风抗毒素'], C.green]] });
  }
  function figInhal(F, q) {
    var P = K.person(F, 130, 40, 1.12, {}), m = [P.mark('mouth', 'ring', { r: 12, color: C.red }), P.mark('neck', 'ring', { r: 9, color: C.red })], sm = [], i; for (i = 0; i < 10; i++) sm.push(S('circle', { r: 5 + i % 4 * 2, fill: '#7a8288', opacity: 0 }, F));
    q.seq(m, 600, 400); var L = ['密闭空间火灾', '面颈部深度烧伤、鼻毛烧焦', '声音嘶哑、刺激性咳嗽', '咳炭末痰、呼吸困难']; L.forEach(function (s, k) { var y = 84 + k * 66, G = S('g', null, F); S('rect', { x: 226, y: y, width: 182, height: 52, rx: 10, fill: K.mix(C.red, 9), stroke: K.mix(C.red, 45) }, G); X.rich(G, 238, y + (X.lines(s, 160, 14).length > 1 ? 22 : 32), s, { size: 14, width: 160, lh: 20, bold: true }); q.show(G, 900 + k * 800); });
    q.show(K.text(F, 210, 446, '尽早气管插管或切开', { size: 16.5, bold: true, anchor: 'middle', color: C.acc }), 4600);
    q.tick = function (t) { sm.forEach(function (c, k) { var u = (t / 3400 + k / 10) % 1; c.setAttribute('cx', 130 + Math.sin(k * 2 + t / 600) * (10 + 26 * u) + (k % 2 ? 26 : -26) * u); c.setAttribute('cy', 94 - 66 * u); c.setAttribute('opacity', (.5 * Math.min(1, Math.min(u, 1 - u) * 6)).toFixed(2)); }); };
  }
  function drawWound(g, q) {
    X.stack(g, q, { x: 20, y: 54, w: 452, h: 472, t0: 300, step: 1300, cards: [['治疗原则（答题六条）', ['迅速终止损伤，**保持呼吸道通畅**，冷疗', '及时抗应激、抗炎，**液体复苏**抗休克', '**尽快修复创面**', '防治创面和全身感染，合理用抗感染药', '维持内环境和脏器功能，加强营养', '重视形态、功能和心理康复'], C.red], ['焦痂切开减张', ['环形、缩窄性焦痂或痂下张力高：**及时切开减张**，防肢体坏死、呼吸受限'], C.orange]] });
    X.stack(g, q, { x: 488, y: 54, w: 452, h: 472, t0: 2900, step: 1200, cards: [['创面怎么处理', ['浅度（Ⅰ、浅Ⅱ、深Ⅱ）：早期**包扎**', '会阴等不便包扎：半暴露或暴露', 'Ⅲ度：涂**碘酊后暴露**，等手术'], C.blue], ['什么时候切痂植皮', ['深度烧伤 10%–30%、血流动力学稳：尽早一次切（削）痂', '50%–80%：休克期或平稳度过后', '>80%：平稳度过休克期后尽早'], C.green], ['抗生素', ['小面积浅度**一般不全身用**；大面积深度早期也不建议预防性全身用', '大面积溶痂、围手术期、怀疑感染时用'], C.purple], ['消化道应激性溃疡', ['补足血容量，用抑酸药预防；黑便、不明贫血要想到'], C.amber]] });
  }
  function drawTriage(g, q) {
    var D = [['红', '第一优先', '危重但能救活：气道阻塞、活动性大出血、休克、昏迷', 'var(--lesion)'], ['黄', '第二优先', '重伤但暂时稳定：无意识障碍的头伤、无呼吸衰竭的胸伤、脊柱伤（颈椎除外）', '#e0b030'], ['绿', '第三优先', '能自己走：软组织挫伤、轻度烧伤', '#3fa66a'], ['黑', '第四优先', '死亡或濒死：呼吸心跳停止超过 12 分钟未施救', '#5b6670']];
    D.forEach(function (d, i) { var x = 20 + i * 233, G = S('g', null, g); S('rect', { x: x, y: 56, width: 221, height: 148, rx: 12, fill: K.mix(d[3], 14), stroke: d[3], 'stroke-width': 2 }, G); S('rect', { x: x, y: 56, width: 50, height: 148, rx: 12, fill: d[3] }, G); var t = K.text(G, x + 25, 140, d[0], { size: 27, bold: true, anchor: 'middle' }); t.style.fill = '#fff'; K.text(G, x + 62, 84, d[1], { size: 15.5, bold: true }); X.rich(G, x + 62, 110, d[2], { size: 13, width: 152, lh: 19 }); q.show(G, 200 + i * 800); });
    var E = [['A', '气道', '清除异物、抬下颌、插管；**保护颈椎**'], ['B', '呼吸', '张力性气胸**先穿刺减压**；开放性先封闭'], ['C', '循环', '止血；至少两条大口径静脉通路，先 1–2 L 晶体'], ['D', '神经', '意识（GCS）、瞳孔'], ['E', '暴露', '脱衣全面检查，注意保温']];
    K.text(g, 20, 234, '初次评估 ABCDE：2–5 分钟内完成，边查边救', { size: 16, bold: true, color: C.acc });
    E.forEach(function (e, i) { var y = 246 + i * 57, G = S('g', null, g), c = [C.red, C.orange, C.pink, C.purple, C.blue][i]; S('rect', { x: 20, y: y, width: 540, height: 50, rx: 10, fill: K.mix(c, 9), stroke: K.mix(c, 50) }, G); K.text(G, 40, y + 35, e[0], { size: 27, bold: true, color: c }); K.text(G, 78, y + 32, e[1], { size: 16, bold: true }); X.rich(G, 132, y + 32, e[2], { size: 14, width: 420 }); q.show(G, 3400 + i * 800); });
    X.stack(g, q, { x: 574, y: 246, w: 366, h: 280, t0: 7000, step: 900, cards: [['二次评估', ['病史按 **AMPLE**：过敏、用药、既往史、上一餐、受伤经过', '查体按 **CRASHPLAN**'], C.green], ['别忽视安静的人', ['批量伤员中**异常安静**的，可能已窒息、休克或昏迷'], C.red], ['检查别耽误抢救', ['严重创伤先稳定生命体征，再做 CT'], C.amber]] });
  }
  function figDeb(F, q) {
    var sk = A.skin(F, 20, 44, 380, { h: 190, hairs: [.1, .9] }); S('path', { d: 'M150,44 L172,96 L150,130 L188,170 L230,150 L244,110 L232,84 L262,44 Z', fill: 'var(--pan)', stroke: RED, 'stroke-width': 3 }, F); [[176, 84], [214, 112], [190, 142], [226, 72]].forEach(function (p) { S('path', { d: Sh.smooth([[p[0] - 6, p[1]], [p[0], p[1] - 5], [p[0] + 6, p[1] + 1], [p[0], p[1] + 5]], true), fill: 'url(#g-hair)' }, F); });
    var cut = S('path', { d: 'M138,44 L158,98 L138,130 L186,184 L242,160 L258,112 L246,86 L274,44', fill: 'none', stroke: C.green, 'stroke-width': 3, 'stroke-dasharray': '8 5' }, F); q.show(cut, 900); q.show(K.text(F, 210, 262, '切除创缘皮肤 1–2 mm 和失活组织', { size: 15, bold: true, anchor: 'middle', color: C.green }), 1200);
    var L = [['伤后 6–8 小时内清创', '一般可一期缝合、一期愈合', C.green], ['污染重、时间长', '延期缝合', C.amber], ['火器伤', '清创后不一期缝合，引流 3–5 天再延期缝合', C.red]]; L.forEach(function (l, i) { var y = 282 + i * 60, G = S('g', null, F); S('rect', { x: 20, y: y, width: 380, height: 52, rx: 10, fill: K.mix(l[2], 10), stroke: K.mix(l[2], 55) }, G); K.text(G, 34, y + 22, l[0], { size: 15.5, bold: true, color: l[2] }); K.text(G, 34, y + 42, l[1], { size: 13.5 }); q.show(G, 2400 + i * 1000); });
  }

  X.page({
    title: '创伤与烧伤图解', sub: '第九、十章：可点选的九分法体表图、三度四分法、补液计算器、现场急救、检伤分类与清创',
    items: [
      { id: 'nine', name: '烧伤面积：九分法', short: '九分法', group: '烧伤判断', ref: '72–73', exam: ['2026.01 计算', '2025.01 单选'], tourMs: 12500, draw: drawNine, title: '中国九分法：点一下部位，面积自动加', cap: '头面颈 9，双上肢 18，躯干会阴 27，双下肢含臀 46',
        grid: [['部位', '拆分', '合计'], [['头面颈', '发部 3、面部 3、颈部 3', '9'], ['双上肢', '双手 5、双前臂 6、双上臂 7', '18'], ['躯干', '前 13、后 13、会阴 1', '27'], ['双下肢', '双臀 5（女 6）、双大腿 21、双小腿 13、双足 7（女 6）', '46']]],
        cards: [['口诀', ['三三三，五六七，**十三十三会阴一**，五七十三二十一'], C.amber], ['真题怎么算', ['2026.01：后背 13 + 双臀 5 + 双大腿后 10.5 + 双小腿后 6.5 = **35%**', '2025.01：成年女性双臀、大腿、小腿、双足 = 6 + 21 + 13 + 6 = **46%**'], C.red]], key: '四肢只伤一面按一半算；Ⅰ度不计入面积', warn: '2026.01 那道题题干疑似把“双臀”印成“双臂”，怎么算都对不上。遇到这种题 30 秒选最接近的，先往下做。' },
      { id: 'child', name: '小儿面积与手掌法', short: '小儿与手掌法', group: '烧伤判断', ref: '72–73', fig: figChild, title: '小儿：头大腿短，要换算', cap: '头面颈 9+(12−年龄)，双下肢 46−(12−年龄)；一个掌面 1%', cards: [
        ['小儿公式', ['头面颈 = [**9 +（12 − 年龄）**]%', '双下肢（含臀）= [**46 −（12 − 年龄）**]%', '例：4 岁，头面颈 17%，双下肢 38%'], C.red],
        ['手掌法', ['本人**五指并拢，一个掌面 = 1%**，大人小孩都适用'], C.blue],
        ['一整只手', ['掌面 + 掌背 + 指缝 = **2.5%**；两只手 5%'], C.amber]], key: '问“成人右手占多少”选 2.5%；问“一个手掌面”选 1%' },
      { id: 'depth', name: '烧伤深度：三度四分法', short: '三度四分法', group: '烧伤判断', ref: '73–75', exam: ['历年高频简答'], tourMs: 11500, draw: drawDepth, title: '三度四分法：越深越不痛', cap: 'Ⅰ度红斑，浅Ⅱ大水疱剧痛，深Ⅱ小水疱迟钝，Ⅲ度焦痂无痛',
        grid: [['', 'Ⅰ度', '浅Ⅱ度', '深Ⅱ度', 'Ⅲ度'], [['层次', '表皮浅层', '生发层、乳头层', '网状层', '全层'], ['表现', '红斑、烧灼感', '**大水疱、剧痛**、基底红润', '**小水疱、痛觉迟钝**、红白相间', '**焦痂、无痛**、树枝状栓塞血管'], ['愈合', '3 天左右', '10 天–2 周', '3–4 周', '需植皮'], ['瘢痕', '无', '无', '明显', '有']]], key: '浅Ⅱ靠生发层长，深Ⅱ靠残存的皮肤附件长，Ⅲ度全没了只能植皮', warn: '深度会随时间加深，伤后 72 小时左右要重新评估。', diff: '真题笔记写Ⅰ度 3–7 天愈合，第 10 版 p74 是“3 天左右脱屑愈合”。' },
      { id: 'phase', name: '烧伤的四个临床期', short: '临床分期', group: '烧伤判断', ref: '75–76', tourMs: 11500, draw: drawPhase, title: '四个期：先防休克，再防感染', cap: '渗出 6–8 小时达高峰；7–14 天感染高发',
        cards: [['体液渗出与回吸收期', ['伤后 **2–3 小时最急剧，6–8 小时达高峰**，持续 24–48 小时；易**低血容量性休克**'], C.red], ['急性感染期', ['**7–14 天**高发；感染是最常见并发症和最主要死因'], C.amber], ['创面修复期 / 康复期', ['Ⅲ度和感染的深Ⅱ度要植皮；早期就开始康复'], C.green]], key: '48 小时内死于休克，之后死于感染', warn: '早期烦躁不安，首先想到血容量不足，不是疼痛（2025.01 单选）。' },
      { id: 'fluid', name: '烧伤补液计算', short: '补液计算器', group: '烧伤治疗', ref: '77–78', exam: ['2026.01 计算', '押题：病例'], tourMs: 13000, draw: drawFluid, title: '补液：体重 × 面积 × 1.5 + 2000，前 8 小时给一半', cap: '成人 1.5，小儿 2 岁以下 2.0、2 岁以上 1.75；看尿量调',
        cards: [['成人', ['第 1 个 24 h：体重 × Ⅱ、Ⅲ度面积 × **1.5** + **2000 ml**；晶体 : 胶体 = 2 : 1', '前 8 h 补失液量一半，后 16 h 另一半', '第 2 个 24 h：失液量减半，基础水分不变'], C.red], ['小儿', ['2 岁以下 ×2，2 岁以上 ×1.75；晶体 : 胶体 = 1 : 1'], C.purple], ['监测', ['尿量：成人 0.5–1.0，小儿 1.0–1.5 ml/(kg·h)；神志、心率、血压、乳酸'], C.green]], key: '例：60 kg、40%：60×40×1.5 = 3600，加 2000 共 5600 ml，前 8 小时补失液量 1800 ml', warn: '“前 8 小时”从**受伤时**算，不是从入院算。面积只算Ⅱ、Ⅲ度。', diff: '背诵包写成人尿量 30–50 ml/h，第 10 版 p78 写 0.5–1.0 ml/(kg·h)，60 kg 就是 30–60 ml/h，两者基本一致。', more: '<p>网页上可以拖动体重和面积，看液体怎样分配。</p>' },
      { id: 'first', name: '现场急救', short: '现场急救', group: '烧伤治疗', ref: '76–77', exam: ['2026.01 单选'], tourMs: 12500, draw: drawFirst, title: '现场急救：脱、冲、查、盖、送', cap: '脱去衣物加冷疗；不涂有色药物', cards: [['五步', ['脱离热源、脱衣 → **冷疗 0.5–1 小时以上** → 查危及生命的伤 → 包盖创面 → 补液转运'], C.blue], ['不能做', ['涂龙胆紫等有色药；奔跑呼喊；强行剥衣；大量喝白水'], C.red]], key: '5 岁男孩热油烫伤：脱去衣物 + 冷疗' },
      { id: 'inhal', name: '吸入性、电与化学烧伤', short: '特殊烧伤', group: '烧伤治疗', ref: '75、82–83', fig: figInhal, title: '三种特殊情况：呛、电、药水', cap: '吸入性损伤保气道；电烧伤防肾衰；化学烧伤冲水 30 分钟', cards: [
        ['吸入性损伤', ['密闭空间火灾：热空气、一氧化碳、毒烟', '**烧伤早期最主要的死因之一**', '必要时纤维支气管镜检查'], C.red],
        ['电烧伤', ['有**入口**（重）和**出口**；体表小、里面深', '急救先**断电**，心跳停了立即按压', '大量肌红蛋白 → **急性肾衰竭**：多补液、碱化尿液、利尿', '焦痂和深筋膜切开减张；备止血带防迟发大出血'], C.amber],
        ['化学烧伤', ['脱衣，大量**清水冲洗不少于 30 分钟**；眼睛优先', '能中和的中和，尽早切除坏死组织'], C.blue]], key: '电烧伤补液量要比按体表面积算的多' },
      { id: 'wound', name: '治疗原则与创面处理', short: '治疗原则', group: '烧伤治疗', ref: '76–81', exam: ['历年高频简答'], tourMs: 12500, draw: drawWound, title: '烧伤治疗原则：六条', cap: '终止损伤、抗休克、修复创面、防感染、护脏器、重康复',
        ans: ['迅速终止损伤，确保呼吸道通畅，冷疗', '及时抗应激、抗炎、液体复苏', '尽快修复创面：深度烧伤尽早切（削）痂植皮', '防治创面及全身感染，合理使用抗感染药物', '维持内环境稳定与脏器功能，加强营养与对症治疗', '重视形态、功能与心理的恢复'], cards: [['创面', ['浅度早期包扎；会阴半暴露；Ⅲ度涂碘酊暴露', '**环形焦痂切开减张**'], C.blue], ['抗生素', ['小面积浅度一般不全身用；大面积深度早期也不建议预防性全身用'], C.purple]], key: '创面是最重要的感染源，早切早盖' },
      { id: 'triage', name: '检伤分类与 ABCDE', short: '创伤评估', group: '创伤', ref: '66–69', tourMs: 13000, draw: drawTriage, title: '批量伤员：先分颜色，再按 ABCDE', cap: '红黄绿黑四类；初次评估 2–5 分钟，边查边救',
        cards: [['检伤分类', ['**红**：危重能救；**黄**：重但稳定；**绿**：能走；**黑**：死亡或濒死'], C.red], ['ABCDE', ['气道（护颈椎）、呼吸、循环、神经、暴露'], C.blue], ['止血带', ['用于四肢大出血、加压包扎无效；放在**靠近伤口的最近端**', '每 **1 小时**放松 **1–2 分钟**，一般不超过 **4 小时**，注明时间', '松开前先补足血容量'], C.amber]], key: '张力性气胸、气道梗阻、大出血这三样，先处理再检查' },
      { id: 'deb', name: '伤口处理与清创', short: '清创', group: '创伤', ref: '69–71', fig: figDeb, title: '清创：越早越好，6–8 小时内能一期愈合', cap: '清洁伤口直接缝，污染伤口先清创，感染伤口先引流', cards: [
        ['三种伤口', ['清洁：直接缝合', '污染：清创后直接或延期缝合', '感染：先**引流**'], C.blue],
        ['清创步骤', ['盖住伤口，刷洗周围皮肤', '取出异物，生理盐水反复冲', '消毒铺巾，切除创缘 **1–2 mm**', '由浅入深切除失活组织、彻底止血', '四肢沿**纵轴**延长，过关节作 **S 形**'], C.green],
        ['火器伤', ['挫伤区、震荡区交错，界限不清', '尽早清创，**不宜一期缝合**，引流 3–5 天后延期缝合'], C.red],
        ['冲击伤', ['伤含气器官：肺、听器、胃肠道', '特点：**外轻内重**'], C.purple]], key: '骨折端或内脏外露，现场不要还纳，盖好再包扎' }
    ],
    tableName: '烧伤速查',
    table: X.table(['项目', '数字'], [['成人补液', '体重 × 面积 × 1.5 + 2000 ml，前 8 h 一半'], ['小儿补液', '<2 岁 ×2，≥2 岁 ×1.75'], ['尿量', '成人 0.5–1.0，小儿 1.0–1.5 ml/(kg·h)'], ['渗出高峰', '6–8 小时'], ['感染高发', '7–14 天'], ['冷疗', '0.5–1 小时以上'], ['化学烧伤冲洗', '≥30 分钟'], ['清创', '6–8 小时内'], ['止血带', '每小时放 1–2 分钟，≤4 小时'], ['手掌法', '一个掌面 1%，整只手 2.5%'], ['小儿头面颈', '9 + (12 − 年龄)'], ['小儿双下肢', '46 − (12 − 年龄)']]),
    quiz: [
      { id: 'nine', q: '后背、双臀、双大腿后面、双小腿后面Ⅱ度烧伤，成年男性，面积为', o: ['30%', '33%', '35%', '41%'], a: 2, why: '13 + 5 + 10.5 + 6.5 = 35%。2026.01 实考。' },
      { id: 'nine', q: '成年女性双下肢（含双臀、双足）全部烧伤，面积为', o: ['45%', '46%', '48%', '50%'], a: 1, why: '6 + 21 + 13 + 6 = 46%。男性 5 + 21 + 13 + 7 也是 46%。' },
      { id: 'child', q: '成人右手占体表面积的', o: ['1%', '2.5%', '3%', '5%'], a: 1, why: '一整只手含掌、背、指缝 2.5%；一个掌面 1%。2025.01 原题。' },
      { id: 'child', q: '6 岁儿童头面颈部面积为', o: ['9%', '12%', '15%', '18%'], a: 2, why: '9 +（12 − 6）= 15%。' },
      { id: 'depth', q: '创面有小水疱，痛觉迟钝，基底红白相间，属于', o: ['Ⅰ度', '浅Ⅱ度', '深Ⅱ度', 'Ⅲ度'], a: 2, why: '深Ⅱ度伤至真皮网状层，痛觉迟钝，3–4 周愈合留瘢痕。' },
      { id: 'depth', q: '计算烧伤补液时不计入面积的是', o: ['Ⅰ度', '浅Ⅱ度', '深Ⅱ度', 'Ⅲ度'], a: 0, why: 'Ⅰ度损伤轻，不计入烧伤总面积。' },
      { id: 'phase', q: '严重烧伤后体液渗出达高峰的时间是伤后', o: ['1–2 小时', '6–8 小时', '24 小时', '48 小时'], a: 1, why: '2–3 小时最急剧，6–8 小时达高峰，持续 24–48 小时。' },
      { id: 'phase', q: '严重烧伤病人早期烦躁不安，首先考虑', o: ['疼痛刺激', '血容量不足', '感染', '精神紧张'], a: 1, why: '2025.01 原题。烦躁是休克早期脑灌注不足的表现。' },
      { id: 'fluid', q: '60 kg 成人，Ⅱ、Ⅲ度烧伤 40%，第 1 个 24 小时补液总量', o: ['3600 ml', '4600 ml', '5600 ml', '7600 ml'], a: 2, why: '60×40×1.5 + 2000 = 5600 ml。' },
      { id: 'fluid', q: '60 kg 成人，Ⅱ、Ⅲ度烧伤 40%，伤后前 8 小时应补失液量', o: ['1200 ml', '1800 ml', '2400 ml', '3600 ml'], a: 1, why: '失液量 3600 ml 的一半。' },
      { id: 'fluid', q: '面颈部和双上肢Ⅱ度烫伤，成人，面积为', o: ['18%', '21%', '24%', '27%'], a: 2, why: '面 3 + 颈 3 + 双上肢 18 = 24%。2026.01 实考。' },
      { id: 'first', q: '5 岁男孩被热油烫伤，送医前现场应', o: ['不动患儿，等救护车', '脱去衣物，涂龙胆紫', '脱去衣物，立即冷疗', '涂牙膏后包扎'], a: 2, why: '2026.01 实考。龙胆紫会掩盖创面深度。' },
      { id: 'inhal', q: '电烧伤后尿呈酱油色，最需警惕', o: ['膀胱损伤', '急性肾衰竭', '尿路感染', '肝衰竭'], a: 1, why: '肌红蛋白、血红蛋白尿堵塞肾小管，要多补液、碱化尿液。' },
      { id: 'inhal', q: '强酸溅到面部和眼睛，首先应', o: ['用碳酸氢钠中和', '大量清水冲洗，眼睛优先', '涂烫伤膏', '立即包扎'], a: 1, why: '冲洗不少于 30 分钟，角膜和五官优先。' },
      { id: 'wound', q: '胸部环形Ⅲ度焦痂，呼吸受限，应立即', o: ['气管插管即可', '焦痂切开减张', '等 2 周后植皮', '加压包扎'], a: 1, why: '环形缩窄焦痂要及时切开减张。' },
      { id: 'triage', q: '批量伤员中最应优先处理的是', o: ['大声呻吟的小腿骨折', '能行走的头皮挫伤', '面色发绀、呼吸困难的胸部伤', '呼吸心跳停止 20 分钟者'], a: 2, why: '危及生命但能救活者为红色第一优先。' },
      { id: 'triage', q: '使用止血带，错误的是', o: ['放在靠近伤口的最近端', '每 1 小时放松 1–2 分钟', '使用时间一般不超过 4 小时', '直接松开，不必先补液'], a: 3, why: '松开前应先补充血容量，准备好止血用具。' },
      { id: 'deb', q: '火器伤清创后应', o: ['一期缝合', '开放引流，3–5 天后延期缝合', '加压包扎即可', '立即植皮'], a: 1, why: '挫伤区与震荡区界限不清，早期难判断失活范围。' }
    ]
  });
})();
