# Dola Fashion — Landing Page

এক পেজের landing page। HTML, CSS, JavaScript আর Bootstrap 5.3.8 দিয়ে বানানো।
Phone, tablet, laptop, বড় screen — সব জায়গায় ঠিকমতো দেখাবে।

## কীভাবে খুলবে

`index.html` ফাইলটা browser-এ খুললেই page দেখা যাবে।
তবে font, Bootstrap, icon আর Google Map আসে internet থেকে,
তাই internet ছাড়া design পুরোপুরি আসবে না।

## Google Form link বসানো

এখন Google Form-এর link নেই, তাই **Book Home Measurement** button
WhatsApp-এ booking message পাঠায়।

Link পেলে শুধু এই একটা কাজ:

1. `assets/js/main.js` ফাইলটা খোলো।
2. একদম ওপরে এই লাইনটা খুঁজো:

   ```js
   var GOOGLE_FORM_URL = "";
   ```

3. দুইটা উদ্ধৃতি চিহ্নের ভেতরে form-এর link বসাও:

   ```js
   var GOOGLE_FORM_URL = "https://forms.gle/তোমার-link";
   ```

4. Save করো। ব্যস, সব Book button এখন Google Form খুলবে।

## যা যা আছে

- ওপরে topbar: ফোন, email, outlet ঠিকানা, factory ঠিকানা (Dhalibari, Bashundhara), Facebook, Instagram, LinkedIn, WhatsApp
- Page খুললে আসল velvet পর্দা খুলে logo দেখা যায়
- 6 Steps: বাম থেকে ডানে, scroll করলে step বদলায়, click করলেও বদলায়
- ভাসমান গোল navbar, phone-এ menu button
- Navbar-এ **বাংলা | EN** switch: বাংলায় টিপ দিলে সব লেখা বাংলা, EN-এ টিপ দিলে সব English (পছন্দটা মনে থাকে)
- Phone-এ Collection একটা একটা করে card, swipe / arrow / dot দিয়ে বদলানো যায়
- Hero video, দুইটা button, দাম/সার্ভিস/ঠিকানার তথ্য, চলমান ticker
- Collection: Three Piece, Kurti, Dress, Gown — প্রতিটায় WhatsApp order button
- Outlet: ছবি, খোলার সময়, ঠিকানা, Google Map, Get Directions button
- Footer: logo, Factory Location (Dhalibari, Bashundhara, Dhaka), Collection link, Useful Links, message form
- Message form submit করলে লেখাগুলো WhatsApp-এ ready হয়ে খুলবে
- ডানদিকে WhatsApp button, scroll করলে ওপরে ওঠার button
- Scroll করলে animation, ওপরে scroll progress bar

## ফাইল কোথায়

- `index.html` — পুরো page
- `assets/css/style.css` — design
- `assets/js/main.js` — button, form, menu, animation
- `assets/js/v8.js` — বাংলা/English switch আর phone-এর collection carousel
- `assets/img/` — logo, favicon, collection আর outlet-এর ছবি
- `assets/video/hero.mp4` — বড় screen-এর hero video
- `assets/video/hero-mobile.mp4` — phone-এর জন্য হালকা video

## রঙ আর font

- রঙ: `#252525`, `#D6BE9C`, সাদা `#FFFFFF`
- Heading: Playfair Display, লেখা: Inter, বাংলা: Hind Siliguri

## Factory-র ঠিকানা

Footer আর topbar-এ **Factory Location: Dhalibari, Bashundhara, Dhaka** বসানো আছে,
Google Map linkসহ। ঠিকানা বদলালে `assets/js/main.js`-এর ওপরে
`FACTORY_LOCATION` লাইনটা বদলে দিলেই হবে।

## v2-তে নতুন যা আছে

- প্রতিটা section আরো সুন্দর, গোছানো, কম ফাঁকা জায়গা
- সব ছবি চারকোনা, gold corner design, hover-এ shine
- নতুন **6 Steps** section: ডান থেকে বামে ১ থেকে ৬ ধাপ,
  scroll করলে gold line ডান থেকে বামে আঁকা হয়
- Footer-এ Factory Location
- আরো scroll animation: ছবি clip reveal, heading-এর gold line,
  button-এ magnetic hover, Top-Up button-এ scroll progress ring

## v4-তে নতুন যা আছে

- 6 Steps এখন পুরনো Dola site-এর মতো cream রঙের, **বাম থেকে ডানে** ১ থেকে ৬,
  বড় ছবি/icon ওপরে বদলায়, scroll আর click দুইভাবেই step বদলায়,
  শেষে Start booking button
- Topbar আর footer-এ factory ঠিকানা: Dhalibari, Bashundhara
- Book Home Measurement button আরো সুন্দর: gold gradient, shine, calendar icon
- পর্দা এখন আসল velvet কাপড়ের ছবি, গুছিয়ে দুই পাশে খোলে, golden আলো আসে

## v6-তে নতুন যা আছে

- পর্দা এখন **আসল video**: ভারী velvet পর্দা সত্যিই গুছিয়ে দুই পাশে খোলে,
  golden আলো আসে, তারপর কাটা/লাফ ছাড়াই hero video শুরু হয়
- Page খুললে প্রায় ৩ সেকেন্ডের intro, tap/click করলেই skip হয়ে hero আসে
- 6 Steps-এ **golden chain line**: ছোট ছোট সোনালি বিন্দু আর link ring দিয়ে
  cardগুলো ১ থেকে ৬ পর্যন্ত যুক্ত, scroll/click-এ chain জ্বলে ওঠে

## Live link আর branch

- **Live website:** https://sajidmahmud24k-ai.github.io/dola-fashion-website/
  (এখনকার v8 landing page; `main` branch থেকে আসে)
- `main` branch — এখনকার live version। সব নতুন কাজ এখানেই হয়।
- `backup-old-v4-2026-12-27` branch — পুরনো v4 version-এর backup copy।
  Live site এখান থেকে আসে না; শুধু পুরনো version ফিরে দেখার জন্য রাখা।

## Root-এর বাকি folder গুলো কী

Root-এ `about/`, `shop/`, `book/`, `collections/`, `outlet/`-এর মতো অনেক
folder আছে — এগুলো আগের multi-page site-এর page। এখনকার landing page
হলো root-এর `index.html` আর `assets/` (`assets/css/style.css`,
`assets/js/`, `assets/img/` ছবি, `assets/video/` hero ও পর্দার video)।
পুরনো folder গুলো delete করা হয়নি, যাতে আগের কাজ হারিয়ে না যায়।
`assets/`-এর ওপরের স্তরে আগের site-এর অনেক ছবিও আছে; নতুন landing-এর
ছবি `assets/img/`-তে।

এটা demo version — Book button এখন WhatsApp-এ যায়, Google Form link
বসানো বাকি (ওপরে নিয়ম লেখা আছে)।
