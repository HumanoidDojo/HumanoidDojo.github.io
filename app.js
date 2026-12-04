/* HumanoidDojo — task grid, leaderboard table, small interactions. */
(function () {
  'use strict';

  var D = window.HUMANOIDDOJO_DATA || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ------------------------------------------------------------------ tasks */
  var allTasks = [].concat(D.tasksRow1 || [], D.tasksRow2 || [], D.tasksRow3 || []);

  function taskCard(t, i) {
    var parts = String(t.id || '').split(' · ');
    var code = parts[0] || '';
    var title = parts[1] || code;
    var media = '<img src="' + esc(t.img) + '" alt="' + esc(title) + '" loading="lazy" decoding="async" />';
    if (t.video) {
      media += '<video src="' + esc(t.video) + '" muted loop playsinline preload="none" tabindex="-1"></video>';
    }
    return '' +
      '<article class="tcard" data-cat="' + esc(t.cat) + '">' +
        '<div class="tcard__media">' + media + '</div>' +
        '<div class="tcard__body">' +
          '<span class="tcard__id">' + esc(code) + '</span>' +
          '<h3 class="tcard__title">' + esc(title) + '</h3>' +
          '<p class="tcard__desc">' + esc(t.en) + '</p>' +
          '<div class="tcard__foot">' +
            '<span class="tbadge">' + esc(t.cat) + '</span>' +
            '<span class="tbadge tbadge--diff">' + esc(t.diff) + ' difficulty</span>' +
            '<span class="tbadge">' + esc(t.horizon) + '</span>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderTasks() {
    var host = $('#taskgrid');
    if (!host) return;
    host.innerHTML = allTasks.map(taskCard).join('');

    $$('.tcard', host).forEach(function (card) {
      var v = $('video', card);
      if (!v) return;
      card.addEventListener('mouseenter', function () { v.play().catch(function () {}); });
      card.addEventListener('mouseleave', function () { v.pause(); v.currentTime = 0; });
    });
  }

  function initFilters() {
    var bar = $('#filters');
    if (!bar) return;
    var chips = $$('.chip', bar);

    // annotate counts
    chips.forEach(function (chip) {
      var f = chip.dataset.filter;
      if (f === 'all' || chip.querySelector('.chip__n')) return;
      var n = allTasks.filter(function (t) { return t.cat === f; }).length;
      if (n) chip.insertAdjacentHTML('beforeend', ' <span class="chip__n">' + n + '</span>');
    });

    bar.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', String(on));
      });
      var f = chip.dataset.filter;
      $$('.tcard').forEach(function (card) {
        card.style.display = (f === 'all' || card.dataset.cat === f) ? '' : 'none';
      });
    });
  }

  /* ------------------------------------------------------------ leaderboard */
  var LB = D.leaderboard || {};
  var NUM_KEYS = ['sr', 'score', 'loco', 'dex', 'long', 'sim2real'];

  var COLS = {
    sim: [
      { key: 'rank', label: '#' },
      { key: 'model', label: 'Model', cls: 'c-model' },
      { key: 'type', label: 'Type', cls: 'c-type' },
      { key: 'sr', label: 'SR (%)' },
      { key: 'score', label: 'PS' },
      { key: 'loco', label: 'Loco' },
      { key: 'dex', label: 'Dex' },
      { key: 'long', label: 'Long' },
      { key: 'sim2real', label: 'S2R' }
    ],
    wbc: [
      { key: 'rank', label: '#' },
      { key: 'model', label: 'Model', cls: 'c-model' },
      { key: 'type', label: 'Type', cls: 'c-type' },
      { key: 'sr', label: 'SR (%)' },
      { key: 'score', label: 'PS' }
    ],
    real: [
      { key: 'rank', label: '#' },
      { key: 'model', label: 'Model', cls: 'c-model' },
      { key: 'type', label: 'Type', cls: 'c-type' },
      { key: 'sr', label: 'SR (%)' },
      { key: 'score', label: 'PS' }
    ]
  };

  var state = { tab: 'sim', sortKey: 'sr', dir: -1 };

  function rowsFor(tab) {
    var rows = (LB[tab] || []).slice();
    if (tab === 'sim') rows.sort(function (a, b) { return b.sr - a.sr; });
    return rows;
  }

  function sorted(rows) {
    var k = state.sortKey, d = state.dir;
    if (k === 'rank') return rows;
    return rows.slice().sort(function (a, b) {
      if (k === 'model' || k === 'type') {
        return d * String(a[k] || '').localeCompare(String(b[k] || ''));
      }
      return d * ((Number(a[k]) || 0) - (Number(b[k]) || 0));
    });
  }

  function meter(v) {
    var w = Math.max(0, Math.min(100, Number(v) || 0));
    return '<span class="meter"><i style="width:' + w + '%"></i></span>';
  }

  function renderLeaderboard() {
    var head = $('#lbhead'), body = $('#lbbody');
    if (!head || !body) return;

    var cols = COLS[state.tab] || COLS.sim;
    var rows = sorted(rowsFor(state.tab));

    head.innerHTML = cols.map(function (c) {
      var cls = (c.cls || '') + (state.sortKey === c.key ? ' is-sorted' : '');
      var arrow = state.sortKey === c.key ? (state.dir < 0 ? ' ↓' : ' ↑') : '';
      return '<th class="' + cls + '" data-key="' + c.key + '">' + esc(c.label) + arrow + '</th>';
    }).join('');

    body.innerHTML = rows.map(function (r, i) {
      var cells = cols.map(function (c) {
        var v = r[c.key];
        if (c.key === 'rank') {
          return '<td class="c-rank">' + String(i + 1).padStart(2, '0') + '</td>';
        }
        if (c.key === 'model') {
          var sub = r.contributor ? '<small>' + esc(r.contributor) + '</small>' : '';
          return '<td class="c-model">' + esc(v || '') + sub + '</td>';
        }
        if (c.key === 'type') {
          return '<td class="c-type">' + esc(v || '—') + '</td>';
        }
        if (c.key === 'sr') {
          return '<td class="c-sr">' + meter(v) + Number(v).toFixed(1) + '</td>';
        }
        return '<td>' + (v == null || v === '' ? '—' : Number(v).toFixed(1)) + '</td>';
      }).join('');
      var top = state.tab === 'sim' && i === 0 ? ' class="is-top"' : '';
      return '<tr' + top + '>' + cells + '</tr>';
    }).join('');

    $$('th', head).forEach(function (th) {
      th.addEventListener('click', function () {
        var k = th.dataset.key;
        if (k === 'rank') return;
        if (state.sortKey === k) state.dir = -state.dir;
        else { state.sortKey = k; state.dir = NUM_KEYS.indexOf(k) >= 0 ? -1 : 1; }
        renderLeaderboard();
      });
    });
  }

  function initTabs() {
    var bar = $('#lbtabs');
    if (!bar) return;
    bar.addEventListener('click', function (e) {
      var tab = e.target.closest('.tab');
      if (!tab) return;
      $$('.tab', bar).forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      state.tab = tab.dataset.tab;
      state.sortKey = 'sr';
      state.dir = -1;
      renderLeaderboard();
    });
  }

  /* ---------------------------------------------------------------- copy */
  function initCopy() {
    $$('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var el = $(btn.dataset.copy);
        if (!el) return;
        var text = el.textContent;
        var done = function () {
          var old = btn.textContent;
          btn.textContent = 'Copied';
          setTimeout(function () { btn.textContent = old; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {});
        } else {
          var ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
    });
  }

  /* ------------------------------------------------------------- IP helper */
  function initHelper() {
    var fab = $('#ipfab'), card = $('#ipcard'), close = $('#ipclose');
    if (!fab || !card) return;
    var q0 = D.mascotQuips || {};
    var quips = (Array.isArray(q0) ? q0 : q0.en) || null;
    if (quips && !quips.length) quips = null;
    var i = 0;
    fab.addEventListener('click', function () {
      var open = card.hasAttribute('hidden');
      if (open && quips) {
        var q = quips[i % quips.length];
        var txt = $('#iptext');
        if (txt) txt.textContent = typeof q === 'string' ? q : (q.en || q.text || '');
        i += 1;
      }
      card.toggleAttribute('hidden', !open);
    });
    if (close) close.addEventListener('click', function () { card.setAttribute('hidden', ''); });
  }

  /* ----------------------------------------------------------------- init */
  function onReady() {
    renderTasks();
    initFilters();
    renderLeaderboard();
    initTabs();
    initCopy();
    initHelper();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();
