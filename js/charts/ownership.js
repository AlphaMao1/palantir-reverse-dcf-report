/* 章七：股份分配 —— SBC 两种口径的双分支联动 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var fmt = U.fmt, dom = U.dom;

  var SCOPES = {
    A: {
      key: 'A', label: '口径 A · 计为成本',
      opValue: RPT.val('bridge.target'), equity: RPT.val('bridge.marketCap'),
      shares: RPT.val('bridge.shares'), perShare: RPT.val('main.perShare'),
      isoGrowth: RPT.val('main.growth'),
      cashflowLabel: '股票薪酬计入 GAAP 经营利润',
      shareLabel: '既有奖励按估值日价格计入稀释（178.113 百万股）',
      note: 'SBC 是经济成本；同时把既有奖励的稀释计入股数。',
    },
    B: {
      key: 'B', label: '口径 B · 加回并计稀释',
      opValue: RPT.val('alt.opValue'), equity: RPT.val('alt.equity'),
      shares: RPT.val('alt.shares'), perShare: RPT.val('alt.perShare'),
      isoGrowth: RPT.val('alt.isoGrowth'),
      newShares: RPT.val('alt.newShares'),
      cashflowLabel: '股票薪酬加回经营现金流',
      shareLabel: '每年 SBC 按估值日价格折算为新增股份',
      note: '不允许只加回现金流却不调股数。',
    },
  };
  function scope(k) { return SCOPES[k] || SCOPES.A; }

  /* ---------------- 图：两条输入链 ---------------- */
  function renderFlow(host, st) {
    var mode = st.ownership.mode;
    var sel = st.ownership.scope;
    var opt = {
      height: mode === 'samePrice' ? 300 : 420, key: 'sbc-' + mode,
      title: mode === 'samePrice'
        ? '同一价格下，两种口径分别需要多快增长'
        : '同一经营路径下，两种口径从企业现金流到每股价值',
      desc: '',
      margin: { top: 46, right: 30, bottom: mode === 'samePrice' ? 64 : 76, left: 30 },
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih;
    f.svg.setAttribute('data-mode', mode);
    f.svg.setAttribute('data-scope', sel);
    f.svg.setAttribute('data-mode', mode);
    f.svg.setAttribute('data-scope', sel);

    if (mode === 'samePrice') {
      var list = [SCOPES.A, SCOPES.B];
      var maxI = 0, minI = 1;
      list.forEach(function (s) { maxI = Math.max(maxI, s.isoGrowth); minI = Math.min(minI, s.isoGrowth); });
      var lo = (minI - (maxI - minI) * 0.9), hi = maxI + (maxI - minI) * 0.9;
      var yc = f.lin(lo, hi, ih, 0);
      f.ticksFor(lo, hi, 4).forEach(function (t) {
        E('line', { x1: 0, x2: iw, y1: yc(t), y2: yc(t), 'class': 'grid' }, g);
        Tt(g, -10, yc(t) + 4, fmt.pct0(t), 'tick', 'end');
      });
      Tt(g, 0, -20, '2027–2029 等值增速（%）', 'axis-label');
      E('line', { x1: 0, x2: iw, y1: ih, y2: ih, 'class': 'axis' }, g);
      E('line', { x1: 0, x2: 0, y1: 0, y2: ih, 'class': 'axis' }, g);
      var xs = [iw * 0.24, iw * 0.7];
      list.forEach(function (s, i) {
        var on = s.key === sel;
        E('circle', { cx: xs[i], cy: yc(s.isoGrowth), r: on ? 9 : 6, 'class': 'dot' + (on ? ' is-active' : '') }, g);
        Tt(g, xs[i], yc(s.isoGrowth) - 16, fmt.pct2(s.isoGrowth), 'val-label', 'middle');
        Tt(g, xs[i], ih + 22, s.label, 'pt-label', 'middle');
        Tt(g, xs[i], ih + 38, on ? '当前口径' : '另一口径', 'pt-sub', 'middle');
      });
      E('line', { x1: xs[0], x2: xs[1], y1: yc(SCOPES.A.isoGrowth), y2: yc(SCOPES.B.isoGrowth), 'class': 'guide' }, g);
      Tt(g, (xs[0] + xs[1]) / 2, (yc(SCOPES.A.isoGrowth) + yc(SCOPES.B.isoGrowth)) / 2 - 12,
        '差 ' + fmt.m((SCOPES.B.isoGrowth - SCOPES.A.isoGrowth) * 100, 2) + ' 个百分点', 'pt-sub', 'middle');
      Tt(g, 0, -36, '两种口径都内部完整：成本与稀释同时计，或同时按同一价格折算。', 'pt-sub');
      return;
    }

    /* 同路径模式：两条链 */
    var maxMoney = Math.max(SCOPES.A.equity, SCOPES.B.equity);
    var maxShares = Math.max(SCOPES.A.shares, SCOPES.B.shares);
    var laneH = ih / 2;
    var compact = iw < 560;
    [SCOPES.A, SCOPES.B].forEach(function (s, i) {
      var on = s.key === sel;
      var y0 = laneH * i + 14, lh = laneH - 22;
      if (on) E('rect', { x: -8, y: y0 - 12, width: iw + 10, height: lh + 18, fill: 'rgba(34,81,255,.09)' }, g);
      var colW = iw / 4;

      function block(j, label, value, unit, frac) {
        var x0 = colW * j + 6, w = colW - 12;
        var bh = Math.max(12, lh * 0.30);
        E('rect', { x: x0, y: y0 + 16, width: w, height: bh, fill: 'rgba(10,31,51,.05)' }, g);
        E('rect', {
          x: x0, y: y0 + 16, width: Math.max(1, w * frac), height: bh,
          fill: on ? '#2251ff' : 'rgba(34,81,255,.30)', 'class': 'bar',
        }, g);
        Tt(g, x0, y0 + 12, label, on ? 'val-label' : 'step-lbl');
        Tt(g, x0, y0 + 16 + bh + 16, value, on ? 'val-label' : 'pt-label');
        /* 窄屏用简短口径，长说明放到读数与展开层 */
        Tt(g, x0, y0 + 16 + bh + 32, compact ? unit.short : unit.long, 'pt-sub');
        if (j < 3) {
          var ax = x0 + w + 2;
          E('line', { x1: ax, x2: ax + 6, y1: y0 + 16 + bh / 2, y2: y0 + 16 + bh / 2, stroke: '#5c7a8f', 'stroke-width': 1.2 }, g);
        }
      }
      Tt(g, 0, y0, s.label + (on ? '（当前）' : ''), 'step-lbl is-on');
      block(0, '经营价值', fmt.m0(s.opValue), { long: '百万美元 · ' + s.cashflowLabel, short: '百万美元' }, s.opValue / maxMoney);
      block(1, '权益价值', fmt.m0(s.equity), { long: '百万美元 · 加超额现金、减索取权', short: '百万美元' }, s.equity / maxMoney);
      block(2, '股数', fmt.sh(s.shares), { long: '百万股 · ' + s.shareLabel, short: '百万股' }, s.shares / maxShares);
      block(3, '每股价值', fmt.usdN(s.perShare) + ' 美元', { long: on ? '当前口径' : '另一口径', short: '美元/股' }, 1);
    });
    Tt(g, 0, -30, '金额与股数各用独立标尺，不做同图双纵轴。', 'pt-sub');
    if (compact) {
      Tt(g, 0, ih + 18, '口径 A 每股 ' + fmt.usdN(SCOPES.A.perShare) + ' 美元', 'pt-label');
      Tt(g, 0, ih + 34, '口径 B 每股 ' + fmt.usdN(SCOPES.B.perShare) + ' 美元，低 ' + fmt.usdN(Math.abs(RPT.val('sbc.diffPerShare'))) + ' 美元', 'pt-label');
      Tt(g, 0, ih + 52, '差异来自股票薪酬的计价与稀释的实现价格。', 'pt-sub');
    } else {
      Tt(g, 0, ih + 20, '口径 A 每股 ' + fmt.usdN(SCOPES.A.perShare) + ' 美元；口径 B 每股 ' + fmt.usdN(SCOPES.B.perShare) +
        ' 美元，低 ' + fmt.usdN(Math.abs(RPT.val('sbc.diffPerShare'))) + ' 美元。', 'pt-label');
    }
  }

  /* ---------------- 读数 ---------------- */
  function renderReadout(st) {
    var host = dom.qs('#sbc-readout');
    dom.clear(host);
    var s = scope(st.ownership.scope);
    var mode = st.ownership.mode;
    if (mode === 'samePrice') {
      [
        { label: '问法', value: '恢复到同一价格', unit: '不再比较每股价值，比较增长要求', wide: true },
        { label: '口径 A 等值增速', value: fmt.pct2(SCOPES.A.isoGrowth), unit: 'base 情景' },
        { label: '口径 B 等值增速', value: fmt.pct2(SCOPES.B.isoGrowth), unit: '同一价格下' },
        { label: '差异', value: fmt.m((SCOPES.B.isoGrowth - SCOPES.A.isoGrowth) * 100, 2) + ' 个百分点', unit: '不改变主要结论' },
      ].forEach(function (it) {
        var d = dom.el('div', 'ro-item' + (it.wide ? ' is-wide' : ''));
        d.appendChild(dom.el('span', 'ro-label', it.label));
        d.appendChild(dom.el('span', 'ro-value', it.value));
        d.appendChild(dom.el('span', 'ro-unit', it.unit));
        host.appendChild(d);
      });
      return;
    }
    var items = [
      { label: '当前口径', value: s.label.split(' · ')[1], unit: s.label.split(' · ')[0] + ' · ' + s.note, wide: true },
      { label: '经营价值', value: fmt.m(s.opValue), unit: '百万美元' },
      { label: '权益价值', value: fmt.m(s.equity), unit: '百万美元' },
      { label: '股数', value: fmt.sh(s.shares), unit: s.newShares ? '百万股 · 含十年累计新增 ' + fmt.sh(s.newShares) + ' 百万股' : '百万股 · 含既有奖励稀释', wide: true },
      { label: '每股价值', value: fmt.usdN(s.perShare) + ' 美元', unit: st.ownership.scope === 'A' ? '主口径' : '比口径 A 低 ' + fmt.usdN(Math.abs(RPT.val('sbc.diffPerShare'))) + ' 美元' },
      { label: '同一价格所需增长', value: fmt.pct2(s.isoGrowth), unit: 'base 情景 · 2027–2029' },
    ];
    items.forEach(function (it) {
      var d = dom.el('div', 'ro-item' + (it.wide ? ' is-wide' : ''));
      d.appendChild(dom.el('span', 'ro-label', it.label));
      d.appendChild(dom.el('span', 'ro-value', it.value));
      d.appendChild(dom.el('span', 'ro-unit', it.unit));
      host.appendChild(d);
    });
  }

  function renderModePanel(st) {
    var host = dom.qs('#sbc-cashflow');
    dom.clear(host);
    dom.qs('#sbc-mode-label').textContent = st.ownership.mode === 'samePath'
      ? '同一经营路径，比较每股价值' : '恢复到同一价格，比较增长要求';
    dom.qsa('#sbc-mode button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-val') === st.ownership.mode ? 'true' : 'false');
    });
    if (st.ownership.mode === 'samePrice') {
      [
        { label: '口径 A（计为成本）', value: fmt.pct2(SCOPES.A.isoGrowth), unit: 'base 情景 · 2036E 收入 ' + fmt.m0(RPT.val('main.revenue')) + ' 百万美元' },
        { label: '口径 B（加回并计稀释）', value: fmt.pct2(SCOPES.B.isoGrowth), unit: '2036E 收入与口径 A 相同（同一经营路径）' },
        { label: '差异', value: fmt.m((SCOPES.B.isoGrowth - SCOPES.A.isoGrowth) * 100, 2) + ' 个百分点', unit: '差异来源是股票薪酬的计价与稀释的实现价格，不是现金流本身' },
      ].forEach(function (it) {
        var d = dom.el('div', 'ro-item');
        d.appendChild(dom.el('span', 'ro-label', it.label));
        d.appendChild(dom.el('span', 'ro-value', it.value));
        d.appendChild(dom.el('span', 'ro-unit', it.unit));
        host.appendChild(d);
      });
    } else {
      [
        { label: '口径 A 每股', value: fmt.usdN(SCOPES.A.perShare) + ' 美元', unit: '经营价值 ' + fmt.m(SCOPES.A.opValue) + ' ÷ ' + fmt.sh(SCOPES.A.shares) + ' 百万股' },
        { label: '口径 B 每股', value: fmt.usdN(SCOPES.B.perShare) + ' 美元', unit: '经营价值 ' + fmt.m(SCOPES.B.opValue) + ' ÷ ' + fmt.sh(SCOPES.B.shares) + ' 百万股' },
        { label: '差异', value: fmt.usdN(RPT.val('sbc.diffPerShare')) + ' 美元', unit: '现金流增加 ' + fmt.m(SCOPES.B.opValue - SCOPES.A.opValue) + ' 百万美元，股数增加 ' + fmt.sh(SCOPES.B.newShares) + ' 百万股' },
      ].forEach(function (it) {
        var d = dom.el('div', 'ro-item');
        d.appendChild(dom.el('span', 'ro-label', it.label));
        d.appendChild(dom.el('span', 'ro-value', it.value));
        d.appendChild(dom.el('span', 'ro-unit', it.unit));
        host.appendChild(d);
      });
    }
  }

  function renderTables(st) {
    T.build(dom.qs('[data-table="sbc-table"]'), {
      id: 'sbc-table', caption: '两种 SBC 口径对齐读数 · 同一经营路径',
      columns: [{ key: 'name' }, { key: 'a', label: '口径 A（主）', num: true }, { key: 'b', label: '口径 B（替代）', num: true }],
      rows: [
        { name: '股票薪酬处理', a: '计入 GAAP 经营利润', b: '加回经营现金流' },
        { name: '未来股份处理', a: '既有奖励按估值日价格计入稀释', b: '每年 SBC 按估值日价格折算为新增股份' },
        { name: '经营价值', a: fmt.m(SCOPES.A.opValue), b: fmt.m(SCOPES.B.opValue) },
        { name: '权益价值', a: fmt.m(SCOPES.A.equity), b: fmt.m(SCOPES.B.equity) },
        { name: '股数', a: fmt.sh(SCOPES.A.shares), b: fmt.sh(SCOPES.B.shares) },
        { name: '十年累计新增股份', a: '—', b: fmt.sh(SCOPES.B.newShares) },
        { name: '每股价值', a: fmt.usdN(SCOPES.A.perShare), b: fmt.usdN(SCOPES.B.perShare), _active: true },
        { name: '同一价格的等值增速', a: fmt.pct2(SCOPES.A.isoGrowth), b: fmt.pct2(SCOPES.B.isoGrowth) },
      ],
    });
  }

  /* ---------------- 控件 ---------------- */
  function init() {
    dom.qsa('#sbc-scope button').forEach(function (b) {
      dom.on(b, 'click', function () {
        dom.qsa('#sbc-scope button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        ST.update('ownership', { scope: b.getAttribute('data-val') });
      });
    });
    dom.qsa('#sbc-mode button').forEach(function (b) {
      dom.on(b, 'click', function () { ST.update('ownership', { mode: b.getAttribute('data-val') }); });
    });
  }

  function render(st) {
    dom.qs('#sbc-scope-label').textContent = scope(st.ownership.scope).label;
    dom.qs('#sbc-fig-sub').textContent = st.ownership.mode === 'samePrice'
      ? '同一价格目标 · 两口径已有的等值增长结果'
      : '同一经营路径 · 上：现金流处理 · 下：股份分配';
    renderFlow(dom.qs('#chart-sbc-flow'), st);
    renderReadout(st);
    renderModePanel(st);
    renderTables(st);
    var s = scope(st.ownership.scope);
    ST.addComparison({
      chapter: 'ownership', id: 'ownership-' + st.ownership.mode + '-' + st.ownership.scope,
      label: s.label + '（' + (st.ownership.mode === 'samePath' ? '同一经营路径' : '同一价格') + '）',
      note: st.ownership.mode === 'samePath'
        ? '经营价值 ' + fmt.m(s.opValue) + ' 百万美元，股数 ' + fmt.sh(s.shares) + ' 百万股，每股 ' + fmt.usdN(s.perShare) + ' 美元。'
        : '等值增速 ' + fmt.pct2(s.isoGrowth) + '（base 情景）。',
    });
  }

  function dash(st) {
    var s = scope(st.ownership.scope);
    return {
      mode: s.label + ' · ' + (st.ownership.mode === 'samePath' ? '同一经营路径' : '同一价格'),
      fixed: st.ownership.mode === 'samePath'
        ? '同一经营路径：2027–2029 增速 70.80%，2036E 收入 ' + fmt.m0(RPT.val('main.revenue')) + ' 百万美元'
        : '目标经营价值固定为 ' + fmt.m(RPT.val('bridge.target')) + ' 百万美元',
      results: st.ownership.mode === 'samePath'
        ? [
          { label: '经营价值', value: fmt.m(s.opValue) },
          { label: '股数', value: fmt.sh(s.shares) },
          { label: '每股', value: fmt.usdN(s.perShare) + ' 美元' },
        ]
        : [{ label: '等值增速', value: fmt.pct2(s.isoGrowth) }],
    };
  }

  window.RPT_CHARTS = window.RPT_CHARTS || {};
  window.RPT_CHARTS.ownership = { render: render, init: init, dash: dash };
})();
