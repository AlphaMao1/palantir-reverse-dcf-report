/* 主控：章节激活、导航、展开、下钻、恢复、降级与重渲染。 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE, T = window.RPT_T;
  var dom = U.dom, fmt = U.fmt;

  if (!RPT.ready) return;

  var CHARTS = window.RPT_CHARTS || {};
  var renderers = [];

  /* ---------------- 来源下钻内容 ---------------- */
  var SOURCE_BODY = {
    price: function () {
      return [
        h4('这座桥的每一步来自哪里'),
        p('股价、三类普通股股份、既有股份奖励、现金与有价证券、受限现金、少数股东权益均取自公司 10-Q（截至 2026-06-30，2026-08-04 报送）与 10-K（FY2025，2026-02-17 报送）。'),
        p('收盘价 177.64 美元来自估值日 2026-09-18 的两个独立行情来源交叉核对。'),
        p('库存股法稀释、超额现金与目标经营价值是本报告的测算，不是公司披露。'),
        h4('相关来源'),
        srcList(['10Q-2026Q2', '10K-FY2025', 'NASDAQ-PX', 'YAHOO-PX']),
      ];
    },
    path: function () {
      return [
        h4('逐年数字来自模型计算'),
        p('收入、利润率、现金税、再投资、现金流与现值均由同一份模型结果逐年给出；起点 FY2026 收入取公司指引中值 8,154.0 百万美元。'),
        p('主路径的 2027–2029 增速是反解结果，不是预测；它使 2036 年增速、利润率与终值参数衔接。'),
        h4('相关来源'),
        srcList(['PR-2026Q2', 'MODEL']),
      ];
    },
    margin: function () {
      return [
        h4('七个档位都是算过的结果'),
        p('横轴每个终点利润率都对应一次完整的反解与回代；档位之间没有计算，因此不画中间点、也不做插值。'),
        p('Microsoft FY2026 收入 331,839 百万美元来自二手财务汇编，仅作有日期的规模参照，不构成可行或不可行评级。'),
        h4('相关来源'),
        srcList(['MODEL', 'SA-MSFT']),
      ];
    },
    time: function () {
      return [
        h4('"预测期"指显式预测期的长度'),
        p('给定其余条件，模型搜索需要多少年这些条件持续成立，经营价值才接近目标。预测期只能取整年，因此结果是最近整数档位。'),
        p('本模型没有逐年建模超额回报消退，所以这个年限不能解释为竞争优势或护城河的持续时间。'),
        h4('相关来源'),
        srcList(['MODEL']),
      ];
    },
    cashflow: function () {
      return [
        h4('这一年的每个数都能在逐年表里找到'),
        p('现金税按 23% 的现金税率；再投资 = 净资本开支（资本开支 0.6% 收入 − 折旧 0.45% 收入）+ 经营营运资金增加（按收入的 1.75% 计）。'),
        p('折现用估值日到 2027 年末的实际天数 469/365 = 1.2849 年，不用满年近似。'),
        h4('相关来源'),
        srcList(['MODEL', '10Q-2026Q2']),
      ];
    },
    cost: function () {
      return [
        h4('两种问法用的是两套已有记录'),
        p('"保持价格"来自等值路径扫描：固定目标经营价值，反解增长要求。'),
        p('"保持经营路径"来自敏感性记录：固定基准经营路径，只改参数，输出经营价值。两套档位不共用。'),
        h4('相关来源'),
        srcList(['MODEL']),
      ];
    },
    sbc: function () {
      return [
        h4('两种口径各自完整'),
        p('口径 A：股票薪酬计入 GAAP 经营利润，既有奖励按估值日价格计入稀释股数。'),
        p('口径 B：股票薪酬加回经营现金流，同时把每年股票薪酬按估值日价格折算为新增股份。两种口径都不允许只做一半。'),
        h4('相关来源'),
        srcList(['10Q-2026Q2', 'MODEL']),
      ];
    },
    evidence: function () {
      return [
        h4('事实、指引与研究推导分开标注'),
        p('公司披露的财务与合同指标取自 10-K、10-Q 与业绩新闻稿；同业规模对照来自二手财务汇编，只作现实性参照。'),
        p('FY2026E GAAP 经营利润等推导值在研究报告中标明为推导，不冒充公司披露。'),
        h4('相关来源'),
        srcList(['10K-FY2025', '10Q-2026Q2', 'PR-2026Q2', 'SA-MSFT', 'SA-ORCL', 'SA-NOW']),
      ];
    },
  };

  function h4(t) { return { h4: t }; }
  function p(t) { return { p: t }; }

  function node(spec) {
    if (!spec) return dom.el('p');
    if (spec.nodeType) return spec;
    if (spec.h4) return dom.el('h4', null, spec.h4);
    return dom.el('p', null, spec.p);
  }
  function srcList(ids) {
    var wrap = dom.el('table');
    var tb = dom.el('tbody');
    ids.forEach(function (id) {
      var s = RPT.source(id);
      if (!s) return;
      var tr = dom.el('tr');
      var td1 = dom.el('td', null, s.title);
      var td2 = dom.el('td', null, s.sourceClass + (s.publishedAt ? ' · ' + s.publishedAt : ''));
      tr.appendChild(td1); tr.appendChild(td2);
      tb.appendChild(tr);
    });
    wrap.appendChild(tb);
    return wrap;
  }

  /* ---------------- 口径区间下钻（封面主读数） ---------------- */
  function openHeadlineDrill(trigger) {
    var low = RPT.val('main.growthBasisLow'), high = RPT.val('main.growthBasisHigh');
    var box = dom.el('div');
    box.innerHTML =
      '<p class="drill-lead">同一终点利润率、同一显式路径，只改预测期之后的经营价值怎么算，等值增速在' +
      '两端之间移动。</p>' +
      '<div class="range">' +
      '<div><span>' + fmt.pct2(low) + '</span><small>不额外扣终值再投资（author_inflation 口径对照）</small></div>' +
      '<div><span>' + fmt.pct2(high) + '</span><small>计入稳态再投资（value-driver，base 情景）</small></div>' +
      '</div>' +
      '<h4>两端差别在哪里</h4>' +
      '<p>显式期把研发与销售投入全部费用化，账面再投资率只有 0.58%；计入稳态再投资的口径在终值里再按 3%/12% 扣 25% 的再投资，' +
      '使终值首年现金流比显式末年低 22.30%。不额外扣除的口径少了这一层，等值增速随之降低。</p>' +
      '<h4>这段区间属于什么条件</h4>' +
      '<p>终点利润率 45%、现金税率 23%、资本成本 11.86%、10 年显式期（2027–2036）、2027–2029 为高增期。' +
      '它只对应这一组条件，不套用到其他利润率或折现率档位。</p>' +
      '<h4>对应的收入规模</h4>' +
      '<p>base 情景 2036E 收入 ' + fmt.m(RPT.val('main.revenue')) + ' 百万美元（约 2,635 亿美元）；' +
      '对照口径为 ' + fmt.m(RPT.val('main.growthBasisLowRevenue')) + ' 百万美元。</p>';
    U.drill.open('精确口径：66.10%–70.80% 怎么来的', [box], trigger);
  }

  /* ---------------- 章节导航 ---------------- */
  function buildNav() {
    var list = dom.qs('#chapter-nav-list');
    RPT.chapters.forEach(function (ch) {
      var li = dom.el('li');
      var a = dom.el('a', null, ch.nav);
      a.href = '#' + ch.id;
      a.setAttribute('data-ch', ch.id);
      a.setAttribute('aria-current', 'false');
      li.appendChild(a);
      list.appendChild(li);
    });
    var closeA = dom.el('a', null, '收束');
    closeA.href = '#close';
    closeA.setAttribute('data-ch', 'close');
    closeA.setAttribute('aria-current', 'false');
    var liC = dom.el('li');
    liC.appendChild(closeA);
    list.appendChild(liC);
  }

  function activateNav(id) {
    dom.qsa('#chapter-nav-list a').forEach(function (a) {
      a.setAttribute('aria-current', a.getAttribute('data-ch') === id ? 'true' : 'false');
    });
  }

  /* 章节定位：按滚动位置取"当前章"，不改变任何模型输入 */
  function observeChapters() {
    var secs = dom.qsa('section[data-win]');
    var line = function () { return window.innerHeight * 0.38; };
    function current() {
      var y = line(), best = null;
      secs.forEach(function (s) {
        if (s.getBoundingClientRect().top <= y) best = s;
      });
      return best ? best.getAttribute('data-win') : null;
    }
    var raf = null;
    function onScroll() {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = null;
        var id = current();
        if (id) { ST.setActiveChapter(id); activateNav(id); }
      });
    }
    dom.on(window, 'scroll', onScroll, { passive: true });
    dom.on(window, 'resize', onScroll);
    onScroll();
  }

  /* ---------------- 渲染调度 ---------------- */
  function renderAll() {
    var st = ST.get();
    Object.keys(CHARTS).forEach(function (k) {
      try { CHARTS[k].render(st); } catch (err) { reportError(k, err); }
    });
    window.RPT_DASH && window.RPT_DASH.update(st);
    document.documentElement.setAttribute('data-calibration', RPT.calibrationHash.slice(0, 12));
  }

  function reportError(key, err) {
    var host = dom.qs('#' + key + ' .chart-host') || dom.qs('#' + key);
    if (!host) return;
    var box = dom.el('div', 'load-error');
    box.setAttribute('role', 'alert');
    box.appendChild(dom.el('h2', null, '这一章暂时没能渲染'));
    box.appendChild(dom.el('p', null, String(err && err.message ? err.message : err)));
    host.appendChild(box);
    if (window.console && console.error) console.error('[rpt:' + key + ']', err);
  }

  function boot() {
    buildNav();
    observeChapters();

    /* 展开面板 */
    [['price-detail'], ['path-detail'], ['margin-detail'], ['time-detail'],
     ['cashflow-detail'], ['cost-detail'], ['sbc-detail'], ['evidence-detail'], ['method-detail']]
      .forEach(function (pair) {
        U.wireExpand(dom.qs('#' + pair[0] + '-btn'), dom.qs('#' + pair[0]));
      });

    /* 封面主读数下钻 */
    var hl = dom.qs('#headline-growth');
    if (hl) dom.on(hl, 'click', function () {
      var open = hl.getAttribute('aria-expanded') === 'true';
      hl.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (!open) openHeadlineDrill(hl);
    });

    /* 来源按钮 */
    dom.on(document, 'click', function (e) {
      var b = e.target.closest ? e.target.closest('.src-btn') : null;
      if (!b) return;
      var key = b.getAttribute('data-src');
      var fn = SOURCE_BODY[key];
      if (!fn) return;
      var nodes = fn().map(node);
      U.drill.open('来源与口径', nodes, b);
    });

    /* 恢复 */
    var gr = dom.qs('#global-reset');
    if (gr) dom.on(gr, 'click', function () {
      ST.resetAll();
      U.announce('已恢复到初始状态：主路径默认条件。');
    });

    /* 初始化各章控件 */
    Object.keys(CHARTS).forEach(function (k) {
      try { CHARTS[k].init && CHARTS[k].init(); } catch (err) { reportError(k, err); }
    });

    renderAll();
    activateNav('price');

    /* 状态订阅：只重画受影响的章节，滚动不触发重画 */
    ST.subscribe(function (key, st) {
      if (key === '__nav__') { window.RPT_DASH && window.RPT_DASH.update(st); return; }
      if (key === '__all__') { renderAll(); return; }
      var C = CHARTS[key];
      if (C) { try { C.render(st); } catch (err) { reportError(key, err); } }
      /* 收束区跟随任何章节的选择更新 */
      if (CHARTS.evidence && CHARTS.evidence.renderClose) {
        try { CHARTS.evidence.renderClose(st); } catch (e2) { /* 收束区失败不影响本章 */ }
      }
      window.RPT_DASH && window.RPT_DASH.update(st);
      /* 单个 polite live 区播报"参数 + 结果"，不重复整张图 */
      if (ST.userActed() && window.RPT_DASH) {
        var s = window.RPT_DASH.summary(st);
        var msg = (s.mode && s.mode !== '—' ? s.mode : s.nav) + ' → ' +
          (s.results || []).map(function (r) { return r.label + ' ' + r.value; }).join('，');
        U.announce(msg);
      }
    });

    /* 滚动到指定章节时同步导航（缩放/跳转场景） */
    var links = dom.qsa('#chapter-nav-list a');
    links.forEach(function (a) {
      dom.on(a, 'click', function () {
        var id = a.getAttribute('data-ch');
        ST.setActiveChapter(id); activateNav(id);
      });
    });
  }

  /* ---------------- 尺寸变化只重画，不改状态 ---------------- */
  var rt = null;
  dom.on(window, 'resize', function () {
    window.clearTimeout(rt);
    rt = window.setTimeout(renderAll, 140);
  });

  /* ---------------- 启动 ---------------- */
  if (document.readyState === 'loading') dom.on(document, 'DOMContentLoaded', boot);
  else boot();

  window.RPT_MAIN = { renderAll: renderAll, openHeadlineDrill: openHeadlineDrill };
})();
