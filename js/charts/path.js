/* 章二：增长路径 —— 收入与增速的同步小多图 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var fmt = U.fmt, dom = U.dom;

  var START_REV = null;      // FY2026 收入指引中值
  var START_LABEL = '2026E 起点';

  function rows() { return RPT.annualRows('main') || []; }
  function rowOf(year) {
    var r = rows();
    for (var i = 0; i < r.length; i++) if (r[i].year === year) return r[i];
    return null;
  }

  /* 窄屏检测：宿主宽度不足时改用竖排/精简标签，而不是把桌面图缩小 */
  function narrow(host) {
    var p = U.frame(host, { height: 60, key: 'narrow-probe', margin: { top: 8, right: 8, bottom: 8, left: 8 } });
    var w = p.iw;
    p.clear();
    return w < 560;
  }

  /* ---------------- 上面板：收入 ---------------- */
  function renderRevenue(host, year, compareBase) {
    var r = rows();
    var compact = narrow(host);
    var opt = {
      height: compact ? 300 : 330, key: 'path-rev',
      title: '主路径逐年收入',
      desc: '从 FY2026 收入指引中值 ' + fmt.m(START_REV) + ' 百万美元起步，' +
        r.map(function (x) { return x.year + ' 年 ' + fmt.m(x.revenue); }).join('，') + ' 百万美元。',
      margin: compact ? { top: 44, right: 14, bottom: 46, left: 60 } : { top: 40, right: 22, bottom: 52, left: 78 },
      yDomain: [0, Math.max.apply(null, r.map(function (x) { return x.revenue; })) * 1.16],
      xDomain: [0, r.length],
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih, y = f.y;
    f.svg.setAttribute('data-scenario', 'main');
    f.svg.setAttribute('data-cursor', String(year));
    f.svg.setAttribute('data-compare-base', compareBase ? 'true' : 'false');
    f.svg.setAttribute('data-scenario', 'main');
    f.svg.setAttribute('data-cursor', String(year));
    f.svg.setAttribute('data-compare-base', compareBase ? 'true' : 'false');

    /* 阶段底色 */
    var phases = RPT.scenario('main').phases || [];
    phases.forEach(function (p) {
      var x0 = f.x(p.from - 2026 - 0.5), x1 = f.x(p.to - 2026 + 0.5);
      E('rect', { x: x0, y: 0, width: Math.max(0, x1 - x0), height: ih, 'class': 'phase' }, g);
      Tt(g, (x0 + x1) / 2, -12, p.name, 'band-label', 'middle');
    });

    f.gridY(f.ticksFor(0, f.yDomain[1], 5), function (t) { return fmt.m0(t); });
    E('line', { x1: 0, x2: iw, y1: ih, y2: ih, 'class': 'axis' }, g);
    Tt(g, -12, -26, '百万美元', 'axis-label');

    /* 起点柱 */
    var xs = f.x(0), bw = Math.min(46, iw / (r.length + 1.6));
    E('rect', { x: xs - bw / 2, y: y(START_REV), width: bw, height: ih - y(START_REV), fill: 'rgba(92,122,143,.22)', 'class': 'bar' }, g);
    Tt(g, xs, y(START_REV) - (compact ? 22 : 7), fmt.m0(START_REV), 'pt-sub', 'middle');
    Tt(g, xs, ih + 18, '2026', 'tick', 'middle');
    Tt(g, xs, ih + 33, compact ? '指引' : '公司指引', 'pt-sub', 'middle');

    /* 窄屏隔一年标一次；保证当前年份显示，且不与相邻标签相撞 */
    var selIdx = 0;
    for (var qi = 0; qi < r.length; qi++) if (r[qi].year === year) selIdx = qi;
    var showYear = [];
    for (var qj = 0; qj < r.length; qj++) showYear.push(!compact ? true : (qj % 2 === 0));
    showYear[selIdx] = true;
    if (compact) { showYear[selIdx - 1] = false; showYear[selIdx + 1] = false; }

    var cmp = RPT.annualRows('base') || [];
    var cmpMap = {};
    cmp.forEach(function (x) { cmpMap[x.year] = x; });

    r.forEach(function (x, i) {
      var cx = f.x(i + 1);
      var on = x.year === year;
      if (compareBase && cmpMap[x.year]) {
        var v = cmpMap[x.year].revenue;
        E('rect', { x: cx - bw / 2, y: y(v), width: bw, height: ih - y(v), fill: 'rgba(92,122,143,.10)', stroke: '#5c7a8f', 'stroke-dasharray': '3 2' }, g);
      }
      E('rect', { x: cx - bw / 2, y: y(x.revenue), width: bw, height: ih - y(x.revenue), fill: on ? '#2251ff' : 'rgba(34,81,255,.42)', 'class': 'bar' }, g);
      /* 窄屏只标当前年份与末年，其余数值在读数与逐年表里 */
      var showVal = on || (compact && x.year === r[r.length - 1].year) || (!compact);
      if (showVal) {
        /* 末年标签改用端点锚定，避免伸出右边界 */
        var last = x.year === r[r.length - 1].year;
        Tt(g, cx, y(x.revenue) - 7, fmt.m0(x.revenue), on ? 'val-label' : 'pt-sub', last ? 'end' : 'middle');
      }
      if (showYear[i]) Tt(g, cx, ih + 18, String(x.year), on ? 'val-label' : 'tick', 'middle');
      if (compact) {
        if (on) Tt(g, cx, ih + 32, fmt.pct0(x.growth), 'val-label', 'middle');
      } else {
        Tt(g, cx, ih + 33, fmt.pct0(x.growth), 'pt-sub', 'middle');
      }
    });

    /* 年度游标 */
    E('line', { x1: f.x(r.indexOf(rowOf(year)) + 1), x2: f.x(r.indexOf(rowOf(year)) + 1), y1: -6, y2: ih, 'class': 'cursor' }, g);
    if (compareBase) {
      var lg = Tt(g, 0, -30, '', 'pt-sub');
      lg.textContent = '实心＝主路径　空心虚线＝基准经营路径';
    }
  }

  /* ---------------- 下面板：增速 ---------------- */
  function renderGrowth(host, year) {
    var r = rows();
    var compact = narrow(host);
    var tg = RPT.val('assumptions.terminalGrowth');
    var maxG = Math.max.apply(null, r.map(function (x) { return x.growth; }));
    var opt = {
      height: compact ? 230 : 250, key: 'path-gro',
      title: '主路径逐年收入增速',
      desc: r.map(function (x) { return x.year + ' 年 ' + fmt.pct1(x.growth); }).join('，') + '。后段每年下降约 9.7 个百分点。',
      margin: compact ? { top: 32, right: 14, bottom: 40, left: 52 } : { top: 34, right: 22, bottom: 46, left: 62 },
      yDomain: [0, maxG * 1.2],
      xDomain: [0.4, r.length + 0.6],
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih, y = f.y, x = f.x;

    f.ticksFor(0, opt.yDomain[1], 4).forEach(function (t) {
      if (t < 0) return;
      E('line', { x1: 0, x2: iw, y1: y(t), y2: y(t), 'class': 'grid' + (t === 0 ? ' zero' : '') }, g);
      Tt(g, -10, y(t) + 4, fmt.pct0(t), 'tick', 'end');
    });
    /* 长期增长参考线 */
    E('line', { x1: 0, x2: iw, y1: y(tg), y2: y(tg), 'class': 'grid zero' }, g);
    Tt(g, iw, y(tg) - 6, '终值长期增长 3%', 'pt-sub', 'end');
    Tt(g, -12, -18, '%', 'axis-label');

    var pts = r.map(function (rr, i) { return [x(i + 1), y(rr.growth)]; });
    E('path', { d: U.path(pts), 'class': 'line-main' }, g);
    var gi = 0;
    for (var gj = 0; gj < r.length; gj++) if (r[gj].year === year) gi = gj;
    var showYr = [];
    for (var gk = 0; gk < r.length; gk++) showYr.push(!compact ? true : (gk % 2 === 0));
    showYr[gi] = true;
    if (compact) { showYr[gi - 1] = false; showYr[gi + 1] = false; }
    r.forEach(function (rr, i) {
      var on = rr.year === year;
      E('circle', { cx: x(i + 1), cy: y(rr.growth), r: on ? 6 : 4, 'class': 'dot' + (on ? ' is-active' : '') }, g);
      if (on) Tt(g, x(i + 1), y(rr.growth) - 13, fmt.pct1(rr.growth), 'val-label', 'middle');
      if (showYr[i]) Tt(g, x(i + 1), ih + 20, String(rr.year), on ? 'val-label' : 'tick', 'middle');
    });
    E('line', { x1: x(r.indexOf(rowOf(year)) + 1), x2: x(r.indexOf(rowOf(year)) + 1), y1: 0, y2: ih, 'class': 'cursor' }, g);
    if (compact) {
      Tt(g, 0, ih + 34, '灰线为终值长期增长 3%', 'pt-sub');
    }
  }

  /* ---------------- 读数 ---------------- */
  function renderReadout(year) {
    var host = dom.qs('#path-readout');
    dom.clear(host);
    var x = rowOf(year);
    if (!x) return;
    var story = dom.qs('#path-year-story');
    if (story) story.textContent = year + '年，匹配路径的收入为' + fmt.m(x.revenue) + '百万美元，较上一年增长' + fmt.pct1(x.growth) + '。' + (year <= 2029 ? '这是前期高增段。' : '增长已经放缓，但收入规模仍在积累。');
    var items = [
      { label: '年份', value: year + 'E', unit: '主路径第 ' + x.i + ' 年', note: x.i <= 3 ? '高增期' : (x.year >= 2036 ? '稳态，与终值衔接' : '收敛期'), wide: true },
      { label: '收入', value: fmt.m(x.revenue), unit: '百万美元' },
      { label: '收入增速', value: fmt.pct1(x.growth), unit: '较上一年' },
      { label: 'GAAP 经营利润率', value: fmt.pct1(x.margin), unit: '48% 起，2036 年落到 45%' },
      { label: '当年现金流', value: fmt.m(x.fcff), unit: '百万美元 · 税后再投资' },
      { label: '折成今天的价值', value: fmt.m(x.pvFcff), unit: '百万美元', note: '折现 ' + fmt.yr(x.t) + ' 年' },
    ];
    items.forEach(function (it) {
      var d = dom.el('div', 'ro-item' + (it.wide ? ' is-wide' : ''));
      d.appendChild(dom.el('span', 'ro-label', it.label));
      d.appendChild(dom.el('span', 'ro-value', it.value));
      d.appendChild(dom.el('span', 'ro-unit', it.unit));
      if (it.note) d.appendChild(dom.el('span', 'ro-note', it.note));
      host.appendChild(d);
    });
  }

  /* ---------------- 表 ---------------- */
  function renderTables(year) {
    var main = RPT.scenario('main'), base = RPT.scenario('base');
    T.build(dom.qs('[data-table="path-compare"]'), {
      id: 'path-compare', caption: '主路径与基准经营路径 · 同一价格目标下的两种对照',
      columns: [{ key: 'name' }, { key: 'a', label: '主路径（base 情景）', num: true }, { key: 'b', label: '基准经营路径', num: true }],
      rows: [
        { name: '2027–2029 收入增速', a: fmt.pct2(main.growthHigh), b: fmt.pct2(base.growthHigh) },
        { name: '利润率路径', a: '48% → 45%', b: '48% → 45%' },
        { name: '显式预测期', a: '10 年（2027–2036）', b: '10 年（2027–2036）' },
        { name: '2036E 收入', a: fmt.m(RPT.val('main.revenue')), b: fmt.m(RPT.val('base.revenue2036')) },
        { name: '经营价值', a: fmt.m(main.operatingValue), b: fmt.m(base.operatingValue) },
        { name: '终值现值占比', a: fmt.pct1(main.terminalShare), b: fmt.pct1(base.terminalShare) },
        { name: '回代每股价值', a: fmt.usdN(main.perShare), b: fmt.usdN(base.perShare), _active: true },
        { name: '相对当前价格', a: '＝ 177.64 美元', b: '低 ' + fmt.pct1(1 - base.perShare / RPT.val('price.close')) },
      ],
    });
    var r = rows();
    T.build(dom.qs('[data-table="path-annual"]'), {
      id: 'path-annual', caption: '主路径逐年明细 · 百万美元（除标注外）· value-driver base 情景',
      columns: [
        { key: 'y' }, { key: 'g', label: '增速', num: true }, { key: 'rev', label: '收入', num: true },
        { key: 'mg', label: '利润率', num: true }, { key: 'ebit', label: '经营利润', num: true },
        { key: 'tax', label: '现金税', num: true }, { key: 'nopat', label: 'NOPAT', num: true },
        { key: 'reinv', label: '再投资', num: true }, { key: 'fcff', label: '现金流', num: true },
        { key: 'pv', label: '现值', num: true },
      ],
      rows: r.map(function (x) {
        return {
          y: x.year + 'E', g: fmt.pct1(x.growth), rev: fmt.m(x.revenue), mg: fmt.pct1(x.margin),
          ebit: fmt.m(x.ebit), tax: fmt.m(x.cashTax), nopat: fmt.m(x.nopat),
          reinv: fmt.m(x.reinvestment), fcff: fmt.m(x.fcff), pv: fmt.m(x.pvFcff),
          _active: x.year === year,
        };
      }),
    });
  }

  /* ---------------- 控件 ---------------- */
  function init() {
    var sel = dom.qs('#path-year');
    if (!sel) return;
    rows().forEach(function (x) {
      var o = dom.el('option', null, x.year + 'E');
      o.value = String(x.year);
      sel.appendChild(o);
    });
    sel.value = String(ST.get().path.year);
    dom.on(sel, 'change', function () {
      ST.update('path', { year: Number(sel.value) });
    });
    var steps = dom.qs('#path-year-step');
    dom.qsa('button', steps).forEach(function (b) {
      dom.on(b, 'click', function () {
        var r = rows(), dir = Number(b.getAttribute('data-dir'));
        var i = 0;
        for (var k = 0; k < r.length; k++) if (r[k].year === ST.get().path.year) i = k;
        i = Math.min(r.length - 1, Math.max(0, i + dir));
        ST.update('path', { year: r[i].year });
      });
    });
    /* 基准路径对照开关（展开层） */
    var sw = dom.qs('#path-scenario');
    if (sw) {
      dom.qsa('button', sw).forEach(function (b) {
        dom.on(b, 'click', function () {
          dom.qsa('button', sw).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          ST.update('path', { compareBase: b.getAttribute('data-val') === 'base' });
        });
      });
    }
  }

  function syncControls(st) {
    var sel = dom.qs('#path-year');
    if (sel && String(st.path.year) !== sel.value) sel.value = String(st.path.year);
    dom.qs('#path-year-label').textContent = st.path.year + 'E';
  }

  function render(st) {
    START_REV = RPT.val('start.revenue');
    var comparison = dom.qs('#path-reading-comparison');
    if (comparison) {
      dom.clear(comparison);
      [RPT.scenario('base'), RPT.scenario('main')].forEach(function (sc, i) {
        var card = dom.el('div', 'reading-case' + (i ? ' is-matched' : ''));
        card.appendChild(dom.el('span', 'reading-kicker', i ? '匹配路径 · base 情景' : '先看基准经营路径'));
        card.appendChild(dom.el('strong', 'reading-case-value', fmt.usd(sc.perShare)));
        card.appendChild(dom.el('p', null, '前三年收入增速 ' + fmt.pct2(sc.growthHigh)));
        card.appendChild(dom.el('p', 'reading-case-note', i ? '回代每股价值接近当前价格' : '这组条件算出的价值低于当前价格'));
        comparison.appendChild(card);
      });
    }

    syncControls(st);
    /* 对照开关状态 */
    var sw = dom.qs('#path-scenario');
    if (sw) {
      dom.qsa('button', sw).forEach(function (b) {
        b.setAttribute('aria-pressed', (b.getAttribute('data-val') === 'base') === st.path.compareBase ? 'true' : 'false');
      });
      dom.qs('#path-compare-label').textContent = st.path.compareBase ? '已叠上基准经营路径' : '关闭';
    }
    renderRevenue(dom.qs('#chart-path-revenue'), st.path.year, st.path.compareBase);
    renderGrowth(dom.qs('#chart-path-growth'), st.path.year);
    renderReadout(st.path.year);
    renderTables(st.path.year);
    dom.qs('#path-fig-sub').textContent = '单位：百万美元 · 匹配路径（base 情景）' + (st.path.compareBase ? ' · 含基准路径对照' : '');
    ST.addComparison({
      chapter: 'path', id: 'path-year-' + st.path.year,
      label: '主路径 ' + st.path.year + 'E',
      note: '收入 ' + fmt.m(rowOf(st.path.year).revenue) + ' 百万美元，增速 ' + fmt.pct1(rowOf(st.path.year).growth) +
        '，现金流 ' + fmt.m(rowOf(st.path.year).fcff) + '，现值 ' + fmt.m(rowOf(st.path.year).pvFcff) + ' 百万美元。',
    });
  }

  function dash(st) {
    var x = rowOf(st.path.year) || {};
    return {
      mode: '选择年份：' + st.path.year + 'E',
      fixed: '主路径（value-driver base 情景）· 终点利润率 45% · 10 年显式期',
      results: [
        { label: '收入', value: fmt.m(x.revenue) },
        { label: '增速', value: fmt.pct1(x.growth) },
        { label: '现金流', value: fmt.m(x.fcff) },
        { label: '现值', value: fmt.m(x.pvFcff) },
      ],
    };
  }

  window.RPT_CHARTS = window.RPT_CHARTS || {};
  window.RPT_CHARTS.path = { render: render, init: init, dash: dash };
})();
