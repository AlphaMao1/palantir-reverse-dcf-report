/* 仪表盘：桌面侧栏与移动摘要，显示当前章的状态与结果。 */
(function () {
  'use strict';
  var RPT = window.RPT, U = window.RPTU, ST = window.RPT_STATE;
  var dom = U.dom, fmt = U.fmt;

  var CHAPTER_NAMES = {};
  RPT.chapters.forEach(function (c) { CHAPTER_NAMES[c.id] = { nav: c.nav, claim: c.title }; });
  CHAPTER_NAMES.close = { nav: '收束', claim: '支撑这个价格的经营条件' };

  function summary(state) {
    var id = state.activeChapter;
    var C = (window.RPT_CHARTS || {})[id];
    var info = CHAPTER_NAMES[id] || { nav: '价格起点', claim: '' };
    if (C && C.dash) {
      try { return Object.assign({ id: id, nav: info.nav, claim: info.claim }, C.dash(state)); }
      catch (e) { /* 交给调用方显示静态标题 */ }
    }
    return { id: id, nav: info.nav, claim: info.claim, mode: '—', fixed: '—', results: [] };
  }

  /* 章节键 → 展开面板 id（ownership 章的面板 id 是 sbc-detail） */
  var DETAIL = {
    price: 'price-detail', path: 'path-detail', margin: 'margin-detail', time: 'time-detail',
    cashflow: 'cashflow-detail', cost: 'cost-detail', ownership: 'sbc-detail',
    evidence: 'evidence-detail', method: 'method-detail',
  };

  function update(state) {
    var id = state.activeChapter;
    var s = summary(state);
    var ch = dom.qs('#dash-chapter'), cl = dom.qs('#dash-claim');
    if (ch) ch.textContent = s.nav;
    if (cl) cl.textContent = s.claim;
    var mode = dom.qs('#dash-mode'), fixed = dom.qs('#dash-fixed');
    if (mode) mode.textContent = s.mode || '—';
    if (fixed) fixed.textContent = s.fixed || '—';
    var dl = dom.qs('#dash-result');
    if (dl) {
      dom.clear(dl);
      (s.results || []).forEach(function (r) {
        var d = dom.el('div');
        d.appendChild(dom.el('dt', null, r.label));
        d.appendChild(dom.el('dd', null, r.value));
        dl.appendChild(d);
      });
      if (!(s.results || []).length) dl.appendChild(dom.el('p', 'sc-empty', '本章没有可切换的参数。'));
    }
    var mc = dom.qs('#mc-chapter'), mr = dom.qs('#mc-result');
    if (mc) mc.textContent = s.nav;
    if (mr) {
      var top = (s.results || [])[0];
      mr.textContent = (s.mode && s.mode !== '—' ? s.mode + ' · ' : '') + (top ? top.label + ' ' + top.value : '');
    }
    /* 桌面"看看怎么算"定位到当前章的展开按钮 */
    var b = dom.qs('#dash-drill');
    if (b) {
      var panelId = DETAIL[id];
      var btn = panelId ? dom.qs('#' + panelId + '-btn') : null;
      if (btn) {
        b.disabled = false;
        b.textContent = '看看怎么算';
        b.setAttribute('aria-controls', panelId);
        b.onclick = function () { btn.click(); btn.focus(); };
      } else {
        b.disabled = true;
        b.textContent = '本章无计算展开';
        b.removeAttribute('aria-controls');
        b.onclick = null;
      }
    }
    var rb = dom.qs('#dash-reset');
    if (rb) {
      rb.disabled = !id || !(window.RPT_CHARTS || {})[id];
      rb.onclick = function () {
        if (!id) return;
        ST.resetChapter(id);
        U.announce('已恢复本章初始状态。');
      };
    }
  }

  window.RPT_DASH = { update: update, summary: summary };
})();
