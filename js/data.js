/* 数据层：把校准表映射成页面唯一命名空间 RPT。数据不可变。 */
(function () {
  'use strict';

  var CAL = window.__CALIBRATION__;
  if (!CAL) {
    // 网络打开时回退到 fetch JSON（同源单文件）
    document.addEventListener('DOMContentLoaded', function () {
      document.documentElement.setAttribute('data-data-missing', 'rpt');
      var main = document.getElementById('report-root');
      if (main) {
        main.insertAdjacentHTML('afterbegin',
          '<div class="load-error" role="alert"><h2>数据文件未加载</h2>' +
          '<p>页面读数来自 <code>data/report-data.calibration.json</code>。请通过本地静态服务打开本报告（见 README），' +
          '或确认 <code>data/report-data.calibration.js</code> 与本页在同一目录且已被加载。</p></div>');
      }
    });
    window.RPT = { ready: false };
    return;
  }

  var metrics = CAL.metrics || {};

  function metric(id) {
    var m = metrics[id];
    if (!m) return null;
    return m;
  }

  var RPT = {
    ready: true,
    meta: CAL.meta,
    theme: CAL.chartTheme,
    overview: CAL.overview,
    sources: CAL.sources,
    metrics: metrics,
    bridge: CAL.bridge,
    scenarios: CAL.scenarios,
    annual: CAL.annual,
    terminal: CAL.terminal,
    frontiers: CAL.frontiers,
    sensitivity: CAL.sensitivity,
    experiments: CAL.experiments,
    sbc: CAL.sbc,
    evidence: CAL.evidence,
    history: CAL.history,
    chapters: CAL.chapters,

    metric: metric,
    /* 原始值：用于计算与比较，不使用显示文本 */
    val: function (id) { var m = metric(id); return m ? m.rawValue : null; },
    /* 审定显示文本 */
    text: function (id) { var m = metric(id); return m ? m.displayText : null; },
    has: function (id) { return !!metric(id); },
    /* 情景读取 */
    scenario: function (id) { return CAL.scenarios[id] || null; },
    annualRows: function (sid) { return CAL.annual[sid] || null; },
    terminalOf: function (sid) { return CAL.terminal[sid] || null; },
    frontier: function (key) { return CAL.frontiers[key] || []; },
    frontierPoint: function (key, id) {
      var list = CAL.frontiers[key] || [];
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
      return null;
    },
    /* 按输入精度查找档位（离散查找，不插值） */
    frontierByValue: function (key, value) {
      var list = CAL.frontiers[key] || [];
      for (var i = 0; i < list.length; i++) if (Math.abs(list[i].inputValue - value) < 1e-9) return list[i];
      return null;
    },
    sensitivityOf: function (label) {
      for (var i = 0; i < CAL.sensitivity.length; i++) if (CAL.sensitivity[i].label === label) return CAL.sensitivity[i];
      return null;
    },
    evidenceByTheme: function (theme) {
      return (CAL.evidence || []).filter(function (e) { return e.theme === theme; });
    },
    source: function (id) { return CAL.sources[id] || null; },
    chapter: function (id) {
      for (var i = 0; i < CAL.chapters.length; i++) if (CAL.chapters[i].id === id) return CAL.chapters[i];
      return null;
    },
    calibrationHash: CAL.meta.calibrationHash,
    calibration: CAL,
  };

  window.RPT = RPT;
})();
