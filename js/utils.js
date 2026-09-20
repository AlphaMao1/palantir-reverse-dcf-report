/* 工具层：数字格式、SVG 图元、图框、展开与下钻、无障碍播报。 */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var MINUS = '−'; // U+2212，与正文负号一致

  /* ---------- 数字格式 ---------- */
  function sep(v) {
    var s = String(v);
    var neg = s.indexOf('-') >= 0;
    s = s.replace('-', '');
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + parts.join('.');
  }
  function fixed(v, dp) {
    if (v === null || v === undefined || !isFinite(v)) return '';
    return sep(Number(v).toFixed(dp));
  }
  function trim0(v, dp) {
    var s = Number(v).toFixed(dp);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return sep(s);
  }

  var fmt = {
    /* 百万美元，正文与表格默认一位小数 */
    m: function (v, dp) { return fixed(v, dp === undefined ? 1 : dp); },
    m0: function (v) { return fixed(v, 0); },
    /* 百万美元带单位的中文写法 */
    musd: function (v, dp) { return fixed(v, dp === undefined ? 1 : dp) + ' 百万美元'; },
    /* 比率 */
    pct: function (v, dp) { return fixed(v * 100, dp === undefined ? 1 : dp) + '%'; },
    pct2: function (v) { return fixed(v * 100, 2) + '%'; },
    pct1: function (v) { return fixed(v * 100, 1) + '%'; },
    pct0: function (v) { return fixed(v * 100, 0) + '%'; },
    /* 百万股 */
    sh: function (v, dp) { return fixed(v, dp === undefined ? 1 : dp); },
    /* 每股美元 */
    usd: function (v, dp) { return fixed(v, dp === undefined ? 2 : dp) + ' 美元'; },
    usdN: function (v, dp) { return fixed(v, dp === undefined ? 2 : dp); },
    /* 亿美元（校准表登记的大数字写法） */
    yi: function (v) { return '约 ' + fixed(v / 100, 0) + ' 亿美元'; },
    /* 带符号 */
    signedM: function (v, dp) { return (v < 0 ? MINUS : '+') + fixed(Math.abs(v), dp === undefined ? 1 : dp); },
    signedPct: function (v, dp) { return (v < 0 ? MINUS : '+') + fixed(Math.abs(v) * 100, dp === undefined ? 2 : dp) + '%'; },
    int: function (v) { return fixed(v, 0); },
    /* 年份数组里的 t（折现年数） */
    yr: function (v) { return fixed(v, 4); },
  };

  /* ---------- DOM ---------- */
  var dom = {
    qs: function (s, r) { return (r || document).querySelector(s); },
    qsa: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); },
    el: function (tag, cls, txt) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (txt !== undefined && txt !== null) e.textContent = String(txt);
      return e;
    },
    clear: function (e) { while (e.firstChild) e.removeChild(e.firstChild); },
    on: function (e, ev, fn, o) { e.addEventListener(ev, fn, o); },
  };

  /* ---------- SVG ---------- */
  function E(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) {
      if (attrs[k] === null || attrs[k] === undefined) continue;
      if (k === 'text') e.textContent = String(attrs[k]);
      else e.setAttribute(k, String(attrs[k]));
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  function T(parent, x, y, str, cls, anchor) {
    var t = E('text', { x: x, y: y, 'class': cls || '', 'text-anchor': anchor || 'start' }, parent);
    t.textContent = String(str);
    return t;
  }

  /* 图框：实测宿主宽度，重建 SVG，避免整图缩放 */
  function frame(host, opt) {
    opt = opt || {};
    var w = Math.max(280, Math.round(host.clientWidth || 640));
    var h = opt.height || 360;
    var m = opt.margin || { top: 28, right: 24, bottom: 44, left: 64 };
    dom.clear(host);
    var svg = E('svg', {
      width: w, height: h, viewBox: '0 0 ' + w + ' ' + h,
      role: 'img', 'aria-labelledby': null, 'class': 'chart-svg',
      preserveAspectRatio: 'xMidYMid meet',
    }, host);
    var titleId = 't-' + Math.abs(hash(w + '|' + h + '|' + host.id + '|' + (opt.key || '')));
    var title = E('title', { id: titleId, text: opt.title || '图' }, svg);
    var desc = E('desc', { id: titleId + '-d', text: opt.desc || '' }, svg);
    svg.setAttribute('aria-labelledby', titleId + ' ' + titleId + '-d');

    var g = E('g', { 'class': 'plot', transform: 'translate(' + m.left + ',' + m.top + ')' }, svg);
    var iw = w - m.left - m.right, ih = h - m.top - m.bottom;

    /* 线性比例尺 */
    function lin(d0, d1, r0, r1) {
      if (d1 === d0) d1 = d0 + 1;
      return function (v) { return r0 + (r1 - r0) * ((v - d0) / (d1 - d0)); };
    }
    function nice(min, max, count) {
      count = count || 5;
      var span = max - min;
      if (span <= 0) span = Math.abs(max) || 1;
      var step0 = span / count;
      var mag = Math.pow(10, Math.floor(Math.log(step0) / Math.LN10));
      var norm = step0 / mag;
      var step;
      if (norm <= 1) step = 1; else if (norm <= 2) step = 2; else if (norm <= 2.5) step = 2.5;
      else if (norm <= 5) step = 5; else step = 10;
      step *= mag;
      var lo = Math.floor(min / step) * step;
      var hi = Math.ceil(max / step) * step;
      var ticks = [];
      for (var t = lo; t <= hi + step / 1000; t += step) ticks.push(Math.abs(t) < step / 1e6 ? 0 : t);
      return { lo: lo, hi: hi, step: step, ticks: ticks };
    }

    var xDom = opt.xDomain || [0, 1];
    var yDom = opt.yDomain || [0, 1];
    var x = lin(xDom[0], xDom[1], 0, iw);
    var y = lin(yDom[0], yDom[1], ih, 0);

    var api = {
      svg: svg, g: g, w: w, h: h, iw: iw, ih: ih, m: m, host: host, title: title, desc: desc,
      x: x, y: y, xDomain: xDom, yDomain: yDom, E: E, T: T,
      lin: lin, nice: nice,
      /* 纵向网格 + 左轴刻度 */
      gridY: function (ticks, fmtY, cls) {
        ticks.forEach(function (t) {
          E('line', { x1: 0, x2: iw, y1: y(t), y2: y(t), 'class': 'grid ' + (cls || '') }, g);
          T(g, -10, y(t) + 4, fmtY ? fmtY(t) : String(t), 'tick tick-y', 'end');
        });
      },
      gridX: function (ticks, fmtX, cls) {
        ticks.forEach(function (t) {
          E('line', { x1: x(t), x2: x(t), y1: 0, y2: ih, 'class': 'grid ' + (cls || '') }, g);
          T(g, x(t), ih + 20, fmtX ? fmtX(t) : String(t), 'tick tick-x', 'middle');
        });
      },
      axisX: function (label) {
        E('line', { x1: 0, x2: iw, y1: ih, y2: ih, 'class': 'axis' }, g);
        if (label) T(g, iw / 2, ih + 40, label, 'axis-label', 'middle');
      },
      axisY: function (label) {
        E('line', { x1: 0, x2: 0, y1: 0, y2: ih, 'class': 'axis' }, g);
        if (label) {
          var l = T(g, 0, 0, label, 'axis-label', 'start');
          l.setAttribute('transform', 'translate(' + (-m.left + 12) + ',' + (-m.top + 16) + ')');
        }
      },
      clear: function () { dom.clear(host); },
      /* 只取落在定义域内的刻度，避免顶部刻度越出画布 */
      ticksFor: function (min, max, count) {
        var nz = nice(min, max, count);
        return nz.ticks.filter(function (t) { return t >= min - 1e-9 && t <= max + 1e-9; });
      },
      /* 靠边的横轴刻度改用端点锚定，标签不伸出画布 */
      tickLabelX: function (x, y, str, cls) {
        var a = 'middle';
        if (x < 28) a = 'start'; else if (x > iw - 28) a = 'end';
        return T(g, x, y, str, cls || 'tick', a);
      },
      /* 分组标签按列位置选择锚定，避免首末列溢出 */
      colLabel: function (x, y, str, cls, first, last) {
        var a = 'middle';
        if (first) a = 'start'; else if (last) a = 'end';
        return T(g, x, y, str, cls, a);
      },
    };
    return api;
  }

  function path(pts) {
    return pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0] + ' ' + p[1]; }).join(' ');
  }

  /* ---------- 下钻卡片 ---------- */
  var drill = (function () {
    var card = null, backdrop = null, lastFocus = null, isMobile = null;
    function ensure() {
      if (card) return card;
      backdrop = dom.el('div', 'drill-backdrop');
      backdrop.hidden = true;
      card = dom.el('div', 'drill-card');
      card.id = 'drill-card';
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-modal', 'false');
      card.setAttribute('aria-labelledby', 'drill-title');
      card.hidden = true;
      card.innerHTML =
        '<div class="drill-head">' +
        '<button type="button" class="drill-close" id="drill-close" aria-label="关闭这一层">' +
        '<span aria-hidden="true">×</span></button>' +
        '<h3 id="drill-title"></h3></div>' +
        '<div class="drill-body" id="drill-body"></div>';
      document.body.appendChild(backdrop);
      document.body.appendChild(card);
      dom.on(dom.qs('#drill-close', card), 'click', close);
      dom.on(backdrop, 'click', close);
      dom.on(card, 'keydown', function (e) {
        if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
        if (e.key === 'Tab' && isMobile) {
          var f = dom.qsa('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', card)
            .filter(function (n) { return !n.disabled && n.offsetParent !== null; });
          if (!f.length) return;
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
      isMobile = matchMobile();
      return card;
    }
    function matchMobile() { return window.matchMedia('(max-width: 860px)').matches; }

    function open(title, bodyNodes, trigger) {
      var c = ensure();
      isMobile = matchMobile();
      lastFocus = trigger || document.activeElement;
      dom.qs('#drill-title', c).textContent = title;
      var body = dom.qs('#drill-body', c);
      dom.clear(body);
      bodyNodes.forEach(function (n) { body.appendChild(n); });
      c.setAttribute('aria-modal', isMobile ? 'true' : 'false');
      c.setAttribute('data-mobile', isMobile ? 'true' : 'false');
      if (!isMobile && trigger) {
        var r = trigger.getBoundingClientRect();
        var cw = Math.min(420, window.innerWidth - 32);
        var left = Math.min(Math.max(12, r.left + r.width / 2 - cw / 2), window.innerWidth - cw - 12);
        c.style.width = cw + 'px';
        c.style.left = left + 'px';
        c.style.top = (r.bottom + window.scrollY + 10) + 'px';
      } else {
        c.style.left = ''; c.style.top = ''; c.style.width = '';
      }
      c.hidden = false;
      backdrop.hidden = false;
      document.documentElement.classList.add('drill-open');
      dom.qs('#drill-close', c).focus();
    }
    function close() {
      if (!card || card.hidden) return;
      card.hidden = true; backdrop.hidden = true;
      document.documentElement.classList.remove('drill-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    dom.on(document, 'keydown', function (e) { if (e.key === 'Escape') close(); });
    return { open: open, close: close };
  })();

  /* ---------- 播报 ---------- */
  var live = null;
  function announce(msg) {
    if (!live) {
      live = dom.el('div', 'sr-only');
      live.id = 'live-result';
      live.setAttribute('aria-live', 'polite');
      live.setAttribute('role', 'status');
      document.body.appendChild(live);
    }
    live.textContent = '';
    window.setTimeout(function () { live.textContent = msg; }, 30);
  }

  function reduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function hash(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; }
    return h;
  }

  /* 通用展开面板：按钮 aria-expanded + aria-controls，保持阅读位置 */
  function wireExpand(btn, panel) {
    if (!btn || !panel) return;
    var open = panel.hasAttribute('data-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    dom.on(btn, 'click', function () {
      var now = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', now ? 'false' : 'true');
      if (now) panel.removeAttribute('data-open'); else panel.setAttribute('data-open', '');
      panel.hidden = now;
    });
  }

  window.RPTU = {
    fmt: fmt, dom: dom, E: E, T: T, frame: frame, path: path,
    drill: drill, announce: announce, reduced: reduced, wireExpand: wireExpand, hash: hash,
  };
})();
