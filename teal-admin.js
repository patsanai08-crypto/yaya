/* Teal Admin — small helpers: theme toggle, sidebar collapse/drawer, toasts, ⌘K focus.
   Load at the end of <body> (or with defer). No dependencies. */
(function () {
  var KEY = 'ta-theme';
  var root = document.documentElement;

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-bs-theme', theme); // Bootstrap 5.3 follows too
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
  }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function initial() {
    return stored() || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  apply(initial());

  var TA = window.TealAdmin = {
    setTheme: function (t) { apply(t); try { localStorage.setItem(KEY, t); } catch (e) {} },
    toggleTheme: function () { TA.setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); },
    toggleSidebar: function () {
      var app = document.querySelector('.ta-app'); if (!app) return;
      if (window.matchMedia('(max-width: 960px)').matches) app.classList.toggle('is-nav-open');
      else { app.classList.toggle('is-collapsed'); app.querySelector('.ta-sidebar') && app.querySelector('.ta-sidebar').classList.toggle('is-collapsed'); }
    },
    /** TealAdmin.toast({ title, text, tone: 'success'|'danger'|undefined, icon: 'lucide-name', timeout }) */
    toast: function (o) {
      o = o || {};
      var box = document.querySelector('.ta-toasts');
      if (!box) { box = document.createElement('div'); box.className = 'ta-toasts'; document.body.appendChild(box); }
      var el = document.createElement('div');
      el.className = 'ta-toast' + (o.tone ? ' ta-toast--' + o.tone : '');
      el.setAttribute('role', o.tone === 'danger' ? 'alert' : 'status');
      var icon = document.createElement('div'); icon.className = 'ta-toast__icon';
      icon.innerHTML = '<i data-lucide="' + (o.icon || (o.tone === 'success' ? 'check' : o.tone === 'danger' ? 'circle-x' : 'bell')) + '"></i>';
      var body = document.createElement('div'); body.className = 'ta-toast__body';
      var t = document.createElement('div'); t.className = 'ta-toast__title'; t.textContent = o.title || '';
      body.appendChild(t);
      if (o.text) { var p = document.createElement('div'); p.className = 'ta-toast__text'; p.textContent = o.text; body.appendChild(p); }
      var close = document.createElement('button');
      close.className = 'ta-btn ta-btn--ghost ta-btn--icon ta-btn--sm'; close.setAttribute('aria-label', 'ปิด');
      close.innerHTML = '<i data-lucide="x"></i>';
      close.onclick = function () { el.remove(); };
      el.append(icon, body, close); box.appendChild(el);
      if (window.lucide) window.lucide.createIcons();
      var ms = o.timeout != null ? o.timeout : (o.tone === 'danger' ? 0 : 5000);
      if (ms) setTimeout(function () { el.remove(); }, ms);
      return el;
    }
  };

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-theme-toggle]')) TA.toggleTheme();
    if (e.target.closest('[data-sidebar-toggle], .ta-sidebar__collapse')) TA.toggleSidebar();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      var s = document.querySelector('.ta-topbar .ta-search input');
      if (s) { e.preventDefault(); s.focus(); }
    }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { window.lucide && window.lucide.createIcons(); });
  else window.lucide && window.lucide.createIcons();
})();
