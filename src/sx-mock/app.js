/* 外科学限时模拟卷：70 道选择 + 4 道简答 + 1 道病例（满分 100）；倒计时、题号导航、标记、交卷评分、简答和病例对照得分点自评、错题本 */
(function () {
  'use strict';
  var B = window.BANK, Q = new URLSearchParams(location.search);
  var MODE = Q.has('shot') ? 'shot' : (Q.has('embed') ? 'embed' : 'full'), TOUR = Q.has('tour'), DEMO = MODE === 'shot' || TOUR;
  var KEY = 'surgery-mock-v1', LET = 'ABCDE', TITLE = '外科学限时模拟卷', AR = B.areas;
  var SUB = '按 2026 年 1 月的题型组卷：选择 70 题 70 分、简答 4 题 20 分、病例 1 题 10 分；倒计时、题号导航、标记待查，交卷后选择题自动评分，简答和病例对照得分点自评。选择题库 ' + B.qs.length + ' 题，来自本系列各页面';
  var TN = { K: '知识题', C: '病例题', L: '串题', S: '简答题', B: '病例分析' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mmss(ms) { ms = Math.max(0, Math.round(ms / 1000)); var h = Math.floor(ms / 3600), m = Math.floor(ms % 3600 / 60), s = ms % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function pct(r, n) { return n ? Math.round(r / n * 100) : 0; }
  function half(v) { return Math.round(v * 2) / 2; }

  /* ---------- 题库 ---------- */
  var QS = {}, POOL = AR.map(function () { return { K: [], C: [] }; }), CH = {}, CK = [], SHORT = {}, CASE = {};
  B.qs.forEach(function (r) {
    var q = { id: r[0], t: r[1], p: r[2], code: r[3], ar: r[4], src: r[5], q: r[6], o: r[7], a: r[8], why: r[9], ck: r[10] }; QS[q.id] = q;
    if (q.t === 'L') { if (!CH[q.ck]) { CH[q.ck] = []; CK.push(q.ck); } CH[q.ck].push(q.id); } else POOL[q.ar][q.t].push(q.id);
  });
  B.short.forEach(function (s) { s.t = 'S'; s.pts = []; s.b.forEach(function (b) { s.pts.push({ h: b[0] }); b[1].forEach(function (x) { s.pts.push({ x: x, w: 1 }); }); }); SHORT['S/' + s.id] = s; });
  B.cases.forEach(function (c) {
    c.t = 'B'; c.pts = [{ h: '一、诊断' }, { x: c.dx, w: 3 }, { h: '诊断依据' }].concat(c.ev.map(function (e) { return { x: e, w: .6 }; }));
    c.ls.forEach(function (l) { c.pts.push({ h: l[0] }); l[1].forEach(function (x) { c.pts.push({ x: x, w: 1 }); }); }); CASE['B/' + c.id] = c;
  });
  function get(id) { return QS[id] || SHORT[id] || CASE[id]; }
  function isSub(id) { return id.charAt(1) === '/' && (id.charAt(0) === 'S' || id.charAt(0) === 'B'); }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function ansKey(q) { var t = q.o[q.a].replace(/[\s，。、；：（）()\-–]/g, ''); return t.length > 2 && !/^[\d.]+/.test(t) ? q.ar + '|' + t : ''; }
  // 从 list 抽 n 题：同一条目最多 1 题、同一页面不超过 cap、同一章节里正确答案一样的只出 1 题（避免撞考点）；avoid 里的排在最后
  function pick(list, n, r, cap, avoid, seen) {
    seen = seen || {};
    var order = shuffle(list.filter(function (id) { return !(avoid && avoid[id]); }), r).concat(shuffle(list.filter(function (id) { return avoid && avoid[id]; }), r)), out = [], per = {}, ent = {};
    order.forEach(function (id) { if (out.length >= n) return; var q = QS[id], e = q.p + '#' + q.code, k = ansKey(q); if (ent[e] || (k && seen[k]) || (per[q.p] || 0) >= cap) return; ent[e] = 1; if (k) seen[k] = 1; per[q.p] = (per[q.p] || 0) + 1; out.push(id); });
    order.forEach(function (id) { if (out.length < n && out.indexOf(id) < 0) out.push(id); });
    return out;
  }
  // 70 题的章节配额：总论 22、麻醉复苏 12、神外 8、颈乳 8、胸心 10、泌尿 10；其中两组串题 6 题，病例题约三分之一
  var QUOTA = [22, 12, 8, 8, 10, 10];
  function choice(r, av, chains) {
    var K = [], C = [], L = [], sn = {}; chains.forEach(function (k) { L = L.concat(CH[k]); }); L.forEach(function (id) { sn[ansKey(QS[id])] = 1; });
    QUOTA.forEach(function (n, a) { var m = n - L.filter(function (id) { return QS[id].ar === a; }).length, c = Math.min(Math.round(m / 3), POOL[a].C.length), cs = pick(POOL[a].C, c, r, 9, av, sn); C = C.concat(cs); K = K.concat(pick(POOL[a].K, m - cs.length, r, a === 0 ? 4 : 5, av, sn)); });
    return shuffle(K, r).concat(shuffle(C, r), L);
  }
  function subj(r, av) { var by = AR.map(function (_, a) { return shuffle(Object.keys(SHORT).filter(function (i) { return SHORT[i].area === a && !av[i]; }), r); }), as = shuffle([0, 1, 2, 3, 4, 5], r), out = []; for (var g = 0; g < 6 && out.length < 4; g++) as.forEach(function (a) { if (out.length < 4 && by[a][g] && out.every(function (o) { return SHORT[o].area !== a || g > 0; })) out.push(by[a][g]); }); return out; }
  var FIXED = (function () {
    var r = rng(20270103), av = {}, sv = {}, ck = shuffle(CK.slice(), r), cs = shuffle(Object.keys(CASE), r), out = [];
    for (var k = 0; k < 3; k++) { var ids = choice(r, av, [ck[k * 2], ck[k * 2 + 1]]); ids.forEach(function (i) { av[i] = 1; }); var s = subj(r, sv); s.forEach(function (i) { sv[i] = 1; }); out.push(ids.concat(s, [cs[k]])); }
    return out;
  })();
  var PAPERS = [
    { id: 'p1', name: '模拟卷一', tag: '固定卷', desc: '选择 70 + 简答 4 + 病例 1，满分 100', full: 1 },
    { id: 'p2', name: '模拟卷二', tag: '固定卷', desc: '选择 70 + 简答 4 + 病例 1，满分 100', full: 1 },
    { id: 'p3', name: '模拟卷三', tag: '固定卷', desc: '选择 70 + 简答 4 + 病例 1，满分 100', full: 1 },
    { id: 'rand', name: '随机组卷', tag: '每次不同', desc: '同样的题型和章节比例，重新抽题', full: 1 },
    { id: 'quick', name: '30 题快练', tag: '半小时', desc: '只做选择题，按章节比例抽 30 题' },
    { id: 'case', name: '病例选择专练', tag: '专练', desc: '6 组串题 + 病例选择题，共 40 题，练读题干' },
    { id: 'sub', name: '简答病例专练', tag: '专练', desc: '随机 4 道简答 + 1 道病例，写完对照得分点' },
    { id: 'wrong', name: '错题重练', tag: '错题本', desc: '以前做错或没做的选择题；做对一次就移出' }
  ].concat(AR.map(function (a, i) { return { id: 'a' + i, name: a, tag: '分模块', desc: '这一部分随机 30 题', area: i }; }));
  var PB = {}; PAPERS.forEach(function (p) { PB[p.id] = p; });
  function build(pid, seed) {
    var r = rng(seed), i;
    if (/^p\d$/.test(pid)) return FIXED[+pid[1] - 1].slice();
    if (pid === 'rand') return choice(r, {}, shuffle(CK.slice(), r).slice(0, 2)).concat(subj(r, {}), [shuffle(Object.keys(CASE), r)[0]]);
    if (pid === 'quick') { var o = []; [9, 5, 4, 3, 5, 4].forEach(function (n, a) { o = o.concat(pick(POOL[a].K.concat(POOL[a].C), n, r, 2)); }); return shuffle(o, r); }
    if (pid === 'case') { var all = []; POOL.forEach(function (p) { all = all.concat(p.C); }); var l = []; shuffle(CK.slice(), r).forEach(function (k) { l = l.concat(CH[k]); }); return pick(all, 40 - l.length, r, 12).concat(l); }
    if (pid === 'sub') return subj(r, {}).concat([shuffle(Object.keys(CASE), r)[0]]);
    if (PB[pid] && PB[pid].area != null) { i = PB[pid].area; return pick(POOL[i].K.concat(POOL[i].C), 30, r, 8); }
    if (pid === 'wrong') { var ids = Object.keys(st.wrong).filter(function (id) { return QS[id]; }).sort(function (x, y) { return st.wrong[y] - st.wrong[x]; }).slice(0, 70), lk = ids.filter(function (id) { return QS[id].t === 'L'; }).sort(); return ids.filter(function (id) { return QS[id].t !== 'L'; }).concat(lk); }
    return [];
  }
  function count(pid) { if (pid === 'wrong') return Math.min(70, Object.keys(st.wrong).filter(function (i) { return QS[i]; }).length); var P = PB[pid]; return P.full ? 75 : pid === 'case' ? 40 : pid === 'sub' ? 5 : 30; }

  /* ---------- 存储与计时 ---------- */
  var st = load();
  function blank() { return { cur: null, hist: [], wrong: {}, lim: 1 }; }
  function load() { if (DEMO) return blank(); try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.hist && s.wrong) return tidy(s); } catch (e) { } return blank(); }
  // 题库更新后，旧记录里可能有已经撤掉的题：去掉它们，免得打开旧成绩时报错
  function tidy(s) { var has = function (id) { return !!get(id); }; s.hist.forEach(function (h) { if (h.ids) h.ids = h.ids.filter(has); }); Object.keys(s.wrong).forEach(function (id) { if (!has(id)) delete s.wrong[id]; }); if (s.cur) { s.cur.ids = s.cur.ids.filter(has); s.cur.i = Math.min(s.cur.i, Math.max(0, s.cur.ids.length - 1)); if (!s.cur.ids.length) s.cur = null; } return s; }
  function save() { if (DEMO) return; if (st.cur && st.cur.run != null) st.cur.seen = now(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } }
  var manual = false, vt = 0;
  function now() { return manual ? vt : Date.now(); }
  function used(c) { return c.used + (c.run != null ? now() - c.run : 0); }
  function left(c) { return c.limit ? c.limit - used(c) : null; }
  var LIMS = [['不限时', 0, 0], ['标准', 120, 1], ['紧张', 90, .75]];
  function limitMs(pid, n) { var L = LIMS[st.lim]; if (!L[1]) return 0; return PB[pid] && PB[pid].full ? L[1] * 60000 : pid === 'sub' ? (st.lim === 1 ? 40 : 30) * 60000 : Math.round(n * L[2]) * 60000; }

  /* ---------- 界面 ---------- */
  var root = document.getElementById('app'), view = 'home', sel = 'p1', res = null, tab = 'wrong', dlg = null;
  function header() { return '<header class="top"><h1>' + TITLE + '<small>' + esc(SUB) + '</small></h1><a class="home" href="./">全部图解</a></header>'; }
  function fullLink() { return '<a id="full" href="' + location.href.split('?')[0].split('#')[0] + '#' + sel + '" target="_blank" rel="noopener">完整版 ↗</a>'; }
  function best(pid) { var b = null; st.hist.forEach(function (h) { if (h.pid !== pid) return; var v = total(h); v = v.got / v.max; if (b == null || v > b) b = v; }); return b; }
  function total(x) { var s = 0, m = 0, k; for (k in x.self || {}) { s += x.self[k]; m += k.charAt(0) === 'S' ? 5 : 10; } return { sub: s, subMax: m, got: x.right + s, max: x.n + m }; }
  function homeHTML() {
    var h = '', c = st.cur;
    if (c && !c.done) h += '<div class="mk-card mk-resume"><div class="mk-row" style="justify-content:space-between"><div><b>有一份未交卷的《' + esc(c.name) + '》</b><div class="mk-mut">已答 ' + doneN(c) + ' / ' + c.ids.length + ' 题，用时 ' + mmss(used(c)) + (c.limit ? '，剩余 ' + mmss(left(c)) : '') + '</div></div><div class="mk-row"><button class="mk-btn pri" data-act="resume">继续作答</button><button class="mk-btn" data-act="drop">放弃</button></div></div></div>';
    var P = PB[sel], n = count(sel), top = null; st.hist.forEach(function (x) { var t = total(x), v = t.got / t.max; if (top == null || v > top) top = v; });
    function cards(list) { return '<div class="mk-papers">' + list.map(function (p) { var m = count(p.id), b = best(p.id), dis = p.id === 'wrong' && !m; return '<button class="mk-paper' + (p.id === sel ? ' on' : '') + '" data-act="sel" data-id="' + p.id + '"' + (dis ? ' disabled' : '') + '><span class="tag">' + p.tag + '</span><b>' + esc(p.name) + '</b><span class="mk-mut">' + esc(p.desc) + '</span><span class="best">' + (dis ? '还没有错题' : b == null ? m + ' 题' : '最好 ' + Math.round(b * 100) + '%') + '</span></button>'; }).join('') + '</div>'; }
    h += '<div class="mk-card"><h2>选一套卷子</h2><div class="mk-hero"><div class="mk-stat"><b>' + st.hist.length + '</b><span>已交卷次数</span></div><div class="mk-stat"><b>' + (top == null ? '—' : Math.round(top * 100) + '%') + '</b><span>最好得分率</span></div><div class="mk-stat"><b>' + count('wrong') + '</b><span>错题本题数</span></div></div><div style="margin-top:12px">' + cards(PAPERS.slice(0, 8)) + '</div><h3>分模块练习</h3>' + cards(PAPERS.slice(8));
    h += '<div class="mk-detail" id="mk-detail"><div class="mk-row" style="justify-content:space-between;align-items:flex-start"><div><b style="font-size:17px">' + esc(P.name) + '</b> <span class="mk-mut">' + n + ' 题</span><div class="mk-mut" style="margin-top:4px">' + esc(P.desc) + '。交卷前不显示答案。</div></div></div>';
    h += '<div class="mk-row" style="margin-top:10px"><span class="mk-mut">限时：</span><span class="mk-seg">' + LIMS.map(function (x, i) { var m = i ? Math.round((function () { var o = st.lim; st.lim = i; var v = limitMs(sel, n) / 60000; st.lim = o; return v; })()) : 0; return '<button data-act="lim" data-v="' + i + '" class="' + (st.lim === i ? 'on' : '') + '">' + x[0] + (i ? ' ' + m + ' 分钟' : '') + '</button>'; }).join('') + '</span></div>';
    h += '<div class="mk-row" style="margin-top:12px"><button class="mk-btn pri" data-act="start"' + (n ? '' : ' disabled') + '>开始答题</button>' + (c && !c.done ? '<span class="mk-mut">开始新卷会放弃未交卷的那份</span>' : '') + '</div></div></div>';
    if (st.hist.length) h += '<div class="mk-card"><h2>交卷记录</h2><div class="mk-tw"><table class="mk-t"><tr><th>时间</th><th>试卷</th><th>总分</th><th>选择</th><th>简答和病例（自评）</th><th>用时</th><th></th></tr>' + st.hist.map(function (x, i) { return [x, i]; }).reverse().slice(0, 10).map(function (r) { var x = r[0], d = new Date(x.ts), t = total(x); return '<tr><td>' + (d.getMonth() + 1) + '-' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2) + '</td><td>' + esc(x.name) + '</td><td><b>' + half(t.got) + '</b>/' + t.max + '</td><td>' + x.right + '/' + x.n + '</td><td>' + (t.subMax ? half(t.sub) + '/' + t.subMax : '—') + '</td><td>' + mmss(x.used) + '</td><td>' + (x.ids ? '<button class="mk-btn" data-act="hist" data-i="' + r[1] + '">看解析</button>' : '') + '</td></tr>'; }).join('') + '</table></div></div>';
    h += '<div class="mk-card"><h2>说明</h2><ul style="margin:0;padding-left:20px"><li>题型按 2026 年 1 月《外科学（1）》机考：选择 70 题每题 1 分，简答 4 题每题 5 分，病例 1 题 10 分；名词解释已取消。</li><li>章节比例（总论 22、麻醉与复苏 12、神外 8、颈乳 8、胸心 10、泌尿 10）按教材篇幅和回忆题估计，学校没有公布。</li><li>考试时长也没有公布，“标准”按 120 分钟设，可以改成不限时。</li><li>选择题库 ' + B.qs.length + ' 题：2025、2026 年回忆题、经典原题和本系列各页面的自测题；自编题会在题源里注明。</li><li>简答和病例没有自动评分：交卷后对照得分点打勾，自动折算成 5 分和 10 分。</li><li>没交卷就关掉页面，或者电脑休眠，都会自动停表；回来点“继续作答”接着做。</li><li>快捷键：数字 1～5 或字母 A～E 选答案，← → 翻题，F 标记。</li></ul><div class="mk-row" style="margin-top:10px"><button class="mk-btn" data-act="clear">清空全部记录</button><span class="mk-mut">记录只保存在本机浏览器里</span></div></div>';
    return h;
  }
  function answered(c, id) { return isSub(id) ? !!(c.txt && (c.txt[id] || '').trim()) : c.ans[id] != null; }
  function doneN(c) { return c.ids.filter(function (id) { return answered(c, id); }).length; }
  function qBody(c, i, review) {
    var id = c.ids[i], q = get(id), h = '', no = review ? '' : '<b>' + (i + 1) + '.</b> ';
    if (q.t === 'S') return '<p class="mk-stem">' + no + esc(q.q) + '（5 分）</p>';
    if (q.t === 'B') return '<p class="mk-stem">' + no + esc(q.stem) + '</p><p class="mk-stem" style="font-size:15.5px">' + q.qs.map(esc).join('<br>') + '（10 分）</p>';
    if (q.t === 'L') { var a = i, b = i; while (a > 0 && get(c.ids[a - 1]).ck === q.ck) a--; while (b < c.ids.length - 1 && get(c.ids[b + 1]).ck === q.ck) b++; h += '<div class="mk-case"><b>' + (b > a ? '（' + (a + 1) + '～' + (b + 1) + ' 题共用题干）' : '题干') + '</b>' + esc(B.stems[q.ck]) + '</div>'; }
    h += '<p class="mk-stem">' + no + esc(q.q) + '（　）</p><div class="mk-opts">'; var my = c.ans[id];
    q.o.forEach(function (o, k) { var cls = review ? (k === q.a ? ' right' : k === my ? ' wrong' : '') : k === my ? ' sel' : ''; h += review ? '<div class="mk-opt' + cls + '"><span class="L">' + LET[k] + '</span><span>' + esc(o) + '</span></div>' : '<button class="mk-opt' + cls + '" data-act="ans" data-k="' + k + '" aria-pressed="' + (k === my) + '"><span class="L">' + LET[k] + '</span><span>' + esc(o) + '</span></button>'; });
    return h + '</div>';
  }
  function navHTML(c, mode) {
    var h = '', parts = [['选择题', function (id) { return !isSub(id); }], ['简答题', function (id) { return id.charAt(0) === 'S' && isSub(id); }], ['病例分析', function (id) { return id.charAt(0) === 'B' && isSub(id); }]];
    parts.forEach(function (p) {
      var cells = ''; c.ids.forEach(function (id, i) { if (!p[1](id)) return; var cls = 'mk-cell' + (isSub(id) ? ' sub' : ''); if (mode === 'result' && !isSub(id)) cls += c.ans[id] == null ? '' : c.ans[id] === QS[id].a ? ' right' : ' wrong'; else { if (answered(c, id)) cls += ' ans'; if (mode !== 'result' && i === c.i) cls += ' cur'; } if (c.flag[id]) cls += ' flag'; cells += '<button class="' + cls + '" data-act="' + (mode === 'result' ? 'rj' : 'go') + '" data-i="' + i + '" title="第 ' + (i + 1) + ' 题">' + (i + 1) + '</button>'; });
      if (cells) h += '<h4>' + p[0] + '</h4><div class="mk-cells">' + cells + '</div>';
    });
    return h + (mode === 'result' ? '<div class="mk-legend"><span><i style="background:var(--ok)"></i>对</span><span><i style="background:var(--lesion)"></i>错</span><span><i></i>未答</span></div>' : '<div class="mk-legend"><span><i style="background:var(--stt)"></i>已答</span><span><i></i>未答</span><span><i style="background:var(--warn);border-radius:50%"></i>标记</span><span><i style="outline:2px solid var(--acc)"></i>当前</span></div><div class="mk-keys">快捷键：1～5 / A～E 选答案，← → 翻题，F 标记</div>');
  }
  function timerText(c) { return '⏱ ' + mmss(c.limit ? left(c) : used(c)); }
  function examHTML() {
    var c = st.cur, n = c.ids.length, id = c.ids[c.i], q = get(id), paused = c.run == null, na = doneN(c);
    var h = '<div class="mk-bar"><span class="nm">' + esc(c.name) + '</span><span class="mk-timer' + (paused ? ' paused' : '') + '" id="mk-timer">' + timerText(c) + '</span><span class="mk-prog" title="已答 ' + na + ' / ' + n + '"><i id="mk-pb" style="width:' + pct(na, n) + '%"></i></span><span class="mk-mut" id="mk-na">已答 ' + na + ' / ' + n + '</span><button class="mk-btn" data-act="pause">' + (paused ? '继续' : '暂停') + '</button><button class="mk-btn ok" data-act="submit">交卷</button></div>';
    if (paused) return h + '<div class="mk-card mk-pause"><h2>已暂停</h2><p class="mk-mut">计时已停止，题目暂时隐藏。</p><button class="mk-btn pri" data-act="pause">继续作答</button></div>';
    h += '<div class="mk-grid"><div class="mk-q"><div class="mk-qh"><b>第 ' + (c.i + 1) + ' / ' + n + ' 题</b><span class="mk-type ' + q.t + '">' + TN[q.t] + '</span>' + (c.flag[id] ? '<span class="mk-badge u" style="color:var(--warn)">已标记</span>' : '') + '</div>' + qBody(c, c.i, false) + (isSub(id) ? '<textarea class="mk-ta" id="mk-ta" placeholder="先分点写要点，再写关键词；不想打字也可以在纸上写，交卷后对照得分点打勾">' + esc((c.txt || {})[id] || '') + '</textarea>' : '');
    h += '<div class="mk-qf"><button class="mk-btn" data-act="prev"' + (c.i ? '' : ' disabled') + '>← 上一题</button><button class="mk-btn mk-flag' + (c.flag[id] ? ' on' : '') + '" data-act="flag">' + (c.flag[id] ? '★ 已标记' : '☆ 标记') + '</button>' + (c.i < n - 1 ? '<button class="mk-btn pri" data-act="next">下一题 →</button>' : '<button class="mk-btn ok" data-act="submit">交卷</button>') + '</div></div><div class="mk-nav">' + navHTML(c, 'exam') + '</div></div>';
    return h;
  }
  function ring(v) { var r = 54, L = 2 * Math.PI * r, col = v >= .8 ? 'var(--ok)' : v >= .6 ? 'var(--sym)' : 'var(--lesion)'; return '<svg class="mk-ring" viewBox="0 0 132 132"><circle cx="66" cy="66" r="' + r + '" fill="none" stroke="var(--pan2)" stroke-width="14"/><circle cx="66" cy="66" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (L * v).toFixed(1) + ' ' + L.toFixed(1) + '" transform="rotate(-90 66 66)"/><text x="66" y="74" text-anchor="middle" font-size="26" font-weight="800" fill="var(--ink)">' + Math.round(v * 100) + '%</text></svg>'; }
  function selfScore(x, id) { var q = get(id), s = 0, m = 0, k = (x.chk || {})[id] || {}; q.pts.forEach(function (p, i) { if (p.h) return; m += p.w; if (k[i]) s += p.w; }); return half((q.t === 'S' ? 5 : 10) * s / m); }
  function resultHTML() {
    var x = res, c = { ids: x.ids, ans: x.ans, flag: x.flag || {}, txt: x.txt || {} }, t = total(x), subs = x.ids.filter(isSub);
    var h = '<div class="mk-card"><div class="mk-score">' + ring(t.got / t.max) + '<div><div class="mk-mut">' + esc(x.name) + ' · 用时 ' + mmss(x.used) + (x.limit ? '（限时 ' + Math.round(x.limit / 60000) + ' 分钟）' : '') + '</div><div class="mk-big">' + half(t.got) + ' <span style="font-size:20px;color:var(--mut)">/ ' + t.max + ' 分</span></div><div class="mk-sum">' + (x.n ? '<div><b>' + x.right + '/' + x.n + '</b><span>选择题</span></div>' : '') + (subs.length ? '<div><b>' + half(t.sub) + '/' + t.subMax + '</b><span>简答和病例（自评，往下打勾）</span></div>' : '') + '<div><b>' + x.ids.filter(function (i) { return !isSub(i) && x.ans[i] == null; }).length + '</b><span>选择题未答</span></div></div><div class="mk-row" style="margin-top:12px"><button class="mk-btn pri" data-act="redo"' + (x.right < x.n ? '' : ' disabled') + '>重做本卷错题</button><button class="mk-btn" data-act="again">再来一套随机卷</button><button class="mk-btn" data-act="home">返回选卷</button></div></div></div></div>';
    if (x.n) { var by = AR.map(function (a, i) { var ids = x.ids.filter(function (id) { return !isSub(id) && QS[id].ar === i; }); return [a, ids.filter(function (id) { return x.ans[id] === QS[id].a; }).length, ids.length, i]; }).filter(function (r) { return r[2]; }).sort(function (a, b) { return a[1] / a[2] - b[1] / b[2]; });
      h += '<div class="mk-card" id="mk-topic"><h2>各部分正确率（从低到高）</h2><div class="mk-bars">' + by.map(function (r) { var w = r[1] / r[2]; return '<div class="mk-barrow" style="grid-template-columns:96px minmax(0,1fr) 118px"><b>' + r[0] + '</b><span class="tr"><i style="width:' + (w * 100).toFixed(0) + '%;background:' + (w >= .8 ? 'var(--ok)' : w >= .6 ? 'var(--sym)' : 'var(--lesion)') + '"></i></span><span>' + r[1] + '/' + r[2] + '（' + pct(r[1], r[2]) + '%）</span></div>'; }).join('') + '</div><p class="mk-mut" style="margin:10px 0 0">正确率低的部分，回选卷页点“分模块练习”再做 30 题。</p></div>'; }
    if (subs.length) h += '<div class="mk-card" id="mk-sub"><h2>简答和病例：对照得分点自评</h2>' + subs.map(function (id) {
      var q = get(id), k = (x.chk || {})[id] || {}, i = x.ids.indexOf(id), link = q.t === 'S' ? 'sx-qa.html#' + q.id : 'sx-cases.html#' + q.id;
      return '<div class="mk-rev" id="rv' + i + '"><div class="mk-qh"><b>第 ' + (i + 1) + ' 题</b><span class="mk-type ' + q.t + '">' + TN[q.t] + '</span><span class="mk-self" id="ss-' + i + '">自评 ' + selfScore(x, id) + ' / ' + (q.t === 'S' ? 5 : 10) + '</span></div>' + qBody(c, i, true) + ((c.txt[id] || '').trim() ? '<div class="mk-mut">你的作答</div><div class="mk-mine">' + esc(c.txt[id]) + '</div>' : '<p class="mk-mut">这道题没有打字作答，可以对照你纸上写的内容打勾。</p>') +
        '<ul class="mk-ks">' + q.pts.map(function (p, j) { return p.h ? '<li class="h">' + esc(p.h) + '</li>' : '<li><label><input type="checkbox" data-chk="' + esc(id) + '" data-j="' + j + '"' + (k[j] ? ' checked' : '') + '><span>' + esc(p.x) + '</span></label></li>'; }).join('') + '</ul><div class="src">' + (q.p ? esc(q.p) + ' · ' : '') + esc(q.t === 'S' ? q.tag : q.src) + ' · <a href="' + link + '" target="_blank" rel="noopener">看图解 ↗</a></div></div>';
    }).join('') + '</div>';
    if (x.n) {
      var L = { wrong: [], all: [], flag: [], un: [] }; x.ids.forEach(function (id, i) { if (isSub(id)) return; L.all.push(i); if (x.ans[id] == null) L.un.push(i); if (x.ans[id] !== QS[id].a) L.wrong.push(i); if (c.flag[id]) L.flag.push(i); });
      h += '<div class="mk-card" id="mk-review"><h2>选择题逐题解析</h2><div class="mk-nav" style="margin-bottom:12px">' + navHTML(c, 'result') + '</div><div class="mk-row" style="margin-bottom:6px"><span class="mk-seg">' + [['wrong', '错题和未答'], ['all', '全部'], ['flag', '标记过'], ['un', '未答']].map(function (t) { return '<button data-act="tab" data-v="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + ' ' + L[t[0]].length + '</button>'; }).join('') + '</span></div>';
      h += (L[tab] || L.wrong).map(function (i) { var id = x.ids[i], q = QS[id], a = x.ans[id]; return '<div class="mk-rev" id="rv' + i + '"><div class="mk-qh"><b>第 ' + (i + 1) + ' 题</b><span class="mk-type ' + q.t + '">' + TN[q.t] + '</span>' + (a == null ? '<span class="mk-badge u">未答</span>' : a === q.a ? '<span class="mk-badge r">答对</span>' : '<span class="mk-badge w">答错：选了 ' + LET[a] + '</span>') + '</div>' + qBody(c, i, true) + '<div class="why"><b>答案 ' + LET[q.a] + '。</b>' + esc(q.why) + '</div><div class="src">题源：' + esc(B.pages[q.p]) + (q.src ? '（' + esc(q.src) + '）' : '') + ' · <a href="' + q.p + '.html#' + q.code + '" target="_blank" rel="noopener">看图解 ↗</a></div></div>'; }).join('') || '<p class="mk-mut">这一栏没有题。</p>';
      h += '</div>';
    }
    return h;
  }
  function dlgHTML() { var c = st.cur, un = c.ids.length - doneN(c), fl = Object.keys(c.flag).length; return '<div class="mk-dlg" data-act="dlgx"><div><h3>确认交卷？</h3><p>' + (un ? '还有 <b style="color:var(--lesion)">' + un + '</b> 题没答，' : '全部题目已作答，') + (fl ? '有 <b style="color:var(--warn)">' + fl + '</b> 题标记待查。' : '没有标记的题。') + '交卷后显示答案和解析。</p><div class="mk-row" style="justify-content:flex-end"><button class="mk-btn" data-act="dlgx">再检查一下</button><button class="mk-btn ok" data-act="confirm">交卷</button></div></div></div>'; }
  function render() {
    if (view === 'exam' && !st.cur) view = 'home'; var body = view === 'exam' ? examHTML() : view === 'result' && res ? resultHTML() : homeHTML();
    root.innerHTML = header() + '<div class="mk-wrap">' + body + '</div>' + fullLink() + (dlg ? dlgHTML() : '');
  }

  /* ---------- 动作 ---------- */
  function goPaper(id) { if (!PB[id]) return; sel = id; if (view !== 'exam') { view = 'home'; res = null; } render(); var d = document.getElementById('mk-detail'); if (d && MODE === 'full' && !DEMO) d.scrollIntoView({ block: 'nearest' }); }
  function start(pid, ids, name) { ids = ids || build(pid, DEMO ? 7 : Math.floor(Math.random() * 1e9)); if (!ids.length) return; st.cur = { pid: pid, name: name || PB[pid].name, ids: ids, ans: {}, txt: {}, flag: {}, i: 0, limit: limitMs(pid, ids.length), used: 0, run: now(), done: false }; view = 'exam'; res = null; dlg = null; save(); render(); window.scrollTo(0, 0); }
  function answer(k) { var c = st.cur, id = c.ids[c.i]; if (isSub(id) || k >= QS[id].o.length) return; c.ans[id] = k; save(); render(); }
  function jump(i) { var c = st.cur; if (i < 0 || i >= c.ids.length) return; c.i = i; save(); render(); }
  function flag() { var c = st.cur, id = c.ids[c.i]; if (c.flag[id]) delete c.flag[id]; else c.flag[id] = true; save(); render(); }
  function pause() { var c = st.cur; if (c.run == null) c.run = now(); else { c.used = used(c); c.run = null; } save(); render(); }
  function submit() {
    var c = st.cur; if (!c) return; c.used = used(c);
    var x = { pid: c.pid, name: c.name, ts: Date.now(), n: 0, right: 0, used: c.used, limit: c.limit, ids: c.ids, ans: c.ans, txt: c.txt, flag: c.flag, self: {}, chk: {} };
    c.ids.forEach(function (id) { if (isSub(id)) { x.self[id] = 0; return; } x.n++; if (c.ans[id] === QS[id].a) { x.right++; if (c.pid === 'wrong' || c.pid === 'redo') delete st.wrong[id]; } else st.wrong[id] = (st.wrong[id] || 0) + 1; });
    st.hist.push(x); st.hist.forEach(function (h, i) { if (i < st.hist.length - 12) { delete h.ids; delete h.ans; delete h.flag; delete h.txt; delete h.chk; } });
    st.cur = null; res = x; tab = x.right < x.n ? 'wrong' : 'all'; view = 'result'; dlg = null; save(); render(); window.scrollTo(0, 0);
  }
  root.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || el.disabled) return; var a = el.getAttribute('data-act');
    if (a === 'dlgx') { if (e.target !== el && el.classList.contains('mk-dlg')) return; dlg = null; render(); }
    else if (a === 'sel') { goPaper(el.getAttribute('data-id')); if (MODE === 'full') history.replaceState(null, '', '#' + sel); }
    else if (a === 'lim') { st.lim = +el.getAttribute('data-v'); save(); render(); }
    else if (a === 'start') { if (st.cur && !st.cur.done && !DEMO && !confirm('开始新卷会放弃未交卷的《' + st.cur.name + '》，确定吗？')) return; start(sel); }
    else if (a === 'resume') { if (st.cur.run == null) st.cur.run = now(); view = 'exam'; save(); render(); }
    else if (a === 'drop') { if (!confirm('放弃这份未交卷的试卷？')) return; st.cur = null; save(); render(); }
    else if (a === 'ans') answer(+el.getAttribute('data-k')); else if (a === 'prev') jump(st.cur.i - 1); else if (a === 'next') jump(st.cur.i + 1); else if (a === 'go') jump(+el.getAttribute('data-i'));
    else if (a === 'flag') flag(); else if (a === 'pause') pause(); else if (a === 'submit') { dlg = true; render(); } else if (a === 'confirm') submit();
    else if (a === 'tab') { tab = el.getAttribute('data-v'); render(); var r = document.getElementById('mk-review'); if (r) r.scrollIntoView(); }
    else if (a === 'rj') { var i = +el.getAttribute('data-i'); if (!document.getElementById('rv' + i)) { tab = 'all'; render(); } var t = document.getElementById('rv' + i); if (t) t.scrollIntoView({ block: 'start' }); }
    else if (a === 'redo') start('redo', res.ids.filter(function (id) { return !isSub(id) && res.ans[id] !== QS[id].a; }), res.name + ' · 错题重做');
    else if (a === 'again') { sel = 'rand'; start('rand'); } else if (a === 'home') { view = 'home'; res = null; render(); window.scrollTo(0, 0); }
    else if (a === 'hist') { res = st.hist[+el.getAttribute('data-i')]; tab = 'wrong'; view = 'result'; render(); window.scrollTo(0, 0); }
    else if (a === 'clear') { if (!confirm('清空全部交卷记录、错题本和未交卷的试卷？')) return; st = blank(); save(); render(); }
  });
  root.addEventListener('input', function (e) { if (e.target.id !== 'mk-ta' || !st.cur) return; var c = st.cur; c.txt[c.ids[c.i]] = e.target.value; save(); var n = doneN(c), p = document.getElementById('mk-pb'), l = document.getElementById('mk-na'); if (p) p.style.width = pct(n, c.ids.length) + '%'; if (l) l.textContent = '已答 ' + n + ' / ' + c.ids.length; });
  root.addEventListener('change', function (e) {
    var id = e.target.getAttribute && e.target.getAttribute('data-chk'); if (!id || !res) return; res.chk = res.chk || {}; var k = res.chk[id] = res.chk[id] || {}, j = e.target.getAttribute('data-j'); if (e.target.checked) k[j] = 1; else delete k[j]; res.self[id] = selfScore(res, id); save();
    var y = window.scrollY; render(); window.scrollTo(0, y);
  });
  document.addEventListener('keydown', function (e) {
    if (view !== 'exam' || !st.cur || st.cur.run == null || dlg || e.ctrlKey || e.metaKey || e.altKey) return; var tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
    var k = e.key.toLowerCase(), i = '12345'.indexOf(k); if (i < 0) i = 'abcde'.indexOf(k);
    if (i >= 0 && k.length === 1) { answer(i); e.preventDefault(); } else if (e.key === 'ArrowLeft') { jump(st.cur.i - 1); e.preventDefault(); } else if (e.key === 'ArrowRight' || (e.key === 'Enter' && tg !== 'BUTTON')) { jump(st.cur.i + 1); e.preventDefault(); } else if (k === 'f') { flag(); e.preventDefault(); }
  });
  var lastTick = null;   // 两次计时相隔超过 90 秒，说明电脑休眠过，这段时间不算
  function tick() { var c = st.cur; if (view !== 'exam' || !c || c.run == null) { lastTick = null; return; } var n = now(); if (!manual && lastTick != null && n - lastTick > 90000) c.run += n - lastTick; lastTick = n; var t = document.getElementById('mk-timer'); if (t) { t.textContent = timerText(c); t.classList.toggle('low', !!c.limit && left(c) < 5 * 60000); } if (c.limit && left(c) <= 0) { if (!DEMO) alert('时间到，自动交卷。'); submit(); } }
  setInterval(function () { if (!manual) tick(); }, 250); setInterval(function () { if (!manual && st.cur && st.cur.run != null) save(); }, 5000);
  window.addEventListener('hashchange', function () { goPaper(location.hash.slice(1)); });

  /* ---------- 截图、录屏接口 ---------- */
  window.__items = PAPERS.map(function (p) { return { id: p.id, name: p.name, group: p.tag, cap: p.desc, tourMs: 5000 }; });
  window.__meta = { title: TITLE, sub: SUB, tableName: '组卷规则', quiz: [] };
  window.Shell = { current: function () { return sel; }, go: goPaper };
  window.__manualClock = function () { manual = true; vt = 0; };
  function dp(i) { var q = QS[st.cur.ids[i]]; return i % 4 === 3 ? (q.a + 1) % q.o.length : q.a; }
  function fill() { var c = st.cur; c.ids.forEach(function (id, i) { if (isSub(id)) c.txt[id] = get(id).pts.filter(function (p) { return p.x; }).slice(0, 3).map(function (p, j) { return (j + 1) + '. ' + p.x; }).join('\n'); else if (c.ans[id] == null && i % 9 !== 5) c.ans[id] = dp(i); }); }
  function to(id, d) { var r = document.getElementById(id); if (r) window.scrollTo(0, r.getBoundingClientRect().top + window.scrollY - 8 + (d || 0)); }
  function grade() { res.ids.filter(isSub).forEach(function (id) { var k = res.chk[id] = {}; get(id).pts.forEach(function (p, j) { if (!p.h && j % 4 !== 3) k[j] = 1; }); res.self[id] = selfScore(res, id); }); render(); }
  window.__demo = function (stage) {
    st = blank(); sel = 'p1'; manual = true; vt = 0; if (stage === 'home') { view = 'home'; render(); return; }
    start('p1'); var c = st.cur, i; for (i = 0; i < 24; i++) c.ans[c.ids[i]] = dp(i); c.flag[c.ids[6]] = true; c.flag[c.ids[23]] = true; vt = 31 * 60000 + 35000;
    if (stage === 'exam') { c.i = 24; render(); return; }
    if (stage === 'short') { for (i = 24; i < 70; i++) c.ans[c.ids[i]] = dp(i); vt = 82 * 60000; c.i = 70; c.txt[c.ids[70]] = ''; render(); return; }
    fill(); vt = 108 * 60000 + 48000; submit(); grade(); if (stage === 'review') to('mk-sub');
  };
  var STEPS = [];
  if (TOUR) { var A = function (t, f) { STEPS.push([t, f]); }; A(300, function () { st = blank(); goPaper('p1'); }); A(1800, function () { goPaper('rand'); }); A(3000, function () { goPaper('p1'); }); A(4200, function () { start('p1'); }); for (var k = 0; k < 6; k++) (function (k) { A(5600 + k * 1400, function () { answer(dp(k)); }); if (k === 3) A(5900 + k * 1400, flag); A(6300 + k * 1400, function () { jump(k + 1); }); })(k); A(14400, function () { jump(66); }); A(15600, function () { answer(dp(66)); }); A(16600, function () { jump(70); }); A(19000, function () { jump(74); }); A(22000, function () { fill(); dlg = true; render(); }); A(24200, submit); A(26600, function () { to('mk-sub'); }); A(28400, function () { grade(); to('mk-sub'); }); A(31800, function () { window.scrollTo(0, 0); }); A(34600, function () { to('mk-review'); }); A(37600, function () { to('mk-review', 420); }); }
  window.__advance = function (ms) { if (!manual) window.__manualClock(); var t0 = vt; vt += ms; if (st.cur && st.cur.run != null && TOUR) st.cur.run -= ms * 90; STEPS.forEach(function (s) { if (s[0] > t0 && s[0] <= vt) s[1](); }); tick(); };

  var h0 = location.hash.slice(1); if (PB[h0]) sel = h0;
  // 上次没交卷就关了页面：只算到最后一次存盘，关着的时间不计入用时
  if (st.cur && !st.cur.done) { var c0 = st.cur; if (c0.run != null) c0.used += Math.max(0, (c0.seen || c0.run) - c0.run); c0.run = null; save(); }
  render();
})();
