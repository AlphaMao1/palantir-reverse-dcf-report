/* 章一：价格起点 —— 市值 → 经营价值桥 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var fmt = U.fmt, dom = U.dom;

  var SCOPES = {
    diluted: {
      key: 'diluted', label: '全稀释（含既有奖励）',
      sharesId: 'bridge.shares', mcapId: 'bridge.marketCap', targetId: 'bridge.target',
      shareNote: '实际在外 2,403.058 百万股 + 既有奖励稀释 178.113 百万股',
    },
    basic: {
      key: 'basic', label: '仅实际在外股份',
      sharesId: 'bridge.sharesBasic', mcapId: 'bridge.marketCapBasic', targetId: 'bridge.basicTarget',
      shareNote: '仅三类普通股实际在外股份，不含任何股份奖励稀释',
    },
  };

  function bridgeRows(scope) {
    var mcap = RPT.val(scope.mcapId), claims = RPT.val('bridge.nci'), cash = RPT.val('bridge.cash'),
      target = RPT.val(scope.targetId);
    return [
      { name: '市值', value: mcap, kind: 'start', note: '股价 × 股数', ids: [scope.mcapId] },
      { name: '加：少数股东权益', value: claims, kind: 'up', note: '账面值计入索取权', ids: ['bridge.nci'] },
      { name: '减：超额现金', value: -cash, kind: 'down', note: '账上不属于经营的钱先扣掉', ids: ['bridge.cash'] },
      { name: '目标经营价值', value: target, kind: 'end', note: '需要经营现金流支撑的价值', ids: [scope.targetId] },
    ];
  }

  /* ---------------- 图 ---------------- */
  function renderBridge(host, scope) {
    var rows = bridgeRows(scope);
    var price = RPT.val('price.close');
    var shares = RPT.val(scope.sharesId);
    var opt = {
      height: 430, key: 'price-' + scope.key,
      title: '从市值到目标经营价值的桥',
      desc: '市值 ' + fmt.m(rows[0].value) + ' 百万美元，加少数股东权益 ' + fmt.m(rows[1].value) +
        ' 百万美元，减超额现金 ' + fmt.m(Math.abs(rows[2].value)) +
        ' 百万美元，得到目标经营价值 ' + fmt.m(rows[3].value) + ' 百万美元。股数以独立数量条显示。',
      margin: { top: 34, right: 26, bottom: 74, left: 84 },
    };
    var f = U.frame(host, opt);
    var g = f.g, E = f.E, Tt = f.T;
    var iw = f.iw, ih = f.ih;
    f.svg.setAttribute('data-scope', scope.key);
    f.svg.setAttribute('data-target', String(RPT.val(scope.targetId)));
    f.svg.setAttribute('data-shares', String(RPT.val(scope.sharesId)));
    f.svg.setAttribute('data-scope', scope.key);
    f.svg.setAttribute('data-target', String(RPT.val(scope.targetId)));
    f.svg.setAttribute('data-shares', String(RPT.val(scope.sharesId)));

    /* —— 股份数量条（独立标尺） —— */
    var shareZoneY = 0, shareZoneH = 58;
    var basic = RPT.val('bridge.sharesBasic'), dil = scope.key === 'basic' ? 0 : RPT.val('bridge.dilutionTotal');
    var barW = iw * 0.74, barX = (iw - barW) / 2;
    E('rect', { x: barX, y: shareZoneY, width: barW, height: 22, fill: 'rgba(10,31,51,.05)' }, g);
    var frac = basic / (basic + dil);
    E('rect', { x: barX, y: shareZoneY, width: barW * frac, height: 22, fill: '#5c7a8f', 'class': 'bar' }, g);
    if (dil > 0) E('rect', { x: barX + barW * frac, y: shareZoneY, width: barW * (1 - frac), height: 22, fill: '#2251ff' }, g);
    Tt(g, barX, shareZoneY - 8, '股数（百万股）', 'axis-label');
    Tt(g, barX, shareZoneY + 38, '实际在外 ' + fmt.sh(basic), 'pt-label');
    if (dil > 0) {
      Tt(g, barX + barW, shareZoneY + 38, '既有奖励稀释 +' + fmt.sh(dil) + ' ＝ ' + fmt.sh(shares) + ' 百万股', 'pt-label', 'end');
    } else {
      Tt(g, barX + barW, shareZoneY + 38, '＝ ' + fmt.sh(shares) + ' 百万股', 'pt-label', 'end');
    }
    Tt(g, iw, shareZoneY - 8, '× ' + fmt.usdN(price), 'tick', 'end');

    /* —— 金额瀑布 —— */
    var wy = shareZoneY + 78, wh = Math.max(140, ih - wy - 6);
    var maxV = Math.max.apply(null, rows.map(function (r) { return Math.abs(r.value); }));
    var ymax = maxV * 1.14;
    var y = f.lin(0, ymax, wh, 0);
    var yOf = function (v) { return wy + y(v); };
    E('line', { x1: 0, x2: iw, y1: yOf(0), y2: yOf(0), 'class': 'axis' }, g);
    [0, 100000, 200000, 300000, 400000, 500000].forEach(function (t) {
      if (t > ymax) return;
      E('line', { x1: 0, x2: iw, y1: yOf(t), y2: yOf(t), 'class': 'grid' }, g);
      Tt(g, -10, yOf(t) + 4, fmt.m0(t), 'tick', 'end');
    });
    Tt(g, -12, -14, '百万美元', 'axis-label');

    var slot = iw / 4, bw = Math.min(96, slot * 0.5);
    var cursor = 0;
    rows.forEach(function (r, i) {
      var cx = slot * i + slot / 2;
      var x = cx - bw / 2;
      var prev = cursor;
      if (r.kind === 'start') { cursor = r.value; }
      else if (r.kind === 'end') { /* 保持 cursor */ }
      else { cursor = prev + r.value; }
      var top, hgt, fill, yTop;
      if (r.kind === 'start' || r.kind === 'end') {
        top = y(r.value); hgt = yOf(0) - yOf(r.value); fill = '#2251ff'; yTop = yOf(r.value);
      } else {
        var a = Math.min(prev, cursor), b = Math.max(prev, cursor);
        top = y(b); hgt = Math.max(0.6, yOf(a) - yOf(b)); yTop = yOf(b);
        fill = r.value < 0 ? '#a4573f' : '#5c7a8f';
      }
      E('rect', { x: x, y: yTop, width: bw, height: hgt, fill: fill, 'class': 'bar' }, g);
      if (r.kind !== 'start' && r.kind !== 'end') {
        E('line', { x1: x - 14, x2: x, y1: yOf(prev), y2: yOf(prev), 'class': 'guide' }, g);
      }
      if (i < rows.length - 1) {
        E('line', { x1: x + bw, x2: x + bw + (slot - bw), y1: yOf(cursor), y2: yOf(cursor), 'class': 'guide' }, g);
      }
      var sign = r.kind === 'down' ? '−' : (r.kind === 'up' ? '+' : '');
      var label = (r.kind === 'start' || r.kind === 'end') ? fmt.m(r.value) : sign + fmt.m(Math.abs(r.value));
      Tt(g, cx, yTop - 8, label, 'val-label', 'middle');
      /* 首末列的标签改用端点锚定，避免伸出画布 */
      f.colLabel(cx, yOf(0) + 20, r.name, 'pt-label', i === 0, i === rows.length - 1);
      f.colLabel(cx, yOf(0) + 36, r.note, 'pt-sub', i === 0, i === rows.length - 1);
    });
    Tt(g, 0, wy - 10, '金额瀑布', 'axis-label');
    /* 极小金额步：不按比例放大，改为图下注记说明 */
    var tiny = rows.filter(function (r) {
      return r.kind !== 'start' && r.kind !== 'end' && Math.abs(r.value) / ymax < 0.01;
    });
    if (tiny.length) {
      Tt(g, 0, yOf(0) + 56, '少数股东权益按真实比例几乎不可见', 'pt-sub');
      Tt(g, 0, yOf(0) + 72, '（占目标经营价值 0.02%，逐项数值见下表）', 'pt-sub');
    }
  }

  /* ---------------- 读数 ---------------- */
  function renderReadout(scope) {
    var host = dom.qs('#price-ev');
    dom.clear(host);
    var items = [
      { label: '估值日收盘价', value: fmt.usdN(RPT.val('price.close')), unit: '美元 · 2026-09-18', note: '股价锚，后续不随口径改变' },
      { label: '股数', value: fmt.sh(RPT.val(scope.sharesId)), unit: '百万股', note: scope.shareNote, wide: true },
      { label: '市值', value: fmt.m(RPT.val(scope.mcapId)), unit: '百万美元' },
      { label: '目标经营价值', value: fmt.m(RPT.val(scope.targetId)), unit: '百万美元', note: scope.key === 'diluted' ? '约 4,497 亿美元 · 后文采用的主口径' : '本章股份口径对照', wide: true },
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
  function renderTables(scope) {
    var A = RPT.val('bridge.sharesA'), B = RPT.val('bridge.sharesB'), F = RPT.val('bridge.sharesF');
    T.build(dom.qs('[data-table="price-shares"]'), {
      id: 'price-shares', caption: '股份构成 · 百万股 · 截至 2026-07-27（10-Q 封面）',
      columns: [{ key: 'name' }, { key: 'val', label: '数量', num: true }, { key: 'note' }],
      rows: [
        { name: 'Class A 普通股', val: fmt.sh(A, 3), note: '公开交易' },
        { name: 'Class B 普通股', val: fmt.sh(B, 3), note: '不可公开交易，按 Class A 价格计价（研究口径）' },
        { name: 'Class F 普通股', val: fmt.sh(F, 3), note: '创始人投票信托，可 1:1 转 Class B' },
        { name: '实际在外合计', val: fmt.sh(RPT.val('bridge.sharesBasic'), 3), note: '三类合计' },
        { name: 'options 的库存股法稀释', val: fmt.sh(RPT.val('bridge.optionsDilution'), 3), note: '149.677 百万份，加权行权价 10.06' },
        { name: 'SARs 的库存股法稀释', val: fmt.sh(RPT.val('bridge.sarsDilution'), 3), note: '13.671 百万份，加权基准价 131.61' },
        { name: 'RSU / P-RSU 稀释', val: fmt.sh(RPT.val('bridge.rsuDilution'), 3), note: '无行权价，全额稀释' },
        { name: '全稀释股数（主口径）', val: fmt.sh(RPT.val('bridge.shares'), 3), note: '实际在外 + 三项稀释', _active: true },
      ],
    });
    T.build(dom.qs('[data-table="price-bridge"]'), {
      id: 'price-bridge', caption: '权益价值 → 经营价值桥 · 百万美元 · 估值日 2026-09-18',
      columns: [{ key: 'name' }, { key: 'val', label: '金额', num: true }, { key: 'note' }],
      rows: bridgeRows(scope).map(function (r) {
        return {
          name: r.name,
          val: (r.kind === 'down' ? '−' : (r.kind === 'up' ? '+' : '')) + fmt.m(Math.abs(r.value)),
          note: r.note, _active: r.kind === 'end',
        };
      }).concat([
        { name: '有息债务', val: fmt.m(RPT.val('bridge.debt'), 1), note: '无债务余额；5 亿美元循环额度未提取' },
        { name: '金融资产合计', val: fmt.m(RPT.val('bridge.financialAssets'), 1), note: '现金 2,030.0 + 有价证券 7,379.1 − 受限现金 33.3' },
        { name: '经营现金缓冲', val: fmt.m(RPT.val('bridge.operatingCashBuffer'), 1), note: '按 FY2026 收入指引中值的 5% 计提（研究假设）' },
      ]),
    });
    T.build(dom.qs('[data-table="price-multiples"]'), {
      id: 'price-multiples', caption: '当前价格隐含的倍数 · 事实计算，非预测',
      columns: [{ key: 'name' }, { key: 'val', label: '数值', num: true }, { key: 'note' }],
      rows: [
        { name: '经营价值 / LTM 收入', val: fmt.m(RPT.val('multiple.evRevenue'), 1) + 'x', note: 'LTM 至 2026-06-30，收入 6,155.9' },
        { name: '经营价值 / LTM GAAP 经营利润', val: fmt.m(RPT.val('multiple.evEbit'), 1) + 'x', note: 'LTM GAAP 经营利润 2,634.7（已扣股票薪酬）' },
        { name: '经营价值 / LTM 自由现金流', val: fmt.m(RPT.val('multiple.evFcf'), 1) + 'x', note: 'LTM 自由现金流 3,358.3' },
        { name: '市值 / FY2026E 收入', val: '56.2x', note: '公司指引中值 8,154.0' },
      ],
    });
  }

  /* ---------------- 控件 ---------------- */
  function init() {
    var wrap = dom.qs('#price-scope .seg');
    if (!wrap) return;
    dom.qsa('button', wrap).forEach(function (b) {
      dom.on(b, 'click', function () {
        var v = b.getAttribute('data-val');
        dom.qsa('button', wrap).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        dom.qs('#price-scope-label').textContent = SCOPES[v].label;
        ST.update('price', { scope: v });
      });
    });
  }

  function render(st) {
    var scope = SCOPES[st.price.scope] || SCOPES.diluted;
    dom.qs('#price-fig-sub').textContent = '单位：百万美元 · 估值日 2026-09-18 · ' + scope.label;
    renderBridge(dom.qs('#chart-price-bridge'), scope);
    renderReadout(scope);
    renderTables(scope);
    ST.addComparison({
      chapter: 'price', id: 'price-' + scope.key, label: '股份口径：' + scope.label,
      note: '目标经营价值 ' + fmt.m(RPT.val(scope.targetId)) + ' 百万美元；股数 ' + fmt.sh(RPT.val(scope.sharesId)) + ' 百万股。',
    });
  }

  function dash(st) {
    var scope = SCOPES[st.price.scope] || SCOPES.diluted;
    return {
      mode: '股份口径：' + scope.label,
      fixed: '估值日 2026-09-18 · Class A 收盘价 177.64 美元不变',
      results: [
        { label: '股数', value: fmt.sh(RPT.val(scope.sharesId)) + ' 百万股' },
        { label: '市值', value: fmt.m(RPT.val(scope.mcapId)) },
        { label: '目标经营价值', value: fmt.m(RPT.val(scope.targetId)) },
      ],
    };
  }

  window.RPT_CHARTS = window.RPT_CHARTS || {};
  window.RPT_CHARTS.price = { render: render, init: init, dash: dash };
})();
