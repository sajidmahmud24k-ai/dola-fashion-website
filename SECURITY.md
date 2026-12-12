# Security — Dola Fashion (v3 demo)

This site is a **demo**. It runs entirely in the visitor's browser on static
hosting (GitHub Pages). Orders, bookings, payments, accounts and the admin
panel are simulated with demo data stored in the browser's localStorage.
Nothing here protects real money, real accounts, or real customer data —
because none of those exist yet. This document describes what v3 does to be
as safe as a static demo can be, and what a real launch still needs
(see `LAUNCH-CHECKLIST.md`).

## What v3 implements

- **Content-Security-Policy on every page** (meta tag in every shell):
  `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
  font-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:;
  connect-src 'self'; worker-src 'self'; manifest-src 'self';
  base-uri 'self'; form-action 'self'; object-src 'none'`.
  No inline scripts run anywhere; injected third-party scripts, objects,
  and off-site form posts are blocked by the browser.
- **Self-hosted fonts.** Playfair Display, Plus Jakarta Sans and Hind
  Siliguri are served from `assets/fonts/` — the site makes no requests to
  Google Fonts or any other third party, so no visitor data leaks to a font
  CDN and the CSP can stay `'self'`-only.
- **Output escaping.** All user/demo text rendered into the page goes
  through an `esc()` helper that escapes `& < > " '`, so names, reviews,
  notes and form input cannot break out into markup (XSS defence).
- **Allowlists for URL parameters and stored data.** Route names, product
  IDs, sort/filter values and role names are checked against fixed lists;
  anything unknown falls back to a safe default. Stored demo data is parsed
  defensively (guarded `JSON.parse` with shape checks) so corrupted or
  tampered localStorage cannot crash or poison the app.
- **Upload validation (demo).** Photo uploads in the demo are checked for
  file type (images only) and size before preview, and are never sent
  anywhere — they stay in the browser as object URLs.
- **Frame guard.** The app refuses to run its interactive UI inside a
  third-party frame (clickjacking guard in `app.js`). Note: GitHub Pages
  cannot send `X-Frame-Options` / CSP `frame-ancestors` headers, so the
  real header-level protection arrives with the launch setup in
  `LAUNCH-CHECKLIST.md` (Cloudflare in front).
- **Referrer + theme metas.** `referrer: strict-origin-when-cross-origin`
  limits what other sites learn about visitors.
- **No secrets in the code.** There are no API keys, passwords, or tokens
  anywhere in this repository. The demo "admin" has no password because it
  protects nothing — it is a labelled demo with fake data.
- **Demo honesty.** Demo banners, "Demo imagery" labels, demo-labelled
  reviews and orders, and a public "View the demo as" role switcher make it
  clear this is not a live shop. The demo never asks for real payment
  details, passwords, or OTP codes. If any page claiming to be Dola Fashion
  asks for those, it is not this demo.

## Honest limits of this demo

- **Browser demo admin is NOT real security.** Anyone can open the demo
  admin, switch roles, or edit localStorage. That is by design for a demo —
  the data is fake and lives only in that visitor's own browser. It must
  never be mistaken for access control.
- **No real authentication.** There are no accounts, passwords, or OTPs.
  A real launch needs server-side login (phone OTP), two-factor
  authentication for admin, and server-checked roles on every request.
- **Prices and coupons are browser-computed.** In a real shop they must be
  recomputed and validated on the server; anything the browser sends can be
  tampered with.
- **Personal data stays on the device.** Demo measurements/addresses live
  in localStorage only. A real launch needs encrypted server storage,
  data export/delete for customers, and backups.
- **Static-hosting header limits.** GitHub Pages cannot set HSTS,
  `frame-ancestors`, or other response headers. The launch checklist puts
  Cloudflare (free tier) in front to add them.

## Reporting a security issue

- Phone / WhatsApp: +880 1892-580609
- WhatsApp link: https://wa.me/8801892580609
- Machine-readable contact: `.well-known/security.txt`

Please describe what you found and how to reproduce it. Do not test against
other people's devices or data — this demo holds no real customer data, and
the real shop (when launched) will have its own reporting process.
