/* 章四：增长 × 时间 —— 预测期尺与两条逐年路径 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var fmt = U.fmt, dom = U.dom;

  /* 已有增长—预测期组合（离散记录，不插值） */
  function fromScenario(s) {
    return {
      id: s.id,
      growthHigh: s.growthHigh, horizon: s.horizon, value: s.operatingValue,
      deviation: s.residual / RPT.val('bridge.target'),
      perShare: s.perShare, terminalShare: s.terminalShare, finalRevenue: s.finalRevenue,
      residual: s.residual, relativeError: s.relativeError,
      hasAnnualRows: !!RPT.annualRows(s.id), scenarioId: s.id, matchKind: s.matchKind,
    };
  }

  function buildCases() {
    var out = [];
    /* 45% 与 55% 的完整记录来自回代表；扫描摘要里没有这两档 */
    var s45 = RPT.scenario('long45'), s55 = RPT.scenario('horizon13');
    if (s45) out.push(fromScenario(s45));
    if (s55) out.push(fromScenario(s55));
    RPT.frontier('growthHorizon').forEach(function (p) {
      if (Math.abs(p.growthHigh - 0.45) < 1e-9 || Math.abs(p.growthHigh - 0.55) < 1e-9) return;
      out.push({
        id: p.id, growthHigh: p.growthHigh, horizon: p.horizon, value: p.value,
        deviation: p.deviation, perShare: null, terminalShare: null, finalRevenue: null,
        residual: null, relativeError: null,
        hasAnnualRows: false, scenarioId: null, matchKind: 'forward_value',
      });
    });
    return out.sort(function (a, b) { return a.growthHigh - b.growthHigh; });
  }
  var CASES = null;
  function cases() { if (!CASES) CASES = buildCases(); return CASES; }
  function caseOf(id) { for (var i = 0; i < cases().length; i++) if (cases()[i].id === id) return cases()[i]; return cases()[0]; }

  /* ---------------- 预测期尺 ---------------- */
  function renderRuler(host, c) {
    var maxY = 2046, minY = 2027;
    var mainH = RPT.val('assumptions.horizon');
    var opt = {
      height: 250, key: 'time-ruler',
      title: '预测期尺：主路径与所选组合各把显式期拉到哪一年',
      desc: '主路径显式期 ' + mainH + ' 年，到 ' + (minY + mainH - 1) + ' 年。所选组合增速 ' +
        fmt.pct0(c.growthHigh) + '，显式期 ' + c.horizon + ' 年，到 ' + (minY + c.horizon - 1) + ' 年。',
      margin: { top: 58, right: 30, bottom: 60, left: 30 },
      xDomain: [minY - 0.6, maxY + 0.6],
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih;
    f.svg.setAttribute('data-case', c.id);
    f.svg.setAttribute('data-horizon', String(c.horizon));
    f.svg.setAttribute('data-growth', String(c.growthHigh));
    f.svg.setAttribute('data-case', c.id);
    f.svg.setAttribute('data-horizon', String(c.horizon));
    f.svg.setAttribute('data-growth', String(c.growthHigh));

    [2027, 2030, 2035, 2040, 2046].forEach(function (y) {
      E('line', { x1: f.x(y), x2: f.x(y), y1: 22, y2: ih - 10, 'class': 'grid' }, g);
      Tt(g, f.x(y), ih + 8, String(y), 'tick', 'middle');
    });
    E('line', { x1: 0, x2: iw, y1: ih - 10, y2: ih - 10, 'class': 'axis' }, g);
    Tt(g, iw / 2, ih + 30, '日历年', 'axis-label', 'middle');
    Tt(g, 0, -34, '显式预测期长度（年）', 'axis-label');

    function lane(yTop, h, from, to, color, label, value) {
      E('rect', { x: f.x(from), y: yTop, width: Math.max(2, f.x(to) - f.x(from)), height: h, fill: color, rx: 1 }, g);
      Tt(g, 0, yTop - 6, label, 'val-label');
      if (f.x(to) > iw - 150) Tt(g, iw, yTop + h / 2 + 4, value, 'pt-sub', 'end');
      else Tt(g, f.x(to) + 8, yTop + h / 2 + 4, value, 'pt-sub');
    }
    lane(ih * 0.22, 24, minY, minY + mainH - 1, '#2251ff', '主路径 ' + mainH + ' 年',
      '至 ' + (minY + mainH - 1) + ' 年 · 增速 ' + fmt.pct2(RPT.scenario('main').growthHigh));
    lane(ih * 0.62, 24, minY, minY + c.horizon - 1, 'rgba(92,122,143,.42)', '所选 ' + c.horizon + ' 年',
      '至 ' + (minY + c.horizon - 1) + ' 年 · 增速 ' + fmt.pct0(c.growthHigh));

    [[minY + mainH - 1, ih * 0.22 + 12], [minY + c.horizon - 1, ih * 0.62 + 12]].forEach(function (m) {
      E('circle', { cx: f.x(m[0]), cy: m[1], r: 6, 'class': 'dot is-open' }, g);
    });
    Tt(g, f.x(minY + c.horizon - 1), ih * 0.62 + 44,
      c.matchKind === 'nearest_integer' ? '最近整数档位（不是精确等值根）' : '已有离散档位', 'pt-sub', 'end');
  }

  /* ---------------- 两条路径 ---------------- */
  function renderPaths(host, c) {
    var main = RPT.annualRows('main') || [];
    var sel = c.hasAnnualRows ? (RPT.annualRows(c.scenarioId) || []) : [];
    var allY = main.map(function (r) { return r.year; });
    sel.forEach(function (r) { if (allY.indexOf(r.year) < 0) allY.push(r.year); });
    allY.sort(function (a, b) { return a - b; });
    var maxRev = Math.max.apply(null, main.map(function (r) { return r.revenue; })
      .concat(sel.map(function (r) { return r.revenue; })).concat([RPT.val('start.revenue')])) * 1.14;
    var maxPv = Math.max.apply(null, main.map(function (r) { return r.pvFcff; })
      .concat(sel.map(function (r) { return r.pvFcff; }))) * 1.2;

    var opt = {
      height: 420, key: 'time-paths',
      title: '主路径与所选组合的逐年收入与现金流现值',
      desc: '主路径（' + fmt.pct2(RPT.scenario('main').growthHigh) + '，10 年）逐年收入与现值' +
        (sel.length ? '；所选组合（' + fmt.pct0(c.growthHigh) + '，' + c.horizon + ' 年）逐年收入与现值' : '；所选组合只有汇总结果，没有逐年记录，因此不画它的年度线。') +
        '。缺失的年度不补零、不续画。',
      margin: { top: 40, right: 26, bottom: 62, left: 74 },
      xDomain: [2026.4, allY[allY.length - 1] + 0.6],
    };    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih;
    f.svg.setAttribute('data-case', c.id);
    f.svg.setAttribute('data-annual', sel.length ? 'yes' : 'no');
    var split = Math.round(ih * 0.54);

    var yR = f.lin(0, maxRev, split, 0);
    f.ticksFor(0, maxRev, 4).forEach(function (t) {
      E('line', { x1: 0, x2: iw, y1: yR(t), y2: yR(t), 'class': 'grid' }, g);
      Tt(g, -10, yR(t) + 4, fmt.m0(t), 'tick', 'end');
    });
    Tt(g, -64, -20, '收入（百万美元）', 'axis-label');
    E('line', { x1: 0, x2: iw, y1: split, y2: split, 'class': 'axis' }, g);
    allY.forEach(function (y) {
      if ((y - 2026) % 5 !== 0 && y !== allY[allY.length - 1]) return;
      Tt(g, f.x(y), split + 18, String(y), 'tick', 'middle');
    });

    var bw = Math.min(30, iw / (allY.length + 3));
    E('rect', { x: f.x(2026) - bw / 2, y: yR(RPT.val('start.revenue')), width: bw, height: split - yR(RPT.val('start.revenue')), fill: 'rgba(92,122,143,.22)' }, g);
    Tt(g, f.x(2026), yR(RPT.val('start.revenue')) - 6, fmt.m0(RPT.val('start.revenue')), 'pt-sub', 'middle');

    function drawSeries(rows, color, dash, label) {
      var pts = rows.map(function (r) { return [f.x(r.year), yR(r.revenue)]; });
      if (pts.length > 1) E('path', { d: U.path(pts), fill: 'none', stroke: color, 'stroke-width': dash ? 1.8 : 2.2, 'stroke-dasharray': dash ? '5 4' : 'none' }, g);
      rows.forEach(function (r) { E('circle', { cx: f.x(r.year), cy: yR(r.revenue), r: 3.4, fill: color }, g); });
      if (rows.length) {
        var last = rows[rows.length - 1];
        if (f.x(last.year) > iw - 70) Tt(g, f.x(last.year) - 8, yR(last.revenue) + 4, label, 'pt-sub', 'end');
        else Tt(g, f.x(last.year) + 8, yR(last.revenue) + 4, label, 'pt-sub');
      }
    }
    if (sel.length) drawSeries(sel, '#5c7a8f', true, '所选组合');
    drawSeries(main, '#2251ff', false, '主路径');

    var yP = f.lin(0, maxPv, ih, split);
    f.ticksFor(0, maxPv, 3).forEach(function (t) {
      var yy = yP(t);
      if (yy <= split || yy > ih) return;
      E('line', { x1: 0, x2: iw, y1: yy, y2: yy, 'class': 'grid' }, g);
      Tt(g, -10, yy + 4, fmt.m0(t), 'tick', 'end');
    });
    Tt(g, -64, split - 8, '折成今天的价值（百万美元）', 'axis-label');

    function drawSeriesPv(rows, color, dash) {
      var pts = rows.map(function (r) { return [f.x(r.year), yP(r.pvFcff)]; });
      if (pts.length > 1) E('path', { d: U.path(pts), fill: 'none', stroke: color, 'stroke-width': dash ? 1.6 : 2, 'stroke-dasharray': dash ? '5 4' : 'none' }, g);
      rows.forEach(function (r) { E('circle', { cx: f.x(r.year), cy: yP(r.pvFcff), r: 3, fill: color }, g); });
    }
    if (sel.length) drawSeriesPv(sel, '#5c7a8f', true);
    drawSeriesPv(main, '#2251ff', false);

    if (!sel.length) {
      Tt(g, iw / 2, (split + ih) / 2, '这一档模型只给了汇总结果，没有逐年记录，因此不画它的年度线。', 'pt-sub', 'middle');
    }
  }

  /* ---------------- 读数 ---------------- */
  function renderReadout(c) {
    var host = dom.qs('#time-readout');
    dom.clear(host);
    var target = RPT.val('bridge.target');
    var items = [
      { label: '2027–2029 收入增速', value: fmt.pct0(c.growthHigh), unit: '这条路径的前期增长', wide: true },
      { label: '显式预测期', value: c.horizon + ' 年', unit: '2027–' + (2027 + c.horizon - 1) },
      { label: '经营价值', value: fmt.m(c.value), unit: '百万美元' },
      { label: '与目标偏差', value: fmt.signedPct(c.deviation, 2), unit: '目标 ' + fmt.m(target) + ' 百万美元' },
      { label: '回代每股', value: c.perShare ? fmt.usdN(c.perShare) + ' 美元' : '未提供', unit: c.matchKind === 'nearest_integer' ? '最近整数档位，不是精确等值根' : '该档位没有逐股记录' },
      { label: '终值现值占比', value: c.terminalShare ? fmt.pct1(c.terminalShare) : '未提供', unit: '预测期越长，终值占比越低' },
      { label: '末年收入', value: c.finalRevenue ? fmt.m0(c.finalRevenue) : '未提供', unit: c.finalRevenue ? (2027 + c.horizon - 1) + 'E · 百万美元' : '该档位没有逐年记录' },
    ];
    items.forEach(function (it) {
      var d = dom.el('div', 'ro-item' + (it.wide ? ' is-wide' : ''));
      d.appendChild(dom.el('span', 'ro-label', it.label));
      d.appendChild(dom.el('span', 'ro-value', it.value));
      d.appendChild(dom.el('span', 'ro-unit', it.unit));
      host.appendChild(d);
    });
  }

  /* ---------------- 表 ---------------- */
  function renderTables(c) {
    T.build(dom.qs('[data-table="time-table"]'), {
      id: 'time-table', caption: '已有的增长—预测期组合 · 其余条件固定',
      columns: [
        { key: 'g', label: '2027–2029 增速', num: true }, { key: 'h', label: '等值预测期', num: true },
        { key: 'v', label: '经营价值', num: true }, { key: 'd', label: '与目标偏差', num: true },
        { key: 'p', label: '回代每股', num: true }, { key: 'n', label: '说明' },
      ],
      rows: cases().map(function (x) {
        return {
          g: fmt.pct0(x.growthHigh), h: x.horizon + ' 年', v: fmt.m(x.value),
          d: fmt.signedPct(x.deviation, 2),
          p: x.perShare ? fmt.usdN(x.perShare) + ' 美元' : '—',
          n: x.matchKind === 'nearest_integer' ? '最近整数档位' : '已有离散档位',
          _active: x.id === c.id,
        };
      }),
    });
    var rows = RPT.annualRows('long45') || [];
    T.build(dom.qs('[data-table="time-annual"]'), {
      id: 'time-annual', caption: '17 年条件化预测期路径逐年明细 · 百万美元 · 高增期增速 45%',
      columns: [
        { key: 'y' }, { key: 'g', label: '增速', num: true }, { key: 'rev', label: '收入', num: true },
        { key: 'mg', label: '利润率', num: true }, { key: 'fcff', label: '现金流', num: true }, { key: 'pv', label: '现值', num: true },
      ],
      rows: rows.map(function (x) {
        return {
          y: x.year + 'E', g: fmt.pct1(x.growth), rev: fmt.m(x.revenue), mg: fmt.pct2(x.margin),
          fcff: fmt.m(x.fcff), pv: fmt.m(x.pvFcff),
          _active: x.i === 1 || x.year === 2043,
        };
      }),
    });
  }

  /* ---------------- 控件 ---------------- */
  function init() {
    var wrap = dom.qs('#time-case');
    cases().forEach(function (c) {
      var b = dom.el('button', null, fmt.pct0(c.growthHigh) + ' · ' + c.horizon + ' 年');
      b.type = 'button';
      b.setAttribute('data-val', c.id);
      b.setAttribute('aria-pressed', c.id === ST.get().time.caseId ? 'true' : 'false');
      wrap.appendChild(b);
      dom.on(b, 'click', function () {
        dom.qsa('button', wrap).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        ST.update('time', { caseId: c.id });
      });
    });
  }

  function render(st) {
    var c = caseOf(st.time.caseId);
    dom.qs('#time-case-label').textContent = fmt.pct0(c.growthHigh) + ' · ' + c.horizon + ' 年';
    var wrap = dom.qs('#time-case');
    dom.qsa('button', wrap).forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-val') === c.id ? 'true' : 'false');
    });
    dom.qs('#time-fig-sub').textContent = '单位：年 · 主路径为默认条件（10 年显式期）';
    renderRuler(dom.qs('#chart-time-horizon'), c);
    renderPaths(dom.qs('#chart-time-paths'), c);
    renderReadout(c);
    renderTables(c);
    dom.qs('#time-after').textContent = '前三年收入增速取' + fmt.pct0(c.growthHigh) + '，随后逐年放缓，预测期延长到' + c.horizon + '年。这组条件对应经营价值' + fmt.m(c.value) + '百万美元，与当前价格对应的目标相差' + fmt.signedPct(c.deviation, 2) + '。这是按整数年比较得到的档位。';
    ST.addComparison({
      chapter: 'time', id: 'time-' + c.id,
      label: fmt.pct0(c.growthHigh) + ' 增长 · ' + c.horizon + ' 年显式期',
      note: '经营价值 ' + fmt.m(c.value) + ' 百万美元，与目标偏差 ' + fmt.signedPct(c.deviation, 2) +
        (c.perShare ? '；回代每股 ' + fmt.usdN(c.perShare) + ' 美元（最近整数档位）。' : '；该档位没有逐股记录。'),
    });
  }

  function dash(st) {
    var c = caseOf(st.time.caseId);
    return {
      mode: fmt.pct0(c.growthHigh) + ' 增长 · ' + c.horizon + ' 年显式期',
      fixed: '终点利润率 45% · 现金税率 23% · 资本成本 11.86% · 目标经营价值不变',
      results: [
        { label: '经营价值', value: fmt.m(c.value) },
        { label: '与目标偏差', value: fmt.signedPct(c.deviation, 2) },
        { label: '回代每股', value: c.perShare ? fmt.usdN(c.perShare) + ' 美元' : '未提供' },
        { label: '终值占比', value: c.terminalShare ? fmt.pct1(c.terminalShare) : '未提供' },
      ],
    };
  }

  window.RPT_CHARTS = window.RPT_CHARTS || {};
  window.RPT_CHARTS.time = { render: render, init: init, dash: dash };
})();
