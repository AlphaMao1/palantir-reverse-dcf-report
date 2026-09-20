/* 章五：现金流 —— 一个真实年份的完整链条与价值构成 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var fmt = U.fmt, dom = U.dom;

  function rows() { return RPT.annualRows('main') || []; }
  function rowOf(y) { var r = rows(); for (var i = 0; i < r.length; i++) if (r[i].year === y) return r[i]; return r[0]; }

  /* 链条定义：label, value, kind(total|sub), note */
  function chain(x) {
    return [
      { key: 'revenue', label: '收入', value: x.revenue, kind: 'total', note: '上一年的收入 × (1 + 当年增速 ' + fmt.pct2(x.growth) + ')' },
      { key: 'cost', label: '经营成本与费用', value: -(x.revenue - x.ebit), kind: 'sub', note: '收入 − GAAP 经营利润；已含研发、销售与股票薪酬' },
      { key: 'ebit', label: 'GAAP 经营利润', value: x.ebit, kind: 'total', note: '收入 × ' + fmt.pct2(x.margin) },
      { key: 'tax', label: '现金税', value: -x.cashTax, kind: 'sub', note: '按 23% 现金税率' },
      { key: 'nopat', label: '税后经营利润（NOPAT）', value: x.nopat, kind: 'total', note: '经营利润 − 现金税' },
      { key: 'capex', label: '净资本开支', value: -x.netCapex, kind: 'sub', note: '资本开支 0.6% 收入 − 折旧 0.45% 收入' },
      { key: 'wc', label: '经营营运资金增加', value: -x.wcChange, kind: 'sub', note: '收入增加额 × 1.75%'  },
      { key: 'fcff', label: '企业自由现金流（FCFF）', value: x.fcff, kind: 'total', note: '税后经营利润 − 再投资；可供资本提供者分享' },
      { key: 'pv', label: '折成今天的价值', value: x.pvFcff, kind: 'total', note: '按 ' + fmt.yr(x.t) + ' 年折现（估值日到 2027 年末 469/365 年起算）', isPv: true },
    ];
  }

  /* ---------------- 现金流桥 ---------------- */
  function renderBridge(host, x) {
    var ch = chain(x);
    var maxV = Math.max.apply(null, ch.map(function (s) { return Math.abs(s.value); }));
    var probe = U.frame(host, { height: 60, key: 'cf-probe', margin: { top: 8, right: 8, bottom: 8, left: 8 } });
    var compact = probe.iw < 560;
    probe.clear();

    if (compact) {
      /* 窄屏改为横向条：标签在左、数值在右，不用缩小的桌面图 */
      var rowH = 34;
      var optH = {
        height: ch.length * rowH + 26, key: 'cf-bridge-h-' + x.year,
        title: x.year + ' 年从收入到现值的计算桥',
        desc: ch.map(function (s) { return s.label + ' ' + fmt.signedM(s.value); }).join('；') + '（百万美元）。',
        margin: { top: 26, right: 16, bottom: 26, left: 16 },
      };
      var fh = U.frame(host, optH), gh = fh.g, Eh = fh.E, Tth = fh.T;
      var iwH = fh.iw, ihH = fh.ih;
      var labW = Math.min(132, Math.round(iwH * 0.40));
      var valW = 78;
      var trackW = iwH - labW - valW - 10;
      var xh = fh.lin(0, maxV, 0, trackW);
      Tth(gh, 0, -12, '百万美元 · ' + x.year + 'E', 'axis-label');
      ch.forEach(function (s, i) {
        var yTop = i * rowH;
        var on = s.kind === 'total';
        var fill = s.isPv ? 'none' : (s.kind === 'total' ? '#2251ff' : '#a4573f');
        Tth(gh, 0, yTop + 15, s.label.split('（')[0], on ? 'val-label' : 'step-lbl');
        Eh('rect', { x: labW, y: yTop + 5, width: trackW, height: 15, fill: 'rgba(10,31,51,.05)' }, gh);
        Eh('rect', {
          x: labW, y: yTop + 5, width: Math.max(1, xh(Math.abs(s.value))), height: 15,
          fill: fill, stroke: s.isPv ? '#2251ff' : 'none', 'stroke-dasharray': s.isPv ? '3 2' : 'none',
          'stroke-width': s.isPv ? 1.4 : 0,
        }, gh);
        Tth(gh, labW + trackW + 8, yTop + 17, (s.value < 0 ? '−' : '') + fmt.m(Math.abs(s.value)), on ? 'val-label' : 'pt-label');
      });
      return;
    }

    var opt = {
      height: 400, key: 'cf-bridge-' + x.year,
      title: x.year + ' 年从收入到现值的计算桥',
      desc: ch.map(function (s) { return s.label + ' ' + fmt.signedM(s.value); }).join('；') + '（百万美元）。',
      margin: { top: 46, right: 20, bottom: 86, left: 76 },
      yDomain: [0, maxV * 1.12],
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih, y = f.y;

    f.ticksFor(0, maxV * 1.12, 5).forEach(function (t) {
      E('line', { x1: 0, x2: iw, y1: y(t), y2: y(t), 'class': 'grid' + (t === 0 ? ' zero' : '') }, g);
      Tt(g, -10, y(t) + 4, fmt.m0(t), 'tick', 'end');
    });
    Tt(g, -70, -20, '百万美元', 'axis-label');

    var slot = iw / ch.length, bw = Math.min(58, slot * 0.56);
    ch.forEach(function (s, i) {
      var cx = slot * i + slot / 2;
      var fill;
      if (s.isPv) fill = 'none';
      else if (s.kind === 'total') fill = '#2251ff';
      else fill = '#a4573f';
      var top = y(Math.abs(s.value)), h = Math.max(1, ih - top);
      var rect = E('rect', {
        x: cx - bw / 2, y: top, width: bw, height: h, fill: fill,
        stroke: s.isPv ? '#2251ff' : 'none', 'stroke-dasharray': s.isPv ? '4 3' : 'none',
        'stroke-width': s.isPv ? 1.6 : 0, 'class': 'bar',
      }, g);
      if (s.isPv) rect.setAttribute('data-pv', 'true');
      var txt = (s.value < 0 ? '−' : '') + fmt.m(Math.abs(s.value));
      Tt(g, cx, top - 7, txt, s.kind === 'total' ? 'val-label' : 'pt-sub', 'middle');
      /* 标签两行 */
      var words = s.label.split('（');
      Tt(g, cx, ih + 18, words[0], 'step-lbl', 'middle');
      if (words[1]) Tt(g, cx, ih + 32, '（' + words[1], 'pt-sub', 'middle');
      if (s.value < 0) Tt(g, cx, ih + 46, '扣减', 'pt-sub', 'middle');
      else if (s.isPv) Tt(g, cx, ih + 46, '折现', 'pt-sub', 'middle');
      else Tt(g, cx, ih + 46, s.kind === 'total' ? '小计' : '', 'pt-sub', 'middle');
    });
    /* 连接线：收入→利润、利润→NOPAT→FCFF */
    function link(a, b) {
      var xa = slot * a + slot / 2 + bw / 2, xb = slot * b + slot / 2 - bw / 2;
      var va = Math.abs(ch[a].value), vb = Math.abs(ch[b].value);
      var yy = y(Math.min(va, vb));
      E('line', { x1: xa, x2: xb, y1: yy, y2: yy, 'class': 'guide' }, g);
    }
    link(0, 2); link(2, 4); link(4, 7);
    Tt(g, 0, -22, '扣减项用陶土色，小计与现值用蓝色；现值不是经营成本，是折现后的同一笔钱。', 'pt-sub');
  }

  /* ---------------- 价值构成 ---------------- */
  function renderComposition(host) {
    var sc = RPT.scenario('main');
    var pvE = sc.operatingValue ? RPT.val('main.pvExplicit') : 0;
    var pvT = RPT.val('main.pvTerminal');
    var total = pvE + pvT;
    var target = RPT.val('bridge.target');
    var opt = {
      height: 250, key: 'cf-comp',
      title: '经营价值的构成：显式期现值与预测期之后的经营价值',
      desc: '显式期现值 ' + fmt.m(pvE) + ' 百万美元占 ' + fmt.pct1(pvE / total) +
        '；预测期之后的经营价值现值 ' + fmt.m(pvT) + ' 百万美元占 ' + fmt.pct1(pvT / total) +
        '。两者之和 ' + fmt.m(total) + ' 百万美元，与目标经营价值 ' + fmt.m(target) + ' 百万美元一致。',
      margin: { top: 46, right: 30, bottom: 70, left: 30 },
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih;
    f.svg.setAttribute('data-scenario', 'main');
    f.svg.setAttribute('data-pv-explicit', String(pvE));
    f.svg.setAttribute('data-pv-terminal', String(pvT));
    f.svg.setAttribute('data-scenario', 'main');
    f.svg.setAttribute('data-pv-explicit', String(pvE));
    f.svg.setAttribute('data-pv-terminal', String(pvT));
    var barH = 56, barY = Math.round(ih * 0.28);
    var wE = iw * (pvE / total), wT = iw * (pvT / total);
    E('rect', { x: 0, y: barY, width: wE, height: barH, fill: '#2251ff', 'class': 'bar' }, g);
    E('rect', { x: wE, y: barY, width: wT, height: barH, fill: 'rgba(92,122,143,.42)', 'class': 'bar' }, g);
    Tt(g, wE / 2, barY + barH / 2 + 5, fmt.m0(pvE) + '（' + fmt.pct1(pvE / total) + '）', 'val-label', 'middle');
    Tt(g, wE + wT / 2, barY + barH / 2 + 5, fmt.m0(pvT) + '（' + fmt.pct1(pvT / total) + '）', 'val-label', 'middle');
    Tt(g, wE / 2, barY - 10, '显式期现值 2027–2036', 'pt-sub', 'middle');
    Tt(g, wE + wT / 2, barY - 10, '预测期之后的经营价值（终值）现值', 'pt-sub', 'middle');
    E('line', { x1: 0, x2: iw, y1: barY + barH + 14, y2: barY + barH + 14, 'class': 'axis' }, g);
    if (iw < 520) {
      /* 窄屏拆两行，避免长句伸出画布 */
      Tt(g, 0, barY + barH + 36, '合计 ＝ 目标经营价值 ' + fmt.m(target) + ' 百万美元', 'pt-label');
      Tt(g, 0, barY + barH + 54, '终值现值占 ' + fmt.pct1(RPT.val('main.terminalShare')), 'pt-sub');
    } else {
      Tt(g, 0, barY + barH + 36, '合计 ' + fmt.m(total) + ' 百万美元 ＝ 目标经营价值 ' + fmt.m(target) + ' 百万美元', 'pt-label');
      Tt(g, 0, barY + barH + 54, '终值现值占 ' + fmt.pct1(RPT.val('main.terminalShare')) + '；换一种终值处理，这个比例和等值增速都会移动。', 'pt-sub');
    }
  }

  /* ---------------- 读数 ---------------- */
  function renderReadout(x) {
    var host = dom.qs('#cashflow-readout');
    dom.clear(host);
    var items = [
      { label: '年份', value: x.year + 'E', unit: '主路径第 ' + x.i + ' 年', wide: true },
      { label: '收入', value: fmt.m(x.revenue), unit: '百万美元' },
      { label: 'GAAP 经营利润', value: fmt.m(x.ebit), unit: '利润率 ' + fmt.pct1(x.margin) },
      { label: '现金税', value: fmt.m(x.cashTax), unit: '23% 现金税率' },
      { label: '税后经营利润', value: fmt.m(x.nopat), unit: 'NOPAT' },
      { label: '再投资合计', value: fmt.m(x.reinvestment), unit: '净资本开支 ' + fmt.m(x.netCapex) + ' ＋ 营运资金 ' + fmt.m(x.wcChange) },
      { label: '企业自由现金流', value: fmt.m(x.fcff), unit: 'FCFF · 占税后利润 ' + fmt.pct1(x.fcff / x.nopat) },
      { label: '折成今天的价值', value: fmt.m(x.pvFcff), unit: '折现 ' + fmt.yr(x.t) + ' 年' },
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
  function renderTables(x) {
    T.build(dom.qs('[data-table="cashflow-annual"]'), {
      id: 'cashflow-annual', caption: '主路径逐年现金流 · 百万美元 · value-driver base 情景',
      columns: [
        { key: 'y' }, { key: 'g', label: '增速', num: true }, { key: 'rev', label: '收入', num: true },
        { key: 'mg', label: '利润率', num: true }, { key: 'ebit', label: '经营利润', num: true },
        { key: 'tax', label: '现金税', num: true }, { key: 'nopat', label: 'NOPAT', num: true },
        { key: 'capex', label: '净资本开支', num: true }, { key: 'wc', label: '营运资金', num: true },
        { key: 'fcff', label: 'FCFF', num: true }, { key: 't', label: '折现年数', num: true },
        { key: 'pv', label: '现值', num: true },
      ],
      rows: rows().map(function (r) {
        return {
          y: r.year + 'E', g: fmt.pct1(r.growth), rev: fmt.m(r.revenue), mg: fmt.pct1(r.margin),
          ebit: fmt.m(r.ebit), tax: fmt.m(r.cashTax), nopat: fmt.m(r.nopat), capex: fmt.m(r.netCapex),
          wc: fmt.m(r.wcChange), fcff: fmt.m(r.fcff), t: fmt.yr(r.t), pv: fmt.m(r.pvFcff),
          _active: r.year === x.year,
        };
      }),
    });
    var t = RPT.terminalOf('main');
    T.build(dom.qs('[data-table="terminal-main"]'), {
      id: 'terminal-main', caption: '预测期之后的经营价值怎么来 · 主路径（value-driver base 情景）',
      columns: [{ key: 'name' }, { key: 'val', label: '数值', num: true }, { key: 'note' }],
      rows: t ? [
        { name: '显式末年（2036E）税后经营利润', val: fmt.m(x.nopat), note: '当年实际值' },
        { name: '显式末年再投资 / NOPAT', val: fmt.pct2(x.reinvestment / x.nopat), note: '研发与销售投入已费用化，账面再投资很小' },
        { name: '终值首年（2037E）税后经营利润', val: fmt.m(t.nextNopat), note: '按 3% 长期增长外推' },
        { name: '终值再投资率', val: fmt.pct2(t.terminalReinvestmentRate), note: '＝ 长期增长 3% ÷ 终值 ROIIC 12%' },
        { name: '终值再投资', val: fmt.m(t.terminalReinvestment), note: '下一期 NOPAT × 再投资率' },
        { name: '终值首年现金流', val: fmt.m(t.terminalFcf), note: '下一期 NOPAT − 终值再投资' },
        { name: '终值（2037E 起）', val: fmt.m(t.terminalValue), note: '终值首年现金流 ÷（资本成本 − 长期增长）' },
        { name: '终值现值', val: fmt.m(t.pvTerminal), note: '折回估值日', _active: true },
      ] : [],
    });
    var sc = RPT.calibration.scenarios;
    T.build(dom.qs('[data-table="terminal-scope"]'), {
      id: 'terminal-scope', caption: '三种终值处理 · 相同其他假设下分别反解增长',
      columns: [
        { key: 'name' }, { key: 'rate', label: '终值再投资率', num: true },
        { key: 'g', label: '等值增速', num: true }, { key: 'r', label: '2036E 收入', num: true },
        { key: 'ts', label: '终值现值占比', num: true },
      ],
      rows: [
        {
          name: '计入稳态再投资（value-driver，base 情景）', rate: '25.00%', g: fmt.pct2(sc.main.growthHigh),
          r: fmt.m0(sc.main.finalRevenue), ts: fmt.pct1(sc.main.terminalShare), _active: true,
        },
        {
          name: '不额外扣终值再投资（author_inflation，对照口径）', rate: '0.00%', g: fmt.pct2(sc.mainAuthorInflation.growthHigh),
          r: fmt.m0(sc.mainAuthorInflation.finalRevenue), ts: fmt.pct1(sc.mainAuthorInflation.terminalShare),
        },
        {
          name: '沿用显式末年再投资率（explicit_consistent，对照口径）', rate: '0.58%', g: fmt.pct2(sc.mainExplicitConsistent.growthHigh),
          r: fmt.m0(sc.mainExplicitConsistent.finalRevenue), ts: fmt.pct1(sc.mainExplicitConsistent.terminalShare),
        },
      ],
    });
    renderChainList(x);
  }

  function renderChainList(x) {
    var ol = dom.qs('#cashflow-chain');
    if (!ol) return;
    dom.clear(ol);
    chain(x).forEach(function (s) {
      var li = dom.el('li');
      li.innerHTML = '';
      li.appendChild(dom.el('b', null, s.label + '：'));
      li.appendChild(document.createTextNode(
        (s.value < 0 ? '−' : '') + fmt.m(Math.abs(s.value)) + ' 百万美元。' + s.note));
      ol.appendChild(li);
    });
  }

  /* ---------------- 控件 ---------------- */
  function init() {
    var sel = dom.qs('#cashflow-year');
    if (!sel) return;
    rows().forEach(function (x) {
      var o = dom.el('option', null, x.year + 'E');
      o.value = String(x.year);
      sel.appendChild(o);
    });
    sel.value = String(ST.get().cashflow.year);
    dom.on(sel, 'change', function () { ST.update('cashflow', { year: Number(sel.value) }); });
    dom.qsa('#cashflow-year-step button').forEach(function (b) {
      dom.on(b, 'click', function () {
        var r = rows(), dir = Number(b.getAttribute('data-dir')), i = 0;
        for (var k = 0; k < r.length; k++) if (r[k].year === ST.get().cashflow.year) i = k;
        i = Math.min(r.length - 1, Math.max(0, i + dir));
        ST.update('cashflow', { year: r[i].year });
      });
    });
  }

  function render(st) {
    var x = rowOf(st.cashflow.year);
    var sel = dom.qs('#cashflow-year');
    if (sel && String(x.year) !== sel.value) sel.value = String(x.year);
    dom.qs('#cashflow-year-label').textContent = x.year + 'E';
    dom.qs('#cashflow-fig-sub').textContent = '单位：百万美元 · 主路径 ' + x.year + 'E';
    renderBridge(dom.qs('#chart-cashflow-bridge'), x);
    renderComposition(dom.qs('#chart-value-composition'));
    renderReadout(x);
    dom.qs('#cashflow-after').textContent = x.year + '年，经营利润扣除现金税后，留下税后经营利润 ' + fmt.m(x.nopat) +
      ' 百万美元；再减去 ' + fmt.m(x.reinvestment) + ' 百万美元再投资，得到现金流 ' + fmt.m(x.fcff) +
      ' 百万美元。这笔未来的钱折算到今天，对应 ' + fmt.m(x.pvFcff) + ' 百万美元。';
    renderTables(x);
    ST.addComparison({
      chapter: 'cashflow', id: 'cashflow-year-' + x.year,
      label: '主路径 ' + x.year + 'E 的完整计算',
      note: '收入 ' + fmt.m(x.revenue) + ' → 经营利润 ' + fmt.m(x.ebit) + ' → 税后 ' + fmt.m(x.nopat) +
        ' → 再投资 ' + fmt.m(x.reinvestment) + ' → 现金流 ' + fmt.m(x.fcff) + ' → 现值 ' + fmt.m(x.pvFcff) + ' 百万美元。',
    });
  }

  function dash(st) {
    var x = rowOf(st.cashflow.year);
    return {
      mode: '选择年份：' + x.year + 'E',
      fixed: '现金税率 23% · 净资本开支 0.6% 收入 − 折旧 0.45% · 营运资金 1.75% 收入',
      results: [
        { label: '收入', value: fmt.m(x.revenue) },
        { label: '税后利润', value: fmt.m(x.nopat) },
        { label: '现金流', value: fmt.m(x.fcff) },
        { label: '现值', value: fmt.m(x.pvFcff) },
      ],
    };
  }

  window.RPT_CHARTS = window.RPT_CHARTS || {};
  window.RPT_CHARTS.cashflow = { render: render, init: init, dash: dash };
})();
