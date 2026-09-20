/* 章九：方法与来源 —— 静态计算链、口径、限制与来源索引 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var fmt = U.fmt, dom = U.dom;

  /* ---------------- 计算链图（静态） ---------------- */
  function renderChain(host) {
    var steps = [
      { t: '收入', s: '2026E 起点 8,154.0', k: 'in' },
      { t: 'GAAP 经营利润', s: '已扣股票薪酬', k: 'in' },
      { t: '现金税 23%', s: '现金税率', k: 'sub' },
      { t: '税后经营利润', s: 'NOPAT', k: 'in' },
      { t: '再投资', s: '净资本开支 + 营运资金', k: 'sub' },
      { t: '企业自由现金流', s: 'FCFF', k: 'in' },
      { t: '折现', s: '资本成本 11.86%', k: 'sub' },
      { t: '显式期现值', s: '2027–2036', k: 'in' },
      { t: '预测期之后的经营价值', s: '终值现值', k: 'in' },
      { t: '经营价值', s: '449,661.9 百万美元', k: 'out' },
      { t: '权益价值', s: '+ 超额现金 − 索取权', k: 'sub' },
      { t: '每股价值', s: '÷ 全稀释股数', k: 'out' },
    ];
    var probe = U.frame(host, { height: 60, key: 'mc-probe', margin: { top: 8, right: 8, bottom: 8, left: 8 } });
    var compact = probe.iw < 620;
    probe.clear();
    var cols = compact ? 3 : 6;
    var rowsN = Math.ceil(steps.length / cols);
    var opt = {
      height: compact ? 470 : 400, key: 'method-chain',
      title: '整条计算链与本次被反解的位置',
      desc: '从收入到每股价值的固定计算链；标注点为本次被反解的变量。收入→经营利润→现金税→税后经营利润→再投资→自由现金流→折现→显式期现值→预测期之后的经营价值→经营价值→权益价值→每股价值。',
      margin: { top: 48, right: 16, bottom: 22, left: 16 },
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih;
    var colW = iw / cols;
    var rowH = ih / rowsN;

    steps.forEach(function (s, i) {
      var col = i % cols, row = Math.floor(i / cols);
      var x0 = colW * col + 5, w = colW - 10;
      var y0 = rowH * row + 8, h = rowH - 14;
      var fill = s.k === 'out' ? '#2251ff' : (s.k === 'sub' ? 'rgba(164,87,63,.14)' : 'rgba(34,81,255,.10)');
      E('rect', { x: x0, y: y0, width: w, height: h, fill: fill, stroke: '#d6d2c6' }, g);
      /* 窄屏用更短的标题，长名称放到展开层 */
      var tt = compact && s.t.length > 6 ? s.t.slice(0, 6) + '…' : s.t;
      var ss = compact && s.s.length > 9 ? s.s.slice(0, 9) + '…' : s.s;
      Tt(g, x0 + 7, y0 + 18, tt, 'step-lbl');
      Tt(g, x0 + 7, y0 + 34, ss, 'pt-sub');
      if (col < cols - 1) {
        var ax = x0 + w + 1, ay = y0 + h / 2;
        E('line', { x1: ax, x2: ax + 6, y1: ay, y2: ay, stroke: '#5c7a8f', 'stroke-width': 1.2 }, g);
      } else if (row < rowsN - 1) {
        E('line', { x1: x0 + w / 2, x2: x0 + w / 2, y1: y0 + h, y2: y0 + h + 6, stroke: '#5c7a8f', 'stroke-width': 1.2 }, g);
      }
    });
    if (compact) {
      Tt(g, 0, -30, '◆ 本次被反解的变量是"前期增长"这一步：', 'pt-sub');
      Tt(g, 0, -14, '调整 2027–2029 年增速，直到每股价值回到 177.64 美元。', 'pt-sub');
    } else {
      Tt(g, 0, -24, '◆ 本次被反解的变量位于"前期增长"这一步：给定其余条件，调整 2027–2029 年收入增速，直到每股价值回到 177.64 美元。', 'pt-sub');
    }
  }

  /* ---------------- 表 ---------------- */
  function renderTables() {
    T.build(dom.qs('[data-table="method-assumptions"]'), {
      id: 'method-assumptions', caption: '关键口径选择 · 研究假设与公司披露分列',
      columns: [{ key: 'name' }, { key: 'val', label: '选择', num: true }, { key: 'note' }],
      rows: [
        { name: '现金流起点', val: 'GAAP 经营利润', note: '股票薪酬已作为成本扣除；公司调整后指标不作经济成本' },
        { name: '稀释', val: '实际在外 + TSM', note: '既有 options / SARs / RSU / P-RSU 合计稀释 178.113 百万股' },
        { name: '现金税率', val: fmt.pct0(RPT.val('assumptions.tax')), note: '研究设定；FY2025 GAAP 有效税率 1.4% 源于 NOL 结转，不外推' },
        { name: '再投资', val: '净资本开支 + 营运资金', note: '资本开支 0.6% 收入 − 折旧 0.45%；经营营运资金 1.75% 收入' },
        { name: '终值方法', val: 'value_driver', note: 'base 情景；另列两种与显式期一致的口径形成区间' },
        { name: '增长路径', val: '2027–2029 恒定 → 线性收敛', note: '2036 年增速落到 3%，与终值长期增长相同' },
        { name: '折现', val: '实际天数', note: '估值日至 2027 年末 469/365 = 1.2849 年，不用满年近似' },
        { name: '显式预测期', val: '10 年', note: '2027–2036；同时给出 7–30 年的等值预测期区间' },
      ],
    });
    var rows = Object.keys(RPT.sources).map(function (id) {
      var s = RPT.sources[id];
      return { name: id, title: s.title, cls: s.sourceClass, at: s.publishedAt || '—' };
    });
    T.build(dom.qs('[data-table="method-sources"]'), {
      id: 'method-sources', caption: '来源索引 · 公司披露优先，二手来源仅作现实性对照',
      columns: [{ key: 'name' }, { key: 'title' }, { key: 'cls' }, { key: 'at', label: '日期', num: true }],
      rows: rows,
    });
  }

  function render(st) {
    renderChain(dom.qs('#chart-method-chain'));
    renderTables();
  }

  function dash() {
    return {
      mode: '静态关系图',
      fixed: '方法与口径固定，不随参数切换变化',
      results: [
        { label: '目标经营价值', value: fmt.m(RPT.val('bridge.target')) },
        { label: '主路径回代每股', value: fmt.usdN(RPT.val('main.perShare')) + ' 美元' },
      ],
    };
  }

  window.RPT_CHARTS = window.RPT_CHARTS || {};
  window.RPT_CHARTS.method = { render: render, init: function () {}, dash: dash };
})();
