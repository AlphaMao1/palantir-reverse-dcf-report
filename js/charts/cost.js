/* 章六：资本成本 —— 保持价格 / 保持经营路径两种问法 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var fmt = U.fmt, dom = U.dom;

  var VARIABLES = {
    fixedPrice: [
      { key: 'WACC', label: '资本成本', frontier: 'growthWacc', outLabel: '2027–2029 等值增速', fmtIn: pct2, note: '折现率。资本成本越低，未来现金流折回来越多，所需增长越慢。' },
      { key: '现金税率', label: '现金税率', frontier: 'growthTax', outLabel: '2027–2029 等值增速', fmtIn: pct0, note: '现金税从经营利润里扣掉的比例。' },
      { key: '终值 ROIIC', label: '终值 ROIIC', frontier: 'growthRoiic', outLabel: '2027–2029 等值增速', fmtIn: pct0, note: '终值期每单位再投资带来的税后经营利润增长；越高，维持同一增长所需再投资越少。' },
    ],
    fixedPath: [
      { key: 'WACC', label: '资本成本', sensitivity: 'WACC', outLabel: '经营价值', fmtIn: pct2, note: '基准经营路径不变，只改折现率。' },
      { key: '现金税率', label: '现金税率', sensitivity: '现金税率', outLabel: '经营价值', fmtIn: pct0, note: '基准经营路径不变，只改现金税率。' },
      { key: '终值 ROIIC', label: '终值 ROIIC', sensitivity: '终值 ROIIC', outLabel: '经营价值', fmtIn: pct0, note: '基准经营路径不变，只改终值再投资回报。' },
      { key: '长期增长', label: '长期增长', sensitivity: '长期增长', outLabel: '经营价值', fmtIn: pct0, note: '基准经营路径不变，只改终值之后的长期增速。' },
    ],
  };
  function pct0(v) { return fmt.pct0(v); }
  function pct2(v) { return fmt.pct2(v); }

  /* 每行敏感性有自己的单位格式，不共用当前变量的格式 */
  var SENS_FMT = {
    'WACC': pct2, '现金税率': pct0, '终值 ROIIC': pct0, '长期增长': pct0, '净经营营运资金/收入': pct2,
  };

  function varDef(mode, key) {
    var list = VARIABLES[mode];
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return list[0];
  }

  function levels(mode, def) {
    if (mode === 'fixedPrice') return RPT.frontier(def.frontier).map(function (p) {
      return { inputValue: p.inputValue, output: p.growthHigh, isBase: def.frontier === 'growthWacc' && Math.abs(p.inputValue - 0.118626) < 1e-9 };
    });
    var s = RPT.sensitivityOf(def.sensitivity);
    return (s ? s.levels : []).map(function (l) { return { inputValue: l.inputValue, output: l.value, isBase: !!l.isBase }; });
  }
  function levelOf(mode, def, value) {
    var ls = levels(mode, def);
    for (var i = 0; i < ls.length; i++) if (Math.abs(ls[i].inputValue - value) < 1e-9) return ls[i];
    return ls[Math.floor(ls.length / 2)];
  }

  /* ---------------- 图 ---------------- */
  function renderChart(host, mode, def, value) {
    var ls = levels(mode, def);
    var isGrowth = mode === 'fixedPrice';
    var maxIn = Math.max.apply(null, ls.map(function (l) { return l.inputValue; }));
    var minIn = Math.min.apply(null, ls.map(function (l) { return l.inputValue; }));
    var outVals = ls.map(function (l) { return l.output; });
    var opt = {
      height: 330, key: 'cost-' + mode + '-' + def.key,
      title: isGrowth ? def.label + '与所需前期增长的条件点' : def.label + '与经营价值的条件点',
      desc: ls.map(function (l) {
        return def.fmtIn(l.inputValue) + ' 对应 ' + (isGrowth ? fmt.pct2(l.output) : fmt.m(l.output) + ' 百万美元');
      }).join('；') + '。',
      margin: { top: 46, right: 34, bottom: 62, left: isGrowth ? 68 : 84 },
      xDomain: [minIn - (maxIn - minIn) * 0.18, maxIn + (maxIn - minIn) * 0.18],
      yDomain: [Math.min.apply(null, outVals) * (isGrowth ? 0.94 : 0.9), Math.max.apply(null, outVals) * (isGrowth ? 1.05 : 1.05)],
    };
    var f = U.frame(host, opt), g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih;
    f.svg.setAttribute('data-mode', mode);
    f.svg.setAttribute('data-variable', def.key);
    f.svg.setAttribute('data-level', String(value));
    var curOut = levelOf(mode, def, value);
    f.svg.setAttribute('data-output', String(curOut ? curOut.output : ''));

    var compact = f.iw < 520;
    f.ticksFor(opt.yDomain[0], opt.yDomain[1], 5).forEach(function (t) {
      E('line', { x1: 0, x2: iw, y1: f.y(t), y2: f.y(t), 'class': 'grid' }, g);
      Tt(g, -10, f.y(t) + 4, isGrowth ? fmt.pct0(t) : fmt.m0(t), 'tick', 'end');
    });
    Tt(g, 0, -20, isGrowth ? '等值增速（%）' : '经营价值（百万美元）', 'axis-label');
    Tt(g, iw / 2, ih + 42, def.label + '（当前取值 ' + def.fmtIn(value) + '）', 'axis-label', 'middle');
    E('line', { x1: 0, x2: iw, y1: ih, y2: ih, 'class': 'axis' }, g);
    E('line', { x1: 0, x2: 0, y1: 0, y2: ih, 'class': 'axis' }, g);

    E('path', { d: U.path(ls.map(function (l) { return [f.x(l.inputValue), f.y(l.output)]; })), 'class': 'guide' }, g);

    /* 窄屏隔一个标一次，并保证当前档位显示且不与相邻标签相撞 */
    var showX = [];
    for (var qi = 0; qi < ls.length; qi++) showX.push(!compact ? true : (qi % 2 === 0));
    for (var qj = 0; qj < ls.length; qj++) if (Math.abs(ls[qj].inputValue - value) < 1e-9) showX[qj] = true;
    if (compact) {
      for (var qk = 0; qk < ls.length; qk++) {
        if (!showX[qk]) continue;
        showX[qk - 1] = false; showX[qk + 1] = false;
      }
    }

    ls.forEach(function (l, i) {
      var on = Math.abs(l.inputValue - value) < 1e-9;
      E('circle', { cx: f.x(l.inputValue), cy: f.y(l.output), r: on ? 8 : 5, 'class': 'dot' + (on ? ' is-active' : '') }, g);
      var dy = isGrowth ? -14 : -14;
      Tt(g, f.x(l.inputValue), f.y(l.output) + dy, isGrowth ? fmt.pct2(l.output) : fmt.m0(l.output), on ? 'val-label' : 'pt-sub', 'middle');
      if (showX[i]) f.tickLabelX(f.x(l.inputValue), ih + 20, def.fmtIn(l.inputValue), on ? 'val-label' : 'tick');
    });
    var cur = levelOf(mode, def, value);
    if (cur) {
      E('line', { x1: f.x(cur.inputValue), x2: f.x(cur.inputValue), y1: f.y(cur.output), y2: ih, 'class': 'cursor' }, g);
    }
    if (mode === 'fixedPath') {
      var target = RPT.val('bridge.target');
      if (target < opt.yDomain[1]) {
        E('line', { x1: 0, x2: iw, y1: f.y(target), y2: f.y(target), stroke: '#c22f4e', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, g);
        Tt(g, iw, f.y(target) - 6, '目标经营价值 ' + fmt.m0(target), 'pt-sub', 'end');
      }
    }

  }

  /* ---------------- 读数 ---------------- */
  function renderReadout(st) {
    var mode = st.cost.mode, def = varDef(mode, st.cost.variable);
    var lv = levelOf(mode, def, st.cost.level);
    var host = dom.qs('#cost-readout');
    dom.clear(host);
    var isGrowth = mode === 'fixedPrice';
    var items = [
      { label: def.label, value: def.fmtIn(lv.inputValue), unit: isGrowth ? '当前档位' : '基准经营路径下的当前档位', wide: true },
      { label: isGrowth ? '2027–2029 等值增速' : '经营价值', value: isGrowth ? fmt.pct2(lv.output) : fmt.m(lv.output), unit: isGrowth ? '2027–2029 年收入增速' : '百万美元', note: isGrowth ? '当前条件对应的增长要求' : '基准经营路径的回代结果' },
      { label: isGrowth ? '2036E 收入' : '相对目标', value: isGrowth ? (Math.abs(lv.output - RPT.val('main.growth')) < 1e-9 ? fmt.m0(RPT.val('main.revenue')) : '—') : fmt.pct0(lv.output / RPT.val('bridge.target')), unit: isGrowth ? '百万美元 · base 情景' : '目标 ' + fmt.m(RPT.val('bridge.target')) },
      { label: isGrowth ? '其他固定条件' : '固定条件', value: isGrowth ? '不变' : '基准路径', unit: isGrowth ? '终点利润率 45% · 10 年显式期' : '高增期 45% · 利润率 48%→45%' , wide: true },
    ];
    items = items.filter(function (it) { return it.value !== '—'; });
    items.forEach(function (it) {
      var d = dom.el('div', 'ro-item' + (it.wide ? ' is-wide' : ''));
      d.appendChild(dom.el('span', 'ro-label', it.label));
      d.appendChild(dom.el('span', 'ro-value', it.value));
      d.appendChild(dom.el('span', 'ro-unit', it.unit));
      if (it.note) d.appendChild(dom.el('span', 'ro-note', it.note));
      host.appendChild(d);
    });

    /* 展开层：固定条件与方法说明 */
    var fixed = dom.qs('#cost-fixed');
    dom.clear(fixed);
    var fItems = isGrowth
      ? [
        { label: '问法', value: '保持价格', unit: '目标经营价值固定为 ' + fmt.m(RPT.val('bridge.target')) + ' 百万美元' },
        { label: '固定条件', value: '终点利润率 45%', unit: (def.key === '现金税率' ? '' : '现金税率 23% · ') + (def.key === 'WACC' ? '' : '资本成本 11.86% · ') + '10 年显式期 · 高增期 3 年' },
        { label: '求解变量', value: '2027–2029 收入增速', unit: '每次改一个参数，重新反解' },
      ]
      : [
        { label: '问法', value: '保持经营路径', unit: '基准路径：高增期 45%，2027–2036 线性收敛' },
        { label: '固定条件', value: '利润率 48% → 45%', unit: '现金税率 23% · 10 年显式期 · 终值增长 3%' },
        { label: '变动参数', value: def.label, unit: '输出经营价值，不反解增长' },
      ];
    fItems.forEach(function (it) {
      var d = dom.el('div', 'ro-item');
      d.appendChild(dom.el('span', 'ro-label', it.label));
      d.appendChild(dom.el('span', 'ro-value', it.value));
      d.appendChild(dom.el('span', 'ro-unit', it.unit));
      fixed.appendChild(d);
    });

    var meth = dom.qs('#cost-method');
    dom.clear(meth);
    var d2 = dom.el('div', 'ro-item is-wide');
    d2.appendChild(dom.el('span', 'ro-label', '这一档的含义'));
    d2.appendChild(dom.el('span', 'ro-value', isGrowth ? fmt.pct2(lv.output) : fmt.m(lv.output)));
    d2.appendChild(dom.el('span', 'ro-unit', def.note));
    meth.appendChild(d2);
  }

  /* ---------------- 表 ---------------- */
  function renderTables(st) {
    var mode = st.cost.mode, def = varDef(mode, st.cost.variable);
    var rows = RPT.sensitivity.map(function (s) {
      var f0 = SENS_FMT[s.label] || pct2;
      return {
        name: s.label,
        low: fmt.m(s.levels[0].value) + '（' + f0(s.levels[0].inputValue) + '）',
        base: fmt.m(s.levels[1].value) + '（' + f0(s.levels[1].inputValue) + '）',
        high: fmt.m(s.levels[2].value) + '（' + f0(s.levels[2].inputValue) + '）',
        _active: s.label === def.sensitivity,
      };
    });
    T.build(dom.qs('[data-table="cost-sensitivity"]'), {
      id: 'cost-sensitivity', caption: '保持基准经营路径的敏感性 · 经营价值（百万美元）',
      columns: [
        { key: 'name' }, { key: 'low', label: '低档', num: true },
        { key: 'base', label: '基准', num: true }, { key: 'high', label: '高档', num: true },
      ],
      rows: rows,
    });
    T.build(dom.qs('[data-table="cost-experiments"]'), {
      id: 'cost-experiments', caption: '改一个输入，看结果跟着变到哪里（固定路径口径的前后对照）',
      columns: [
        { key: 'name' }, { key: 'b', label: '改前每股', num: true }, { key: 'a', label: '改后每股', num: true },
        { key: 'bv', label: '改前经营价值', num: true }, { key: 'av', label: '改后经营价值', num: true },
      ],
      rows: RPT.experiments.map(function (e) {
        return {
          name: e.label, b: fmt.usdN(e.before.perShare), a: fmt.usdN(e.after.perShare),
          bv: fmt.m(e.before.operatingValue), av: fmt.m(e.after.operatingValue),
        };
      }),
    });
  }

  /* ---------------- 控件 ---------------- */
  function init() {
    /* 变量按钮 */
    var vwrap = dom.qs('#cost-variable');
    Object.keys(VARIABLES).forEach(function (mode) {
      VARIABLES[mode].forEach(function (v) {
        var b = dom.el('button', null, v.label);
        b.type = 'button';
        b.setAttribute('data-mode', mode);
        b.setAttribute('data-val', v.key);
        vwrap.appendChild(b);
        dom.on(b, 'click', function () {
          var cur = ST.get().cost;
          if (cur.mode !== mode) ST.update('cost', { mode: mode, variable: v.key });
          else ST.update('cost', { variable: v.key });
        });
      });
    });
    /* 问法 */
    dom.qsa('#cost-mode button').forEach(function (b) {
      dom.on(b, 'click', function () {
        var m = b.getAttribute('data-val');
        var v = VARIABLES[m][0].key;
        var lv = levels(m, VARIABLES[m][0]);
        var base = lv.filter(function (x) { return x.isBase; })[0] || lv[Math.floor(lv.length / 2)];
        ST.update('cost', { mode: m, variable: v, level: base.inputValue });
      });
    });
  }

  function syncLevelButtons(st, def) {
    var wrap = dom.qs('#cost-level');
    dom.clear(wrap);
    levels(st.cost.mode, def).forEach(function (l) {
      var b = dom.el('button', null, def.fmtIn(l.inputValue));
      b.type = 'button';
      b.setAttribute('data-val', String(l.inputValue));
      b.setAttribute('aria-pressed', Math.abs(l.inputValue - st.cost.level) < 1e-9 ? 'true' : 'false');
      wrap.appendChild(b);
      dom.on(b, 'click', function () {
        dom.qsa('button', wrap).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        ST.update('cost', { level: Number(b.getAttribute('data-val')) });
      });
    });
    /* 变量按钮状态 */
    dom.qsa('#cost-variable button').forEach(function (b) {
      var on = b.getAttribute('data-mode') === st.cost.mode && b.getAttribute('data-val') === st.cost.variable;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.hidden = b.getAttribute('data-mode') !== st.cost.mode;
    });
    dom.qsa('#cost-mode button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-val') === st.cost.mode ? 'true' : 'false');
    });
  }

  function render(st) {
    var mode = st.cost.mode, def = varDef(mode, st.cost.variable);
    var lv = levelOf(mode, def, st.cost.level);
    st.cost.level = lv.inputValue;
    syncLevelButtons(st, def);
    var isGrowth = mode === 'fixedPrice';
    var q = (isGrowth ? '保持价格，' : '保持经营路径，') + def.label + '取：<span class="control-q-val" id="cost-level-label">' +
      def.fmtIn(lv.inputValue) + '</span>';
    dom.qs('#cost-question').innerHTML = q;
    dom.qs('#cost-mode-label').textContent = isGrowth ? '保持价格，看需要什么经营条件' : '保持经营路径，看价值如何变化';
    dom.qs('#cost-variable-label').textContent = def.label;
    dom.qs('#cost-variable-note').textContent = def.note;
    dom.qs('#cost-question').innerHTML = (isGrowth ? '保持价格，' + def.label + '取：' : '保持经营路径，' + def.label + '取：') +
      '<span class="control-q-val" id="cost-level-label">' + def.fmtIn(lv.inputValue) + '</span>';
    dom.qs('#cost-mode-note').textContent = isGrowth
      ? '这时问的是：要撑起同一笔价值，未来现金流需要多快。目标经营价值不变。'
      : '这时问的是：经营路径不变，只改折现类参数，经营价值落在哪里。';
    dom.qs('#cost-fig-title').textContent = isGrowth
      ? def.label + (def.key === '终值 ROIIC' ? '越高，所需的前期增长越慢' : '越高，要求的前期增长越快')
      : def.label + '改变时，经营价值落在哪里';
    dom.qs('#cost-fig-sub').textContent = isGrowth
      ? '横轴：' + def.label + ' · 纵轴：2027–2029 等值增速 · 单位：%'
      : '横轴：' + def.label + ' · 纵轴：经营价值 · 单位：百万美元';
    renderChart(dom.qs('#chart-cost-curve'), mode, def, st.cost.level);
    renderReadout(st);
    renderTables(st);
    dom.qs('#cost-after').textContent = isGrowth ? def.label + '取' + def.fmtIn(lv.inputValue) + '时，匹配当前价格需要2027–2029年收入增速达到' + fmt.pct2(lv.output) + '。' + def.note : '保持基准经营路径，' + def.label + '取' + def.fmtIn(lv.inputValue) + '时，折算出的经营价值为' + fmt.m(lv.output) + '百万美元。';
    ST.addComparison({
      chapter: 'cost', id: 'cost-' + mode + '-' + def.key + '-' + Math.round(st.cost.level * 1e6),
      label: (isGrowth ? '保持价格 · ' : '保持经营路径 · ') + def.label + ' ' + def.fmtIn(st.cost.level),
      note: isGrowth
        ? '等值增速 ' + fmt.pct2(lv.output) + '（base 情景）；目标经营价值不变。'
        : '经营价值 ' + fmt.m(lv.output) + ' 百万美元，为目标经营价值的 ' + fmt.pct0(lv.output / RPT.val('bridge.target')) + '。',
    });
  }

  function dash(st) {
    var mode = st.cost.mode, def = varDef(mode, st.cost.variable);
    var lv = levelOf(mode, def, st.cost.level);
    var isGrowth = mode === 'fixedPrice';
    return {
      mode: (isGrowth ? '保持价格 · ' : '保持经营路径 · ') + def.label + ' ' + def.fmtIn(st.cost.level),
      fixed: isGrowth
        ? '终点利润率 45% · 现金税率 23% · 10 年显式期 · 目标经营价值不变'
        : '基准经营路径：高增期 45% · 利润率 48%→45% · 现金税率 23%',
      results: isGrowth
        ? [{ label: '等值增速', value: fmt.pct2(lv.output) }]
        : [
          { label: '经营价值', value: fmt.m(lv.output) },
          { label: '相对目标', value: fmt.pct0(lv.output / RPT.val('bridge.target')) },
        ],
    };
  }

  window.RPT_CHARTS = window.RPT_CHARTS || {};
  window.RPT_CHARTS.cost = { render: render, init: init, dash: dash };
})();
