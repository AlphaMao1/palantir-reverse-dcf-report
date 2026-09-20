/* 章三：增长 × 利润率 —— 离散条件点图与收入规模对照 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var fmt = U.fmt, dom = U.dom;

  var LEVELS = [0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6];
  var MSFT = null;

  function pts() { return RPT.frontier('growthMargin'); }
  function point(margin) { return RPT.frontierByValue('growthMargin', margin); }

  /* ---------------- 条件点图 ---------------- */
  function renderFrontier(host, level) {
    var list = pts();
    var sel = point(level);
    var probe = U.frame(host, { height: 60, key: 'mg-probe', margin: { top: 8, right: 8, bottom: 8, left: 8 } });
    var compact = probe.iw < 560;
    probe.clear();
    var opt = {
      height: compact ? 300 : 340, key: 'margin-ft',
      title: '终点利润率与所需前期增长的条件点图',
      desc: '横轴为 2036 年 GAAP 经营利润率，纵轴为 2027–2029 等值收入增速。' +
        list.map(function (p) { return fmt.pct0(p.marginTerminal) + ' 对应 ' + fmt.pct2(p.growthHigh); }).join('，') +
        '。虚线只用于连接已有档位，不代表档位之间的结果。',
      margin: compact ? { top: 40, right: 14, bottom: 52, left: 46 } : { top: 42, right: 30, bottom: 60, left: 66 },
      xDomain: [0.27, 0.63], yDomain: [0.60, 0.84],
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih;
    f.svg.setAttribute('data-frontier', 'growthMargin');
    f.svg.setAttribute('data-level', String(level));
    f.svg.setAttribute('data-compact', compact ? 'true' : 'false');

    var nx = f.nice(0.27, 0.63, 7), ny = f.nice(0.60, 0.84, 5);
    [0.6, 0.65, 0.7, 0.75, 0.8].forEach(function (t) {
      if (t < opt.yDomain[0] || t > opt.yDomain[1]) return;
      E('line', { x1: 0, x2: iw, y1: f.y(t), y2: f.y(t), 'class': 'grid' }, g);
      Tt(g, -10, f.y(t) + 4, fmt.pct0(t), 'tick', 'end');
    });
    [0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6].forEach(function (t) {
      E('line', { x1: 0, x2: iw, y1: 0, y2: 0, 'class': 'grid' }, g);
      Tt(g, f.x(t), ih + 20, fmt.pct0(t), 'tick', 'middle');
    });
    E('line', { x1: 0, x2: iw, y1: ih, y2: ih, 'class': 'axis' }, g);
    E('line', { x1: 0, x2: 0, y1: 0, y2: ih, 'class': 'axis' }, g);
    if (compact) {
      Tt(g, iw / 2, ih + 40, '2036 年 GAAP 经营利润率（终点）', 'axis-label', 'middle');
      Tt(g, -36, -16, '增速', 'axis-label');
    } else {
      Tt(g, iw / 2, ih + 42, '2036 年 GAAP 经营利润率（终点）', 'axis-label', 'middle');
      Tt(g, -52, -18, '2027–2029 等值增速', 'axis-label');
    }

    E('path', { d: U.path(list.map(function (p) { return [f.x(p.marginTerminal), f.y(p.growthHigh)]; })), 'class': 'guide' }, g);

    list.forEach(function (p) {
      var on = Math.abs(p.marginTerminal - level) < 1e-9;
      var dot = E('circle', {
        cx: f.x(p.marginTerminal), cy: f.y(p.growthHigh), r: on ? 8 : 5,
        'class': 'dot' + (on ? ' is-active' : ''),
      }, g);
      dot.setAttribute('data-margin', String(p.marginTerminal));
      dot.setAttribute('data-value', String(p.growthHigh));
      dot.setAttribute('data-revenue', String(p.revenue2036));
      dot.setAttribute('data-x', String(f.x(p.marginTerminal)));
      /* 窄屏只标当前档位与两端，其余数值在表与读数里，避免标签互相压盖 */
      var show = on || (compact && (p.marginTerminal === 0.3 || p.marginTerminal === 0.6));
      if (show) Tt(g, f.x(p.marginTerminal), f.y(p.growthHigh) - 14, fmt.pct2(p.growthHigh), on ? 'val-label' : 'pt-sub', 'middle');
    });

    if (sel) {
      var cx = f.x(sel.marginTerminal), cy = f.y(sel.growthHigh);
      E('line', { x1: cx, x2: cx, y1: cy, y2: ih, 'class': 'cursor' }, g);
      E('line', { x1: 0, x2: cx, y1: cy, y2: cy, 'class': 'cursor' }, g);
      
    }
    
  }

  /* ---------------- 收入规模对照条 ---------------- */
  function renderScale(host, level) {
    var list = pts().slice().sort(function (a, b) { return a.marginTerminal - b.marginTerminal; });
    var msft = RPT.val('reference.microsoftRevenue');
    var probe = U.frame(host, { height: 60, key: 'mg-sc-probe', margin: { top: 8, right: 8, bottom: 8, left: 8 } });
    var compact = probe.iw < 560;
    probe.clear();
    var opt = {
      height: compact ? 306 : 320, key: 'margin-sc',
      title: '各档位对应的 2036E 收入规模',
      desc: '终点利润率从低到高，2036E 收入依次为 ' +
        list.map(function (p) { return fmt.pct0(p.marginTerminal) + '：' + fmt.m0(p.revenue2036); }).join('，') +
        ' 百万美元。Microsoft FY2026 收入 ' + fmt.m0(msft) + ' 百万美元为同一基准尺度上的参照。',
      margin: compact ? { top: 36, right: 16, bottom: 46, left: 46 }
        : { top: 50, right: 168, bottom: 54, left: 66 },
      xDomain: [0, Math.max.apply(null, list.map(function (p) { return p.revenue2036; }).concat([msft])) * 1.06],
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih;
    f.svg.setAttribute('data-frontier', 'growthMargin');
    f.svg.setAttribute('data-level', String(level));
    var n = list.length;
    var rowH = ih / n;

    f.ticksFor(0, opt.xDomain[1], 4).forEach(function (t) {
      E('line', { x1: f.x(t), x2: f.x(t), y1: 0, y2: ih, 'class': 'grid' }, g);
      f.tickLabelX(f.x(t), ih + 20, fmt.m0(t));
    });
    Tt(g, 0, -14, '2036E 收入（百万美元）', 'axis-label');

    list.forEach(function (p, i) {
      var yTop = rowH * i + rowH * 0.2, bh = rowH * 0.6;
      var on = Math.abs(p.marginTerminal - level) < 1e-9;
      E('rect', { x: 0, y: yTop, width: iw, height: bh, 'class': 'bar-track' }, g);
      E('rect', {
        x: 0, y: yTop, width: Math.max(1, f.x(p.revenue2036)), height: bh,
        fill: on ? '#2251ff' : '#bac7ce', 'class': 'bar' + (on ? ' is-selected' : ' is-muted'),
      }, g);
      Tt(g, -10, yTop + bh / 2 + 4, fmt.pct0(p.marginTerminal), on ? 'val-label' : 'tick', 'end');
      if (compact) {
        /* 条末放数值与规模参照；条太长时改放到条内，避免伸出图外 */
        var txt = fmt.m0(p.revenue2036);
        var xe = f.x(p.revenue2036);
        if (xe < iw - 92) {
          Tt(g, xe + 8, yTop + bh / 2 + 4, txt, on ? 'val-label' : 'pt-sub', 'start');
        } else {
          var t2 = Tt(g, xe - 8, yTop + bh / 2 + 4, txt, on ? 'val-label' : 'pt-sub', 'end');
          t2.setAttribute('fill', '#fffdf8');
        }
      } else {
        Tt(g, f.x(p.revenue2036) + 8, yTop + bh / 2 + 4, fmt.m0(p.revenue2036), on ? 'val-label' : 'pt-sub');
        Tt(g, iw + 80, yTop + bh / 2 + 4, fmt.pct0(p.revenue2036 / msft) + ' 微软规模', 'tick', 'start');
      }
    });
    if (!compact) {
      E('line', { x1: f.x(msft), x2: f.x(msft), y1: -4, y2: ih, stroke: '#a4573f', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, g);
      Tt(g, f.x(msft), -30, 'Microsoft FY2026', 'pt-sub', 'middle');
    } else {
      
    }
  }

  /* ---------------- 读数 ---------------- */
  function readout(host, level) {
    dom.clear(host);
    var p = point(level);
    if (!p) return;
    var msft = RPT.val('reference.microsoftRevenue');
    var items = [
      { label: '当前档位', value: fmt.pct0(p.marginTerminal), unit: '2036 年 GAAP 经营利润率', wide: true },
      { label: '2027–2029 等值增速', value: fmt.pct2(p.growthHigh), unit: '2027–2029 年收入增速', note: Math.abs(level - 0.45) < 1e-9 ? '约70% · base 情景' : '当前利润率对应的增长要求' },
      { label: '2036E 收入', value: fmt.m0(p.revenue2036), unit: '百万美元', note: Math.abs(level - 0.45) < 1e-9 ? '约 2,635 亿美元 · base 情景' : '当前条件下的末年收入' },
      { label: '规模参照', value: fmt.pct0(p.revenue2036 / msft), unit: 'Microsoft FY2026 收入', note: '331,839 百万美元 · FY2026' },
      { label: '其他固定条件', value: '不变', unit: '税率 23% · 资本成本 11.86% · 10 年显式期', wide: true },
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

  /* ---------------- 反向层读数 ---------------- */
  function renderReverse(st) {
    var host = dom.qs('#margin-grow-readout');
    var dir = st.margin.direction;
    dom.clear(host);
    var ctl = dom.qs('#margin-growth-level-ctl');
    if (ctl) ctl.hidden = dir !== 'marginGrowth';
    var dirBtn = dom.qs('#margin-direction .seg') || dom.qs('#margin-direction');
    if (dirBtn) {
      dom.qsa('button', dirBtn).forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-val') === dir ? 'true' : 'false');
      });
    }
    dom.qs('#margin-direction-label').textContent = dir === 'marginGrowth' ? '给定前期增长，求全程恒定利润率' : '给定终点利润率，求增长要求';

    if (dir === 'marginGrowth') {
      var p = RPT.frontierByValue('marginGrowth', st.margin.growthLevel);
      dom.qs('#margin-growth-level-label').textContent = fmt.pct0(st.margin.growthLevel);
      if (p && p.marginFlat === null) {
        var d0 = dom.el('div', 'ro-item is-wide');
        d0.appendChild(dom.el('span', 'ro-label', '给定增速 ' + fmt.pct0(st.margin.growthLevel)));
        d0.appendChild(dom.el('span', 'ro-value', '解不存在'));
        d0.appendChild(dom.el('span', 'ro-unit', '任何不超过 95% 的 GAAP 经营利润率，都无法让这个增速在十年内匹配当前价格'));
        host.appendChild(d0);
      } else if (p) {
        var msft = RPT.val('reference.microsoftRevenue');
        [
          { label: '给定 2027–2029 增速', value: fmt.pct0(p.growthHigh), unit: '全程用同一个利润率' },
          { label: '所需全程恒定利润率', value: fmt.pct2(p.marginFlat), unit: '十年保持同一水平，不再有 48%→45% 下移' },
          { label: '2036E 收入', value: fmt.m0(p.revenue2036), unit: '百万美元' },
          { label: '规模参照', value: fmt.pct0(p.revenue2036 / msft), unit: 'Microsoft FY2026 收入' },
        ].forEach(function (it) {
          var d = dom.el('div', 'ro-item');
          d.appendChild(dom.el('span', 'ro-label', it.label));
          d.appendChild(dom.el('span', 'ro-value', it.value));
          d.appendChild(dom.el('span', 'ro-unit', it.unit));
          host.appendChild(d);
        });
      }
    } else {
      var p2 = point(st.margin.level);
      var d = dom.el('div', 'ro-item is-wide');
      d.appendChild(dom.el('span', 'ro-label', '当前方向：给定终点利润率，求增长要求'));
      d.appendChild(dom.el('span', 'ro-value', fmt.pct2(p2.growthHigh)));
      d.appendChild(dom.el('span', 'ro-unit', '终点利润率 ' + fmt.pct0(p2.marginTerminal) + ' · base 情景 · 2036E 收入 ' + fmt.m0(p2.revenue2036) + ' 百万美元'));
      host.appendChild(d);
    }
  }

  /* ---------------- 表 ---------------- */
  function renderTables(level) {
    var list = pts();
    var msft = RPT.val('reference.microsoftRevenue');
    T.build(dom.qs('[data-table="margin-table"]'), {
      id: 'margin-table', caption: '增长 × 终点利润率 · 七个已有档位 · 其余条件固定',
      columns: [
        { key: 'm', label: '终点利润率', num: true }, { key: 'g', label: '2027–2029 等值增速', num: true },
        { key: 'r', label: '2036E 收入', num: true }, { key: 'p', label: '/ Microsoft FY2026', num: true },
      ],
      rows: list.map(function (p) {
        return {
          m: fmt.pct0(p.marginTerminal), g: fmt.pct2(p.growthHigh), r: fmt.m0(p.revenue2036),
          p: fmt.pct0(p.revenue2036 / msft),
          _active: Math.abs(p.marginTerminal - level) < 1e-9,
        };
      }),
    });
    T.build(dom.qs('[data-table="margin-growth-table"]'), {
      id: 'margin-growth-table', caption: '增长 × 全程恒定利润率 · 五个已有档位',
      columns: [
        { key: 'g', label: '2027–2029 增速', num: true }, { key: 'm', label: '等值全程恒定利润率', num: true },
        { key: 'r', label: '2036E 收入', num: true }, { key: 'n', label: '说明' },
      ],
      rows: RPT.frontier('marginGrowth').map(function (p) {
        return {
          g: fmt.pct0(p.growthHigh),
          m: p.marginFlat === null ? '解不存在' : fmt.pct2(p.marginFlat),
          r: p.revenue2036 === null ? '—' : fmt.m0(p.revenue2036),
          n: p.marginFlat === null ? '需要超过 95% 的利润率，无经济意义'
            : (p.revenue2036 >= msft ? '2036E 收入达到 Microsoft FY2026 量级，超出可讨论范围' : '在可讨论范围'),
          _active: Math.abs(p.growthHigh - ST.get().margin.growthLevel) < 1e-9,
        };
      }),
    });
    T.build(dom.qs('[data-table="margin-assumptions"]'), {
      id: 'margin-assumptions', caption: '本章固定条件 · 除终点利润率外全部不变',
      columns: [{ key: 'name' }, { key: 'val', label: '取值', num: true }, { key: 'note' }],
      rows: [
        { name: '起点 GAAP 经营利润率', val: fmt.pct0(RPT.val('assumptions.marginStart')), note: '2027 年，随后线性过渡到终点' },
        { name: '现金税率', val: fmt.pct0(RPT.val('assumptions.tax')), note: '研究设定' },
        { name: '资本成本（WACC）', val: fmt.pct2(RPT.val('assumptions.wacc')), note: '原始值 0.118626' },
        { name: '终值长期增长', val: fmt.pct0(RPT.val('assumptions.terminalGrowth')), note: '2036 年增速收敛到该值' },
        { name: '终值 ROIIC', val: fmt.pct0(RPT.val('assumptions.terminalRoiic')), note: '终值再投资率 = 3% / 12% = 25%' },
        { name: '显式预测期', val: '10 年', note: '2027–2036' },
        { name: '高增期', val: '3 年', note: '2027–2029' },
        { name: '目标经营价值', val: fmt.m(RPT.val('bridge.target'), 1), note: '百万美元，全篇不变' },
      ],
    });
  }

  /* ---------------- 控件 ---------------- */
  function init() {
    var wrap = dom.qs('#margin-level');
    LEVELS.forEach(function (m) {
      var b = dom.el('button', null, fmt.pct0(m));
      b.type = 'button';
      b.setAttribute('data-val', String(m));
      b.setAttribute('aria-pressed', m === ST.get().margin.level ? 'true' : 'false');
      wrap.appendChild(b);
      dom.on(b, 'click', function () {
        dom.qsa('button', wrap).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        ST.update('margin', { level: m });
      });
    });
    var gwrap = dom.qs('#margin-growth-level');
    RPT.frontier('marginGrowth').forEach(function (p) {
      var b = dom.el('button', null, fmt.pct0(p.growthHigh));
      b.type = 'button';
      b.setAttribute('data-val', String(p.growthHigh));
      b.setAttribute('aria-pressed', p.growthHigh === ST.get().margin.growthLevel ? 'true' : 'false');
      gwrap.appendChild(b);
      dom.on(b, 'click', function () {
        dom.qsa('button', gwrap).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        ST.update('margin', { growthLevel: p.growthHigh });
      });
    });
    var dir = dom.qs('#margin-direction');
    dom.qsa('button', dir).forEach(function (b) {
      dom.on(b, 'click', function () { ST.update('margin', { direction: b.getAttribute('data-val') }); });
    });
  }

  function render(st) {
    MSFT = RPT.val('reference.microsoftRevenue');
    dom.qs('#margin-level-label').textContent = fmt.pct0(st.margin.level);
    var wrap = dom.qs('#margin-level');
    dom.qsa('button', wrap).forEach(function (b) {
      b.setAttribute('aria-pressed', Number(b.getAttribute('data-val')) === st.margin.level ? 'true' : 'false');
    });
    var gwrap = dom.qs('#margin-growth-level');
    dom.qsa('button', gwrap).forEach(function (b) {
      b.setAttribute('aria-pressed', Number(b.getAttribute('data-val')) === st.margin.growthLevel ? 'true' : 'false');
    });
    renderFrontier(dom.qs('#chart-margin-frontier'), st.margin.level);
    renderScale(dom.qs('#chart-margin-scale'), st.margin.level);
    readout(dom.qs('#margin-readout'), st.margin.level);
    renderReverse(st);
    renderTables(st.margin.level);

    var p = point(st.margin.level);
    var msft = RPT.val('reference.microsoftRevenue');
    ST.addComparison({
      chapter: 'margin', id: 'margin-gm-' + Math.round(st.margin.level * 100),
      label: '终点利润率 ' + fmt.pct0(st.margin.level),
      note: '2027–2029 等值增速 ' + fmt.pct2(p.growthHigh) + '（base 情景）；2036E 收入 ' + fmt.m0(p.revenue2036) +
        ' 百万美元，为 Microsoft FY2026 的 ' + fmt.pct0(p.revenue2036 / msft) + '。',
    });
  }

  function dash(st) {
    var p = point(st.margin.level);
    return {
      mode: st.margin.direction === 'marginGrowth'
        ? '给定增长 ' + fmt.pct0(st.margin.growthLevel) + '，求全程恒定利润率'
        : '保持价格：终点利润率 ' + fmt.pct0(st.margin.level),
      fixed: '现金税率 23% · 资本成本 11.86% · 10 年显式期 · 目标经营价值不变',
      results: st.margin.direction === 'marginGrowth'
        ? [
          { label: '全程恒定利润率', value: p ? (p.marginFlat === null ? '解不存在' : fmt.pct2(p.marginFlat)) : '—' },
          { label: '2036E 收入', value: p && p.revenue2036 ? fmt.m0(p.revenue2036) : '—' },
        ]
        : [
          { label: '等值增速', value: fmt.pct2(p.growthHigh) },
          { label: '2036E 收入', value: fmt.m0(p.revenue2036) },
          { label: '规模参照', value: fmt.pct0(p.revenue2036 / RPT.val('reference.microsoftRevenue')) },
        ],
    };
  }

  window.RPT_CHARTS = window.RPT_CHARTS || {};
  window.RPT_CHARTS.margin = { render: render, init: init, dash: dash };
})();
