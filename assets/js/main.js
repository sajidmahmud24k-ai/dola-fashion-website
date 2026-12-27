/* ============================================================
   Dola Fashion landing page

   Google Form link পেলে নিচের GOOGLE_FORM_URL-এর ভেতরে
   link-টা বসিয়ে দিলেই Book Home Measurement button
   সরাসরি Google Form খুলবে।
   এখন link নেই, তাই button WhatsApp-এ booking message পাঠায়।
   ============================================================ */
var GOOGLE_FORM_URL = "";

/* ============================================================
   Factory-র ঠিকানা: Dhalibari, Bashundhara, Dhaka।
   ঠিকানা বদলালে নিচের FACTORY_LOCATION বদলে দিলেই হবে,
   Google Map link নিজে নিজে তৈরি হয়ে যাবে।
   ============================================================ */
var FACTORY_LOCATION = "Dhalibari, Bashundhara, Dhaka";
var FACTORY_MAP_URL = "https://www.google.com/maps/search/?api=1&query=Dhalibari%2C+Bashundhara%2C+Dhaka";

(function () {
  "use strict";

  var WHATSAPP_NUMBER = "8801892580609";
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function isBn() { return document.documentElement.lang === "bn"; }

  function waLink(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }

  /* ---- Book Home Measurement buttons ---- */
  var bookingMessage =
    "Hello Dola Fashion, I want to book a home measurement.\n" +
    "Name: \nArea in Dhaka: \nWhat I want to stitch: \nPreferred day and time: ";
  document.querySelectorAll(".js-book").forEach(function (btn) {
    btn.href = GOOGLE_FORM_URL ? GOOGLE_FORM_URL : waLink(bookingMessage);
  });

  /* ---- Factory location (footer) ---- */
  var factoryText = document.getElementById("factoryLocationText");
  var factoryLink = document.getElementById("factoryMapLink");
  if (factoryText && FACTORY_LOCATION) factoryText.textContent = FACTORY_LOCATION;
  if (factoryLink) {
    factoryLink.href = FACTORY_MAP_URL ||
      "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(FACTORY_LOCATION);
  }

  /* ---- Hero video: right file for the screen, pause control ---- */
  var video = document.getElementById("heroVideo");
  var introActive = !!document.getElementById("curtain") && !reducedMotion &&
    !(navigator.connection && navigator.connection.saveData);
  var introDelay = introActive ? 2.55 : 0.15;
  var heroStarted = false;
  function startHeroVideo() {
    if (!video || heroStarted || reducedMotion) return;
    heroStarted = true;
    video.setAttribute("autoplay", "");
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }
  var videoToggle = document.getElementById("videoToggle");
  if (video) {
    var saveData = navigator.connection && navigator.connection.saveData;
    var smallScreen = window.matchMedia("(max-width: 767px)").matches;
    video.src = smallScreen || saveData ? "assets/video/hero-mobile.mp4" : "assets/video/hero.mp4";

    function setToggleIcon() {
      var icon = videoToggle.querySelector("i");
      icon.className = video.paused ? "bi bi-play-fill" : "bi bi-pause-fill";
      videoToggle.setAttribute("aria-label", video.paused ? (isBn() ? "ভিডিও চালান" : "Play hero video") : (isBn() ? "ভিডিও থামান" : "Pause hero video"));
    }
    if (reducedMotion) {
      video.removeAttribute("autoplay");
      video.pause();
    } else if (!introActive) {
      startHeroVideo();
    }
    video.addEventListener("play", setToggleIcon);
    video.addEventListener("pause", setToggleIcon);
    videoToggle.addEventListener("click", function () {
      if (video.paused) { video.play(); } else { video.pause(); }
    });
    setToggleIcon();

    /* Do not keep playing when the hero is far off screen. */
    if ("IntersectionObserver" in window && !reducedMotion) {
      var userPaused = false;
      videoToggle.addEventListener("click", function () { userPaused = video.paused; });
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (!userPaused && heroStarted) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
          } else if (!video.paused) {
            video.pause();
          }
        });
      }, { threshold: 0.05 }).observe(video);
    }
  }

  /* ---- Mobile menu ---- */
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  function closeMenu() {
    mobileMenu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", isBn() ? "মেনু খুলুন" : "Open menu");
  }
  menuBtn.addEventListener("click", function () {
    var open = mobileMenu.hidden;
    mobileMenu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? (isBn() ? "মেনু বন্ধ করুন" : "Close menu") : (isBn() ? "মেনু খুলুন" : "Open menu"));
    if (open && window.gsap && !reducedMotion) {
      gsap.fromTo(mobileMenu, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" });
      gsap.fromTo(mobileMenu.children, { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, ease: "power3.out", clearProps: "opacity,transform" });
    }
  });
  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("click", function (event) {
    if (!mobileMenu.hidden && !event.target.closest(".site-header")) closeMenu();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !mobileMenu.hidden) { closeMenu(); menuBtn.focus(); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 992) closeMenu();
  });

  /* ---- Header shadow, scroll progress, top-up ---- */
  var header = document.getElementById("siteHeader");
  var progressBar = document.getElementById("scrollProgressBar");
  var topUp = document.getElementById("topUp");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, y / max) : 0;
    progressBar.style.width = (ratio * 100) + "%";
    topUp.style.setProperty("--progress", ratio);
    header.classList.toggle("is-scrolled", y > 24);
    topUp.classList.toggle("is-visible", y > 520);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  topUp.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  /* ---- Active nav link ---- */
  var navLinks = document.querySelectorAll("[data-nav]");
  function setActive(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === id);
    });
  }
  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-38% 0px -52% 0px" });
    ["home", "collection", "outlet", "contact"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---- Message form -> WhatsApp ---- */
  var form = document.getElementById("messageForm");
  var formError = document.getElementById("formError");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("fieldName");
    var phone = document.getElementById("fieldPhone");
    var email = document.getElementById("fieldEmail");
    var message = document.getElementById("fieldMessage");
    var problems = [];

    [name, phone, email, message].forEach(function (field) { field.classList.remove("is-invalid"); });
    if (!name.value.trim()) { problems.push(isBn() ? "আপনার নাম" : "your name"); name.classList.add("is-invalid"); }
    /* Bengali digits (০-৯) typed on a Bangla keyboard become English digits. */
    var phoneDigits = phone.value.replace(/[০-৯]/g, function (d) {
      return "০১২৩৪৫৬৭৮৯".indexOf(d);
    }).replace(/[\s-]/g, "");
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(phoneDigits)) { problems.push(isBn() ? "সঠিক বাংলাদেশি ফোন নম্বর, যেমন 01712345678" : "a correct Bangladeshi phone number, like 01712345678"); phone.classList.add("is-invalid"); }
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      problems.push(isBn() ? "সঠিক ইমেইল, বা ইমেইলের ঘর খালি রাখুন" : "a correct email, or leave email empty"); email.classList.add("is-invalid");
    }
    if (!message.value.trim()) { problems.push(isBn() ? "আপনার মেসেজ" : "your message"); message.classList.add("is-invalid"); }

    if (problems.length) {
      formError.textContent = isBn()
        ? "দয়া করে দিন: " + problems.join(", ") + "। তারপর আবার পাঠান বোতামে টিপ দিন।"
        : "Please add " + problems.join(", ") + ". Then press send again.";
      formError.hidden = false;
      var firstBad = form.querySelector(".is-invalid");
      if (firstBad) firstBad.focus();
      return;
    }
    formError.hidden = true;
    var text = isBn()
      ? "আসসালামু আলাইকুম ডোলা ফ্যাশন,\n" +
        "নাম: " + name.value.trim() + "\n" +
        "ফোন: " + phoneDigits + "\n" +
        (email.value.trim() ? "ইমেইল: " + email.value.trim() + "\n" : "") +
        "মেসেজ: " + message.value.trim()
      : "Hello Dola Fashion,\n" +
        "Name: " + name.value.trim() + "\n" +
        "Phone: " + phoneDigits + "\n" +
        (email.value.trim() ? "Email: " + email.value.trim() + "\n" : "") +
        "Message: " + message.value.trim();
    var opened = window.open(waLink(text), "_blank", "noopener");
    var fallback = document.getElementById("formFallback");
    document.getElementById("formFallbackLink").href = waLink(text);
    fallback.hidden = !!opened;
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---- REAL curtain video intro -> seamless hero reveal ----
     Curtain video (3.3s) plays over the hero; at 2.45s a warm
     golden flash + crossfade reveals the hero video underneath,
     so the two showrooms never visibly jump. Tap to skip. */
  var curtain = document.getElementById("curtain");
  if (curtain) {
    if (!introActive) {
      curtain.remove();
      document.body.classList.add("intro-done");
    } else {
      document.body.classList.add("curtain-lock", "intro-running");
      var curtainVideo = document.getElementById("curtainVideo");
      var smallScreenIntro = window.matchMedia("(max-width: 767px)").matches;
      var introExt = curtainVideo.canPlayType('video/webm; codecs="vp9"') ? ".webm" : ".mp4";
      curtainVideo.src = (smallScreenIntro
        ? "assets/video/curtain-intro-mobile"
        : "assets/video/curtain-intro") + introExt;
      var curtainDone = false;
      var revealHero = function (skipped) {
        if (curtainDone) return;
        curtainDone = true;
        startHeroVideo();
        document.body.classList.remove("curtain-lock", "intro-running");
        document.body.classList.add("intro-done");
        curtain.classList.add(skipped ? "is-skipped" : "is-revealing");
        setTimeout(function () { curtain.remove(); }, skipped ? 500 : 950);
      };
      curtain.addEventListener("click", function () { revealHero(true); });
      curtainVideo.addEventListener("timeupdate", function () {
        if (curtainVideo.currentTime >= 2.45) revealHero(false);
      });
      curtainVideo.addEventListener("ended", function () { revealHero(false); });
      curtainVideo.addEventListener("error", function () { revealHero(true); }, true);
      var curtainPlay = curtainVideo.play();
      if (curtainPlay && curtainPlay.catch) {
        curtainPlay.catch(function () { revealHero(true); });
      }
      /* Failsafe: never stay locked behind the curtain. */
      setTimeout(function () { revealHero(false); }, 4200);
    }
  }

  /* ---- Animations: GSAP + ScrollTrigger, both directions ----
     Content is visible by default in CSS. If the CDN fails or
     the visitor prefers reduced motion, nothing stays hidden. */
  if (window.gsap && window.ScrollTrigger && !reducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo("[data-hero]",
      { opacity: 0, y: 46 },
      { opacity: 1, y: 0, duration: 1.05, stagger: 0.14, ease: "power3.out", delay: introDelay, clearProps: "transform" });

    gsap.fromTo(".nav-pill",
      { opacity: 0, y: -34 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: Math.max(0, introDelay - 0.15), clearProps: "transform" });

    /* Gentle hero parallax while scrolling away and back. */
    gsap.to(".hero-media video", {
      yPercent: 12, scale: 1.12, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".hero-content", {
      yPercent: -8, opacity: 0.25, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    /* Reveal on scroll down, reverse on scroll up. */
    gsap.utils.toArray("[data-reveal]").forEach(function (el) {
      gsap.fromTo(el,
        { opacity: 0, y: 54 },
        {
          opacity: 1, y: 0, duration: 0.95, ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            end: "bottom 12%",
            toggleActions: "play none none reverse"
          }
        });
    });

    /* Card images drift a little inside their frame. */
    gsap.utils.toArray(".card-media img").forEach(function (img) {
      gsap.fromTo(img, { yPercent: -4 }, {
        yPercent: 4, ease: "none",
        scrollTrigger: { trigger: img.closest(".collection-card"), start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    /* Gold rule under section headings grows in. */
    gsap.utils.toArray(".head-rule").forEach(function (rule) {
      gsap.fromTo(rule, { scaleX: 0 }, {
        scaleX: 1, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: rule, start: "top 90%", toggleActions: "play none none reverse" }
      });
    });

    /* Four-corner images reveal with a clip wipe, both directions. */
    gsap.utils.toArray(".card-media, .outlet-media").forEach(function (media) {
      gsap.fromTo(media,
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0 0 0% 0)", duration: 1.05, ease: "power3.inOut",
          scrollTrigger: { trigger: media, start: "top 92%", toggleActions: "play none none reverse" }
        });
    });

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }


  /* ---- 6 Steps journey: left to right, scroll + click select ---- */
  (function journey() {
    var steps = Array.prototype.slice.call(document.querySelectorAll("[data-journey-step]"));
    var fill = document.getElementById("journeyLineFill");
    var section = document.getElementById("steps");
    if (!steps.length || !section) return;
    var active = 0, manualUntil = 0;
    /* Golden chain line linking the step cards in reading order.
       Beaded base chain + glowing progress thread through the
       number-badge centres; link rings sit in the gaps. */
    var list = section.querySelector(".journey-list");
    var chainSvg = null, chainProgress = null, chainLinks = [], chainLength = 0;
    function buildChain() {
      if (!list) return;
      var wrap = list.parentElement;
      if (!wrap.classList.contains("journey-chain-wrap")) {
        wrap = document.createElement("div");
        wrap.className = "journey-chain-wrap";
        list.parentNode.insertBefore(wrap, list);
        wrap.appendChild(list);
      }
      var old = wrap.querySelector(".journey-chain");
      if (old) old.remove();
      var wrapRect = wrap.getBoundingClientRect();
      var pts = steps.map(function (step) {
        var num = step.querySelector(".journey-num");
        var r = (num || step).getBoundingClientRect();
        return { x: r.left + r.width / 2 - wrapRect.left + 14, y: r.top + r.height / 2 - wrapRect.top + 14 };
      });
      if (pts.length < 2) return;
      var d = "M " + pts[0].x + " " + pts[0].y;
      for (var i = 0; i < pts.length - 1; i++) {
        var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
        var c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
        var c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
        d += " C " + c1x + " " + c1y + ", " + c2x + " " + c2y + ", " + p2.x + " " + p2.y;
      }
      var NS = "http://www.w3.org/2000/svg";
      chainSvg = document.createElementNS(NS, "svg");
      chainSvg.setAttribute("class", "journey-chain");
      chainSvg.setAttribute("aria-hidden", "true");
      chainSvg.setAttribute("width", wrapRect.width + 28);
      chainSvg.setAttribute("height", wrapRect.height + 28);
      var base = document.createElementNS(NS, "path");
      base.setAttribute("class", "chain-base"); base.setAttribute("d", d);
      chainProgress = document.createElementNS(NS, "path");
      chainProgress.setAttribute("class", "chain-progress"); chainProgress.setAttribute("d", d);
      chainSvg.appendChild(base); chainSvg.appendChild(chainProgress);
      chainLinks = [];
      /* Link rings sit on the chain where it crosses a gap
         between cards, so they are actually visible. */
      var cardRects = steps.map(function (step) {
        var r = step.getBoundingClientRect();
        return { l: r.left - wrapRect.left + 14, t: r.top - wrapRect.top + 14,
                 r: r.right - wrapRect.left + 14, b: r.bottom - wrapRect.top + 14 };
      });
      var totalLen = chainProgress.getTotalLength();
      for (var j = 0; j < pts.length - 1; j++) {
        var best = null, bestScore = -1;
        for (var s = 0; s <= 60; s++) {
          var frac = (j + s / 60) / (pts.length - 1);
          var pt = chainProgress.getPointAtLength(totalLen * frac);
          var inside = cardRects.some(function (c) {
            return pt.x > c.l + 4 && pt.x < c.r - 4 && pt.y > c.t + 4 && pt.y < c.b - 4;
          });
          if (inside) continue;
          var score = 1 - Math.abs(s / 60 - 0.5) * 2;
          if (score > bestScore) { bestScore = score; best = pt; }
        }
        var ring = document.createElementNS(NS, "circle");
        ring.setAttribute("class", "chain-link");
        ring.setAttribute("cx", best ? best.x : (pts[j].x + pts[j + 1].x) / 2);
        ring.setAttribute("cy", best ? best.y : (pts[j].y + pts[j + 1].y) / 2);
        ring.setAttribute("r", 7.5);
        if (!best) ring.style.display = "none";
        chainSvg.appendChild(ring); chainLinks.push(ring);
      }
      wrap.insertBefore(chainSvg, list);
      chainLength = totalLen;
      chainProgress.style.strokeDasharray = chainLength;
      updateChain();
    }
    function updateChain() {
      if (!chainProgress || !chainLength) return;
      var frac = reducedMotion ? 1 : active / (steps.length - 1);
      chainProgress.style.strokeDashoffset = chainLength * (1 - frac);
      chainLinks.forEach(function (ring, i) {
        ring.classList.toggle("is-lit", reducedMotion || i < active);
      });
    }
    function setActive(index) {
      active = Math.max(0, Math.min(steps.length - 1, index));
      steps.forEach(function (step, i) {
        step.classList.toggle("is-active", i === active);
        step.classList.toggle("is-done", i < active);
        var btn = step.querySelector("[data-journey-btn]");
        if (btn) btn.setAttribute("aria-pressed", String(i === active));
      });
      if (fill) {
        fill.style.width = (((active + 1) / steps.length) * 100) + "%";
      }
      updateChain();
    }
    steps.forEach(function (step, i) {
      var btn = step.querySelector("[data-journey-btn]");
      if (btn) btn.addEventListener("click", function () {
        manualUntil = Date.now() + 5000;
        setActive(i);
      });
    });
    setActive(0);
    buildChain();
    window.addEventListener("load", buildChain);
    setTimeout(buildChain, 1400);
    var chainResize;
    window.addEventListener("resize", function () {
      clearTimeout(chainResize); chainResize = setTimeout(buildChain, 180);
    });
    if (reducedMotion) return;
    if (window.gsap && window.ScrollTrigger) {
      ScrollTrigger.create({
        trigger: section,
        start: "top 62%",
        end: "bottom 55%",
        onUpdate: function (self) {
          if (Date.now() < manualUntil) return;
          setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)));
        },
        onLeave: function () { if (Date.now() >= manualUntil) setActive(steps.length - 1); },
        onLeaveBack: function () { if (Date.now() >= manualUntil) setActive(0); }
      });
    } else if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && Date.now() >= manualUntil) {
            setActive(Number(entry.target.getAttribute("data-journey-step")));
          }
        });
      }, { rootMargin: "-42% 0px -42% 0px" });
      steps.forEach(function (s) { io.observe(s); });
    }
  })();

  /* ---- Magnetic pull on main buttons (mouse only) ---- */
  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".btn-gold, .btn-ghost, .btn-book, .btn-dark").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        btn.style.transform = "translate(" + x * 8 + "px," + (y * 6 - 2) + "px)";
      });
      btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
    });
  }
})();
