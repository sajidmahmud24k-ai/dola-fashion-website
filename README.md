# Dola Fashion — Demo Website

## English

This is a static demo website (design prototype with demo data and demo imagery).
Orders, bookings and payments are simulated — nothing real is processed.

### Files

- `index.html` — page shell (header, footer, bag drawer)
- `style.css` — all styles (Dola palette: ivory, ink, gold, rose)
- `app.js` — all pages, data and logic (single `DATA` object = one source of truth)
- `assets/` — demo images
- One folder per route (e.g. `shop/`, `product/noor/`) each containing an
  `index.html` copy of the shell, so GitHub Pages path routing works
- `404.html` — same shell; the app shows a friendly 404 view
- `sitemap.xml`, `robots.txt`, `favicon.svg`, `.nojekyll`
- `tools/make-routes.py` — regenerates the route folders from `index.html`

### Put it on GitHub Pages

1. Create a GitHub repository (for example `dolafashiondemo`).
2. Upload **all files and folders** from this ZIP to the repository root
   (keep the folder structure exactly as it is).
3. In the repository go to **Settings → Pages**.
4. Under "Build and deployment", choose **Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
5. Wait 1–2 minutes, then open the Pages URL shown in Settings.

### Preview on your computer

Run this inside the unzipped folder:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

Note: opening `index.html` directly with `file://` will not route
correctly — always use the local server above or GitHub Pages.

### Changing things

- Prices, products, designs, fabrics: edit the `DATA` object at the top
  of `app.js`. Every page reads from there, so nothing can disagree.
- Colors and fonts: edit the variables at the top of `style.css`.
- After editing `index.html`, run `python3 tools/make-routes.py`
  to refresh every route copy. (The script needs `__B__` tokens in
  `index.html`; if you already generated once, restore the tokens first
  or just copy your edit into each route file.)

---

## বাংলা

এটা একটা demo ওয়েবসাইট (design prototype, demo তথ্য আর demo ছবি দিয়ে বানানো)।
Order, booking, payment — সব demo, আসল কিছু হয় না।

### ফাইলগুলো

- `index.html` — মূল পেজের কাঠামো (header, footer, bag)
- `style.css` — সব design (Dola-র রঙ: ivory, ink, gold, rose)
- `app.js` — সব পেজ, তথ্য আর কাজের নিয়ম। দাম/পণ্য সব এক জায়গায় (`DATA`)
- `assets/` — demo ছবি
- প্রতিটা পেজের জন্য আলাদা folder (যেমন `shop/`, `product/noor/`),
  ভিতরে `index.html` — GitHub Pages-এ ঠিকমতো চলার জন্য
- `404.html` — ভুল ঠিকানায় গেলে সুন্দর 404 পেজ দেখাবে
- `sitemap.xml`, `robots.txt`, `favicon.svg`, `.nojekyll`
- `tools/make-routes.py` — route folder আবার বানানোর script

### GitHub Pages-এ তোলা

1. GitHub-এ একটা repository বানাও (যেমন `dolafashiondemo`)।
2. এই ZIP-এর **সব ফাইল আর folder** repository-র মূল জায়গায় upload করো।
   Folder-এর গঠন যেমন আছে তেমনই রাখো।
3. Repository-তে **Settings → Pages**-এ যাও।
4. "Build and deployment"-এ **Deploy from a branch** বেছে নাও,
   branch `main`, folder `/ (root)`। Save করো।
5. ১–২ মিনিট অপেক্ষা করে Settings-এ দেখানো Pages link খোলো।

### নিজের কম্পিউটারে দেখা

ZIP খোলা folder-এর ভিতরে এই command চালাও:

```
python3 -m http.server 8000
```

তারপর browser-এ `http://localhost:8000/` খোলো।

মনে রেখো: `index.html`-এ double-click করে (`file://`) খুললে পেজ
ঠিকমতো চলবে না। উপরের server বা GitHub Pages ব্যবহার করো।

### কিছু বদলাতে চাইলে

- দাম, পণ্য, ডিজাইন, কাপড়: `app.js`-এর উপরের `DATA` অংশ বদলাও।
  সব পেজ ওখান থেকেই তথ্য নেয়, তাই গোলমাল হবে না।
- রঙ আর font: `style.css`-এর উপরের variable বদলাও।
- `index.html` বদলালে `python3 tools/make-routes.py` চালিয়ে
  সব route copy নতুন করে বানাও।
