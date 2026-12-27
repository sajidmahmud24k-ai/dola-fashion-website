/* ============================================================
   v8: Bangla / English switch (ALL text) + mobile collection
   carousel (one card at a time). Sajid's instructions.
   v8 fix: switch could stick in Bangla (hero headline did not
   come back to English). Now every switch re-reads the live
   page, swaps the hero headline first from fixed EN/BN text,
   and one bad node can never stop the rest.
   ============================================================ */
(function () {
  "use strict";

  /* [English, Bangla] pairs for every visible text on the page. */
  var PAIRS = [
    ["Skip to collection", "কালেকশনে যান"],
    ["Outlet: Jamuna Future Park, Level 3", "আউটলেট: যমুনা ফিউচার পার্ক, লেভেল ৩"],
    ["Factory: Dhalibari, Bashundhara", "ফ্যাক্টরি: ঢালিবাড়ি, বসুন্ধরা"],
    ["Home", "হোম"],
    ["Collection", "কালেকশন"],
    ["Outlet", "আউটলেট"],
    ["Contact", "যোগাযোগ"],
    ["Book Home Measurement", "বাসায় মাপের বুকিং দিন"],
    ["BOOK HOME MEASUREMENT", "বাসায় মাপের বুকিং দিন"],
    ["CONTACT US", "যোগাযোগ করুন"],
    ["Dola Fashion · Dhaka", "ডোলা ফ্যাশন · ঢাকা"],
    ["DOLA FASHION · DHAKA", "ডোলা ফ্যাশন · ঢাকা"],
    ["Discover personalized fashion with professional home measurement and beautifully crafted outfits designed exclusively for you.",
     "বাসায় এসে যত্ন করে মাপ নেওয়া হয়, তারপর শুধু আপনার জন্যই সুন্দর করে পোশাক তৈরি করা হয়।"],
    ["Starting from ৳500", "শুরু মাত্র ৫০০ টাকা থেকে"],
    ["Stitching", "সেলাই"],
    ["Serving: Dhaka", "সেবা: ঢাকা"],
    ["We come to your home to measure", "বাসায় এসে মাপ নেওয়া হয়"],
    ["Level 3, Jamuna Future Park, Kuril, Dhaka 1229", "লেভেল ৩, যমুনা ফিউচার পার্ক, কুড়িল, ঢাকা ১২২৯"],
    ["Level 3, Jamuna Future Park,", "লেভেল ৩, যমুনা ফিউচার পার্ক,"],
    ["Kuril, Dhaka 1229", "কুড়িল, ঢাকা ১২২৯"],
    ["Level 3, Jamuna Future Park", "লেভেল ৩, যমুনা ফিউচার পার্ক"],
    ["Scroll", "নিচে দেখুন"],
    ["Three Piece", "থ্রি পিস"],
    ["Kurti", "কুর্তি"],
    ["Dress", "ড্রেস"],
    ["Gown", "গাউন"],
    ["Home Measurement in Dhaka", "ঢাকায় বাসায় মাপ নেওয়া হয়"],
    ["Stitching from ৳500", "সেলাই শুরু ৫০০ টাকা থেকে"],
    ["Jamuna Future Park, Level 3", "যমুনা ফিউচার পার্ক, লেভেল ৩"],
    ["Your measurement, your choice", "আপনার মাপে, আপনার পছন্দে"],
    ["What we stitch", "আমরা যা সেলাই করি"],
    ["Our Collection", "আমাদের কালেকশন"],
    ["Pick a style, send us a message, and we will stitch it to your measurement.",
     "পছন্দের স্টাইলটা বেছে মেসেজ পাঠান, আমরা আপনার মাপে সেলাই করে দেব।"],
    ["Most loved", "সবার পছন্দ"],
    ["For big days", "বিশেষ দিনের জন্য"],
    ["Kameez, bottom and dupatta that sit right together.", "কামিজ, সালোয়ার আর ওড়না, সব একসঙ্গে মানানসই।"],
    ["Easy to wear to class, to work or out with friends.", "ক্লাস, অফিস বা বন্ধুদের সঙ্গে বেরোনোর জন্য আরামদায়ক।"],
    ["Tell us the length and sleeve you are comfortable in.", "আপনার পছন্দের লম্বা আর হাতা বলুন, সেভাবেই বানাব।"],
    ["A long, graceful piece for weddings and parties.", "বিয়ে আর অনুষ্ঠানের জন্য লম্বা, সুন্দর একটা পোশাক।"],
    ["Order on WhatsApp", "WhatsApp-এ অর্ডার করুন"],
    ["Not sure which one suits you?", "কোনটা আপনাকে মানাবে বুঝতে পারছেন না?"],
    ["Message us on WhatsApp", "WhatsApp-এ মেসেজ করুন"],
    ["and we will help you choose.", "আমরা বেছে নিতে সাহায্য করব।"],
    ["How it works", "কীভাবে কাজ করে"],
    ["Six steps from your door", "আপনার দরজা থেকে"],
    ["to your wardrobe", "আপনার ওয়ারড্রোব পর্যন্ত"],
    ["Scroll to follow the journey, or select a step.", "স্ক্রল করে ধাপগুলো দেখুন, বা একটা ধাপ বেছে নিন।"],
    ["Step 1 of 6", "ধাপ ১ / ৬"],
    ["Step 2 of 6", "ধাপ ২ / ৬"],
    ["Step 3 of 6", "ধাপ ৩ / ৬"],
    ["Step 4 of 6", "ধাপ ৪ / ৬"],
    ["Step 5 of 6", "ধাপ ৫ / ৬"],
    ["Step 6 of 6", "ধাপ ৬ / ৬"],
    ["Choose your service", "সেবা বেছে নিন"],
    ["Home visit, a saved measurement, or our outlet.", "বাসায় এসে মাপ, আগের রাখা মাপ, বা আমাদের আউটলেট।"],
    ["Pick the garment", "পোশাক বেছে নিন"],
    ["Three piece, kurti, dress or something of your own.", "থ্রি পিস, কুর্তি, ড্রেস বা আপনার নিজের পছন্দের কিছু।"],
    ["Bring the design", "ডিজাইনটা দিন"],
    ["Choose from the gallery, upload a photo, or describe it.", "গ্যালারি থেকে বাছুন, ছবি পাঠান, বা বলে বুঝিয়ে দিন।"],
    ["Select the fabric", "কাপড় বেছে নিন"],
    ["Ours or yours. Then neckline, sleeve and length.", "আমাদের কাপড় বা আপনার। তারপর গলা, হাতা আর লম্বা ঠিক করুন।"],
    ["Tell us where and when", "কোথায় আর কখন বলুন"],
    ["Pick your area, date and a free time slot.", "আপনার এলাকা, তারিখ আর সুবিধামতো সময় বেছে নিন।"],
    ["Confirm and track", "নিশ্চিত করুন, খোঁজ রাখুন"],
    ["Get a booking ID and follow your outfit to the door.", "বুকিং নম্বর পাবেন, পোশাক বাসায় পৌঁছানো পর্যন্ত খোঁজ রাখতে পারবেন।"],
    ["Start booking", "বুকিং শুরু করুন"],
    ["Home measurement in Dhaka", "ঢাকার ভেতরে বাসায় এসে মাপ নেওয়া হয়"],
    ["Visit us", "আমাদের আউটলেটে আসুন"],
    ["Our Outlet", "আমাদের আউটলেট"],
    ["Come and see the fabric in your hand, or book a home measurement and we will come to you.",
     "এসে হাতে ধরে কাপড় দেখুন, বা বাসায় মাপের বুকিং দিন, আমরাই আপনার কাছে যাব।"],
    ["Dola Fashion Outlet", "ডোলা ফ্যাশন আউটলেট"],
    ["Open", "খোলা থাকে"],
    ["11:00 AM to 8:00 PM", "সকাল ১১টা থেকে রাত ৮টা"],
    ["Address", "ঠিকানা"],
    ["Call or WhatsApp", "কল বা WhatsApp"],
    ["Email", "ইমেইল"],
    ["Get Directions", "পথ দেখুন"],
    ["Stitched to your fit", "আপনার মাপে সেলাই করা"],
    ["Three piece, kurti, dress and gown, made to your measurement. Home measurement in Dhaka, stitching from ৳500.",
     "থ্রি পিস, কুর্তি, ড্রেস আর গাউন, আপনার মাপে তৈরি। ঢাকায় বাসায় মাপ নেওয়া হয়, সেলাই শুরু ৫০০ টাকা থেকে।"],
    ["We take measurements at your home in Dhaka.", "ঢাকার ভেতরে বাসায় এসে মাপ নেওয়া হয়।"],
    ["See location on Google Map", "Google Map-এ জায়গাটা দেখুন"],
    ["Factory Location", "ফ্যাক্টরির ঠিকানা"],
    ["Dhalibari, Bashundhara, Dhaka", "ঢালিবাড়ি, বসুন্ধরা, ঢাকা"],
    ["See on Google Map", "Google Map-এ দেখুন"],
    ["Useful Links", "দরকারি লিংক"],
    ["Call 01892-580609", "কল করুন 01892-580609"],
    ["Send a Message", "মেসেজ পাঠান"],
    ["Write your message here. It will open in WhatsApp, ready to send.",
     "এখানে মেসেজ লিখুন। WhatsApp-এ খুলবে, পাঠানোর জন্য তৈরি থাকবে।"],
    ["Your name", "আপনার নাম"],
    ["Phone number", "ফোন নম্বর"],
    ["(optional)", "(না দিলেও চলবে)"],
    ["Message", "মেসেজ"],
    ["Send on WhatsApp", "WhatsApp-এ পাঠান"],
    ["WhatsApp did not open?", "WhatsApp খোলেনি?"],
    ["Tap here to send your message", "মেসেজ পাঠাতে এখানে টিপ দিন"],
    [".", "।"],
    ["Dola Fashion. All rights reserved.", "ডোলা ফ্যাশন। সর্বস্বত্ব সংরক্ষিত।"],
    ["Chat with us", "আমাদের সঙ্গে কথা বলুন"],
    /* attributes: aria-label / placeholder / title / alt */
    ["Open menu", "মেনু খুলুন"],
    ["Close menu", "মেনু বন্ধ করুন"],
    ["Pause hero video", "ভিডিও থামান"],
    ["Play hero video", "ভিডিও চালান"],
    ["Scroll to collection", "কালেকশনে যান"],
    ["Back to top", "ওপরে যান"],
    ["Chat with Dola Fashion on WhatsApp", "WhatsApp-এ ডোলা ফ্যাশনের সঙ্গে কথা বলুন"],
    ["Dola Fashion — home", "ডোলা ফ্যাশন — হোম"],
    ["Dola Fashion on social media", "সোশ্যাল মিডিয়ায় ডোলা ফ্যাশন"],
    ["Main", "প্রধান মেনু"],
    ["Previous item", "আগেরটা"],
    ["Next item", "পরেরটা"],
    ["Collection items", "কালেকশনের পোশাক"],
    ["Three piece, kurti, dress, gown, home measurement in Dhaka, Jamuna Future Park",
     "থ্রি পিস, কুর্তি, ড্রেস, গাউন, ঢাকায় বাসায় মাপ, যমুনা ফিউচার পার্ক"],
    ["Step 1: Choose your service", "ধাপ ১: সেবা বেছে নিন"],
    ["Step 2: Pick the garment", "ধাপ ২: পোশাক বেছে নিন"],
    ["Step 3: Bring the design", "ধাপ ৩: ডিজাইনটা দিন"],
    ["Step 4: Select the fabric", "ধাপ ৪: কাপড় বেছে নিন"],
    ["Step 5: Tell us where and when", "ধাপ ৫: কোথায় আর কখন বলুন"],
    ["Step 6: Confirm and track", "ধাপ ৬: নিশ্চিত করুন, খোঁজ রাখুন"],
    ["Map: Jamuna Future Park, Kuril, Dhaka 1229", "ম্যাপ: যমুনা ফিউচার পার্ক, কুড়িল, ঢাকা ১২২৯"],
    ["Tap to skip", "বাদ দিতে টিপ দিন"],
    ["e.g. Fatema Rahman", "যেমন: ফাতেমা রহমান"],
    ["I want a three piece. Please tell me the price and time.", "আমি একটা থ্রি পিস বানাতে চাই। দাম আর সময়টা জানাবেন।"],
    ["Emerald three piece with gold work and a beige dupatta", "সবুজ থ্রি পিস, সোনালি কাজ আর হালকা রঙের ওড়না"],
    ["Beige kurti with light gold work, worn with white trousers", "হালকা রঙের কুর্তি, হালকা সোনালি কাজ"],
    ["Long black evening dress with gold embroidery", "লম্বা কালো ড্রেস, সোনালি সুতার কাজ"],
    ["Deep maroon gown with gold border work", "গাঢ় মেরুন গাউন, সোনালি পাড়ের কাজ"],
    ["Talking about an outfit at Dola Fashion", "ডোলা ফ্যাশনে পোশাক নিয়ে কথা বলা হচ্ছে"],
    ["Emerald three piece with gold work", "সবুজ থ্রি পিস, সোনালি কাজ"],
    ["A maroon gown design with gold work", "মেরুন গাউনের ডিজাইন, সোনালি কাজ"],
    ["Green and gold jamdani fabric in hand", "হাতে সবুজ আর সোনালি জামদানি কাপড়"],
    ["Inside the Dola Fashion outlet", "ডোলা ফ্যাশন আউটলেটের ভেতর"],
    ["Happy customer in her finished outfit", "তৈরি পোশাক পরে খুশি ক্রেতা"],
    ["Inside the Dola Fashion outlet, with racks of colourful outfits", "ডোলা ফ্যাশন আউটলেটের ভেতর, রঙিন পোশাকের সারি"],
    /* WhatsApp prefilled messages */
    ["Hello Dola Fashion, I want to know more.", "আসসালামু আলাইকুম ডোলা ফ্যাশন, আমি আরো জানতে চাই।"],
    ["Hello Dola Fashion, I want to order a Three Piece. Please share the details.",
     "আসসালামু আলাইকুম ডোলা ফ্যাশন, আমি একটা থ্রি পিস অর্ডার করতে চাই। বিস্তারিত জানাবেন।"],
    ["Hello Dola Fashion, I want to order a Kurti. Please share the details.",
     "আসসালামু আলাইকুম ডোলা ফ্যাশন, আমি একটা কুর্তি অর্ডার করতে চাই। বিস্তারিত জানাবেন।"],
    ["Hello Dola Fashion, I want to order a Dress. Please share the details.",
     "আসসালামু আলাইকুম ডোলা ফ্যাশন, আমি একটা ড্রেস অর্ডার করতে চাই। বিস্তারিত জানাবেন।"],
    ["Hello Dola Fashion, I want to order a Gown. Please share the details.",
     "আসসালামু আলাইকুম ডোলা ফ্যাশন, আমি একটা গাউন অর্ডার করতে চাই। বিস্তারিত জানাবেন।"],
    ["Hello Dola Fashion, please help me choose a style.",
     "আসসালামু আলাইকুম ডোলা ফ্যাশন, কোন স্টাইলটা আমাকে মানাবে বেছে নিতে সাহায্য করুন।"],
    ["Hello Dola Fashion, I want to book a home measurement.\nName: \nArea in Dhaka: \nWhat I want to stitch: \nPreferred day and time: ",
     "আসসালামু আলাইকুম ডোলা ফ্যাশন, আমি বাসায় মাপের বুকিং দিতে চাই।\nনাম: \nঢাকার এলাকা: \nযা সেলাই করতে চাই: \nপছন্দের দিন ও সময়: "]
  ];

  var toBn = {}, toEn = {};
  PAIRS.forEach(function (pair) { toBn[pair[0]] = pair[1]; toEn[pair[1]] = pair[0]; });
  /* A few nodes are Bangla in the English page; map them too. */
  toEn["বাসায় এসে মাপ নেওয়া হয়"] = "We come to your home to measure";
  toEn["আপনার মাপে, আপনার পছন্দে"] = "Your measurement, your choice";
  toEn["ঢাকার ভেতরে বাসায় এসে মাপ নেওয়া হয়"] = "Home measurement in Dhaka";
  toEn["ঢাকার ভেতরে বাসায় এসে মাপ নেওয়া হয়।"] = "We take measurements at your home in Dhaka.";
  toEn["বাসায় এসে মাপ নেওয়া হয়, ঢাকার ভেতরে"] = "Home measurement, inside Dhaka";
  toBn["Home measurement, inside Dhaka"] = "বাসায় এসে মাপ নেওয়া হয়, ঢাকার ভেতরে";

  var ATTRS = ["aria-label", "placeholder", "title", "alt"];

  /* Read the LIVE page every switch. The old version kept a list
     of text nodes from first load; once the hero headline (or any
     other part) was replaced, that list pointed at removed nodes
     and the switch could stick in one language. */
  function collect() {
    var found = { textNodes: [], attrNodes: [], waLinks: [] };
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var tag = node.parentNode && node.parentNode.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
        return node.nodeValue && node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var node;
    while ((node = walker.nextNode())) found.textNodes.push(node);
    document.querySelectorAll("*").forEach(function (el) {
      ATTRS.forEach(function (attr) {
        if (el.hasAttribute && el.hasAttribute(attr)) found.attrNodes.push([el, attr]);
      });
      if (el.tagName === "A" && el.href && el.href.indexOf("wa.me") > -1) found.waLinks.push(el);
    });
    return found;
  }

  /* Fixed headline text for both languages — never captured from
     the page, so it can always switch back. */
  var heroTitleEn =
    '<span class="hero-line" data-hero>Your Perfect Fit,</span>' +
    '<span class="hero-line" data-hero>Designed <em>Around You.</em></span>';
  var heroTitleBn =
    '<span class="hero-line" data-hero>আপনার পারফেক্ট ফিট,</span>' +
    '<span class="hero-line" data-hero>শুধু আপনার জন্য <em>ডিজাইন।</em></span>';

  function translateValue(value, map) {
    if (typeof value !== "string") return value;
    var trimmed = value.trim();
    if (!map[trimmed]) return value;
    return value.replace(trimmed, map[trimmed]);
  }

  function applyLang(lang) {
    lang = lang === "bn" ? "bn" : "en";
    var map = lang === "bn" ? toBn : toEn;
    document.documentElement.lang = lang;
    /* Hero headline FIRST, so it always switches even if
       something else on the page misbehaves. */
    var heroTitle = document.querySelector(".hero-title");
    if (heroTitle) heroTitle.innerHTML = lang === "bn" ? heroTitleBn : heroTitleEn;
    var found = collect();
    found.textNodes.forEach(function (node) {
      try {
        if (!node.parentNode) return;
        if (node.parentNode.closest && node.parentNode.closest(".lang-switch")) return;
        if (node.parentNode.closest && node.parentNode.closest(".hero-title")) return;
        node.nodeValue = translateValue(node.nodeValue, map);
      } catch (e) { /* one node must never stop the switch */ }
    });
    found.attrNodes.forEach(function (pair) {
      try {
        var current = pair[0].getAttribute(pair[1]);
        if (current) pair[0].setAttribute(pair[1], translateValue(current, map));
      } catch (e) { /* keep going */ }
    });
    found.waLinks.forEach(function (link) {
      try {
        var url = new URL(link.href);
        var text = url.searchParams.get("text");
        if (text && map[text]) {
          url.searchParams.set("text", map[text]);
          link.href = url.toString();
        }
      } catch (e) { /* keep original link */ }
    });
    document.title = lang === "bn"
      ? "ডোলা ফ্যাশন — আপনার পারফেক্ট ফিট, শুধু আপনার জন্য ডিজাইন"
      : "Dola Fashion — Your Perfect Fit, Designed Around You";
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("dola-lang", lang); } catch (e) {}
    if (window.ScrollTrigger) setTimeout(function () { window.ScrollTrigger.refresh(); }, 60);
    document.dispatchEvent(new CustomEvent("dola:lang", { detail: lang }));
  }

  var initial = document.documentElement.lang === "bn" ? "bn" : "en";
  applyLang(initial);

  document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang-btn"));
    });
  });
  window.DolaSetLang = applyLang;

  /* ============================================================
     Mobile collection carousel: ONE card at a time, swipe,
     dots + arrows. Desktop/tablet grid unchanged.
     ============================================================ */
  var grid = document.getElementById("collectionGrid");
  var dotsWrap = document.getElementById("collectionDots");
  var prevBtn = document.getElementById("collectionPrev");
  var nextBtn = document.getElementById("collectionNext");
  if (grid && dotsWrap) {
    var slides = Array.prototype.slice.call(grid.children);
    var dots = slides.map(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", (i + 1) + " / " + slides.length);
      dot.addEventListener("click", function () { goTo(i); });
      dotsWrap.appendChild(dot);
      return dot;
    });
    var current = 0;
    function slideWidth() {
      return slides[0] ? slides[0].getBoundingClientRect().width + 16 : grid.clientWidth;
    }
    function setDots(index) {
      current = Math.max(0, Math.min(slides.length - 1, index));
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === current);
        dot.setAttribute("aria-current", i === current ? "true" : "false");
      });
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === slides.length - 1;
    }
    function goTo(index) {
      var target = Math.max(0, Math.min(slides.length - 1, index));
      grid.scrollTo({ left: target * slideWidth(), behavior: "smooth" });
      setDots(target);
    }
    var scrollTick = false;
    grid.addEventListener("scroll", function () {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(function () {
        setDots(Math.round(grid.scrollLeft / slideWidth()));
        scrollTick = false;
      });
    }, { passive: true });
    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(current + 1); });
    window.DolaCollectionGoTo = goTo;
    setDots(0);
  }
})();
