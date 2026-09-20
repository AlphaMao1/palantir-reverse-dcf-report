/* 章八：经营证据 —— 主题分组、原值下钻与关联模型条件 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var fmt = U.fmt, dom = U.dom, drill = U.drill;

  var THEMES = [
    { key: 'growth', label: '增长来源', modelAsk: '主路径要求 2027–2029 年收入增速约 70%（base 情景 70.80%），此后每年降约 9.7 个百分点。' },
    { key: 'contract', label: '合同兑现', modelAsk: '等值增长要靠新签与在手订单支撑；本章只比较口径相配的指标。' },
    { key: 'margin', label: '利润保持', modelAsk: '路径要求 GAAP 经营利润率从 48% 过渡到 45% 并维持。' },
    { key: 'ownership', label: '股份分配', modelAsk: '股票薪酬计为成本还是加回，会同时改变现金流与股数，从而改变每股价值。' },
  ];
  var PARAM_LABELS = {
    'main.growth': '2027–2029 等值增速',
    'assumptions.marginTerminal': '2036 年 GAAP 经营利润率',
    'assumptions.baseMarginStart': '2027 年 GAAP 经营利润率',
    'assumptions.horizon': '显式预测期',
    'assumptions.tax': '现金税率',
    'assumptions.wacc': '资本成本',
    'start.revenue': 'FY2026 收入指引中值',
    'start.gaapEbit': 'FY2026E GAAP 经营利润（推导）',
    'ltm.ebitMargin': 'LTM GAAP 经营利润率',
    'ltm.sbcPctRevenue': 'LTM SBC / 收入',
    'alt.perShare': '替代口径每股价值',
    'alt.isoGrowth': '替代口径等值增速',
    'ltm.sbc': 'LTM 股票薪酬',
  };
  function themeLabel(k) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].key === k) return THEMES[i].label;
    return k;
  }

  /* ---------------- 证据条目下钻 ---------------- */
  function openEvidenceDrill(item, trigger) {
    var box = dom.el('div');
    box.appendChild(dom.el('h4', null, item.title + '（' + item.period + '）'));
    box.appendChild(dom.el('p', null, item.claim));
    var tbl = dom.el('table');
    var tb = dom.el('tbody');
    item.facts.forEach(function (f) {
      var tr = dom.el('tr');
      tr.appendChild(dom.el('td', null, f.label));
      tr.appendChild(dom.el('td', 'num', f.value + (f.unit === 'ratio' ? '' : ' ' + (f.unit === 'USD/share' ? '美元' : f.unit === '百万美元' ? '百万美元' : f.unit))));
      var s = RPT.source(f.sourceId);
      tr.appendChild(dom.el('td', null, s ? s.sourceClass + (s.publishedAt ? ' · ' + s.publishedAt : '') : ''));
      tb.appendChild(tr);
    });
    tbl.appendChild(tb);
    box.appendChild(tbl);
    box.appendChild(dom.el('h4', null, '它影响哪个条件'));
    var ids = item.relatedParameterIds || [];
    if (!ids.length) box.appendChild(dom.el('p', null, '这一条不直接对应某个模型参数。'));
    ids.forEach(function (id) {
      var p = dom.el('p', null, (PARAM_LABELS[id] || id) + '：当前取值 ' + (RPT.text(id) || '—') + '。');
      box.appendChild(p);
    });
    box.appendChild(dom.el('h4', null, '来源'));
    var ul = dom.el('ul');
    (item.sourceIds || []).forEach(function (id) {
      var s = RPT.source(id);
      if (!s) return;
      var li = dom.el('li', null, s.title + (s.publishedAt ? '（' + s.publishedAt + '）' : ''));
      ul.appendChild(li);
    });
    if (ul.childNodes.length) box.appendChild(ul);
    drill.open('证据原值与来源', [box], trigger);
  }

  /* ---------------- 渲染 ---------------- */
  function renderGroups(st) {
    var host = dom.qs('#chart-evidence-map');
    dom.clear(host);
    THEMES.forEach(function (th) {
      var items = RPT.evidenceByTheme(th.key);
      var group = dom.el('section', 'ev-group');
      group.setAttribute('data-theme', th.key);
      group.setAttribute('data-active', th.key === st.evidence.theme ? 'true' : 'false');
      var head = dom.el('div', 'ev-head');
      var h3 = dom.el('h3', null, th.label);
      var tag = dom.el('p', 'ev-theme', th.label + ' · ' + items.length + ' 条');
      head.appendChild(h3);
      head.appendChild(tag);
      group.appendChild(head);
      items.forEach(function (it) {
        var d = dom.el('article', 'ev-item');
        var h4 = dom.el('h4', null, it.title);
        d.appendChild(h4);
        d.appendChild(dom.el('p', 'ev-claim', it.claim));
        if (it.counterpoint) d.appendChild(dom.el('p', 'ev-counter', it.counterpoint));
        var ul = dom.el('ul', 'ev-facts');
        it.facts.forEach(function (f) {
          var li = dom.el('li');
          li.appendChild(dom.el('b', null, f.value));
          li.appendChild(document.createTextNode(f.label));
          ul.appendChild(li);
        });
        d.appendChild(ul);
        var btn = dom.el('button', 'src-btn', '看原值与来源');
        btn.type = 'button';
        dom.on(btn, 'click', function () { openEvidenceDrill(it, btn); });
        d.appendChild(dom.el('p', 'ev-src', null)).appendChild(btn);
        group.appendChild(d);
      });
      host.appendChild(group);
    });
  }

  function renderReadout(st) {
    var host = dom.qs('#evidence-readout');
    dom.clear(host);
    var th = THEMES.filter(function (t) { return t.key === st.evidence.theme; })[0] || THEMES[0];
    var d0 = dom.el('div', 'ro-item is-wide');
    d0.appendChild(dom.el('span', 'ro-label', '当前主题：' + th.label));
    d0.appendChild(dom.el('span', 'ro-value', th.label));
    d0.appendChild(dom.el('span', 'ro-unit', th.modelAsk));
    host.appendChild(d0);
    var ids = [];
    RPT.evidenceByTheme(th.key).forEach(function (e) {
      (e.relatedParameterIds || []).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
    });
    ids.forEach(function (id) {
      var d = dom.el('div', 'ro-item');
      d.appendChild(dom.el('span', 'ro-label', PARAM_LABELS[id] || id));
      d.appendChild(dom.el('span', 'ro-value', RPT.text(id) || '—'));
      d.appendChild(dom.el('span', 'ro-unit', '模型当前取值'));
      host.appendChild(d);
    });
  }

  function renderTables() {
    var h = RPT.history;
    T.build(dom.qs('[data-table="ev-history"]'), {
      id: 'ev-history', caption: '年度与滚动十二个月经营起点 · 百万美元',
      columns: [
        { key: 'p' }, { key: 'rev', label: '收入', num: true }, { key: 'ebit', label: 'GAAP 经营利润', num: true },
        { key: 'mg', label: '经营利润率', num: true }, { key: 'sbc', label: '股票薪酬', num: true },
        { key: 'sbcp', label: 'SBC / 收入', num: true }, { key: 'ocf', label: '经营现金流', num: true },
        { key: 'capex', label: '资本开支', num: true },
      ],
      rows: h.annual.map(function (r) {
        return {
          p: r.period, rev: fmt.m(r.revenue), ebit: fmt.m(r.ebit), mg: fmt.pct1(r.ebit / r.revenue),
          sbc: fmt.m(r.sbc), sbcp: fmt.pct1(r.sbc / r.revenue), ocf: fmt.m(r.ocf), capex: fmt.m(r.capex),
          _active: /LTM/.test(r.period),
        };
      }),
    });
    T.build(dom.qs('[data-table="ev-derived"]'), {
      id: 'ev-derived', caption: 'FY2026E 推导步骤 · 公司披露与研究推导分列',
      columns: [{ key: 'name' }, { key: 'val', label: '数值', num: true }, { key: 'kind', label: '性质' }],
      rows: [
        { name: 'FY2026 收入指引中值', val: fmt.m(h.derived.fy2026RevenueMid), kind: '公司披露' },
        { name: '2026Q3 收入指引中值', val: fmt.m(h.derived.q3RevenueMid), kind: '公司披露' },
        { name: '2026Q4 隐含收入', val: fmt.m(h.derived.q4Implied), kind: '研究推导' },
        { name: 'FY2026 调整后经营利润指引中值', val: fmt.m(h.derived.fy2026AdjEbitMid), kind: '公司披露' },
        { name: 'FY2026E GAAP 经营利润', val: fmt.m(h.derived.fy2026GaapEbit), kind: '研究推导', _active: true },
        { name: 'FY2026E GAAP 经营利润率', val: fmt.pct1(h.derived.fy2026GaapMargin), kind: '研究推导', _active: true },
        { name: 'FY2026 指引隐含收入增速', val: fmt.pct1(h.derived.guidanceImpliedGrowth), kind: '研究推导' },
        { name: '2026H1 收入同比', val: fmt.pct1(h.derived.h1Growth), kind: '公司披露数据计算' },
      ],
    });
    T.build(dom.qs('[data-table="ev-contract"]'), {
      id: 'ev-contract', caption: '2026Q2 合同指标 · 公司披露',
      columns: [{ key: 'name' }, { key: 'val', label: '数值', num: true }, { key: 'note' }],
      rows: [
        { name: '总合同价值 TCV', val: fmt.m(h.contract.tcv) + ' 百万美元', note: '同比 +49%' },
        { name: '美国商业 TCV', val: fmt.m(h.contract.us_commercial_tcv) + ' 百万美元', note: '同比 +153%' },
        { name: '美国商业 RDV', val: fmt.m(h.contract.us_commercial_rdv) + ' 百万美元', note: '同比 +124%' },
        { name: '剩余履约义务 RPO', val: fmt.m(h.contract.rpo) + ' 百万美元', note: '约 FY2026E 收入的 60%' },
        { name: '≥100 万美元交易数', val: fmt.int(h.contract.deals_ge_1m) + ' 笔', note: '大单化趋势持续' },
        { name: '≥500 万美元交易数', val: fmt.int(h.contract.deals_ge_5m) + ' 笔', note: '' },
        { name: '≥1000 万美元交易数', val: fmt.int(h.contract.deals_ge_10m) + ' 笔', note: '' },
      ],
    });
  }

  /* ---------------- 收束区 ---------------- */
  function renderClose() {
    var host = dom.qs('#scenario-comparison');
    if (!host) return;
    dom.clear(host);
    var m = RPT.scenario('main');

    function card(title, tag, rows, note, isCompare) {
      var c = dom.el('section', 'sc-card' + (isCompare ? ' is-compare' : ''));
      c.appendChild(dom.el('h3', null, title));
      c.appendChild(dom.el('p', 'sc-tag', tag));
      var dl = dom.el('dl', 'sc-grid');
      rows.forEach(function (r) {
        var d = dom.el('div');
        d.appendChild(dom.el('dt', null, r.label));
        d.appendChild(dom.el('dd', null, r.value));
        dl.appendChild(d);
      });
      c.appendChild(dl);
      if (note) c.appendChild(dom.el('p', 'sc-note', note));
      host.appendChild(c);
    }

    card('主路径（base 情景）', '前三年高增，随后逐年放缓', [
      { label: '2027–2029 收入增速', value: fmt.pct2(m.growthHigh) },
      { label: '2036 年 GAAP 经营利润率', value: fmt.pct0(RPT.val('assumptions.marginTerminal')) },
      { label: '显式预测期', value: '10 年（2027–2036）' },
      { label: '2036E 收入', value: fmt.m0(m.finalRevenue) + ' 百万美元' },
      { label: '终值现值占比', value: fmt.pct1(m.terminalShare) },
      { label: '回代每股', value: fmt.usdN(m.perShare) + ' 美元' },
    ], '同一笔目标经营价值 ' + fmt.m(RPT.val('bridge.target')) + ' 百万美元下的数学匹配条件。它不是预测，也不是唯一答案：' +
       '换终值口径，等值增速在 ' + fmt.pct2(RPT.val('main.growthBasisLow')) + '–' + fmt.pct2(RPT.val('main.growthBasisHigh')) +
       ' 之间；换成 45% 增长，需要 17 年显式期（最近整数档位，回代 ' + fmt.usdN(RPT.val('long.perShare')) + ' 美元）。');

    /* 主路径条件 ↔ 经营证据的对应关系 */
    var links = dom.el('section', 'sc-card');
    links.appendChild(dom.el('h3', null, '这些条件要由什么经营证据支撑'));
    links.appendChild(dom.el('p', 'sc-tag', '逐项配对 · 详细数据见第 08 章'));
    var ul = dom.el('ul', 'sc-links');
    [
      { p: '2027–2029 增速 70.80%', e: 'FY2023–FY2025 复合增速 41.8%；FY2026 指引隐含 82.1%；同业当前 17%–21%。', href: '#evidence' },
      { p: 'GAAP 经营利润率 48% → 45%', p2: '', e: 'LTM 已达 42.8%，处于全球软件业最高带；成本结构里销售与研发是最可能上调的杠杆。', href: '#evidence' },
      { p: '2036年收入规模', e: '2036E 收入约为 Microsoft FY2026 的 79%；总 TCV 同比 +49% 明显低于总收入 +93%。', href: '#evidence' },
      { p: '每股价值对股份分配的敏感度', e: '加回股票薪酬并把稀释计入，每股从 177.64 降到 165.56 美元，等值增速升到 73.60%。', href: '#ownership' },
    ].forEach(function (l) {
      var li = dom.el('li');
      li.appendChild(dom.el('b', null, l.p));
      li.appendChild(document.createTextNode(' — ' + l.e));
      li.appendChild(dom.el('br'));
      var a = dom.el('a', null, '去看这一条的证据');
      a.href = l.href;
      li.appendChild(a);
      ul.appendChild(li);
    });
    links.appendChild(ul);
    host.appendChild(links);

    var comps = ST.comparisons();
    if (!comps.length) {
      var p = dom.el('p', 'sc-empty',
        '');
      host.appendChild(p);
      return;
    }
    host.appendChild(dom.el('p', 'sc-tag', '你比较过的条件'));
    var byCh = {};
    comps.forEach(function (c) { (byCh[c.chapter] = byCh[c.chapter] || []).push(c); });
    Object.keys(byCh).forEach(function (ch) {
      var c = byCh[ch][byCh[ch].length - 1];
      var card2 = dom.el('section', 'sc-card is-compare');
      card2.appendChild(dom.el('h3', null, c.label));
      card2.appendChild(dom.el('p', 'sc-tag', '你在第 ' + cardTag(ch) + ' 章做过的选择'));
      card2.appendChild(dom.el('p', 'sc-note', c.note));
      host.appendChild(card2);
    });
  }

  var CHAPTER_TAG = { price: '价格起点', path: '增长路径', margin: '增长与利润', time: '增长与时间', cashflow: '现金流', cost: '资本成本', ownership: '股份分配', evidence: '经营证据' };
  function cardTag(ch) { return CHAPTER_TAG[ch] || ch; }

  /* ---------------- 控件 ---------------- */
  function init() {
    dom.qsa('#evidence-theme button').forEach(function (b) {
      dom.on(b, 'click', function () {
        dom.qsa('#evidence-theme button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        ST.update('evidence', { theme: b.getAttribute('data-val') });
      });
    });
  }

  function render(st) {
    dom.qs('#evidence-theme-label').textContent = themeLabel(st.evidence.theme);
    dom.qsa('#evidence-theme button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-val') === st.evidence.theme ? 'true' : 'false');
    });
    renderGroups(st);
    renderReadout(st);
    renderTables();
    renderClose();
    ST.addComparison({
      chapter: 'evidence', id: 'evidence-' + st.evidence.theme,
      label: '证据主题：' + themeLabel(st.evidence.theme),
      note: '该主题的核心内容常显；这里记录你定位到的主题，不改变任何模型取值。',
    });
  }

  function dash(st) {
    var th = THEMES.filter(function (t) { return t.key === st.evidence.theme; })[0] || THEMES[0];
    var ids = [];
    RPT.evidenceByTheme(th.key).forEach(function (e) {
      (e.relatedParameterIds || []).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
    });
    return {
      mode: '证据主题：' + th.label,
      fixed: '四个主题的内容都常显；筛选只用于定位',
      results: ids.slice(0, 3).map(function (id) {
        return { label: PARAM_LABELS[id] || id, value: RPT.text(id) || '—' };
      }),
    };
  }

  window.RPT_CHARTS = window.RPT_CHARTS || {};
  window.RPT_CHARTS.evidence = { render: render, init: init, dash: dash, renderClose: renderClose };
})();
