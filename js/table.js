/* 表格层：从同一数据记录生成原生表格，供展开层与下钻复用。 */
(function () {
  'use strict';
  var U = window.RPTU, dom = U.dom, fmt = U.fmt;

  /**
   * spec = {caption, columns:[{key,label,num}], rows:[{key:value, _active?:bool, _cls?:string}]}
   * 数字一律右对齐；_active 行加高亮。
   */
  function build(host, spec) {
    if (!host) return null;
    dom.clear(host);
    if (!spec || !spec.rows || !spec.rows.length) {
      host.appendChild(dom.el('p', 'sc-empty', '当前情景没有可显示的年度明细。'));
      return null;
    }
    var table = dom.el('table', 'dt');
    if (spec.caption) {
      var cap = dom.el('caption', null, spec.caption);
      cap.textContent = spec.caption;
      table.appendChild(cap);
    }
    var thead = dom.el('thead', null, null);
    var trh = dom.el('tr', null, null);
    spec.columns.forEach(function (c) {
      var th = dom.el('th', c.num ? 'num' : null, c.label);
      th.scope = 'col';
      trh.appendChild(th);
    });
    thead.appendChild(trh);
    table.appendChild(thead);
    var tbody = dom.el('tbody', null, null);
    spec.rows.forEach(function (r) {
      var tr = dom.el('tr', r._cls || null, null);
      if (r._active) tr.className = (tr.className ? tr.className + ' ' : '') + 'is-active';
      spec.columns.forEach(function (c) {
        var td = dom.el('td', c.num ? 'num' : null);
        var v = r[c.key];
        if (v && v.nodeType) td.appendChild(v); else td.textContent = v === undefined || v === null ? '—' : String(v);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    host.appendChild(table);
    host.setAttribute('data-table-ready', spec.id || '');
    return table;
  }

  /* 单元格里放一个按钮（用于来源下钻） */
  function srcBtn(label, srcId) {
    var b = dom.el('button', 'src-btn', label);
    b.type = 'button';
    b.setAttribute('data-src', srcId);
    return b;
  }

  window.RPT_T = { build: build, srcBtn: srcBtn };
})();
