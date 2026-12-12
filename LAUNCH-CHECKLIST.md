# Dola Fashion — Real Launch Checklist

The current site (v3) is a **demo**: static pages, simulated orders/payments,
demo data in the browser. This checklist is the step-by-step path to a real
shop. Tags: **[USER]** = Sajid does it himself · **[SERVER]** = needs a
backend/server · **[MONEY]** = needs spending · **[FREE]** = free.

---

## 1. Backend roadmap [SERVER]

Build (or hire for) a small backend + database. The static front-end can stay
on GitHub Pages/Cloudflare Pages; the backend is a separate service the site
calls over HTTPS.

- [ ] **Phone OTP login** [SERVER] — customers log in with mobile number +
  one-time SMS code. No passwords to store or leak. Sessions via secure,
  httpOnly cookies.
- [ ] **Server-side price & coupon validation** [SERVER] — every order total,
  discount, delivery fee and the bridal 50% advance rule is recomputed on
  the server from the product database. Never trust totals sent by the
  browser.
- [ ] **Payments: bKash + Nagad merchant gateway, plus COD with partial
  advance** [SERVER][MONEY] — integrate official merchant APIs (see §5 for
  applying). Keep cash on delivery, but take a small advance (e.g. delivery
  charge, or 50% for bridal/custom) by bKash/Nagad to cut fake orders.
  Verify every payment callback signature on the server before marking an
  order paid.
- [ ] **Courier API: Steadfast or Pathao** [SERVER][FREE] — create parcels,
  get tracking IDs, and pull delivery status automatically instead of manual
  entry. Both offer merchant APIs after account approval.
- [ ] **SMS / WhatsApp notifications** [SERVER][MONEY] — order confirmation
  (plus the confirmation call), stitching-ready, courier pickup, and
  delivery messages. SMS costs per message; WhatsApp Business API needs
  approval. Start with SMS for OTP + key order updates.
- [ ] **Admin 2FA + audit log + server role checks** [SERVER] — admin login
  requires a second factor (authenticator app). Every admin action is
  written to an audit log (who, what, when). Roles (owner, manager, staff,
  tailor) are enforced on the server for every request — the demo's browser
  role switcher must not exist in production.
- [ ] **Rate limiting** [SERVER] — limit OTP requests, login attempts, coupon
  tries, and order submissions per phone/IP to stop abuse and SMS-cost
  attacks.
- [ ] **Cloudflare (free) in front of the site** [FREE][USER] — point DNS to
  Cloudflare and enable: HTTPS/HSTS, real security headers (CSP
  `frame-ancestors`, `X-Frame-Options`, `X-Content-Type-Options`), bot
  fight mode, and caching. This fixes the header limits of GitHub Pages.
- [ ] **Backups + restore test** [SERVER] — automatic daily database
  backups kept off-server, and an actual restore test before launch (an
  untested backup is not a backup).
- [ ] **Uptime + error alerts** [FREE] — a free uptime monitor (e.g.
  UptimeRobot) and error reporting so failures are noticed by you, not by
  customers.
- [ ] **Privacy: data export/delete + measurement encryption** [SERVER] —
  customers can download and delete their data; body measurements and
  addresses are encrypted at rest, visible only to staff who need them for
  an active order, and auto-deleted after a set retention period.

## 2. GitHub settings at publish time [USER][FREE]

In the repository settings when v3 (or the real site) is published:

- [ ] Pages → **Enforce HTTPS** on.
- [ ] **Dependabot** alerts + security updates on (Settings → Code security).
- [ ] **CodeQL** code scanning on (default setup is enough).
- [ ] **Secret scanning** + push protection on.
- [ ] **Branch protection** on `main`: require pull-request review (or at
  least block force-pushes and deletions) so the live site can't be changed
  by accident.
- [ ] Keep the demo repository and the real-shop repository separate; never
  commit real customer data, keys, or `.env` files.

## 3. Google presence [USER][FREE]

- [ ] **Google Business Profile** [USER] — create/claim "Dola Fashion" with
  the real outlet address, hours, phone (+880 1892-580609), photos of the
  real shop and real work. Verify by postcard/phone as Google requires.
- [ ] **Google Search Console** [USER] — add the site, verify ownership,
  submit `sitemap.xml`, and check coverage after launch. Fix any
  "alternate page with proper canonical" or mobile-usability warnings.
- [ ] Keep the Business Profile hours/photos updated for Eid and Boishakh
  peak seasons.

## 4. Replace demo content with real content [USER]

- [ ] Replace all AI demo photos with **real photos** of real products, real
  fabric, the real outlet, and real staff (with permission). Remove every
  "Demo imagery" label only when the photo is real.
- [ ] Remove all demo reviews/orders. Show only **real customer reviews**
  collected after real orders (with the customer's permission).
- [ ] Confirm real prices, delivery charges, service areas (the 8 home-visit
  zones), outlet address/hours, and cancellation/return rules with the
  business, then update the site copy to match.
- [ ] Remove the demo banner, the "View the demo as" role switcher, and
  "Reset demo data" from the production build.
- [ ] Add real WhatsApp number link, real email, and real social profiles.

## 5. bKash / Nagad merchant applications [USER][MONEY]

- [ ] **Trade licence + business documents** [USER] — merchant accounts need
  a valid trade licence, NID of the owner, bank account details, and shop
  photos. Prepare scanned copies first.
- [ ] **bKash merchant**: apply via bKash's merchant onboarding (agent/
  merchant registration), complete KYC verification, get the merchant
  wallet + API credentials (app key/secret) for the payment gateway.
- [ ] **Nagad merchant**: apply via Nagad's merchant onboarding, complete
  KYC, get merchant ID + API credentials.
- [ ] **Test in sandbox first** [SERVER] — run test payments end-to-end
  (success, failure, refund) before taking real money.
- [ ] Budget for per-transaction merchant fees [MONEY] and decide who pays
  them (shop absorbs, or small surcharge — state it clearly at checkout).
- [ ] Never put gateway secrets in the website code or GitHub — they live
  only on the server (environment variables / secret manager).

## 6. Launch-day checks [USER][SERVER]

- [ ] Place a full test order yourself: browse → book measurement → order →
  pay advance → confirmation SMS/call → courier parcel → tracking → delivery.
- [ ] Test on a mid-range Android phone on mobile data (the real customer
  device), in Bangla and English.
- [ ] Confirm the offline page, 404 page, and PWA install prompt work.
- [ ] Announce on Facebook/WhatsApp only after the test order succeeds.
