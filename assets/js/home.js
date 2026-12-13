/* Dola Fashion v4 — homepage (route 'home').
   Renders into #app via window.VIEWS.home(); wiring in window.AFTER.home().
   Uses coordinator data (window.DOLA) + core helpers when present;
   falls back to exact v3 demo values so the page never renders empty.
   All interpolated data passes through esc(). No inline style attributes
   in markup — dynamic values are set via el.style in JS. */
(function () {
  'use strict';

  /* ---------- helpers (core.js wins when present) ---------- */
  function esc(s) {
    if (typeof window.esc === 'function') return window.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtBDT(n) {
    if (typeof window.fmtBDT === 'function') return window.fmtBDT(n);
    return '\u09f3' + Math.round(Number(n) || 0).toLocaleString('en-IN');
  }
  function B(p) { return typeof window.B === 'function' ? window.B(p) : p; }
  function toast(t, m) {
    if (typeof window.toast === 'function') return window.toast(t, m);
    var stack = document.querySelector('.toast-stack');
    if (!stack) { stack = document.createElement('div'); stack.className = 'toast-stack'; document.body.appendChild(stack); }
    var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
    el.innerHTML = '<span class="t-check"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg></span><div><b></b><p></p></div><span class="t-bar"></span>';
    el.querySelector('b').textContent = t; el.querySelector('p').textContent = m || '';
    stack.appendChild(el);
    setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 400); }, 3600);
  }
  function odometer(el, v) {
    if (typeof window.odometer === 'function') return window.odometer(el, v);
    if (window.ANIM && window.ANIM.odometer) return window.ANIM.odometer(el, v, fmtBDT);
    el.textContent = fmtBDT(v);
  }
  var REDUCED = !!(window.ANIM && window.ANIM.reduced);
  var LOWDATA = !!(window.ANIM && window.ANIM.lowData);

  /* ---------- data (DOLA first, exact v3 fallback) ---------- */
  var FB = {
    PRODUCTS: [
      { id: 'noor', name: 'Noor Jacquard Three Piece', category: 'Three Piece', collection: 'Premium', price: 3850, discount: 10, fabric: 'Jacquard cotton with chiffon dupatta', img: 'look-1', stock: { S: 6, M: 9, L: 7, XL: 3 } },
      { id: 'meher', name: 'Meher Embroidered Cotton Three Piece', category: 'Three Piece', collection: 'Eid', price: 3250, discount: 0, fabric: 'Combed cotton with thread embroidery', img: 'look-2', stock: { S: 5, M: 8, L: 6, XL: 4 } },
      { id: 'shanti', name: 'Shanti Block-Print Three Piece', category: 'Three Piece', collection: 'Pohela Boishakh', price: 2450, discount: 15, fabric: 'Hand block-printed voile', img: 'look-3', stock: { S: 7, M: 10, L: 5, XL: 2 } },
      { id: 'rupa', name: 'Rupa Linen Co-ord Set', category: 'Two Piece', collection: 'Everyday', price: 2950, discount: 0, fabric: 'Washed linen blend', img: 'look-4', stock: { S: 4, M: 7, L: 6, XL: 3 } },
      { id: 'popcorn', name: 'Premium Popcorn Fabric Two-Piece', category: 'Two Piece', collection: 'Everyday', price: 850, discount: 0, fabric: 'Stretch popcorn knit', img: 'look-5', stock: { S: 9, M: 12, L: 8, XL: 5 } },
      { id: 'mishti', name: 'Mishti Rose Cotton Kurti', category: 'Kurti', collection: 'Everyday', price: 1450, discount: 10, fabric: 'Soft cotton lawn', img: 'look-3', stock: { S: 8, M: 11, L: 7, XL: 4 } },
      { id: 'tanvi', name: 'Tanvi Floral Kurti', category: 'Kurti', collection: 'Everyday', price: 1350, discount: 0, fabric: 'Printed viscose', img: 'look-4', stock: { S: 6, M: 9, L: 5, XL: 0 } },
      { id: 'shimul', name: 'Shimul Chikankari Kurti', category: 'Kurti', collection: 'Eid', price: 1950, discount: 0, fabric: 'Cotton mul with chikankari work', img: 'look-2', stock: { S: 5, M: 8, L: 6, XL: 3 } },
      { id: 'aisha', name: 'Aisha Pintuck Kurti', category: 'Kurti', collection: 'Office', price: 1250, discount: 20, fabric: 'Pintucked cotton', img: 'look-5', stock: { S: 7, M: 10, L: 6, XL: 2 } },
      { id: 'selene', name: 'Selene Midi Dress', category: 'Dresses', collection: 'Everyday', price: 2650, discount: 0, fabric: 'Crepe with soft lining', img: 'look-1', stock: { S: 4, M: 6, L: 5, XL: 3 } },
      { id: 'aurora', name: 'Aurora Evening Dress', category: 'Dresses', collection: 'Premium', price: 4850, discount: 15, fabric: 'Satin-back georgette', img: 'look-2', stock: { S: 3, M: 5, L: 4, XL: 2 } },
      { id: 'cleo', name: 'Cleo Shirt Dress', category: 'Dresses', collection: 'Office', price: 2250, discount: 0, fabric: 'Poplin cotton', img: 'look-4', stock: { S: 6, M: 8, L: 5, XL: 3 } },
      { id: 'mira', name: 'Mira A-Line Dress', category: 'Dresses', collection: 'Everyday', price: 1990, discount: 10, fabric: 'Printed rayon', img: 'look-3', stock: { S: 5, M: 7, L: 6, XL: 2 } },
      { id: 'maharani', name: 'Maharani Katan Gown', category: 'Bridal', collection: 'Premium', price: 12500, discount: 0, fabric: 'Handwoven katan silk', img: 'bridal-1', stock: { S: 2, M: 3, L: 2, XL: 1 } },
      { id: 'aranya', name: 'Aranya Jamdani Gown', category: 'Bridal', collection: 'Premium', price: 14800, discount: 5, fabric: 'Dhakai jamdani with lining', img: 'bridal-2', stock: { S: 2, M: 3, L: 2, XL: 1 } },
      { id: 'pushpa', name: 'Pushpa Organza Gown', category: 'Bridal', collection: 'Eid', price: 8900, discount: 10, fabric: 'Silk organza, layered', img: 'bridal-3', stock: { S: 3, M: 4, L: 3, XL: 2 } },
      { id: 'winter', name: 'Hemanta Winter Overcoat', category: 'Accessories', collection: 'Winter', price: 3650, discount: 0, fabric: 'Wool-blend felt', img: 'look-5', stock: { S: 4, M: 6, L: 5, XL: 3 } },
      { id: 'tote', name: 'Sondha Structured Bag', category: 'Accessories', collection: 'Everyday', price: 1650, discount: 10, fabric: 'Vegan leather', img: 'look-1', stock: { S: 9, M: 9, L: 9, XL: 9 } },
      { id: 'hijab', name: 'Everyday Instant Hijab', category: 'Accessories', collection: 'Everyday', price: 450, discount: 0, fabric: 'Breathable jersey', img: 'look-3', stock: { S: 12, M: 12, L: 12, XL: 12 } }
    ],
    DESIGNS: [
      { id: 'DL-DSN-101', name: 'Anarkali Court Set', category: 'Three Piece', fabric: 'Silk Jacquard', price: 3900, img: 'look-1' },
      { id: 'DL-DSN-102', name: 'Straight-Cut Office Set', category: 'Three Piece', fabric: 'Linen', price: 2100, img: 'look-4' },
      { id: 'DL-DSN-103', name: 'Boishakh Block Set', category: 'Three Piece', fabric: 'Cotton Lawn', price: 1850, img: 'look-3' },
      { id: 'DL-DSN-104', name: 'Garden Yoke Kurti', category: 'Kurti', fabric: 'Cotton Lawn', price: 1150, img: 'look-5' },
      { id: 'DL-DSN-105', name: 'Chikan Panel Kurti', category: 'Kurti', fabric: 'Cotton Lawn', price: 1650, img: 'look-2' },
      { id: 'DL-DSN-106', name: 'Pintuck Day Kurti', category: 'Kurti', fabric: 'Linen', price: 1250, img: 'look-4' },
      { id: 'DL-DSN-107', name: 'Bias-Cut Midi', category: 'Dress', fabric: 'Georgette', price: 2800, img: 'look-1' },
      { id: 'DL-DSN-108', name: 'Tiered Day Dress', category: 'Dress', fabric: 'Cotton Lawn', price: 1900, img: 'look-3' },
      { id: 'DL-DSN-109', name: 'Evening Column Dress', category: 'Dress', fabric: 'Silk Jacquard', price: 4200, img: 'look-2' },
      { id: 'DL-DSN-110', name: 'Katan Bridal Gown', category: 'Bridal', fabric: 'Katan', price: 9500, img: 'bridal-4' },
      { id: 'DL-DSN-111', name: 'Jamdani Reception Gown', category: 'Bridal', fabric: 'Jamdani', price: 11800, img: 'bridal-5' },
      { id: 'DL-DSN-112', name: 'Organza Bloom Gown', category: 'Other Custom Outfit', fabric: 'Organza', price: 6400, img: 'bridal-3' }
    ],
    FABRICS: [
      { name: 'Jamdani', price: 4600, img: 'fabric-jamdani', note: 'Dhakai handloom heritage weave', model: 'look-2' },
      { name: 'Silk Jacquard', price: 2400, img: 'fabric-silk', note: 'Rich woven pattern, festive shine', model: 'look-1' },
      { name: 'Cotton Lawn', price: 850, img: 'fabric-cotton', note: 'Soft, breathable everyday cotton', model: 'look-3' },
      { name: 'Georgette', price: 1300, img: 'fabric-georgette', note: 'Flowing drape with a soft sheen', model: 'look-4' },
      { name: 'Organza', price: 2100, img: 'fabric-organza', note: 'Light, crisp, delicate shimmer', model: 'look-5' },
      { name: 'Muslin', price: 3200, img: 'fabric-muslin', note: 'Feather-light Dhaka muslin', model: 'look-2' },
      { name: 'Katan', price: 3800, img: 'fabric-silk', note: 'Handwoven silk for celebrations', model: 'bridal-1' },
      { name: 'My own fabric', price: 0, img: 'fabric-cotton', note: 'We collect it at your visit', model: 'look-3' }
    ],
    STITCHING: { Kurti: 500, 'Three Piece': 900, Dress: 1200, Bridal: 2200, 'Other Custom Outfit': 2200 },
    NECKLINES: [{ name: 'Round', add: 0 }, { name: 'V-neck', add: 0 }, { name: 'Boat', add: 0 }, { name: 'Band collar', add: 100 }],
    SLEEVES: [{ name: 'Full', add: 150 }, { name: 'Three-quarter', add: 0 }, { name: 'Half', add: 0 }, { name: 'Sleeveless', add: -100 }],
    LENGTHS: [{ name: 'Hip length', add: 0 }, { name: 'Knee length', add: 0 }, { name: 'Calf length', add: 100 }, { name: 'Floor length', add: 200 }],
    SIZES: ['S', 'M', 'L', 'XL'],
    LOOKS: [
      { name: 'Festive Noor look', img: 'look-1', items: [{ pid: 'noor', x: 50, y: 36 }, { pid: 'hijab', x: 66, y: 52 }, { pid: 'tote', x: 36, y: 70 }] },
      { name: 'Evening Maharani look', img: 'look-2', items: [{ pid: 'maharani', x: 50, y: 38 }, { pid: 'tote', x: 64, y: 66 }] },
      { name: 'Everyday Mishti look', img: 'look-3', items: [{ pid: 'mishti', x: 50, y: 36 }, { pid: 'hijab', x: 62, y: 50 }, { pid: 'tote', x: 35, y: 72 }] },
      { name: 'Office Rupa look', img: 'look-4', items: [{ pid: 'rupa', x: 50, y: 38 }, { pid: 'tote', x: 63, y: 68 }] },
      { name: 'Eid Shimul look', img: 'look-5', items: [{ pid: 'shimul', x: 50, y: 36 }, { pid: 'hijab', x: 64, y: 52 }, { pid: 'tote', x: 37, y: 70 }] }
    ]
  };
  var D = window.DOLA || {};
  var PRODUCTS = (D.PRODUCTS && D.PRODUCTS.length) ? D.PRODUCTS : FB.PRODUCTS;
  var DESIGNS = (D.DESIGNS && D.DESIGNS.length) ? D.DESIGNS : FB.DESIGNS;
  var FABRICS = (D.FABRICS && D.FABRICS.length) ? D.FABRICS : FB.FABRICS;
  var LOOKS = (D.LOOKS && D.LOOKS.length) ? D.LOOKS : FB.LOOKS;
  var PARADE = (D.PARADE_LOOK && D.PARADE_LOOK.length) ? D.PARADE_LOOK : LOOKS.map(function (_, i) { return i; });
  var SIZES = D.SIZES || FB.SIZES;
  var OPTS = D.OPTIONS || { neckline: FB.NECKLINES.map(function (o) { return { id: o.name.toLowerCase().replace(/[^a-z]+/g, '-'), name: o.name, price: o.add }; }), sleeve: FB.SLEEVES.map(function (o) { return { id: o.name.toLowerCase().replace(/[^a-z]+/g, '-'), name: o.name, price: o.add }; }), length: FB.LENGTHS.map(function (o) { return { id: o.name.toLowerCase().replace(/[^a-z]+/g, '-'), name: o.name, price: o.add }; }) };
  var FAB_MODEL = { jamdani: 'look-2', 'silk-jacquard': 'look-1', 'cotton-lawn': 'look-3', georgette: 'look-4', organza: 'look-5', linen: 'look-4', katan: 'bridal-1', 'own-fabric': 'look-3' };
  var PID_IMG = { noor: 'look-1', meher: 'look-2', shanti: 'look-3', rupa: 'look-4', popcorn: 'look-5', mishti: 'look-3', tanvi: 'look-4', shimul: 'look-2', aisha: 'look-5', selene: 'look-1', aurora: 'look-2', cleo: 'look-4', mira: 'look-3', maharani: 'bridal-1', aranya: 'bridal-2', pushpa: 'bridal-3', winter: 'look-5', tote: 'look-1', hijab: 'look-3' };
  function pidImg(p) { return PID_IMG[p.id] || 'look-1'; }
  function rackMatch(p, c) {
    if (c === 'All') return true;
    if (c === 'Two Piece') return /two-piece/i.test(p.name);
    if (c === 'Bridal') return p.category === 'Custom Outfits' || p.category === 'Bridal';
    return p.category === c;
  }
  function fabImg(f) { return String(f.img || 'fabric-cotton.jpg').replace(/\.(jpe?g|webp|png)$/i, ''); }
  function fabPrice(f) { return f.pricePerYard != null ? f.pricePerYard : (f.price || 0); }
  function designFabric(d) { var f = FABRICS.find(function (x) { return x.id === d.defaultFabricId; }) || FABRICS.find(function (x) { return x.name === d.fabric; }); return f || FABRICS[0]; }
  function designBase(d) { return d.v3BasePrice != null ? d.v3BasePrice : (d.price || 0); }
  function designPrice(d) { if (typeof window.designCardPrice === 'function') { try { return window.designCardPrice(d.id); } catch (e) {} } return outfitMathLocal({ designId: d.id, fabricId: designFabric(d).id, options: {} }).outfit; }

  function productOf(id) { return PRODUCTS.find(function (p) { return p.id === id; }) || PRODUCTS[0]; }
  function designOf(id) { return DESIGNS.find(function (d) { return d.id === id; }) || DESIGNS[0]; }
  function fabricOf(name) { return FABRICS.find(function (f) { return f.name === name; }) || FABRICS[0]; }
  function salePrice(p) { if (typeof window.salePrice === 'function') { try { return window.salePrice(p); } catch (e) {} } return p.salePrice != null ? p.salePrice : Math.round((p.price || 0) * (1 - (p.discount || 0) / 100)); }
  function outfitMathLocal(sel) {
    if (typeof window.outfitMath === 'function' && window.DOLA) {
      try {
        var r = window.outfitMath(sel);
        if (r && typeof r.total === 'number') return { outfit: r.unitTotal != null ? r.unitTotal : r.total, total: r.total, stitching: r.stitching, fabricCost: r.fabricCost, optionsCost: r.optionsCost, design: r.design, fabric: r.fabric };
      } catch (e) { /* local fallback below */ }
    }
    var d = sel.designId ? designOf(sel.designId) : null;
    var f = FABRICS.find(function (x) { return x.id === sel.fabricId; }) || (d ? designFabric(d) : FABRICS[0]);
    var pick = function (list, id) { var o = (list || []).find(function (x) { return x.id === id; }); return o ? o.price : 0; };
    var opts = sel.options || {};
    var adj = pick(OPTS.neckline, opts.neckline) + pick(OPTS.sleeve, opts.sleeve) + pick(OPTS.length, opts.length);
    if (d) {
      var stitching = (D.STITCHING || FB.STITCHING)[d.stitchingKey || d.category];
      if (stitching == null) stitching = 2200;
      var defF = designFabric(d);
      var premium = designBase(d) - stitching - fabPrice(defF);
      return { outfit: stitching + fabPrice(f) + premium + adj, total: stitching + fabPrice(f) + premium + adj, stitching: stitching, fabricCost: fabPrice(f), optionsCost: adj, design: d, fabric: f };
    }
    var st = (D.STITCHING || FB.STITCHING)[sel.category];
    if (st == null) st = 900;
    return { outfit: st + fabPrice(f) + adj, total: st + fabPrice(f) + adj, stitching: st, fabricCost: fabPrice(f), optionsCost: adj, design: null, fabric: f };
  }
  function lookTotals(look) {
    if (typeof window.lookTotals === 'function' && look.id) {
      try {
        var r = window.lookTotals(look.id);
        if (r) return { items: r.items.map(function (x) { return { pid: x.pid, x: x.x, y: x.y, p: x.product || productOf(x.pid), price: x.price }; }), sum: r.sum, save: r.save, total: r.total };
      } catch (e) { /* fallback */ }
    }
    var items = (look.items || []).map(function (it) {
      var p = productOf(it.pid);
      return { pid: it.pid, x: it.x, y: it.y, p: p, price: salePrice(p) };
    });
    var sum = items.reduce(function (a, x) { return a + x.price; }, 0);
    var save = items.length > 1 ? Math.round(sum * 0.05) : 0;
    return { items: items, sum: sum, save: save, total: sum - save };
  }
  /* ---------- bag / wishlist state (core owns state) ---------- */
  function getState() {
    if (typeof window.getState === 'function') return window.getState();
    return window.state || { bag: [], wishlist: [] };
  }
  function bagCount() {
    if (typeof window.bagCount === 'function') { try { return window.bagCount(); } catch (e) {} }
    return getState().bag.reduce(function (a, l) { return a + (l.qty || 1); }, 0);
  }
  function syncBagUI(pop) {
    if (typeof window.updateCounts === 'function') { try { window.updateCounts(); } catch (e) {} }
    document.querySelectorAll('.cart-pill .cp-n').forEach(function (el) { el.textContent = bagCount(); });
    var bc = document.getElementById('bagCount');
    if (bc && pop) { bc.classList.remove('pop'); void bc.offsetWidth; bc.classList.add('pop'); }
    var pill = document.getElementById('bagPill');
    if (pill && pop && !pill.hidden) { pill.classList.remove('shake'); void pill.offsetWidth; pill.classList.add('shake'); }
  }
  function flyToBag(fromEl, done) {
    if (typeof window.flyToBag === 'function') {
      try { window.flyToBag(fromEl); if (done) setTimeout(done, 640); return; } catch (e) { /* local fallback */ }
    }
    var target = document.getElementById('bagPill') || document.querySelector('a[href$="/bag/"]');
    if (!fromEl || !target || REDUCED) { if (done) done(); return; }
    var a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
    var dot = document.createElement('span'); dot.className = 'fly-dot';
    dot.style.left = (a.left + a.width / 2 - 10) + 'px'; dot.style.top = (a.top + a.height / 2 - 10) + 'px';
    document.body.appendChild(dot);
    var dx = (b.left + b.width / 2) - (a.left + a.width / 2);
    var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
    var t0 = null;
    (function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / 750);
      var e = 1 - Math.pow(1 - p, 3);
      var arc = Math.sin(p * Math.PI) * -90; /* Moving in arcs */
      dot.style.transform = 'translate(' + (dx * e) + 'px,' + (dy * e + arc) + 'px) scale(' + (1 - p * 0.55) + ')';
      dot.style.opacity = String(1 - p * 0.25);
      if (p < 1) requestAnimationFrame(step);
      else { dot.remove(); if (done) done(); }
    })(performance.now());
  }
  function addLine(line, fromEl, label, priceLabel, quiet) {
    if (typeof window.addToBag === 'function') { try { window.addToBag(line); } catch (e) { /* core guards invalid lines */ } }
    flyToBag(fromEl, function () { syncBagUI(true); });
    syncBagUI(false);
    if (!quiet) toast('Added to bag', label + (priceLabel ? ' \u00b7 ' + priceLabel : ''));
  }
  function addProduct(pid, size, fromEl, quiet) {
    var p = productOf(pid);
    addLine({ pid: pid, size: size || 'M', qty: 1 }, fromEl, p.name, fmtBDT(salePrice(p)), quiet);
  }
  function addDesign(designId, fabricId, options, fromEl, quiet) {
    var d = designOf(designId);
    var o = outfitMathLocal({ designId: designId, fabricId: fabricId, options: options || {} });
    addLine({ designId: designId, fabricId: fabricId || designFabric(d).id, options: options || {}, size: 'M', qty: 1 }, fromEl, d.name, fmtBDT(o.outfit), quiet);
    return o;
  }
  function toggleWish(pid, btn) {
    var nowOn;
    if (typeof window.toggleWishlist === 'function') { try { nowOn = window.toggleWishlist(pid); } catch (e) { nowOn = getState().wishlist.indexOf(pid) >= 0; } }
    else nowOn = getState().wishlist.indexOf(pid) >= 0;
    toast(nowOn ? 'Saved to wishlist' : 'Removed from wishlist', productOf(pid).name);
    syncBagUI(false);
    document.querySelectorAll('[data-act="wish"][data-id="' + pid + '"]').forEach(function (b) {
      b.classList.toggle('is-on', nowOn);
      b.classList.remove('heart-pop'); void b.offsetWidth; b.classList.add('heart-pop');
    });
  }
  function heartSVG() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.5 5 8 5c1.6 0 3.1.8 4 2.1C12.9 5.8 14.4 5 16 5c2.5 0 4.5 2 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'; }
  function pic(name, alt, w, h, cls, eager) {
    var base = B('assets/img/' + name);
    return '<span class="imgbox' + (cls ? ' ' + cls : '') + '"><picture>' +
      '<source srcset="' + esc(base) + '.webp" type="image/webp">' +
      '<img src="' + esc(base) + '.jpg" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '" ' +
      (eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"') + '></picture>' +
      '<span class="demo-tag">Demo image</span></span>';
  }
  function picPng(name, alt, w, h) {
    return '<img src="' + esc(B('assets/img/' + name)) + '.png" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '" loading="lazy" decoding="async">';
  }
  function priceHTML(p) {
    var s = salePrice(p);
    if (p.discount) return '<span class="price"><s>' + fmtBDT(p.price) + '</s>' + fmtBDT(s) + '</span> <span class="save-note">Save ' + p.discount + '%</span>';
    return '<span class="price">' + fmtBDT(s) + '</span>';
  }
  function head(eyebrow, titleHTML, lead, center) {
    return '<div class="sec-head' + (center ? ' center' : '') + ' rv"><span class="eyebrow' + (center ? ' center' : '') + '">' + esc(eyebrow) + '</span>' +
      '<h2 class="h-display h-1" data-split>' + titleHTML + '</h2>' +
      (lead ? '<p class="lead">' + esc(lead) + '</p>' : '') + '</div>';
  }

  /* ================= VIEWS ================= */
  window.VIEWS = window.VIEWS || {};
  window.AFTER = window.AFTER || {};

  window.VIEWS.home = function () {
    var tickerWords = ['Home measurement by female staff', 'Three piece', 'Two piece', 'Kurti', 'Bridal', 'Jamdani & Katan', 'Cash on delivery', 'Jamuna Future Park outlet'];
    var ticker = tickerWords.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('');

    /* --- a. HERO --- */
    var hero =
      '<section class="hero" id="hero" aria-label="Dola Fashion introduction">' +
      '<div class="hero-media"><span class="imgbox">' +
        '<img src="' + esc(B('assets/img/hero-poster.jpg')) + '" alt="Dola Fashion tailor atelier with garment racks" width="1600" height="900" fetchpriority="high" decoding="async">' +
        '<video id="hero-video" muted loop playsinline autoplay preload="none" poster="' + esc(B('assets/img/hero-poster.jpg')) + '" aria-hidden="true">' +
          '<source src="' + esc(B('assets/img/hero.webm')) + '" type="video/webm">' +
          '<source src="' + esc(B('assets/img/hero.mp4')) + '" type="video/mp4">' +
        '</video>' +
      '</span></div>' +
      '<div class="hero-shade"></div><canvas class="hero-dust" aria-hidden="true"></canvas>' +
      '<div class="curtain l" aria-hidden="true"></div><div class="curtain r" aria-hidden="true"></div>' +
      '<span class="demo-tag">Demo imagery</span>' +
      '<div class="hero-in"><div class="hero-copy">' +
        '<span class="eyebrow rv">Dhaka \u00b7 Made to measure</span>' +
        '<h1 class="h-display h-hero rv" data-split>Stitched for your <span class="accent">finest</span> days.</h1>' +
        '<p class="lead rv">Three-piece, two-piece, kurti and bridal outfits \u2014 measured at your home by our female staff, then cut and sewn in Dhaka to your exact fit.</p>' +
        '<div class="hero-ctas rv">' +
          '<a class="btn btn-gold" href="' + esc(B('book/')) + '" data-nav>Book a Fitting <span class="arr">\u2192</span></a>' +
          '<a class="btn btn-ghost on-dark" href="#rack">Shop the Rack</a>' +
        '</div>' +
        '<div class="hero-stats rv">' +
          '<div><b><span data-count="8">8</span></b><span>Dhaka home areas</span></div>' +
          '<div><b><span data-count="7">7</span>-point</b><span>Quality check</span></div>' +
          '<div><b>7\u201314</b><span>Working days, custom</span></div>' +
          '<div><b>' + fmtBDT(500) + '+</b><span>Stitching from</span></div>' +
        '</div>' +
      '</div></div>' +
      '<div class="scroll-cue" aria-hidden="true"><span>Scroll</span><span class="line"></span></div>' +
      '<div class="ticker" aria-hidden="true"><div class="ticker-track">' + ticker + '</div></div>' +
      '</section>';

    /* --- b. STORY --- */
    var chapters = [
      { n: '01', t: 'Measurement', img: 'story-measure', p: 'A verified female staff member visits your home in 8 Dhaka areas \u2014 or measure free at our Jamuna Future Park outlet. Every inch is written down, never guessed.' },
      { n: '02', t: 'Cutting', img: 'story-cut', p: 'Your fabric is laid, marked and cut by hand against your measurement card, with the grain checked twice before the scissors move.' },
      { n: '03', t: 'Stitching', img: 'story-stitch', p: 'Seams are sewn, pressed and checked as they go \u2014 neckline, sleeve and length exactly as you chose them in the builder.' },
      { n: '04', t: 'Finishing', img: 'story-finish', p: 'A 7-point quality check, final press and careful packing. Your outfit arrives ready to wear, fitted like it was always yours.' }
    ];
    var story =
      '<section class="section section--white" id="story" data-thread-zone>' +
      '<div class="ghost-word" aria-hidden="true">Atelier</div>' +
      '<div class="wrap">' + head('How it is made', 'From tape to <span class="accent">first wearing</span>.', 'Four careful chapters between your measurement and the day you wear it.') +
      '<div class="story-grid">' +
        '<div class="story-stage"><div class="arch-frame story-frame" id="story-frame">' +
          chapters.map(function (c, i) { return '<span class="imgbox' + (i === 0 ? ' on' : '') + '" data-ch="' + i + '"><picture><source srcset="' + esc(B('assets/img/' + c.img)) + '.webp" type="image/webp"><img src="' + esc(B('assets/img/' + c.img)) + '.jpg" alt="' + esc(c.t) + ' at Dola Fashion" width="800" height="1000" loading="lazy" decoding="async"></picture><span class="demo-tag">Demo image</span></span>'; }).join('') +
          '<span class="story-num" id="story-num">01</span>' +
        '</div>' +
        '<div class="story-life rv">' + pic('lifestyle-seated', 'Women in festive Dola outfits, seated', 1200, 750) + '</div></div>' +
        '<div><svg class="story-thread" viewBox="0 0 60 900" preserveAspectRatio="none" aria-hidden="true"><path d="M30 0 C 55 150, 5 300, 30 450 C 55 600, 5 750, 30 900"/><path class="draw" d="M30 0 C 55 150, 5 300, 30 450 C 55 600, 5 750, 30 900"/></svg>' +
        chapters.map(function (c, i) {
          return '<article class="chapter' + (i === 0 ? ' on' : '') + '" data-act="chapter" data-i="' + i + '" tabindex="0" role="button" aria-label="Chapter ' + c.n + ' ' + esc(c.t) + '">' +
            '<span class="ch-n">' + c.n + '</span><h3>' + esc(c.t) + '</h3><p>' + esc(c.p) + '</p><div class="ch-bar"><i></i></div></article>';
        }).join('') +
        '<p class="mt-22"><a class="btn btn-dark" href="' + esc(B('book/')) + '" data-nav>Start with a measurement <span class="arr">\u2192</span></a></p>' +
        '</div>' +
      '</div></div></section>';

    /* --- c. SIX MOODS --- */
    var moods = [
      { n: 'Eid', img: 'mood-eid', p: 'Festive three pieces & gowns', q: 'Eid' },
      { n: 'Boishakh', img: 'mood-boishakh', p: 'Block prints & fresh cottons', q: 'Pohela Boishakh' },
      { n: 'Wedding', img: 'mood-wedding', p: 'Katan, jamdani & organza', q: 'Bridal' },
      { n: 'Festival', img: 'mood-festival', p: 'Colour for every celebration', q: 'Premium' },
      { n: 'Office', img: 'mood-office', p: 'Clean cuts for workdays', q: 'Office' },
      { n: 'Everyday', img: 'mood-everyday', p: 'Soft cottons, easy fits', q: 'Everyday' }
    ];
    var moodsHTML =
      '<section class="section" id="moods"><div class="wrap">' +
      head('Collections', 'Six moods, one <span class="accent">measure</span>.', 'Pick the day you are dressing for \u2014 we will fit the outfit to you.', true) +
      '<div class="moods-grid">' + moods.map(function (m, i) {
        return '<a class="mood-card rv" data-act="mood" data-q="' + esc(m.q) + '" href="' + esc(B('shop/?q=' + encodeURIComponent(m.q))) + '" data-nav data-d="' + (i * 0.08) + '">' +
          '<span class="arch-frame">' + pic(m.img, m.n + ' collection outfit', 600, 820) + '</span>' +
          '<h3>' + esc(m.n) + '</h3><p>' + esc(m.p) + '</p><span class="mood-go">Shop ' + esc(m.n) + ' <span class="arr">\u2192</span></span></a>';
      }).join('') + '</div></div></section>';

    /* --- d. TRY THE LOOK --- */
    var lookHTML =
      '<section class="section section--white" id="look"><div class="wrap">' +
      head('Try the Look', 'One look, every <span class="accent">price</span> shown.', 'Drag the parade. Tap a numbered point to see each piece, its price, and the full-look saving.') +
      '<div class="look-wrap">' +
        '<div><div class="parade" id="parade"><div class="parade-track" id="parade-track">' +
          PARADE.map(function (li, i) {
            var lk = LOOKS[li];
            var lt = lookTotals(lk);
            var pts = lt.items.map(function (x) { return [x.x, x.y]; });
            var path = pts.length ? 'M' + pts[0][0] + ' ' + pts[0][1] : '';
            for (var k = 1; k < pts.length; k++) path += ' Q ' + (pts[k - 1][0] + 10) + ' ' + pts[k - 1][1] + ', ' + pts[k][0] + ' ' + pts[k][1];
            return '<article class="parade-card' + (i === 0 ? ' on' : '') + '" data-look="' + li + '" data-pos="' + i + '">' +
              pic('look-' + (i + 1), lk.name, 720, 960, '', i < 2) +
              '<span class="look-name">' + esc(lk.name) + '</span>' +
              (path ? '<svg class="look-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="' + path + '"/></svg>' : '') +
              lt.items.map(function (x, j) {
                return '<button class="hotspot" type="button" data-act="hotspot" data-look="' + li + '" data-pos="' + i + '" data-n="' + j + '" data-x="' + x.x + '" data-y="' + x.y + '" aria-label="' + esc(x.p.name) + ', ' + fmtBDT(x.price) + '">' + (j + 1) + '</button>';
              }).join('') +
            '</article>';
          }).join('') +
        '</div>' +
        '<div class="parade-nav"><button class="icon-btn" type="button" data-act="look-prev" aria-label="Previous look"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
        '<span class="parade-count" id="look-count">1 / ' + PARADE.length + '</span>' +
        '<button class="icon-btn" type="button" data-act="look-next" aria-label="Next look"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>' +
        '<div class="parade-dots" id="look-dots">' + PARADE.map(function (_, i) { return '<i class="' + (i === 0 ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '</div></div>' +
        '<aside class="look-panel" id="look-panel" aria-live="polite"></aside>' +
      '</div></div></section>';
    /* panel filled by AFTER (keeps first paint honest + synced) */
    lookHTML = lookHTML; /* no-op clarity */

    /* --- e. PICK A FABRIC --- */
    var fanFabrics = FABRICS.slice(0, 6);
    var fabricHTML =
      '<section class="section" id="fabric"><div class="wrap">' +
      head('Pick a Fabric', 'Choose your <span class="accent">cloth</span> first.', 'Tap a fabric to see it large. Prices are per yard; your outfit total is stitched from these in the builder below.') +
      '<div class="fab-stage rv" id="fab-stage">' +
        '<div class="fab-giant" id="fab-giant" aria-hidden="true">Jamdani</div>' +
        '<div class="fab-info"><span class="eyebrow">Now showing</span><h3 id="fab-name">Jamdani</h3><p id="fab-note" class="muted0">Dhakai handloom heritage weave</p><p class="price" id="fab-price" class="fab-price-lg">' + fmtBDT(4600) + ' <span class="per-yd">/ yard</span></p></div>' +
        '<div class="fab-model" id="fab-model" data-tilt="5">' + pic('look-2', 'Model in the selected fabric', 720, 960) + '</div>' +
        '<div class="fab-fan" id="fab-fan">' + fanFabrics.map(function (f, i) {
          return '<div class="fab-card' + (f.name === 'Jamdani' ? ' is-on' : '') + '" data-fab="' + i + '" data-rot="' + ((i - 2.5) * 4) + '" role="button" tabindex="0" aria-label="' + esc(f.name) + ', ' + fmtBDT(fabPrice(f)) + ' per yard">' +
            pic(fabImg(f), f.name + ' fabric', 400, 460) +
            '<div class="fc-in"><h4>' + esc(f.name) + '</h4><span class="fc-price">' + (f.price ? fmtBDT(f.price) + ' / yd' : 'Your fabric') + '</span></div>' +
            '<button class="fab-plus" type="button" data-act="fab-add" data-i="' + i + '" aria-label="Add ' + esc(f.name) + ' yard to bag">+</button></div>';
        }).join('') + '</div>' +
        '<div class="fab-sheen" aria-hidden="true"></div>' +
      '</div>' +
      '<p class="center mt-18"><a class="btn btn-ghost" href="' + esc(B('measure-guide/')) + '" data-nav>Order fabric swatches first</a> <a class="btn btn-dark" href="#builder">Build with this fabric</a></p>' +
      '</div></section>';

    /* --- f. THE RACK --- */
    var rackCats = ['All', 'Three Piece', 'Two Piece', 'Kurti', 'Dresses', 'Bridal', 'Accessories'];
    function rackCount(c) { return PRODUCTS.filter(function (p) { return rackMatch(p, c); }).length; }
    var rackHTML =
      '<section class="section section--cream" id="rack"><div class="wrap">' +
      head('The Rack', 'Every piece, on the <span class="accent">rail</span>.', 'Ready pieces on hangers. Tap one to lift it closer \u2014 front, back, sizes and honest availability.') +
      '<div class="rack-filters" id="rack-filters" role="group" aria-label="Filter the rack">' +
        rackCats.map(function (c, i) { return '<button class="chip' + (i === 0 ? ' is-on' : '') + '" type="button" data-act="rack-filter" data-cat="' + esc(c) + '">' + esc(c) + ' <span class="n">' + rackCount(c) + '</span></button>'; }).join('') +
        '<button class="chip" type="button" data-act="rack-sheet-open" class="ml-auto">All filters</button>' +
      '</div>' +
      '<p class="rack-showing-note" id="rack-showing">Showing ' + PRODUCTS.length + ' pieces</p>' +
      '<div class="rack-stage" id="rack-stage"><div class="rail" aria-hidden="true"></div><div class="rack-track" id="rack-track">' +
        PRODUCTS.map(function (p, i) {
          var rackImg = 'rack-' + ((i % 8) + 1);
          return '<article class="garment" data-cat="' + esc(p.category) + '" data-pid="' + esc(p.id) + '">' +
            '<div class="hanger" aria-hidden="true"><svg viewBox="0 0 64 52" fill="none"><path d="M32 4c3 0 5 2 5 4.5 0 3-5 3.6-5 7" stroke="#8f8f8f" stroke-width="2.4" stroke-linecap="round"/><path d="M32 16 6 34c-2 1.4-1 4 1.4 4h49.2c2.4 0 3.4-2.6 1.4-4L32 16z" stroke="#a8a8a8" stroke-width="2.4" stroke-linejoin="round"/></svg></div>' +
            '<button class="g-img" type="button" data-act="rack-open" data-id="' + esc(p.id) + '" aria-label="View ' + esc(p.name) + '">' + picPng(rackImg, p.name + ' on a hanger', 500, 700) + '</button>' +
            (p.discount ? '<span class="g-tag">\u2212' + p.discount + '%</span>' : '') +
            '<div class="g-meta"><h4>' + esc(p.name) + '</h4>' + priceHTML(p) + '</div>' +
          '</article>';
        }).join('') +
      '</div></div>' +
      '<p class="center mt-16"><a class="btn btn-dark" href="' + esc(B('shop/')) + '" data-nav>Open the full shop <span class="arr">\u2192</span></a></p>' +
      '</div>' +
      '<div class="rack-detail" id="rack-detail" role="dialog" aria-modal="true" aria-label="Garment detail"><div class="rd-box" id="rd-box"></div></div>' +
      '<div class="sheet-veil" id="rack-sheet-veil"></div>' +
      '<div class="bottom-sheet" id="rack-sheet" role="dialog" aria-modal="true" aria-label="Rack filters"><div class="grab"></div>' +
        '<h3 class="h-display h-3 mt0">Filter the rack</h3>' +
        rackCats.map(function (c) {
          var rep = PRODUCTS.find(function (p) { return rackMatch(p, c); }) || PRODUCTS[0];
          return '<button class="filter-thumb' + (c === 'All' ? ' is-on' : '') + '" type="button" data-act="rack-filter" data-cat="' + esc(c) + '">' +
            '<span class="ft-img"><img src="' + esc(B('assets/img/' + pidImg(rep))) + '.jpg" alt="" width="54" height="64" loading="lazy"></span>' +
            '<b>' + esc(c) + '</b><span class="n ft-n">' + rackCount(c) + ' pieces</span></button>';
        }).join('') +
        '<button class="btn btn-dark" type="button" data-act="rack-sheet-close" class="w-full mt-8">Done</button>' +
      '</div></section>';

    /* --- g. MUSE --- */
    var museEntries = [
      { d: DESIGNS[0] }, { p: productOf('maharani') }, { d: DESIGNS[4] },
      { p: productOf('noor') }, { d: DESIGNS[8] }, { p: productOf('aranya') }
    ];
    var museRibbon = 'Measured at home \u00b7 Cut with care \u00b7 Sewn in Dhaka \u00b7 ';
    var museHTML =
      '<section class="section section--black muse-zone" id="muse"><div class="wrap">' +
      head('The Muse Arc', 'Loved pieces, <span class="accent">fitted</span> to you.', 'Six muses to begin with. Drag the row, pause on a drape, add it to your bag.') +
      '<div class="muse-row" id="muse-row">' + museEntries.map(function (e, i) {
        var num = '0' + (i + 1);
        if (e.d) {
          return '<article class="muse-card rv">' + pic('muse-' + (i + 1), e.d.name, 720, 936) +
            '<span class="muse-num">' + num + '</span><div class="muse-in"><h3>' + esc(e.d.name) + '</h3><p>' + esc(e.d.id) + ' \u00b7 ' + esc(designFabric(e.d).name) + '</p>' +
            '<div class="muse-row2"><span class="price">from ' + fmtBDT(designPrice(e.d)) + '</span>' +
            '<button class="btn btn-gold btn-sm" type="button" data-act="design-add" data-id="' + esc(e.d.id) + '">Add to cart</button></div></div></article>';
        }
        return '<article class="muse-card rv">' + pic('muse-' + (i + 1), e.p.name, 720, 936) +
          '<span class="muse-num">' + num + '</span><div class="muse-in"><h3>' + esc(e.p.name) + '</h3><p>' + esc(e.p.fabric) + '</p>' +
          '<div class="muse-row2"><span class="price">' + fmtBDT(salePrice(e.p)) + '</span>' +
          '<button class="btn btn-gold btn-sm" type="button" data-act="add" data-id="' + esc(e.p.id) + '">Add to cart</button></div></div></article>';
      }).join('') + '</div>' +
      '<div class="muse-foot"><a class="cart-pill" href="' + esc(B('bag/')) + '" data-nav>View cart <span class="cp-n">0</span></a>' +
      '<a class="btn btn-ghost on-dark" href="' + esc(B('designs/')) + '" data-nav>All 12 designs</a></div>' +
      '</div><div class="diag-ribbon" aria-hidden="true"><div class="ticker-track"><span>' + esc(museRibbon.repeat(3)) + '</span></div></div></section>';

    /* --- h. FILM --- */
    var filmSide = ['story-stitch', 'mood-eid', 'bridal-1', 'fabric-jamdani', 'lifestyle-seated', 'story-measure'];
    function filmCol(rev) {
      var imgs = filmSide.concat(filmSide).map(function (n) { return pic(n, 'Atelier moment', 360, 480); }).join('');
      return '<div class="film-col' + (rev ? ' rev' : '') + '" aria-hidden="true"><div class="fc-track">' + imgs + '</div></div>';
    }
    var filmHTML =
      '<section class="section section--white" id="film"><div class="wrap">' +
      head('The Muse Film', 'Watch it <span class="accent">move</span>.', 'A short look inside the atelier \u2014 cloth, thread and the hands that finish every seam.', true) +
      '<div class="film-grid">' + filmCol(false) +
      '<div class="film-frame rv"><span class="corner-b" aria-hidden="true"></span><div class="film-stage" id="film-stage">' +
        pic('film-poster', 'Inside the Dola atelier', 1280, 720) +
        '<video id="film-video" muted loop playsinline preload="none" poster="' + esc(B('assets/img/film-poster.jpg')) + '">' +
          '<source src="' + esc(B('assets/img/film.webm')) + '" type="video/webm"><source src="' + esc(B('assets/img/film.mp4')) + '" type="video/mp4"></video>' +
        '<div class="film-ui"><button class="sound-pill" type="button" id="film-sound" aria-pressed="false"><span class="bars"><i></i><i></i><i></i></span> Sound off</button>' +
        '<a class="btn btn-gold btn-sm" href="' + esc(B('book/')) + '" data-nav>Book your fitting</a></div>' +
      '</div></div>' + filmCol(true) +
      '</div></div></section>';

    /* --- i. REELS --- */
    var reels = [
      { img: 'reel-1', title: 'The twirl test', fabric: 'Jacquard cotton', pid: 'noor' },
      { img: 'reel-2', title: 'Gold on katan', fabric: 'Handwoven katan', pid: 'maharani' },
      { img: 'reel-3', title: 'Hand zari work', fabric: 'Dhakai jamdani', pid: 'aranya' },
      { img: 'reel-4', title: 'Eid morning light', fabric: 'Chikankari cotton', pid: 'shimul' },
      { img: 'reel-5', title: 'Office to evening', fabric: 'Washed linen', pid: 'rupa' }
    ];
    var reelsHTML =
      '<section class="section" id="reels"><div class="wrap">' +
      head('Reels', 'Small films, <span class="accent">real</span> movement.', 'Tap the centre reel to open the theatre. Swipe up or down inside to move between reels.', true) +
      '<div class="reel-arc" id="reel-arc">' + reels.map(function (r, i) {
        var p = productOf(r.pid);
        return '<article class="reel-card" data-reel="' + i + '" tabindex="0" role="button" aria-label="Open reel: ' + esc(r.title) + '">' +
          pic(r.img, r.title, 540, 960) + '<span class="r-shade"></span>' +
          '<span class="reel-play" data-act="reel-play" data-i="' + i + '" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' +
          '<span class="reel-prog"><i></i></span>' +
          '<span class="r-meta"><h4>' + esc(r.title) + '</h4><p>' + esc(r.fabric) + ' \u00b7 ' + fmtBDT(salePrice(p)) + '</p></span></article>';
      }).join('') + '</div>' +
      '<div class="reel-nav"><button class="icon-btn" type="button" data-act="reel-prev" aria-label="Previous reel"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
      '<button class="btn btn-dark btn-sm" type="button" data-act="reel-toggle" id="reel-toggle">Pause</button>' +
      '<button class="icon-btn" type="button" data-act="reel-next" aria-label="Next reel"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>' +
      '</div>' +
      '<div class="theatre" id="theatre" role="dialog" aria-modal="true" aria-label="Reel theatre">' +
        '<div class="th-top"><span class="eyebrow gold-bright-t">Dola Reels</span><div class="th-dots" id="th-dots">' + reels.map(function (_, i) { return '<i class="' + (i === 0 ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<button class="icon-btn" type="button" data-act="theatre-close" aria-label="Close theatre"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>' +
        '<div class="th-stage" id="th-stage">' + reels.map(function (r, i) {
          return '<div class="th-slide" data-th="' + i + '">' + pic(r.img, r.title, 540, 960) + '</div>';
        }).join('') + '</div>' +
        '<div class="th-meta"><div><h3 id="th-title"></h3><p id="th-sub" class="th-sub-note"></p></div>' +
        '<div class="row-wrap"><button class="sound-pill" type="button" data-act="theatre-sound" aria-pressed="false"><span class="bars"><i></i><i></i><i></i></span> Sound off</button>' +
        '<a class="btn btn-gold" href="' + esc(B('book/')) + '" data-nav>Book this look</a></div></div>' +
      '</div></section>';

    /* --- j. BRIDAL --- */
    var bridalItems = [
      { key: 'd110', kind: 'design', id: 'DL-DSN-110', img: 'bridal-1' },
      { key: 'd112', kind: 'design', id: 'DL-DSN-112', img: 'bridal-3' },
      { key: 'd111', kind: 'design', id: 'DL-DSN-111', img: 'bridal-2' },
      { key: 'pmaharani', kind: 'product', id: 'maharani', img: 'bridal-4' },
      { key: 'paranya', kind: 'product', id: 'aranya', img: 'bridal-5' }
    ].map(function (b) {
      if (b.kind === 'design') {
        var d = designOf(b.id);
        var dp = designPrice(d);
        return { key: b.key, kind: 'design', id: d.id, name: d.name, note: designFabric(d).name + ' \u00b7 made to measure', price: dp, was: Math.round(dp * 1.12), img: b.img };
      }
      var p = productOf(b.id);
      return { key: b.key, kind: 'product', id: p.id, name: p.name, note: p.fabric, price: salePrice(p), was: p.price, img: b.img };
    });
    var bridalHTML =
      '<section class="section section--cream" id="bridal"><div class="wrap">' +
      head('Bridal', 'For the <span class="accent">big day</span>.', 'Five bridal muses in an arch fan. Bring one to the centre to see her price and book a fitting.', true) +
      '<div class="bridal-fan" id="bridal-fan">' + bridalItems.map(function (b, i) {
        var off = b.was > b.price ? Math.round((1 - b.price / b.was) * 100) : 0;
        return '<article class="bridal-card" data-bridal="' + i + '" tabindex="0" role="button" aria-label="' + esc(b.name) + '">' +
          '<span class="arch-frame">' + pic(b.img, b.name, 720, 1008) + '</span>' +
          (off ? '<span class="disc-tag">\u2212' + off + '%</span>' : '') + '</article>';
      }).join('') + '</div>' +
      '<div class="bridal-info" id="bridal-info" aria-live="polite"></div>' +
      '<div class="reel-nav" class="mt-10"><button class="icon-btn" type="button" data-act="bridal-prev" aria-label="Previous bridal piece"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
      '<button class="icon-btn" type="button" data-act="bridal-next" aria-label="Next bridal piece"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>' +
      '</div></section>';

    /* --- k. WEAVER BUILDER --- */
    var builderHTML =
      '<section class="section section--white" id="builder"><div class="wrap">' +
      head('Weaver Builder', 'Build it, <span class="accent">price</span> it live.', 'Choose a design, a fabric and your finishing touches. The total below uses the same math as booking and checkout \u2014 no surprises.') +
      '<div class="builder">' +
        '<div class="weave-stage rv">' +
          '<svg class="weave-threads" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true">' +
            '<path d="M-20 120 C 150 60, 300 190, 620 110"/><path d="M-20 240 C 160 180, 320 310, 620 230"/><path d="M-20 360 C 150 300, 310 430, 620 350"/><path d="M-20 480 C 170 420, 320 540, 620 470"/></svg>' +
          '<div class="weave-preview"><span class="imgbox"><picture><source id="wp-webp" srcset="' + esc(B('assets/img/look-1')) + '.webp" type="image/webp"><img id="wp-img" src="' + esc(B('assets/img/look-1')) + '.jpg" alt="Your outfit preview" width="720" height="960" loading="lazy" decoding="async"></picture><span class="demo-tag">Demo preview</span></span>' +
          '<div class="weave-bands" id="weave-bands" aria-hidden="true"></div>' +
          '<span class="wp-tag" id="wp-tag">Anarkali Court Set \u00b7 Silk Jacquard</span></div>' +
        '</div>' +
        '<div class="build-panel rv">' +
          '<div class="build-group"><h4><span class="bg-n">1</span> Design</h4><div class="opt-row" id="b-designs">' +
            DESIGNS.slice(0, 6).map(function (d, i) { return '<button class="opt' + (i === 0 ? ' is-on' : '') + '" type="button" data-act="b-design" data-id="' + esc(d.id) + '">' + esc(d.name) + '</button>'; }).join('') +
          '</div></div>' +
          '<div class="build-group"><h4><span class="bg-n">2</span> Fabric</h4><div class="opt-row" id="b-fabrics">' +
            FABRICS.map(function (f) {
              return '<button class="swatch-opt' + (f.name === 'Silk Jacquard' ? ' is-on' : '') + '" type="button" data-act="b-fabric" data-name="' + esc(f.name) + '" data-fid="' + esc(f.id || '') + '">' +
                '<span class="sw"><img src="' + esc(B('assets/img/' + fabImg(f))) + '.jpg" alt="" width="46" height="46" loading="lazy"></span>' + esc(f.name) + '</button>';
            }).join('') +
          '</div></div>' +
          '<div class="build-group"><h4><span class="bg-n">3</span> Neckline</h4><div class="opt-row">' +
            OPTS.neckline.map(function (n) { return '<button class="opt' + (n.id === 'round' ? ' is-on' : '') + '" type="button" data-act="b-opt" data-k="neckline" data-v="' + esc(n.id) + '">' + esc(n.name) + (n.price ? ' <span class="add">+' + fmtBDT(n.price) + '</span>' : '') + '</button>'; }).join('') +
          '</div></div>' +
          '<div class="build-group"><h4><span class="bg-n">4</span> Sleeve</h4><div class="opt-row">' +
            OPTS.sleeve.map(function (n) { return '<button class="opt' + (n.id === 'three-quarter' ? ' is-on' : '') + '" type="button" data-act="b-opt" data-k="sleeve" data-v="' + esc(n.id) + '">' + esc(n.name) + (n.price ? ' <span class="add">' + (n.price > 0 ? '+' : '\u2212') + fmtBDT(Math.abs(n.price)) + '</span>' : '') + '</button>'; }).join('') +
          '</div></div>' +
          '<div class="build-group"><h4><span class="bg-n">5</span> Length</h4><div class="opt-row">' +
            OPTS.length.map(function (n) { return '<button class="opt' + (n.id === 'knee-length' ? ' is-on' : '') + '" type="button" data-act="b-opt" data-k="length" data-v="' + esc(n.id) + '">' + esc(n.name) + (n.price ? ' <span class="add">+' + fmtBDT(n.price) + '</span>' : '') + '</button>'; }).join('') +
          '</div></div>' +
          '<div class="build-stitch" id="build-stitch"></div>' +
          '<div class="build-total"><div class="build-lines" id="build-lines"></div>' +
            '<div class="build-grand"><span class="b800">Your outfit</span><span class="odo" id="build-total">' + fmtBDT(3900) + '</span></div>' +
            '<p class="save-note" id="build-save"></p>' +
            '<div class="row-wrap mt-14">' +
              '<button class="btn btn-gold" type="button" data-act="b-add" class="flex1">Add to bag</button>' +
              '<button class="btn btn-ghost" type="button" data-act="b-reset">Reset</button>' +
            '</div>' +
            '<p class="fine-note mt-12">Home visit ' + fmtBDT(200) + ' and delivery are added at booking \u2014 the same numbers everywhere.</p>' +
          '</div>' +
        '</div>' +
      '</div></div></section>';

    /* --- l. TRUST + PRICES + COUNTDOWN + REVIEWS + OUTLET --- */
    var trust = [
      { t: 'Female home measurement', p: 'Verified staff, ID card shown before every visit.', ic: 'M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z' },
      { t: 'Cash on delivery', p: 'Pay when your outfit reaches you. bKash, Nagad, card too.', ic: 'M3 8h18v9H3zM3 12h18' },
      { t: '8 Dhaka areas', p: 'Uttara to Mirpur \u2014 home visits across the city.', ic: 'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1' },
      { t: '7-point quality check', p: 'Measure, fabric, stitching, design, finishing & more.', ic: 'M4 12.5l5 5L20 6.5' },
      { t: 'Jamuna Future Park outlet', p: 'Free outlet measurement, daily 11 AM \u2013 8 PM.', ic: 'M4 21V8l8-5 8 5v13M9 21v-6h6v6' }
    ];
    var trustHTML =
      '<section class="section" id="trust"><div class="wrap">' +
      '<div class="trust-strip">' + trust.map(function (t, i) {
        return '<div class="trust-item rv" data-d="' + (i * 0.07) + '"><span class="t-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="' + t.ic + '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div><b>' + esc(t.t) + '</b><p>' + esc(t.p) + '</p></div></div>';
      }).join('') + '</div>' +
      '<div class="count-grid" class="mt-sec">' +
        '<div class="rv"><span class="eyebrow">Eid order book</span><h2 class="h-display h-2" data-split>Book early, wear it <span class="accent">calmly</span>.</h2>' +
        '<p class="lead">Custom outfits take 7\u201314 working days after design approval. This countdown runs to the demo Eid order deadline \u2014 book before it closes and your fitting is scheduled first.</p>' +
        '<div class="countdown" id="countdown" aria-live="off">' +
          ['Days', 'Hours', 'Minutes', 'Seconds'].map(function (u) { return '<div class="cd-cell"><b data-cd="' + u + '">00</b><span>' + u + '</span></div>'; }).join('') +
        '</div><div class="cd-bar"><i id="cd-bar-fill"></i></div>' +
        '<p class="mt-18"><a class="btn btn-gold" href="' + esc(B('book/')) + '" data-nav>Reserve my slot <span class="arr">\u2192</span></a></p></div>' +
        '<div class="rv">' + pic('mood-eid', 'Eid festive outfit', 900, 700) + '</div>' +
      '</div>' +
      '<div class="mt-sec">' +
        head('Price list', 'Stitching & fabric <span class="accent">prices</span>.', 'The same numbers the builder, booking and checkout use. Demo prices.') +
        '<div class="price-grid">' +
          '<table class="tbl"><thead><tr><th>Stitching</th><th>From</th></tr></thead><tbody>' +
            Object.keys(D.STITCHING || FB.STITCHING).map(function (k) { return '<tr><td>' + esc(k) + '</td><td>' + fmtBDT((D.STITCHING || FB.STITCHING)[k]) + '</td></tr>'; }).join('') +
            '<tr><td>Home measurement visit</td><td>' + fmtBDT(200) + '</td></tr><tr><td>Outlet measurement</td><td>Free</td></tr>' +
          '</tbody></table>' +
          '<table class="tbl"><thead><tr><th>Fabric (per yard)</th><th>Price</th></tr></thead><tbody>' +
            FABRICS.map(function (f) { return '<tr><td>' + esc(f.name) + '</td><td>' + (fabPrice(f) ? fmtBDT(fabPrice(f)) : 'Free') + '</td></tr>'; }).join('') +
          '</tbody></table>' +
        '</div>' +
      '</div></div></section>';

    var reviews = [
      { n: 'Nusrat J.', a: 'Gulshan', t: 'The home measurement felt easy and respectful. My three piece fit perfectly on the first try \u2014 no alteration needed.' },
      { n: 'Farhana A.', a: 'Uttara', t: 'I built my kurti in the builder and the booking price matched exactly. That honesty is why I came back for Eid.' },
      { n: 'Tasnim R.', a: 'Dhanmondi', t: 'My bridal jamdani was finished two days early and the quality check card came with it. Beautiful work.' }
    ];
    var reviewsHTML =
      '<section class="section section--white" id="reviews"><div class="wrap">' +
      head('Reviews', 'Demo reviews, <span class="accent">honestly</span> labelled.', 'These are sample reviews for this demo \u2014 real customer reviews will replace them at launch.', true) +
      '<div class="review-grid">' + reviews.map(function (r, i) {
        return '<article class="card review-card rv" data-d="' + (i * 0.09) + '"><span class="demo-tag">Demo review</span><div class="stars" aria-label="5 out of 5 stars">\u2605\u2605\u2605\u2605\u2605</div><p>\u201c' + esc(r.t) + '\u201d</p><div class="r-who"><span class="r-av">' + esc(r.n.charAt(0)) + '</span><div><b>' + esc(r.n) + '</b><br><span class="who-sub">' + esc(r.a) + ', Dhaka</span></div></div></article>';
      }).join('') + '</div></div></section>';

    var outletHTML =
      '<section class="section" id="outlet"><div class="wrap"><div class="outlet-grid">' +
        '<div class="outlet-img rv">' + pic('hero-showroom', 'Dola Fashion outlet at Jamuna Future Park', 1200, 900) +
        '<span class="pin-drop"><svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22s-7-6-7-11.5A7 7 0 1 1 19 10.5C19 16 12 22 12 22zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/></svg></span></div>' +
        '<div class="rv"><span class="eyebrow">Visit us</span><h2 class="h-display h-1" data-split>Jamuna <span class="accent">Future Park</span>.</h2>' +
        '<p class="lead">Try fabrics in person, get measured free at the outlet, and see the rack with your own eyes. Demo outlet details \u2014 the real shop number is added at launch.</p>' +
        '<p class="hours-clock"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path class="hand" d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg> Daily 11:00 AM \u2013 8:00 PM</p>' +
        '<p class="row-wrap mt-20"><a class="btn btn-gold" href="' + esc(B('outlet/')) + '" data-nav>Outlet details</a>' +
        '<a class="btn btn-ghost" href="https://www.google.com/maps/search/?api=1&amp;query=Jamuna+Future+Park+Kuril+Dhaka" target="_blank" rel="noopener noreferrer">Open in Maps</a></p></div>' +
      '</div></div></section>';

    return hero + story + moodsHTML + lookHTML + fabricHTML + rackHTML + museHTML + filmHTML + reelsHTML + bridalHTML + builderHTML + trustHTML + reviewsHTML + outletHTML;
  };

  /* ================= AFTER ================= */
  window.AFTER.home = function () {
    var app = document.getElementById('app') || document;
    var $ = function (s, r) { return (r || app).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || app).querySelectorAll(s)); };

    /* stagger delays via JS (no inline styles in markup) */
    $$('[data-d]').forEach(function (el) { el.style.setProperty('--d', el.getAttribute('data-d') + 's'); });
    $$('.garment').forEach(function (g, i) { g.style.setProperty('--i', i); });
    $$('.hotspot').forEach(function (h) { h.style.left = h.getAttribute('data-x') + '%'; h.style.top = h.getAttribute('data-y') + '%'; });
    $$('.fab-card').forEach(function (c) { c.style.transform = 'rotate(' + (c.getAttribute('data-rot') || 0) + 'deg)'; });

    /* bag pill is shell-owned (#bagPill); create a fallback only if absent */
    if (!document.getElementById('bagPill')) {
      var pill = document.createElement('a'); pill.className = 'bag-pill'; pill.id = 'bagPill'; pill.href = B('bag/'); pill.hidden = true;
      pill.innerHTML = '<span class="bag-pill-label">View bag</span><span class="bag-pill-total" id="bagPillTotal"></span>';
      document.body.appendChild(pill);
    }
    syncBagUI(false);

    /* ---- hero: curtain anticipation + video policy ---- */
    var hero = $('#hero');
    if (hero) {
      requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('open'); }, REDUCED ? 0 : 350); });
      setTimeout(function () { hero.classList.add('curtain-done'); }, REDUCED ? 60 : 3400);
      var vid = $('#hero-video');
      var light = window.innerWidth <= 640 || REDUCED || LOWDATA;
      if (vid) {
        if (light) {
          /* mobile / reduced-motion / low-data: poster + curtain scene only */
          vid.removeAttribute('autoplay'); vid.preload = 'none';
          vid.querySelectorAll('source').forEach(function (s) { s.remove(); });
          vid.remove();
        } else {
          vid.preload = 'auto';
          vid.addEventListener('canplay', function () { vid.classList.add('ready'); var p = vid.play(); if (p && p.catch) p.catch(function () {}); });
          vid.addEventListener('error', function () { vid.remove(); }, true);
          vid.load();
        }
      }
    }

    /* ---- story chapters ---- */
    var frame = $('#story-frame'), sNum = $('#story-num');
    var chapters = $$('.chapter');
    function setChapter(i) {
      chapters.forEach(function (c, k) { c.classList.toggle('on', k === i); });
      if (frame) {
        frame.querySelectorAll('.imgbox').forEach(function (im, k) { im.classList.toggle('on', k === i); });
        frame.className = 'arch-frame story-frame' + (i ? ' on' + (i + 1) : '');
      }
      if (sNum) sNum.textContent = '0' + (i + 1);
    }
    chapters.forEach(function (c, i) {
      c.addEventListener('click', function () { setChapter(i); });
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setChapter(i); } });
    });
    if ('IntersectionObserver' in window && chapters.length) {
      var chIo = new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) setChapter(chapters.indexOf(e.target)); });
      }, { rootMargin: '-38% 0px -38% 0px' });
      chapters.forEach(function (c) { chIo.observe(c); });
    }

    /* ---- try the look ---- */
    var lookIdx = 0;
    var track = $('#parade-track'), panel = $('#look-panel'), count = $('#look-count'), dots = $$('#look-dots i');
    function renderPanel() {
      if (!panel) return;
      var lk = LOOKS[PARADE[lookIdx]], lt = lookTotals(lk);
      panel.innerHTML =
        '<span class="eyebrow">In this look</span><h3>' + esc(lk.name || 'Complete look') + '</h3>' +
        lt.items.map(function (x, j) {
          var wished = getState().wishlist.indexOf(x.pid) >= 0;
          return '<div class="look-row" data-row="' + j + '"><span class="lr-n">' + (j + 1) + '</span>' +
            '<span class="thumb"><img src="' + esc(B('assets/img/' + pidImg(x.p))) + '.jpg" alt="" width="52" height="62" loading="lazy"></span>' +
            '<span class="lr-name">' + esc(x.p.name) + '</span><span class="lr-price">' + fmtBDT(x.price) + '</span>' +
            '<button class="mini-btn' + (wished ? ' is-on' : '') + '" type="button" data-act="wish" data-id="' + esc(x.pid) + '" aria-label="Save ' + esc(x.p.name) + ' to wishlist">' + heartSVG() + '</button>' +
            '<button class="mini-btn" type="button" data-act="add" data-id="' + esc(x.pid) + '" aria-label="Add ' + esc(x.p.name) + ' to bag"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>';
        }).join('') +
        (lt.save ? '<div class="look-row"><span class="lr-name" class="flex1">Bundle saving (\u22125%)</span><span class="save-note">\u2212' + fmtBDT(lt.save) + '</span></div>' : '') +
        '<div class="look-total"><span>Complete the look</span><b id="look-total-num">' + fmtBDT(lt.total) + '</b></div>' +
        '<p class="fine-note">Pieces ' + fmtBDT(lt.sum) + (lt.save ? ' \u00b7 you save ' + fmtBDT(lt.save) + ' as a bundle' : '') + '. Demo prices from the shop list.</p>' +
        '<button class="btn btn-gold" type="button" data-act="look-add" class="w-full">Add full look to bag</button>';
      var num = $('#look-total-num', panel);
      if (num && window.ANIM) odometer(num, lt.total);
    }
    /* Parade positioning has two modes that must never mix:
       - Desktop (>640px): transform-centred track (sharp centre, blurred sides).
       - Mobile (<=640px): native scroll-snap track; JS only scrolls it.
       Applying a transform to the scrollable mobile track double-shifts the
       cards (transform + scrollLeft) and pushes the active card off-screen. */
    var snapMQ = window.matchMedia('(max-width: 640px)');
    var paradeTouched = false;
    function snapMode() { return snapMQ.matches; }
    function centerCard(animate) {
      if (!track) return;
      var card = $$('.parade-card')[lookIdx];
      if (!card) return;
      if (snapMode()) {
        track.style.transform = '';
        var max = Math.max(0, track.scrollWidth - track.clientWidth);
        var target = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
        target = Math.max(0, Math.min(max, target));
        track.scrollTo({ left: target, behavior: animate ? 'smooth' : 'auto' });
      } else {
        if (track.scrollLeft) track.scrollLeft = 0;
        var shift = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
        track.style.transform = 'translateX(' + (-shift) + 'px)';
      }
    }
    function setLook(i, opts) {
      opts = opts || {};
      lookIdx = (i + PARADE.length) % PARADE.length;
      $$('.parade-card').forEach(function (c, k) { c.classList.toggle('on', k === lookIdx); });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === lookIdx); });
      if (count) count.textContent = (lookIdx + 1) + ' / ' + PARADE.length;
      if (!opts.fromScroll) centerCard(opts.animate !== false);
      renderPanel();
    }
    if (track) {
      var dragX = null, dragMoved = 0, baseShift = 0;
      track.addEventListener('dragstart', function (e) { e.preventDefault(); });
      track.addEventListener('pointerdown', function (e) {
        paradeTouched = true;
        if (snapMode()) return; /* native swipe scrolls the track */
        if (e.target.closest && e.target.closest('button, a, input, select, textarea')) return; /* let hotspots/buttons click */
        dragX = e.clientX; dragMoved = 0;
        var m = /translateX\((-?[\d.]+)px\)/.exec(track.style.transform || '');
        baseShift = m ? parseFloat(m[1]) : 0;
        track.classList.add('dragging'); track.setPointerCapture(e.pointerId);
      });
      track.addEventListener('pointermove', function (e) {
        if (dragX == null || snapMode()) return;
        dragMoved = e.clientX - dragX;
        track.style.transform = 'translateX(' + (baseShift + dragMoved) + 'px)';
      });
      function endDrag(e) {
        if (dragX == null) return;
        track.classList.remove('dragging');
        if (Math.abs(dragMoved) > 46) setLook(lookIdx + (dragMoved < 0 ? 1 : -1));
        else if (e && e.type === 'pointerup') {
          /* pointer capture retargets click to the track; resolve the card here */
          var el = document.elementFromPoint(e.clientX, e.clientY);
          var card = el && el.closest ? el.closest('.parade-card') : null;
          var k = card ? $$('.parade-card').indexOf(card) : -1;
          setLook(k >= 0 ? k : lookIdx);
        } else setLook(lookIdx);
        dragX = null;
      }
      track.addEventListener('pointerup', endDrag);
      track.addEventListener('pointercancel', endDrag);
      /* Mobile: keep panel/dots/counter in sync with the snapped card. */
      var scrollRaf = null;
      track.addEventListener('scroll', function () {
        if (!snapMode()) return;
        paradeTouched = true;
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(function () {
          scrollRaf = null;
          var centre = track.scrollLeft + track.clientWidth / 2, best = lookIdx, bestD = Infinity;
          $$('.parade-card').forEach(function (c, k) {
            var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - centre);
            if (d < bestD) { bestD = d; best = k; }
          });
          if (best !== lookIdx) setLook(best, { fromScroll: true });
        });
      }, { passive: true });
      $$('.parade-card').forEach(function (c, k) {
        c.addEventListener('click', function () { if (k !== lookIdx && Math.abs(dragMoved) < 8) setLook(k); });
      });
      dots.forEach(function (d, k) {
        d.addEventListener('click', function () { paradeTouched = true; setLook(k); });
      });
      var resizeT = null;
      window.addEventListener('resize', function () {
        clearTimeout(resizeT);
        resizeT = setTimeout(function () { centerCard(false); }, 150);
      });
      window.addEventListener('load', function () { if (!paradeTouched) centerCard(false); });
    }
    setLook(0, { animate: false });

    /* ---- pick a fabric ---- */
    var fabIdx = Math.max(0, FABRICS.findIndex(function (f) { return f.name === 'Jamdani'; }));
    function setFabric(i) {
      var f = FABRICS[i]; if (!f) return; fabIdx = i;
      $$('.fab-card').forEach(function (c, k) { c.classList.toggle('is-on', k === i); });
      var giant = $('#fab-giant'), name = $('#fab-name'), note = $('#fab-note'), price = $('#fab-price'), model = $('#fab-model');
      if (giant) { giant.style.opacity = '0'; setTimeout(function () { giant.textContent = f.name; giant.style.opacity = '1'; }, 180); }
      if (name) name.textContent = f.name;
      if (note) note.textContent = f.note || '';
      if (price) price.innerHTML = fabPrice(f) ? fmtBDT(fabPrice(f)) + ' <span class="per-yd">/ yard</span>' : 'Your fabric \u00b7 stitching only';
      if (model) {
        var img = model.querySelector('img'), src = model.querySelector('source');
        var mName = FAB_MODEL[f.id] || f.model || 'look-1';
        if (img) { img.style.opacity = '0'; setTimeout(function () { img.src = B('assets/img/' + mName + '.jpg'); if (src) src.srcset = B('assets/img/' + mName + '.webp'); img.alt = 'Model in ' + f.name; img.style.opacity = '1'; }, 200); }
      }
      /* keep builder in sync */
      $$('#b-fabrics .swatch-opt').forEach(function (o) { o.classList.toggle('is-on', o.getAttribute('data-name') === f.name); });
      buildSel.fabricId = f.id; buildSel.fabric = f.name; updateBuilder(false);
    }
    $$('.fab-card').forEach(function (c, i) {
      c.addEventListener('click', function (e) { if (!e.target.closest('[data-act="fab-add"]')) setFabric(i); });
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFabric(i); } });
    });

    /* ---- the rack ---- */
    var rackCat = 'All';
    function setRackFilter(cat) {
      rackCat = cat;
      var shown = 0;
      $$('.garment').forEach(function (g) {
        var ok = rackMatch(productOf(g.getAttribute('data-pid')), cat);
        g.classList.toggle('hide', !ok); if (ok) shown++;
      });
      $$('[data-act="rack-filter"]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-cat') === cat); });
      var sh = $('#rack-showing'); if (sh) sh.textContent = 'Showing ' + shown + (shown === 1 ? ' piece' : ' pieces') + (cat === 'All' ? '' : ' in ' + cat);
      var rt = $('#rack-track'); if (rt) rt.scrollTo({ left: 0, behavior: 'smooth' });
    }
    var detail = $('#rack-detail'), rdBox = $('#rd-box'), rdPid = null, rdSize = 'M', rdSide = 'front';
    function visiblePids() { return $$('.garment:not(.hide)').map(function (g) { return g.getAttribute('data-pid'); }); }
    function openRack(pid) {
      var p = productOf(pid); rdPid = pid; rdSide = 'front';
      var idx = PRODUCTS.indexOf(p);
      var rackImg = 'rack-' + ((idx % 8) + 1);
      var backImg = 'rack-' + (((idx + 3) % 8) + 1);
      var wished = getState().wishlist.indexOf(pid) >= 0;
      rdBox.innerHTML =
        '<div class="rd-img" id="rd-img">' + picPng(rackImg, p.name + ', front view', 600, 800) + '<span class="demo-tag">Demo image</span></div>' +
        '<div class="rd-in"><span class="eyebrow">' + esc(p.category) + ' \u00b7 ' + esc(p.collection || '') + '</span>' +
        '<h3>' + esc(p.name) + '</h3><p class="muted0">' + esc(p.fabric) + '</p>' +
        '<p class="rd-price-lg">' + priceHTML(p) + '</p>' +
        '<div class="row-gap mt-16"><button class="chip is-on" type="button" data-act="rd-side" data-side="front">Front</button><button class="chip" type="button" data-act="rd-side" data-side="back">Back</button></div>' +
        '<h4 class="mini-label">Size</h4>' +
        '<div class="rd-sizes">' + SIZES.map(function (s) {
          var out = p.stock && p.stock[s] === 0;
          return '<button class="size-chip' + (s === rdSize ? ' is-on' : '') + (out ? ' out' : '') + '" type="button" data-act="rd-size" data-size="' + esc(s) + '"' + (out ? ' disabled aria-disabled="true"' : '') + '>' + esc(s) + '</button>';
        }).join('') + '</div>' +
        '<p class="avail-note" id="rd-avail"></p>' +
        '<div class="row-wrap mt-8">' +
          '<button class="btn btn-gold" type="button" data-act="rd-add" class="flex1">Add to bag</button>' +
          '<button class="icon-btn heart-btn' + (wished ? ' is-on' : '') + '" type="button" data-act="wish" data-id="' + esc(pid) + '" aria-label="Save to wishlist">' + heartSVG() + '</button></div>' +
        '<div class="rd-nav"><button class="btn btn-ghost btn-sm" type="button" data-act="rd-prev">\u2190 Prev</button>' +
        '<a class="btn btn-ghost btn-sm" href="' + esc(B('product/' + p.id + '/')) + '" data-nav>Full details</a>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-act="rd-next">Next \u2192</button>' +
        '<button class="btn btn-dark btn-sm" type="button" data-act="rd-close" class="ml-auto">Close</button></div></div>';
      rdBox.setAttribute('data-front', rackImg); rdBox.setAttribute('data-back', backImg);
      detail.classList.add('open');
      var stage = $('#rack-stage'); if (stage) stage.classList.add('focus');
      $$('.garment').forEach(function (g) { g.classList.toggle('lifted', g.getAttribute('data-pid') === pid); });
      document.body.style.overflow = 'hidden';
      checkAvail();
    }
    function checkAvail() {
      var p = productOf(rdPid), note = $('#rd-avail');
      if (!note) return;
      var n = p.stock ? p.stock[rdSize] : null;
      note.textContent = n == null ? 'Made to order \u2014 book a fitting for your size.' :
        n === 0 ? 'Size ' + rdSize + ' is sold out on the rack \u2014 we can stitch it to measure.' :
        n <= 3 ? 'Only ' + n + ' left in size ' + rdSize + ' (demo stock).' :
        'In stock \u00b7 size ' + rdSize + ' ready to try at the outlet (demo stock).';
    }
    function closeRack() {
      detail.classList.remove('open');
      var stage = $('#rack-stage'); if (stage) stage.classList.remove('focus');
      $$('.garment').forEach(function (g) { g.classList.remove('lifted'); });
      document.body.style.overflow = '';
    }
    function stepRack(dir) {
      var ids = visiblePids(); if (!ids.length) return;
      var i = ids.indexOf(rdPid);
      openRack(ids[(i + dir + ids.length) % ids.length]);
    }
    var sheet = $('#rack-sheet'), veil = $('#rack-sheet-veil');
    function openSheet() { sheet.classList.add('open'); veil.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function closeSheet() { sheet.classList.remove('open'); veil.classList.remove('open'); document.body.style.overflow = ''; }
    if (detail) detail.addEventListener('click', function (e) { if (e.target === detail) closeRack(); });
    if (veil) veil.addEventListener('click', closeSheet);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeRack(); closeSheet(); closeTheatre(); }
      if (detail && detail.classList.contains('open')) {
        if (e.key === 'ArrowRight') stepRack(1);
        if (e.key === 'ArrowLeft') stepRack(-1);
      }
    });

    /* ---- muse drag row ---- */
    var museRow = $('#muse-row');
    if (museRow) {
      var mx = null, mScroll = 0;
      museRow.addEventListener('pointerdown', function (e) { mx = e.clientX; mScroll = museRow.scrollLeft; });
      museRow.addEventListener('pointermove', function (e) { if (mx != null) museRow.scrollLeft = mScroll - (e.clientX - mx); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { museRow.addEventListener(ev, function () { mx = null; }); });
    }

    /* ---- film ---- */
    var filmVid = $('#film-video'), filmBtn = $('#film-sound'), filmStage = $('#film-stage');
    var filmSound = false;
    if (filmVid && !LOWDATA && !REDUCED) {
      filmVid.addEventListener('canplay', function () { filmVid.classList.add('ready'); var p = filmVid.play(); if (p && p.catch) p.catch(function () {}); });
      filmVid.addEventListener('error', function () { filmVid.remove(); }, true);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) {
          if (en[0].isIntersecting) { filmVid.load(); }
        }, { threshold: 0.3 }).observe(filmStage);
      } else filmVid.load();
    }
    if (filmBtn) filmBtn.addEventListener('click', function () {
      filmSound = !filmSound;
      if (filmVid) { filmVid.muted = !filmSound; if (filmSound) { var p = filmVid.play(); if (p && p.catch) p.catch(function () {}); } }
      filmBtn.classList.toggle('live', filmSound);
      filmBtn.setAttribute('aria-pressed', String(filmSound));
      filmBtn.childNodes[1].textContent = filmSound ? ' Sound on' : ' Sound off';
      toast(filmSound ? 'Film sound on' : 'Film sound off', filmSound ? 'Atelier sounds, gently.' : 'Back to quiet.');
    });

    /* ---- reels arc + theatre ---- */
    var reelIdx = 2, reelPlaying = true, reelTimer = null;
    var reelCards = $$('.reel-card');
    function layoutReels() {
      reelCards.forEach(function (c, i) {
        var off = i - reelIdx;
        var abs = Math.abs(off);
        c.style.transform = 'translate(-50%,-50%) translateX(' + (off * 62) + '%) translateZ(' + (-abs * 130) + 'px) rotateY(' + (off * -16) + 'deg) scale(' + (1 - abs * 0.07) + ')';
        c.style.opacity = abs > 2 ? '0' : String(1 - abs * 0.28);
        c.style.filter = abs ? 'brightness(.72)' : 'none';
        c.style.zIndex = String(10 - abs);
        c.style.pointerEvents = abs > 2 ? 'none' : 'auto';
        c.classList.toggle('playing', i === reelIdx && reelPlaying);
      });
    }
    function setReel(i) {
      reelIdx = (i + reelCards.length) % reelCards.length;
      layoutReels();
      var c = reelCards[reelIdx];
      if (c) { var bar = c.querySelector('.reel-prog i'); if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; } }
    }
    function reelAuto() {
      clearInterval(reelTimer);
      if (!reelPlaying || REDUCED) return;
      reelTimer = setInterval(function () { setReel(reelIdx + 1); }, 9000);
    }
    reelCards.forEach(function (c, i) {
      c.addEventListener('click', function () { if (i === reelIdx) openTheatre(i); else setReel(i); });
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter') { i === reelIdx ? openTheatre(i) : setReel(i); } });
    });
    var theatre = $('#theatre'), thIdx = 0, thSound = false;
    var REEL_META = [
      { t: 'The twirl test', s: 'Jacquard cotton \u00b7 Noor Three Piece', pid: 'noor' },
      { t: 'Gold on katan', s: 'Handwoven katan \u00b7 Maharani Gown', pid: 'maharani' },
      { t: 'Hand zari work', s: 'Dhakai jamdani \u00b7 Aranya Gown', pid: 'aranya' },
      { t: 'Eid morning light', s: 'Chikankari cotton \u00b7 Shimul Kurti', pid: 'shimul' },
      { t: 'Office to evening', s: 'Washed linen \u00b7 Rupa Co-ord', pid: 'rupa' }
    ];
    function layoutTheatre() {
      $$('.th-slide').forEach(function (s, i) {
        var off = i - thIdx;
        s.style.transform = 'translateY(' + (off * 104) + '%)';
        s.style.opacity = off === 0 ? '1' : '0';
      });
      $$('#th-dots i').forEach(function (d, i) { d.classList.toggle('on', i === thIdx); });
      var m = REEL_META[thIdx], p = productOf(m.pid);
      var t = $('#th-title'), s2 = $('#th-sub');
      if (t) t.textContent = m.t;
      if (s2) s2.textContent = m.s + ' \u00b7 ' + fmtBDT(salePrice(p));
    }
    function openTheatre(i) {
      thIdx = i; theatre.classList.add('open'); document.body.style.overflow = 'hidden'; layoutTheatre();
    }
    function closeTheatre() {
      if (theatre && theatre.classList.contains('open')) { theatre.classList.remove('open'); document.body.style.overflow = ''; setReel(thIdx); }
    }
    var thStage = $('#th-stage'), thY = null;
    if (thStage) {
      thStage.addEventListener('pointerdown', function (e) { thY = e.clientY; });
      thStage.addEventListener('pointerup', function (e) {
        if (thY == null) return;
        var dy = e.clientY - thY;
        if (Math.abs(dy) > 44) { thIdx = (thIdx + (dy < 0 ? 1 : -1) + REEL_META.length) % REEL_META.length; layoutTheatre(); }
        thY = null;
      });
      thStage.addEventListener('wheel', function (e) {
        if (Math.abs(e.deltaY) > 24) { thIdx = (thIdx + (e.deltaY > 0 ? 1 : -1) + REEL_META.length) % REEL_META.length; layoutTheatre(); }
      }, { passive: true });
    }
    setReel(2); reelAuto();

    /* ---- bridal fan ---- */
    var BRIDAL = [
      { kind: 'design', id: 'DL-DSN-110' }, { kind: 'design', id: 'DL-DSN-112' }, { kind: 'design', id: 'DL-DSN-111' },
      { kind: 'product', id: 'maharani' }, { kind: 'product', id: 'aranya' }
    ].map(function (b) {
      if (b.kind === 'design') {
        var d = designOf(b.id);
        var dp2 = designPrice(d);
        return { kind: 'design', id: d.id, name: d.name, note: designFabric(d).name + ' \u00b7 made to measure', price: dp2, was: Math.round(dp2 * 1.12) };
      }
      var p = productOf(b.id);
      return { kind: 'product', id: p.id, name: p.name, note: p.fabric, price: salePrice(p), was: p.price };
    });
    var bridalIdx = 2;
    function setBridal(i) {
      bridalIdx = (i + BRIDAL.length) % BRIDAL.length;
      $$('.bridal-card').forEach(function (c, k) {
        var off = k - bridalIdx, abs = Math.abs(off);
        c.style.transform = 'translateX(calc(-50% + ' + (off * 58) + '%)) rotate(' + (off * 7) + 'deg) scale(' + (1 - abs * 0.09) + ') translateY(' + (abs * 22) + 'px)';
        c.style.opacity = String(1 - abs * 0.3);
        c.style.filter = abs ? 'saturate(.8) brightness(.94)' : 'none';
        c.style.zIndex = String(10 - abs);
        c.classList.toggle('is-centre', k === bridalIdx);
      });
      var b = BRIDAL[bridalIdx], info = $('#bridal-info');
      if (info) {
        var wished = b.kind === 'product' && getState().wishlist.indexOf(b.id) >= 0;
        info.innerHTML = '<h3>' + esc(b.name) + '</h3><p class="b-note">' + esc(b.note) + '</p>' +
          '<p class="price">' + (b.was > b.price ? '<s>' + fmtBDT(b.was) + '</s>' : '') + (b.kind === 'design' ? 'from ' : '') + fmtBDT(b.price) + '</p>' +
          '<div class="bridal-ctas"><button class="btn btn-gold" type="button" data-act="bridal-add">Add to cart</button>' +
          (b.kind === 'product' ? '<button class="icon-btn heart-btn' + (wished ? ' is-on' : '') + '" type="button" data-act="wish" data-id="' + esc(b.id) + '" aria-label="Save to wishlist">' + heartSVG() + '</button>' : '') +
          '<a class="btn btn-ghost" href="' + esc(B('book/')) + '" data-nav>Book bridal fitting</a></div>' +
          '<p class="fine-note">50% advance to start production (demo).</p>';
      }
    }
    $$('.bridal-card').forEach(function (c, k) {
      c.addEventListener('click', function () { setBridal(k); });
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter') setBridal(k); });
    });
    setBridal(2);

    /* ---- weaver builder ---- */
    var buildSel = { designId: 'DL-DSN-101', fabricId: 'silk-jacquard', fabric: 'Silk Jacquard', options: { neckline: 'round', sleeve: 'three-quarter', length: 'knee-length' } };
    var BAND_COLORS = ['#b69560', '#d4af6a', '#8f723f', '#e9dcc0', '#b69560', '#6f6a5f', '#d4af6a', '#8f723f'];
    function weaveBands() {
      var box = $('#weave-bands'); if (!box) return;
      box.innerHTML = BAND_COLORS.map(function (c, i) { return '<i></i>'; }).join('');
      box.querySelectorAll('i').forEach(function (el, i) { el.style.background = BAND_COLORS[i]; el.style.setProperty('--i', i); });
      box.classList.remove('go'); void box.offsetWidth; box.classList.add('go');
      setTimeout(function () { box.classList.remove('go'); box.querySelectorAll('i').forEach(function (el) { el.style.transform = 'scaleX(0)'; }); }, 1600);
    }
    function updateBuilder(weave) {
      var o = outfitMathLocal(buildSel);
      var d = designOf(buildSel.designId);
      var lines = $('#build-lines');
      if (lines) {
        var fDiff = o.fabricCost - fabPrice(designFabric(d));
        lines.innerHTML =
          '<div><span>' + esc(d.name) + ' (design, incl. ' + esc(designFabric(d).name) + ')</span><span>' + fmtBDT(designBase(d)) + '</span></div>' +
          '<div><span>Fabric \u00b7 ' + esc(buildSel.fabric) + '</span><span>' + (fDiff === 0 ? 'included' : (fDiff > 0 ? '+' : '\u2212') + fmtBDT(Math.abs(fDiff))) + '</span></div>' +
          '<div><span>Stitching \u00b7 ' + esc(d.category) + '</span><span>included</span></div>' +
          '<div><span>Style choices</span><span>' + (o.optionsCost ? (o.optionsCost > 0 ? '+' : '\u2212') + fmtBDT(Math.abs(o.optionsCost)) : 'included') + '</span></div>';
      }
      var total = $('#build-total');
      if (total) odometer(total, o.outfit);
      var separate = o.stitching + o.fabricCost + Math.max(0, designBase(d) - o.stitching - fabPrice(designFabric(d))) + o.optionsCost;
      var save = $('#build-save');
      if (save) save.textContent = separate > o.outfit ? 'You save ' + fmtBDT(separate - o.outfit) + ' versus buying every part separately.' : 'One honest total \u2014 the same at booking and checkout.';
      var tag = $('#wp-tag'); if (tag) tag.textContent = d.name + ' \u00b7 ' + buildSel.fabric;
      var img = $('#wp-img'), webp = $('#wp-webp');
      var imgName = PID_IMG[d.id] || ({ 'DL-DSN-101': 'look-1', 'DL-DSN-102': 'look-4', 'DL-DSN-103': 'look-3', 'DL-DSN-104': 'look-5', 'DL-DSN-105': 'look-2', 'DL-DSN-106': 'look-4' })[d.id] || 'look-1';
      if (img && img.getAttribute('data-cur') !== imgName) {
        img.setAttribute('data-cur', imgName);
        img.style.opacity = '0';
        setTimeout(function () { img.src = B('assets/img/' + imgName + '.jpg'); if (webp) webp.srcset = B('assets/img/' + imgName + '.webp'); img.style.opacity = '1'; }, 180);
      }
      var stitch = $('#build-stitch');
      if (stitch) stitch.style.transform = 'scaleX(' + Math.min(1, 0.35 + (o.outfit / 12000)) + ')';
      if (weave) weaveBands();
      return o;
    }
    updateBuilder(false);

    /* ---- countdown (demo Eid deadline: next Eid-ul-Fitr approx, rolling) ---- */
    var cdTarget = (function () {
      var now = new Date();
      var t = new Date(now.getFullYear(), 2, 20, 23, 59, 59); /* 20 Mar demo deadline */
      if (t <= now) t = new Date(now.getFullYear() + 1, 2, 20, 23, 59, 59);
      return t;
    })();
    var cdStart = new Date(cdTarget.getTime() - 60 * 864e5);
    function tickCd() {
      var now = new Date();
      var diff = Math.max(0, cdTarget - now);
      var d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
      var vals = { Days: d, Hours: h, Minutes: m, Seconds: s };
      Object.keys(vals).forEach(function (k) {
        var el = $('[data-cd="' + k + '"]'); if (!el) return;
        var v = String(vals[k]).padStart(2, '0');
        if (el.textContent !== v) { el.textContent = v; var cell = el.closest('.cd-cell'); if (cell) { cell.classList.remove('flip'); void cell.offsetWidth; cell.classList.add('flip'); } }
      });
      var fill = $('#cd-bar-fill');
      if (fill) fill.style.width = Math.min(100, Math.max(2, ((now - cdStart) / (cdTarget - cdStart)) * 100)) + '%';
    }
    tickCd(); setInterval(tickCd, 1000);

    /* ---- global click delegation ---- */
    app.addEventListener('click', function (e) {
      var t = e.target.closest('[data-act]');
      if (!t) return;
      var act = t.getAttribute('data-act');
      if (act === 'add') {
        addProduct(t.getAttribute('data-id'), 'M', t);
      } else if (act === 'wish') {
        toggleWish(t.getAttribute('data-id'), t);
      } else if (act === 'design-add') {
        var d = designOf(t.getAttribute('data-id'));
        addDesign(d.id, designFabric(d).id, { neckline: 'round', sleeve: 'three-quarter', length: 'knee-length' }, t);
      } else if (act === 'look-prev') setLook(lookIdx - 1);
      else if (act === 'look-next') setLook(lookIdx + 1);
      else if (act === 'hotspot') {
        var li = parseInt(t.getAttribute('data-look'), 10), n = parseInt(t.getAttribute('data-n'), 10);
        var pos = parseInt(t.getAttribute('data-pos'), 10);
        if (!isNaN(pos) && pos !== lookIdx) setLook(pos);
        $$('.hotspot').forEach(function (h) { h.classList.toggle('on', h === t); });
        $$('.look-row').forEach(function (r) { r.classList.toggle('hl', r.getAttribute('data-row') === String(n)); });
        var lt = lookTotals(LOOKS[li]);
        if (lt.items[n]) toast(lt.items[n].p.name, fmtBDT(lt.items[n].price) + ' \u00b7 piece ' + (n + 1) + ' of this look');
      } else if (act === 'look-add') {
        var lt2 = lookTotals(LOOKS[PARADE[lookIdx]]);
        lt2.items.forEach(function (x, i) {
          setTimeout(function () { addProduct(x.pid, 'M', t, true); }, i * 160);
        });
        setTimeout(function () {
          syncBagUI(true);
          toast('Full look added', LOOKS[PARADE[lookIdx]].name + ' \u00b7 ' + fmtBDT(lt2.total) + (lt2.save ? ' (bundle saving ' + fmtBDT(lt2.save) + ' applied in bag)' : ''));
        }, lt2.items.length * 160 + 120);
      } else if (act === 'fab-add') {
        var f = FABRICS[parseInt(t.getAttribute('data-i'), 10)];
        setFabric(parseInt(t.getAttribute('data-i'), 10));
        var fo = addDesign(buildSel.designId, f.id, buildSel.options, t, true);
        toast('Added to bag', designOf(buildSel.designId).name + ' in ' + f.name + ' \u00b7 ' + fmtBDT(fo.outfit));
      } else if (act === 'rack-filter') { setRackFilter(t.getAttribute('data-cat')); closeSheet(); }
      else if (act === 'rack-open') openRack(t.getAttribute('data-id'));
      else if (act === 'rack-sheet-open') openSheet();
      else if (act === 'rack-sheet-close') closeSheet();
      else if (act === 'rd-close') closeRack();
      else if (act === 'rd-prev') stepRack(-1);
      else if (act === 'rd-next') stepRack(1);
      else if (act === 'rd-size') {
        rdSize = t.getAttribute('data-size');
        $$('.size-chip').forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-size') === rdSize); });
        checkAvail();
      } else if (act === 'rd-side') {
        rdSide = t.getAttribute('data-side');
        $$('[data-act="rd-side"]').forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-side') === rdSide); });
        var rdImg = $('#rd-img');
        if (rdImg) {
          rdImg.classList.add('flip');
          var im = rdImg.querySelector('img');
          setTimeout(function () { if (im) im.src = B('assets/img/' + rdBox.getAttribute('data-' + rdSide) + '.png'); rdImg.classList.remove('flip'); }, 160);
        }
      } else if (act === 'rd-add') {
        var rp = productOf(rdPid);
        addProduct(rp.id, rdSize, t);
        setTimeout(closeRack, 500);
      } else if (act === 'reel-prev') { setReel(reelIdx - 1); reelAuto(); }
      else if (act === 'reel-next') { setReel(reelIdx + 1); reelAuto(); }
      else if (act === 'reel-toggle') {
        reelPlaying = !reelPlaying;
        t.textContent = reelPlaying ? 'Pause' : 'Play';
        layoutReels(); reelAuto();
      } else if (act === 'theatre-close') closeTheatre();
      else if (act === 'theatre-sound') {
        thSound = !thSound;
        t.classList.toggle('live', thSound); t.setAttribute('aria-pressed', String(thSound));
        t.childNodes[1].textContent = thSound ? ' Sound on' : ' Sound off';
        toast(thSound ? 'Reel sound on' : 'Reel sound off', 'Demo reels are silent films \u2014 sound arrives with real video.');
      } else if (act === 'bridal-prev') setBridal(bridalIdx - 1);
      else if (act === 'bridal-next') setBridal(bridalIdx + 1);
      else if (act === 'bridal-add') {
        var b = BRIDAL[bridalIdx];
        if (b.kind === 'product') addProduct(b.id, 'M', t);
        else addDesign(b.id, designFabric(designOf(b.id)).id, { neckline: 'round', sleeve: 'three-quarter', length: 'knee-length' }, t);
      } else if (act === 'b-design') {
        buildSel.designId = t.getAttribute('data-id');
        $$('#b-designs .opt').forEach(function (o) { o.classList.toggle('is-on', o === t); });
        updateBuilder(true);
      } else if (act === 'b-fabric') {
        buildSel.fabric = t.getAttribute('data-name');
        buildSel.fabricId = t.getAttribute('data-fid') || (FABRICS.find(function (f) { return f.name === buildSel.fabric; }) || {}).id;
        $$('#b-fabrics .swatch-opt').forEach(function (o) { o.classList.toggle('is-on', o === t); });
        var fi = FABRICS.findIndex(function (f) { return f.name === buildSel.fabric; });
        if (fi >= 0 && fi < 6) { fabIdx = fi; $$('.fab-card').forEach(function (c, k) { c.classList.toggle('is-on', k === fi); }); }
        updateBuilder(true);
      } else if (act === 'b-opt') {
        buildSel.options[t.getAttribute('data-k')] = t.getAttribute('data-v');
        var row = t.parentElement;
        row.querySelectorAll('.opt').forEach(function (o) { o.classList.toggle('is-on', o === t); });
        updateBuilder(true);
      } else if (act === 'b-add') {
        var o2 = updateBuilder(false);
        var d2 = designOf(buildSel.designId);
        addDesign(buildSel.designId, buildSel.fabricId, buildSel.options, t, true);
        toast('Outfit added to bag', d2.name + ' \u00b7 ' + fmtBDT(o2.outfit) + ' \u2014 same total at checkout.');
      } else if (act === 'b-reset') {
        buildSel = { designId: 'DL-DSN-101', fabricId: 'silk-jacquard', fabric: 'Silk Jacquard', options: { neckline: 'round', sleeve: 'three-quarter', length: 'knee-length' } };
        $$('#b-designs .opt').forEach(function (o, i) { o.classList.toggle('is-on', i === 0); });
        $$('#b-fabrics .swatch-opt').forEach(function (o) { o.classList.toggle('is-on', o.getAttribute('data-name') === 'Silk Jacquard'); });
        $$('[data-act="b-opt"]').forEach(function (o) {
          var k = o.getAttribute('data-k');
          o.classList.toggle('is-on', o.getAttribute('data-v') === buildSel.options[k]);
        });
        updateBuilder(true);
        toast('Builder reset', 'Back to the Anarkali Court Set in Silk Jacquard.');
      }
    });

    /* animation engine last — content already visible without it */
    if (window.ANIM) window.ANIM.init(app);
    setLook(lookIdx);
  };
})();
