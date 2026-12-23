/* 外科感染图解：按人卫《外科学》第 10 版第八章（p49–63）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, X = window.Sx, A = window.Anat, C = K.C, cl = X.cl, pr = X.pr;
  var PUS = '#f0d36a', RED = 'var(--lesion)';

  /* ---------- 四种浅部感染 ---------- */
  function drawFour(g, q) {
    var N = [['疖', C.amber], ['痈', C.orange], ['丹毒', C.red], ['急性蜂窝织炎', C.purple]], F = [];
    N.forEach(function (n, i) {
      var x = 20 + i * 233, G = S('g', null, g), sk = A.skin(G, x, 104, 218, { h: 178, hairs: i === 0 ? [.5] : i === 1 ? [.26, .5, .74] : [.2, .8] });
      K.text(G, x + 109, 76, n[0], { size: 19, bold: true, anchor: 'middle', color: n[1] });
      var L = S('g', null, G);
      if (i === 0) { S('ellipse', { cx: x + 109, cy: 168, rx: 40, ry: 56, fill: RED, 'fill-opacity': .4 }, L); S('path', { d: 'M' + (x + 97) + ',104 C' + (x + 95) + ',140 ' + (x + 92) + ',180 ' + (x + 109) + ',194 C' + (x + 126) + ',180 ' + (x + 123) + ',140 ' + (x + 121) + ',104 Z', fill: PUS, stroke: '#b8860b' }, L); }
      if (i === 1) { S('ellipse', { cx: x + 109, cy: 184, rx: 98, ry: 66, fill: RED, 'fill-opacity': .42 }, L); [57, 109, 161].forEach(function (d) { S('path', { d: 'M' + (x + d - 9) + ',104 C' + (x + d - 12) + ',140 ' + (x + d - 14) + ',180 ' + (x + d) + ',192 C' + (x + d + 14) + ',180 ' + (x + d + 12) + ',140 ' + (x + d + 9) + ',104 Z', fill: PUS, stroke: '#b8860b' }, L); }); S('path', { d: 'M' + (x + 30) + ',214 C' + (x + 70) + ',192 ' + (x + 150) + ',192 ' + (x + 190) + ',214 C' + (x + 150) + ',236 ' + (x + 70) + ',236 ' + (x + 30) + ',214 Z', fill: PUS, stroke: '#b8860b' }, L); }
      if (i === 2) { S('path', { d: 'M' + (x + 34) + ',104 C' + (x + 36) + ',92 ' + (x + 60) + ',92 ' + (x + 70) + ',94 L' + (x + 150) + ',94 C' + (x + 160) + ',92 ' + (x + 184) + ',92 ' + (x + 186) + ',104 L' + (x + 186) + ',164 L' + (x + 34) + ',164 Z', fill: RED, 'fill-opacity': .62, stroke: RED, 'stroke-width': 2.6 }, L); [[50, 122], [90, 140], [130, 120], [168, 142]].forEach(function (p, k) { S('path', { d: 'M' + (x + p[0] - 12) + ',' + p[1] + ' q8,-9 16,0 t16,0', fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .85 }, L); }); K.text(L, x + 109, 156, '淋巴管网', { size: 12.5, bold: true, anchor: 'middle', cls: 'halo' }); }
      if (i === 3) { var gd = S('radialGradient', { id: 'cel' }, L); S('stop', { offset: '0', 'stop-color': RED, 'stop-opacity': .85 }, gd); S('stop', { offset: '1', 'stop-color': RED, 'stop-opacity': 0 }, gd); S('ellipse', { cx: x + 109, cy: 200, rx: 128, ry: 82, fill: 'url(#cel)' }, L); [[60, 210], [104, 224], [150, 206], [124, 194]].forEach(function (p) { S('ellipse', { cx: x + p[0], cy: p[1], rx: 13, ry: 7, fill: PUS, 'fill-opacity': .7 }, L); }); }
      q.show(G, 100 + i * 200); q.show(L, 700 + i * 1700); F.push(L);
    });
    var gr = K.grid(g, { x: 20, y: 296, cols: [84, 209, 209, 209, 209], rh: 32, hh: 30, size: 13.5, head: ['', '疖', '痈', '丹毒', '急性蜂窝织炎'], hcolor: function (i) { return [null, C.amber, C.orange, C.red, C.purple][i]; }, rows: [
      ['致病菌', '金黄色葡萄球菌', '金黄色葡萄球菌', '乙型溶血性链球菌', '溶血性链球菌为主，金葡菌次之'], ['部位', '单个毛囊；头面颈背', '多个相邻毛囊；项背部', '皮肤淋巴管网；下肢', '皮下、筋膜下、肌间隙'], ['界限', '较局限，有脓栓', '紫褐色、蜂窝状脓头', '边界清楚，微隆起', '界限不清，弥漫扩散'], ['化脓', '会', '会，中央坏死', '很少坏死化脓', '会'], ['复发', '反复发为疖病', '—', '易复发，可成象皮肿', '—'], ['处理', '热敷；忌挤压', '“+”“++”切开', '硫酸镁湿敷加青霉素', '抗菌药；成脓切开']], boldCell: function (r, c) { return r === 0 || r === 2; }, color: function (r, c) { return r === 2 && c > 2 ? C.acc : null; } });
    q.show(gr.g, 1200); [0, 1, 2, 3].forEach(function (i) { q.at(1600 + i * 1700, function () { gr.hlCol(i + 1); }); }); q.at(8600, function () { gr.hlCol(-1); });
  }
  function figFace(F, q) {
    var cx = 210; S('ellipse', { cx: cx, cy: 190, rx: 112, ry: 146, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, F); S('path', { d: 'M100,166 C96,74 160,36 210,36 C260,36 324,74 320,166 C300,110 264,92 210,92 C156,92 120,110 100,166 Z', fill: '#4a382e' }, F);
    [[-44, 172], [44, 172]].forEach(function (p) { S('ellipse', { cx: cx + p[0], cy: p[1], rx: 19, ry: 10, fill: '#fff', stroke: 'var(--skin-edge)' }, F); S('circle', { cx: cx + p[0], cy: p[1], r: 6, fill: '#3b2c22' }, F); });
    S('path', { d: 'M203,176 C200,206 190,224 194,232 C202,240 218,240 226,232 C230,224 220,206 217,176', fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, F); S('path', { d: 'M178,268 C194,258 204,262 210,264 C216,262 226,258 242,268 C226,282 194,282 178,268 Z', fill: '#b5544a' }, F);
    var tri = S('path', { d: 'M210,150 L160,280 L260,280 Z', fill: RED, 'fill-opacity': .32, stroke: RED, 'stroke-width': 2.4, 'stroke-dasharray': '7 4' }, F); K.text(F, cx, 306, '危险三角区', { size: 15, bold: true, anchor: 'middle', color: C.red, cls: 'halo' });
    S('circle', { cx: 226, cy: 246, r: 7, fill: PUS, stroke: '#b8860b' }, F);
    var fl = K.flow(F, 'M226,246 C236,210 196,196 190,170 C186,150 200,136 208,124', 7, { color: 'var(--cn)', r: 4.4, period: 2600 }), t = X.tag(F, 208, 122, 258, 76, '海绵窦', { color: C.purple, size: 15 }), t2 = X.tag(F, 190, 168, 96, 214, '内眦静脉\n眼静脉', { color: C.purple, size: 13 });
    q.show(t2, 1200); q.show(t, 2000); q.show(K.text(F, cx, 376, '挤压鼻、上唇的疖', { size: 16, bold: true, anchor: 'middle' }), 2800); q.show(K.text(F, cx, 404, '→ 化脓性海绵状静脉窦炎', { size: 17, bold: true, anchor: 'middle', color: C.red }), 3400); q.show(K.text(F, cx, 432, '颜面肿胀、寒战高热、头痛、昏迷', { size: 14, anchor: 'middle' }), 4000);
    q.tick = function (t0) { fl.tick(t0); };
  }
  function figFinger(F, q) {
    // 末节手指矢状面
    S('path', { d: 'M20,150 L250,150 C330,150 384,186 384,222 C384,268 330,292 250,294 L20,294 Z', fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, F); S('path', { d: 'M236,150 C290,144 356,160 380,194 C350,184 300,176 240,176 Z', fill: 'color-mix(in srgb,var(--skin) 40%,#fff)', stroke: 'var(--skin-edge)' }, F);
    S('path', { d: 'M20,182 L146,180 C156,180 158,216 146,216 L20,214 Z M166,178 C180,176 260,182 300,190 C316,194 316,210 300,212 C260,214 180,220 166,218 C158,206 158,190 166,178 Z', fill: 'var(--bone)', stroke: 'var(--bone-edge)', 'stroke-width': 1.6 }, F);
    var pus = S('path', { d: 'M176,226 C230,220 300,220 330,214 C352,222 350,254 322,266 C270,282 214,284 180,276 C166,262 166,236 176,226 Z', fill: PUS, stroke: '#b8860b', 'stroke-width': 1.6 }, F);
    for (var i = 0; i < 8; i++) S('path', { d: 'M' + (186 + i * 20) + ',216 L' + (182 + i * 20) + ',284', stroke: 'var(--bone-edge)', 'stroke-width': 2.4 }, F);
    var ar = [[210, 250, 210, 226], [250, 252, 250, 224], [290, 246, 290, 220]].map(function (a) { return K.arrow(F, a[0], a[1], a[2], a[3], { color: RED, w: 3.2 }); });
    var t1 = X.tag(F, 246, 268, 150, 334, '纵行纤维束分隔的小腔隙\n炎症散不开，张力骤升', { color: C.amber, size: 14, anchor: 'start' }), t2 = X.tag(F, 280, 200, 180, 112, '压迫血管 → 指骨缺血坏死、骨髓炎', { color: C.red, size: 14, anchor: 'start' });
    var cut = S('path', { d: 'M196,238 L318,232', stroke: '#fff', 'stroke-width': 5, 'stroke-dasharray': '10 6' }, F), t3 = K.text(F, 210, 414, '末节侧面纵切口', { size: 17, bold: true, anchor: 'middle', color: C.green }), t4 = K.text(F, 210, 442, '远端不过甲沟 1/2，近端不过指节横纹', { size: 14, anchor: 'middle' });
    q.show(t1, 1000); q.seq(ar, 1600, 250); q.show(t2, 2800); q.show(cut, 4600); q.show(t3, 4600); q.show(t4, 5200);
    K.text(F, 24, 48, '脓性指头炎：末节掌面皮下化脓', { size: 15, bold: true }); K.text(F, 24, 72, '多由甲沟炎加重或刺伤引起', { size: 13, cls: 't-mut' });
    q.tick = function (t) { pus.setAttribute('fill-opacity', (.7 + .3 * Math.sin(t / 260)).toFixed(2)); };
  }
  function figSsi(F, q) {
    var sk = A.skin(F, 30, 70, 360, { h: 236, hairs: [.12, .88] });
    S('path', { d: 'M196,70 L206,306 L214,306 L224,70 Z', fill: 'var(--pan)', opacity: .85 }, F); var a = S('path', { d: 'M150,70 L270,70 C268,140 250,190 230,196 L190,196 C170,190 152,140 150,70 Z', fill: RED, 'fill-opacity': .5, stroke: RED, 'stroke-width': 2 }, F), b = S('path', { d: 'M176,238 L244,238 C262,262 262,290 250,306 L170,306 C158,290 158,262 176,238 Z', fill: '#8e3bd0', 'fill-opacity': .55, stroke: '#c08cff', 'stroke-width': 2 }, F);
    var t1 = X.tag(F, 262, 130, 296, 48, '表浅：皮肤、皮下组织\n术后 30 天内', { color: C.red, size: 14, anchor: 'start' }), t2 = X.tag(F, 212, 282, 150, 344, '深部：肌肉、深筋膜\n无植入物 30 天，有植入物 1 年内', { color: C.purple, size: 14, anchor: 'start' });
    t1.setAttribute('transform', 'translate(-96,0)');
    q.show(a, 700); q.show(t1, 1000); q.show(b, 2400); q.show(t2, 2700); var bar = S('g', null, F); K.text(bar, 210, 424, '多在缝合后 3–7 天发生', { size: 17, bold: true, anchor: 'middle', color: C.acc }); K.text(bar, 210, 450, '发生率 1%–20%', { size: 14, anchor: 'middle' }); q.show(bar, 4000);
  }
  function drawSepsis(g, q) {
    var B = [['疑似或确诊感染', C.blue, 20, 190], ['qSOFA ≥2 分', C.amber, 244, 170], ['SOFA 比基线高 ≥2 分', C.orange, 448, 200], ['脓毒症', C.red, 682, 110], ['脓毒症休克', C.purple, 826, 114]].map(function (b, i) { var x = K.box(g, b[2], 62, b[3], 54, b[0], { color: b[1], size: 16, sw: 2 }); q.show(x, 300 + i * 900); return x; });
    for (var i = 0; i < 4; i++) q.show(K.link(g, B[i], B[i + 1], { color: C.mut, w: 2.6 }), 900 + i * 900);
    q.show(K.text(g, 330, 140, '呼吸 ≥22、意识改变、收缩压 ≤100', { size: 13, anchor: 'middle', cls: 't-mut' }), 1400); q.show(K.text(g, 938, 140, '扩容后仍要升压药维持 MAP ≥65，且乳酸 >2', { size: 13, anchor: 'end', cls: 't-mut' }), 4200);
    var gr = K.grid(g, { x: 20, y: 160, cols: [130, 240, 330, 220], rh: 46, hh: 32, size: 14, head: ['病原', '常继发于', '特点', '记住一个词'], rows: [['革兰氏阴性菌', '腹腔感染、大面积烧伤', '较重；低温、低白细胞、低血压；休克多', '三低'], ['革兰氏阳性菌', '严重的痈、蜂窝织炎', '高热、皮疹、转移性脓肿；多为金葡菌', '转移性脓肿'], ['厌氧菌', '各类脓肿、会阴部感染', '常与需氧菌混合；组织坏死明显', '特殊腐臭味'], ['真菌', '长期广谱抗生素、免疫抑制剂', '结膜瘀斑、视网膜絮样斑等栓塞表现', '栓塞']], color: function (r, c) { return c === 3 || c === 0 ? [C.red, C.purple, C.amber, C.teal][r] : null; }, boldCell: function (r, c) { return c === 3; } });
    q.show(gr.g, 3000); gr.rows.forEach(function (r, i) { q.at(4400 + i * 900, function () { gr.hlRow(i); }); }); q.at(8200, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 392, w: 920, h: 134, fill: true, t0: 5400, step: 900, cards: [['早期复苏', ['3 小时内晶体液 **≥30 ml/kg**；MAP 目标 **65 mmHg**'], C.blue], ['抗微生物', ['休克或高度可疑：**1 小时内**用药；用药前留培养'], C.green], ['控制感染源', ['引流脓肿、清除坏死；导管感染**先拔导管**'], C.orange], ['辅助', ['持续用升压药：氢化可的松 **200 mg/d**；Hb <70 输血；血糖 <10'], C.purple]] });
  }

  /* ---------- 破伤风 ---------- */
  function drawTet(g, q) {
    S('rect', { x: 20, y: 52, width: 500, height: 330, rx: 14, class: 'pc' }, g); S('rect', { x: 44, y: 330, width: 452, height: 12, rx: 4, fill: 'var(--mut)', opacity: .6 }, g);
    var B = S('g', null, g), body = S('path', { fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 48, 'stroke-linecap': 'round' }, B), b2 = S('path', { fill: 'none', stroke: 'var(--skin)', 'stroke-width': 45, 'stroke-linecap': 'round' }, B), leg = S('path', { fill: 'none', stroke: 'var(--skin)', 'stroke-width': 26, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, B), arm = S('path', { fill: 'none', stroke: 'var(--skin2)', 'stroke-width': 17, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, B), sh = S('path', { fill: 'none', stroke: '#5d7fa8', 'stroke-width': 45, 'stroke-linecap': 'butt' }, B);
    var hd = S('g', null, B); S('circle', { r: 31, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.5 }, hd); S('path', { d: 'M-30,-6 C-34,18 -14,34 6,30 C-8,20 -20,10 -30,-6 Z', fill: '#4a382e' }, hd); S('circle', { cx: 6, cy: -12, r: 3, fill: '#2a1f19' }, hd); S('path', { d: 'M20,-14 l9,3 l-8,6', fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, hd); S('path', { d: 'M12,6 q8,-6 14,-10 M13,9 q7,-2 13,-8', fill: 'none', stroke: '#8a2f28', 'stroke-width': 2.2 }, hd);
    K.text(g, 40, 84, '角弓反张：背肌比腹肌有力', { size: 15, bold: true, color: C.red }); var tr = K.text(g, 40, 108, '光、声、接触、饮水都能诱发；发作时神志清楚', { size: 13.5, cls: 't-mut' });
    var M = ['咀嚼肌', '面部表情肌', '颈肌', '背腹肌', '四肢肌', '膈肌'], SG = ['张口困难', '苦笑面容', '颈强直、头后仰', '角弓反张', '屈膝弯肘', '呼吸暂停'];
    K.text(g, 540, 74, '受累顺序：从嘴往下', { size: 15.5, bold: true });
    M.forEach(function (m, i) { var y = 88 + i * 49, G = S('g', null, g), c = [C.red, C.red, C.orange, C.amber, C.amber, C.purple][i]; S('rect', { x: 540, y: y, width: 400, height: 42, rx: 9, fill: K.mix(c, 10), stroke: K.mix(c, 50) }, G); K.text(G, 556, y + 27, (i + 1) + '  ' + m, { size: 15.5, bold: true, color: c }); K.text(G, 924, y + 27, SG[i], { size: 15, anchor: 'end' }); q.show(G, 500 + i * 900); });
    X.row(g, q, { x: 20, y: 394, w: 920, h: 132, fill: true, t0: 6000, step: 900, cards: [['为什么得病', ['破伤风梭菌：**专性厌氧、革兰氏阳性**，芽胞耐煮沸', '伤口深、外口小、有坏死 = 缺氧环境'], C.blue], ['为什么抽', ['**痉挛毒素**抑制突触释放抑制性递质，运动神经元失控兴奋'], C.purple], ['时间与死因', ['潜伏期一般 **7–8 天**，越短预后越差', '死因：**窒息**、心衰、肺部并发症'], C.red]] });
    q.tick = function (t) {
      var u = pr(t, 600, 4200) * (1 + .05 * Math.sin(t / 70) * (t % 3000 > 1800 ? 1 : 0)), top = 306 - 112 * u, d = 'M150,' + (306 - 20 * u).toFixed(1) + ' Q250,' + (top - 30 * u).toFixed(1) + ' 340,' + (306 - 34 * u).toFixed(1);
      body.setAttribute('d', d); b2.setAttribute('d', d); var kx = 412, ky = 306 - 22 * u; leg.setAttribute('d', 'M340,' + (306 - 34 * u).toFixed(1) + ' L' + kx + ',' + (ky - 6).toFixed(1) + ' L470,316'); sh.setAttribute('d', 'M300,' + (306 - 62 * u).toFixed(1) + ' L344,' + (306 - 34 * u).toFixed(1)); arm.setAttribute('d', 'M180,' + (300 - 46 * u).toFixed(1) + ' L' + (222 - 8 * u).toFixed(1) + ',' + (308 - 100 * u).toFixed(1) + ' L' + (254 - 26 * u).toFixed(1) + ',' + (300 - 140 * u * .92).toFixed(1)); hd.setAttribute('transform', 'translate(' + (104 + 4 * u).toFixed(1) + ',' + (300 - 2 * u).toFixed(1) + ') rotate(' + (-62 - 62 * u).toFixed(1) + ')');
    };
  }
  function drawTetx(g, q) {
    var gr = K.grid(g, { x: 20, y: 56, cols: [230, 330, 360], rh: 70, hh: 38, size: 17, hsize: 16, head: ['', '预防（没发病）', '治疗（已发病）'], hcolor: function (i) { return [null, C.green, C.red][i]; }, rows: [['抗毒素 TAT', '1500–3000 IU，皮下注射，约 10 天有效', '1 万–6 万 IU，肌注加静滴'], ['免疫球蛋白 TIG', '250–500 IU，肌内注射（最佳）', '3000–6000 IU，一般一次肌注']], boldCell: function () { return true; }, color: function (r, c) { return c === 1 ? C.green : c === 2 ? C.red : null; } });
    q.show(gr.g, 200); q.at(1000, function () { gr.hlRow(0); }); q.at(3000, function () { gr.hlRow(1); }); q.at(5000, function () { gr.hlRow(-1); });
    X.row(g, q, { x: 20, y: 248, w: 920, h: 278, fill: true, t0: 2600, step: 1300, cards: [
      ['预防三件事', ['**早期彻底清创**，改善局部循环，去掉缺氧环境', '**主动免疫**：破伤风类毒素，免疫稳定', '**被动免疫**：伤前没打过类毒素的，尽早用 TAT 或 TIG；深部伤口 1 周后可追加 1 次', 'TAT 用前必须**皮试**，过敏者脱敏注射'], C.green],
      ['治疗五步', ['伤口处理：清除坏死、敞开引流', '**抗毒素中和游离毒素**：越早越好，加大剂量没有意义', '抗菌药：**首选青霉素**，或甲硝唑 2.5 g/d', '镇静解痉：地西泮、苯巴比妥、水合氯醛；重者冬眠合剂、硫喷妥钠', '隔离病室，避免光、声刺激'], C.red],
      ['防并发症', ['重症**尽早气管切开**，防窒息', '高热量、高蛋白、高维生素，调整水电解质', '病后**不能终身免疫**：确诊 1 个月后补打类毒素 0.5 ml'], C.purple]] });
  }
  function figGas(F, q) {
    // 小腿横断面
    var cx = 206, cy = 196; S('circle', { cx: cx, cy: cy, r: 148, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, F); S('circle', { cx: cx, cy: cy, r: 139, fill: 'var(--fat)' }, F); S('circle', { cx: cx, cy: cy, r: 116, fill: 'var(--musc)', stroke: 'var(--dura)', 'stroke-width': 4 }, F);
    S('path', { d: 'M206,80 L206,312 M92,196 L320,196', stroke: 'var(--dura)', 'stroke-width': 3, opacity: .7 }, F); S('circle', { cx: 176, cy: 160, r: 25, fill: 'var(--bone)', stroke: 'var(--bone-edge)', 'stroke-width': 3 }, F); S('circle', { cx: 262, cy: 214, r: 14, fill: 'var(--bone)', stroke: 'var(--bone-edge)', 'stroke-width': 3 }, F);
    var nec = S('path', { d: Sh.smooth([[110, 230], [150, 206], [214, 214], [240, 252], [206, 304], [146, 292]], true), fill: '#5a1f16', 'fill-opacity': .92 }, F), bub = [], i; for (i = 0; i < 22; i++) { var a = i * 2.4, r = 14 + (i * 37 % 60); bub.push(S('circle', { cx: 176 + Math.cos(a) * r, cy: 254 + Math.sin(a) * r * .66, r: 3 + i % 5, fill: 'var(--pan)', 'fill-opacity': .75, stroke: '#cfd8dc', 'stroke-width': 1 }, F)); }
    q.show(nec, 600); var t1 = X.tag(F, 190, 262, 60, 376, '气泡：硫化氢、氮气 → 捻发感', { color: C.teal, size: 14, anchor: 'start' }), t2 = X.tag(F, 126, 246, 60, 404, '肌肉砖红、如熟肉，切面不出血、不收缩', { color: C.red, size: 14, anchor: 'start' }); q.show(t1, 2400); q.show(t2, 3400);
    K.text(F, 210, 32, '筋膜下肌肉大片坏死', { size: 16, bold: true, anchor: 'middle' }); q.show(K.text(F, 210, 444, '伤口恶臭，皮肤大理石样斑纹', { size: 15, bold: true, anchor: 'middle', color: C.amber }), 4400);
    q.tick = function (t) { bub.forEach(function (b, k) { var u = cl((t - 1000 - k * 90) / 900, 0, 1); b.setAttribute('opacity', u); b.setAttribute('r', ((3 + k % 5) * (.6 + .4 * u) + .5 * Math.sin(t / 400 + k)).toFixed(1)); }); };
  }
  function drawVs(g, q) {
    var gr = K.grid(g, { x: 20, y: 56, cols: [150, 385, 385], rh: 47, hh: 38, size: 15, hsize: 17, head: ['', '破伤风', '气性坏疽'], hcolor: function (i) { return [null, C.red, C.purple][i]; }, rows: [['病原', '破伤风梭菌（厌氧、G⁺）', '产气荚膜梭菌等（厌氧、G⁺ 粗大杆菌）'], ['坏在哪', '神经：痉挛毒素', '肌肉：外毒素、卵磷脂酶'], ['潜伏期', '一般 7–8 天', '短，发展急剧'], ['典型表现', '张口困难 → 苦笑面容 → 角弓反张', '伤口胀裂样剧痛、捻发感、恶臭'], ['神志', '清楚', '中毒症状重'], ['诊断', '靠临床表现，化验难诊断', '涂片见粗大杆菌，X 线软组织积气'], ['首选药', '青霉素加抗毒素', '青霉素每日 1000 万 U 以上'], ['关键处理', '控制痉挛、保持气道', '急诊广泛切开清创，必要时截肢；高压氧']], boldCell: function (r) { return r === 3 || r === 7; } });
    q.show(gr.g, 200); gr.rows.forEach(function (r, i) { q.at(900 + i * 950, function () { gr.hlRow(i); }); }); q.at(8800, function () { gr.hlRow(-1); });
    X.banner(g, q, 20, 480, 920, '共同点', '都要**缺氧环境**，预防都靠**早期彻底清创**；对气性坏疽，**氨基糖苷类无效**', 8600, { size: 15 });
  }
  function drawAbx(g, q) {
    X.row(g, q, { x: 20, y: 56, w: 920, h: 150, fill: true, t0: 300, step: 1100, cards: [['清洁手术', ['一般**不用**预防药', '例外：范围大时间长、头颅心脏眼、植入物、高危人群'], C.green], ['清洁-污染手术', ['经呼吸道、消化道、泌尿道、女性生殖道', '**需要**预防用药'], C.amber], ['污染手术', ['胃肠、胆道、尿路内容大量溢出，开放伤未清创', '**需要**预防用药'], C.red]] });
    var ch = S('g', null, g); S('line', { x1: 60, x2: 900, y1: 270, y2: 270, stroke: 'var(--mut)', 'stroke-width': 4 }, ch); S('rect', { x: 180, y: 258, width: 270, height: 24, rx: 6, fill: K.mix(C.green, 60) }, ch); K.text(ch, 315, 246, '切皮前 30–120 分钟静脉给药', { size: 16, bold: true, anchor: 'middle', color: C.green }); S('line', { x1: 540, x2: 540, y1: 246, y2: 294, stroke: C.red, 'stroke-width': 4 }, ch); K.text(ch, 540, 316, '切皮', { size: 15, bold: true, anchor: 'middle', color: C.red }); S('circle', { cx: 780, cy: 270, r: 11, fill: C.amber }, ch); K.text(ch, 780, 246, '追加一次', { size: 15, bold: true, anchor: 'middle', color: C.amber }); K.text(ch, 780, 316, '手术 >3 小时、失血 >1500 ml、留置人造物', { size: 13.5, anchor: 'middle' }); q.show(ch, 3600);
    X.row(g, q, { x: 20, y: 338, w: 920, h: 188, fill: true, t0: 5000, step: 900, cards: [['联合用药的指征', ['病因未明的严重感染', '单药控制不了的混合或严重感染', '长期用药易耐药（结核）', '减少毒性大的药物剂量'], C.blue], ['给药方式', ['浓度依赖（氨基糖苷、喹诺酮）：**每日 1 次**', '时间依赖（青霉素、头孢）：**一日多次**', '一般 5–7 天；骨髓炎、植入物 6–12 周'], C.purple], ['特殊人群', ['**喹诺酮**：18 岁以下、孕妇不用', '**四环素**：8 岁以下、孕妇不用', '孕妇可用 β-内酰胺类；哺乳期用药要停哺乳'], C.red]] });
  }

  X.page({
    title: '外科感染图解', sub: '第八章：四种浅部感染、手部感染、切口感染、脓毒症、破伤风与气性坏疽、抗菌药物原则',
    items: [
      { id: 'four', name: '疖、痈、丹毒、蜂窝织炎', short: '四种浅部感染', group: '浅部感染', ref: '49–52', exam: ['经典原题'], tourMs: 12500, draw: drawFour, title: '四种浅部感染：在哪一层，界限清不清', cap: '疖痈在毛囊，丹毒在淋巴管网、界限清，蜂窝织炎在皮下、界限不清',
        grid: [['', '疖', '痈', '丹毒', '蜂窝织炎'], [['致病菌', '金葡菌', '金葡菌', '乙型溶血性链球菌', '溶血性链球菌为主'], ['部位', '单个毛囊', '多个毛囊，项背', '皮肤淋巴管网，下肢', '皮下、筋膜下'], ['界限', '局限', '紫褐色蜂窝状', '**清楚**', '**不清**'], ['化脓', '有脓栓', '多个脓头', '很少', '可化脓'], ['处理', '忌挤压', '“+”“++”切开引流', '青霉素', '抗菌药，成脓切开']]],
        key: '丹毒：乙型溶血性链球菌，下肢，边界清楚，不化脓，易复发', warn: '常考丹毒。第 10 版写“病变多见于下肢”，不化脓、边界清；蜂窝织炎正好相反：弥漫、界限不清。' },
      { id: 'face', name: '疖与痈的处理', short: '疖痈处理', group: '浅部感染', ref: '49–50', fig: figFace, title: '疖忌挤压，痈要切开', cap: '危险三角区的疖一挤，细菌经内眦静脉进海绵窦', cards: [
        ['疖', ['红肿期热敷、理疗；有脓点可剔出脓栓，**禁忌挤压**', '短期反复或多处发：**疖病**，查血糖'], C.amber],
        ['痈', ['项背部“对口疔”“搭背疮”；疼痛较轻、全身反应重', '有脓点、紫褐色或破溃：**“+”或“++”切口**，切缘到健康组织，深达痈底部', '初期 50% 硫酸镁湿敷'], C.orange],
        ['什么时候用抗菌药', ['痈，或疖伴发热、头痛；**面疖、唇痈**；并发淋巴管炎', '首选青霉素类或头孢；糖尿病控制血糖'], C.blue]], key: '面疖、唇痈不挤、不切，早用抗菌药' },
      { id: 'cellu', name: '蜂窝织炎的几个特殊类型', short: '蜂窝织炎', group: '浅部感染', ref: '50–51', fw: 380, fig: function (F, q) { var sk = A.skin(F, 20, 60, 340, { h: 210, hairs: [.15, .85] }), i, bb = []; var gd = S('radialGradient', { id: 'cel2' }, F); S('stop', { offset: '0', 'stop-color': RED, 'stop-opacity': .8 }, gd); S('stop', { offset: '1', 'stop-color': RED, 'stop-opacity': 0 }, gd); var e = S('ellipse', { cx: 190, cy: 180, rx: 40, ry: 30, fill: 'url(#cel2)' }, F); for (i = 0; i < 12; i++) bb.push(S('circle', { cx: 90 + i * 18, cy: 168 + (i * 29 % 48), r: 4 + i % 3, fill: 'var(--pan)', stroke: '#cfd8dc', opacity: 0 }, F)); K.text(F, 190, 304, '皮下弥漫扩散，界限不清', { size: 16, bold: true, anchor: 'middle', color: C.red }); q.show(K.text(F, 190, 336, '产气性：混合菌感染，皮下捻发感', { size: 14.5, bold: true, anchor: 'middle', color: C.teal }), 3400); q.show(K.text(F, 190, 360, '不侵犯肌层（和气性坏疽的区别）', { size: 14, anchor: 'middle' }), 4000); q.show(K.text(F, 190, 412, '颌面部：尽早切开减压', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }), 5000); q.show(K.text(F, 190, 436, '防喉头水肿压迫气管', { size: 14, anchor: 'middle' }), 5000); q.tick = function (t) { var u = pr(t, 500, 3200); e.setAttribute('rx', 40 + 160 * u); e.setAttribute('ry', 30 + 70 * u); bb.forEach(function (b, k) { b.setAttribute('opacity', cl((t - 3200 - k * 60) / 400, 0, 1)); }); }; }, cards: [
        ['为什么扩散快', ['溶血性链球菌产生**溶血素、链激酶、透明质酸酶**，炎症不易局限', '金葡菌产生凝固酶，病变较局限'], C.purple],
        ['产气性皮下蜂窝织炎', ['腹壁、会阴多见；重者即**坏死性筋膜炎**', '多处小切口减压，3% 过氧化氢冲洗，**及时隔离**'], C.teal],
        ['新生儿皮下坏疽', ['金葡菌；背部、臀部受压处；皮下有**浮动感**', '起病急、发展快'], C.orange],
        ['颌面部蜂窝织炎', ['小儿多见，可致**喉头水肿、窒息**，尽早切开'], C.red]], key: '蜂窝织炎一般等成脓再切；颌面部和产气性不等' },
      { id: 'finger', name: '甲沟炎与脓性指头炎', short: '脓性指头炎', group: '手部感染', ref: '53–54', fig: figFinger, title: '脓性指头炎：张力高，早切开', cap: '末节侧面纵切口，不作鱼口状；神经阻滞麻醉，不在病变旁浸润', cards: [
        ['为什么特别痛', ['末节**纵行纤维束**把皮下分成小腔隙，感染散不开、张力高', '压迫血管和神经末梢 → **指骨缺血坏死、骨髓炎**'], C.red],
        ['什么时候切', ['剧痛、明显肿胀、伴全身症状就切，**不等波动感**'], C.orange],
        ['怎么切', ['末节**侧面纵切口**：远端不超过甲沟 1/2，近端不超过指节横纹', '**不作鱼口状切口**，瘢痕影响功能；有死骨片去掉'], C.green],
        ['麻醉', ['**指根神经阻滞**或全麻；不在病变旁浸润，也**不加肾上腺素**'], C.blue]], key: '化脓性腱鞘炎：患指均匀肿胀、半屈，被动伸指剧痛，也要早切开', warn: '手掌皮肤厚，掌侧的感染常表现为手背肿，别误诊为手背感染。' },
      { id: 'ssi', name: '切口感染', short: '切口感染', group: '手部感染', ref: '55–56', fig: figSsi, title: '切口感染：浅 30 天，深看有没有植入物', cap: '缝合后 3–7 天多见；预防用药在切皮前 30–120 分钟', cards: [
        ['分两种', ['表浅：术后 **30 天内**，只到皮肤或皮下', '深部：无植入物 **30 天内**，有植入物 **1 年内**，累及肌肉和深筋膜'], C.red],
        ['处理', ['**敞开引流**最重要，引流后一般不必用抗菌药', '有全身炎症或器官间隙感染：按培养结果用药', '植入物感染尽早取出'], C.green],
        ['预防', ['控制血糖、纠正营养不良', '非清洁手术或高危清洁手术：切皮前 **30–120 分钟**静脉用药', '手术 **>3 小时**、失血 **>1500 ml** 术中追加', '不留死腔，缝合前盐水冲洗'], C.blue]], key: '预防用药要在切皮前给，术后再长期用没有意义' },
      { id: 'sepsis', name: '脓毒症', short: '脓毒症', group: '全身感染', ref: '56–58', exam: ['2026.01 单选'], tourMs: 13000, draw: drawSepsis, title: '脓毒症：感染 + 器官功能障碍', cap: 'qSOFA ≥2 → SOFA 升高 ≥2 = 脓毒症；阴性菌“三低”',
        cards: [['诊断', ['qSOFA **≥2 分**（呼吸 ≥22 次/分、意识改变、收缩压 ≤100 mmHg）→ 再做 SOFA', 'SOFA 比基线升高 **≥2 分** = 脓毒症', '充分补液后仍需升压药维持 MAP ≥65 且乳酸 >2 mmol/L = **脓毒症休克**'], C.red], ['治疗四块', ['早期复苏：3 小时内晶体 ≥30 ml/kg', '抗微生物：1 小时内', '控制感染源：引流、拔导管', '辅助：氢化可的松 200 mg/d、Hb <70 输血、血糖上限 <10 mmol/L、小潮气量 6 ml/kg'], C.blue]],
        grid: [['病原', '继发于', '特点'], [['G⁻ 菌', '腹腔感染、烧伤', '**三低**：低温、低白细胞、低血压；休克多'], ['G⁺ 菌', '痈、蜂窝织炎', '高热、皮疹、**转移性脓肿**'], ['厌氧菌', '脓肿、会阴感染', '特殊**腐臭味**，常混合感染'], ['真菌', '长期广谱抗生素', '**栓塞**表现']]], key: '现在革兰氏阴性菌脓毒症已明显多于阳性菌', warn: '2026.01 单选：“不包括厌氧菌造成的感染”是错的。脓毒症可由 G⁺、G⁻、厌氧菌、真菌引起。', diff: 'qSOFA 三项（呼吸 ≥22 次/分、意识改变、收缩压 ≤100 mmHg）是国际定义，第 10 版 p56 只写“qSOFA ≥2 分”，没有列出三项内容。' },
      { id: 'tet', name: '破伤风：怎么认', short: '破伤风表现', group: '特异性感染', ref: '58–59', exam: ['押题：简答'], tourMs: 13000, draw: drawTet, title: '破伤风：从张口困难到角弓反张', cap: '最先是咀嚼肌，最后是膈肌；神志始终清楚；死于窒息',
        cards: [['典型表现', ['肌强直基础上的**阵发性痉挛**，神志清楚', '咀嚼肌（张口困难）→ 表情肌（苦笑）→ 颈（强直后仰）→ 背腹（角弓反张）→ 四肢 → 膈肌（呼吸暂停）'], C.red], ['诊断与鉴别', ['主要靠**临床表现**', '化脓性脑膜炎：无阵发性痉挛，高热、喷射性呕吐、脑脊液异常', '狂犬病：咬伤史，**吞咽肌**抽搐、恐水'], C.blue]], key: '最先受累的是咀嚼肌，最早的典型表现是张口困难' },
      { id: 'tetx', name: '破伤风：预防与治疗', short: '破伤风防治', group: '特异性感染', ref: '59–60', tourMs: 11500, draw: drawTetx, title: '破伤风：预防剂量和治疗剂量别混', cap: '预防 TAT 1500–3000 IU、TIG 250–500 IU；治疗 TAT 1–6 万 IU、TIG 3000–6000 IU',
        grid: [['', '预防', '治疗'], [['TAT', '1500–3000 IU 皮下，约 10 天有效', '1 万–6 万 IU 肌注加静滴'], ['TIG', '250–500 IU 肌注', '3000–6000 IU 肌注一次']]], ans: ['伤口处理：彻底清创，敞开引流', '抗毒素：TAT 1 万–6 万 IU 或 TIG 3000–6000 IU，中和游离毒素', '抗菌药：首选青霉素，可用甲硝唑', '控制和解除痉挛：隔离避刺激，地西泮、苯巴比妥、冬眠合剂等', '防治并发症：重症尽早气管切开，营养支持，水电解质平衡'], key: '抗毒素只能中和游离毒素，已和神经结合的中和不了，所以越早越好' },
      { id: 'gas', name: '气性坏疽', short: '气性坏疽', group: '特异性感染', ref: '60–61', fig: figGas, title: '气性坏疽：肌肉坏死、积气、恶臭', cap: '产气荚膜梭菌；X 线软组织积气；急诊广泛清创、大剂量青霉素、高压氧', cards: [
        ['诱因', ['开放骨折伴血管伤、挤压伤、止血带过久、石膏过紧、肛周会阴重伤'], C.blue],
        ['早期诊断三条', ['伤口**剧痛、肿胀、捻发感**，全身中毒重', '分泌物涂片：**革兰氏阳性粗大杆菌**', 'X 线：伤处**软组织间积气**'], C.red],
        ['治疗', ['**急诊清创**：广泛多处切开，整块切除不收缩、不出血的肌肉', '整个肢体受累：果断**截肢**', '青霉素 **每日 1000 万 U 以上**；甲硝唑有效', '高压氧；全身支持'], C.green]], key: '氨基糖苷类对产气荚膜梭菌无效，是常见的错误选项' },
      { id: 'vs', name: '破伤风与气性坏疽对照', short: '两病对照', group: '特异性感染', ref: '58–61', tourMs: 12000, draw: drawVs, title: '同是厌氧菌：一个抽筋，一个烂肉', cap: '破伤风伤神经、神志清楚；气性坏疽伤肌肉、中毒重',
        grid: [['', '破伤风', '气性坏疽'], [['损害', '神经（痉挛毒素）', '肌肉坏死'], ['表现', '张口困难、苦笑、角弓反张', '剧痛、捻发感、恶臭'], ['诊断', '临床表现', '涂片加 X 线积气'], ['处理', '抗毒素、解痉、气管切开', '急诊清创、青霉素大剂量、高压氧']]], key: '预防都靠早期彻底清创' },
      { id: 'abx', name: '外科抗菌药物原则', short: '抗菌药原则', group: '特异性感染', ref: '61–63', tourMs: 12000, draw: drawAbx, title: '预防用药：什么手术用，什么时候给', cap: '清洁手术一般不用；切皮前 30–120 分钟；手术超 3 小时追加',
        cards: [['预防用药', ['清洁手术一般不用；**清洁-污染、污染手术**要用', '切皮前 **30–120 分钟**静脉给，手术超 3 小时、失血超 1500 ml 追加'], C.green], ['联合用药指征', ['病因未明的严重感染；单药控制不了的混合或严重感染；长期用药易耐药；减少毒性药物剂量'], C.blue], ['特殊人群', ['喹诺酮不用于 **18 岁以下**；四环素不用于 **8 岁以下**；孕妇避免喹诺酮、四环素、氨基糖苷'], C.red]], key: '抗菌药物不能取代引流' }
    ],
    tableName: '感染一表过',
    table: X.table(['病', '题眼', '首选处理'], [['疖', '单个毛囊，金葡菌', '忌挤压'], ['痈', '项背部、多个脓头、糖尿病', '“+”“++”切开'], ['丹毒', '下肢、界限清、不化脓、易复发', '青霉素'], ['蜂窝织炎', '界限不清、弥漫', '抗菌药，成脓切开'], ['脓性指头炎', '末节剧痛、张力高', '侧面纵切口'], ['化脓性腱鞘炎', '患指半屈、被动伸指剧痛', '早切开减压'], ['G⁻ 脓毒症', '三低', '扩容、抗菌、去病灶'], ['破伤风', '张口困难、角弓反张', '抗毒素、解痉、气管切开'], ['气性坏疽', '捻发感、恶臭、X 线积气', '急诊清创、青霉素、高压氧']]) + '<h3>破伤风剂量</h3>' + X.table(['', '预防', '治疗'], [['TAT', '1500–3000 IU', '1 万–6 万 IU'], ['TIG', '250–500 IU', '3000–6000 IU']]),
    quiz: [
      { id: 'four', q: '丹毒的致病菌是', o: ['金黄色葡萄球菌', '乙型溶血性链球菌', '大肠埃希菌', '表皮葡萄球菌'], a: 1, why: '丹毒是皮肤淋巴管网的急性炎症，由乙型溶血性链球菌引起。' },
      { id: 'four', q: '边界清楚、很少化脓、容易复发的浅部感染是', o: ['痈', '急性蜂窝织炎', '丹毒', '疖'], a: 2, why: '蜂窝织炎界限不清；疖、痈会化脓。' },
      { id: 'four', q: '痈与疖最主要的区别是', o: ['致病菌不同', '痈是多个相邻毛囊同时受累', '痈不化脓', '疖全身反应更重'], a: 1, why: '两者多由金葡菌引起，差别在受累毛囊的数目和范围。' },
      { id: 'face', q: '上唇疖被挤压后最危险的后果是', o: ['面部瘢痕', '化脓性海绵状静脉窦炎', '丹毒', '颌下淋巴结炎'], a: 1, why: '细菌经内眦静脉、眼静脉入颅内海绵窦。' },
      { id: 'cellu', q: '口底、颌面部急性蜂窝织炎应尽早切开，主要为了防止', o: ['败血症', '喉头水肿和窒息', '面瘫', '骨髓炎'], a: 1, why: '水肿可压迫气管。' },
      { id: 'finger', q: '脓性指头炎切开引流，正确的是', o: ['等出现波动感再切', '作鱼口状切口', '末节侧面纵切口', '在病变处局部浸润麻醉并加肾上腺素'], a: 2, why: '早切、侧面纵切；麻醉用指根神经阻滞，手指禁加肾上腺素。' },
      { id: 'finger', q: '手指感染中，患指半屈、被动伸指时剧痛，最可能是', o: ['甲沟炎', '脓性指头炎', '化脓性腱鞘炎', '丹毒'], a: 2, why: '腱鞘炎中、近节均匀肿胀，关节轻度屈曲，被动伸指痛加剧。' },
      { id: 'ssi', q: '有人工植入物的手术，深部切口感染的时限是术后', o: ['7 天内', '30 天内', '3 个月内', '1 年内'], a: 3, why: '无植入物 30 天，有植入物 1 年。' },
      { id: 'sepsis', q: '关于脓毒症，正确的是', o: ['不包括厌氧菌感染', '革兰氏阴性菌所致者可有低温、低白细胞、低血压', '革兰氏阳性菌已明显多于阴性菌', 'qSOFA ≥1 即可确诊'], a: 1, why: '2026.01 实考。阴性菌所致常见“三低”。' },
      { id: 'sepsis', q: '可疑静脉导管相关性脓毒症，首要措施是', o: ['加大抗菌药剂量', '拔除导管', '输血', '加用激素'], a: 1, why: '第 10 版 p58：拔除导管应属首要措施。' },
      { id: 'tet', q: '破伤风最先受累的肌群是', o: ['膈肌', '咀嚼肌', '背腹肌', '四肢肌'], a: 1, why: '最早表现为张口困难。' },
      { id: 'tet', q: '破伤风病人最常见的死亡原因是', o: ['窒息', '肾衰竭', '颅内出血', '高钾血症'], a: 0, why: '死因多为窒息、心力衰竭或肺部并发症，所以重症尽早气管切开。' },
      { id: 'tetx', q: '用 TAT 预防破伤风的常用剂量是', o: ['250–500 IU', '1500–3000 IU', '1 万–6 万 IU', '10 万 IU'], a: 1, why: '250–500 IU 是 TIG 的预防量；1 万–6 万 IU 是 TAT 治疗量。' },
      { id: 'tetx', q: '治疗破伤风使用抗毒素的目的是', o: ['杀灭细菌', '中和游离毒素', '解除肌痉挛', '中和已与神经结合的毒素'], a: 1, why: '只能中和游离毒素，所以要早用。' },
      { id: 'gas', q: '气性坏疽最关键的治疗是', o: ['高压氧', '大剂量青霉素', '急诊广泛切开清创', '输血'], a: 2, why: '清创是根本，青霉素和高压氧是配合治疗。' },
      { id: 'gas', q: '对产气荚膜梭菌无效的药物是', o: ['青霉素', '甲硝唑', '庆大霉素', '替硝唑'], a: 2, why: '氨基糖苷类已证实无效。' },
      { id: 'abx', q: '预防性抗菌药物应在', o: ['手术前一天', '切皮前 30–120 分钟', '手术结束时', '术后第 1 天'], a: 1, why: '第 10 版 p56。' },
      { id: 'abx', q: '16 岁泌尿系感染病人，应避免使用', o: ['头孢曲松', '阿莫西林', '左氧氟沙星', '磷霉素'], a: 2, why: '喹诺酮类影响骨骼发育，18 岁以下避免使用。' }
    ]
  });
})();
