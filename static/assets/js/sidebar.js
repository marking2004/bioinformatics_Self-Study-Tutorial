(function () {
  var cfg = window.SIDEBAR_CFG;
  if (!cfg) return;
  var labels = cfg.labels || {};
  var data = cfg.data || [];
  var tree = document.getElementById('tree');
  var indicator = document.getElementById('indicator');
  if (!tree || !indicator) return;
  var activeEl = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function norm(s) { return String(s || '').replace(/\s+/g, '').toLowerCase(); }
  function afterAnim(fn) { setTimeout(fn, 1700); }

  function render() {
    tree.innerHTML = data.map(function (m, i) {
      var kids = (m.labs || []).map(function (l, j) {
        return '<a class="tree-child" href="' + esc(l.url) + '" data-slug="' + esc(l.slug) +
          '" data-title="' + esc(l.titles || l.title) + '" style="--i:' + j +
          '" title="' + esc(l.titles || l.title) + '">' + esc(l.title) + '</a>';
      }).join('');
      var num = String(i + 1).padStart(2, '0');
      return '<div class="tree-group" data-slug="' + esc(m.slug) + '">' +
        '<button class="tree-item" type="button" data-slug="' + esc(m.slug) +
        '" data-title="' + esc(m.titles || m.title) + '" title="' + esc(m.titles || m.title) +
        '" aria-expanded="false">' +
        '<span class="ico">' + num + '</span><span class="txt">' + esc(m.title) + '</span>' +
        ((m.labs || []).length ? '<span class="badge">' + m.labs.length + '</span><span class="chev">›</span>' : '') +
        '</button>' +
        ((m.labs || []).length ? '<div class="tree-children"><div class="children-inner">' + kids + '</div></div>' : '') +
        '</div>';
    }).join('');
    bind();
  }

  function select(el) {
    if (activeEl) activeEl.classList.remove('active');
    activeEl = el || null;
    if (activeEl) activeEl.classList.add('active');
    updateIndicator();
  }

  function updateIndicator() {
    if (!activeEl) return;
    var el = activeEl;
    if (document.body.classList.contains('collapsed') && el.classList.contains('tree-child')) {
      var g = el.closest('.tree-group');
      if (g) el = g.querySelector('.tree-item');
    }
    if (!el || el.offsetParent === null) return;
    indicator.style.height = (el.offsetHeight || 38) + 'px';
    indicator.style.transform = 'translateY(' + el.offsetTop + 'px)';
  }

  function bind() {
    tree.querySelectorAll('.tree-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var g = btn.closest('.tree-group');
        var has = g.querySelector('.tree-children');
        if (has) {
          var open = g.classList.toggle('open');
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
        select(btn);
        afterAnim(updateIndicator);
      });
    });
    tree.querySelectorAll('.tree-child').forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(); });
    });
  }

  function closeDrawer() {
    document.body.classList.remove('drawer-open');
    var m = document.getElementById('menu-btn');
    if (m) m.setAttribute('aria-expanded', 'false');
  }

  // restore personal layout preferences
  try {
    if (localStorage.getItem('sidebar-collapsed') === '1') {
      document.body.classList.add('collapsed');
      var cb = document.getElementById('collapse-btn');
      if (cb) cb.setAttribute('aria-label', labels.expand || 'Expand sidebar');
    }
    if (localStorage.getItem('sidebar-side') === 'light') {
      document.documentElement.setAttribute('data-side', 'light');
      var sc = document.querySelector('#side-color .tool-txt');
      if (sc) sc.textContent = labels.dark || 'Dark sidebar';
    }
  } catch (e) {}

  render();

  var cur = null;
  try {
    cur = tree.querySelector((cfg.currentIsLab ? '.tree-child[data-slug="' : '.tree-item[data-slug="') + cfg.current + '"]');
  } catch (e) {}
  if (cur) {
    var group = cur.closest('.tree-group');
    if (group && (cur.classList.contains('tree-child') || group.querySelector('.tree-child'))) {
      group.classList.add('open');
      group.querySelector('.tree-item').setAttribute('aria-expanded', 'true');
    }
    select(cur);
  }
  setTimeout(updateIndicator, 80);

  document.getElementById('collapse-btn').addEventListener('click', function () {
    var on = document.body.classList.toggle('collapsed');
    try { localStorage.setItem('sidebar-collapsed', on ? '1' : '0'); } catch (e) {}
    afterAnim(updateIndicator);
  });

  document.getElementById('side-search').addEventListener('input', function (e) {
    var q = norm(e.target.value);
    tree.querySelectorAll('.tree-group').forEach(function (g) {
      var btn = g.querySelector('.tree-item');
      var kids = Array.prototype.slice.call(g.querySelectorAll('.tree-child'));
      if (!q) { g.hidden = false; kids.forEach(function (k) { k.hidden = false; }); return; }
      var parentHit = norm(btn.getAttribute('data-title')).indexOf(q) !== -1;
      var matched = kids.filter(function (k) { return norm(k.getAttribute('data-title')).indexOf(q) !== -1; });
      if (parentHit) {
        g.hidden = false;
        kids.forEach(function (k) { k.hidden = false; });
        g.classList.add('open');
      } else if (matched.length) {
        g.hidden = false;
        kids.forEach(function (k) { k.hidden = matched.indexOf(k) === -1; });
        g.classList.add('open');
      } else {
        g.hidden = true;
      }
      btn.setAttribute('aria-expanded', g.classList.contains('open') ? 'true' : 'false');
    });
    afterAnim(updateIndicator);
  });

  var toggleAll = document.getElementById('toggle-all');
  var toggleAllText = toggleAll.querySelector('.tool-txt');
  toggleAll.addEventListener('click', function () {
    var groups = Array.prototype.slice.call(tree.querySelectorAll('.tree-group'));
    var open = groups.some(function (g) { return !g.classList.contains('open'); });
    groups.forEach(function (g) {
      g.classList.toggle('open', open);
      g.querySelector('.tree-item').setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    toggleAllText.textContent = open ? (labels.collapse || 'Collapse all') : (labels.expand || 'Expand all');
    afterAnim(updateIndicator);
  });

  var sideColor = document.getElementById('side-color');
  var sideColorText = sideColor.querySelector('.tool-txt');
  sideColor.addEventListener('click', function () {
    var light = document.documentElement.getAttribute('data-side') !== 'light';
    document.documentElement.setAttribute('data-side', light ? 'light' : 'deep');
    sideColorText.textContent = light ? (labels.dark || 'Dark sidebar') : (labels.light || 'Light sidebar');
    try { localStorage.setItem('sidebar-side', light ? 'light' : 'deep'); } catch (e) {}
  });

  var menu = document.getElementById('menu-btn');
  if (menu) {
    menu.addEventListener('click', function () {
      var on = document.body.classList.toggle('drawer-open');
      menu.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on) setTimeout(updateIndicator, 60);
    });
  }
  document.getElementById('overlay').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });
  window.addEventListener('resize', updateIndicator);

  var drawerTheme = document.querySelector('.drawer-theme');
  if (drawerTheme) {
    drawerTheme.addEventListener('click', function () {
      var r = document.documentElement;
      var next = r.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      r.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }
})();
