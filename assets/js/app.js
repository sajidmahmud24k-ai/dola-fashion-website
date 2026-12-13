/* Dola Fashion v4 — router + shell wiring */
(function () {
  'use strict';
  var ROUTE_NAMES = ['shop', 'product', 'designs', 'custom-dressmaking', 'book', 'bag', 'checkout', 'tracking', 'account', 'blog', 'faq', 'outlet', 'our-story', 'contact', 'privacy', 'delivery-policy', 'collections', 'measure-guide', 'gift-cards', 'search', 'admin', 'staff', 'pos', 'dhaka-home-measurement'];
  var ROUTE_MAP = {
    '': 'home', 'shop': 'shop', 'product': 'product', 'designs': 'designs',
    'custom-dressmaking': 'dressmaking', 'book': 'book', 'bag': 'bag', 'checkout': 'checkout',
    'tracking': 'tracking', 'account': 'account', 'blog': 'blog', 'faq': 'faq', 'outlet': 'outlet',
    'our-story': 'about', 'contact': 'contact', 'privacy': 'privacy', 'delivery-policy': 'delivery',
    'collections': 'collections', 'measure-guide': 'measure-guide', 'gift-cards': 'gift-cards',
    'search': 'search', 'admin': 'admin', 'staff': 'staff', 'pos': 'pos',
    'dhaka-home-measurement': 'measure-guide'
  };

  function computeBase() {
    var parts = location.pathname.split('/').filter(Boolean);
    for (var i = 0; i < parts.length; i++) {
      if (ROUTE_NAMES.indexOf(parts[i]) !== -1) {
        return '/' + parts.slice(0, i).join('/') + (i ? '/' : '');
      }
    }
    return location.pathname.replace(/[^/]*$/, '');
  }
  var BASE = computeBase();
  window.B = function (p) { return BASE + String(p || '').replace(/^\//, ''); };
  window.BASE = BASE;

  function parseRoute() {
    var rel = location.pathname.slice(BASE.length).replace(/^\/|\/$/g, '');
    var seg = rel ? rel.split('/') : [];
    var head = seg[0] || '';
    var view = ROUTE_MAP[head];
    if (view === undefined) return { view: 'notfound', params: {} };
    var params = {};
    if (head === 'product') params.id = seg[1] || '';
    if (head === 'account') params.view = seg[1] || 'overview';
    if (head === 'blog' && seg[1]) { view = 'blogPost'; params.slug = seg[1]; }
    var qs = new URLSearchParams(location.search);
    qs.forEach(function (v, k) { params[k] = v; });
    return { view: view, params: params };
  }

  var app = document.getElementById('app');

  function render() {
    var r = parseRoute();
    var viewFn = (window.VIEWS || {})[r.view] || (window.VIEWS || {}).notfound;
    if (!viewFn) { app.innerHTML = '<main class="page"><p>Loading…</p></main>'; return; }
    try {
      app.innerHTML = viewFn(r.params);
    } catch (e) {
      app.innerHTML = '<main class="page"><h1>Something went wrong</h1><p>Please reload the page.</p></main>';
      if (window.console) console.error(e);
    }
    var after = (window.AFTER || {})[r.view];
    if (after) { try { after(r.params); } catch (e2) { if (window.console) console.error(e2); } }
    if (window.ANIM) window.ANIM.init(app);
    document.title = titleFor(r);
    updateCounts();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  function titleFor(r) {
    var base = 'Dola Fashion';
    var names = { home: base + ' — Custom Tailoring & Ready Outfits', shop: 'Shop — ' + base, product: 'Product — ' + base, designs: 'Designs — ' + base, dressmaking: 'Custom Dressmaking — ' + base, book: 'Book a Fitting — ' + base, bag: 'Your Bag — ' + base, checkout: 'Checkout — ' + base, tracking: 'Track Order — ' + base, account: 'Account — ' + base, blog: 'Blog — ' + base, blogPost: 'Blog — ' + base, faq: 'FAQ — ' + base, outlet: 'Outlet — ' + base, about: 'Our Story — ' + base, contact: 'Contact — ' + base, privacy: 'Privacy — ' + base, delivery: 'Delivery Policy — ' + base, collections: 'Collections — ' + base, 'measure-guide': 'Measurement Guide — ' + base, 'gift-cards': 'Gift Cards — ' + base, search: 'Search — ' + base, admin: 'Admin (Demo) — ' + base, staff: 'Staff (Demo) — ' + base, pos: 'POS (Demo) — ' + base, notfound: 'Not Found — ' + base };
    return names[r.view] || base;
  }

  function updateCounts() {
    if (!window.state) return;
    var bagN = window.state.bag.reduce(function (s, i) { return s + i.qty; }, 0);
    var bc = document.getElementById('bagCount');
    var wc = document.getElementById('wishCount');
    if (bc) { bc.textContent = bagN; bc.hidden = bagN === 0; }
    if (wc) { wc.textContent = window.state.wishlist.length; wc.hidden = window.state.wishlist.length === 0; }
    var pill = document.getElementById('bagPill');
    if (pill && window.bagTotals) {
      var t = window.bagTotals();
      pill.hidden = bagN === 0;
      var pt = document.getElementById('bagPillTotal');
      if (pt) pt.textContent = window.fmtBDT ? window.fmtBDT(t.total) : '';
    }
  }
  window.updateCounts = updateCounts;
  window.renderApp = render;

  function navigate(url) {
    var c = document.getElementById('curtainTransition');
    if (c && window.ANIM && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      c.classList.add('on');
      setTimeout(function () { history.pushState({}, '', url); render(); c.classList.remove('on'); }, 260);
    } else {
      history.pushState({}, '', url); render();
    }
  }
  window.navigate = navigate;

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:)/.test(href)) return;
    if (a.target === '_blank') return;
    ev.preventDefault();
    navigate(a.href);
  });
  window.addEventListener('popstate', render);

  function wireShell() {
    var burger = document.getElementById('navBurger');
    var links = document.getElementById('navLinks');
    if (burger && links) {
      burger.addEventListener('click', function () {
        var open = links.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      links.addEventListener('click', function () { links.classList.remove('open'); });
    }
    var sb = document.getElementById('searchBtn');
    var sp = document.getElementById('searchPanel');
    if (sb && sp) sb.addEventListener('click', function () {
      sp.hidden = !sp.hidden;
      if (!sp.hidden) { var i = document.getElementById('searchInput'); if (i) i.focus(); }
    });
    var sf = document.getElementById('searchForm');
    if (sf) sf.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var q = document.getElementById('searchInput').value.trim().slice(0, 60);
      navigate(B('search/') + (q ? '?q=' + encodeURIComponent(q) : ''));
    });
    var sel = document.getElementById('roleSelect');
    if (sel && window.DOLA && window.DOLA.ROLES) {
      sel.innerHTML = window.DOLA.ROLES.map(function (r) {
        return '<option value="' + window.esc(r.id) + '">' + window.esc(r.label) + '</option>';
      }).join('');
      sel.value = window.state.role;
      sel.addEventListener('change', function () {
        window.state.role = sel.value;
        window.saveState();
        var role = window.DOLA.ROLES.filter(function (r) { return r.id === sel.value; })[0];
        var note = document.getElementById('roleNote');
        if (note) note.textContent = 'Demo view — not real access control.';
        if (role) navigate(B(role.home));
      });
    }
    var header = document.getElementById('siteHeader');
    var lastY = 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 24);
      lastY = y;
    }, { passive: true });
  }

  function boot() {
    wireShell();
    if (window.renderFooter) window.renderFooter();
    render();
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register(B('sw.js')).catch(function () {});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
