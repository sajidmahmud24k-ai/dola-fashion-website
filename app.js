/* Dola Fashion — demo storefront logic.
   Static GitHub Pages structure with path routing (like the current site).
   One DATA object is the single source of truth for every page. */
"use strict";

/* ---------------- BASE / ROUTING CORE ---------------- */
var BASE = window.__BASE__ || "/";
if (BASE.slice(-1) !== "/") BASE += "/";
function url(path) { return BASE + String(path || "").replace(/^\//, ""); }
function routePath() {
  var p = location.pathname;
  if (p.indexOf(BASE) === 0) p = p.slice(BASE.length);
  p = p.replace(/^\/+|\/+$/g, "");
  return p;
}
function queryParams() {
  var out = {};
  var q = location.search.replace(/^\?/, "");
  if (q) q.split("&").forEach(function (kv) {
    var parts = kv.split("=");
    out[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1] || "");
  });
  return out;
}
function go(path) {
  history.pushState({}, "", url(path));
  render();
}

/* ---------------- DATA (exact Dola data) ---------------- */
var DATA = {
  phoneDisplay: "+880 1892-580609",
  phoneHref: "tel:+8801892580609",
  whatsapp: "https://wa.me/8801892580609",
  instagram: "https://www.instagram.com/dolafashion.bd",
  address: "Jamuna Future Park, Kuril, Dhaka",
  visitFee: 200,
  delivery: { dhaka: 80, outside: 150 },
  areas: ["Uttara", "Dhanmondi", "Mirpur", "Gulshan", "Banani", "Bashundhara", "Badda", "Motijheel"],
  stages: [
    "Order confirmed", "Measurement done", "Fabric selected", "Cutting",
    "Stitching", "Fitting check", "Quality check", "Delivered"
  ],
  /* base stitching + fabric yards estimate */
  garments: [
    { id: "kurti", name: "Kurti", stitch: 500, yards: 2.5 },
    { id: "threepiece", name: "Three Piece", stitch: 900, yards: 3.5 },
    { id: "dress", name: "Dress", stitch: 1200, yards: 3 },
    { id: "other", name: "Other Custom Outfit", stitch: 2200, yards: 4.5 }
  ],
  /* fabric prices are PER YARD */
  fabrics: [
    { id: "cotton", name: "Cotton Lawn", perYard: 850, color: "#b76e79", note: "Soft, breathable, easy for daily wear.", img: "assets/fabric-cotton.jpg" },
    { id: "linen", name: "Linen", perYard: 1100, color: "#e8dcc4", note: "Crisp and airy, keeps its shape.", img: "" },
    { id: "georgette", name: "Georgette", perYard: 1300, color: "#2c6e78", note: "Light flow, lovely fall for kurtis and dresses.", img: "" },
    { id: "organza", name: "Organza", perYard: 2100, color: "#c59a2f", note: "Sheer and structured, made for festive volume.", img: "" },
    { id: "silk", name: "Silk Jacquard", perYard: 2400, color: "#7a2e3a", note: "Rich sheen with woven motifs.", img: "assets/fabric-silk.jpg" },
    { id: "katan", name: "Katan", perYard: 3800, color: "#9d4a58", note: "Classic festive silk with a regal drape.", img: "" },
    { id: "jamdani", name: "Jamdani", perYard: 4600, color: "#2f6b57", note: "Heritage handloom motifs, truly special.", img: "assets/fabric-jamdani.jpg" },
    { id: "own", name: "My own fabric", perYard: 0, color: "#34456f", note: "Bring your own fabric — fabric cost ৳0.", img: "" }
  ],
  necklines: ["Round neck", "V-neck", "Boat neck", "High neck", "Square neck"],
  sleeves: ["Full sleeve", "Three-quarter sleeve", "Half sleeve", "Sleeveless with cap"],
  colours: [
    { name: "Rose", hex: "#b76e79" }, { name: "Emerald", hex: "#2f6b57" },
    { name: "Indigo", hex: "#34456f" }, { name: "Maroon", hex: "#7a2e3a" },
    { name: "Mustard", hex: "#c59a2f" }, { name: "Ivory", hex: "#e8dcc4" },
    { name: "Teal", hex: "#2c6e78" }, { name: "Noir", hex: "#2a2522" }
  ],
  sizeGuide: [
    { size: "S", bust: 36, waist: 30, hip: 38 },
    { size: "M", bust: 38, waist: 32, hip: 40 },
    { size: "L", bust: 40, waist: 34, hip: 42 },
    { size: "XL", bust: 42, waist: 36, hip: 44 }
  ],
  districts: ["Dhaka", "Gazipur", "Narayanganj", "Chattogram", "Khulna", "Rajshahi", "Barishal", "Sylhet", "Rangpur", "Mymensingh", "Cumilla", "Bogura", "Jashore", "Cox's Bazar", "Tangail", "Other district"],
  times: ["10:00 AM", "12:00 PM", "3:00 PM", "5:00 PM"],
  products: [
    { id: "noor", name: "Noor Jacquard Three Piece", cat: "Three Piece", price: 3465, was: 3850, fabric: "Silk Jacquard", img: "assets/three-piece.jpg", colours: ["Maroon", "Rose"], sizes: ["S", "M", "L", "XL"], desc: "Jacquard three piece with woven motifs and a soft, festive drape." },
    { id: "meher", name: "Meher Embroidered Cotton Three Piece", cat: "Three Piece", price: 3250, was: 0, fabric: "Cotton Lawn", img: "assets/three-piece.jpg", colours: ["Ivory", "Rose"], sizes: ["S", "M", "L", "XL"], desc: "Embroidered cotton three piece — breathable comfort with delicate thread work." },
    { id: "shanti", name: "Shanti Block-Print Three Piece", cat: "Three Piece", price: 2083, was: 2450, fabric: "Cotton Lawn", img: "assets/fabric-cotton.jpg", colours: ["Teal", "Mustard"], sizes: ["S", "M", "L", "XL"], desc: "Hand block-print three piece in calm, earthy tones." },
    { id: "rupa", name: "Rupa Linen Co-ord Set", cat: "Three Piece", price: 2950, was: 0, fabric: "Linen", img: "assets/kurti.jpg", colours: ["Ivory", "Indigo"], sizes: ["S", "M", "L", "XL"], desc: "Crisp linen co-ord set that holds its shape all day." },
    { id: "mishti", name: "Mishti Rose Cotton Kurti", cat: "Kurti", price: 1305, was: 1450, fabric: "Cotton Lawn", img: "assets/kurti.jpg", colours: ["Rose", "Ivory"], sizes: ["S", "M", "L", "XL"], desc: "Soft rose cotton kurti with fine neckline stitching." },
    { id: "tanvi", name: "Tanvi Floral Kurti", cat: "Kurti", price: 1350, was: 0, fabric: "Georgette", img: "assets/kurti.jpg", colours: ["Teal", "Rose"], sizes: ["S", "M", "L", "XL"], desc: "Light floral kurti with a gentle, flowing fall." },
    { id: "shimul", name: "Shimul Chikankari Kurti", cat: "Kurti", price: 1950, was: 0, fabric: "Cotton Lawn", img: "assets/kurti.jpg", colours: ["Ivory", "Mustard"], sizes: ["S", "M", "L"], desc: "Chikankari-style embroidered kurti with a handcrafted feel." },
    { id: "aisha", name: "Aisha Pintuck Kurti", cat: "Kurti", price: 1000, was: 1250, fabric: "Cotton Lawn", img: "assets/kurti.jpg", colours: ["Indigo", "Noir"], sizes: ["S", "M", "L", "XL"], desc: "Pintuck kurti — simple lines, everyday elegance." },
    { id: "selene", name: "Selene Midi Dress", cat: "Dresses", price: 2650, was: 0, fabric: "Georgette", img: "assets/gown.jpg", colours: ["Indigo", "Teal"], sizes: ["S", "M", "L"], desc: "Flowing midi dress with a soft waistline." },
    { id: "aurora", name: "Aurora Evening Dress", cat: "Dresses", price: 4123, was: 4850, fabric: "Silk Jacquard", img: "assets/gown.jpg", colours: ["Maroon", "Noir"], sizes: ["S", "M", "L"], desc: "Evening dress with a gentle sheen and graceful fall." },
    { id: "cleo", name: "Cleo Shirt Dress", cat: "Dresses", price: 2250, was: 0, fabric: "Linen", img: "assets/gown.jpg", colours: ["Ivory", "Emerald"], sizes: ["S", "M", "L", "XL"], desc: "Smart shirt dress for workdays and weekends alike." },
    { id: "mira", name: "Mira A-Line Dress", cat: "Dresses", price: 1791, was: 1990, fabric: "Cotton Lawn", img: "assets/gown.jpg", colours: ["Mustard", "Rose"], sizes: ["S", "M", "L", "XL"], desc: "Easy A-line dress in breathable cotton." },
    { id: "maharani", name: "Maharani Katan Gown", cat: "Custom Outfits", price: 12500, was: 0, fabric: "Katan", img: "assets/bridal.jpg", colours: ["Maroon", "Mustard"], sizes: ["S", "M", "L"], desc: "Regal Katan gown with a rich, festive drape. Ready piece; for made-to-measure, see Custom Dressmaking." },
    { id: "aranya", name: "Aranya Jamdani Gown", cat: "Custom Outfits", price: 14060, was: 14800, fabric: "Jamdani", img: "assets/fabric-jamdani.jpg", colours: ["Emerald", "Maroon"], sizes: ["S", "M", "L"], desc: "Jamdani gown with heritage handloom motifs." },
    { id: "pushpa", name: "Pushpa Organza Gown", cat: "Custom Outfits", price: 8010, was: 8900, fabric: "Organza", img: "assets/gown.jpg", colours: ["Rose", "Ivory"], sizes: ["S", "M", "L"], desc: "Sheer organza gown with soft festive volume." },
    { id: "popcorn", name: "Premium Popcorn Fabric Two-Piece", cat: "Accessories", price: 850, was: 0, fabric: "Cotton Lawn", img: "assets/fabric-cotton.jpg", colours: ["Ivory", "Teal"], sizes: ["One size"], desc: "Textured popcorn-fabric two-piece set for relaxed days." },
    { id: "hemanta", name: "Hemanta Winter Overcoat", cat: "Accessories", price: 3650, was: 0, fabric: "Linen", img: "assets/outlet.jpg", colours: ["Noir", "Maroon"], sizes: ["S", "M", "L", "XL"], desc: "Structured winter overcoat with a warm, tailored finish." },
    { id: "sondha", name: "Sondha Structured Bag", cat: "Accessories", price: 1485, was: 1650, fabric: "Katan", img: "assets/outlet.jpg", colours: ["Maroon", "Noir"], sizes: ["One size"], desc: "Structured evening bag with a gold-tone clasp." },
    { id: "hijab", name: "Everyday Instant Hijab", cat: "Accessories", price: 450, was: 0, fabric: "Georgette", img: "assets/fabric-cotton.jpg", colours: ["Ivory", "Rose", "Noir"], sizes: ["One size"], desc: "Soft instant hijab for comfortable everyday wear." }
  ],
  designs: [
    { code: "DL-DSN-101", name: "Anarkali Court Set", cat: "Three Piece", garment: "threepiece", from: 3900, mood: "Festive", img: "assets/three-piece.jpg", back: "assets/fabric-jamdani.jpg", desc: "Flared Anarkali silhouette with a courtly dupatta drape." },
    { code: "DL-DSN-102", name: "Straight-Cut Office Set", cat: "Three Piece", garment: "threepiece", from: 2100, mood: "Office", img: "assets/three-piece.jpg", back: "assets/fabric-cotton.jpg", desc: "Clean straight cut for polished workdays." },
    { code: "DL-DSN-103", name: "Boishakh Block Set", cat: "Three Piece", garment: "threepiece", from: 1850, mood: "Boishakh", img: "assets/fabric-cotton.jpg", back: "assets/three-piece.jpg", desc: "Red-and-cream block print for Pohela Boishakh." },
    { code: "DL-DSN-104", name: "Garden Yoke Kurti", cat: "Kurti", garment: "kurti", from: 1150, mood: "Everyday", img: "assets/kurti.jpg", back: "assets/fabric-cotton.jpg", desc: "Garden-fresh yoke detailing on a relaxed kurti." },
    { code: "DL-DSN-105", name: "Chikan Panel Kurti", cat: "Kurti", garment: "kurti", from: 1650, mood: "Festive", img: "assets/kurti.jpg", back: "assets/fabric-silk.jpg", desc: "Chikankari-style panels with soft embroidery." },
    { code: "DL-DSN-106", name: "Pintuck Day Kurti", cat: "Kurti", garment: "kurti", from: 1250, mood: "Everyday", img: "assets/kurti.jpg", back: "assets/fabric-cotton.jpg", desc: "Neat pintucks for an easy day look." },
    { code: "DL-DSN-107", name: "Bias-Cut Midi", cat: "Dress", garment: "dress", from: 2800, mood: "Festive", img: "assets/gown.jpg", back: "assets/fabric-silk.jpg", desc: "Bias-cut midi that moves beautifully." },
    { code: "DL-DSN-108", name: "Tiered Day Dress", cat: "Dress", garment: "dress", mood: "Everyday", from: 1900, img: "assets/gown.jpg", back: "assets/fabric-cotton.jpg", desc: "Soft tiers for an airy day dress." },
    { code: "DL-DSN-109", name: "Evening Column Dress", cat: "Dress", garment: "dress", from: 4200, mood: "Wedding", img: "assets/gown.jpg", back: "assets/bridal.jpg", desc: "Sleek column silhouette for evenings." },
    { code: "DL-DSN-110", name: "Katan Bridal Gown", cat: "Other", garment: "other", from: 9500, mood: "Wedding", img: "assets/bridal.jpg", back: "assets/fabric-silk.jpg", desc: "Bridal gown in regal Katan." },
    { code: "DL-DSN-111", name: "Jamdani Reception Gown", cat: "Other", garment: "other", from: 11800, mood: "Wedding", img: "assets/bridal.jpg", back: "assets/fabric-jamdani.jpg", desc: "Reception gown with Jamdani motifs." },
    { code: "DL-DSN-112", name: "Organza Bloom Gown", cat: "Other", garment: "other", from: 6400, mood: "Eid", img: "assets/gown.jpg", back: "assets/bridal.jpg", desc: "Organza gown with a blooming silhouette." }
  ],
  lookItems: [
    { n: 1, name: "Katan bridal gown", price: 9500, x: 50, y: 62 },
    { n: 2, name: "Zari blouse", price: 1450, x: 50, y: 34 },
    { n: 3, name: "Net dupatta", price: 950, x: 68, y: 42 },
    { n: 4, name: "Gold-tone jewellery set (demo)", price: 2200, x: 50, y: 20 }
  ],
  testimonials: [
    { name: "Tasnim R.", area: "Uttara", text: "The home measurement was so comfortable. My Eid three piece fit perfectly the first time." },
    { name: "Mehzabin C.", area: "Dhanmondi", text: "Prices were clear before I ordered, and the stitching quality was beautiful." },
    { name: "Rumana H.", area: "Mirpur", text: "My kurti arrived in ten days and the fit adjustment was quick and free." }
  ],
  blog: [
    { id: "choose-eid-three-piece", title: "Choosing a three piece for Eid", date: "12 Nov 2026", img: "assets/three-piece.jpg", excerpt: "Fabric, colour and fit — three simple checks before you order your Eid outfit.", body: ["Eid outfits work best when the fabric breathes. Cotton lawn and linen keep you comfortable through long family days, while Jamdani adds the festive touch without heavy work.", "Pick your colour first, then the fabric. Maroon, emerald and mustard photograph beautifully and suit most skin tones.", "Order early. Custom stitching takes 7–10 days, plus 2–5 days for delivery — so book your measurement at least two weeks before Eid."] },
    { id: "care-for-jamdani", title: "How to care for jamdani", date: "28 Oct 2026", img: "assets/fabric-jamdani.jpg", excerpt: "Jamdani is heritage weaving. With gentle care it stays beautiful for years.", body: ["Wash Jamdani gently in cold water with mild detergent, or dry clean for heavily worked pieces. Never wring it — press the water out softly and dry in shade.", "Iron on low heat from the reverse side, ideally with a thin cotton cloth between the iron and the weave.", "Store folded with soft tissue between layers, away from direct sunlight, so the motifs keep their colour."] },
    { id: "fit-preferences", title: "Slim, regular or loose: choosing your fit", date: "15 Oct 2026", img: "assets/kurti.jpg", excerpt: "The same outfit can feel completely different. Here is how to choose your fit preference.", body: ["A slim fit follows the body closely and suits structured fabrics like linen and silk jacquard. It looks sharp, but leave a little ease for sitting comfort.", "Regular fit is the safe middle: clean lines with room to move. Most customers choose this for kurtis and three pieces.", "Loose fit drapes away from the body — perfect for georgette and organza, and for long festive days. Tell your specialist your preference at measurement; we note it on your order."] }
  ],
  faqs: [
    { q: "Can I bring my own fabric?", a: "Yes. Choose “My own fabric” in the booking flow and the fabric cost becomes ৳0 — you only pay stitching and the visit fee." },
    { q: "How long does custom stitching take?", a: "Stitching takes 7–10 days after measurement and fabric selection. Delivery adds 2–5 days, so the honest total is 9–15 days." },
    { q: "How is fabric priced?", a: "Fabric is priced per yard. A kurti needs about 2.5 yards, a three piece 3.5, a dress 3, and other custom outfits 4.5. The builder and booking show the full math before you confirm." },
    { q: "How long can I reuse my measurements?", a: "Saved measurements can be reused for 6 months (180 days). After that we recommend a fresh measurement for the best fit." },
    { q: "What if the fit is not right?", a: "Every custom outfit includes one free fit adjustment within 7 days of delivery. Ready products can be exchanged within 7 days if unworn." },
    { q: "Do bridal or large orders need an advance?", a: "Yes — bridal and large orders need a 30% advance to begin work (demo policy text). Regular orders can be paid in full on delivery." },
    { q: "Which areas have home measurement?", a: "Uttara, Dhanmondi, Mirpur, Gulshan, Banani, Bashundhara, Badda and Motijheel. Outside these areas, visit our Jamuna Future Park outlet or ask us on WhatsApp." },
    { q: "How is the home visit fee adjusted?", a: "The ৳200 visit fee is adjusted against your confirmed order — so it is not an extra cost when you go ahead." }
  ]
};

/* ---------------- STATE ---------------- */
var state = {
  bag: [], wishlist: [], recent: [], coupon: null,
  booking: null,
  builder: { garment: "threepiece", fabric: "silk", neck: "Round neck", sleeve: "Three-quarter sleeve", service: "home" },
  quiz: { step: 0, answers: [] },
  lastOrder: null,
  pos: []
};
try {
  var saved = JSON.parse(localStorage.getItem("dola-demo-state") || "null");
  if (saved && saved.bag) { state.bag = saved.bag; state.wishlist = saved.wishlist || []; state.recent = saved.recent || []; }
} catch (e) {}
function persist() {
  try { localStorage.setItem("dola-demo-state", JSON.stringify({ bag: state.bag, wishlist: state.wishlist, recent: state.recent })); } catch (e) {}
}
/* demo back-office data (staff/admin/pos) */
function demoDB() {
  try {
    var db = JSON.parse(localStorage.getItem("dola-demo-db") || "null");
    if (db && db.orders) return db;
  } catch (e) {}
  var seed = {
    orders: [
      { no: "DL-ORD-7001", customer: "Demo Customer A", item: "Noor Jacquard Three Piece", total: 3465, stage: 5, source: "Online" },
      { no: "DL-ORD-7002", customer: "Demo Customer B", item: "Custom Kurti — Silk Jacquard", total: 6700, stage: 2, source: "Booking" },
      { no: "DL-ORD-7003", customer: "Demo Customer C", item: "Aisha Pintuck Kurti", total: 1000, stage: 7, source: "POS" },
      { no: "DL-ORD-7004", customer: "Demo Customer D", item: "Aranya Jamdani Gown", total: 14060, stage: 1, source: "Online" }
    ],
    appointments: [
      { id: "A1", name: "Demo Customer A", area: "Uttara", date: "Today", time: "12:00 PM", service: "Home measurement" },
      { id: "A2", name: "Demo Customer E", area: "Outlet", date: "Today", time: "3:00 PM", service: "Outlet measurement" },
      { id: "A3", name: "Demo Customer F", area: "Mirpur", date: "Tomorrow", time: "10:00 AM", service: "Home measurement" }
    ],
    seq: 7005
  };
  saveDB(seed);
  return seed;
}
function saveDB(db) { try { localStorage.setItem("dola-demo-db", JSON.stringify(db)); } catch (e) {} }

/* ---------------- HELPERS ---------------- */
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function taka(n) { return "৳" + Number(n).toLocaleString("en-IN"); }
function garmentById(id) { for (var i = 0; i < DATA.garments.length; i++) if (DATA.garments[i].id === id) return DATA.garments[i]; return DATA.garments[0]; }
function fabricById(id) { for (var i = 0; i < DATA.fabrics.length; i++) if (DATA.fabrics[i].id === id) return DATA.fabrics[i]; return DATA.fabrics[0]; }
function productById(id) { for (var i = 0; i < DATA.products.length; i++) if (DATA.products[i].id === id) return DATA.products[i]; return null; }
function designByCode(code) { for (var i = 0; i < DATA.designs.length; i++) if (DATA.designs[i].code === code) return DATA.designs[i]; return null; }
function outfitMath(garmentId, fabricId, service) {
  var g = garmentById(garmentId), f = fabricById(fabricId);
  var fabricCost = Math.round(f.perYard * g.yards);
  var visit = service === "home" ? DATA.visitFee : 0;
  return { stitch: g.stitch, yards: g.yards, perYard: f.perYard, fabric: fabricCost, visit: visit, total: g.stitch + fabricCost + visit };
}
function imgTag(src, alt, cls) {
  if (!src) return '<div class="' + (cls || "") + '" role="img" aria-label="' + esc(alt) + '"></div>';
  return '<img class="' + (cls || "") + '" src="' + esc(url(src)) + '" alt="' + esc(alt) + '" loading="lazy" onerror="this.style.display=\'none\'">';
}
function toast(msg) {
  var t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(t._h); t._h = setTimeout(function () { t.hidden = true; }, 2600);
}
function bagCount() { return state.bag.reduce(function (s, i) { return s + i.qty; }, 0); }
function bagSubtotal() { return state.bag.reduce(function (s, i) { return s + i.price * i.qty; }, 0); }
function updateBadges(bounce) {
  var bb = $("#bagBadge"), wb = $("#wishBadge");
  var bc = bagCount();
  bb.hidden = bc === 0; bb.textContent = bc;
  wb.hidden = state.wishlist.length === 0; wb.textContent = state.wishlist.length;
  if (bounce && bc > 0) { bb.classList.remove("bounce"); void bb.offsetWidth; bb.classList.add("bounce"); }
}
function flyToBag(fromEl) {
  var target = $("#bagBtn"); if (!fromEl || !target) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
  var dot = document.createElement("div"); dot.className = "fly-dot"; dot.textContent = "✓";
  dot.style.left = (a.left + a.width / 2 - 22) + "px"; dot.style.top = (a.top + a.height / 2 - 22) + "px";
  document.body.appendChild(dot);
  var dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
  dot.animate([
    { transform: "translate(0,0) scale(1)", opacity: 1 },
    { transform: "translate(" + dx * 0.5 + "px," + (dy - 70) + "px) scale(.8)", opacity: 1, offset: 0.55 },
    { transform: "translate(" + dx + "px," + dy + "px) scale(.45)", opacity: 0.6 }
  ], { duration: 650, easing: "ease-in-out" }).onfinish = function () { dot.remove(); updateBadges(true); };
}
function countUp(el, to) {
  if (!el) return;
  var from = parseInt(el.getAttribute("data-val") || "0", 10);
  el.setAttribute("data-val", to);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = taka(to); return; }
  var start = null;
  function tick(ts) {
    if (!start) start = ts;
    var p = Math.min(1, (ts - start) / 450);
    el.textContent = taka(Math.round(from + (to - from) * p));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function confetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var wrap = document.createElement("div"); wrap.className = "confetti";
  for (var i = 0; i < 40; i++) {
    var p = document.createElement("i");
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDelay = (Math.random() * 0.5) + "s";
    p.style.background = i % 3 ? "#b68d40" : "#7a2e3a";
    wrap.appendChild(p);
  }
  document.body.appendChild(wrap);
  setTimeout(function () { wrap.remove(); }, 3200);
}
function openModal(html) { $("#modalCard").innerHTML = html; $("#modalWrap").hidden = false; }
function closeModal() { $("#modalWrap").hidden = true; $("#modalCard").innerHTML = ""; }
function sizeGuideModal() {
  var rows = DATA.sizeGuide.map(function (r) {
    return "<tr><td><strong>" + r.size + "</strong></td><td>" + r.bust + " in</td><td>" + r.waist + " in</td><td>" + r.hip + " in</td></tr>";
  }).join("");
  openModal(
    '<div class="nav-head"><h2 style="margin:0">Size guide</h2><button class="icon-btn" data-action="close-modal" aria-label="Close size guide">✕</button></div>' +
    '<table class="size-table"><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th></tr></thead><tbody>' + rows + "</tbody></table>" +
    "<p style=\"margin-top:1rem\">Between sizes? Choose <strong>Custom Fit</strong> — your outfit is stitched to your measurements at the base stitching price, with no extra charge. Custom stitching takes 7–10 days plus 2–5 days delivery.</p>" +
    '<a class="btn btn-block" href="' + url("book/") + '">Book a measurement</a>'
  );
}
function fieldError(input, msg) {
  var f = input.closest(".field"); if (!f) return;
  f.classList.add("invalid"); f.classList.remove("valid");
  var e = f.querySelector(".err-msg"); if (e) e.textContent = msg;
}
function fieldOk(input) {
  var f = input.closest(".field"); if (!f) return;
  f.classList.remove("invalid"); f.classList.add("valid");
}
function validateField(input) {
  var v = (input.value || "").trim();
  var kind = input.getAttribute("data-validate") || "";
  if (input.required && !v) { fieldError(input, "This field is required."); return false; }
  if (kind === "phone" && v && !/^(\+?880|0)1[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""))) { fieldError(input, "Enter a valid Bangladeshi mobile number, e.g. 01XXXXXXXXX."); return false; }
  if (kind === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { fieldError(input, "Enter a valid email address."); return false; }
  if (kind === "future-date" && v) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var d = new Date(v + "T00:00:00");
    if (isNaN(d) || d < today) { fieldError(input, "Please choose today or a future date."); return false; }
  }
  fieldOk(input); return true;
}
function validateForm(form) {
  var ok = true, firstBad = null;
  $$("[data-validate], [required]", form).forEach(function (input) {
    if (!validateField(input)) { ok = false; if (!firstBad) firstBad = input; }
  });
  if (firstBad) firstBad.focus();
  return ok;
}

/* ---------------- SHARED COMPONENTS ---------------- */
function productCard(p) {
  var wished = state.wishlist.indexOf(p.id) > -1;
  var sizes = p.sizes.map(function (s) {
    return '<button type="button" class="size-chip" data-action="pick-size" data-size="' + s + '" aria-pressed="false">' + s + "</button>";
  }).join("");
  var sale = p.was ? '<span class="p-tag sale">−' + Math.round((1 - p.price / p.was) * 100) + "%</span>" : '<span class="p-tag">Ready Stock</span>';
  return '<article class="p-card reveal">' +
    '<div class="p-media">' + sale +
    imgTag(p.img, p.name + " — ready to wear, demo imagery") +
    '<button type="button" class="p-wish' + (wished ? " active" : "") + '" data-action="wish" data-id="' + p.id + '" aria-label="' + (wished ? "Remove from wishlist" : "Add to wishlist") + '"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 6.9 5.5 5 8 5c1.7 0 3.2.9 4 2.2C12.8 5.9 14.3 5 16 5c2.5 0 4.5 1.9 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9Z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button></div>' +
    '<div class="p-body"><p class="p-cat">' + esc(p.cat) + '</p>' +
    '<h3 class="p-name"><a href="' + url("product/" + p.id + "/") + '">' + esc(p.name) + "</a></h3>" +
    '<p class="p-price">' + (p.was ? "<s>" + taka(p.was) + "</s>" : "") + taka(p.price) + "</p>" +
    '<p class="p-meta">Ready Stock · Ships in 2 working days · ' + esc(p.fabric) + "</p>" +
    '<div class="size-row" role="group" aria-label="Choose size for ' + esc(p.name) + '">' + sizes +
    (p.sizes[0] !== "One size" ? '<button type="button" class="size-chip" data-action="pick-size" data-size="Custom Fit" aria-pressed="false">Custom Fit</button>' : "") + "</div>" +
    '<div class="p-actions"><button type="button" class="btn btn-small" data-action="add-bag" data-id="' + p.id + '">Add to bag</button>' +
    '<a class="btn btn-outline btn-small" href="' + url("product/" + p.id + "/") + '">View</a></div>' +
    "</div></article>";
}
function designCard(d) {
  var g = garmentById(d.garment);
  return '<article class="p-card reveal">' +
    '<div class="p-media"><span class="p-tag">' + esc(d.mood) + "</span>" +
    '<span class="design-img" data-front="' + esc(d.img) + '" data-back="' + esc(d.back) + '">' + imgTag(d.img, d.name + " front view — demo imagery") + "</span></div>" +
    '<div class="p-body"><p class="p-cat">' + esc(d.code) + " · " + esc(d.cat) + " · Made to measure</p>" +
    '<h3 class="p-name">' + esc(d.name) + "</h3>" +
    '<p class="p-meta">' + esc(d.desc) + "</p>" +
    '<p class="p-price">From ' + taka(d.from) + '<br><span class="p-meta">Stitching ' + taka(g.stitch) + " + fabric (" + g.yards + " yards)</span></p>" +
    '<div class="p-actions"><button type="button" class="flip-btn" data-action="flip-design" aria-label="See back view of ' + esc(d.name) + '">See back view ⇄</button></div>' +
    '<div class="p-actions"><a class="btn btn-small" href="' + url("book/?design=" + d.code) + '">Order this design</a></div>' +
    "</div></article>";
}
function garmentSVG(fabricColor, garmentId) {
  var paths = {
    kurti: "M70 18 L95 10 Q110 24 125 10 L150 18 L166 52 L144 58 L148 190 L72 190 L76 58 L54 52 Z",
    threepiece: "M70 18 L95 10 Q110 24 125 10 L150 18 L166 52 L144 58 L150 150 L70 150 L76 58 L54 52 Z M82 150 L104 150 L102 205 L84 205 Z M116 150 L138 150 L136 205 L118 205 Z",
    dress: "M78 16 L98 10 Q110 22 122 10 L142 16 L156 48 L138 56 Q150 120 162 205 L58 205 Q70 120 82 56 L64 48 Z",
    other: "M78 16 L98 10 Q110 22 122 10 L142 16 L156 48 L138 56 Q152 125 164 208 L56 208 Q68 125 82 56 L64 48 Z"
  };
  var d = paths[garmentId] || paths.threepiece;
  return '<svg viewBox="0 0 220 220" role="img" aria-label="Outfit preview in chosen fabric">' +
    '<defs><pattern id="weave" width="9" height="9" patternUnits="userSpaceOnUse">' +
    '<rect width="9" height="9" fill="' + fabricColor + '"/>' +
    '<path d="M0 4.5 H9 M4.5 0 V9" stroke="rgba(255,255,255,.28)" stroke-width="1"/></pattern></defs>' +
    '<path d="' + d + '" fill="url(#weave)" stroke="#181512" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M95 12 Q110 30 125 12" fill="none" stroke="#b68d40" stroke-width="3"/>' +
    '<path d="M70 150 H150" stroke="#b68d40" stroke-width="2" stroke-dasharray="5 4"/>' +
    "</svg>";
}
function mathLinesHTML(m) {
  return '<div class="math-lines">' +
    '<div class="summary-row"><span>Stitching</span><span>' + taka(m.stitch) + "</span></div>" +
    '<div class="summary-row"><span>Fabric (' + taka(m.perYard) + "/yard × " + m.yards + " yards)</span><span>" + taka(m.fabric) + "</span></div>" +
    '<div class="summary-row"><span>Home visit</span><span>' + (m.visit ? taka(m.visit) + " (adjusted on order)" : "Free") + "</span></div>" +
    '<div class="summary-row total"><span>Total</span><span>' + taka(m.total) + "</span></div></div>";
}
function builderHTML(prefix) {
  var b = state.builder;
  var m = outfitMath(b.garment, b.fabric, b.service);
  var garments = DATA.garments.map(function (g) {
    return '<button type="button" class="chip' + (b.garment === g.id ? " sel" : "") + '" data-action="builder" data-key="garment" data-val="' + g.id + '">' + esc(g.name) + "<small>Stitching " + taka(g.stitch) + " · " + g.yards + " yards</small></button>";
  }).join("");
  var fabrics = DATA.fabrics.map(function (f) {
    return '<button type="button" class="chip' + (b.fabric === f.id ? " sel" : "") + '" data-action="builder" data-key="fabric" data-val="' + f.id + '"><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:' + f.color + ';border:1px solid #999;vertical-align:-2px;margin-right:.35rem"></span>' + esc(f.name) + "<small>" + (f.perYard ? taka(f.perYard) + "/yard" : "৳0") + "</small></button>";
  }).join("");
  var necks = DATA.necklines.map(function (n) {
    return '<button type="button" class="chip' + (b.neck === n ? " sel" : "") + '" data-action="builder" data-key="neck" data-val="' + esc(n) + '">' + esc(n) + "</button>";
  }).join("");
  var sleeves = DATA.sleeves.map(function (s) {
    return '<button type="button" class="chip' + (b.sleeve === s ? " sel" : "") + '" data-action="builder" data-key="sleeve" data-val="' + esc(s) + '">' + esc(s) + "</button>";
  }).join("");
  return '<div class="builder">' +
    '<div class="builder-preview"><p class="label">Your outfit preview</p>' +
    '<div id="' + prefix + 'Preview">' + garmentSVG(fabricById(b.fabric).color, b.garment) + "</div>" +
    '<p id="' + prefix + 'PreviewMeta">' + esc(garmentById(b.garment).name) + " · " + esc(fabricById(b.fabric).name) + " · " + esc(b.neck) + " · " + esc(b.sleeve) + "</p>" +
    '<p class="builder-price" id="' + prefix + 'Price" data-val="' + m.total + '">' + taka(m.total) + "</p>" +
    '<div id="' + prefix + 'Math">' + mathLinesHTML(m) + "</div>" +
    '<p class="p-meta">Made in 7–10 days + delivery 2–5 days (total 9–15 days)</p></div>' +
    "<div>" +
    '<div class="opt-group"><h3>1 · Garment</h3><div class="chip-row">' + garments + "</div></div>" +
    '<div class="opt-group"><h3>2 · Fabric (priced per yard)</h3><div class="chip-row">' + fabrics + "</div></div>" +
    '<div class="opt-group"><h3>3 · Neckline</h3><div class="chip-row">' + necks + "</div></div>" +
    '<div class="opt-group"><h3>4 · Sleeve</h3><div class="chip-row">' + sleeves + "</div></div>" +
    '<div class="opt-group"><h3>5 · Measurement</h3><div class="chip-row">' +
    '<button type="button" class="chip' + (b.service === "home" ? " sel" : "") + '" data-action="builder" data-key="service" data-val="home">Home visit<small>' + taka(DATA.visitFee) + ", adjusted on order</small></button>" +
    '<button type="button" class="chip' + (b.service === "outlet" ? " sel" : "") + '" data-action="builder" data-key="service" data-val="outlet">At outlet<small>Free</small></button>' +
    "</div></div>" +
    '<div class="p-actions"><a class="btn" href="' + url("book/?from=builder") + '">Book this outfit</a>' +
    '<button type="button" class="btn btn-outline" data-action="share-look">Share this look</button></div>' +
    "</div></div>";
}
function refreshBuilder(prefix) {
  var b = state.builder;
  var m = outfitMath(b.garment, b.fabric, b.service);
  var prev = document.getElementById(prefix + "Preview");
  if (prev) prev.innerHTML = garmentSVG(fabricById(b.fabric).color, b.garment);
  var meta = document.getElementById(prefix + "PreviewMeta");
  if (meta) meta.textContent = garmentById(b.garment).name + " · " + fabricById(b.fabric).name + " · " + b.neck + " · " + b.sleeve;
  var math = document.getElementById(prefix + "Math");
  if (math) math.innerHTML = mathLinesHTML(m);
  countUp(document.getElementById(prefix + "Price"), m.total);
  $$("[data-action='builder']").forEach(function (chip) {
    chip.classList.toggle("sel", String(b[chip.getAttribute("data-key")]) === chip.getAttribute("data-val"));
  });
}
function timelineHTML(current) {
  return '<div class="timeline">' + DATA.stages.map(function (s, i) {
    var cls = i < current ? "done" : (i === current ? "now" : "");
    var mark = i < current ? "✓" : String(i + 1);
    var note = i < current ? "Completed" : (i === current ? "In progress now" : "Coming next");
    return '<div class="tl-step ' + cls + '"><span class="tl-dot">' + mark + "</span><div><h3>" + esc(s) + "</h3><p>" + note + "</p></div></div>";
  }).join("") + "</div>";
}
function pageHero(title, sub, label) {
  return '<div class="page-hero"><p class="label">' + esc(label || "Dola Fashion") + "</p><h1>" + esc(title) + "</h1><p>" + esc(sub || "") + "</p></div>";
}
function accordion(title, body) {
  return '<div class="accordion"><button type="button" data-action="accordion" aria-expanded="false">' + esc(title) + "<span aria-hidden=\"true\">+</span></button>" +
  '<div class="acc-body" hidden>' + body + "</div></div>";
}

/* ---------------- HOME ---------------- */
function homePage() {
  var moods = [
    { name: "Eid", bn: "ঈদ", img: "assets/three-piece.jpg", note: "Festive three pieces & gowns" },
    { name: "Boishakh", bn: "বৈশাখ", img: "assets/fabric-jamdani.jpg", note: "Red, cream & Jamdani" },
    { name: "Wedding", bn: "বিয়ে", img: "assets/bridal.jpg", note: "Bridal & guest outfits" },
    { name: "Festive", bn: "উৎসব", img: "assets/fabric-silk.jpg", note: "Silk, Katan & shine" },
    { name: "Office", bn: "অফিস", img: "assets/kurti.jpg", note: "Smart everyday kurtis" },
    { name: "Everyday", bn: "প্রতিদিন", img: "assets/fabric-cotton.jpg", note: "Soft cotton comfort" }
  ];
  var moodCards = moods.map(function (m) {
    return '<a class="mood-card reveal" href="' + url("designs/?mood=" + encodeURIComponent(m.name)) + '">' + imgTag(m.img, m.name + " outfits — demo imagery") +
      "<div><h3>" + esc(m.name) + ' <span class="bn">' + esc(m.bn) + "</span></h3><p>" + esc(m.note) + "</p></div></a>";
  }).join("");
  var fabricCards = DATA.fabrics.filter(function (f) { return f.id !== "own"; }).map(function (f) {
    var media = f.img ? imgTag(f.img, f.name + " fabric — demo imagery") : "";
    return '<article class="fabric-card reveal"><div class="fabric-swatch" style="background:linear-gradient(140deg,' + f.color + ',#181512)">' + media + "</div>" +
      '<div class="fabric-body"><h3>' + esc(f.name) + "</h3><p>" + esc(f.note) + "</p>" +
      '<div class="fabric-foot"><strong>' + taka(f.perYard) + '<span class="p-meta"> / yard</span></strong>' +
      '<button type="button" class="plus-btn" data-action="pick-fabric" data-id="' + f.id + '" aria-label="Use ' + esc(f.name) + ' in my booking">+</button></div></div></article>';
  }).join("");
  var popular = DATA.products.slice(0, 4).map(productCard).join("");
  var popularDesigns = DATA.designs.slice(0, 6).map(designCard).join("");
  var lookRows = DATA.lookItems.map(function (it) {
    return '<div class="look-item" data-look-row="' + it.n + '"><span><strong>' + it.n + ".</strong> " + esc(it.name) + "</span><strong>" + taka(it.price) + "</strong></div>";
  }).join("");
  var hotspots = DATA.lookItems.map(function (it) {
    return '<button type="button" class="hotspot" style="left:' + it.x + "%;top:" + it.y + '%" data-action="hotspot" data-n="' + it.n + '" aria-label="Look item ' + it.n + ": " + esc(it.name) + '">' + it.n + "</button>";
  }).join("");
  var lookTotal = DATA.lookItems.reduce(function (s, i) { return s + i.price; }, 0);
  var reels = [
    { t: "Jamdani draping, up close", img: "assets/fabric-jamdani.jpg" },
    { t: "Stitching the finishing edge", img: "assets/tailor-work.jpg" },
    { t: "Bridal fitting day", img: "assets/bridal.jpg" },
    { t: "Eid three piece reveal", img: "assets/three-piece.jpg" }
  ].map(function (r, i) {
    return '<article class="reel-card reveal">' + imgTag(r.img, r.t + " — demo reel cover") +
      '<div class="reel-progress"><i><b style="animation-delay:' + (i * 0.7) + 's"></b></i><i></i><i></i></div>' +
      '<span class="reel-play" aria-hidden="true">▶</span>' +
      '<div class="reel-foot"><h3>' + esc(r.t) + '</h3><a class="btn btn-gold btn-small" href="' + url("book/") + '">Book this look</a></div></article>';
  }).join("");
  var reviews = DATA.testimonials.map(function (t) {
    return '<article class="card review-card reveal"><p class="stars" aria-hidden="true">★★★★★</p><p>“' + esc(t.text) + '”</p><p><strong>' + esc(t.name) + "</strong> · " + esc(t.area) + "</p></article>";
  }).join("");
  var zari = "";
  for (var zi = 0; zi < 14; zi++) {
    zari += '<i style="left:' + (4 + zi * 7) + "%;bottom:" + (8 + (zi % 5) * 9) + "%;animation-delay:" + (zi * 0.55) + 's"></i>';
  }
  var headline = "Custom outfits made for your measurements".split(" ").map(function (w, i) {
    var gold = (w === "measurements") ? ' class="word gold-shimmer"' : ' class="word"';
    return "<span" + gold + ' style="animation-delay:' + (0.9 + i * 0.13) + 's">' + esc(w) + "</span>";
  }).join(" ");
  return "" +
  '<section class="hero" id="hero"><div class="curtain left"></div><div class="curtain right"></div>' +
  '<div class="hero-media">' + imgTag("assets/hero-model.jpg", "Model wearing a custom Dola Fashion outfit — demo imagery") + "</div>" +
  '<div class="zari" aria-hidden="true">' + zari + "</div>" +
  '<div class="hero-inner"><p class="label" style="color:var(--gold)">Dola Fashion · Dhaka</p>' +
  "<h1>" + headline + "</h1>" +
  '<p class="hero-sub">Women\'s ready-to-wear and custom outfits with private home measurement by female staff across Dhaka. Honest prices, shown before you order. <span class="bn">আপনার মাপে, আপনার পছন্দে।</span></p>' +
  '<div class="hero-ctas"><a class="btn btn-gold" href="' + url("book/") + '">Book home measurement</a><a class="btn btn-outline-light" href="' + url("designs/") + '">Browse designs</a></div>' +
  '<p class="hero-note">Home visit ' + taka(DATA.visitFee) + " — adjusted against your confirmed order</p>" +
  '<div class="hero-stats"><span>8 areas in Dhaka</span><span>Female specialists</span><span>Stitched in 7–10 days</span><span>Cash on delivery</span></div>' +
  "</div></section>" +

  '<div class="trust-strip"><div class="trust-grid">' +
  '<div class="trust-item"><strong>8 areas</strong><span>Home measurement in Dhaka</span></div>' +
  '<div class="trust-item"><strong>7–10 days</strong><span>Custom stitching time</span></div>' +
  '<div class="trust-item"><strong>' + taka(DATA.visitFee) + '</strong><span>Visit fee, adjusted on order</span></div>' +
  '<div class="trust-item"><strong>9–15 days</strong><span>Honest total with delivery</span></div>' +
  "</div></div>" +

  '<section class="section"><div class="section-head center"><p class="label">Shop by mood</p><h2>Find your moment</h2><p>Six moods, one perfect fit. Tap a mood to see matching designs.</p></div>' +
  '<div class="grid grid-3">' + moodCards + "</div></section>" +

  '<section class="section story"><div class="story-grid">' +
  '<div class="story-media">' + imgTag("assets/tailor-work.jpg", "Tailor stitching a garment by hand — demo imagery") + "</div>" +
  '<div><p class="label">How it works</p><h2>From measurement to mirror</h2>' +
  '<div class="story-steps">' +
  '<div class="story-step"><b>1</b><div><h3>Measure</h3><p>A female specialist visits your home in 8 Dhaka areas — or meet us at the outlet.</p></div></div>' +
  '<div class="story-step"><b>2</b><div><h3>Cut</h3><p>Your fabric is cut to your measurements and chosen design.</p></div></div>' +
  '<div class="story-step"><b>3</b><div><h3>Stitch</h3><p>Careful stitching with a fitting check before finishing.</p></div></div>' +
  '<div class="story-step"><b>4</b><div><h3>Finish</h3><p>Quality check, then delivery — with one free fit adjustment within 7 days.</p></div></div>' +
  "</div></div></div></section>" +

  '<section class="section"><div class="section-head"><p class="label">Try the look</p><h2>One look, every piece priced</h2><p>Tap a number on the outfit to see each piece and its price. Add the full look to your bag in one tap. Demo imagery.</p></div>' +
  '<div class="look-wrap">' + imgTag("assets/bridal.jpg", "Bridal look with numbered pieces — demo imagery") + hotspots + "</div>" +
  '<div class="look-info">' + lookRows +
  '<div class="summary-row total"><span>Full look total</span><span>' + taka(lookTotal) + "</span></div>" +
  '<button type="button" class="btn btn-maroon btn-block" data-action="add-look">Add full look to bag</button>' +
  '<p class="p-meta" style="margin-top:.5rem">Sizes are chosen in your bag. This is a demo look with demo prices.</p></div></section>' +

  '<section class="section"><div class="section-head"><p class="label">Pick a fabric</p><h2>Fabric first, outfit follows</h2><p>Swipe through fabrics, priced per yard. Tap + and the fabric is carried into your booking.</p></div>' +
  '<div class="rail">' + fabricCards + "</div></section>" +

  '<section class="section"><div class="section-head"><p class="label">Outfit builder</p><h2>Build it. See the price.</h2><p>Stitching + fabric per yard × yards needed + visit. The full math is always on screen.</p></div>' +
  builderHTML("home") + "</section>" +

  '<section class="section"><div class="section-head"><p class="label">Popular designs</p><h2>Most-loved starting points</h2><p>Every card shows the from-price with stitching and fabric yards — the full picture, up front.</p></div>' +
  '<div class="grid grid-3">' + popularDesigns + '</div><p class="center" style="margin-top:1.2rem"><a class="btn btn-outline" href="' + url("designs/") + '">See all 12 designs</a></p></section>' +

  '<section class="section"><div class="section-head"><p class="label">Popular right now</p><h2>Ready to wear, ready to ship</h2><p>Ready Stock pieces ship in 2 working days. Custom pieces are stitched in 7–10 days — always labelled clearly.</p></div>' +
  '<div class="grid grid-4">' + popular + '</div><p class="center" style="margin-top:1.2rem"><a class="btn" href="' + url("shop/") + '">Shop all 19 products</a></p></section>' +

  '<section class="section"><div class="countdown"><p class="label">Eid collection</p><h2>Order early for Eid</h2>' +
  '<p>Custom outfits need 9–15 days in total. Count down with us and book your measurement in time.</p>' +
  '<div class="count-nums" id="eidCount"><div><b data-cd="d">–</b><span>Days</span></div><div><b data-cd="h">–</b><span>Hours</span></div><div><b data-cd="m">–</b><span>Minutes</span></div><div><b data-cd="s">–</b><span>Seconds</span></div></div>' +
  '<a class="btn btn-gold" href="' + url("book/") + '">Book Eid measurement</a><p class="p-meta" style="color:#eadfc6;margin-top:.6rem">Countdown to the next Eid al-Fitr (demo date).</p></div></section>' +

  '<section class="section"><div class="section-head"><p class="label">Dola reels · Demo</p><h2>Watch the craft</h2><p>Short demo reels from the stitching table. Book the look straight from the reel.</p></div>' +
  '<div class="rail">' + reels + "</div></section>" +

  '<section class="section"><div class="section-head center"><p class="label">Order tracking</p><h2>Eight stages, always the same eight</h2><p>Every order moves through the same 8 stages — on this page, in your account, and in our FAQ.</p></div>' +
  timelineHTML(3) +
  '<p class="center"><a class="btn btn-outline" href="' + url("track/") + '">Track your order</a></p></section>' +

  '<section class="section"><div class="section-head"><p class="label">Customer reviews</p><h2>What customers say</h2><p><span class="demo-tag">Demo reviews — sample text for this prototype</span></p></div>' +
  '<div class="grid grid-3">' + reviews + "</div></section>" +

  '<section class="section"><div class="grid grid-2">' +
  '<div class="card account-card reveal"><p class="label">Visit us</p><h2>Jamuna Future Park outlet</h2><p>' + esc(DATA.address) + "<br>Open 10 AM – 10 PM. Closed on the mall's weekly holiday — please call to confirm.</p>" +
  '<div class="p-actions"><a class="btn btn-small" href="' + url("outlet/") + '">Outlet details</a><a class="btn btn-outline btn-small" href="' + DATA.phoneHref + '">Call us</a></div></div>' +
  '<div class="card account-card reveal"><p class="label">Not sure which fabric?</p><h2>Take the 1-minute fabric quiz</h2><p>Three quick questions and we suggest the fabric that fits your day.</p>' +
  '<div class="p-actions"><a class="btn btn-gold btn-small" href="' + url("custom-dressmaking/?quiz=1") + '">Start the quiz</a></div></div>' +
  "</div></section>";
}

/* ---------------- SHOP ---------------- */
var shopState = { q: "", cat: "All", size: "All", fabric: "All", max: 15000, sort: "featured" };
function shopPage(params) {
  if (params && params.cat) shopState.cat = params.cat;
  var cats = ["All", "Three Piece", "Kurti", "Dresses", "Custom Outfits", "Accessories"];
  var catOpts = cats.map(function (c) { return '<option' + (shopState.cat === c ? " selected" : "") + ">" + c + "</option>"; }).join("");
  var fabricOpts = ["All"].concat(DATA.fabrics.filter(function (f) { return f.id !== "own"; }).map(function (f) { return f.name; })).map(function (f) {
    return '<option' + (shopState.fabric === f ? " selected" : "") + ">" + f + "</option>";
  }).join("");
  var sizeOpts = ["All", "S", "M", "L", "XL", "One size"].map(function (s) { return '<option' + (shopState.size === s ? " selected" : "") + ">" + s + "</option>"; }).join("");
  var recent = state.recent.map(productById).filter(Boolean);
  var recentHTML = recent.length ? '<section class="section" style="padding-top:0"><div class="section-head"><p class="label">Recently viewed</p><h2>Pick up where you left off</h2></div><div class="rail">' + recent.map(productCard).join("") + "</div></section>" : "";
  return pageHero("Shop ready-to-wear", "Every piece below is Ready Stock and ships in 2 working days. Looking for made-to-measure? See Custom Dressmaking.", "Dola Fashion Shop") +
  '<section class="section"><div class="shop-tools">' +
  '<div><div class="search-row"><input type="search" id="shopSearch" placeholder="Search products, e.g. jamdani" value="' + esc(shopState.q) + '" aria-label="Search products">' +
  '<select id="shopSort" aria-label="Sort products" style="min-height:48px;border:1.5px solid var(--line-strong);border-radius:999px;padding:.5rem .8rem;font:inherit;background:var(--surface)">' +
  '<option value="featured"' + (shopState.sort === "featured" ? " selected" : "") + ">Featured</option>" +
  '<option value="low"' + (shopState.sort === "low" ? " selected" : "") + ">Price: low to high</option>" +
  '<option value="high"' + (shopState.sort === "high" ? " selected" : "") + ">Price: high to low</option>" +
  '<option value="name"' + (shopState.sort === "name" ? " selected" : "") + ">Name A–Z</option></select></div>" +
  '<p class="result-count" id="shopCount" style="margin-top:.8rem"></p><div class="grid grid-3" id="shopGrid" style="margin-top:.8rem"></div></div>' +
  '<aside class="filter-box"><h3>Filter</h3>' +
  '<div class="field"><label for="fCat">Category</label><select id="fCat">' + catOpts + "</select></div>" +
  '<div class="field"><label for="fSize">Size</label><select id="fSize">' + sizeOpts + "</select></div>" +
  '<div class="field"><label for="fFabric">Fabric</label><select id="fFabric">' + fabricOpts + "</select></div>" +
  '<div class="field"><label for="fMax">Max price: <span id="fMaxLabel">' + taka(shopState.max) + '</span></label><input type="range" id="fMax" min="450" max="15000" step="50" value="' + shopState.max + '"></div>' +
  '<button type="button" class="btn btn-outline btn-small" data-action="clear-filters">Clear filters</button>' +
  '<p class="p-meta" style="margin-top:.8rem">All shop pieces are Ready Stock. For your own measurements, choose Custom Fit on a product or book custom stitching.</p></aside>' +
  "</div></section>" + recentHTML;
}
function renderShopGrid() {
  var grid = $("#shopGrid"); if (!grid) return;
  var list = DATA.products.filter(function (p) {
    if (shopState.cat !== "All" && p.cat !== shopState.cat) return false;
    if (shopState.size !== "All" && p.sizes.indexOf(shopState.size) === -1) return false;
    if (shopState.fabric !== "All" && p.fabric !== shopState.fabric) return false;
    if (p.price > shopState.max) return false;
    if (shopState.q) {
      var hay = (p.name + " " + p.cat + " " + p.fabric).toLowerCase();
      if (hay.indexOf(shopState.q.toLowerCase()) === -1) return false;
    }
    return true;
  });
  if (shopState.sort === "low") list.sort(function (a, b) { return a.price - b.price; });
  if (shopState.sort === "high") list.sort(function (a, b) { return b.price - a.price; });
  if (shopState.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
  $("#shopCount").textContent = list.length + (list.length === 1 ? " product" : " products") + " found";
  grid.innerHTML = list.length ? list.map(productCard).join("") :
    '<div class="empty-box"><h3>No products match</h3><p>Try a different search or clear the filters.</p><button type="button" class="btn btn-small" data-action="clear-filters">Clear filters</button></div>';
  initReveal();
}

/* ---------------- PRODUCT ---------------- */
function productPage(id) {
  var p = productById(id);
  if (!p) return notFoundPage("That product does not exist.");
  state.recent = [p.id].concat(state.recent.filter(function (x) { return x !== p.id; })).slice(0, 6);
  persist();
  var wished = state.wishlist.indexOf(p.id) > -1;
  var sizes = p.sizes.map(function (s) {
    return '<button type="button" class="size-chip" data-action="pick-size" data-size="' + s + '" aria-pressed="false">' + s + "</button>";
  }).join("") + (p.sizes[0] !== "One size" ? '<button type="button" class="size-chip" data-action="pick-size" data-size="Custom Fit" aria-pressed="false">Custom Fit</button>' : "");
  var colours = p.colours.map(function (c, i) {
    var sw = DATA.colours.filter(function (x) { return x.name === c; })[0];
    return '<button type="button" class="chip' + (i === 0 ? " sel" : "") + '" data-action="pick-colour" data-colour="' + esc(c) + '">' + (sw ? '<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:' + sw.hex + ';border:1px solid #999;vertical-align:-2px;margin-right:.35rem"></span>' : "") + esc(c) + "</button>";
  }).join("");
  var related = DATA.products.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 3);
  var waText = encodeURIComponent("Hello Dola Fashion, I want to ask about: " + p.name + " (" + taka(p.price) + ")");
  return '<section class="section"><p class="p-meta"><a href="' + url("shop/") + '">Shop</a> › ' + esc(p.cat) + " › " + esc(p.name) + "</p>" +
  '<div class="pd-grid">' +
  '<div class="pd-gallery"><div class="pd-main" id="pdMain" data-action="zoom" role="button" aria-label="Tap to zoom product image" tabindex="0">' + imgTag(p.img, p.name + " — demo imagery") + "</div>" +
  '<div class="pd-thumbs"><button type="button" class="sel" data-action="pd-view" data-view="Front">Front</button><button type="button" data-action="pd-view" data-view="Side">Side</button><button type="button" data-action="pd-view" data-view="Back">Back</button><button type="button" data-action="pd-view" data-view="Fabric close-up">Fabric close-up</button></div>' +
  '<p class="p-meta" style="padding:0 .8rem .8rem">Demo imagery · Tap the photo to zoom and see the weave.</p></div>' +
  "<div><p class=\"label\">Ready Stock · Ships in 2 working days</p>" +
  "<h1>" + esc(p.name) + "</h1>" +
  '<p class="p-price" style="font-size:1.4rem">' + (p.was ? "<s>" + taka(p.was) + "</s>" : "") + taka(p.price) + (p.was ? ' <span class="demo-tag" style="background:var(--rose)">Save ' + taka(p.was - p.price) + "</span>" : "") + "</p>" +
  "<p>" + esc(p.desc) + "</p>" +
  '<div class="opt-group"><h3>Colour</h3><div class="chip-row" id="pdColours">' + colours + "</div></div>" +
  '<div class="opt-group"><h3>Size <span class="req">*</span></h3><div class="size-row" id="pdSizes">' + sizes + "</div>" +
  '<button type="button" class="flip-btn" data-action="size-guide">Size guide</button>' +
  '<p class="p-meta" id="customFitNote" hidden>Custom Fit: stitched to your measurements at the base stitching price — no extra charge. Takes 7–10 days + delivery. <a href="' + url("book/") + '">Book a measurement</a></p>' +
  '<p class="err-msg" id="sizeErr" style="color:var(--err);display:none">Please choose a size first.</p></div>' +
  '<div class="opt-group"><h3>Quantity</h3><span class="qty-row"><button type="button" data-action="qty" data-d="-1" aria-label="Decrease quantity">−</button><span id="pdQty">1</span><button type="button" data-action="qty" data-d="1" aria-label="Increase quantity">+</button></span></div>' +
  '<div class="p-actions"><button type="button" class="btn" data-action="add-bag-pd" data-id="' + p.id + '">Add to bag</button>' +
  '<button type="button" class="btn btn-gold" data-action="buy-now" data-id="' + p.id + '">Buy now</button>' +
  '<button type="button" class="btn btn-outline" data-action="wish" data-id="' + p.id + '">' + (wished ? "♥ Saved" : "♡ Wishlist") + "</button></div>" +
  '<div class="p-actions"><a class="btn btn-outline" href="' + DATA.whatsapp + "?text=" + waText + '" target="_blank" rel="noopener">Ask on WhatsApp</a></div>' +
  '<div style="margin-top:1.2rem">' +
  accordion("Fabric & care", esc(p.fabric) + ". Gentle hand wash or dry clean for silk, Katan and Jamdani. Iron on low heat, inside out.") +
  accordion("Delivery", "Ready Stock ships in 2 working days. Delivery " + taka(DATA.delivery.dhaka) + " inside Dhaka, " + taka(DATA.delivery.outside) + " outside Dhaka. Cash on delivery available. Custom Fit orders take 7–10 days to stitch plus 2–5 days delivery.") +
  accordion("Exchange", "Ready products can be exchanged within 7 days if unworn and unused. Custom-stitched pieces include one free fit adjustment within 7 days.") +
  "</div></div></div>" +
  '<div class="section-head" style="margin-top:2rem"><p class="label">You may also like</p><h2>More in ' + esc(p.cat) + "</h2></div>" +
  '<div class="grid grid-3">' + related.map(productCard).join("") + "</div></section>";
}

/* ---------------- DESIGNS ---------------- */
function designsPage(params) {
  var moods = ["All", "Eid", "Boishakh", "Wedding", "Festive", "Office", "Everyday"];
  var active = (params && params.mood) || "All";
  var chips = moods.map(function (m) {
    return '<button type="button" class="chip' + (m === active ? " sel" : "") + '" data-action="design-filter" data-mood="' + m + '">' + m + "</button>";
  }).join("");
  var list = DATA.designs.filter(function (d) { return active === "All" || d.mood === active; });
  return pageHero("Custom designs", "Twelve starting points for your made-to-measure outfit. From-prices include stitching and fabric yards.", "Made to measure") +
  '<section class="section"><div class="chip-row" style="margin-bottom:1.2rem">' + chips + "</div>" +
  '<p class="result-count">' + list.length + (list.length === 1 ? " design" : " designs") + "</p>" +
  '<div class="grid grid-3" style="margin-top:1rem">' + list.map(designCard).join("") + "</div>" +
  '<div class="card account-card" style="margin-top:1.6rem"><h2>Have your own design in mind?</h2><p>Upload a reference photo during booking and we will stitch from your picture. Stitching starts at ' + taka(500) + " for a kurti.</p>" +
  '<a class="btn" href="' + url("book/") + '">Book with my photo</a></div></section>';
}

/* ---------------- CUSTOM ---------------- */
function customPage() {
  var stitchRows = DATA.garments.map(function (g) {
    return "<tr><td>" + esc(g.name) + "</td><td>" + g.yards + " yards</td><td>" + taka(g.stitch) + "</td></tr>";
  }).join("");
  var fabricRows = DATA.fabrics.map(function (f) {
    return "<tr><td>" + esc(f.name) + "</td><td>" + (f.perYard ? taka(f.perYard) : "৳0") + "</td></tr>";
  }).join("");
  var areas = DATA.areas.map(function (a) { return '<span class="chip" style="cursor:default">' + esc(a) + "</span>"; }).join("");
  var faqHTML = DATA.faqs.map(function (f) { return accordion(f.q, esc(f.a)); }).join("");
  return pageHero("Custom dressmaking", "Transparent stitching and per-yard fabric prices. Stitched in 7–10 days, delivered in 2–5 more — an honest 9–15 days in total.", "Made for your measurements") +
  '<section class="section"><div class="grid grid-2">' +
  '<div><h2>Base stitching & fabric needed</h2><table class="price-table"><thead><tr><th>Garment</th><th>Fabric needed</th><th>Stitching</th></tr></thead><tbody>' + stitchRows + "</tbody></table></div>" +
  '<div><h2>Fabric prices (per yard)</h2><table class="price-table"><thead><tr><th>Fabric</th><th>Per yard</th></tr></thead><tbody>' + fabricRows + "</tbody></table>" +
  '<p class="p-meta" style="margin-top:.6rem">Total = stitching + (per-yard price × yards) + ৳200 home visit. Bringing your own fabric? Fabric cost is ৳0.</p></div>' +
  "</div>" +
  '<div class="card account-card" style="margin-top:1.4rem"><h2>Home measurement areas</h2><p>A female measurement specialist visits these 8 areas. The visit fee is ' + taka(DATA.visitFee) + ", adjusted against your confirmed order.</p>" +
  '<div class="chip-row">' + areas + "</div>" +
  '<p style="margin-top:.8rem">Outside these areas? Visit our <a href="' + url("outlet/") + '">Jamuna Future Park outlet</a> for a free measurement, or ask us on <a href="' + DATA.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a>.</p></div>' +
  '<div class="section-head" style="margin-top:2rem"><p class="label">Outfit builder</p><h2>See your total before you book</h2></div>' +
  builderHTML("custom") +
  '<div class="section-head" style="margin-top:2.2rem" id="quiz"><p class="label">Fabric quiz</p><h2>Find your fabric in 3 questions</h2></div>' +
  '<div class="card account-card" id="quizBox">' + quizHTML() + "</div>" +
  '<div class="section-head" style="margin-top:2.2rem"><p class="label">Measurement guide</p><h2>What we measure, and why</h2><p>Tap a point on the figure to learn each measurement. Our specialist takes these for you — this guide just helps you follow along.</p></div>' +
  measureGuideHTML() +
  '<div class="section-head" style="margin-top:2.2rem"><p class="label">Questions</p><h2>Custom dressmaking FAQ</h2></div>' + faqHTML +
  '<div class="card account-card" style="margin-top:1.4rem"><h2>Alterations</h2><p>Need a ready outfit adjusted? Simple alterations (hem, waist, sleeve) are available at the outlet. Bring the garment and we will quote before we start — no surprise charges. (Demo service note.)</p>' +
  '<a class="btn" href="' + url("book/") + '">Book a measurement</a></div></section>';
}
var MEASURE_POINTS = [
  { id: "bust", name: "Bust", x: 50, y: 26, text: "Measured around the fullest part of the chest. Decides how the bodice fits." },
  { id: "waist", name: "Waist", x: 50, y: 42, text: "Around the natural waistline, where the body bends. Sets the garment's shape." },
  { id: "hip", name: "Hip", x: 50, y: 56, text: "Around the fullest part of the hips. Keeps skirts and trousers comfortable." },
  { id: "shoulder", name: "Shoulder", x: 32, y: 18, text: "From one shoulder point to the other. Keeps sleeves sitting correctly." },
  { id: "sleeve", name: "Sleeve length", x: 22, y: 38, text: "From shoulder to wrist, with the arm slightly bent. Decides sleeve finishing." },
  { id: "length", name: "Garment length", x: 50, y: 86, text: "From shoulder to your chosen hem. We confirm the length with you before cutting." }
];
function measureGuideHTML() {
  var spots = MEASURE_POINTS.map(function (m, i) {
    return '<button type="button" class="hotspot' + (i === 0 ? " sel" : "") + '" style="left:' + m.x + "%;top:" + m.y + '%" data-action="measure-point" data-id="' + m.id + '" aria-label="' + esc(m.name) + ' measurement">' + (i + 1) + "</button>";
  }).join("");
  var list = MEASURE_POINTS.map(function (m, i) {
    return '<button type="button" class="chip' + (i === 0 ? " sel" : "") + '" data-action="measure-point" data-id="' + m.id + '">' + (i + 1) + ". " + esc(m.name) + "</button>";
  }).join("");
  return '<div class="measure-wrap"><div class="measure-fig">' +
  '<svg viewBox="0 0 200 260" role="img" aria-label="Body measurement diagram" style="width:100%">' +
  '<circle cx="100" cy="26" r="16" fill="none" stroke="#181512" stroke-width="2.5"/>' +
  '<path d="M100 42 L100 120 M100 60 L58 96 M100 60 L142 96 M100 120 L74 220 M100 120 L126 220" stroke="#181512" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
  '<path d="M64 84 H136 M70 108 H130 M68 140 H132" stroke="#b68d40" stroke-width="2" stroke-dasharray="5 4"/>' +
  "</svg>" + spots + "</div>" +
  '<div class="measure-info"><h3 id="measureName">' + esc(MEASURE_POINTS[0].name) + '</h3><p id="measureText">' + esc(MEASURE_POINTS[0].text) + "</p>" +
  '<div class="measure-list">' + list + "</div>" +
  '<p class="p-meta" style="margin-top:1rem">Your measurements are kept for 6 months so reordering is easy, and deleted on request. See our <a href="' + url("privacy/") + '">privacy policy</a>.</p></div></div>';
}
var QUIZ = [
  { q: "When will you wear it most?", opts: [{ t: "Every day", f: "cotton" }, { t: "Office & outings", f: "linen" }, { t: "Festivals & events", f: "jamdani" }, { t: "Evenings & parties", f: "silk" }] },
  { q: "How should it feel?", opts: [{ t: "Soft & breathable", f: "cotton" }, { t: "Light & flowing", f: "georgette" }, { t: "Rich & shiny", f: "katan" }, { t: "Sheer & festive", f: "organza" }] },
  { q: "Your budget per yard?", opts: [{ t: "Under ৳1,100", f: "cotton" }, { t: "৳1,100–৳2,400", f: "georgette" }, { t: "৳2,400–৳3,800", f: "silk" }, { t: "Best quality first", f: "jamdani" }] }
];
function quizHTML() {
  var qz = state.quiz;
  if (qz.step >= QUIZ.length) {
    var counts = {};
    qz.answers.forEach(function (f) { counts[f] = (counts[f] || 0) + 1; });
    var best = qz.answers[0], bestN = 0;
    Object.keys(counts).forEach(function (k) { if (counts[k] > bestN) { bestN = counts[k]; best = k; } });
    var f = fabricById(best);
    return '<p class="label">Your fabric match</p><h3 style="font-size:1.5rem">' + esc(f.name) + " · " + taka(f.perYard) + "/yard</h3>" +
    "<p>" + esc(f.note) + "</p>" +
    '<div class="p-actions"><button type="button" class="btn" data-action="pick-fabric" data-id="' + f.id + '">Use ' + esc(f.name) + ' in my booking</button>' +
    '<button type="button" class="btn btn-outline" data-action="quiz-restart">Retake quiz</button></div>';
  }
  var q = QUIZ[qz.step];
  var opts = q.opts.map(function (o) {
    return '<button type="button" class="chip" data-action="quiz-answer" data-f="' + o.f + '">' + esc(o.t) + "</button>";
  }).join("");
  return '<p class="label">Question ' + (qz.step + 1) + " of " + QUIZ.length + "</p><h3>" + esc(q.q) + '</h3><div class="chip-row" style="margin-top:.8rem">' + opts + "</div>";
}

/* ---------------- BOOKING ---------------- */
function newBooking(params) {
  var b = {
    step: 1, service: "home", garment: "threepiece", design: "", ownPhoto: "",
    fabric: "silk", colour: "Maroon", neck: "Round neck", sleeve: "Three-quarter sleeve",
    notes: "", name: "", phone: "", email: "", area: "", address: "", date: "", time: "",
    agreed: false, done: false, orderNo: ""
  };
  if (params && params.design && designByCode(params.design)) {
    b.design = params.design;
    b.garment = designByCode(params.design).garment;
  }
  if (params && params.fabric && fabricById(params.fabric)) b.fabric = params.fabric;
  if (params && params.from === "builder") {
    b.garment = state.builder.garment; b.fabric = state.builder.fabric;
    b.neck = state.builder.neck; b.sleeve = state.builder.sleeve;
    b.service = state.builder.service;
  }
  return b;
}
function bookPage(params) {
  if (!state.booking || state.booking.done) state.booking = newBooking(params || {});
  else if (params && params.design && designByCode(params.design)) {
    state.booking.design = params.design;
    state.booking.garment = designByCode(params.design).garment;
  }
  return '<section class="section"><div class="section-head"><p class="label">Book measurement</p><h1>Book in 7 easy steps</h1>' +
  "<p>Your price math is visible from the first step — stitching + fabric per yard × yards + visit. This is a demo booking; no real appointment is created.</p></div>" +
  '<div id="bookRoot">' + bookingHTML() + "</div></section>";
}
function bookingHTML() {
  var b = state.booking;
  var labels = ["Service", "Garment", "Design", "Fabric & style", "Your details", "Confirm", "Fit preview"];
  var dots = labels.map(function (l, i) {
    var n = i + 1;
    var cls = n < b.step ? "done" : (n === b.step ? "now" : "");
    return '<span class="step-dot ' + cls + '"><i>' + (n < b.step ? "✓" : n) + "</i>" + l + "</span>";
  }).join("");
  var m = outfitMath(b.garment, b.fabric, b.service);
  var summary = '<div class="sticky-summary"><span>Estimated total<br><small>Stitching ' + taka(m.stitch) + " + Fabric " + taka(m.fabric) + (m.visit ? " + Visit " + taka(m.visit) : "") + "</small></span><b>" + taka(m.total) + "</b></div>";
  var body = "";
  if (b.done) {
    body = '<div class="card account-card center"><p class="label">Demo booking confirmed</p><h2>Thank you, ' + esc(b.name || "friend") + "!</h2>" +
    "<p>Your demo booking number is <strong>" + esc(b.orderNo) + "</strong>.</p>" +
    '<div class="summary-box" style="text-align:left"><h3>What happens next (real launch)</h3><ul>' +
    "<li>We call <strong>" + esc(b.phone) + "</strong> within one working day to confirm your " + (b.service === "home" ? "home visit in " + esc(b.area) : "outlet visit") + " on " + esc(b.date) + " at " + esc(b.time) + ".</li>" +
    "<li>Your specialist takes your measurements (about 20 minutes).</li>" +
    "<li>Stitching takes 7–10 days; delivery 2–5 more days (9–15 days total).</li>" +
    "<li>Pay on delivery, or 30% advance for bridal/large orders.</li></ul>" +
    '<p class="p-meta">Demo note: no real booking, call or SMS was created by this demo.</p></div>' +
    '<div class="p-actions" style="justify-content:center"><a class="btn" href="' + url("track/?order=" + b.orderNo) + '">Track this order</a><a class="btn btn-outline" href="' + url("shop/") + '">Continue shopping</a></div></div>';
    return '<div class="step-thread">' + dots + "</div>" + body;
  }
  if (b.step === 1) {
    var svc = [
      { id: "home", name: "Home measurement", price: taka(DATA.visitFee), desc: "A female specialist visits your home in our 8 Dhaka areas. Fee adjusted against your confirmed order." },
      { id: "existing", name: "Use my saved measurements", price: "Free", desc: "For returning customers with measurements saved in the last 6 months (demo)." },
      { id: "outlet", name: "Outlet measurement", price: "Free", desc: "Visit our Jamuna Future Park outlet, 10 AM – 10 PM." }
    ].map(function (s) {
      return '<button type="button" class="pick-card' + (b.service === s.id ? " sel" : "") + '" data-action="book-pick" data-key="service" data-val="' + s.id + '"><span><h3>' + s.name + "</h3><p>" + s.desc + '</p></span><span class="pick-price">' + s.price + "</span></button>";
    }).join("");
    body = "<h2>Step 1 · How shall we measure you?</h2>" + svc;
  } else if (b.step === 2) {
    body = "<h2>Step 2 · What are we stitching?</h2>" + DATA.garments.map(function (g) {
      return '<button type="button" class="pick-card' + (b.garment === g.id ? " sel" : "") + '" data-action="book-pick" data-key="garment" data-val="' + g.id + '"><span><h3>' + esc(g.name) + "</h3><p>Needs about " + g.yards + ' yards of fabric.</p></span><span class="pick-price">' + taka(g.stitch) + "</span></button>";
    }).join("");
  } else if (b.step === 3) {
    var dlist = DATA.designs.filter(function (d) { return d.garment === b.garment; });
    if (!dlist.length) dlist = DATA.designs;
    body = "<h2>Step 3 · Choose a design</h2><p>Showing designs for your " + esc(garmentById(b.garment).name) + ". Or upload your own reference photo.</p>" +
    '<div class="grid grid-3">' + dlist.map(function (d) {
      return '<article class="p-card"><div class="p-media">' + imgTag(d.img, d.name + " — demo imagery") + '</div><div class="p-body"><p class="p-cat">' + d.code + '</p><h3 class="p-name">' + esc(d.name) + "</h3>" +
      '<p class="p-meta">From ' + taka(d.from) + " incl. fabric</p>" +
      '<button type="button" class="btn ' + (b.design === d.code ? "btn-gold" : "") + ' btn-small" data-action="book-pick" data-key="design" data-val="' + d.code + '">' + (b.design === d.code ? "Selected ✓" : "Choose this design") + "</button></div></article>";
    }).join("") + "</div>" +
    '<div class="field" style="margin-top:1rem"><label for="ownPhoto">Or upload your reference photo (optional)</label><input type="file" id="ownPhoto" accept="image/*" data-action-file="own-photo"><p class="p-meta">Demo: the photo stays on your device and is not uploaded.</p><p class="p-meta" id="ownPhotoName">' + (b.ownPhoto ? "Chosen: " + esc(b.ownPhoto) : "") + "</p></div>";
  } else if (b.step === 4) {
    body = "<h2>Step 4 · Fabric & style</h2>" +
    '<div class="opt-group"><h3>Fabric (per yard)</h3><div class="chip-row">' +
    DATA.fabrics.map(function (f) {
      return '<button type="button" class="chip' + (b.fabric === f.id ? " sel" : "") + '" data-action="book-pick" data-key="fabric" data-val="' + f.id + '">' + esc(f.name) + "<small>" + (f.perYard ? taka(f.perYard) + "/yard" : "৳0") + "</small></button>";
    }).join("") + "</div>" +
    '<div class="summary-box" style="margin-top:.8rem">' + mathLinesHTML(m) + "</div></div>" +
    '<div class="opt-group"><h3>Colour</h3><div class="chip-row">' + DATA.colours.map(function (c) {
      return '<button type="button" class="chip' + (b.colour === c.name ? " sel" : "") + '" data-action="book-pick" data-key="colour" data-val="' + esc(c.name) + '"><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:' + c.hex + ';border:1px solid #999;vertical-align:-2px;margin-right:.35rem"></span>' + esc(c.name) + "</button>";
    }).join("") + "</div></div>" +
    '<div class="opt-group"><h3>Neckline</h3><div class="chip-row">' + DATA.necklines.map(function (n) {
      return '<button type="button" class="chip' + (b.neck === n ? " sel" : "") + '" data-action="book-pick" data-key="neck" data-val="' + esc(n) + '">' + esc(n) + "</button>";
    }).join("") + "</div></div>" +
    '<div class="opt-group"><h3>Sleeve</h3><div class="chip-row">' + DATA.sleeves.map(function (s) {
      return '<button type="button" class="chip' + (b.sleeve === s ? " sel" : "") + '" data-action="book-pick" data-key="sleeve" data-val="' + esc(s) + '">' + esc(s) + "</button>";
    }).join("") + "</div></div>" +
    '<div class="field"><label for="bookNotes">Special instructions (optional)</label><textarea id="bookNotes" placeholder="e.g. extra length, pocket on one side">' + esc(b.notes) + "</textarea></div>";
  } else if (b.step === 5) {
    var today = new Date().toISOString().slice(0, 10);
    var areaOpts = '<option value="">Choose your area</option>' + DATA.areas.map(function (a) {
      return '<option' + (b.area === a ? " selected" : "") + ">" + a + "</option>";
    }).join("");
    var timeOpts = '<option value="">Choose a time</option>' + DATA.times.map(function (t2) {
      return '<option' + (b.time === t2 ? " selected" : "") + ">" + t2 + "</option>";
    }).join("");
    body = "<h2>Step 5 · Your details</h2><p>Fields marked <span class=\"req\">*</span> are required. Nothing is prefilled — your details stay yours.</p>" +
    '<form id="bookDetails" novalidate><div class="form-grid">' +
    '<div class="field"><label for="bkName">Full name <span class="req">*</span></label><input id="bkName" required data-validate="text" autocomplete="name" value="' + esc(b.name) + '" placeholder="Your name"><p class="err-msg"></p></div>' +
    '<div class="field"><label for="bkPhone">Mobile number <span class="req">*</span></label><input id="bkPhone" required data-validate="phone" inputmode="tel" autocomplete="tel" value="' + esc(b.phone) + '" placeholder="01XXXXXXXXX"><p class="err-msg"></p></div>' +
    '<div class="field"><label for="bkEmail">Email (optional)</label><input id="bkEmail" data-validate="email" type="email" autocomplete="email" value="' + esc(b.email) + '" placeholder="you@example.com"><p class="err-msg"></p></div>' +
    (b.service === "home" ?
      '<div class="field"><label for="bkArea">Area <span class="req">*</span></label><select id="bkArea" required data-validate="text">' + areaOpts + '</select><p class="err-msg"></p><p class="p-meta">Home visits cover these 8 areas. Outside them, choose outlet measurement or ask on WhatsApp.</p></div>' +
      '<div class="field"><label for="bkAddress">Home address <span class="req">*</span></label><input id="bkAddress" required data-validate="text" autocomplete="street-address" value="' + esc(b.address) + '" placeholder="House, road, block"><p class="err-msg"></p></div>'
      : '<div class="field"><label>Measurement place</label><input value="Jamuna Future Park outlet" disabled></div>') +
    '<div class="field"><label for="bkDate">Preferred date <span class="req">*</span></label><input id="bkDate" type="date" required data-validate="future-date" min="' + today + '" value="' + esc(b.date) + '"><p class="err-msg"></p></div>' +
    '<div class="field"><label for="bkTime">Preferred time <span class="req">*</span></label><select id="bkTime" required data-validate="text">' + timeOpts + '</select><p class="err-msg"></p></div>' +
    "</div></form>";
  } else if (b.step === 6) {
    var dsgn = b.design ? designByCode(b.design) : null;
    body = "<h2>Step 6 · Confirm your booking</h2>" +
    '<div class="summary-box">' +
    '<div class="summary-row"><span>Service</span><span>' + (b.service === "home" ? "Home measurement (" + esc(b.area) + ")" : b.service === "outlet" ? "Outlet measurement" : "Saved measurements") + "</span></div>" +
    '<div class="summary-row"><span>Garment</span><span>' + esc(garmentById(b.garment).name) + "</span></div>" +
    '<div class="summary-row"><span>Design</span><span>' + (dsgn ? esc(dsgn.name) + " (" + dsgn.code + ")" : b.ownPhoto ? "Your photo: " + esc(b.ownPhoto) : "To be decided with specialist") + "</span></div>" +
    '<div class="summary-row"><span>Fabric</span><span>' + esc(fabricById(b.fabric).name) + " · " + esc(b.colour) + "</span></div>" +
    '<div class="summary-row"><span>Style</span><span>' + esc(b.neck) + " · " + esc(b.sleeve) + "</span></div>" +
    '<div class="summary-row"><span>Appointment</span><span>' + esc(b.date) + " · " + esc(b.time) + "</span></div>" +
    mathLinesHTML(m) +
    '<p class="p-meta">Timeline: stitching 7–10 days + delivery 2–5 days = 9–15 days total. Bridal/large orders: 30% advance (demo policy). Reschedule free up to 24 hours before your visit.</p></div>' +
    '<div class="field" style="margin-top:1rem"><label><input type="checkbox" id="bkAgree" ' + (b.agreed ? "checked" : "") + ' style="width:auto;min-height:auto;margin-right:.4rem"> I agree to the <a href="' + url("terms/") + '">terms</a> and understand this is a demo booking. <span class="req">*</span></label><p class="err-msg" id="agreeErr">Please tick the box to continue.</p></div>';
  } else if (b.step === 7) {
    body = "<h2>Step 7 · Fit preview</h2><p>Here is your outfit in " + esc(fabricById(b.fabric).name) + ". Approve it, or tell us what to change — your specialist confirms everything at measurement.</p>" +
    '<div class="builder-preview" style="max-width:420px;margin:0 auto">' + garmentSVG(fabricById(b.fabric).color, b.garment) +
    "<p>" + esc(garmentById(b.garment).name) + " · " + esc(b.colour) + " · " + esc(b.neck) + " · " + esc(b.sleeve) + "</p>" +
    '<p class="builder-price">' + taka(m.total) + "</p>" + mathLinesHTML(m) + "</div>" +
    '<div class="p-actions" style="justify-content:center;margin-top:1rem"><button type="button" class="btn" data-action="book-approve">Approve & confirm booking</button>' +
    '<button type="button" class="btn btn-outline" data-action="book-goto" data-step="4">Request changes</button></div>';
  }
  var nav = "";
  if (b.step < 7) {
    nav = '<div class="p-actions" style="margin-top:1.2rem;justify-content:space-between">' +
      (b.step > 1 ? '<button type="button" class="btn btn-outline" data-action="book-back">← Back</button>' : "<span></span>") +
      '<button type="button" class="btn" data-action="book-next">' + (b.step === 6 ? "Continue to fit preview" : "Continue") + " →</button></div>";
  } else {
    nav = '<div class="p-actions" style="margin-top:1.2rem"><button type="button" class="btn btn-outline" data-action="book-back">← Back to confirm</button></div>';
  }
  return '<div class="step-thread">' + dots + "</div>" + body + summary + nav;
}
function refreshBooking() {
  var root = $("#bookRoot");
  if (root) { root.innerHTML = bookingHTML(); initReveal(); window.scrollTo({ top: 0, behavior: "smooth" }); }
}

/* ---------------- BAG / CHECKOUT ---------------- */
function bagItemHTML(i) {
  var sizes = i.sizes && i.sizes.length ? i.sizes : ["S", "M", "L", "XL", "Custom Fit"];
  var sizeOpts = sizes.map(function (s) {
    return '<option' + (i.size === s ? " selected" : "") + ">" + s + "</option>";
  }).join("");
  return '<div class="bag-item"><div class="bag-thumb">' + imgTag(i.img, i.name) + "</div>" +
  "<div style=\"flex:1\"><h3>" + esc(i.name) + '</h3><p class="p-meta">' + taka(i.price) + " each</p>" +
  '<div class="bag-controls"><span class="qty-row"><button type="button" data-action="bag-qty" data-key="' + esc(i.key) + '" data-d="-1" aria-label="Decrease quantity">−</button><span>' + i.qty + '</span><button type="button" data-action="bag-qty" data-key="' + esc(i.key) + '" data-d="1" aria-label="Increase quantity">+</button></span>' +
  '<select data-action-change="bag-size" data-key="' + esc(i.key) + '" aria-label="Change size">' + sizeOpts + "</select>" +
  '<button type="button" class="remove-btn" data-action="bag-remove" data-key="' + esc(i.key) + '">Remove</button></div>' +
  '<p><strong>' + taka(i.price * i.qty) + "</strong></p></div></div>";
}
function renderBag() {
  var box = $("#bagItems"), foot = $("#bagFoot");
  $("#bagCountLabel").textContent = bagCount() ? "(" + bagCount() + ")" : "";
  if (!state.bag.length) {
    box.innerHTML = '<div class="empty-box"><h3>Your bag is empty</h3><p>Add something beautiful from the shop.</p><a class="btn btn-small" href="' + url("shop/") + '" data-action="close-bag">Go to shop</a></div>';
    foot.innerHTML = "";
    return;
  }
  box.innerHTML = state.bag.map(bagItemHTML).join("");
  foot.innerHTML = '<div class="summary-row total"><span>Subtotal</span><span>' + taka(bagSubtotal()) + "</span></div>" +
  '<p class="p-meta">Delivery and coupon are calculated at checkout.</p>' +
  '<a class="btn btn-block" href="' + url("checkout/") + '" data-action="close-bag">Checkout</a>' +
  '<a class="btn btn-outline btn-block" href="' + url("bag/") + '" data-action="close-bag" style="margin-top:.5rem">View full bag</a>';
}
function openBag() { renderBag(); $("#bagDrawer").classList.add("open"); $("#bagDrawer").setAttribute("aria-hidden", "false"); }
function closeBag() { var d = $("#bagDrawer"); if (d) { d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); } }
function addToBagSilent(item) {
  item.key = item.id + "|" + item.size;
  var found = null;
  state.bag.forEach(function (i) { if (i.key === item.key) found = i; });
  if (found) found.qty += item.qty; else state.bag.push(item);
}
function addToBag(item, fromEl) {
  addToBagSilent(item);
  persist(); updateBadges(false); renderBag();
  if (fromEl) flyToBag(fromEl);
  toast(item.name + " (" + item.size + ") added to bag");
}
function bagPage() {
  if (!state.bag.length) {
    return pageHero("Your bag", "Your bag is empty for now.", "Bag") +
    '<section class="section"><div class="empty-box"><h2>Nothing here yet</h2><p>Browse ready-to-wear or design your own outfit.</p><div class="p-actions" style="justify-content:center"><a class="btn" href="' + url("shop/") + '">Shop now</a><a class="btn btn-outline" href="' + url("designs/") + '">See designs</a></div></div></section>';
  }
  return pageHero("Your bag", "Change sizes and quantities here — nothing is locked until checkout.", "Bag") +
  '<section class="section"><div class="card account-card">' + state.bag.map(bagItemHTML).join("") +
  '<div class="summary-row total"><span>Subtotal</span><span>' + taka(bagSubtotal()) + "</span></div>" +
  '<div class="p-actions" style="margin-top:1rem"><a class="btn" href="' + url("checkout/") + '">Checkout</a><a class="btn btn-outline" href="' + url("shop/") + '">Continue shopping</a></div></div></section>';
}
function checkoutPage() {
  if (state.lastOrder && state.lastOrder.justPlaced) {
    var o = state.lastOrder;
    return '<section class="section"><div class="card account-card center"><p class="label">Demo order placed</p><h1>Order ' + esc(o.no) + " confirmed (demo)</h1>" +
    "<p>Thank you, " + esc(o.name) + ". In a real launch we would call " + esc(o.phone) + " to confirm, then dispatch Ready Stock within 2 working days.</p>" +
    '<div class="summary-box" style="text-align:left"><div class="summary-row"><span>Items</span><span>' + o.count + '</span></div><div class="summary-row"><span>Delivery</span><span>' + taka(o.delivery) + '</span></div><div class="summary-row total"><span>Total paid on delivery</span><span>' + taka(o.total) + "</span></div>" +
    '<p class="p-meta">Payment method (demo): ' + esc(o.pay) + ". No real payment was taken.</p></div>" +
    '<div class="p-actions" style="justify-content:center"><a class="btn" href="' + url("track/?order=" + o.no) + '">Track this order</a><a class="btn btn-outline" href="' + url("shop/") + '">Keep shopping</a></div></div></section>';
  }
  if (!state.bag.length) {
    return pageHero("Checkout", "Your bag is empty, so there is nothing to check out yet.", "Checkout") +
    '<section class="section"><div class="empty-box"><h2>Add something first</h2><a class="btn" href="' + url("shop/") + '">Go to shop</a></div></section>';
  }
  var districtOpts = '<option value="">Choose district</option>' + DATA.districts.map(function (d) { return "<option>" + esc(d) + "</option>"; }).join("");
  return pageHero("Checkout", "Demo checkout — no real payment is taken. Try coupon DOLA10 for 10% off.", "Almost done") +
  '<section class="section"><div class="pd-grid"><div class="card account-card">' +
  "<h2>Your items</h2>" + state.bag.map(bagItemHTML).join("") +
  '<div class="field" style="margin-top:1rem"><label for="coupon">Coupon code</label><div class="search-row"><input id="coupon" placeholder="Try DOLA10" value="' + esc(state.coupon || "") + '"><button type="button" class="btn btn-outline" data-action="apply-coupon">Apply</button></div><p class="p-meta" id="couponNote"></p></div>' +
  '<div id="checkoutSummary">' + checkoutSummaryHTML("Dhaka") + "</div></div>" +
  '<form class="card account-card" id="checkoutForm" novalidate><h2>Delivery details</h2>' +
  '<div class="field"><label for="coName">Full name <span class="req">*</span></label><input id="coName" required data-validate="text" autocomplete="name" placeholder="Your name"><p class="err-msg"></p></div>' +
  '<div class="field"><label for="coPhone">Mobile number <span class="req">*</span></label><input id="coPhone" required data-validate="phone" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX"><p class="err-msg"></p></div>' +
  '<div class="field"><label for="coDistrict">District <span class="req">*</span></label><select id="coDistrict" required data-validate="text">' + districtOpts + '</select><p class="err-msg"></p></div>' +
  '<div class="field"><label for="coAddress">Full address <span class="req">*</span></label><textarea id="coAddress" required data-validate="text" placeholder="House, road, area"></textarea><p class="err-msg"></p></div>' +
  '<div class="field"><label for="coPay">Payment (demo) <span class="req">*</span></label><select id="coPay" required data-validate="text"><option value="">Choose payment</option><option>Cash on delivery</option><option>bKash (demo)</option><option>Nagad (demo)</option><option>Card (demo)</option></select><p class="err-msg"></p><p class="p-meta">Cash on delivery: pay the full amount when your order arrives. Bridal/large custom orders use a 30% advance (demo policy).</p></div>' +
  '<button type="submit" class="btn btn-block">Place demo order</button>' +
  '<p class="p-meta" style="margin-top:.6rem">Ready Stock ships in 2 working days. Delivery ' + taka(DATA.delivery.dhaka) + " in Dhaka, " + taka(DATA.delivery.outside) + " outside.</p></form>" +
  "</div></section>";
}
function checkoutTotals(district) {
  var sub = bagSubtotal();
  var discount = state.coupon === "DOLA10" ? Math.round(sub * 0.10) : 0;
  var delivery = district === "Dhaka" ? DATA.delivery.dhaka : DATA.delivery.outside;
  return { sub: sub, discount: discount, delivery: delivery, total: sub - discount + delivery };
}
function checkoutSummaryHTML(district) {
  var t = checkoutTotals(district);
  return '<div class="summary-box"><div class="summary-row"><span>Subtotal</span><span>' + taka(t.sub) + "</span></div>" +
  (t.discount ? '<div class="summary-row"><span>Coupon DOLA10 (−10%)</span><span>−' + taka(t.discount) + "</span></div>" : "") +
  '<div class="summary-row"><span>Delivery (' + esc(district) + ")</span><span>" + taka(t.delivery) + "</span></div>" +
  '<div class="summary-row total"><span>Total</span><span>' + taka(t.total) + "</span></div></div>";
}

/* ---------------- TRACK / ACCOUNT / WISHLIST ---------------- */
function trackPage(params) {
  var pre = (params && params.order) || "";
  return pageHero("Track your order", "Enter your order number and mobile number. Every order follows the same 8 stages.", "Order tracking") +
  '<section class="section"><form class="card account-card" id="trackForm" novalidate style="max-width:560px;margin:0 auto">' +
  '<div class="field"><label for="trOrder">Order number <span class="req">*</span></label><input id="trOrder" required data-validate="text" placeholder="e.g. DL-ORD-7001" value="' + esc(pre) + '"><p class="err-msg"></p></div>' +
  '<div class="field"><label for="trPhone">Mobile number <span class="req">*</span></label><input id="trPhone" required data-validate="phone" inputmode="tel" placeholder="01XXXXXXXXX"><p class="err-msg"></p></div>' +
  '<button type="submit" class="btn btn-block">Track order</button>' +
  '<p class="p-meta" style="margin-top:.6rem">Demo: any order number like DL-ORD-7001 shows a sample timeline.</p></form>' +
  '<div id="trackResult" style="max-width:640px;margin:1.4rem auto 0"></div></section>';
}
var ACCOUNT_VIEWS = [
  ["overview", "Overview"], ["orders", "My orders"], ["tracking", "Tracking"],
  ["measurements", "Measurements"], ["designs", "My designs"], ["appointments", "Appointments"],
  ["wishlist", "Wishlist"], ["profile", "Profile"], ["addresses", "Addresses"],
  ["payments", "Payments"], ["returns", "Returns"], ["support", "Support"]
];
function accountPage(view) {
  view = view || "overview";
  var valid = ACCOUNT_VIEWS.some(function (v) { return v[0] === view; });
  if (!valid) return notFoundPage("That account page does not exist.");
  var db = demoDB();
  var nav = ACCOUNT_VIEWS.map(function (v) {
    return '<a class="chip' + (v[0] === view ? " sel" : "") + '" href="' + url("account/" + v[0] + "/") + '">' + v[1] + "</a>";
  }).join("");
  var body = "";
  if (view === "overview") {
    body = '<div class="stat-grid">' +
    '<div class="stat-card"><strong>' + db.orders.length + '</strong><span>Demo orders</span></div>' +
    '<div class="stat-card"><strong>' + state.wishlist.length + '</strong><span>Wishlist items</span></div>' +
    '<div class="stat-card"><strong>' + db.appointments.length + '</strong><span>Appointments</span></div>' +
    '<div class="stat-card"><strong>6 mo</strong><span>Measurement validity</span></div></div>' +
    '<div class="card account-card"><h3>Welcome to your demo account</h3><p>This account shows sample data so you can see how the real account will work after a secure login launch. No real personal data is stored here.</p>' +
    '<div class="p-actions"><a class="btn btn-small" href="' + url("book/") + '">Book measurement</a><a class="btn btn-outline btn-small" href="' + url("shop/") + '">Shop</a></div></div>';
  } else if (view === "orders" || view === "tracking") {
    body = db.orders.map(function (o) {
      return '<div class="card account-card" style="margin-bottom:.8rem"><div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap"><h3>' + o.no + '</h3><span class="demo-tag">Demo</span></div>' +
      "<p>" + esc(o.item) + " · " + taka(o.total) + " · via " + esc(o.source) + "</p><p class=\"p-meta\">Stage " + (o.stage + 1) + " of 8: " + esc(DATA.stages[o.stage]) + "</p>" +
      (view === "tracking" ? timelineHTML(o.stage) : '<a class="btn btn-outline btn-small" href="' + url("account/tracking/") + '">View timeline</a>') + "</div>";
    }).join("");
  } else if (view === "measurements") {
    body = '<div class="card account-card"><h3>Saved measurements (demo)</h3><p>Bust 34 in · Waist 28 in · Hip 38 in · Shoulder 14 in</p><p class="p-meta">Saved measurements stay valid for 6 months. They are used only for stitching and can be deleted on request.</p>' +
    '<div class="p-actions"><a class="btn btn-small" href="' + url("book/") + '">Book new measurement</a><button type="button" class="btn btn-outline btn-small" data-action="delete-measurements">Delete my measurements (demo)</button></div><p class="p-meta" id="measureNote"></p></div>';
  } else if (view === "designs") {
    body = '<div class="grid grid-3">' + DATA.designs.slice(0, 3).map(designCard).join("") + "</div><p class=\"p-meta\" style=\"margin-top:.8rem\">Demo: designs you order will be saved here.</p>";
  } else if (view === "appointments") {
    body = db.appointments.map(function (a) {
      return '<div class="card account-card" style="margin-bottom:.8rem"><h3>' + esc(a.service) + "</h3><p>" + esc(a.date) + " · " + esc(a.time) + " · " + esc(a.area) + '</p><p class="p-meta">Reschedule free up to 24 hours before (demo policy).</p></div>';
    }).join("") + '<a class="btn btn-small" href="' + url("book/") + '">Book another appointment</a>';
  } else if (view === "wishlist") {
    var items = state.wishlist.map(productById).filter(Boolean);
    body = items.length ? '<div class="grid grid-3">' + items.map(productCard).join("") + "</div>" : '<div class="empty-box"><h3>Wishlist is empty</h3><a class="btn btn-small" href="' + url("shop/") + '">Browse products</a></div>';
  } else if (view === "profile") {
    body = '<div class="card account-card"><h3>Profile (demo)</h3><p class="p-meta">Real profile editing arrives with secure login at launch. This demo stores nothing about you.</p><p>Fit preference: Regular · Preferred areas: ' + DATA.areas.slice(0, 3).join(", ") + "</p></div>";
  } else if (view === "addresses") {
    body = '<div class="card account-card"><h3>Addresses (demo)</h3><p class="p-meta">Demo placeholder. Real addresses will be saved here after launch, only with your permission.</p></div>';
  } else if (view === "payments") {
    body = '<div class="card account-card"><h3>Payments (demo)</h3><p>Cash on delivery is available for regular orders. Bridal/large custom orders use a 30% advance (demo policy). No card details are collected on this demo.</p></div>';
  } else if (view === "returns") {
    body = '<div class="card account-card"><h3>Returns & fit adjustments</h3><p>Ready items: exchange within 7 days if unworn. Custom pieces: one free fit adjustment within 7 days.</p><a class="btn btn-outline btn-small" href="' + url("returns/") + '">Full return policy</a></div>';
  } else if (view === "support") {
    body = '<div class="card account-card"><h3>Support</h3><p>Call <a href="' + DATA.phoneHref + '">' + DATA.phoneDisplay + '</a> or message us on WhatsApp — we reply within one working day.</p><div class="p-actions"><a class="btn btn-small" href="' + DATA.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a><a class="btn btn-outline btn-small" href="' + url("contact/") + '">Contact form</a></div></div>';
  }
  return pageHero("My account", "Demo account with sample data — see how the real account will work. No real personal data is stored here.", "Demo account") +
  '<section class="section"><p><span class="demo-tag">Demo data</span></p><nav class="account-nav" aria-label="Account sections" style="margin-top:1rem">' + nav + "</nav>" + body +
  '<p style="margin-top:1.4rem"><a class="btn" href="' + url("shop/") + '">← Back to shop</a></p></section>';
}
function wishlistPage() {
  var items = state.wishlist.map(productById).filter(Boolean);
  if (!items.length) {
    return pageHero("Wishlist", "Save pieces you love and find them here.", "Wishlist") +
    '<section class="section"><div class="empty-box"><h2>Your wishlist is empty</h2><p>Tap the heart on any product to save it here.</p><a class="btn" href="' + url("shop/") + '">Browse products</a></div></section>';
  }
  return pageHero("Wishlist", items.length + (items.length === 1 ? " saved piece" : " saved pieces") + " — ready when you are.", "Wishlist") +
  '<section class="section"><div class="grid grid-3">' + items.map(productCard).join("") + "</div></section>";
}

/* ---------------- STAFF / ADMIN / POS (demo) ---------------- */
function staffNav(active) {
  var links = [["admin", "Admin"], ["staff", "Staff"], ["pos", "POS"]];
  return '<nav class="account-nav" aria-label="Staff demo sections">' + links.map(function (l) {
    return '<a class="chip' + (l[0] === active ? " sel" : "") + '" href="' + url(l[0] + "/") + '">' + l[1] + " demo</a>";
  }).join("") + '<a class="chip" href="' + url("") + '">← Storefront</a></nav>';
}
function adminPage() {
  var db = demoDB();
  var revenue = db.orders.reduce(function (s, o) { return s + o.total; }, 0);
  var rows = db.orders.map(function (o) {
    return '<div class="card account-card" style="margin-bottom:.7rem"><div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap"><h3>' + o.no + "</h3><strong>" + taka(o.total) + "</strong></div>" +
    "<p>" + esc(o.customer) + " · " + esc(o.item) + " · via " + esc(o.source) + "</p>" +
    '<p class="p-meta">Stage ' + (o.stage + 1) + " of 8: " + esc(DATA.stages[o.stage]) + "</p></div>";
  }).join("");
  var catalogue = DATA.products.map(function (p) {
    return '<div class="summary-row"><span>' + esc(p.name) + ' <span class="p-meta">(' + esc(p.cat) + ")</span></span><span>" + taka(p.price) + "</span></div>";
  }).join("");
  return pageHero("Admin demo", "Sample back-office for this prototype. Data lives only in your browser.", "Staff demo") +
  '<section class="section">' + staffNav("admin") +
  '<div class="stat-grid"><div class="stat-card"><strong>' + db.orders.length + '</strong><span>Demo orders</span></div>' +
  '<div class="stat-card"><strong>' + taka(revenue) + '</strong><span>Demo revenue</span></div>' +
  '<div class="stat-card"><strong>' + db.appointments.length + '</strong><span>Appointments</span></div>' +
  '<div class="stat-card"><strong>' + DATA.products.length + '</strong><span>Products</span></div></div>' +
  "<h2>Orders</h2>" + rows +
  '<h2 style="margin-top:1.6rem">Catalogue</h2><div class="card account-card">' + catalogue + "</div>" +
  '<p class="p-meta" style="margin-top:1rem">Demo only — no real orders, customers or payments. POS sales and bookings made on this device appear here.</p></section>';
}
function staffPage() {
  var db = demoDB();
  var appts = db.appointments.map(function (a) {
    return '<div class="card account-card" style="margin-bottom:.7rem"><h3>' + esc(a.service) + "</h3><p>" + esc(a.name) + " · " + esc(a.area) + " · " + esc(a.date) + " " + esc(a.time) + "</p></div>";
  }).join("");
  var orders = db.orders.map(function (o) {
    return '<div class="card account-card" style="margin-bottom:.7rem"><h3>' + o.no + " — " + esc(o.item) + "</h3>" +
    '<p class="p-meta">Stage ' + (o.stage + 1) + " of 8: " + esc(DATA.stages[o.stage]) + "</p>" +
    '<div class="p-actions"><button type="button" class="btn btn-small" data-action="staff-advance" data-no="' + o.no + '"' + (o.stage >= 7 ? " disabled" : "") + ">Move to next stage</button>" +
    '<a class="btn btn-outline btn-small" href="' + url("track/?order=" + o.no) + '">Customer view</a></div></div>';
  }).join("");
  return pageHero("Staff demo", "Today's appointments and order stages. Changes save in this browser only.", "Staff demo") +
  '<section class="section">' + staffNav("staff") + "<h2>Appointments</h2>" + appts +
  '<h2 style="margin-top:1.6rem">Order stages</h2>' + orders + "</section>";
}
function posPage() {
  var items = DATA.products.map(function (p) {
    return '<button type="button" class="pos-item" data-action="pos-add" data-id="' + p.id + '"><b>' + esc(p.name) + "</b><span>" + taka(p.price) + '</span> <span class="p-meta">' + esc(p.cat) + "</span></button>";
  }).join("");
  return pageHero("POS demo", "Tap products to build a sale. Completing a sale creates a demo order.", "Staff demo") +
  '<section class="section">' + staffNav("pos") +
  '<div class="pd-grid"><div><h2>Products</h2><div class="pos-grid">' + items + "</div></div>" +
  '<div><h2>Current sale</h2><div class="card account-card" id="posBox">' + posBoxHTML() + "</div></div></div></section>";
}
function posBoxHTML() {
  if (!state.pos.length) return '<p class="p-meta">No items yet. Tap a product to add it.</p>';
  var total = state.pos.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
  var rows = state.pos.map(function (i) {
    return '<div class="summary-row"><span>' + esc(i.name) + " × " + i.qty + "</span><span>" + taka(i.price * i.qty) + "</span></div>";
  }).join("");
  return rows + '<div class="summary-row total"><span>Total</span><span>' + taka(total) + "</span></div>" +
  '<div class="p-actions"><button type="button" class="btn btn-gold" data-action="pos-complete">Complete demo sale</button>' +
  '<button type="button" class="btn btn-outline" data-action="pos-clear">Clear</button></div><div id="posReceipt"></div>';
}

/* ---------------- STATIC PAGES ---------------- */
function aboutPage() {
  return pageHero("About Dola Fashion", "Custom tailoring and ready-to-wear with honest prices and female home measurement in Dhaka.", "About") +
  '<section class="section prose"><h2>What we do</h2><p>Dola Fashion stitches custom outfits to your measurements — three pieces, kurtis, dresses, gowns and bridal wear — and offers a ready-to-wear collection for days when you cannot wait.</p>' +
  "<h2>Why home measurement</h2><p>Many women prefer being measured at home by a female specialist. Our specialists are ID-verified, arrive at the time you choose, and take about 20 minutes. You can have a family member present — whatever makes you comfortable.</p>" +
  "<h2>Honest pricing</h2><p>Stitching prices and per-yard fabric prices are published on this site before you order, with the full math shown in the builder and booking. The home visit fee of " + taka(DATA.visitFee) + " is adjusted against your confirmed order.</p>" +
  '<p><span class="demo-tag">Demo website</span></p><p class="p-meta">This page is part of a design prototype with demo data.</p></section>';
}
function storyPage() {
  return pageHero("Our story", "From a single stitching table to Dhaka's doorsteps.", "Our story") +
  '<section class="section"><div class="story-grid"><div class="story-media">' + imgTag("assets/tailor-work.jpg", "Hands stitching a garment — demo imagery") + "</div>" +
  '<div class="prose"><h2>It started with one question</h2><p>Why should a perfectly fitting outfit be hard to get? Ready sizes rarely match real bodies, and visiting a tailor again and again takes time women do not have.</p>' +
  "<p>Dola Fashion began with a simple answer: bring the measurement to the home, publish every price, and stitch to the person — not to a size chart.</p>" +
  "<h2>What we believe</h2><ul><li>Fit is personal. Measurements belong to the customer, kept private and deleted on request.</li><li>Prices should be visible before ordering — stitching, fabric per yard, delivery, everything.</li><li>Timelines should be honest: 7–10 days to stitch, 2–5 to deliver, 9–15 in total.</li></ul>" +
  '<p><span class="demo-tag">Demo story</span></p></div></div></section>';
}
function outletPage() {
  var maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Jamuna Future Park, Kuril, Dhaka");
  return pageHero("Our outlet", "Try ready-to-wear in person, or get measured free at the outlet.", "Visit us") +
  '<section class="section"><div class="grid grid-2">' +
  '<div class="card account-card"><p class="label">Address</p><h2>Jamuna Future Park</h2><p>Kuril, Dhaka<br>Open 10 AM – 10 PM</p>' +
  "<p>Closed on the mall's weekly holiday — please call to confirm before visiting on a holiday.</p>" +
  '<p class="p-meta">Shop number and floor will be published here at launch. (Demo page — no invented details.)</p>' +
  '<div class="p-actions"><a class="btn btn-small" href="' + maps + '" target="_blank" rel="noopener">Open in Google Maps</a>' +
  '<a class="btn btn-outline btn-small" href="' + DATA.phoneHref + '">Call ' + DATA.phoneDisplay + "</a>" +
  '<a class="btn btn-outline btn-small" href="' + DATA.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a></div></div>' +
  '<div class="card account-card">' + imgTag("assets/outlet.jpg", "Dola Fashion outlet — demo imagery") +
  '<h3 style="margin-top:.8rem">At the outlet you can</h3><ul><li>Try ready-to-wear pieces</li><li>Get measured free for custom orders</li><li>See fabrics up close</li><li>Collect orders and request fit adjustments</li></ul>' +
  '<a class="btn btn-gold btn-small" href="' + url("book/") + '">Book outlet measurement</a></div>' +
  "</div></section>";
}
function blogPage() {
  var cards = DATA.blog.map(function (b) {
    return '<article class="p-card blog-card reveal"><div class="p-media">' + imgTag(b.img, b.title + " — demo imagery") + '</div><div class="p-body"><p class="p-cat">' + esc(b.date) + '</p><h3 class="p-name"><a href="' + url("blog/" + b.id + "/") + '">' + esc(b.title) + "</a></h3><p>" + esc(b.excerpt) + '</p><div class="p-actions"><a class="btn btn-outline btn-small" href="' + url("blog/" + b.id + "/") + '">Read more</a></div></div></article>';
  }).join("");
  return pageHero("Blog", "Fabric guides, styling notes and honest advice from the stitching table.", "Dola journal") +
  '<section class="section"><div class="grid grid-3">' + cards + "</div></section>";
}
function blogPostPage(id) {
  var b = null;
  DATA.blog.forEach(function (x) { if (x.id === id) b = x; });
  if (!b) return notFoundPage("That blog post does not exist.");
  return pageHero(b.title, b.date + " · Dola Fashion journal", "Blog") +
  '<section class="section prose"><div class="pd-gallery" style="margin-bottom:1.2rem"><div class="pd-main">' + imgTag(b.img, b.title + " — demo imagery") + "</div></div>" +
  b.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
  '<p><a class="btn btn-outline" href="' + url("blog/") + '">← All posts</a> <a class="btn" href="' + url("book/") + '">Book a measurement</a></p></section>';
}
function contactPage() {
  return pageHero("Contact us", "Call, WhatsApp or send a message — we reply within one working day.", "Contact") +
  '<section class="section"><div class="pd-grid">' +
  '<div class="card account-card"><h2>Reach us directly</h2>' +
  '<p>Phone: <a href="' + DATA.phoneHref + '">' + DATA.phoneDisplay + "</a><br>" +
  'WhatsApp: <a href="' + DATA.whatsapp + '" target="_blank" rel="noopener">Chat on WhatsApp</a><br>' +
  'Instagram: <a href="' + DATA.instagram + '" target="_blank" rel="noopener">@dolafashion.bd</a></p>' +
  "<p>" + esc(DATA.address) + "<br>Open 10 AM – 10 PM (closed on the mall's weekly holiday — call to confirm).</p>" +
  '<div class="p-actions"><a class="btn btn-small" href="' + DATA.phoneHref + '">Call now</a><a class="btn btn-gold btn-small" href="' + DATA.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a></div></div>' +
  '<form class="card account-card" id="contactForm" novalidate><h2>Send a message</h2>' +
  '<div class="field"><label for="ctName">Your name <span class="req">*</span></label><input id="ctName" required data-validate="text" autocomplete="name"><p class="err-msg"></p></div>' +
  '<div class="field"><label for="ctPhone">Mobile number <span class="req">*</span></label><input id="ctPhone" required data-validate="phone" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX"><p class="err-msg"></p></div>' +
  '<div class="field"><label for="ctMsg">Message <span class="req">*</span></label><textarea id="ctMsg" required data-validate="text" placeholder="How can we help?"></textarea><p class="err-msg"></p></div>' +
  '<button type="submit" class="btn btn-block">Send message (demo)</button><p class="form-note" id="contactNote" aria-live="polite"></p></form>' +
  "</div></section>";
}
function faqPage() {
  return pageHero("Frequently asked questions", "Straight answers about measurement, stitching, payment and delivery.", "FAQ") +
  '<section class="section prose">' + DATA.faqs.map(function (f) { return accordion(f.q, esc(f.a)); }).join("") +
  '<p style="margin-top:1rem">Still unsure? <a href="' + DATA.whatsapp + '" target="_blank" rel="noopener">Ask on WhatsApp</a> or <a href="' + url("contact/") + '">send a message</a>.</p></section>';
}
function deliveryPage() {
  return pageHero("Delivery policy", "Clear charges and honest timelines — no surprises.", "Delivery") +
  '<section class="section prose"><h2>Charges</h2><ul><li>Inside Dhaka: ' + taka(DATA.delivery.dhaka) + "</li><li>Outside Dhaka: " + taka(DATA.delivery.outside) + "</li></ul>" +
  "<h2>Timelines</h2><ul><li><strong>Ready Stock:</strong> dispatched within 2 working days.</li><li><strong>Custom stitching:</strong> 7–10 days to stitch, then 2–5 days delivery — 9–15 days total.</li><li><strong>Home measurement:</strong> booked at your chosen date and time in our 8 areas.</li></ul>" +
  "<h2>Payment</h2><p>Cash on delivery is available for regular orders. Bridal and large custom orders use a 30% advance, with the rest on delivery (demo policy).</p>" +
  "<h2>Tracking</h2><p>Every order follows the same 8 stages: " + DATA.stages.join(" → ") + '. Track yours on the <a href="' + url("track/") + '">tracking page</a>.</p></section>';
}
function returnPage() {
  return pageHero("Return & exchange", "Simple, fair rules for ready and custom pieces.", "Returns") +
  '<section class="section prose"><h2>Ready-to-wear</h2><p>Exchange within 7 days of delivery if the item is unworn and unused. If we sent the wrong item or a damaged piece, we cover the return delivery. For change-of-mind exchanges, the customer covers return delivery.</p>' +
  "<h2>Custom-stitched outfits</h2><p>Custom pieces are made to your measurements, so they cannot be returned for change of mind. Every custom outfit includes <strong>one free fit adjustment within 7 days</strong> of delivery. If we made a stitching mistake, we fix it free, including delivery both ways.</p>" +
  "<h2>Cancellations & rescheduling</h2><ul><li>Home visits: reschedule free up to 24 hours before your slot.</li><li>Custom orders: cancel free before cutting begins. After cutting, the fabric cost is non-refundable.</li><li>Advances on bridal/large orders are refunded in full if cancelled before cutting.</li></ul>" +
  '<p class="p-meta">Demo policy text for this prototype.</p></section>';
}
function privacyPage() {
  return pageHero("Privacy policy", "Your measurements and details stay private. Here is exactly how.", "Privacy") +
  '<section class="section prose"><h2>What we collect</h2><p>Your name, mobile number, delivery address, and body measurements taken for stitching. We collect only what an order needs.</p>' +
  "<h2>How measurements are handled</h2><ul><li>Measurements are used only to stitch your outfits.</li><li>They are kept for 6 months (180 days) so reordering is easy.</li><li>Only your assigned specialist and tailor see them.</li><li>You can ask us to delete your measurements at any time — one WhatsApp message is enough.</li></ul>" +
  "<h2>Home visit safety</h2><p>Our female specialists are ID-verified. We share the specialist's name before the visit, and you are welcome to have a family member present.</p>" +
  "<h2>Demo note</h2><p>This demo website stores your bag, wishlist and demo orders only in your own browser. No data is sent anywhere.</p></section>";
}
function termsPage() {
  return pageHero("Terms of service", "The plain-language rules for ordering from Dola Fashion.", "Terms") +
  '<section class="section prose"><h2>Orders</h2><p>An order is confirmed after we call you to verify details. Ready Stock ships within 2 working days of confirmation. Custom stitching takes 7–10 days plus 2–5 days delivery.</p>' +
  "<h2>Prices & payment</h2><ul><li>Fabric is priced per yard; stitching is a base price per garment. The full math is shown before you confirm.</li><li>The home visit fee of " + taka(DATA.visitFee) + " is adjusted against confirmed orders.</li><li>Regular orders: pay in full on delivery. Bridal/large orders: 30% advance (demo policy).</li></ul>" +
  "<h2>Cancellation</h2><p>Cancel free before cutting begins. After cutting, fabric costs are non-refundable. Home visits can be rescheduled free up to 24 hours ahead.</p>" +
  "<h2>Demo disclaimer</h2><p>This is a design prototype with demo data and demo imagery. Orders, bookings and payments here are simulated and create no real obligations.</p></section>";
}
function notFoundPage(msg) {
  return '<section class="not-found"><p class="big">404</p><h1>Page not found</h1><p>' + esc(msg || "The page you are looking for does not exist.") + "</p>" +
  '<div class="p-actions" style="justify-content:center"><a class="btn" href="' + url("") + '">Go home</a><a class="btn btn-outline" href="' + url("shop/") + '">Browse shop</a></div></section>';
}

/* ---------------- ROUTER ---------------- */
var TITLES = {
  "": "Dola Fashion | Custom Tailoring & Home Measurement, Dhaka",
  "shop": "Shop Ready-to-Wear | Dola Fashion",
  "custom-dressmaking": "Custom Dressmaking | Dola Fashion",
  "designs": "Custom Designs | Dola Fashion",
  "book": "Book Measurement | Dola Fashion",
  "checkout": "Checkout | Dola Fashion",
  "bag": "Your Bag | Dola Fashion",
  "track": "Track Order | Dola Fashion",
  "account": "My Account (Demo) | Dola Fashion",
  "wishlist": "Wishlist | Dola Fashion",
  "about": "About | Dola Fashion",
  "our-story": "Our Story | Dola Fashion",
  "outlet": "Outlet — Jamuna Future Park | Dola Fashion",
  "blog": "Blog | Dola Fashion",
  "contact": "Contact | Dola Fashion",
  "faq": "FAQ | Dola Fashion",
  "delivery-policy": "Delivery Policy | Dola Fashion",
  "returns": "Return & Exchange | Dola Fashion",
  "privacy": "Privacy Policy | Dola Fashion",
  "terms": "Terms | Dola Fashion",
  "staff": "Staff Demo | Dola Fashion",
  "pos": "POS Demo | Dola Fashion",
  "admin": "Admin Demo | Dola Fashion"
};
var firstRoute = true;
function render() {
  var path = routePath();
  var seg = path.split("/").filter(Boolean);
  var params = queryParams();
  var app = $("#app");
  var html = "";
  var titleKey = seg[0] || "";
  if (path === "") html = homePage();
  else if (seg[0] === "shop") html = shopPage(params);
  else if (seg[0] === "product" && seg[1]) { html = productPage(seg[1]); var pp = productById(seg[1]); if (pp) document.title = pp.name + " | Dola Fashion"; }
  else if (seg[0] === "custom-dressmaking") html = customPage();
  else if (seg[0] === "designs") html = designsPage(params);
  else if (seg[0] === "book") html = bookPage(params);
  else if (seg[0] === "checkout") html = checkoutPage();
  else if (seg[0] === "bag") html = bagPage();
  else if (seg[0] === "track") html = trackPage(params);
  else if (seg[0] === "account") html = accountPage(seg[1] || "overview");
  else if (seg[0] === "wishlist") html = wishlistPage();
  else if (seg[0] === "about") html = aboutPage();
  else if (seg[0] === "our-story") html = storyPage();
  else if (seg[0] === "outlet") html = outletPage();
  else if (seg[0] === "blog" && seg[1]) { html = blogPostPage(seg[1]); }
  else if (seg[0] === "blog") html = blogPage();
  else if (seg[0] === "contact") html = contactPage();
  else if (seg[0] === "faq") html = faqPage();
  else if (seg[0] === "delivery-policy") html = deliveryPage();
  else if (seg[0] === "returns") html = returnPage();
  else if (seg[0] === "privacy") html = privacyPage();
  else if (seg[0] === "terms") html = termsPage();
  else if (seg[0] === "staff") html = staffPage();
  else if (seg[0] === "pos") html = posPage();
  else if (seg[0] === "admin") html = adminPage();
  else html = notFoundPage();
  if (seg[0] !== "product") document.title = TITLES[titleKey] || "Page Not Found | Dola Fashion";
  if (seg[0] === "blog" && seg[1]) {
    var bp = null; DATA.blog.forEach(function (x) { if (x.id === seg[1]) bp = x; });
    if (bp) document.title = bp.title + " | Dola Fashion Blog";
  }
  function mount() {
    app.innerHTML = html;
    closeNav(); closeBag(); closeModal();
    window.scrollTo(0, 0);
    afterRender(seg, params);
  }
  if (firstRoute) { firstRoute = false; mount(); return; }
  app.innerHTML = '<div class="skeleton" aria-hidden="true"><div class="skel" style="height:180px"></div><div class="skel" style="height:22px;width:55%"></div><div class="skel" style="height:22px;width:75%"></div><div class="skel" style="height:120px"></div></div>';
  setTimeout(mount, 220);
}
function afterRender(seg, params) {
  initReveal();
  var hero = $("#hero");
  if (hero) setTimeout(function () { hero.classList.add("open"); }, 60);
  if (seg[0] === "shop") renderShopGrid();
  startCountdown();
  if (params && params.quiz) {
    var q = document.getElementById("quiz");
    if (q) setTimeout(function () { q.scrollIntoView({ behavior: "smooth" }); }, 350);
  }
}
function initReveal() {
  var els = $$(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.08 });
  els.forEach(function (e) { io.observe(e); });
}
var countdownTimer = null;
function startCountdown() {
  var box = $("#eidCount");
  clearInterval(countdownTimer);
  if (!box) return;
  var target = new Date("2027-03-20T00:00:00+06:00");
  function tick() {
    var diff = target - new Date();
    if (diff < 0) diff = 0;
    var d = Math.floor(diff / 86400000), h = Math.floor(diff / 3600000) % 24, m = Math.floor(diff / 60000) % 60, s = Math.floor(diff / 1000) % 60;
    var set = function (k, v) { var el = box.querySelector('[data-cd="' + k + '"]'); if (el) el.textContent = v; };
    set("d", d); set("h", h); set("m", m); set("s", s);
  }
  tick();
  countdownTimer = setInterval(tick, 1000);
}

/* ---------------- NAV / DRAWERS ---------------- */
function openNav() { $("#navDrawer").classList.add("open"); $("#navDrawer").setAttribute("aria-hidden", "false"); $("#menuBtn").setAttribute("aria-expanded", "true"); }
function closeNav() { var n = $("#navDrawer"); if (n) { n.classList.remove("open"); n.setAttribute("aria-hidden", "true"); } var m = $("#menuBtn"); if (m) m.setAttribute("aria-expanded", "false"); }

/* ---------------- ACTIONS ---------------- */
function chosenSize(scopeEl) {
  var chip = scopeEl.querySelector(".size-chip.sel");
  return chip ? chip.getAttribute("data-size") : "";
}
function markAdded(btn) {
  if (!btn) return;
  var old = btn.textContent;
  btn.textContent = "Added ✓"; btn.classList.add("added");
  setTimeout(function () { btn.textContent = old; btn.classList.remove("added"); }, 2000);
}
function handleAction(action, el) {
  var b = state.booking;
  switch (action) {
    case "pick-size": {
      var row = el.closest(".size-row") || el.parentElement;
      $$(".size-chip", row).forEach(function (c) { c.classList.remove("sel"); c.setAttribute("aria-pressed", "false"); });
      el.classList.add("sel"); el.setAttribute("aria-pressed", "true");
      var note = $("#customFitNote");
      if (note) note.hidden = el.getAttribute("data-size") !== "Custom Fit";
      var se = $("#sizeErr"); if (se) se.style.display = "none";
      break;
    }
    case "pick-colour": {
      $$("#pdColours .chip").forEach(function (c) { c.classList.remove("sel"); });
      el.classList.add("sel");
      break;
    }
    case "wish": {
      var id = el.getAttribute("data-id");
      var idx = state.wishlist.indexOf(id);
      if (idx > -1) { state.wishlist.splice(idx, 1); toast("Removed from wishlist"); }
      else { state.wishlist.push(id); toast("Saved to wishlist ♥"); }
      persist(); updateBadges(false); render();
      break;
    }
    case "add-bag": {
      var p = productById(el.getAttribute("data-id"));
      var card = el.closest(".p-card") || document;
      var size = chosenSize(card);
      if (!size) {
        var sr = card.querySelector(".size-row");
        if (sr) { sr.classList.remove("shake"); void sr.offsetWidth; sr.classList.add("shake"); }
        toast("Please choose a size first");
        return;
      }
      addToBag({ id: p.id, name: p.name, price: p.price, size: size, qty: 1, img: p.img, sizes: p.sizes }, el);
      markAdded(el);
      break;
    }
    case "add-bag-pd": case "buy-now": {
      var pd = productById(el.getAttribute("data-id"));
      var psize = chosenSize(document);
      if (!psize) {
        var err = $("#sizeErr"); if (err) err.style.display = "block";
        var prow = $("#pdSizes"); if (prow) { prow.classList.remove("shake"); void prow.offsetWidth; prow.classList.add("shake"); }
        toast("Please choose a size first");
        return;
      }
      var qty = parseInt(($("#pdQty") || {}).textContent || "1", 10) || 1;
      addToBag({ id: pd.id, name: pd.name, price: pd.price, size: psize, qty: qty, img: pd.img, sizes: pd.sizes }, el);
      markAdded(el);
      if (action === "buy-now") go("checkout/");
      break;
    }
    case "qty": {
      var qEl = $("#pdQty"); if (!qEl) break;
      var q = parseInt(qEl.textContent, 10) + parseInt(el.getAttribute("data-d"), 10);
      qEl.textContent = Math.max(1, Math.min(10, q));
      break;
    }
    case "zoom": {
      var main = $("#pdMain"); if (main) main.classList.toggle("zoomed");
      break;
    }
    case "pd-view": {
      $$(".pd-thumbs button").forEach(function (x) { x.classList.remove("sel"); });
      el.classList.add("sel");
      toast(el.getAttribute("data-view") + " view (demo imagery)");
      break;
    }
    case "size-guide": sizeGuideModal(); break;
    case "close-modal": closeModal(); break;
    case "accordion": {
      var body = el.nextElementSibling;
      var open = body && !body.hidden;
      if (body) body.hidden = open;
      el.setAttribute("aria-expanded", open ? "false" : "true");
      var sign = el.querySelector("span"); if (sign) sign.textContent = open ? "+" : "−";
      break;
    }
    case "flip-design": {
      var card2 = el.closest(".p-card");
      var holder = card2 ? card2.querySelector(".design-img") : null;
      if (!holder) break;
      var showingBack = holder.getAttribute("data-showing") === "back";
      var next = showingBack ? holder.getAttribute("data-front") : holder.getAttribute("data-back");
      holder.innerHTML = imgTag(next, "Design " + (showingBack ? "front" : "back") + " view — demo imagery");
      holder.setAttribute("data-showing", showingBack ? "front" : "back");
      el.textContent = showingBack ? "See back view ⇄" : "See front view ⇄";
      break;
    }
    case "design-filter": {
      go("designs/?mood=" + encodeURIComponent(el.getAttribute("data-mood")));
      break;
    }
    case "hotspot": {
      var n = el.getAttribute("data-n");
      $$(".hotspot").forEach(function (h) { h.classList.toggle("sel", h.getAttribute("data-n") === n); });
      $$("[data-look-row]").forEach(function (row) { row.classList.toggle("sel", row.getAttribute("data-look-row") === n); });
      var item = null;
      DATA.lookItems.forEach(function (i) { if (String(i.n) === n) item = i; });
      if (item) toast(item.n + ". " + item.name + " — " + taka(item.price));
      break;
    }
    case "add-look": {
      DATA.lookItems.forEach(function (i) {
        addToBagSilent({ id: "look" + i.n, name: i.name, price: i.price, size: "M", qty: 1, img: "assets/bridal.jpg", sizes: ["S", "M", "L", "XL", "Custom Fit"] });
      });
      persist(); updateBadges(true); renderBag();
      toast("Full look added — choose sizes in your bag");
      openBag();
      break;
    }
    case "pick-fabric": {
      state.builder.fabric = el.getAttribute("data-id");
      state.booking = newBooking({ fabric: el.getAttribute("data-id") });
      toast(fabricById(el.getAttribute("data-id")).name + " selected for your booking");
      go("book/");
      break;
    }
    case "builder": {
      state.builder[el.getAttribute("data-key")] = el.getAttribute("data-val");
      refreshBuilder("home"); refreshBuilder("custom");
      break;
    }
    case "share-look": {
      var m = outfitMath(state.builder.garment, state.builder.fabric, state.builder.service);
      var text = "My Dola Fashion outfit: " + garmentById(state.builder.garment).name + " in " + fabricById(state.builder.fabric).name + ", " + state.builder.neck + ", " + state.builder.sleeve + " — " + taka(m.total);
      if (navigator.share) { navigator.share({ title: "Dola Fashion outfit", text: text }).catch(function () {}); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(text).then(function () { toast("Look copied — share it anywhere"); }); }
      else toast(text);
      break;
    }
    case "measure-point": {
      var mid = el.getAttribute("data-id");
      var mp = null;
      MEASURE_POINTS.forEach(function (mm) { if (mm.id === mid) mp = mm; });
      if (!mp) break;
      $$("[data-action='measure-point']").forEach(function (x) { x.classList.toggle("sel", x.getAttribute("data-id") === mid); });
      var mn = $("#measureName"), mt = $("#measureText");
      if (mn) mn.textContent = mp.name;
      if (mt) mt.textContent = mp.text;
      break;
    }
    case "quiz-answer": {
      state.quiz.answers.push(el.getAttribute("data-f"));
      state.quiz.step++;
      var qb = $("#quizBox"); if (qb) qb.innerHTML = quizHTML();
      break;
    }
    case "quiz-restart": {
      state.quiz = { step: 0, answers: [] };
      var qb2 = $("#quizBox"); if (qb2) qb2.innerHTML = quizHTML();
      break;
    }
    case "clear-filters": {
      shopState = { q: "", cat: "All", size: "All", fabric: "All", max: 15000, sort: "featured" };
      render();
      break;
    }
    case "bag-qty": {
      var key = el.getAttribute("data-key"), d = parseInt(el.getAttribute("data-d"), 10);
      state.bag.forEach(function (i) { if (i.key === key) i.qty = Math.max(1, Math.min(10, i.qty + d)); });
      persist(); updateBadges(false); renderBag();
      if (routePath() === "bag" || routePath() === "checkout") render();
      break;
    }
    case "bag-remove": {
      var rk = el.getAttribute("data-key");
      state.bag = state.bag.filter(function (i) { return i.key !== rk; });
      persist(); updateBadges(false); renderBag();
      if (routePath() === "bag" || routePath() === "checkout") render();
      toast("Removed from bag");
      break;
    }
    case "close-bag": closeBag(); break;
    case "apply-coupon": {
      var code = (($("#coupon") || {}).value || "").trim().toUpperCase();
      var note2 = $("#couponNote");
      if (code === "DOLA10") { state.coupon = code; if (note2) note2.textContent = "DOLA10 applied — 10% off (demo)."; toast("Coupon applied: 10% off"); }
      else { state.coupon = null; if (note2) note2.textContent = "That code is not valid. Try DOLA10."; }
      var dist = ($("#coDistrict") || {}).value || "Dhaka";
      var sum = $("#checkoutSummary"); if (sum) sum.innerHTML = checkoutSummaryHTML(dist || "Dhaka");
      break;
    }
    case "delete-measurements": {
      var mn2 = $("#measureNote");
      if (mn2) mn2.textContent = "Demo: your measurements would now be deleted. Nothing was stored on this demo.";
      toast("Measurements deleted (demo)");
      break;
    }
    /* staff / pos */
    case "staff-advance": {
      var db = demoDB();
      var no = el.getAttribute("data-no");
      db.orders.forEach(function (o) { if (o.no === no && o.stage < 7) o.stage++; });
      saveDB(db);
      render();
      toast(no + " moved to next stage");
      break;
    }
    case "pos-add": {
      var pp2 = productById(el.getAttribute("data-id"));
      var found = null;
      state.pos.forEach(function (i) { if (i.id === pp2.id) found = i; });
      if (found) found.qty++; else state.pos.push({ id: pp2.id, name: pp2.name, price: pp2.price, qty: 1 });
      var box = $("#posBox"); if (box) box.innerHTML = posBoxHTML();
      break;
    }
    case "pos-clear": {
      state.pos = [];
      var box2 = $("#posBox"); if (box2) box2.innerHTML = posBoxHTML();
      break;
    }
    case "pos-complete": {
      if (!state.pos.length) break;
      var db2 = demoDB();
      var total = state.pos.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      var no2 = "DL-ORD-" + db2.seq++;
      var names = state.pos.map(function (i) { return i.name + " ×" + i.qty; }).join(", ");
      db2.orders.unshift({ no: no2, customer: "Walk-in (POS demo)", item: names, total: total, stage: 7, source: "POS" });
      saveDB(db2);
      var receipt = '<div class="receipt" style="margin-top:1rem"><p><strong>DOLA FASHION — DEMO RECEIPT</strong></p><p>Order: ' + no2 + "</p>" +
        state.pos.map(function (i) { return '<div class="summary-row"><span>' + esc(i.name) + " ×" + i.qty + "</span><span>" + taka(i.price * i.qty) + "</span></div>"; }).join("") +
        '<div class="summary-row total"><span>Total</span><span>' + taka(total) + '</span></div><p class="p-meta">Demo sale — no real payment taken. This order now appears in Admin & Staff demos.</p></div>';
      state.pos = [];
      var box3 = $("#posBox"); if (box3) box3.innerHTML = posBoxHTML() + receipt;
      confetti();
      toast("Demo sale complete: " + no2);
      break;
    }
    /* booking */
    case "book-pick": {
      if (!b) break;
      b[el.getAttribute("data-key")] = el.getAttribute("data-val");
      refreshBooking();
      break;
    }
    case "book-next": {
      if (!b) break;
      if (b.step === 4) { var nt = $("#bookNotes"); if (nt) b.notes = nt.value; }
      if (b.step === 5) {
        var form = $("#bookDetails");
        if (form && !validateForm(form)) return;
        b.name = $("#bkName").value.trim();
        b.phone = $("#bkPhone").value.trim();
        b.email = $("#bkEmail").value.trim();
        if (b.service === "home") { b.area = $("#bkArea").value; b.address = $("#bkAddress").value.trim(); }
        b.date = $("#bkDate").value;
        b.time = $("#bkTime").value;
      }
      if (b.step === 6) {
        var agree = $("#bkAgree");
        b.agreed = !!(agree && agree.checked);
        if (!b.agreed) { var ae = $("#agreeErr"); if (ae) ae.style.display = "block"; toast("Please agree to the terms to continue"); return; }
      }
      b.step = Math.min(7, b.step + 1);
      refreshBooking();
      break;
    }
    case "book-back": {
      if (!b) break;
      b.step = Math.max(1, b.step - 1);
      refreshBooking();
      break;
    }
    case "book-goto": {
      if (!b) break;
      b.step = parseInt(el.getAttribute("data-step"), 10) || 1;
      refreshBooking();
      break;
    }
    case "book-approve": {
      if (!b) break;
      b.done = true;
      var db3 = demoDB();
      b.orderNo = "DL-ORD-" + db3.seq++;
      var mm2 = outfitMath(b.garment, b.fabric, b.service);
      db3.orders.unshift({ no: b.orderNo, customer: b.name || "Demo booking", item: "Custom " + garmentById(b.garment).name + " — " + fabricById(b.fabric).name, total: mm2.total, stage: 0, source: "Booking" });
      db3.appointments.unshift({ id: "A" + db3.seq, name: b.name || "Demo booking", area: b.service === "home" ? b.area : "Outlet", date: b.date, time: b.time, service: b.service === "home" ? "Home measurement" : "Outlet measurement" });
      saveDB(db3);
      confetti();
      refreshBooking();
      break;
    }
  }
}

/* ---------------- EVENTS ---------------- */
document.addEventListener("click", function (ev) {
  var link = ev.target.closest("a[href]");
  if (link) {
    var abs = link.href || "";
    var internalPath = "";
    try { internalPath = new URL(abs).pathname; } catch (e) {}
    var isInternal = internalPath.indexOf(BASE) === 0 && link.target !== "_blank";
    if (isInternal && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) {
      ev.preventDefault();
      history.pushState({}, "", abs);
      render();
      return;
    }
  }
  var el = ev.target.closest("[data-action]");
  if (el) handleAction(el.getAttribute("data-action"), el);
});
document.addEventListener("change", function (ev) {
  var el = ev.target;
  if (el.id === "shopSort") { shopState.sort = el.value; renderShopGrid(); }
  if (el.id === "fCat") { shopState.cat = el.value; renderShopGrid(); }
  if (el.id === "fSize") { shopState.size = el.value; renderShopGrid(); }
  if (el.id === "fFabric") { shopState.fabric = el.value; renderShopGrid(); }
  if (el.id === "coDistrict") { var s = $("#checkoutSummary"); if (s) s.innerHTML = checkoutSummaryHTML(el.value || "Dhaka"); }
  if (el.getAttribute && el.getAttribute("data-action-change") === "bag-size") {
    var key = el.getAttribute("data-key");
    state.bag.forEach(function (i) { if (i.key === key) { i.size = el.value; i.key = i.id + "|" + i.size; } });
    persist(); renderBag();
    if (routePath() === "bag" || routePath() === "checkout") render();
    toast("Size updated");
  }
  if (el.getAttribute && el.getAttribute("data-action-file") === "own-photo") {
    if (state.booking && el.files && el.files[0]) {
      state.booking.ownPhoto = el.files[0].name;
      state.booking.design = "";
      var nm = $("#ownPhotoName"); if (nm) nm.textContent = "Chosen: " + el.files[0].name + " (stays on your device)";
      toast("Reference photo noted (demo)");
    }
  }
});
document.addEventListener("input", function (ev) {
  var el = ev.target;
  if (el.id === "shopSearch") { shopState.q = el.value; renderShopGrid(); }
  if (el.id === "fMax") {
    shopState.max = parseInt(el.value, 10);
    var lbl = $("#fMaxLabel"); if (lbl) lbl.textContent = taka(shopState.max);
    renderShopGrid();
  }
  if (el.hasAttribute && el.hasAttribute("data-validate")) validateField(el);
});
document.addEventListener("submit", function (ev) {
  var form = ev.target;
  if (form.id === "checkoutForm") {
    ev.preventDefault();
    if (!validateForm(form)) return;
    var district = $("#coDistrict").value || "Dhaka";
    var t = checkoutTotals(district);
    var db = demoDB();
    var no = "DL-ORD-" + db.seq++;
    db.orders.unshift({ no: no, customer: $("#coName").value.trim(), item: state.bag.map(function (i) { return i.name + " (" + i.size + ") ×" + i.qty; }).join(", "), total: t.total, stage: 0, source: "Online" });
    saveDB(db);
    state.lastOrder = {
      justPlaced: true, no: no,
      name: $("#coName").value.trim(), phone: $("#coPhone").value.trim(),
      count: bagCount(), delivery: t.delivery, total: t.total, pay: $("#coPay").value
    };
    state.bag = []; state.coupon = null;
    persist(); updateBadges(false); renderBag();
    confetti();
    render();
  }
  if (form.id === "trackForm") {
    ev.preventDefault();
    if (!validateForm(form)) return;
    var no2 = $("#trOrder").value.trim().toUpperCase();
    var db2 = demoDB();
    var found = null;
    db2.orders.forEach(function (o) { if (o.no === no2) found = o; });
    var stage;
    if (found) stage = found.stage;
    else { var m = no2.match(/(\d+)\s*$/); stage = m ? (parseInt(m[1], 10) % 8) : 3; if (stage === 0) stage = 7; }
    $("#trackResult").innerHTML = '<div class="card account-card"><h2>Order ' + esc(no2) + '</h2><p class="p-meta">' + (found ? "Demo order · " + esc(found.item) : "Demo tracking result") + " · Stage " + (stage + 1) + " of 8: " + esc(DATA.stages[stage]) + "</p>" + timelineHTML(stage) +
    '<p>Questions about this order? <a href="' + DATA.whatsapp + '" target="_blank" rel="noopener">Ask on WhatsApp</a>.</p></div>';
    initReveal();
  }
  if (form.id === "contactForm") {
    ev.preventDefault();
    if (!validateForm(form)) return;
    $("#contactNote").textContent = "Message noted (demo). In a real launch we would reply within one working day.";
    form.reset();
    toast("Message sent (demo)");
  }
  if (form.id === "newsletterForm") {
    ev.preventDefault();
    var em = $("#newsletterEmail");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) { $("#newsletterNote").textContent = "Please enter a valid email."; return; }
    $("#newsletterNote").textContent = "Subscribed (demo) — welcome to Dola Fashion updates.";
    em.value = "";
  }
});
document.addEventListener("keydown", function (ev) {
  if (ev.key === "Escape") { closeNav(); closeBag(); closeModal(); }
  if (ev.key === "Enter" && ev.target && ev.target.id === "pdMain") { ev.target.classList.toggle("zoomed"); }
});

/* ---------------- INIT ---------------- */
function initChrome() {
  var track = $("#marqueeTrack");
  if (track) track.innerHTML += track.innerHTML;
  $("#menuBtn").addEventListener("click", openNav);
  $("#navClose").addEventListener("click", closeNav);
  $("#navScrim").addEventListener("click", closeNav);
  $$("#navDrawer a").forEach(function (a) { a.addEventListener("click", closeNav); });
  $("#bagBtn").addEventListener("click", openBag);
  $("#bagClose").addEventListener("click", closeBag);
  $("#bagScrim").addEventListener("click", closeBag);
  $("#modalScrim").addEventListener("click", closeModal);
  window.addEventListener("scroll", function () {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    var fill = $("#threadFill"), needle = $("#threadNeedle");
    if (fill) fill.style.width = p + "%";
    if (needle) needle.style.left = p + "%";
  }, { passive: true });
  if (window.matchMedia("(hover:hover) and (prefers-reduced-motion: no-preference)").matches) {
    document.addEventListener("pointermove", function (ev) {
      var btn = ev.target.closest(".btn");
      $$(".btn").forEach(function (x) { if (x !== btn) x.style.transform = ""; });
      if (!btn) return;
      var r = btn.getBoundingClientRect();
      var mx = (ev.clientX - (r.left + r.width / 2)) * 0.12;
      var my = (ev.clientY - (r.top + r.height / 2)) * 0.18;
      btn.style.transform = "translate(" + mx + "px," + my + "px)";
    });
  }
  updateBadges(false);
  renderBag();
}
window.addEventListener("popstate", render);
initChrome();
render();
