/* 外科学计算题与关键数字速练：10 个可拖动的计算器 + 随机出题 + 关键数字抽查；公式按人卫《外科学》第 10 版核对 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, SHOT = Sh.mode === 'shot';
  function f1(v) { return (Math.round(v * 10) / 10).toString(); }
  function r0(v) { return Math.round(v).toString(); }

  /* ---------- 计算器面板 ----------
     d = { x,y,w,h, demo:[状态…], sliders:[[名称,键,小,大,步]], tog:[[键,[值…]]], calc(st) → { head, lines:[[文字,颜色]], res:[[名称,值,颜色]], bar } } */
  function scale(G, x, y, w, b) {              // 分度尺：bands=[[起,止,标签,颜色]]
    var XX = function (v) { return x + (Math.max(b.min, Math.min(b.max, v)) - b.min) / (b.max - b.min) * w; };
    S('rect', { x: x, y: y, width: w, height: 22, rx: 6, fill: 'var(--pan)', stroke: 'var(--line)' }, G);
    b.bands.forEach(function (s) { var a = XX(s[0]), c = XX(s[1]); S('rect', { x: a, y: y, width: Math.max(0, c - a), height: 22, fill: s[3], 'fill-opacity': .55 }, G); if (s[2]) K.text(G, (a + c) / 2, y + 40, s[2], { size: 13, bold: true, anchor: 'middle', color: s[3] }); });
    (b.ticks || []).forEach(function (v) { K.text(G, XX(v), y - 8, v + '', { size: 12, anchor: 'middle', cls: 't-mut' }); });
    if (b.mark === false) return; var p = XX(b.val); S('path', { d: 'M' + p + ',' + (y - 3) + ' V' + (y + 25), stroke: 'var(--ink)', 'stroke-width': 3.4 }, G); S('circle', { cx: p, cy: y + 11, r: 7, fill: 'var(--ink)', stroke: 'var(--pan)', 'stroke-width': 2 }, G);
  }
  function panel(g, q, d) {
    var x = d.x || 20, y = d.y || 52, w = d.w || 540, h = d.h || 474, st = Object.assign({}, d.demo[0]), user = false, last = -1, D = null, INP = {}, stepT = d.stepT || 3000;
    S('rect', { x: x, y: y, width: w, height: h, rx: 14, class: 'pc' }, g);
    function show() {
      if (D) D.remove(); D = S('g', null, g); var r = d.calc(st), yy = y + 34, fs = 17;
      K.text(D, x + 20, yy, r.head, { size: 18, bold: true, color: C.acc }); yy += 12; S('line', { x1: x + 20, x2: x + w - 20, y1: yy, y2: yy, stroke: 'var(--line)' }, D); yy += 32;
      r.lines.forEach(function (l) { var s = fs; while (K.tw(l[0]) * s > w - 44 && s > 12) s -= .5; K.text(D, x + 20, yy, l[0], { size: s, bold: !!l[2], color: l[1] }); yy += 34; });
      if (r.bar) { yy += r.bar.ticks ? 20 : 4; scale(D, x + 24, yy, w - 48, r.bar); yy += 62; }
      var n = r.res.length, bw = (w - 40 - (n - 1) * 12) / n, by = y + h - 96; r.res.forEach(function (a, i) { var bx = x + 20 + i * (bw + 12), sz = 26; S('rect', { x: bx, y: by, width: bw, height: 78, rx: 12, fill: K.mix(a[2], 13), stroke: K.mix(a[2], 65), 'stroke-width': 1.6 }, D); while (K.tw(a[1]) * sz > bw - 16 && sz > 14) sz -= 1; K.text(D, bx + bw / 2, by + 38, a[1], { size: sz, bold: true, anchor: 'middle', color: a[2] }); var s2 = 14; while (K.tw(a[0]) * s2 > bw - 12 && s2 > 11.5) s2 -= .5; K.text(D, bx + bw / 2, by + 63, a[0], { size: s2, anchor: 'middle' }); });
      if (d.after) d.after(st, D);
    }
    function sync() { for (var k in INP) if (INP[k].tagName === 'INPUT') INP[k].value = st[k]; }
    if (!SHOT) {
      (d.tog || []).forEach(function (t) { t[1].forEach(function (v) { Sh.addControl(v).addEventListener('click', function () { user = true; st[t[0]] = v; show(); }); }); });
      (d.sliders || []).forEach(function (s) { Sh.addCtrlLabel(s[0]); var e = Sh.E('input', { type: 'range', min: s[2], max: s[3], step: s[4], value: st[s[1]], 'aria-label': s[0], style: 'width:' + (d.sliders.length > 2 ? 96 : 130) + 'px' }, Sh.ui.extra); INP[s[1]] = e; e.addEventListener('input', function () { user = true; st[s[1]] = +e.value; show(); }); });
    }
    show();
    q.tick = function (t) { if (user) return; var k = Math.min(d.demo.length - 1, Math.floor(t / stepT)); if (k === last) return; last = k; Object.assign(st, d.demo[k]); sync(); show(); };
    return { st: st, show: show, user: function () { user = true; } };
  }
  function item(o, d) { o.draw = function (g, q) { panel(g, q, d); X.stack(g, q, { x: 574, y: 52, w: 366, h: 474, max: 16, t0: 600, step: 1100, cards: o.cards }); }; o.tourMs = o.tourMs || Math.max(12000, d.demo.length * (d.stepT || 3000) + 5000); return o; }
  function ok(b) { return b ? C.green : C.red; }

  var ITEMS = [
    item({ id: 'na', name: '低渗性脱水：补多少钠', short: '补钠量', group: '水电解质', ref: '12', exam: ['2026.01 计算'], cap: '（142 − 实测）× 体重 × 0.6（女 0.5），÷ 17 得氯化钠克数', cards: [
      ['公式', ['需钠（mmol）=（**142** − 实测血钠）× 体重 × **0.6**（女 **0.5**）', '氯化钠（g）= mmol ÷ **17**'], C.blue], ['当天补多少', ['先补计算量的**一半**，再加日需 **4.5 g**', '其余第 2 天补，补前复查血钠'], C.green], ['看清问什么', ['“共缺多少”和“当天补多少”差一倍多', '先看男女，再看问的是哪一个'], C.red], ['出处', ['第 10 版只给公式；142、17、先补一半是旧版教材的算法'], C.mut]], key: '看男女、看问总量还是当天' },
      { sliders: [['体重', 'kg', 40, 90, 1], ['血钠', 'na', 105, 135, 1]], tog: [['sex', ['男', '女']]], demo: [{ sex: '男', kg: 60, na: 125 }, { sex: '男', kg: 60, na: 130 }, { sex: '女', kg: 60, na: 130 }],
        calc: function (s) { var k = s.sex === '男' ? .6 : .5, m = (142 - s.na) * s.kg * k, gg = m / 17, half = gg / 2; return { head: s.sex + '，' + s.kg + ' kg，血钠 ' + s.na + ' mmol/L', lines: [['需钠 =（142 − ' + s.na + '）× ' + s.kg + ' × ' + k + ' = ' + r0(m) + ' mmol'], ['合氯化钠 = ' + r0(m) + ' ÷ 17 = ' + f1(gg) + ' g'], ['当天 = 一半 ' + f1(half) + ' g + 日需 4.5 g = ' + f1(half + 4.5) + ' g', C.green, 1]], bar: { min: 105, max: 150, val: s.na, ticks: [120, 130, 135, 150], bands: [[105, 120, '重度', C.red], [120, 130, '中度', C.orange], [130, 135, '轻度', C.amber], [135, 150, '正常', C.green]] }, res: [['共缺氯化钠', f1(gg) + ' g', C.red], ['当天应补', f1(half + 4.5) + ' g', C.green], ['合等渗盐水', r0((half + 4.5) / 9 * 1000) + ' ml', C.blue]] }; } }),

    item({ id: 'water', name: '高渗性脱水：补多少水', short: '补水量', group: '水电解质', ref: '12–13', cap: '每丧失体重 1% 补 400–500 ml，另加每日生理需要；降钠每小时不超过 0.5–1.0', cards: [
      ['补水量', ['每丧失体重 **1%**，补 **400–500 ml**', '另加当天生理需要量（一般按 2000 ml）和继续丢失'], C.blue], ['分度', ['轻 **2%–4%**：口渴、尿少', '中 **4%–6%**：极度口渴、烦躁、口唇干裂', '重 **>6%**：躁狂、谵妄、昏迷'], C.amber], ['降多快', ['血钠每小时下降不超过 **0.5–1.0 mmol/L**', '太快会引起脑水肿'], C.red], ['别忘了钠', ['体内总钠也少了：补水的同时适当补钠，见尿补钾'], C.green]], key: '1% 补 400 到 500' },
      { sliders: [['失水占体重 %', 'loss', 2, 9, 1], ['血钠', 'na', 151, 175, 1]], demo: [{ loss: 3, na: 154 }, { loss: 7, na: 170 }, { loss: 5, na: 160 }],
        calc: function (s) { var a = s.loss * 400, b = s.loss * 500, dn = s.na - 145; return { head: '失水约占体重 ' + s.loss + '%，血钠 ' + s.na + ' mmol/L', lines: [['补失水 = ' + s.loss + ' × 400～500 = ' + a + '～' + b + ' ml'], ['当天再加生理需要约 2000 ml'], ['血钠降到 145，至少要 ' + r0(dn / 1) + '～' + r0(dn / .5) + ' 小时', C.red, 1]], bar: { min: 0, max: 10, val: s.loss, ticks: [2, 4, 6], bands: [[2, 4, '轻度', C.green], [4, 6, '中度', C.amber], [6, 10, '重度', C.red]] }, res: [['分度', s.loss <= 4 ? '轻度' : s.loss <= 6 ? '中度' : '重度', s.loss <= 4 ? C.green : s.loss <= 6 ? C.amber : C.red], ['补失水（ml）', a + '–' + b, C.blue], ['降钠最少用时', r0(dn) + ' 小时', C.red]] }; } }),

    item({ id: 'k', name: '静脉补钾：安不安全', short: '补钾', group: '水电解质', ref: '14–15', exam: ['高频数字'], cap: '浓度 ≤40 mmol/L，速度 ≤20 mmol/h，见尿 >40 ml/h 再补', cards: [
      ['三条线', ['浓度 **≤40 mmol/L**（1 L 液体里氯化钾约 3 g）', '速度 **≤20 mmol/h**', '全天 **40–80 mmol**（氯化钾 3–6 g）'], C.blue], ['见尿补钾', ['尿量超过 **40 ml/h** 再静脉补'], C.green], ['绝对不能', ['**静脉推注**氯化钾：心搏骤停'], C.red], ['换算', ['氯化钾 1 g = 钾 **13.4 mmol**', '10% 氯化钾 10 ml = 1 g'], C.purple]], key: '浓度 40，速度 20，尿量 40' },
      { sliders: [['氯化钾 g', 'g', 1, 6, .5], ['液体 ml', 'v', 250, 2000, 250], ['时间 h', 'h', 1, 12, 1]], demo: [{ g: 3, v: 500, h: 2 }, { g: 4.5, v: 1000, h: 2 }, { g: 3, v: 1000, h: 4 }],
        calc: function (s) { var m = s.g * 13.4, c = m / (s.v / 1000), v = m / s.h, a = c <= 40.5, b = v <= 20; return { head: '氯化钾 ' + s.g + ' g，加入 ' + s.v + ' ml，' + s.h + ' 小时滴完', lines: [['钾 = ' + s.g + ' × 13.4 = ' + f1(m) + ' mmol'], ['浓度 = ' + f1(m) + ' ÷ ' + s.v / 1000 + ' L = ' + r0(c) + ' mmol/L' + (a ? '，合格' : '，超过 40'), ok(a), 1], ['速度 = ' + f1(m) + ' ÷ ' + s.h + ' = ' + r0(v) + ' mmol/h' + (b ? '，合格' : '，超过 20'), ok(b), 1]], bar: { min: 0, max: 100, val: c, ticks: [20, 40, 60, 80], bands: [[0, 40, '浓度合格', C.green], [40, 100, '过浓', C.red]] }, res: [['浓度 mmol/L', r0(c), ok(a)], ['速度 mmol/h', r0(v), ok(b)], ['能不能这样滴', a && b ? '可以' : '不行', ok(a && b)]] }; } }),

    { id: 'burn', name: '烧伤：点部位，出方案', short: '烧伤补液', group: '烧伤与休克', ref: '72–78', exam: ['2026.01 计算', '预测：病例'], tourMs: 15000, draw: drawBurn, title: '点人形选部位，自动算面积和补液', cap: '体重 × 面积 × 1.5 + 2000；前 8 小时给失液量的一半', cards: [['公式', ['成人第 1 个 24 h：体重 × Ⅱ、Ⅲ度面积 × 1.5 + 2000 ml；前 8 h 补失液量一半'], C.red], ['换小儿', ['系数 2 岁以下 2.0，2 岁以上 1.75；基础量按体重算'], C.purple]], key: 'Ⅰ度不算面积；前 8 小时从受伤时算起' },

    item({ id: 'child', name: '小儿烧伤：面积与补液', short: '小儿烧伤', group: '烧伤与休克', ref: '72–78', cap: '头面颈 9 +（12 − 年龄），双下肢 46 −（12 − 年龄）；系数 2.0 或 1.75', cards: [
      ['面积', ['头面颈 = 9 +（12 − 年龄）', '双下肢（含臀）= 46 −（12 − 年龄）', '上肢 18、躯干会阴 27，和成人一样'], C.amber], ['失液量', ['2 岁以下 × **2.0**，2 岁以上 × **1.75**', '胶体 : 平衡盐 = **1 : 1**'], C.red], ['基础量', ['第一个 10 kg：100 ml/kg；第二个 10 kg：50 ml/kg；以后 20 ml/kg'], C.blue], ['尿量目标', ['**1.0–1.5 ml/(kg·h)**'], C.green]], key: '孩子头大腿短：头加几，腿就减几' },
      { sliders: [['年龄', 'age', 1, 12, 1], ['体重', 'kg', 8, 40, 1], ['面积 %', 'a', 5, 80, 1]], demo: [{ age: 1, kg: 10, a: 20 }, { age: 8, kg: 25, a: 30 }, { age: 4, kg: 16, a: 25 }],
        calc: function (s) { var hd = 9 + 12 - s.age, lg = 46 - (12 - s.age), k = s.age < 2 ? 2 : 1.75, loss = s.kg * s.a * k, base = Math.min(10, s.kg) * 100 + Math.max(0, Math.min(10, s.kg - 10)) * 50 + Math.max(0, s.kg - 20) * 20; return { head: s.age + ' 岁，' + s.kg + ' kg，Ⅱ、Ⅲ度烧伤 ' + s.a + '%', lines: [['头面颈 = 9 +（12 − ' + s.age + '）= ' + hd + '%，双下肢 = ' + lg + '%'], ['失液量 = ' + s.kg + ' × ' + s.a + ' × ' + k + ' = ' + r0(loss) + ' ml'], ['基础量 = ' + r0(base) + ' ml；前 8 h 补失液量 ' + r0(loss / 2) + ' ml', C.red, 1]], bar: { min: 0, max: 100, val: hd / 2, mark: false, bands: [[0, hd, '头颈 ' + hd, C.red], [hd, hd + 18, '上肢 18', C.blue], [hd + 18, hd + 45, '躯干 27', C.teal], [hd + 45, 100, '下肢 ' + lg, C.purple]] }, res: [['失液量', r0(loss) + ' ml', C.red], ['第 1 天总量', r0(loss + base) + ' ml', C.green], ['每小时尿量', r0(s.kg) + '–' + r0(s.kg * 1.5) + ' ml', C.blue]] }; } }),

    item({ id: 'si', name: '休克指数：估计失血量', short: '休克指数', group: '烧伤与休克', ref: '503', exam: ['高频数字'], cap: '脉率 ÷ 收缩压：0.5 正常，1 约失血 800–1000，>1.5 约 1200–2000', cards: [
      ['公式', ['休克指数 = **脉率 ÷ 收缩压**', '正常约 **0.5**'], C.blue], ['估失血', ['**= 1**：约 800–1000 ml（20%–30%）', '**>1.5**：约 1200–2000 ml（30%–50%）'], C.red], ['为什么好用', ['血压还没掉，脉率先快：指数先升高'], C.green], ['出处', ['第 10 版写在第 47 章（消化道大出血，p503），休克一章没有单列'], C.mut]], key: '1 就是失血 20% 以上' },
      { sliders: [['脉率', 'hr', 60, 160, 2], ['收缩压', 'sbp', 50, 140, 2]], demo: [{ hr: 70, sbp: 120 }, { hr: 130, sbp: 80 }, { hr: 100, sbp: 100 }],
        calc: function (s) { var v = s.hr / s.sbp, c = v < .75 ? C.green : v < 1 ? C.amber : C.red, t = v < .75 ? '不明显' : v < 1 ? '在增加' : v <= 1.5 ? '800–1000 ml' : '1200–2000 ml', p = v < .75 ? '—' : v < 1 ? '<20%' : v <= 1.5 ? '20%–30%' : '30%–50%'; return { head: '脉率 ' + s.hr + ' 次/分，收缩压 ' + s.sbp + ' mmHg', lines: [['休克指数 = ' + s.hr + ' ÷ ' + s.sbp + ' = ' + (Math.round(v * 100) / 100), c, 1], [v < .75 ? '接近正常 0.5' : v < 1 ? '高于正常，警惕还在出血' : v <= 1.5 ? '约 1：已丢失总血量的 20%–30%' : '超过 1.5：已丢失 30%–50%，马上止血扩容']], bar: { min: 0, max: 2.5, val: v, ticks: [.5, 1, 1.5, 2], bands: [[0, .75, '正常', C.green], [.75, 1, '警惕', C.amber], [1, 1.5, '中等失血', C.orange], [1.5, 2.5, '大量失血', C.red]] }, res: [['休克指数', (Math.round(v * 100) / 100) + '', c], ['估计失血', t, c], ['占总血量', p, C.blue]] }; } }),

    item({ id: 'bmr', name: '基础代谢率：甲亢分度', short: '基础代谢率', group: '甲状腺与神外', ref: '235', exam: ['高频计算'], cap: '（脉率 + 脉压）− 111：20–30 轻，30–60 中，>60 重', cards: [
      ['公式', ['基础代谢率 =（**脉率 + 脉压**）**− 111**', '脉压 = 收缩压 − 舒张压'], C.blue], ['分度', ['正常 **±10%**', '轻 +20%–30%；中 +30%–60%；重 **>+60%**'], C.red], ['什么时候测', ['完全安静、**空腹**，一般在清晨起床前'], C.amber], ['能不能手术', ['脉率 **<90**，基础代谢率 **<+20%**（旧版教材和真题的标准）'], C.green]], key: '脉率加脉压，减 111' },
      { sliders: [['脉率', 'hr', 60, 150, 1], ['收缩压', 'sbp', 100, 190, 2], ['舒张压', 'dbp', 50, 100, 2]], demo: [{ hr: 76, sbp: 116, dbp: 80 }, { hr: 128, sbp: 150, dbp: 70 }, { hr: 100, sbp: 140, dbp: 80 }],
        calc: function (s) { var pp = s.sbp - s.dbp, v = s.hr + pp - 111, sg = v > 0 ? '+' : v < 0 ? '−' : '', V = sg + Math.abs(v) + '%', g0 = v > 60 ? '重度' : v >= 30 ? '中度' : v >= 20 ? '轻度' : v > 10 ? '略偏高' : v < -10 ? '偏低' : '正常', c = v > 60 ? C.red : v >= 30 ? C.orange : v >= 20 ? C.amber : v > 10 ? C.amber : C.green, op = s.hr < 90 && v < 20; return { head: '脉率 ' + s.hr + '，血压 ' + s.sbp + '/' + s.dbp + ' mmHg', lines: [['脉压 = ' + s.sbp + ' − ' + s.dbp + ' = ' + pp], ['基础代谢率 =（' + s.hr + ' + ' + pp + '）− 111 = ' + V, c, 1], [op ? '脉率和代谢率都达标，可以考虑手术' : '还没达到术前标准（脉率 <90、<+20%）']], bar: { min: -20, max: 100, val: v, ticks: [-10, 10, 20, 30, 60], bands: [[-10, 10, '正常', C.green], [20, 30, '轻', C.amber], [30, 60, '中', C.orange], [60, 100, '重', C.red]] }, res: [['基础代谢率', V, c], ['分度', g0, c], ['术前达标', op ? '是' : '否', ok(op)]] }; } }),

    item({ id: 'gcs', name: 'GCS 昏迷评分', short: 'GCS', group: '甲状腺与神外', ref: '188–189', exam: ['高频计算'], cap: '睁眼 4 + 言语 5 + 运动 6 = 15；轻 13–15，中 9–12，重 3–8', cards: [
      ['睁眼 4', ['自主 4，呼唤 3，刺痛 2，不睁 1'], C.blue], ['言语 5', ['正确 5，答错 4，胡言乱语 3，只发声 2，无声 1'], C.amber], ['运动 6', ['按吩咐 6，**定位 5**，屈曲 4，**过屈（去皮质）3**，伸展（去脑）2，无反应 1'], C.red], ['分型', ['轻 **13–15**，中 **9–12**，重 **3–8**'], C.green]], key: '满分 15，最低 3，不是 0' },
      { sliders: [['睁眼', 'e', 1, 4, 1], ['言语', 'v', 1, 5, 1], ['运动', 'm', 1, 6, 1]], demo: [{ e: 4, v: 5, m: 6 }, { e: 3, v: 4, m: 5 }, { e: 2, v: 2, m: 4 }],
        calc: function (s) { var E = ['不能睁眼', '刺痛睁眼', '呼唤睁眼', '自主睁眼'][s.e - 1], V = ['不能发声', '仅能发声', '胡言乱语', '回答错误', '回答正确'][s.v - 1], M = ['无反应', '刺痛时伸展（去脑）', '刺痛时过屈（去皮质）', '刺痛时屈曲', '刺痛时能定位', '按吩咐动作'][s.m - 1], t = s.e + s.v + s.m, c = t >= 13 ? C.green : t >= 9 ? C.amber : C.red; return { head: 'E' + s.e + ' V' + s.v + ' M' + s.m, lines: [['睁眼 ' + s.e + '：' + E, C.blue, 1], ['言语 ' + s.v + '：' + V, C.amber, 1], ['运动 ' + s.m + '：' + M, C.red, 1]], bar: { min: 3, max: 15, val: t, ticks: [3, 8, 9, 12, 13, 15], bands: [[3, 8.5, '重型 3–8', C.red], [8.5, 12.5, '中型 9–12', C.amber], [12.5, 15, '轻型', C.green]] }, res: [['总分', t + ' 分', c], ['分型', t >= 13 ? '轻型' : t >= 9 ? '中型' : '重型', c], ['昏迷时间', t >= 13 ? '<20 分钟' : t >= 9 ? '20 分–6 小时' : '>6 小时', C.blue]] }; } }),

    item({ id: 'cpp', name: '脑灌注压', short: '脑灌注压', group: '甲状腺与神外', ref: '183、166', cap: '平均动脉压 − 颅内压：正常 70–90，低于 40 自动调节失效', cards: [
      ['两步算', ['平均动脉压 = 舒张压 + 脉压 ÷ 3', '脑灌注压 = 平均动脉压 **−** 颅内压'], C.blue], ['数值', ['正常 **70–90 mmHg**', '复苏后一般维持 **60–70**', '**<40**：自动调节失效'], C.red], ['单位', ['颅内压正常 70–200 **mmH₂O**，换成 mmHg 要除以 **13.6**'], C.amber], ['别急着降压', ['颅压高时血压升高，是在保脑灌注'], C.green]], key: '血压降一分，脑血就少一分' },
      { sliders: [['收缩压', 'sbp', 70, 200, 2], ['舒张压', 'dbp', 40, 120, 2], ['颅内压', 'icp', 5, 80, 1]], demo: [{ sbp: 120, dbp: 80, icp: 12 }, { sbp: 90, dbp: 60, icp: 40 }, { sbp: 150, dbp: 90, icp: 45 }],
        calc: function (s) { var m = s.dbp + (s.sbp - s.dbp) / 3, v = m - s.icp, c = v < 40 ? C.red : v < 60 ? C.amber : C.green; return { head: '血压 ' + s.sbp + '/' + s.dbp + '，颅内压 ' + s.icp + ' mmHg', lines: [['平均动脉压 = ' + s.dbp + ' +（' + s.sbp + ' − ' + s.dbp + '）÷ 3 = ' + r0(m)], ['脑灌注压 = ' + r0(m) + ' − ' + s.icp + ' = ' + r0(v) + ' mmHg', c, 1], [v < 40 ? '自动调节失效，脑缺血' : v < 60 ? '偏低：降颅压，同时保住血压' : '能保证脑血流']], bar: { min: 0, max: 120, val: v, ticks: [40, 60, 70, 90], bands: [[0, 40, '缺血', C.red], [40, 60, '偏低', C.amber], [60, 70, '可接受', C.teal], [70, 90, '正常', C.green]] }, res: [['平均动脉压', r0(m) + '', C.blue], ['脑灌注压', r0(v) + ' mmHg', c], ['颅内压（mmH₂O）', r0(s.icp * 13.6) + '', C.purple]] }; } }),

    item({ id: 'pf', name: '氧合指数：ARDS 分度', short: '氧合指数', group: '甲状腺与神外', ref: '172–173', cap: 'PaO₂ ÷ FiO₂：≤300 轻，≤200 中，≤100 重', cards: [
      ['公式', ['氧合指数 = **PaO₂ ÷ FiO₂**', 'FiO₂ 用小数：50% 就是 0.5'], C.blue], ['ARDS 分度', ['轻 200–300，中 100–200，重 **≤100**', '前提：PEEP ≥5 cmH₂O'], C.red], ['还要满足', ['1 周内起病；双肺阴影；不能用心衰或液体过多解释'], C.amber], ['治疗', ['病因治疗 + **PEEP** + 小潮气量，中重度俯卧位'], C.green]], key: '算的时候百分数换成小数' },
      { sliders: [['PaO₂', 'p', 35, 120, 1], ['吸氧浓度 %', 'f', 21, 100, 1]], demo: [{ p: 95, f: 21 }, { p: 80, f: 100 }, { p: 60, f: 40 }],
        calc: function (s) { var v = s.p / (s.f / 100), c = v <= 100 ? C.red : v <= 200 ? C.orange : v <= 300 ? C.amber : C.green; return { head: 'PaO₂ ' + s.p + ' mmHg，吸氧浓度 ' + s.f + '%', lines: [['氧合指数 = ' + s.p + ' ÷ ' + (s.f / 100) + ' = ' + r0(v) + ' mmHg', c, 1], [v <= 100 ? '重度：俯卧位通气，必要时 VV-ECMO' : v <= 200 ? '中度' : v <= 300 ? '轻度' : '大于 300，不符合 ARDS 的低氧标准']], bar: { min: 0, max: 500, val: v, ticks: [100, 200, 300, 400], bands: [[0, 100, '重', C.red], [100, 200, '中', C.orange], [200, 300, '轻', C.amber], [300, 500, '正常', C.green]] }, res: [['氧合指数', r0(v) + '', c], ['分度', v <= 100 ? '重度' : v <= 200 ? '中度' : v <= 300 ? '轻度' : '不符合', c]] }; } }),

    { id: 'drill', name: '随机出题：现算现选', short: '随机出题', group: '练习', tourMs: 12000, draw: drawDrill, title: '随机计算题：每次数字都不一样', cap: '八种题型随机换数，选完马上看步骤', cards: [['题型', ['补钠、补水、烧伤补液、小儿面积、休克指数、基础代谢率、脑灌注压、氧合指数'], C.blue], ['做法', ['先自己写出公式，再选；选完看步骤'], C.green]], key: '公式写在草稿纸上，再代数字' },
    { id: 'nums', name: '关键数字抽查', short: '数字抽查', group: '练习', tourMs: 13000, draw: drawNums, title: '关键数字抽查：先想，再翻面', cap: '60 个考试数字随机抽，点“没记住”的会再出现', cards: [['用法', ['点“看答案”翻面，再点“记住了”或“没记住”', '没记住的会更常出现，记录存在本机浏览器'], C.blue]], key: '每天抽 20 个' }
  ];

  /* ---------- 烧伤：点部位 ---------- */
  function drawBurn(g, q) {
    var kg = 60, D = null, both = A.both; S('rect', { x: 20, y: 52, width: 376, height: 474, rx: 14, class: 'pc' }, g); S('rect', { x: 408, y: 52, width: 532, height: 250, rx: 14, class: 'pc' }, g); var B;
    function show() {
      if (D) D.remove(); D = S('g', null, g); var a = B ? B.total : 0, loss = kg * a * 1.5, f = a > 50 ? '特重' : a > 30 ? '重度' : a > 10 ? '中度' : '轻度';
      K.text(D, 428, 86, kg + ' kg，Ⅱ、Ⅲ度面积 ' + a + '%', { size: 18, bold: true, color: C.acc });
      [['失液量 = ' + kg + ' × ' + a + ' × 1.5 = ' + r0(loss) + ' ml', null], ['总量 = ' + r0(loss) + ' + 2000 = ' + r0(loss + 2000) + ' ml', C.green], ['前 8 小时：失液量 ' + r0(loss / 2) + ' ml；后 16 小时：' + r0(loss / 2) + ' ml', C.red], ['平衡盐 ' + r0(loss * 2 / 3) + ' ml，胶体 ' + r0(loss / 3) + ' ml', C.purple], ['尿量目标：' + r0(kg * .5) + '–' + r0(kg) + ' ml/h', C.blue]].forEach(function (l, i) { K.text(D, 428, 122 + i * 34, l[0], { size: 16.5, bold: i > 0, color: l[1] }); });
      K.text(D, 208, 508, '合计 ' + a + '%（只看面积：' + f + '）', { size: 16.5, bold: true, anchor: 'middle', color: C.red });
    }
    B = A.burnPick(g, { x1: 116, x2: 298, y: 72, s: 1.12, onChange: function () { show(); } });
    var DEMO = [['fhead', 'bhead', 'fface', 'fneck', 'bneck'], ['fhead', 'bhead', 'fface', 'fneck', 'bneck'].concat(both('f', ['uarm', 'farm', 'hand']), both('b', ['uarm', 'farm', 'hand'])), ['fhead', 'bhead', 'fface', 'fneck', 'bneck', 'ftrunk'].concat(both('f', ['uarm', 'farm', 'hand']), both('b', ['uarm', 'farm', 'hand']))], last = -1;
    X.row(g, q, { x: 408, y: 314, w: 532, h: 212, fill: true, t0: 5000, step: 1200, cards: [['第 2 个 24 小时', ['失液量**减半**', '基础水分仍 **2000 ml**'], C.blue], ['别算错', ['**Ⅰ度不计入**面积', '前 8 小时**从受伤时**算'], C.red], ['口诀', ['三三三，五六七', '十三十三会阴一', '五七十三二十一'], C.amber]] });
    if (!SHOT) { ['男', '女'].forEach(function (s, i) { Sh.addControl(s).addEventListener('click', function () { B.user = true; B.setSex(i ? 'f' : 'm'); }); }); Sh.addControl('清空').addEventListener('click', function () { B.user = true; B.set([]); }); Sh.addCtrlLabel('体重'); var e = Sh.E('input', { type: 'range', min: 40, max: 100, step: 1, value: 60, 'aria-label': '体重' }, Sh.ui.extra); e.addEventListener('input', function () { kg = +e.value; show(); }); }
    q.tick = function (t) { if (B.user) return; var k = Math.min(2, Math.floor(t / 2400)); if (k !== last) { last = k; B.set(DEMO[k]); } };
  }

  /* ---------- 随机出题 ---------- */
  function rnd(a, b, s) { s = s || 1; return a + Math.floor(Math.random() * (Math.floor((b - a) / s) + 1)) * s; }
  var GEN = [
    function () { var f = Math.random() < .5, kg = rnd(50, 80, 5), na = rnd(120, 134, 2), m = (142 - na) * kg * (f ? .5 : .6), t = m / 17; return { q: (f ? '女' : '男') + '，' + kg + ' kg，血钠 ' + na + ' mmol/L，共缺氯化钠约（按 142 计算）', v: t, u: ' g', d: 1, w: [t / 2, t / 2 + 4.5, t * (f ? 1.2 : 1 / 1.2)], s: ['（142 − ' + na + '）× ' + kg + ' × ' + (f ? '0.5' : '0.6') + ' = ' + r0(m) + ' mmol', r0(m) + ' ÷ 17 = ' + f1(t) + ' g'] }; },
    function () { var p = rnd(3, 8), a = p * 400, b = p * 500; return { q: '高渗性脱水，失水约占体重 ' + p + '%，补失水量约为', t: a + '–' + b + ' ml', wt: [(p * 200) + '–' + (p * 300) + ' ml', (p * 600) + '–' + (p * 800) + ' ml', (p * 100) + '–' + (p * 150) + ' ml'], s: ['每 1% 补 400–500 ml', p + ' × 400～500 = ' + a + '～' + b + ' ml'] }; },
    function () { var kg = rnd(50, 80, 5), a = rnd(20, 60, 5), l = kg * a * 1.5; return { q: '成人，' + kg + ' kg，Ⅱ、Ⅲ度烧伤 ' + a + '%，第一个 24 小时补液总量', v: l + 2000, u: ' ml', w: [l, l / 2 + 2000, l * 2 + 2000], s: [kg + ' × ' + a + ' × 1.5 = ' + l + ' ml', '加基础水分 2000 = ' + (l + 2000) + ' ml'] }; },
    function () { var kg = rnd(50, 80, 5), a = rnd(20, 60, 5), l = kg * a * 1.5; return { q: '成人，' + kg + ' kg，Ⅱ、Ⅲ度烧伤 ' + a + '%，伤后前 8 小时应补失液量', v: l / 2, u: ' ml', w: [l, l / 3, (l + 2000) / 2], s: ['失液量 ' + kg + ' × ' + a + ' × 1.5 = ' + l + ' ml', '前 8 小时补一半 = ' + l / 2 + ' ml'] }; },
    function () { var y = rnd(1, 11), hd = Math.random() < .5, v = hd ? 21 - y : 34 + y; return { q: y + ' 岁小儿，' + (hd ? '头面颈部' : '双下肢（含臀）') + '占体表面积', v: v, u: '%', w: hd ? [9, v + 4, v - 3] : [46, v - 5, v + 5], s: [hd ? '9 +（12 − ' + y + '）= ' + v : '46 −（12 − ' + y + '）= ' + v] }; },
    function () { var s = rnd(70, 110, 10), r = [.6, 1, 1.6][rnd(0, 2)], h = Math.round(s * r / 2) * 2, i = h / s; return { q: '脉率 ' + h + ' 次/分，收缩压 ' + s + ' mmHg，估计失血量', t: i < .75 ? '不明显' : i <= 1.5 ? '800–1000 ml' : '1200–2000 ml', wt: ['不明显', '800–1000 ml', '1200–2000 ml', '200–400 ml'], s: ['休克指数 = ' + h + ' ÷ ' + s + ' = ' + Math.round(i * 100) / 100, '0.5 正常；1 约 800–1000；>1.5 约 1200–2000'] }; },
    function () { var h = rnd(90, 130, 2), s = rnd(130, 160, 2), d = rnd(64, 84, 2), v = h + s - d - 111; return { q: '甲亢病人，脉率 ' + h + '，血压 ' + s + '/' + d + '，基础代谢率为', v: v, u: '%', w: [v + 111 - 100, h + s - 111 - 100, v - 20], s: ['脉压 = ' + (s - d), '（' + h + ' + ' + (s - d) + '）− 111 = +' + v + '%，' + (v > 60 ? '重度' : v >= 30 ? '中度' : v >= 20 ? '轻度' : '未达轻度')] }; },
    function () { var s = rnd(90, 160, 10), d = rnd(50, 90, 10); if (s - d < 20) s = d + 30; var i = rnd(15, 50, 5), m = d + (s - d) / 3, v = m - i; return { q: '血压 ' + s + '/' + d + ' mmHg，颅内压 ' + i + ' mmHg，脑灌注压约', v: v, u: ' mmHg', d: 0, w: [m, s - i, v + 2 * i], s: ['平均动脉压 = ' + d + ' + ' + (s - d) + ' ÷ 3 = ' + r0(m), r0(m) + ' − ' + i + ' = ' + r0(v) + ' mmHg'] }; },
    function () { var p = rnd(50, 90, 5), f = rnd(30, 100, 10), v = p / f * 100; return { q: 'PaO₂ ' + p + ' mmHg，吸氧浓度 ' + f + '%，双肺浸润影，ARDS 分度为', t: v <= 100 ? '重度' : v <= 200 ? '中度' : v <= 300 ? '轻度' : '不符合', wt: ['轻度', '中度', '重度', '不符合'], s: [p + ' ÷ ' + f / 100 + ' = ' + r0(v) + ' mmHg', '轻 200–300，中 100–200，重 ≤100'] }; }
  ];
  function make(i) {
    var o = GEN[i == null ? Math.floor(Math.random() * GEN.length) : i](), fmt = function (v) { return (o.d === 1 ? f1(v) : r0(v)) + o.u; }, right = o.t || fmt(o.v), set = {}, opts = [right]; set[right] = 1;
    (o.wt || o.w.map(function (v) { return v > 0 ? fmt(v) : null; })).forEach(function (s) { if (s && !set[s] && opts.length < 4) { set[s] = 1; opts.push(s); } });
    var k = 1.35; while (opts.length < 4 && !o.t) { var s = fmt(o.v * k); if (!set[s]) { set[s] = 1; opts.push(s); } k += .3; }
    if (o.wt && o.wt.length === 4 && o.wt.indexOf(o.t) >= 0) opts = o.wt.slice(); else for (var j = opts.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[r]; opts[r] = t; }
    return { q: o.q, o: opts, a: opts.indexOf(right), s: o.s };
  }
  function drawDrill(g, q) {
    var D = null, cur = null, n = 0, good = 0, done = false; S('rect', { x: 20, y: 52, width: 600, height: 474, rx: 14, class: 'pc' }, g); var sc = K.text(g, 600, 84, '', { size: 14, anchor: 'end', bold: true });
    function paint(pick) {
      if (D) D.remove(); D = S('g', null, g); var y = Sh.block(D, 40, 118, cur.q + '（　）', { size: 19, lh: 28, width: 560, attrs: { 'font-weight': 700 } }) + 6;
      cur.o.forEach(function (o, i) { var G = S('g', null, D), on = pick != null, c = on && i === cur.a ? C.green : on && i === pick ? C.red : null, yy = y + i * 54; S('rect', { x: 40, y: yy, width: 560, height: 44, rx: 11, fill: c ? K.mix(c, 16) : 'var(--pan)', stroke: c || 'var(--line)', 'stroke-width': c ? 2.2 : 1.2 }, G); K.text(G, 62, yy + 29, 'ABCD'[i], { size: 16, bold: true, color: c || C.mut }); K.text(G, 94, yy + 29, o, { size: 17, bold: !!c }); if (!on) { G.style.cursor = 'pointer'; G.addEventListener('click', function () { answer(i); }); } });
      if (pick != null) { K.text(D, 40, y + 246, (pick < 0 || pick === cur.a) ? '步骤' : '选错了，看步骤', { size: 15, bold: true, color: pick === cur.a || pick < 0 ? C.green : C.red }); cur.s.forEach(function (s, i) { K.text(D, 40, y + 274 + i * 28, s, { size: 17, bold: true, color: C.blue }); }); }
      sc.textContent = n ? '答对 ' + good + ' / ' + n : '';
    }
    function answer(i) { if (done) return; done = true; n++; if (i === cur.a) good++; paint(i); }
    function next(k) { cur = make(k); done = false; paint(null); }
    if (SHOT) { cur = { q: '成人，60 kg，Ⅱ、Ⅲ度烧伤 40%，第一个 24 小时补液总量', o: ['3600 ml', '5600 ml', '3800 ml', '9200 ml'], a: 1, s: ['60 × 40 × 1.5 = 3600 ml', '加基础水分 2000 = 5600 ml'] }; paint(null); q.at(4200, function () { paint(-1); }); }
    else { next(); Sh.addControl('下一题 →').addEventListener('click', function () { next(); }); Sh.addControl('看答案').addEventListener('click', function () { if (!done) { done = true; paint(-1); } }); }
    X.stack(g, q, { x: 634, y: 52, w: 306, h: 474, t0: 500, step: 900, cards: [['八类公式', ['缺钠 =（142 − 钠）× 体重 × 0.6 / 0.5', '补水 = 失水 % × 400–500', '烧伤 = 体重 × 面积 × 1.5 + 2000', '小儿：头 21 − 年龄，腿 34 + 年龄', '休克指数 = 脉率 ÷ 收缩压', '代谢率 = 脉率 + 脉压 − 111', '脑灌注压 = 平均动脉压 − 颅内压', '氧合指数 = PaO₂ ÷ FiO₂'], C.blue], ['常见失分', ['忘加 2000 ml 基础水分', '男女系数用反', '吸氧浓度没换成小数'], C.red]] });
  }

  /* ---------- 关键数字抽查 ---------- */
  var NUMS = [['CVP 正常值', '5–10 cmH₂O', 31], ['休克好转的尿量', '>30 ml/h', 31], ['补液试验', '250 ml，5–10 分钟', 34], ['血钾正常值', '3.5–5.5 mmol/L', 14], ['补钾浓度上限', '40 mmol/L', 15], ['补钾速度上限', '20 mmol/h', 15], ['血钠正常值', '135–150 mmol/L', 12], ['预真空灭菌', '132–134℃，4 分钟', 7], ['下排气灭菌', '121℃，器械 20、敷料 30 分钟', 7], ['煮沸杀芽胞', '1 小时', 8], ['手术区消毒范围', '切口周围 15 cm', 9], ['预防用抗菌药', '切皮前 30–120 分钟', 56], ['清饮料禁饮', '2 小时', 126], ['肉类、油炸禁食', '8 小时', 126], ['一个手掌面', '1%', 73], ['一整只手', '2.5%', 73], ['烧伤渗出高峰', '6–8 小时', 75], ['成人烧伤尿量', '0.5–1.0 ml/(kg·h)', 78], ['化学烧伤冲洗', '≥30 分钟', 83], ['止血带放松', '每 1 小时放松 1–2 分钟', 69], ['TAT 预防量', '1500–3000 IU', 59], ['利多卡因浸润限量', '400 mg', 138], ['普鲁卡因限量', '1000 mg', 137], ['腰麻穿刺点', 'L₃–₄（L₂ 以下）', 143], ['腰麻后头痛', '术后 2–7 天', 146], ['硬膜外血肿减压', '8 小时内', 148], ['胸外按压', '5–6 cm，100–120 次/分', 161], ['按压通气比', '30 : 2', 162], ['颅内压正常值', '70–200 mmH₂O', 182], ['脑灌注压正常值', '70–90 mmHg', 183], ['血肿手术：幕上', '>30 ml', 195], ['血肿手术：颞区', '>20 ml', 195], ['血肿手术：幕下', '>10 ml', 195], ['凹陷骨折手术', '深度 >1 cm', 190], ['重型 GCS', '3–8 分', 189], ['甲状腺危象时间', '术后 12–36 小时', 236], ['甲状腺危象体温、脉率', '>39℃，>120 次/分', 236], ['碘剂用法', '3 滴起，加到 16 滴，约 2 周', 235], ['中度甲亢代谢率', '+30%–60%', 235], ['乳腺癌 T2', '>2 cm，≤5 cm', 250], ['进行性血胸引流', '>200 ml/h，连续 3 小时', 260], ['大量血胸', '>1000 ml', 260], ['气胸引流位置', '锁骨中线第 2 肋间', 259], ['血胸引流位置', '腋中、后线间第 6 或 7 肋间', 259], ['支扩术前痰量', '<50 ml/日', 271], ['食管癌切缘', '距肿瘤 5–8 cm 以上', 284], ['动脉瘤手术直径', '>5 cm', 314], ['少尿', '<400 ml/24 h', 518], ['无尿', '<100 ml/24 h', 518], ['肾裂伤Ⅲ级', '深度 >1 cm，无尿外渗', 527], ['肾损伤卧床', '2–4 周', 529], ['膀胱注水试验', '200–300 ml', 532], ['后尿道二期手术', '3 个月后', 535], ['PSA 正常值', '0–4 ng/ml', 555], ['最大尿流率异常', '<15 ml/s；<10 明显梗阻', 555], ['经尿道剜除首选', '>80 ml', 557], ['药物排石', '<0.6 cm', 561], ['膀胱经尿道碎石', '<2 cm', 563], ['肾癌 T1a', '≤4 cm', 565], ['膀胱癌即刻灌注', '术后 24 小时内', 571]];
  function drawNums(g, q) {
    if (SHOT) { var L = [0, 5, 7, 12, 14, 26, 30, 31, 35, 40, 48, 56].map(function (i) { return NUMS[i]; }), cs = [C.red, C.blue, C.green, C.amber, C.purple, C.teal]; L.forEach(function (n, i) { var x = 20 + (i % 4) * 232, y = 52 + Math.floor(i / 4) * 160, G = S('g', null, g), c = cs[i % 6], fs = 25; S('rect', { x: x, y: y, width: 222, height: 148, rx: 14, fill: K.mix(c, 10), stroke: K.mix(c, 60), 'stroke-width': 1.5 }, G); K.text(G, x + 111, y + 42, n[0], { size: 16.5, bold: true, anchor: 'middle' }); while (K.tw(n[1]) * fs > 204 && fs > 14) fs -= 1; var a = K.text(G, x + 111, y + 92, n[1], { size: fs, bold: true, anchor: 'middle', color: c }); K.text(G, x + 111, y + 128, 'p' + n[2], { size: 12.5, anchor: 'middle', cls: 't-mut' }); q.show(G, 200 + i * 120); q.show(a, 3000 + i * 480); }); return; }
    var KEY = 'sx-nums', W = {}, cur = 0, D = null, open = false, n = 0; try { W = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { W = {}; }
    function pick() { var tot = 0, w = NUMS.map(function (x, i) { var v = i === cur ? 0 : W[i] === 1 ? .35 : W[i] === -1 ? 3 : 1; tot += v; return v; }), r = Math.random() * tot; for (var i = 0; i < w.length; i++) { r -= w[i]; if (r <= 0) return i; } return 0; }
    function paint() {
      if (D) D.remove(); D = S('g', null, g); var N = NUMS[cur], ok1 = 0, no = 0; for (var k in W) { if (W[k] === 1) ok1++; else if (W[k] === -1) no++; }
      S('rect', { x: 150, y: 60, width: 660, height: 380, rx: 22, fill: open ? K.mix(C.green, 9) : 'var(--pan2)', stroke: open ? C.green : 'var(--line)', 'stroke-width': 2 }, D); K.text(D, 480, 172, N[0], { size: 34, bold: true, anchor: 'middle' });
      if (open) { var fs = 46; while (K.tw(N[1]) * fs > 620 && fs > 20) fs -= 1; K.text(D, 480, 292, N[1], { size: fs, bold: true, anchor: 'middle', color: C.green }); K.text(D, 480, 390, '教材 p' + N[2], { size: 16, anchor: 'middle', cls: 't-mut' }); }
      else { K.text(D, 480, 292, '？', { size: 60, bold: true, anchor: 'middle', color: C.mut }); K.text(D, 480, 390, '想好了点卡片或“看答案”', { size: 16, anchor: 'middle', cls: 't-mut' }); }
      K.text(D, 480, 484, '共 ' + NUMS.length + ' 个，记住 ' + ok1 + '，没记住 ' + no + '，本次抽了 ' + n, { size: 15.5, anchor: 'middle' }); D.style.cursor = 'pointer'; D.addEventListener('click', function () { if (!open) { open = true; paint(); } });
    }
    function mark(v) { W[cur] = v; try { localStorage.setItem(KEY, JSON.stringify(W)); } catch (e) { } n++; cur = pick(); open = false; paint(); }
    cur = pick(); paint(); Sh.addControl('看答案').addEventListener('click', function () { open = true; paint(); }); Sh.addControl('✓ 记住了').addEventListener('click', function () { mark(1); }); Sh.addControl('✗ 没记住').addEventListener('click', function () { mark(-1); }); Sh.addSep(); Sh.addControl('清空记录').addEventListener('click', function () { W = {}; try { localStorage.removeItem(KEY); } catch (e) { } n = 0; paint(); });
  }

  X.page({
    title: '外科学计算题与关键数字速练', sub: '10 个能拖动数字的计算器、随机换数的计算题、60 个关键数字抽查：公式、步骤、易错点一屏看完', items: ITEMS, defaultId: 'na',
    tableName: '公式一览', table: X.table(['算什么', '公式', '记住'], [['缺钠量', '（142 − 血钠）× 体重 × 0.6（女 0.5）', '÷17 得克数；当天补一半 + 4.5 g'], ['缺水量', '失水占体重 % × 400–500 ml', '另加日需'], ['补钾', '氯化钾 1 g = 13.4 mmol', '≤40 mmol/L，≤20 mmol/h'], ['烧伤补液', '体重 × 面积 × 1.5 + 2000', '前 8 小时补失液量一半'], ['小儿烧伤面积', '头 9 +（12 − 年龄）；腿 46 −（12 − 年龄）', '系数 2.0（<2 岁）、1.75'], ['休克指数', '脉率 ÷ 收缩压', '0.5 正常，1 约失血 800–1000 ml'], ['基础代谢率', '（脉率 + 脉压）− 111', '20–30 轻，30–60 中，>60 重'], ['GCS', '睁眼 4 + 言语 5 + 运动 6', '13–15 轻，9–12 中，3–8 重'], ['脑灌注压', '平均动脉压 − 颅内压', '正常 70–90 mmHg'], ['氧合指数', 'PaO₂ ÷ FiO₂', '≤300 轻，≤200 中，≤100 重']]),
    quiz: [
      { id: 'na', q: '男，60 kg，血钠 125 mmol/L，按 142 计算共缺氯化钠约', o: ['18 g', '36 g', '22 g', '9 g'], a: 1, why: '（142−125）×60×0.6 = 612 mmol，÷17 = 36 g。' },
      { id: 'na', q: '低渗性脱水病人，算得共缺氯化钠 36 g，当天应补约', o: ['36 g', '18 g', '22.5 g', '4.5 g'], a: 2, why: '一半 18 g + 日需 4.5 g。' },
      { id: 'water', q: '高渗性脱水失水占体重 6%，补失水量约', o: ['600–900 ml', '1200–1800 ml', '2400–3000 ml', '4800–6000 ml'], a: 2, why: '6 × 400～500。' },
      { id: 'k', q: '1000 ml 液体中加氯化钾，最多约', o: ['1.5 g', '3 g', '5 g', '10 g'], a: 1, why: '40 mmol/L，约 3 g。' },
      { id: 'k', q: '氯化钾 3 g 加入 1000 ml，最快应在几小时以上滴完', o: ['半小时', '1 小时', '2 小时', '6 小时'], a: 2, why: '约 40 mmol，每小时不超过 20 mmol。' },
      { id: 'burn', q: '50 kg 成人，Ⅱ、Ⅲ度烧伤 60%，第一个 24 小时补液总量', o: ['4500 ml', '5000 ml', '6500 ml', '8500 ml'], a: 2, why: '50×60×1.5 + 2000。' },
      { id: 'burn', q: '50 kg 成人，Ⅱ、Ⅲ度烧伤 60%，第二个 24 小时补液总量', o: ['2250 ml', '4250 ml', '3250 ml', '6500 ml'], a: 1, why: '失液量减半 2250，基础水分仍 2000。' },
      { id: 'child', q: '3 岁小儿头面颈部占体表面积', o: ['9%', '12%', '18%', '21%'], a: 2, why: '9 +（12 − 3）= 18。' },
      { id: 'child', q: '18 个月小儿，10 kg，Ⅱ度烧伤 20%，第一个 24 小时失液量', o: ['300 ml', '350 ml', '400 ml', '500 ml'], a: 2, why: '10×20×2 = 400，2 岁以下系数 2.0。' },
      { id: 'si', q: '脉率 128，收缩压 80，休克指数和估计失血量', o: ['0.6，不明显', '1.0，800–1000 ml', '1.6，1200–2000 ml', '2.0，2500 ml 以上'], a: 2, why: '128 ÷ 80 = 1.6，大于 1.5，约失血 1200–2000 ml。' },
      { id: 'bmr', q: '脉率 110，血压 130/70，基础代谢率及分度', o: ['+59%，中度', '+49%，中度', '+69%，重度', '+29%，轻度'], a: 0, why: '110 + 60 − 111 = 59。' },
      { id: 'gcs', q: '呼唤睁眼，回答错误，刺痛能定位，GCS 为', o: ['10', '11', '12', '13'], a: 2, why: '3 + 4 + 5 = 12，中型。' },
      { id: 'gcs', q: '刺痛时肢体过度屈曲（去皮质强直），运动得', o: ['2 分', '3 分', '4 分', '5 分'], a: 1, why: '过屈 3，伸展 2。' },
      { id: 'cpp', q: '血压 120/60，颅内压 40 mmHg，脑灌注压约', o: ['20 mmHg', '40 mmHg', '60 mmHg', '80 mmHg'], a: 1, why: '平均动脉压 80，减 40。' },
      { id: 'pf', q: 'PaO₂ 72 mmHg，吸氧浓度 60%，氧合指数和分度', o: ['43，重度', '120，中度', '120，重度', '432，正常'], a: 1, why: '72 ÷ 0.6 = 120。' }
    ]
  });
})();
