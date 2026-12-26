# Dola Fashion — Website v2 (Demo)

## বাংলা

এটা Dola Fashion-এর নতুন demo ওয়েবসাইট। আগের demo সাইটের সব feature এখানে আছে — shop, booking, designs, account, tracking, admin, staff app, POS — আর "View the demo as" role switcher-ও আছে।

- সব order, booking আর payment **demo**। আসল টাকা নেওয়া হয় না।
- সব ছবি AI দিয়ে বানানো demo ছবি ("Demo imagery" লেখা আছে)।
- Data browser-এর localStorage-এ থাকে। "Reset demo data" চাপলে আগের demo data ফিরে আসে।
- চালাতে হলে folder-টা যেকোনো static server-এ তুললেই হবে (যেমন GitHub Pages)। `index.html` খুললেই চলবে, তবে route ঠিকমতো কাজ করতে local server ভালো।

## English

A rebuilt demo storefront + admin for Dola Fashion (custom tailoring, Dhaka), written from scratch in plain HTML/CSS/JavaScript with path routing (one `index.html` shell per route).

### Run locally

```bash
cd dola-fashion-site-v2
python3 -m http.server 8000
# open http://localhost:8000/
```

### What is inside

- Public store: home (curtain hero, story scroll, moods, Try the Look, fabric picker, designs rail, film/reels, bridal, live-price outfit builder), shop with search/filters, product pages, designs gallery, 7-step booking, guest checkout, guest order tracking, account, blog, info pages.
- "View the demo as" role switcher with 13 roles and Reset demo data. Public guests never see personal data; the Customer role shows a labelled demo customer.
- Admin: 21 modules (dashboard, customers, bookings, assignment, measurements, products, categories, designs, orders, production with 10 stages + 7 QC checks, inventory, suppliers, delivery, finance, expenses, marketing, reports, reviews, content/SEO, roles, settings) plus POS billing with receipt.
- Staff app: assignments, 9 field steps, grouped measurement form.
- One math source (`outfitMath`, `bookingMath`, `bagMath` in `app.js`) drives design cards, the builder, booking and checkout, so prices always agree. Bridal/wedding orders use a 50% advance rule.
- Demo honesty: demo banner, demo labels on reviews/orders, no invented outlet shop number/floor. Real payment, login and SMS need a backend and merchant accounts — they remain simulated here.

### Files

- `index.html` + per-route shells, `style.css`, `app.js`
- `assets/` — logo, favicons, demo imagery
- `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll`

Sitemap URLs use the planned GitHub Pages address; update them if the site is published elsewhere.

---

## v3 (2026-12-12)

### বাংলা

v3-তে সাইট আরও সুন্দর ও নিরাপদ করা হয়েছে — নতুন design/animation, নতুন পেজ
(Eid ও Boishakh collection, wedding planner, video consult, swatch kit, style
quiz, measure guide, gift cards, ঢাকায় বাড়িতে মাপের বাংলা পেজ), PWA
(install করা যায়, offline পেজ আছে), আর security শক্ত করা হয়েছে: সব পেজে
Content-Security-Policy, font নিজের সাইট থেকে (Google Fonts আর লাগে না),
inline script নেই।

- নিরাপত্তার বিস্তারিত: `SECURITY.md`
- আসল দোকান চালুর ধাপে ধাপে তালিকা: `LAUNCH-CHECKLIST.md`
- তবুও এটা **demo** — আসল order/payment/login এখনো হয় না।

### English

v3 adds the NOOLAM-style design upgrades, new routes (Eid/Boishakh
collections, wedding planner, video consultation, swatch kit, style quiz,
measure guide, gift cards, a Bengali Dhaka home-measurement landing page,
account measurement card / loyalty / gift cards), PWA support with an
offline page, and a security hardening pass: a strict Content-Security-Policy
on every shell, self-hosted fonts (`assets/fonts/`), no inline scripts,
canonical + Twitter-card meta, and a regenerated `sitemap.xml` (88 URLs).

- Security details and honest demo limits: `SECURITY.md`
- Step-by-step real-launch plan (backend, payments, courier, GitHub/Google
  setup): `LAUNCH-CHECKLIST.md`
- Shell maintenance: `node tools/update-shells.mjs` re-applies the
  security/SEO treatment to all shells and rebuilds the sitemap.
- Still a **demo** — real payment, login and SMS need the backend in the
  launch checklist.

## Folder guide

Each top-level folder is one page route of the live site (for example
`shop/`, `collections/`, `checkout/`, `account/`), so folder names are
part of the public URLs and must not be renamed or moved.

- `index.html`, `404.html`, `offline.html` — home, not-found and offline pages
- `about/`, `our-story/`, `blog/`, `faq/`, `privacy/`, `terms/`,
  `delivery-policy/` — information pages
- `shop/`, `collections/`, `product/`, `designs/`, `bag/`, `checkout/`,
  `wishlist/`, `track/`, `tracking/`, `gift-cards/` — shopping flow (demo)
- `account/`, `admin/`, `staff/`, `pos/` — account and staff screens (demo)
- `book/`, `dhaka-home-measurement/`, `measure-guide/`,
  `custom-dressmaking/`, `style-quiz/`, `swatch-kit/`, `video-consult/`,
  `wedding-planner/`, `outlet/` — booking and service pages
- `assets/` — images, fonts and other static files used by the pages
- `style.css`, `app.js` — shared styles and script for all pages
- `sw.js`, `manifest.webmanifest` — PWA service worker and app manifest
- `sitemap.xml`, `robots.txt` — search-engine files (sitemap is generated)
- `SECURITY.md` — security notes and honest demo limits
- `LAUNCH-CHECKLIST.md` — step-by-step plan for a real launch
