/* 状态层：UI 状态、情景选择、比较记录与广播。数据层不可变。 */
(function () {
  'use strict';

  var DEFAULTS = {
    price: { scope: 'diluted', step: 0 },
    path: { scenario: 'main', year: 2027, compareBase: false },
    margin: { level: 0.45, direction: 'growthMargin', growthLevel: 0.45 },
    time: { caseId: 'long45' },
    cashflow: { scenario: 'main', year: 2027, step: 'full' },
    cost: { mode: 'fixedPrice', variable: 'WACC', level: 0.118626 },
    ownership: { scope: 'A', mode: 'samePath' },
    evidence: { theme: 'growth', detail: null },
    method: { node: 'chain' },
  };

  var state = { activeChapter: 'price' };
  var listeners = [];
  var comparisons = [];
  var userActed = false;

  function defaults() { return JSON.parse(JSON.stringify(DEFAULTS)); }

  for (var k in DEFAULTS) state[k] = JSON.parse(JSON.stringify(DEFAULTS[k]));

  var api = {
    get: function () { return state; },
    defaults: defaults,
    userActed: function () { return userActed; },
    subscribe: function (fn) { listeners.push(fn); },
    emit: function (key) {
      listeners.forEach(function (fn) { fn(key, state); });
    },
    /* 局部更新：只更新传入字段，广播章节键。update 只由用户操作触发。 */
    update: function (key, patch) {
      userActed = true;
      if (!state[key]) state[key] = {};
      for (var p in patch) state[key][p] = patch[p];
      this.emit(key);
    },
    /* 滚动只改章节位置，不改模型输入 */
    setActiveChapter: function (id) {
      if (state.activeChapter === id) return;
      state.activeChapter = id;
      this.emit('__nav__');
    },
    resetChapter: function (key) {
      state[key] = JSON.parse(JSON.stringify(DEFAULTS[key]));
      comparisons = comparisons.filter(function (c) { return c.chapter !== key; });
      this.emit(key);
    },
    resetAll: function () {
      for (var k in DEFAULTS) state[k] = JSON.parse(JSON.stringify(DEFAULTS[k]));
      comparisons = [];
      userActed = false;
      this.emit('__all__');
    },
    /* 比较记录：只有用户实际操作过才写入，用于结尾的"你比较过的条件" */
    addComparison: function (entry) {
      if (!userActed) return;
      var found = false;
      comparisons = comparisons.map(function (c) {
        if (c.chapter === entry.chapter && c.id === entry.id) { found = true; return entry; }
        return c;
      });
      if (!found) comparisons.push(entry);
    },
    comparisons: function () { return comparisons.slice(); },
    clearComparisons: function () { comparisons = []; userActed = false; },
  };

  window.RPT_STATE = api;
})();
