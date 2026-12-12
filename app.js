/* Dola Fashion v3 — demo storefront + admin. Original code written for this rebuild.
   All data below is demo data transcribed from the original demo's seed values. */
'use strict';
/* ===== নিরাপত্তা: অন্য সাইটে এমবেড ঠেকানো ===== */
if (typeof window !== 'undefined' && window.top !== window.self) {
  try { document.documentElement.innerHTML = ''; document.body.textContent = 'Dola Fashion cannot be embedded.'; } catch (e) { /* ignore */ }
  throw new Error('Embedding blocked');
}
if (typeof window !== 'undefined') {
  window.addEventListener('error', () => {
    if (window.__errShown) return;
    const app = document.getElementById('app');
    if (app && !app.querySelector('.notfound')) {
      window.__errShown = true;
      app.innerHTML = '<div class="notfound"><h1>Something went wrong</h1><p>Please reload the page.</p><button class="btn btn-maroon" data-action="reload-page">Reload page</button></div>';
    }
  });
}

/* ============ DATA (ডেটা) ============ */
const DATA = {
  phone: '+880 1892-580609', tel: 'tel:+8801892580609', wa: 'https://wa.me/8801892580609',
  instagram: 'https://www.instagram.com/dolafashion.bd',
  outlet: { name: 'Dola Fashion flagship outlet', place: 'Jamuna Future Park, Kuril, Dhaka', hours: 'Daily 11:00 AM – 8:00 PM (closed on the mall’s weekly holiday)', maps: 'https://www.google.com/maps/search/?api=1&query=Jamuna+Future+Park+Kuril+Dhaka' },
  sizes: ['S', 'M', 'L', 'XL'],
  homeZones: ['Uttara', 'Gulshan', 'Banani', 'Baridhara', 'Bashundhara', 'Dhanmondi', 'Mohammadpur', 'Mirpur'],
  allAreas: ['Uttara', 'Gulshan', 'Banani', 'Baridhara', 'Bashundhara', 'Dhanmondi', 'Mohammadpur', 'Mirpur', 'Old Dhaka', 'Savar', 'Keraniganj', 'Outside Dhaka'],
  slots: ['10:00 – 11:30 AM', '12:00 – 1:30 PM', '3:00 – 4:30 PM', '5:00 – 6:30 PM'],
  serviceLabel: { home: 'Home Measurement', existing: 'Existing Measurement', outlet: 'Outlet Measurement' },
  visitFee: { home: 200, existing: 0, outlet: 0 },
  stitching: { Kurti: 500, 'Three Piece': 900, Dress: 1200, Bridal: 2200, 'Other Custom Outfit': 2200 },
  fabrics: [
    { name: 'Cotton Lawn', price: 850, img: 'fabric-cotton.jpg', note: 'Soft, breathable everyday cotton' },
    { name: 'Linen', price: 1100, img: 'fabric-cotton.jpg', note: 'Washed linen, cool and structured' },
    { name: 'Georgette', price: 1300, img: 'fabric-georgette.jpg', note: 'Flowing drape with a soft sheen' },
    { name: 'Silk Jacquard', price: 2400, img: 'fabric-silk.jpg', note: 'Rich woven pattern, festive shine' },
    { name: 'Organza', price: 2100, img: 'fabric-organza.jpg', note: 'Light, crisp, delicate shimmer' },
    { name: 'Katan', price: 3800, img: 'fabric-silk.jpg', note: 'Handwoven silk for celebrations' },
    { name: 'Jamdani', price: 4600, img: 'fabric-jamdani.jpg', note: 'Dhakai handloom heritage weave' },
    { name: 'My own fabric', price: 0, img: 'fabric-cotton.jpg', note: 'We collect it at your visit' },
  ],
  colors: [
    { name: 'Rose', hex: '#b76e79' }, { name: 'Emerald', hex: '#2f6b57' }, { name: 'Indigo', hex: '#34456f' },
    { name: 'Maroon', hex: '#7a2e3a' }, { name: 'Mustard', hex: '#c59a2f' }, { name: 'Ivory', hex: '#e8dcc4' },
    { name: 'Teal', hex: '#2c6e78' }, { name: 'Noir', hex: '#2a2522' }, { name: 'Sage', hex: '#8a9a7b' }, { name: 'Blush', hex: '#d9a79a' },
  ],
  necklines: [{ name: 'Round', add: 0 }, { name: 'V-neck', add: 0 }, { name: 'Boat', add: 0 }, { name: 'Band collar', add: 100 }],
  sleeves: [{ name: 'Full', add: 150 }, { name: 'Three-quarter', add: 0 }, { name: 'Half', add: 0 }, { name: 'Sleeveless', add: -100 }],
  lengths: [{ name: 'Hip length', add: 0 }, { name: 'Knee length', add: 0 }, { name: 'Calf length', add: 100 }, { name: 'Floor length', add: 200 }],
  customFitFee: 500,
  delivery: { inside: 80, outside: 150, freeAbove: 5000 },
  flows: {
    custom: ['Confirmed', 'Measurement', 'Design Approval', 'Production', 'QC', 'Packaging', 'Delivery', 'Delivered'],
    ready: ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered'],
  },
  stages: ['New Order', 'Design Approved', 'Measurement Verified', 'Fabric Allocated', 'Cutting', 'Stitching', 'Finishing', 'Quality Check', 'Packaging', 'Ready for Delivery'],
  qcChecks: ['Measurement Accuracy', 'Fabric Quality', 'Stitching Quality', 'Design Accuracy', 'Finishing', 'Cleanliness', 'Packaging'],
  fieldSteps: ['Receive Assignment', 'Accept Assignment', 'Contact Customer', 'Confirm Appointment', 'Start Visit', 'Complete Measurement Form', 'Obtain Customer Approval', 'Submit Measurement', 'Complete Visit'],
  payMethods: ['Cash on Delivery', 'bKash', 'Nagad', 'Card', 'Bank Transfer'],
  measureGroups: {
    'Upper Body': ['Shoulder', 'Bust', 'Under Bust', 'Waist', 'Hip', 'Armhole', 'Sleeve Length', 'Sleeve Opening', 'Neck Width', 'Front Neck Depth', 'Back Neck Depth'],
    'Lower Body': ['Waist', 'Hip', 'Thigh', 'Knee', 'Ankle', 'Trouser Length', 'Inseam', 'Bottom Opening'],
    Dress: ['Full Length', 'Chest', 'Waist', 'Hip', 'Shoulder', 'Sleeve', 'Neck'],
  },
  measureDefaults: {
    'Upper Body.Shoulder': 14.5, 'Upper Body.Bust': 36, 'Upper Body.Under Bust': 31, 'Upper Body.Waist': 30, 'Upper Body.Hip': 39,
    'Upper Body.Armhole': 17, 'Upper Body.Sleeve Length': 21, 'Upper Body.Sleeve Opening': 9, 'Upper Body.Neck Width': 6.5,
    'Upper Body.Front Neck Depth': 7, 'Upper Body.Back Neck Depth': 5, 'Lower Body.Waist': 30, 'Lower Body.Hip': 39,
    'Lower Body.Thigh': 22, 'Lower Body.Knee': 15, 'Lower Body.Ankle': 10, 'Lower Body.Trouser Length': 38, 'Lower Body.Inseam': 28,
    'Lower Body.Bottom Opening': 13, 'Dress.Full Length': 46, 'Dress.Chest': 36, 'Dress.Waist': 30, 'Dress.Hip': 39,
    'Dress.Shoulder': 14.5, 'Dress.Sleeve': 20, 'Dress.Neck': 14,
  },
  roles: [
    { id: 'guest', label: 'Public Guest', home: '' },
    { id: 'super-admin', label: 'Super Admin', home: 'admin/dashboard' },
    { id: 'ops-manager', label: 'Operations Manager', home: 'admin/dashboard' },
    { id: 'store-manager', label: 'Store Manager', home: 'pos' },
    { id: 'production-manager', label: 'Production Manager', home: 'admin/production' },
    { id: 'accountant', label: 'Accountant', home: 'admin/finance' },
    { id: 'marketing', label: 'Marketing Manager', home: 'admin/marketing' },
    { id: 'support', label: 'Customer Support', home: 'admin/customers' },
    { id: 'measure-staff', label: 'Female Measurement Staff', home: 'staff' },
    { id: 'tailor', label: 'Tailor / Production Staff', home: 'admin/production' },
    { id: 'qc', label: 'Quality Control Staff', home: 'admin/production' },
    { id: 'delivery', label: 'Delivery Staff', home: 'admin/delivery' },
    { id: 'customer', label: 'Customer', home: 'account/overview' },
  ],
  modules: [
    ['dashboard', 'Dashboard', 'Overview'], ['customers', 'Customer Management', 'Customers'], ['bookings', 'Booking Management', 'Customers'],
    ['assignment', 'Staff Assignment', 'Customers'], ['measurements', 'Measurement Management', 'Customers'], ['products', 'Product Management', 'Catalogue'],
    ['categories', 'Category Management', 'Catalogue'], ['designs', 'Design Gallery Management', 'Catalogue'], ['orders', 'Order Management', 'Fulfilment'],
    ['production', 'Production Management', 'Fulfilment'], ['inventory', 'Inventory Management', 'Fulfilment'], ['suppliers', 'Supplier Management', 'Fulfilment'],
    ['delivery', 'Delivery Management', 'Fulfilment'], ['finance', 'Finance Management', 'Money'], ['expenses', 'Expense Management', 'Money'],
    ['marketing', 'Marketing Management', 'Growth'], ['reports', 'Reports & Analytics', 'Growth'], ['reviews', 'Reviews Management', 'Growth'],
    ['content', 'Website Content & SEO', 'Growth'], ['roles', 'Role & Permission Management', 'System'], ['settings', 'System Settings', 'System'],
  ],
  grants: {
    'super-admin': { edit: ['*'], view: [] },
    'ops-manager': { edit: ['dashboard', 'customers', 'bookings', 'assignment', 'measurements', 'orders', 'production', 'inventory', 'suppliers', 'delivery', 'pos'], view: ['products', 'finance', 'expenses', 'reports', 'reviews'] },
    'store-manager': { edit: ['pos', 'orders', 'customers', 'bookings'], view: ['dashboard', 'products', 'inventory', 'delivery', 'reports'] },
    'production-manager': { edit: ['production', 'measurements', 'inventory', 'suppliers'], view: ['dashboard', 'orders', 'designs'] },
    accountant: { edit: ['finance', 'expenses', 'reports'], view: ['dashboard', 'orders', 'suppliers', 'inventory'] },
    marketing: { edit: ['marketing', 'content', 'reviews', 'designs', 'products', 'categories'], view: ['dashboard', 'customers', 'reports'] },
    support: { edit: ['customers', 'bookings', 'reviews', 'orders'], view: ['delivery', 'measurements'] },
    tailor: { edit: ['production'], view: [] },
    qc: { edit: ['production'], view: ['measurements'] },
    delivery: { edit: ['delivery'], view: [] },
  },
  sizeGuide: [
    { size: 'S', bust: 36, waist: 30, hip: 38, gbust: 38, gwaist: 32, ghip: 40 },
    { size: 'M', bust: 38, waist: 32, hip: 40, gbust: 40, gwaist: 34, ghip: 42 },
    { size: 'L', bust: 40, waist: 34, hip: 42, gbust: 42, gwaist: 36, ghip: 44 },
    { size: 'XL', bust: 42, waist: 36, hip: 44, gbust: 44, gwaist: 38, ghip: 46 },
  ],
  faqs: [
    { q: 'Who takes my measurements at home?', a: 'Only verified female measurement staff of Dola Fashion visit homes. You see her name and photo ID details before the visit, and she carries a Dola Fashion ID card. Our measurement team is trained and rated after every visit.' },
    { q: 'Can I give my own fabric?', a: 'Yes. Choose “My own fabric” while booking. You pay the stitching charge, starting from ৳500, and our staff collects the fabric at the visit.' },
    { q: 'Which areas do you visit?', a: 'Uttara, Gulshan, Banani, Baridhara, Bashundhara, Dhanmondi, Mohammadpur and Mirpur. Elsewhere, you can be measured at our Jamuna Future Park outlet, and ready items can be delivered anywhere in Bangladesh.' },
    { q: 'How long does a custom outfit take?', a: 'Ready pieces arrive in 2 to 4 working days. Made-to-measure outfits take 7 to 14 working days after you approve the design, plus 1 to 3 days for delivery inside Dhaka.' },
    { q: 'How can I pay?', a: 'Cash on delivery, bKash, Nagad, card, bank transfer, or a partial advance on custom orders.' },
    { q: 'Do I need a new measurement every time?', a: 'No. A saved measurement from the last 180 days can be reused. You can view, update or delete your measurements from your account at any time.' },
    { q: 'How much advance do bridal and wedding orders need?', a: 'Bridal and wedding outfits need a 50% advance to start production. The rest is paid on delivery. Other custom orders can start with a ৳500 booking advance or full payment on delivery.' },
    { q: 'Can I cancel or reschedule?', a: 'Reschedule at least 3 hours before your slot, free of charge. Custom orders can be cancelled free of charge before cutting starts; after cutting, the advance covers fabric and work already done. Ready items can be cancelled before dispatch.' },
    { q: 'Who pays for return pickup?', a: 'If an item arrives damaged or wrong, pickup is free. For a change-of-mind exchange of a ready item within 3 days, pickup inside Dhaka is ৳80. Custom outfits are not returnable, but we alter the fit free of charge within 7 days.' },
    { q: 'Who can see my measurements?', a: 'Only the staff who need them for your order. Measurement staff see only their assigned visits, phone numbers are masked in internal views, and you can ask us to delete your measurements at any time.' },
  ],
  pages: {
    about: { title: 'About Us', intro: 'Dola Fashion is a women’s fashion house in Dhaka with ready-to-wear collections and made-to-measure tailoring.', sections: [
      ['What we do', 'We design and sell three pieces, kurtis, dresses and gowns, and we stitch custom outfits in our own workshop. Every outfit passes a seven-point quality check before it leaves us.'],
      ['Our promise', 'Your style, our responsibility. We measure with care, show you the design before cutting, and check every outfit before it leaves us.'],
      ['Meet the team (demo)', 'Our demo team below shows the people behind the work: female measurement specialists who visit homes, tailors in our workshop, and quality-check staff who sign off every outfit.'] ] },
    'our-story': { title: 'Our Story', intro: 'Women in Dhaka juggle work, study and family, and many prefer not to be measured by male tailors.', sections: [
      ['Why we started', 'A good fit should not need a crowded market or an uncomfortable fitting. So we send trained female measurement staff to your home, and we keep your measurements private and reusable for 180 days.'],
      ['Where we are now', 'One flagship outlet at Jamuna Future Park, a production workshop, and a home-measurement team covering eight Dhaka areas.'],
      ['How an outfit is made', 'Measurement, design approval, cutting, stitching, finishing, quality check, packaging and delivery — eight tracked stages you can follow from your account.'] ] },
    privacy: { title: 'Privacy Policy', intro: 'Your measurements and address are private. This page is a demo policy summary for this prototype; the live store must publish a legally reviewed policy.', sections: [
      ['What we collect', 'Name, mobile number, email, address, body measurements, order history and reference images you upload.'],
      ['Who can see it', 'Only the staff who need it for your order. Measurement staff see the visits assigned to them. Phone numbers are masked elsewhere.'],
      ['Advertising and analytics', 'With your consent we use Meta Pixel, Meta Conversions API and Google Analytics. You can accept or decline cookies using the banner on this site; declining stops optional tracking.'],
      ['Your choices', 'Ask us to correct or delete your data at any time by calling or writing to us. You can also delete saved measurements from your account.'] ] },
    terms: { title: 'Terms & Conditions', intro: 'The basics of ordering from Dola Fashion. This page is a demo summary for this prototype.', sections: [
      ['Orders', 'An order is confirmed when you receive an order number. Prices are in Bangladeshi taka and include the stitching and fabric charges shown at booking.'],
      ['Custom outfits', 'Production starts after you approve the design and measurements. Changes after cutting may not be possible. Bridal and wedding outfits need a 50% advance.'],
      ['Cancellation', 'Custom orders can be cancelled free of charge before cutting starts. After cutting, the advance covers fabric and work already done. Ready items can be cancelled before dispatch.'],
      ['Appointments', 'Please be available during your slot. Reschedule at least three hours ahead, free of charge. A home visit costs ৳200 and is adjusted against your order when you confirm.'] ] },
    returns: { title: 'Return & Exchange Policy', intro: 'Clear rules for returns, exchanges and fit alterations.', sections: [
      ['Ready-made items', 'Return or exchange within 3 days of delivery, unused and with tags.'],
      ['Return pickup cost', 'Damaged or wrong items are picked up free of charge. For a change-of-mind exchange, pickup inside Dhaka is ৳80 and outside Dhaka ৳150. Delivery charges are not refunded.'],
      ['Custom outfits', 'Not returnable. We alter the fit free of charge within 7 days of delivery.'],
      ['Refunds', 'Refunds go to the original payment method, or by mobile banking for cash orders, within 5 to 7 working days after we receive the item.'] ] },
    'delivery-policy': { title: 'Delivery Policy', intro: 'Where we deliver and what it costs.', sections: [
      ['Inside Dhaka', '৳80, usually 1 to 3 working days for ready-made items. Orders of ৳5,000 or more are delivered free inside Dhaka.'],
      ['Outside Dhaka', '৳150, usually 3 to 5 working days by courier.'],
      ['Made to order', 'Custom outfits take 7 to 14 working days to make after design approval, then 1 to 3 days for delivery inside Dhaka.'],
      ['Cash on delivery', 'Pay the rider when you receive the parcel. Please check the package before paying.'] ] },
  },
  posts: [
    { slug: 'choose-eid-three-piece', title: 'Choosing a three piece for Eid', tag: 'Occasion', date: '2026-11-18', img: 'blog-eid.jpg', body: ['Start with the weather. A heavy jacquard looks rich but a cotton or silk blend will keep you comfortable through a long day of visits.', 'Pick one point of detail: an embroidered neckline, a bordered dupatta or a printed salwar. When everything is decorated, nothing stands out.', 'Book your measurement three weeks ahead. Workshop slots fill quickly before Eid, and a saved measurement makes reordering simple.'] },
    { slug: 'care-for-jamdani', title: 'How to care for jamdani', tag: 'Fabric care', date: '2026-11-25', img: 'blog-jamdani.jpg', body: ['Jamdani is handwoven and fine. Avoid machine washing and wringing; a gentle hand wash in cold water is safest.', 'Store it rolled or loosely folded in muslin, and change the fold every few months so the threads do not weaken along one line.', 'Iron on low heat through a cotton cloth, and keep it away from direct sunlight when storing.'] },
    { slug: 'fit-preferences', title: 'Slim, regular or loose: choosing your fit', tag: 'Fit guide', date: '2026-12-02', img: 'blog-fit.jpg', body: ['Slim fit follows the body with about two inches of ease at the bust. It suits evening wear.', 'Regular fit allows three to four inches and works for office and everyday outfits.', 'Loose fit gives five inches or more and is the comfortable choice for hot days. Tell your measurement specialist which fit you prefer; she records it with your measurements.'] },
  ],
  seo: [
    ['/', 'Home', 'Dola Fashion | Custom Tailoring & Home Measurement, Dhaka', 'Women’s ready-to-wear and custom outfits with private home measurement by female staff across Dhaka. Visit us at Jamuna Future Park.', 'custom tailoring dhaka, female tailor home service, three piece, kurti, Dola Fashion'],
    ['/shop', 'Shop', 'Shop Three Pieces, Kurtis and Dresses | Dola Fashion', 'Browse three pieces, kurtis, dresses, gowns and accessories with cash on delivery in Bangladesh.', 'three piece online bd, kurti, women dress dhaka'],
    ['/custom-dressmaking', 'Custom dressmaking', 'Custom Dress Making from ৳500 | Dola Fashion', 'Choose a design and fabric, or bring your own. Our female measurement staff visit your home.', 'custom dress making dhaka, stitching service'],
    ['/book', 'Booking', 'Book Female Home Measurement in Dhaka | Dola Fashion', 'Pick a date and time slot for a private home measurement visit.', 'home measurement booking, female tailor'],
    ['/designs', 'Design gallery', 'Design Gallery for Custom Orders | Dola Fashion', 'Filter tailoring designs by category, style, colour, occasion, fabric and price.', 'dress design gallery, blouse design'],
    ['/outlet', 'Outlet', 'Dola Fashion Outlet at Jamuna Future Park', 'Visit our flagship outlet at Jamuna Future Park, Dhaka.', 'jamuna future park clothing store'],
  ],
};

/* ===== v3 ডেটা বাড়তি অংশ (স্টুডিও, বান্ডল, কালেকশন, FAQ) ===== */
DATA.serviceLabel.self = 'Self Measurement (guided)';
DATA.visitFee.self = 0;
DATA.studio = {
  buttons: [{ name: 'Standard', add: 0 }, { name: 'Pearl', add: 150 }, { name: 'Gold', add: 300 }],
  lining: [{ name: 'None', add: 0 }, { name: 'Cotton', add: 400 }, { name: 'Silk', add: 700 }],
  embroidery: [{ name: 'None', add: 0 }, { name: 'Light', add: 600 }, { name: 'Heavy', add: 1200 }],
  monogramFee: 250, monogramMax: 12,
};
DATA.alterations = { hem: { label: 'Hem shortening', price: 300 }, waist: { label: 'Waist adjustment', price: 500 }, refit: { label: 'Full refit', price: 900 } };
DATA.giftWrapFee = 100;
DATA.loyalty = { earnPer: 100, redeemPoints: 100, redeemValue: 50, maxPct: 20 };
DATA.bundles = {
  noor: ['hijab', 'tote'], meher: ['hijab'], shimul: ['hijab', 'tote'], mishti: ['hijab'],
  maharani: ['tote'], aurora: ['tote'], selene: ['hijab'], shanti: ['tote', 'hijab'],
};
DATA.collections = {
  eid: { title: 'Eid Collection', bn: 'ঈদ কালেকশন', orderBy: '2027-03-05', hero: 'life-eid.jpg', note: 'Demo order-by date for this prototype.' },
  boishakh: { title: 'Pohela Boishakh Collection', bn: 'পহেলা বৈশাখ কালেকশন', orderBy: '2027-04-05', hero: 'life-office.jpg', note: 'Demo order-by date for this prototype.' },
};
DATA.fabricDetails = {
  'Cotton Lawn': { composition: '100% cotton (typical)', weight: 'Light · ~120 GSM (typical)', width: '44–45 in (typical)', care: 'Gentle hand wash, dry in shade.' },
  Linen: { composition: 'Linen blend (typical)', weight: 'Medium · ~180 GSM (typical)', width: '54 in (typical)', care: 'Wash cold, warm iron while slightly damp.' },
  Georgette: { composition: 'Polyester georgette (typical)', weight: 'Light · ~90 GSM (typical)', width: '44 in (typical)', care: 'Hand wash cold, do not wring.' },
  'Silk Jacquard': { composition: 'Silk-blend jacquard (typical)', weight: 'Medium · ~160 GSM (typical)', width: '44 in (typical)', care: 'Dry clean recommended.' },
  Organza: { composition: 'Silk organza (typical)', weight: 'Sheer · ~50 GSM (typical)', width: '44 in (typical)', care: 'Dry clean, store rolled.' },
  Katan: { composition: 'Handwoven silk (typical)', weight: 'Medium · ~200 GSM (typical)', width: '44 in (typical)', care: 'Dry clean, store in muslin.' },
  Jamdani: { composition: 'Handloom cotton-silk (typical)', weight: 'Light · ~110 GSM (typical)', width: '44 in (typical)', care: 'Gentle hand wash cold, change folds monthly.' },
  'My own fabric': { composition: 'Your fabric', weight: '—', width: '—', care: 'We follow your care note.' },
};
DATA.fabrics.forEach(f => Object.assign(f, DATA.fabricDetails[f.name] || {}));
DATA.categoryBn = { 'Three Piece': 'থ্রি পিস', Kurti: 'কুর্তি', Dresses: 'ড্রেস', 'Custom Outfits': 'কাস্টম পোশাক', Accessories: 'অ্যাক্সেসরিজ', Bridal: 'ব্রাইডাল', Dress: 'ড্রেস' };
DATA.faqs.push(
  { q: 'Are my measurements kept private?', a: 'Yes. Measurements are visible only to you and the staff assigned to your order. Self-measurement photos stay on your device in this demo; the live store must publish its photo policy before launch.' },
  { q: 'How do you keep home visits safe?', a: 'Only verified female staff visit homes. You receive her name before the visit, she carries a Dola Fashion ID card, and you may reschedule free of charge at least 3 hours ahead. A family member is welcome to stay present.' },
  { q: 'What are the home visit rules?', a: 'Home visits cover 8 Dhaka areas and cost ৳200, adjusted against a confirmed order. Please be available during your slot. Outlet measurement at Jamuna Future Park is free.' },
  { q: 'Can I order fabric swatches first?', a: 'Yes. Pick up to 3 fabrics on the swatch kit page and we will prepare a demo swatch request. The live store confirms any swatch fee before dispatch.' },
  { q: 'How does a video consultation work?', a: 'Choose a date and slot on the video consultation page. In the live store we confirm by phone and share the call link on WhatsApp. This demo stores the request only.' },
  { q: 'How do gift cards work?', a: 'Buy a demo gift card on the gift cards page and redeem the code at checkout. The balance is reduced by the amount used; any remaining balance stays on the card.' },
  { q: 'How do loyalty points work?', a: 'You earn 1 point for every ৳100 of an order total. Redeem 100 points for ৳50, up to 20% of the subtotal after coupon. Points are demo points in this prototype.' },
);
DATA.seo.push(
  ['/measure-guide', 'Measure guide', 'Self Measurement Guide | Dola Fashion', 'Measure yourself at home with our guided steps, or book a female home measurement visit.', 'self measurement guide, how to measure'],
  ['/collections/eid', 'Eid collection', 'Eid Collection | Dola Fashion', 'Three pieces and gowns for Eid, made to measure in Dhaka.', 'eid three piece, eid dress'],
  ['/collections/boishakh', 'Boishakh collection', 'Pohela Boishakh Collection | Dola Fashion', 'Block prints and cottons for Pohela Boishakh.', 'boishakh dress, block print'],
  ['/wedding-planner', 'Wedding planner', 'Wedding Outfit Planner | Dola Fashion', 'Plan your bridal outfit timeline from consultation to delivery.', 'bridal planner dhaka'],
  ['/dhaka-home-measurement', 'Dhaka home measurement', 'ঢাকায় বাসায় মাপ | Dola Fashion', 'মহিলা কর্মী বাসায় এসে মাপ নেন — ঢাকার ৮ এলাকায়।', 'বাসায় মাপ, মহিলা দর্জি'],
  ['/video-consult', 'Video consult', 'Video Consultation | Dola Fashion', 'Book a video consultation for design and fabric advice.', 'video consultation tailor'],
  ['/swatch-kit', 'Swatch kit', 'Fabric Swatch Kit | Dola Fashion', 'Order up to 3 fabric swatches before you book.', 'fabric swatch'],
  ['/style-quiz', 'Style quiz', 'Style Quiz | Dola Fashion', 'Answer 4 questions and get outfit suggestions.', 'style quiz'],
  ['/gift-cards', 'Gift cards', 'Gift Cards | Dola Fashion', 'Demo gift cards for Dola Fashion outfits.', 'gift card'],
);

/* ===== ভাষা (বাংলা/English) — অভিধান ===== */
const DICT = {
  en: {
    home: 'Home', shop: 'Shop', custom: 'Custom Dressmaking', designs: 'Designs', book: 'Book Measurement', track: 'Track Order', blog: 'Blog', outlet: 'Outlet',
    addBag: 'Add to bag', buyNow: 'Buy now', checkout: 'Checkout', wishlist: 'Wishlist', account: 'Account', contact: 'Contact',
    bookVisit: 'Book home measurement', seeShop: 'Shop collection', continue: 'Continue', back: 'Back', confirm: 'Confirm',
    yourBag: 'Your bag', subtotal: 'Subtotal', delivery: 'Delivery', total: 'Total', free: 'Free',
    measureGuide: 'Measure guide', giftCards: 'Gift cards', styleQuiz: 'Style quiz', weddingPlanner: 'Wedding planner',
    addedBag: 'added to bag', savedWish: 'Saved to wishlist', removedWish: 'Removed from wishlist',
    trust1: 'Female home measurement', trust2: 'Cash on delivery', trust3: '8 Dhaka areas', trust4: '7-point quality check', trust5: 'Jamuna Future Park outlet',
    recentlyViewed: 'Recently viewed', completeLook: 'Complete the look', tryOn: 'Try-on preview (demo)', sizeReco: 'Find my size',
    lowData: 'Low data', install: 'Install app', demoNote: 'Demo website — orders, bookings and payments are simulated. Demo imagery.',
    questions: 'Questions & answers', askQ: 'Ask a question', reviews: 'Reviews', writeReview: 'Write a review',
    builderEmpty: 'Choose a fabric to begin.', builderOneMore: 'One more choice and your price begins.',
    viewCart: 'View cart', addedToBag: 'Added to bag', bookWithFabric: 'Book with this fabric',
    addFullLook: 'Add full look', bookBridal: 'Book bridal fitting', advance50: '50% advance to start production',
    museMarquee: 'Measured at home · Cut with care · Sewn in Dhaka · ',
    footTagline: 'Woven with care. Cut to your <em class="accent-w">measure</em>.',
    heroTitleBn: 'আপনার নিখুঁত মাপ, আপনার মতো করে।',
    storyJoy: 'Worn with joy', storyJoyText: 'The finished outfit reaches you ready to wear — fitted, pressed and checked, so the first wearing feels like it was always yours.',
    headStory: 'From tape to <em class="accent-w">first wearing</em>.',
    headMoods: 'Six moods, one <em class="accent-w">measure</em>.',
    headLook: 'One look, every <em class="accent-w">price</em> shown.',
    headFabric: 'Choose your <em class="accent-w">cloth</em> first.',
    headRail: 'Cut from your <em class="accent-w">measurements</em>.',
    headMuse: 'Loved pieces, <em class="accent-w">fitted</em> to you.',
    headFilm: 'Watch it <em class="accent-w">move</em>.',
    headBridal: 'For the <em class="accent-w">big day</em>.',
    headBuilder: 'Build it, <em class="accent-w">price</em> it live.',
    headPrices: 'Stitching & fabric <em class="accent-w">price list</em>.',
    headReviews: 'Demo reviews, <em class="accent-w">honestly</em> labelled.',
    headOutlet: 'Jamuna <em class="accent-w">Future Park</em>.',
    headJournal: 'Care, fit & <em class="accent-w">occasion</em> guides.',
    headPopular: 'Fresh from the <em class="accent-w">shop</em>.',
    look1Name: 'Festive Noor look', look2Name: 'Evening Maharani look', look3Name: 'Everyday Mishti look',
    bundleSave: 'Bundle saving (−5%)', lookNote: 'Demo prices from the shop list. The bundle saving is applied in your bag total.',
    filmAtelier: 'Inside the atelier', filmStitch: 'Stitched by hand', filmBridal: 'Bridal fittings',
    reelTwirl: 'The twirl test', reelGold: 'Gold on maroon', reelZari: 'Hand zari work',
  },
  bn: {
    home: 'হোম', shop: 'শপ', custom: 'কাস্টম সেলাই', designs: 'ডিজাইন', book: 'মাপের বুকিং', track: 'অর্ডার ট্র্যাক', blog: 'ব্লগ', outlet: 'আউটলেট',
    addBag: 'ব্যাগে রাখুন', buyNow: 'এখনই কিনুন', checkout: 'চেকআউট', wishlist: 'পছন্দের তালিকা', account: 'অ্যাকাউন্ট', contact: 'যোগাযোগ',
    bookVisit: 'বাসায় মাপের বুকিং', seeShop: 'কালেকশন দেখুন', continue: 'পরের ধাপ', back: 'পিছনে', confirm: 'নিশ্চিত করুন',
    yourBag: 'আপনার ব্যাগ', subtotal: 'সাবটোটাল', delivery: 'ডেলিভারি', total: 'মোট', free: 'ফ্রি',
    measureGuide: 'নিজে মাপ নিন', giftCards: 'গিফট কার্ড', styleQuiz: 'স্টাইল কুইজ', weddingPlanner: 'বিয়ের প্ল্যানার',
    addedBag: 'ব্যাগে রাখা হয়েছে', savedWish: 'পছন্দে রাখা হয়েছে', removedWish: 'পছন্দ থেকে সরানো হয়েছে',
    trust1: 'মহিলা কর্মীর বাসায় মাপ', trust2: 'ক্যাশ অন ডেলিভারি', trust3: 'ঢাকার ৮ এলাকা', trust4: '৭ ধাপের মান যাচাই', trust5: 'যমুনা ফিউচার পার্ক আউটলেট',
    recentlyViewed: 'সম্প্রতি দেখেছেন', completeLook: 'লুকটি সম্পূর্ণ করুন', tryOn: 'ট্রাই-অন প্রিভিউ (ডেমো)', sizeReco: 'আমার সাইজ খুঁজুন',
    lowData: 'কম ডেটা', install: 'অ্যাপ ইনস্টল', demoNote: 'ডেমো ওয়েবসাইট — অর্ডার, বুকিং ও পেমেন্ট সবই ডেমো। ছবিগুলোও ডেমো।',
    questions: 'প্রশ্ন ও উত্তর', askQ: 'প্রশ্ন করুন', reviews: 'রিভিউ', writeReview: 'রিভিউ লিখুন',
    builderEmpty: 'শুরু করতে কাপড় বাছো।', builderOneMore: 'আরেকটা পছন্দ হলেই দাম শুরু হবে।',
    viewCart: 'কার্ট দেখুন', addedToBag: 'ব্যাগে রাখা হয়েছে', bookWithFabric: 'এই কাপড়ে বুকিং করুন',
    addFullLook: 'পুরো লুক ব্যাগে রাখুন', bookBridal: 'ব্রাইডাল ফিটিং বুকিং', advance50: 'কাজ শুরুতে ৫০% অগ্রিম',
    museMarquee: 'বাসায় মাপ · যত্নে কাটা · ঢাকায় সেলাই · ',
    footTagline: 'যত্নে বোনা, মাপে <em class="accent-w">গড়া</em>।',
    heroTitleBn: 'আপনার নিখুঁত মাপ, আপনার মতো করে।',
    storyJoy: 'খুশিতে পরা', storyJoyText: 'তৈরি পোশাকটি পরে বের হওয়ার মতো করেই পৌঁছায় — মাপে ঠিক, ইস্ত্রি করা আর যাচাই করা, যাতে প্রথম পরাতেই মনে হয় এটা সবসময়ই আপনার ছিল।',
    headStory: 'মাপ থেকে <em class="accent-w">প্রথম পরা</em> পর্যন্ত।',
    headMoods: 'ছয় মেজাজ, এক <em class="accent-w">মাপ</em>।',
    headLook: 'এক লুক, প্রতিটি <em class="accent-w">দাম</em> দেখানো।',
    headFabric: 'আগে আপনার <em class="accent-w">কাপড়</em> বাছুন।',
    headRail: 'আপনার <em class="accent-w">মাপে</em> কাটা।',
    headMuse: 'পছন্দের পোশাক, আপনার <em class="accent-w">মাপে</em>।',
    headFilm: 'চলতে <em class="accent-w">দেখুন</em>।',
    headBridal: 'বড় <em class="accent-w">দিনের</em> জন্য।',
    headBuilder: 'বানান, <em class="accent-w">দাম</em> দেখুন সাথে সাথে।',
    headPrices: 'সেলাই ও কাপড়ের <em class="accent-w">দামের তালিকা</em>।',
    headReviews: 'ডেমো রিভিউ, <em class="accent-w">সৎভাবে</em> লেখা।',
    headOutlet: 'যমুনা <em class="accent-w">ফিউচার পার্ক</em>।',
    headJournal: 'যত্ন, ফিট ও <em class="accent-w">উপলক্ষের</em> গাইড।',
    headPopular: 'শপ থেকে <em class="accent-w">নতুন</em>।',
    look1Name: 'উৎসবের নূর লুক', look2Name: 'সন্ধ্যার মহারানী লুক', look3Name: 'প্রতিদিনের মিষ্টি লুক',
    bundleSave: 'বান্ডল সাশ্রয় (−৫%)', lookNote: 'শপের তালিকা থেকে ডেমো দাম। বান্ডল সাশ্রয় আপনার ব্যাগের মোটে যোগ হয়।',
    filmAtelier: 'ওয়ার্কশপের ভেতরে', filmStitch: 'হাতে সেলাই', filmBridal: 'ব্রাইডাল ফিটিং',
    reelTwirl: 'ঘূর্ণি পরীক্ষা', reelGold: 'মেরুনে সোনালি', reelZari: 'হাতের জরি কাজ',
  },
};
function t(key) {
  const lang = (typeof ui !== 'undefined' && ui && ui.lang) || 'en';
  return (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
}
function catBn(name) { return DATA.categoryBn[name] || ''; }

/* ===== ছবির বাংলা alt ও মাপ ===== */
const ALT_BN = {
  'hero-atelier.jpg': 'দোলা ফ্যাশনের ওয়ার্কশপ', 'hero-model.jpg': 'পোশাক পরা মডেল', 'try-look.jpg': 'সম্পূর্ণ উৎসবের লুক',
  'three-piece.jpg': 'থ্রি পিস', 'kurti.jpg': 'কুর্তি', 'gown.jpg': 'গাউন', 'bridal.jpg': 'ব্রাইডাল গাউন', 'bridal-2.jpg': 'ব্রাইডাল গাউন',
  'home-measurement.jpg': 'বাসায় মাপ নেওয়া', 'cutting.jpg': 'কাপড় কাটা', 'sewing.jpg': 'সেলাই করা', 'finishing.jpg': 'শেষ যাচাই',
  'outlet.jpg': 'দোলা ফ্যাশন আউটলেট', 'tailor-work.jpg': 'দর্জির কাজ', 'measure-self.jpg': 'নিজে মাপ নেওয়া',
  'flat-three-piece.jpg': 'থ্রি পিসের ফ্ল্যাট ছবি', 'flat-kurti.jpg': 'কুর্তির ফ্ল্যাট ছবি', 'flat-gown.jpg': 'গাউনের ফ্ল্যাট ছবি',
  'detail-embroidery.jpg': 'সুতার কাজের কাছের ছবি', 'detail-jamdani.jpg': 'জামদানির কাছের ছবি', 'detail-buttons.jpg': 'বোতামের কাছের ছবি',
  'life-eid.jpg': 'ঈদের পোশাক', 'life-office.jpg': 'অফিসের পোশাক', 'life-bridal-fitting.jpg': 'ব্রাইডাল ফিটিং',
  'swatch-kit.jpg': 'কাপড়ের নমুনা', 'video-consult.jpg': 'ভিডিও পরামর্শ', 'wedding-plan.jpg': 'বিয়ের পরিকল্পনা', 'tryon-studio.jpg': 'ট্রাই-অন স্টুডিও',
  'life-seated.jpg': 'বসে থাকা দুই মহিলা উৎসবের পোশাকে',
  'parade-1.jpg': 'উৎসবের থ্রি পিস পরা মডেল', 'parade-2.jpg': 'সন্ধ্যার গাউন পরা মডেল', 'parade-3.jpg': 'গোলাপি কুর্তি পরা মডেল',
  'parade-4.jpg': 'মেরুন সন্ধ্যার পোশাক পরা মডেল', 'parade-5.jpg': 'কুর্তি ও হিজাব পরা মডেল',
  'hanger-1.jpg': 'হ্যাঙ্গারে মেরুন থ্রি পিস', 'hanger-2.jpg': 'হ্যাঙ্গারে সন্ধ্যার ড্রেস', 'hanger-3.jpg': 'হ্যাঙ্গারে গোলাপি কুর্তি',
  'hanger-4.jpg': 'হ্যাঙ্গারে সবুজ ড্রেস', 'hanger-5.jpg': 'হ্যাঙ্গারে নীল থ্রি পিস', 'hanger-6.jpg': 'হ্যাঙ্গারে ব্রাইডাল গাউন',
  'hanger-7.jpg': 'হ্যাঙ্গারে হলুদ কুর্তি',
};
const IMG_SIZE = { 'hero-atelier.jpg': [1600, 900], 'try-look.jpg': [900, 1100], 'bridal.jpg': [900, 1100], 'bridal-2.jpg': [900, 1100],
  'life-seated.jpg': [1200, 900], 'parade-1.jpg': [900, 1100], 'parade-2.jpg': [900, 1100], 'parade-3.jpg': [900, 1100], 'parade-4.jpg': [900, 1100], 'parade-5.jpg': [900, 1100],
  'hanger-1.jpg': [900, 1100], 'hanger-2.jpg': [900, 1100], 'hanger-3.jpg': [900, 1100], 'hanger-4.jpg': [900, 1100], 'hanger-5.jpg': [900, 1100], 'hanger-6.jpg': [900, 1100], 'hanger-7.jpg': [900, 1100] };
function altBnFor(file) { return ALT_BN[file] || 'ডেমো ছবি'; }

const C = (name, hex) => ({ name, hex });
const COL = {}; DATA.colors.forEach(c => COL[c.name] = c);
const PRODUCT_IMG = { 'three-piece': 'three-piece.jpg', kurti: 'kurti.jpg', dress: 'gown.jpg', gown: 'gown.jpg', coat: 'product-coat.jpg', bag: 'product-tote.jpg', hijab: 'product-hijab.jpg' };
const PRODUCT_ROWS = [
  ['noor', 'Noor Jacquard Three Piece', 'Three Piece', 'Premium', 3850, 10, 'three-piece', 'jacquard', 'Jacquard cotton with chiffon dupatta', ['Maroon', 'Emerald', 'Noir'], 'NB'],
  ['meher', 'Meher Embroidered Cotton Three Piece', 'Three Piece', 'Eid', 3250, 0, 'three-piece', 'chikan', 'Combed cotton with thread embroidery', ['Teal', 'Rose', 'Ivory'], 'B'],
  ['shanti', 'Shanti Block-Print Three Piece', 'Three Piece', 'Pohela Boishakh', 2450, 15, 'three-piece', 'block', 'Hand block-printed voile', ['Indigo', 'Mustard'], 'N'],
  ['rupa', 'Rupa Linen Co-ord Set', 'Three Piece', 'Everyday', 2950, 0, 'three-piece', 'stripe', 'Washed linen blend', ['Sage', 'Ivory', 'Indigo'], ''],
  ['popcorn', 'Premium Popcorn Fabric Two-Piece', 'Accessories', 'Everyday', 850, 0, 'three-piece', 'plain', 'Stretch popcorn knit', ['Blush', 'Noir', 'Emerald'], 'B'],
  ['mishti', 'Mishti Rose Cotton Kurti', 'Kurti', 'Everyday', 1450, 10, 'kurti', 'floral', 'Soft cotton lawn', ['Rose', 'Ivory'], 'B'],
  ['tanvi', 'Tanvi Floral Kurti', 'Kurti', 'Everyday', 1350, 0, 'kurti', 'floral', 'Printed viscose', ['Mustard', 'Teal', 'Indigo'], 'N'],
  ['shimul', 'Shimul Chikankari Kurti', 'Kurti', 'Eid', 1950, 0, 'kurti', 'chikan', 'Cotton mul with chikankari work', ['Ivory', 'Blush', 'Sage'], 'B'],
  ['aisha', 'Aisha Pintuck Kurti', 'Kurti', 'Office', 1250, 20, 'kurti', 'stripe', 'Pintucked cotton', ['Indigo', 'Noir', 'Maroon'], ''],
  ['selene', 'Selene Midi Dress', 'Dresses', 'Everyday', 2650, 0, 'dress', 'plain', 'Crepe with soft lining', ['Teal', 'Maroon'], 'N'],
  ['aurora', 'Aurora Evening Dress', 'Dresses', 'Premium', 4850, 15, 'dress', 'jacquard', 'Satin-back georgette', ['Noir', 'Emerald'], 'B'],
  ['cleo', 'Cleo Shirt Dress', 'Dresses', 'Office', 2250, 0, 'dress', 'stripe', 'Poplin cotton', ['Sage', 'Indigo'], ''],
  ['mira', 'Mira A-Line Dress', 'Dresses', 'Everyday', 1990, 10, 'dress', 'floral', 'Printed rayon', ['Blush', 'Mustard'], 'N'],
  ['maharani', 'Maharani Katan Gown', 'Custom Outfits', 'Premium', 12500, 0, 'gown', 'jacquard', 'Handwoven katan silk', ['Maroon', 'Indigo'], 'B'],
  ['aranya', 'Aranya Jamdani Gown', 'Custom Outfits', 'Premium', 14800, 5, 'gown', 'block', 'Dhakai jamdani with lining', ['Emerald', 'Ivory'], 'N'],
  ['pushpa', 'Pushpa Organza Gown', 'Custom Outfits', 'Eid', 8900, 10, 'gown', 'floral', 'Silk organza, layered', ['Blush', 'Mustard'], ''],
  ['winter', 'Hemanta Winter Overcoat', 'Accessories', 'Winter', 3650, 0, 'coat', 'plain', 'Wool-blend felt', ['Noir', 'Mustard', 'Maroon'], 'N'],
  ['tote', 'Sondha Structured Bag', 'Accessories', 'Everyday', 1650, 10, 'bag', 'plain', 'Vegan leather', ['Maroon', 'Noir', 'Sage'], ''],
  ['hijab', 'Everyday Instant Hijab', 'Accessories', 'Everyday', 450, 0, 'hijab', 'plain', 'Breathable jersey', ['Sage', 'Blush', 'Noir', 'Ivory'], 'B'],
];
const DESIGN_ROWS = [
  [101, 'Anarkali Court Set', 'Three Piece', 'Traditional', 'Maroon', 'Wedding', 'Silk Jacquard', 3900, 'three-piece'],
  [102, 'Straight-Cut Office Set', 'Three Piece', 'Minimal', 'Indigo', 'Office', 'Linen', 2100, 'three-piece'],
  [103, 'Boishakh Block Set', 'Three Piece', 'Traditional', 'Mustard', 'Festival', 'Cotton Lawn', 1850, 'three-piece'],
  [104, 'Garden Yoke Kurti', 'Kurti', 'Fusion', 'Rose', 'Casual', 'Cotton Lawn', 1150, 'kurti'],
  [105, 'Chikan Panel Kurti', 'Kurti', 'Traditional', 'Ivory', 'Eid', 'Cotton Lawn', 1650, 'kurti'],
  [106, 'Pintuck Day Kurti', 'Kurti', 'Minimal', 'Sage', 'Office', 'Linen', 1250, 'kurti'],
  [107, 'Bias-Cut Midi', 'Dress', 'Contemporary', 'Teal', 'Party', 'Georgette', 2800, 'dress'],
  [108, 'Tiered Day Dress', 'Dress', 'Fusion', 'Blush', 'Casual', 'Cotton Lawn', 1900, 'dress'],
  [109, 'Evening Column Dress', 'Dress', 'Contemporary', 'Noir', 'Party', 'Silk Jacquard', 4200, 'dress'],
  [110, 'Katan Bridal Gown', 'Bridal', 'Traditional', 'Maroon', 'Wedding', 'Katan', 9500, 'gown'],
  [111, 'Jamdani Reception Gown', 'Bridal', 'Fusion', 'Emerald', 'Wedding', 'Jamdani', 11800, 'gown'],
  [112, 'Organza Bloom Gown', 'Other Custom Outfit', 'Contemporary', 'Mustard', 'Eid', 'Organza', 6400, 'gown'],
];

/* ============ SEED DB (ডেমো ডেটা) ============ */
function rng(seed) { return () => (seed = (seed * 48271) % 2147483647) / 2147483647; }
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (n, from = new Date()) => { const d = new Date(from); d.setDate(d.getDate() + n); return iso(d); };
const todayISO = () => iso(new Date());

function buildSeed() {
  const r = rng(20261208);
  const pick = a => a[Math.floor(r() * a.length)];
  const products = PRODUCT_ROWS.map(([id, name, category, collection, price, discount, kind, pattern, fabric, colors, flags], i) => ({
    id, name, category, collection, price, discount, kind, pattern, fabric,
    colors: colors.map(n => COL[n]), cost: Math.round(price * 0.52),
    sku: `DF-${category.slice(0, 2).toUpperCase()}-${101 + i}`,
    care: 'Gentle hand wash in cold water. Dry in shade. Warm iron on the reverse side.',
    description: `${name} is cut for easy movement and finished in our own workshop. Colours are tested for fastness before cutting.`,
    stock: { S: 3 + Math.floor(r() * 9), M: 5 + Math.floor(r() * 12), L: 4 + Math.floor(r() * 10), XL: i % 6 === 3 ? 0 : 2 + Math.floor(r() * 7) },
    isNew: flags.includes('N'), isBest: flags.includes('B'), active: true,
    madeToOrder: category === 'Custom Outfits',
    fitNote: pattern === 'jacquard' || kind === 'gown' ? 'Slim fit' : pattern === 'block' || pattern === 'plain' ? 'Relaxed fit' : 'True to size',
  }));
  const categories = [
    ['Three Piece', 'Everyday and festive sets', '#7a2e3a'], ['Kurti', 'Casual, office and embroidered', '#c59a2f'],
    ['Dresses', 'Midi, evening, shirt and A-line', '#2c6e78'], ['Custom Outfits', 'Gowns and bespoke tailoring', '#34456f'],
    ['Accessories', 'Overcoats, bags and instant hijabs', '#8a9a7b'],
  ].map(([name, blurb, hex]) => ({ id: name, name, blurb, hex, active: true }));
  const designs = DESIGN_ROWS.map(([n, name, category, style, color, occasion, fabric, price, kind]) => ({
    id: `DL-DSN-${n}`, name, category, style, color, hex: COL[color].hex, occasion, fabric, price, kind, active: true,
  }));
  const NAMES = ['Nusrat Jahan', 'Farhana Akter', 'Tasnim Rahman', 'Sadia Islam', 'Mehzabin Chowdhury', 'Rumana Haque', 'Ayesha Siddiqua', 'Sharmin Sultana', 'Ishrat Karim', 'Nadia Hossain', 'Tahmina Begum', 'Lamia Ferdous', 'Samira Ahmed', 'Jannatul Ferdous', 'Maliha Noor', 'Rifat Ara', 'Sabrina Yasmin', 'Zerin Tasnim', 'Afroza Khanam', 'Priyanka Das', 'Munira Zaman', 'Kaniz Fatema', 'Anika Bushra', 'Sumaiya Kabir'];
  const AREAS = ['Gulshan', 'Uttara', 'Dhanmondi', 'Mirpur', 'Bashundhara', 'Banani', 'Mohammadpur', 'Baridhara'];
  const customers = NAMES.map((name, i) => ({
    id: `C-${1001 + i}`, name, phone: `017000${String(10000 + i * 137).slice(0, 5)}`,
    email: `${name.split(' ')[0].toLowerCase()}@example.com`, area: AREAS[i % AREAS.length], joined: addDays(-400 + i * 14), abandoned: i % 9 === 5,
  }));
  customers[0].loyaltyPoints = 120;
  customers[0].fitPrefs = { fit: 'Regular Fit', sleeve: 'Three-quarter', note: 'Keep side slits modest.' };
  customers.push(
    { id: 'C-1025', name: 'Maliha Noor', phone: '01700013425', email: 'maliha@example.com', area: 'Uttara', joined: addDays(-9), abandoned: false },
    { id: 'C-1026', name: 'Sanjida Alam', phone: '01700013526', email: 'sanjida@example.com', area: 'Gulshan', joined: addDays(-3), abandoned: false },
  );
  const addresses = [
    { id: 'A-1', customerId: 'C-1001', label: 'Home', line: 'House 12, Road 7, Block C', area: 'Gulshan', zoneId: 'Z-GUL', isDefault: true },
    { id: 'A-2', customerId: 'C-1001', label: 'Office', line: 'Level 5, Plot 21, Road 11', area: 'Banani', zoneId: 'Z-BAN', isDefault: false },
  ];
  const S = (id, name, job, zones, rating, extra = {}) => ({ id, name, job, zones, rating, verifiedFemale: job === 'Measurement', outlet: false, phone: '01800000000', present: true, checkIn: '09:15', leaves: [], ...extra });
  const staff = [
    S('S-F1', 'Shirin Akter', 'Measurement', ['Gulshan', 'Banani', 'Baridhara', 'Bashundhara'], 4.9),
    S('S-F2', 'Moushumi Roy', 'Measurement', ['Uttara', 'Bashundhara', 'Baridhara'], 4.8),
    S('S-F3', 'Hasina Parvin', 'Measurement', ['Dhanmondi', 'Mohammadpur', 'Mirpur'], 4.7),
    S('S-F4', 'Rokeya Khatun', 'Measurement', ['Gulshan', 'Banani', 'Mirpur', 'Dhanmondi'], 4.8, { outlet: true }),
    S('S-T1', 'Abdul Mannan', 'Tailor', [], 4.7), S('S-T2', 'Selina Begum', 'Tailor', [], 4.9), S('S-T3', 'Kamal Uddin', 'Tailor', [], 4.5),
    S('S-Q1', 'Farida Yasmin', 'QC', [], 4.9), S('S-M1', 'Imran Hossain', 'Manager', [], 4.6),
    S('S-R1', 'Sohel Rana', 'Rider', ['Gulshan', 'Banani', 'Uttara'], 4.6), S('S-R2', 'Jahid Hasan', 'Rider', ['Dhanmondi', 'Mirpur'], 4.5),
  ];
  const vals = d => Object.fromEntries(Object.entries(DATA.measureDefaults).map(([k, v]) => [k, +(v + d).toFixed(1)]));
  const M = (id, customerId, profile, fit, days, d, versions, approved = true) => ({
    id, customerId, profile, template: 'Three Piece', fit, preferredLength: 'Knee length', sleeveStyle: 'Three-quarter', notes: 'Keep side slits modest.',
    values: vals(d), date: addDays(-days), staffId: 'S-F1', customerApproved: true, adminApproved: approved,
    history: Array.from({ length: versions }, (_, i) => ({ version: i + 1, date: addDays(-days - (versions - 1 - i) * 90), by: 'Shirin Akter', note: i ? 'Re-measured at home visit' : 'First measurement', values: vals(d - (versions - 1 - i) * 0.5) })),
  });
  const measurements = [
    M('DL-MSR-2001', 'C-1001', 'Regular Fit', 'Regular Fit', 40, 0, 3), M('DL-MSR-2002', 'C-1001', 'Loose Fit', 'Loose Fit', 85, 1.5, 2),
    M('DL-MSR-2003', 'C-1001', 'Special Occasion Fit', 'Slim Fit', 200, -0.5, 1), M('DL-MSR-2004', 'C-1002', 'Regular Fit', 'Regular Fit', 12, 1, 1),
    M('DL-MSR-2005', 'C-1003', 'Regular Fit', 'Slim Fit', 6, -1, 1, false), M('DL-MSR-2006', 'C-1005', 'Regular Fit', 'Regular Fit', 20, 0.5, 1),
  ];
  const orders = [], payments = [];
  let n = 5000;
  for (let day = -175; day <= -2; day++) {
    const count = Math.floor(r() * 3) + (r() > 0.75 ? 1 : 0);
    for (let k = 0; k < count; k++) {
      const custom = r() < 0.26;
      const cust = customers[Math.floor(r() * (day < -70 ? 24 : 19))];
      const p = pick(custom ? products.filter(x => x.kind !== 'bag' && x.kind !== 'hijab') : products);
      const qty = custom || p.price > 5000 ? 1 : 1 + (r() > 0.78 ? 1 : 0);
      const price = custom ? pick([1750, 2300, 2950, 3600, 5200]) : Math.round(p.price * (1 - p.discount / 100));
      const outlet = r() < 0.32;
      const visitFee = custom && !outlet ? 200 : 0, deliveryFee = outlet ? 0 : 80;
      const total = price * qty + visitFee + deliveryFee;
      const recent = day > -9;
      const status = recent ? (custom ? 'Production' : pick(['Pending', 'Confirmed', 'Processing', 'Shipped'])) : 'Delivered';
      const method = outlet ? pick(['Cash on Delivery', 'bKash', 'Card']) : pick(['Cash on Delivery', 'Cash on Delivery', 'bKash', 'Nagad', 'Card']);
      const paid = status === 'Delivered' || outlet ? total : method === 'Cash on Delivery' ? (custom ? 500 : 0) : total;
      const id = `DL-ORD-${++n}`;
      orders.push({
        id, customerId: cust.id, type: custom ? 'custom' : 'ready', channel: outlet ? 'Outlet' : 'Online',
        items: [{ name: custom ? `Custom ${p.category === 'Dresses' ? 'dress' : p.category.toLowerCase()}` : p.name, productId: custom ? undefined : p.id, category: p.category, size: custom ? 'Custom Fit' : pick(['S', 'M', 'L']), color: p.colors[0].name, qty, price }],
        subtotal: price * qty, discount: 0, deliveryFee, visitFee, total, paid, refunded: 0, method, status, date: addDays(day), area: cust.area,
        history: [{ status, date: addDays(day) }],
      });
      if (paid) payments.push({ id: `PAY-${n}`, orderId: id, customerId: cust.id, amount: paid, method, date: addDays(day), kind: 'Payment' });
    }
  }
  const mine = orders.filter(o => o.status === 'Delivered').slice(-60).filter((_, i) => i % 15 === 0);
  for (const o of mine) { o.customerId = 'C-1001'; o.area = 'Gulshan'; payments.filter(p => p.orderId === o.id).forEach(p => p.customerId = 'C-1001'); }
  const stamp = d => addDays(d).replaceAll('-', '');
  const B = (id, ci, days, slot, staffId, step, extra = {}) => {
    const c = customers[ci];
    return {
      id, customerId: c.id, name: c.name, phone: c.phone, email: c.email, address: `House ${ci + 4}, Road ${ci + 2}`, area: c.area, mode: 'home', category: 'Three Piece',
      designId: 'DL-DSN-101', designSource: 'gallery', designNote: '', ownFabric: false, fabric: 'Silk Jacquard', color: 'Maroon', neckline: 'Round', sleeve: 'Three-quarter', length: 'Knee length', notes: '',
      date: addDays(days), slot: DATA.slots[slot], staffId,
      charges: { stitching: 900, fabric: 2400, visit: 200 }, payment: 'Cash on Delivery', step, status: step >= 9 ? 'Completed' : step >= 5 ? 'In Progress' : 'Assigned',
      createdAt: addDays(days - 3), demoApproved: step >= 7, ...extra,
    };
  };
  const bookings = [
    B(`DL-BKG-${stamp(0)}-1042`, 0, 0, 2, 'S-F1', 1, { orderId: 'DL-ORD-6001' }),
    B(`DL-BKG-${stamp(0)}-1043`, 5, 0, 0, 'S-F1', 4, { area: 'Banani', category: 'Kurti', designId: 'DL-DSN-104' }),
    B(`DL-BKG-${stamp(1)}-1044`, 1, 1, 1, 'S-F2', 2, { category: 'Dress', designId: 'DL-DSN-107' }),
    B(`DL-BKG-${stamp(2)}-1045`, 2, 2, 3, 'S-F3', 1),
    B(`DL-BKG-${stamp(3)}-1046`, 4, 3, 1, 'S-F1', 1, { area: 'Bashundhara' }),
    B(`DL-BKG-${stamp(-3)}-1039`, 8, -3, 1, 'S-F1', 9),
    B(`DL-BKG-${stamp(-6)}-1036`, 9, -6, 2, 'S-F1', 9, { area: 'Gulshan' }),
    B(`DL-BKG-${stamp(-9)}-1031`, 10, -9, 0, 'S-F3', 9),
  ];
  const openOrder = (id, ci, title, status, total, paid, days, bookingId) => ({
    id, customerId: customers[ci].id, type: 'custom', channel: 'Online', items: [{ name: title, category: 'Custom Outfits', size: 'Custom Fit', color: 'Maroon', qty: 1, price: total - 280 }],
    subtotal: total - 280, discount: 0, deliveryFee: 80, visitFee: 200, total, paid, refunded: 0, method: 'Cash on Delivery', status, date: addDays(days), area: customers[ci].area, bookingId, history: [{ status: 'Confirmed', date: addDays(days) }],
  });
  orders.push(
    openOrder('DL-ORD-6001', 0, 'Custom Anarkali Court Set', 'Confirmed', 3580, 500, -3, bookings[0].id),
    openOrder('DL-ORD-6002', 0, 'Custom Jamdani Reception Gown', 'Production', 12080, 5000, -8),
    openOrder('DL-ORD-6003', 1, 'Custom Bias-Cut Midi', 'QC', 3080, 500, -10),
    openOrder('DL-ORD-6004', 2, 'Custom Chikan Panel Kurti', 'Design Approval', 1930, 500, -5),
    openOrder('DL-ORD-6005', 4, 'Custom Boishakh Block Set', 'Delivery', 2330, 500, -14),
    openOrder('DL-ORD-6006', 8, 'Custom Evening Column Dress', 'Production', 4480, 1000, -16),
  );
  for (const o of orders.slice(-6)) payments.push({ id: `PAY-${o.id.slice(-4)}`, orderId: o.id, customerId: o.customerId, amount: o.paid, method: 'bKash', date: o.date, kind: 'Payment' });
  const J = (num, orderId, ci, designId, msr, title, stage, due, tailorId) => ({
    id: `DL-PRD-${num}`, orderId, customerId: customers[ci].id, designId, measurementId: msr, title, stage, tailorId, managerId: 'S-M1',
    bom: [{ itemId: 'I-1', qty: 4.5, wastage: 0.35 }, { itemId: 'I-4', qty: 1, wastage: 0 }, { itemId: 'I-6', qty: 8, wastage: 1 }, { itemId: 'I-10', qty: 1, wastage: 0 }],
    materialsAllocated: stage >= 3, due: addDays(due), materialCost: stage >= 3 ? 1985 : 0, laborCost: 650, ownFabric: false,
    qc: Object.fromEntries(DATA.qcChecks.map(c => [c, stage > 7])), supervisorApproved: stage > 7, released: stage >= 9, rework: 0, defects: [],
    log: DATA.stages.slice(0, stage + 1).map((s, i) => ({ stage: s, date: addDays(-stage + i), by: 'Imran Hossain' })),
  });
  const jobs = [
    J(3001, 'DL-ORD-6002', 0, 'DL-DSN-111', 'DL-MSR-2001', 'Jamdani Reception Gown', 5, 4, 'S-T2'),
    J(3002, 'DL-ORD-6003', 1, 'DL-DSN-107', 'DL-MSR-2004', 'Bias-Cut Midi', 7, 1, 'S-T1'),
    J(3003, 'DL-ORD-6004', 2, 'DL-DSN-105', 'DL-MSR-2005', 'Chikan Panel Kurti', 1, 6, 'S-T3'),
    J(3004, 'DL-ORD-6005', 4, 'DL-DSN-103', 'DL-MSR-2006', 'Boishakh Block Set', 9, 0, 'S-T1'),
    J(3005, 'DL-ORD-6006', 8, 'DL-DSN-109', 'DL-MSR-2001', 'Evening Column Dress', 4, -2, 'S-T3'),
  ];
  const I = (id, name, category, unit, stock, avgCost, reorder, supplierId, location = 'Factory') => ({ id, name, category, unit, stock, avgCost, reorder, supplierId, location });
  const items = [
    I('I-1', 'Silk jacquard fabric', 'Fabrics', 'yard', 64, 420, 30, 'SUP-1'), I('I-2', 'Cotton lawn fabric', 'Fabrics', 'yard', 180, 160, 60, 'SUP-1'),
    I('I-3', 'Jamdani weave', 'Fabrics', 'yard', 11, 950, 12, 'SUP-2'), I('I-4', 'Polyester thread spool', 'Thread', 'spool', 92, 45, 40, 'SUP-3'),
    I('I-5', 'Zari thread', 'Embroidery Materials', 'spool', 14, 120, 15, 'SUP-3'), I('I-6', 'Pearl buttons', 'Buttons', 'pc', 640, 4, 200, 'SUP-3'),
    I('I-7', 'Invisible zipper 22in', 'Zippers', 'pc', 38, 25, 40, 'SUP-3'), I('I-8', 'Cotton crochet lace', 'Lace', 'yard', 75, 55, 25, 'SUP-2'),
    I('I-9', 'Sequin sheet', 'Embroidery Materials', 'sheet', 26, 90, 10, 'SUP-2'), I('I-10', 'Branded garment bag', 'Packaging', 'pc', 150, 35, 50, 'SUP-4'),
    I('I-11', 'Care card and tag set', 'Packaging', 'set', 310, 6, 100, 'SUP-4'), I('I-12', 'Ready kurtis (assorted)', 'Finished Products', 'pc', 96, 780, 30, 'SUP-1', 'Jamuna Outlet'),
  ];
  const suppliers = [
    { id: 'SUP-1', name: 'Islampur Textile House', contact: 'Mr. Faruk', area: 'Islampur', supplies: 'Cotton, silk, finished goods' },
    { id: 'SUP-2', name: 'Rupganj Weavers', contact: 'Mrs. Amena', area: 'Narayanganj', supplies: 'Jamdani, lace, sequins' },
    { id: 'SUP-3', name: 'Chawkbazar Trims', contact: 'Mr. Liton', area: 'Chawkbazar', supplies: 'Thread, buttons, zippers' },
    { id: 'SUP-4', name: 'Tejgaon Packaging', contact: 'Ms. Nipa', area: 'Tejgaon', supplies: 'Bags, tags, boxes' },
  ];
  const expenses = [];
  const monthly = [['Fabric', 21000], ['Labor', 11000], ['Salary', 26000], ['Rent', 18000], ['Electricity', 4200], ['Marketing', 7500], ['Packaging', 2100], ['Delivery', 3600], ['Other', 1900]];
  for (let m = 5; m >= 0; m--) monthly.forEach(([head, amt], i) => expenses.push({ id: `EXP-${m}-${i}`, head, amount: Math.round(amt * (0.85 + r() * 0.3) / 10) * 10, note: `${head} for the month`, date: addDays(-m * 30 - 1 - i) }));
  const reviews = [
    ['noor', 'Tasnim R.', 5, 'The jacquard looks richer in person and the fitting was exact.'], ['mishti', 'Sadia I.', 4, 'Very soft cotton. I would order the next size up.'],
    ['maharani', 'Mehzabin C.', 5, 'Wore it to my sister’s reception. The finishing is beautiful.'], ['shimul', 'Rumana H.', 5, 'Fine chikankari work and comfortable all day.'],
    ['meher', 'Ishrat K.', 5, 'The home measurement lady was patient and respectful.'], ['aurora', 'Nadia H.', 4, 'Lovely drape. Delivery took four days.'],
  ].map(([productId, name, rating, text], i) => ({ id: `REV-${i}`, productId, name, rating, text, status: 'Published', date: addDays(-10 - i * 6), reply: '' }));
  reviews.push({ id: 'REV-9', productId: 'tanvi', name: 'Lamia F.', rating: 3, text: 'Colour is slightly deeper than the photo.', status: 'Pending', date: addDays(-1), reply: '' });
  const permissions = {};
  for (const [role, g] of Object.entries(DATA.grants)) {
    permissions[role] = {};
    for (const m of [...DATA.modules.map(x => x[0]), 'pos']) permissions[role][m] = g.edit.includes('*') || g.edit.includes(m) ? 'edit' : g.view.includes(m) ? 'view' : 'none';
  }
  return {
    products, categories, designs, customers, addresses, staff, bookings, measurements, orders, payments, jobs, items,
    ledger: [{ id: 'L-1', itemId: 'I-3', type: 'Production', qty: -4.5, unitCost: 950, ref: 'DL-PRD-3001', date: addDays(-3) }, { id: 'L-2', itemId: 'I-1', type: 'Wastage', qty: -0.35, unitCost: 420, ref: 'DL-PRD-3005', date: addDays(-4) }],
    suppliers, pos: [{ id: 'PO-801', supplierId: 'SUP-2', itemId: 'I-3', qty: 20, unitCost: 980, status: 'Ordered', date: addDays(-2) }],
    expenses,
    requests: [{ id: 'REQ-1', orderId: mine[0]?.id ?? 'DL-ORD-5001', customerId: 'C-1001', kind: 'Alteration', reason: 'Please shorten the sleeve by one inch.', status: 'Requested', date: addDays(-2) }],
    tickets: [{ id: 'TKT-1', customerId: 'C-1001', subject: 'Can I change the fabric colour?', message: 'I would like emerald instead of maroon if cutting has not started.', reply: '', status: 'Open', date: addDays(-1) }],
    reviews,
    coupons: [{ code: 'EID10', kind: 'percent', value: 10, min: 2000, active: true, uses: 38 }, { code: 'WELCOME200', kind: 'flat', value: 200, min: 1500, active: true, uses: 112 }, { code: 'WINTER15', kind: 'percent', value: 15, min: 3000, active: false, uses: 9 }],
    campaigns: [
      { id: 'CMP-1', name: 'Winter overcoat launch', channel: 'Meta Ads', segment: 'Repeat', status: 'Running', reach: 18400, spend: 6500, revenue: 24800 },
      { id: 'CMP-2', name: 'We miss you offer', channel: 'SMS', segment: 'Inactive', status: 'Sent', reach: 420, spend: 380, revenue: 5200 },
    ],
    leads: [{ id: 'LD-1', name: 'Tanjila Mim', contact: '01911000000', message: 'Do you make bridal outfits with my own fabric?', source: 'Contact form', date: addDays(-1), handled: false }],
    seo: DATA.seo.map(([path, label, title, description, keywords]) => ({ path, label, title, description, keywords })),
    cms: {
      announcement: 'Female home measurement across Dhaka. Cash on delivery available. Call +880 1892-580609',
      heroTitle: 'Your Perfect Fit, Designed Around You.',
      heroText: 'Discover personalized fashion with professional home measurement and beautifully crafted outfits designed exclusively for you.',
      heroPrimary: 'BOOK HOME MEASUREMENT', heroSecondary: 'SHOP COLLECTION',
    },
    tracking: { pixelId: '', ga4Id: '', pixelOn: true, capiOn: true, ga4On: true, testCode: 'TEST12345', noindex: true, siteName: 'Dola Fashion' },
    notices: [{ id: 'N-1', text: 'New home visit assigned for today, 3:00 PM in Gulshan.', to: 'staff', date: addDays(0) }, { id: 'N-2', text: 'DL-PRD-3005 is past its expected completion date.', to: 'admin', date: addDays(0) }],
    templates: [{ name: 'Three Piece', groups: ['Upper Body', 'Lower Body'] }, { name: 'Kurti', groups: ['Upper Body'] }, { name: 'Dress', groups: ['Dress', 'Upper Body'] }, { name: 'Other Custom Outfit', groups: ['Upper Body', 'Lower Body', 'Dress'] }],
    permissions, seq: 7000, giftSeq: 1000,
    qa: [
      { id: 'QA-1', productId: 'noor', category: 'Three Piece', name: 'Demo question', question: 'Is the dupatta included?', answer: 'Yes, the chiffon dupatta is included with this three piece.', status: 'Published', date: addDays(-6) },
      { id: 'QA-2', productId: 'mishti', category: 'Kurti', name: 'Demo question', question: 'Does the cotton shrink after washing?', answer: 'We pre-wash-test colours; expect minimal shrinkage with a gentle cold wash.', status: 'Published', date: addDays(-5) },
      { id: 'QA-3', productId: 'maharani', category: 'Custom Outfits', name: 'Demo question', question: 'How long does a custom gown take?', answer: 'Made to order in 7–14 working days after design approval.', status: 'Published', date: addDays(-4) },
      { id: 'QA-4', productId: 'shanti', category: 'Three Piece', name: 'Demo question', question: 'Is the block print colourfast?', answer: 'Yes, colours are tested for fastness before cutting.', status: 'Published', date: addDays(-3) },
      { id: 'QA-5', productId: 'aurora', category: 'Dresses', name: 'Demo question', question: 'Can I order Custom Fit in this dress?', answer: 'Yes — choose Custom Fit and we tailor to your measurements.', status: 'Published', date: addDays(-2) },
      { id: 'QA-6', productId: 'shimul', category: 'Kurti', name: 'Demo question', question: 'Is the chikankari hand work?', answer: 'This demo piece uses fine chikankari-style work; the live store lists the exact technique per piece.', status: 'Published', date: addDays(-1) },
      { id: 'QA-7', productId: 'tanvi', category: 'Kurti', name: 'Demo visitor', question: 'Do you deliver outside Dhaka?', answer: '', status: 'Pending', date: addDays(0) },
    ],
    giftCards: [], stockAlerts: [], consults: [], swatches: [], loyaltyLog: [],
  };
}

/* ============ STATE (অবস্থা সংরক্ষণ) ============ */
const LS_KEY = 'dola-v3';
let db, ui;
function freshUI() {
  return {
    role: 'guest', bag: [], wishlist: [], cookie: null, coupon: '', checkoutArea: 'inside',
    shop: { q: '', cat: 'All', size: '', color: '', fabric: '', sort: 'featured', max: 15000, inStock: false },
    designFilter: { cat: 'All', style: 'All', occasion: 'All', fabric: 'All' },
    book: null, trackResult: null, adminQ: '', staffId: 'S-F1', staffStep: {}, pos: { cart: [], discount: 0, method: 'Cash on Delivery' },
    builder: { category: '', fabric: '', neckline: 'Round', sleeve: 'Three-quarter', length: 'Knee length', color: 'Maroon' },
    lookIdx: 0, fabricSel: '', filmIdx: 0, theatreIdx: 0, bridalOrder: ['d110', 'd112', 'd111', 'pmaharani', 'paranya'],
    lastOrder: null, lastBooking: null,
    lang: 'en', lowData: false, cursorOff: false, recent: [], loyaltyPoints: 0,
    giftWrap: false, useLoyalty: false, giftCardCode: '', myGiftCodes: [], lastGift: null, giftCheck: '', giftAmount: 1000,
    measureGuide: null, quiz: null, fabricQuiz: {}, weddingDate: '', consultSlot: '', consultDate: '', lastConsult: null,
    swatchSel: [], lastSwatch: null,
  };
}
function save() { try { localStorage.setItem(LS_KEY, JSON.stringify({ db, ui })); } catch (e) { /* storage unavailable */ } }
function ensureV3() {
  db.qa = db.qa || []; db.giftCards = db.giftCards || []; db.stockAlerts = db.stockAlerts || [];
  db.consults = db.consults || []; db.swatches = db.swatches || []; db.loyaltyLog = db.loyaltyLog || [];
  db.giftSeq = db.giftSeq || 1000;
  db.products.forEach(p => { if (!p.fitNote) p.fitNote = 'True to size'; });
  const c = db.customers.find(x => x.id === 'C-1001');
  if (c) { if (c.loyaltyPoints == null) c.loyaltyPoints = 120; c.fitPrefs = c.fitPrefs || { fit: 'Regular Fit', sleeve: 'Three-quarter', note: '' }; }
  db.reviews.forEach(rv => { rv.photo = rv.photo || rv.pendingPhoto || ''; });
}
function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && p.db && Array.isArray(p.db.products) && p.ui && typeof p.ui === 'object') {
        db = p.db; ui = Object.assign(freshUI(), p.ui);
        ui.shop = Object.assign(freshUI().shop, ui.shop); ui.designFilter = Object.assign(freshUI().designFilter, ui.designFilter);
        ui.builder = Object.assign(freshUI().builder, ui.builder); ui.pos = Object.assign(freshUI().pos, ui.pos);
        ensureV3(); return;
      }
    }
  } catch (e) { /* নষ্ট ডেটা হলে নতুন করে শুরু */ }
  db = buildSeed(); ui = freshUI(); ensureV3(); save();
}
function resetDemo() { db = buildSeed(); const keepRole = ui.role; ui = freshUI(); ui.role = keepRole; save(); }

/* ============ HELPERS (সাহায্যকারী) ============ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '৳' + Math.round(n).toLocaleString('en-IN');
const __scriptEl = (typeof document !== 'undefined') ? document.querySelector('script[src$="app.js"]') : null;
const __scriptSrc = __scriptEl ? (__scriptEl.getAttribute('src') || '') : '';
function deriveBase() {
  if (typeof window !== 'undefined' && window.BASE_PATH) return window.BASE_PATH;
  if (__scriptSrc) { const b = __scriptSrc.slice(0, __scriptSrc.length - 'app.js'.length); return b || './'; }
  return './';
}
const BASE = deriveBase();
const asset = f => BASE + 'assets/' + f;
const link = r => BASE + (r ? r + '/' : '');
const prodImg = p => asset(PRODUCT_IMG[p.kind] || 'three-piece.jpg');
const designImg = d => asset(d.kind === 'gown' ? (d.id === 'DL-DSN-111' ? 'bridal.jpg' : 'gown.jpg') : PRODUCT_IMG[d.kind] || 'three-piece.jpg');
const hangerImg = d => {
  const n = parseInt(String(d.id).replace(/\D/g, ''), 10) || 0;
  const pick = (a, b) => asset((n % 2 ? a : b) + '.jpg');
  if (d.category === 'Three Piece') return pick('hanger-1', 'hanger-5');
  if (d.category === 'Dress') return pick('hanger-2', 'hanger-4');
  if (d.category === 'Kurti') return pick('hanger-3', 'hanger-7');
  return asset('hanger-6.jpg');
};
const fabricOf = name => DATA.fabrics.find(f => f.name === name) || DATA.fabrics[0];
const productOf = id => db.products.find(p => p.id === id);
const designOf = id => db.designs.find(d => d.id === id);
const customerOf = id => db.customers.find(c => c.id === id);
const staffOf = id => db.staff.find(s => s.id === id);
const demoCustomer = () => customerOf('C-1001');
const isCustomer = () => ui.role === 'customer';
/* ===== সাহায্যকারী অংশ (আপলোড যাচাই, ট্রাস্ট স্ট্রিপ, বান্ডল) ===== */
function validateUpload(file, errEl) {
  const okTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!file) return 'Choose a photo to continue.';
  if (!okTypes.includes(file.type)) { if (errEl) errEl.textContent = 'Only JPG, PNG or WebP images are accepted.'; return 'Only JPG, PNG or WebP images are accepted.'; }
  if (file.size > 8 * 1024 * 1024) { if (errEl) errEl.textContent = 'Image must be 8 MB or smaller.'; return 'Image must be 8 MB or smaller.'; }
  if (errEl) errEl.textContent = '';
  return '';
}
function resizePhoto(file, cb) {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 800 / Math.max(img.width, img.height));
    const cv = document.createElement('canvas');
    cv.width = Math.round(img.width * scale); cv.height = Math.round(img.height * scale);
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    URL.revokeObjectURL(url);
    cb(cv.toDataURL('image/jpeg', 0.8));
  };
  img.onerror = () => { URL.revokeObjectURL(url); cb(''); };
  img.src = url;
}
function trustStripHTML() {
  return `<div class="trust-strip reveal"><span>✦ ${t('trust1')}</span><span>✦ ${t('trust2')}</span><span>✦ ${t('trust3')}</span><span>✦ ${t('trust4')}</span><span>✦ ${t('trust5')}</span></div>`;
}
function archDivider() { return '<div class="arch-divider" aria-hidden="true"><span></span></div>'; }
function recentRowHTML() {
  const list = (ui.recent || []).map(productOf).filter(Boolean).slice(0, 4);
  if (!list.length) return '';
  return `<section class="section"><h2>${t('recentlyViewed')}</h2><div class="grid">${list.map(productCard).join('')}</div></section>`;
}
function bundleBoxHTML(p) {
  const ids = DATA.bundles[p.id] || [];
  if (!ids.length) return '';
  const bm = bundleMath([p.id, ...ids]);
  return `<div class="bundle-box"><h3>${t('completeLook')} <small>−5% bundle (demo)</small></h3>
    ${bm.list.map(x => `<div class="sum-line"><span>${esc(x.name)}</span><b>${money(salePrice(x))}</b></div>`).join('')}
    <div class="sum-line total"><span>Bundle price</span><b>${money(bm.price)}</b></div>
    <p class="price-note">You save ${money(bm.save)} with the bundle. Sizes: this piece uses your chosen size; add-ons use M (change in bag).</p>
    <button class="btn btn-gold" data-action="bundle-add" data-id="${p.id}">Add bundle to bag</button></div>`;
}
function qaForProduct(p) {
  return (db.qa || []).filter(q => q.status === 'Published' && (q.productId === p.id || q.category === p.category));
}
function giftCardCode() {
  db.giftSeq = (db.giftSeq || 1000) + 1;
  const r = rng(7000 + db.giftSeq * 137);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let tail = '';
  for (let i = 0; i < 4; i++) tail += chars[Math.floor(r() * chars.length)];
  return `DOLA-GIFT-${tail}${db.giftSeq % 10}`;
}
function earnLoyalty(total, orderId) {
  const pts = Math.floor(total / DATA.loyalty.earnPer);
  if (pts <= 0) return 0;
  if (isCustomer()) { const c = demoCustomer(); c.loyaltyPoints = (c.loyaltyPoints || 0) + pts; }
  else ui.loyaltyPoints = (ui.loyaltyPoints || 0) + pts;
  (db.loyaltyLog = db.loyaltyLog || []).push({ id: `LOY-${++db.seq}`, customerId: isCustomer() ? 'C-1001' : 'GUEST', orderId, points: pts, kind: 'Earned', date: todayISO() });
  return pts;
}
function spendLoyalty(pointsUsed, orderId) {
  if (!pointsUsed) return;
  if (isCustomer()) { const c = demoCustomer(); c.loyaltyPoints = Math.max(0, (c.loyaltyPoints || 0) - pointsUsed); }
  else ui.loyaltyPoints = Math.max(0, (ui.loyaltyPoints || 0) - pointsUsed);
  (db.loyaltyLog = db.loyaltyLog || []).push({ id: `LOY-${++db.seq}`, customerId: isCustomer() ? 'C-1001' : 'GUEST', orderId, points: -pointsUsed, kind: 'Redeemed', date: todayISO() });
}
function waOrderText(o) {
  const lines = o.items.map(x => `${x.name} (${x.size} × ${x.qty})`).join(', ');
  return `Hello Dola Fashion, my demo order ${o.id}: ${lines}. Total ${money(o.total)}. Status: ${o.status}.`;
}
function fitConfidence(vals, fit) {
  const filled = Object.values(vals || {}).filter(v => v !== '' && v != null && +v > 0).length;
  let pct = Math.min(80, filled * 10);
  if (fit) pct += 10;
  if (isCustomer() && demoCustomer()?.fitPrefs?.fit) pct += 10;
  return Math.min(100, pct);
}
function daysLeft(dateStr) { return Math.ceil((new Date(dateStr + 'T00:00:00') - new Date(todayISO() + 'T00:00:00')) / 864e5); }

const roleLabel = () => (DATA.roles.find(r => r.id === ui.role) || {}).label || ui.role;
function can(moduleId, need = 'view') {
  if (ui.role === 'super-admin') return true;
  const p = db.permissions[ui.role]?.[moduleId] || 'none';
  return need === 'edit' ? p === 'edit' : p === 'view' || p === 'edit';
}
function toast(msg, opts = {}) {
  const box = $('#toasts'); if (!box) return;
  const t = document.createElement('div'); t.className = 'toast toast-in' + (opts.dark ? ' toast-dark' : '');
  const span = document.createElement('span'); span.textContent = msg; t.appendChild(span);
  const bar = document.createElement('span'); bar.className = 'toast-bar'; t.appendChild(bar);
  box.appendChild(t); setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3000);
}
let __lastFocus = null;
function openModal(html, wide) {
  __lastFocus = document.activeElement;
  const box = $('#modal-box');
  box.innerHTML = html; box.classList.toggle('wide', !!wide);
  $('#modal-wrap').classList.add('open'); document.body.classList.add('lock'); document.body.classList.add('modal-open');
  enhanceForms();
  const first = box.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (first) first.focus();
}
function mountTheatre() {
  const th = $('.theatre'); if (!th) return;
  $$('body > .theatre').forEach(t => { if (t !== th) t.remove(); });
  document.body.appendChild(th);
  th.addEventListener('click', e => { if (e.target === th) closeModal(); });
  requestAnimationFrame(() => th.classList.add('open'));
}
function closeModal() {
  const wrap = $('#modal-wrap');
  if (!wrap.classList.contains('open')) return;
  wrap.classList.add('closing');
  setTimeout(() => {
    $$('body > .theatre').forEach(t => t.remove());
    wrap.classList.remove('open'); wrap.classList.remove('closing');
    document.body.classList.remove('lock'); document.body.classList.remove('modal-open'); document.body.classList.remove('theatre-open');
    if (__lastFocus && document.body.contains(__lastFocus)) __lastFocus.focus();
    __lastFocus = null;
  }, motionOK() ? 260 : 0);
}
function stars(r) { const f = Math.round(r); return '★★★★★'.slice(0, f) + '☆☆☆☆☆'.slice(0, 5 - f); }
function ratingOf(pid) {
  const rs = db.reviews.filter(x => x.productId === pid && x.status === 'Published');
  if (!rs.length) return { avg: 0, count: 0, list: [] };
  return { avg: rs.reduce((a, x) => a + x.rating, 0) / rs.length, count: rs.length, list: rs };
}
/* ===== অ্যানিমেশন নীতি: বাঁকা পথ, ধীর শুরু-শেষ, বাড়তি সাড়া ===== */
const EASE_IO = 'cubic-bezier(.65,0,.35,1)';
const EASE_SPRING = 'cubic-bezier(.34,1.56,.64,1)';
function motionOK() { return !matchMedia('(prefers-reduced-motion: reduce)').matches && !(typeof ui !== 'undefined' && ui && ui.lowData); }
function retrigger(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
function popPrices() { if (!motionOK()) return; $$('.bag-sum .total b, .builder-sum .total b, #builder-total').forEach(el => retrigger(el, 'price-pop')); }
function celebrate() {
  if (!motionOK()) return;
  if (document.querySelector('body > .celebrate')) return;
  const wrap = document.createElement('div');
  wrap.className = 'celebrate'; wrap.setAttribute('aria-hidden', 'true');
  let dots = '';
  for (let i = 0; i < 24; i++) {
    const ang = (i / 24) * Math.PI * 2;
    const dist = 60 + (i % 4) * 22;
    dots += `<span class="cel-dot" style="--dx:${Math.round(Math.cos(ang) * dist)}px;--dy:${Math.round(Math.sin(ang) * dist - 30)}px;--delay:${(i % 6) * 40}ms"></span>`;
  }
  wrap.innerHTML = dots + '<svg class="cel-thread" viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M5 45 Q 90 5 160 32 T 295 20" fill="none" stroke="#b68d40" stroke-width="2"/></svg>';
  document.body.appendChild(wrap);
  const path = wrap.querySelector('.cel-thread path');
  if (path && path.getTotalLength) {
    const len = path.getTotalLength();
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 900, easing: EASE_IO, fill: 'forwards' });
  }
  setTimeout(() => wrap.remove(), 1600);
}
function flyToBag(fromEl) {
  const bagBtn = $('#bag-btn'); if (!bagBtn) return;
  if (!motionOK() || !fromEl) { retrigger(bagBtn, 'shake'); return; }
  retrigger(bagBtn, 'anticipate');
  const srcImg = fromEl.closest('.card, .product-grid, .modal-pad')?.querySelector('img') || fromEl;
  const a = srcImg.getBoundingClientRect(), b = bagBtn.getBoundingClientRect();
  const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2;
  const x2 = b.left + b.width / 2, y2 = b.top + b.height / 2;
  const cx = (x0 + x2) / 2, cy = Math.min(y0, y2) - 130;
  const dot = document.createElement('div'); dot.className = 'fly-dot';
  dot.style.left = x0 + 'px'; dot.style.top = y0 + 'px';
  document.body.appendChild(dot);
  const frames = [];
  for (let i = 0; i <= 24; i++) {
    const k = i / 24;
    const x = (1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * cx + k * k * x2;
    const y = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * cy + k * k * y2;
    frames.push({ transform: `translate(${x - x0}px, ${y - y0}px) scale(${1 - k * 0.72})`, opacity: 1 - k * 0.35 });
  }
  const anim = dot.animate(frames, { duration: 680, easing: EASE_IO });
  anim.onfinish = () => {
    dot.remove();
    retrigger(bagBtn, 'shake');
    const badge = bagBtn.querySelector('.badge');
    if (badge) retrigger(badge, 'squash');
    bagBtn.classList.add('has-items');
  };
}
function countUp(el, to) {
  if (!el) return;
  if (!motionOK()) { el.textContent = money(to); return; }
  const from = parseInt((el.dataset.v || '0'), 10); el.dataset.v = to;
  const thread = document.querySelector('.builder-thread');
  const threadTarget = thread ? parseFloat(thread.dataset.w || '100') : 0;
  const t0 = performance.now();
  const tick = t => {
    const k = Math.min(1, (t - t0) / 450);
    const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    el.textContent = money(from + (to - from) * eased);
    if (thread) thread.style.width = (threadTarget * eased) + '%';
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ============ MATH (হিসাব — একটাই উৎস) ============ */
const salePrice = p => Math.round(p.price * (1 - (p.discount || 0) / 100));
function styleAdjustments(sel) {
  const n = DATA.necklines.find(x => x.name === sel.neckline)?.add || 0;
  const s = DATA.sleeves.find(x => x.name === sel.sleeve)?.add || 0;
  const l = DATA.lengths.find(x => x.name === sel.length)?.add || 0;
  return n + s + l;
}
/* Outfit price: with a design, design.price is the "from" price (its own fabric included);
   changing fabric moves the total by the fabric difference. Without a design: stitching + fabric.
   Style choices and studio options add their listed adjustments. */
/* ===== হিসাব (একটাই উৎস) — স্টুডিও, এক্সপ্রেস, গ্রুপ, অল্টারেশনসহ ===== */
function studioMath(studio) {
  const s = studio || {};
  const pickAdd = (list, name) => (list.find(x => x.name === name)?.add || 0);
  const buttons = pickAdd(DATA.studio.buttons, s.buttons || 'Standard');
  const lining = pickAdd(DATA.studio.lining, s.lining || 'None');
  const embroidery = pickAdd(DATA.studio.embroidery, s.embroidery || 'None');
  const monogramText = String(s.monogram || '').trim().slice(0, DATA.studio.monogramMax);
  const monogram = monogramText ? DATA.studio.monogramFee : 0;
  return { buttons, lining, embroidery, monogram, monogramText, total: buttons + lining + embroidery + monogram };
}
function outfitMath(sel) {
  const fabric = fabricOf(sel.fabric);
  const adj = styleAdjustments(sel);
  const studio = studioMath(sel.studio);
  let base;
  if (sel.designId) {
    const d = designOf(sel.designId);
    const stitching = DATA.stitching[d.category] ?? DATA.stitching['Other Custom Outfit'];
    const premium = d.price - stitching - fabricOf(d.fabric).price;
    const outfit = d.price + (fabric.price - fabricOf(d.fabric).price) + adj;
    base = { stitching, fabric: fabric.price, premium, adj, outfit, design: d };
  } else {
    const stitching = DATA.stitching[sel.category] ?? 900;
    base = { stitching, fabric: fabric.price, premium: 0, adj, outfit: stitching + fabric.price + adj, design: null };
  }
  return { ...base, studio: studio.total, studioDetail: studio, baseOutfit: base.outfit, outfit: base.outfit + studio.total };
}
function isBridalBooking(sel) {
  const d = sel.designId ? designOf(sel.designId) : null;
  return sel.category === 'Bridal' || (d && (d.category === 'Bridal' || d.occasion === 'Wedding'));
}
function bookingMath(sel) {
  const visit = DATA.visitFee[sel.mode] ?? 0;
  const delivery = sel.mode === 'outlet' ? 0 : DATA.delivery.inside;
  const isAlt = sel.service === 'alteration' || sel.mode === 'alteration' || sel.category === 'Alteration';
  if (isAlt) {
    const alt = DATA.alterations[sel.alterationType] || DATA.alterations.hem;
    const express = sel.express ? Math.max(300, Math.round(alt.price * 0.5)) : 0;
    const total = alt.price + express + visit + delivery;
    const advance = Math.min(total, sel.payChoice === 'advance' ? 500 : 0);
    return { stitching: alt.price, fabric: 0, premium: 0, adj: 0, studio: 0, studioDetail: studioMath(null), baseOutfit: alt.price, outfit: alt.price, design: null, alteration: alt.price, alterationLabel: alt.label, express, perPerson: alt.price, groupCount: 1, visit, delivery, total, bridal: false, advance, due: total - advance, deliveryDays: sel.express ? '2–4 working days (demo express)' : '3–7 working days' };
  }
  const o = outfitMath(sel);
  const groupCount = Math.min(6, Math.max(1, Math.round(sel.groupCount || 1)));
  const expressPer = sel.express ? Math.max(300, Math.round(o.stitching * 0.5)) : 0;
  const express = expressPer * groupCount;
  const outfit = o.outfit * groupCount;
  const total = outfit + express + visit + delivery;
  const bridal = isBridalBooking(sel);
  const advance = Math.min(total, bridal ? Math.round(total * 0.5) : (sel.payChoice === 'advance' ? 500 : 0));
  return { ...o, outfit, perPerson: o.outfit, groupCount, express, expressPer, alteration: 0, visit, delivery, total, bridal, advance, due: total - advance, deliveryDays: sel.express ? '4–7 working days (demo express)' : '7–14 working days' };
}
function bagLinePrice(line) { const p = productOf(line.pid); return salePrice(p) + (line.size === 'Custom Fit' ? DATA.customFitFee : 0); }
function loyaltyBalance() {
  if (typeof ui === 'undefined' || !ui) return 0;
  if (isCustomer()) return demoCustomer()?.loyaltyPoints || 0;
  return ui.loyaltyPoints || 0;
}
function bagMath(area = 'inside', couponCode = '', opts = {}) {
  const subtotal = ui.bag.reduce((a, l) => a + bagLinePrice(l) * l.qty, 0);
  let discount = 0, couponMsg = '';
  const c = db.coupons.find(x => x.code.toUpperCase() === String(couponCode || '').trim().toUpperCase());
  if (couponCode) {
    if (!c) couponMsg = 'This coupon code is not valid.';
    else if (!c.active) couponMsg = 'This coupon is no longer active.';
    else if (subtotal < c.min) couponMsg = `This coupon needs a minimum order of ${money(c.min)}.`;
    else { discount = c.kind === 'percent' ? Math.round(subtotal * c.value / 100) : c.value; couponMsg = `Coupon applied: −${money(discount)}`; }
  }
  let bundleDiscount = 0;
  const bagIds = new Set(ui.bag.map(l => l.pid));
  Object.entries(DATA.bundles || {}).forEach(([pid, partners]) => {
    if (bagIds.has(pid) && partners.every(id => bagIds.has(id))) {
      bundleDiscount += bundleMath([pid, ...partners]).save;
    }
  });
  const after = subtotal - discount - bundleDiscount;
  const delivery = ui.bag.length === 0 ? 0 : (area === 'inside' && after >= DATA.delivery.freeAbove ? 0 : DATA.delivery[area]);
  const giftWrap = (opts.giftWrap ?? ui.giftWrap) && ui.bag.length ? DATA.giftWrapFee : 0;
  let loyaltyDiscount = 0, loyaltyPointsUsed = 0;
  if ((opts.useLoyalty ?? ui.useLoyalty) && after > 0) {
    const units = Math.min(Math.floor(loyaltyBalance() / DATA.loyalty.redeemPoints), Math.floor(after * DATA.loyalty.maxPct / 100 / DATA.loyalty.redeemValue));
    loyaltyPointsUsed = units * DATA.loyalty.redeemPoints;
    loyaltyDiscount = units * DATA.loyalty.redeemValue;
  }
  const payableBeforeGift = after - loyaltyDiscount + delivery + giftWrap;
  let giftApplied = 0, giftCard = null, giftMsg = '';
  const giftCode = String(opts.giftCardCode ?? ui.giftCardCode ?? '').trim().toUpperCase();
  if (giftCode) {
    giftCard = (db.giftCards || []).find(g => g.code.toUpperCase() === giftCode);
    if (!giftCard) giftMsg = 'This gift card code is not valid.';
    else if (giftCard.status !== 'Active' || giftCard.balance <= 0) giftMsg = 'This gift card has no balance left.';
    else { giftApplied = Math.min(giftCard.balance, payableBeforeGift); giftMsg = `Gift card applied: −${money(giftApplied)} (balance left ${money(giftCard.balance - giftApplied)})`; }
  }
  const total = payableBeforeGift - giftApplied;
  return { subtotal, discount, bundleDiscount, delivery, giftWrap, loyaltyDiscount, loyaltyPointsUsed, giftApplied, giftCard: giftApplied ? giftCard : null, giftMsg, total, couponMsg, coupon: discount ? c : null, pointsEarn: Math.floor(total / DATA.loyalty.earnPer) };
}
function bundleMath(ids) {
  const list = (ids || []).map(productOf).filter(Boolean);
  const sum = list.reduce((a, p) => a + salePrice(p), 0);
  const price = Math.round(sum * 0.95);
  return { list, sum, price, save: sum - price };
}
function workingDayAdd(n, from = new Date()) {
  const d = new Date(from); let added = 0;
  while (added < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 5) added++; }
  return d;
}
function deliveryEstimate(area, made) {
  const lo = made ? 7 : 2, hi = made ? 14 : 4;
  const extra = area === 'outside' ? 2 : 0;
  return { from: iso(workingDayAdd(lo + extra)), to: iso(workingDayAdd(hi + extra)), text: `${iso(workingDayAdd(lo + extra))} – ${iso(workingDayAdd(hi + extra))} (${made ? 'made to order' : 'ready stock'}, demo estimate)` };
}
function recommendSize(heightCm, weightKg, usual) {
  const h = +heightCm, w = +weightKg;
  if (!h || !w) return null;
  const bmi = w / Math.pow(h / 100, 2);
  let size = 'M';
  if (bmi < 19) size = 'S'; else if (bmi < 23) size = 'M'; else if (bmi < 27) size = 'L'; else size = 'XL';
  if (usual && DATA.sizes.includes(usual)) {
    const ui2 = DATA.sizes.indexOf(usual), si = DATA.sizes.indexOf(size);
    if (Math.abs(ui2 - si) >= 2) size = DATA.sizes[Math.round((ui2 + si) / 2)];
  }
  return { size, bmi: Math.round(bmi * 10) / 10 };
}

function deliveryLabel(p, size) {
  if (size === 'Custom Fit' || p.madeToOrder) return { text: 'Made to order · 7–14 working days', made: true };
  return { text: 'Ready stock · 2–4 working days', made: false };
}
function trackStageIndex(order) {
  const flow = order.type === 'custom' ? DATA.flows.custom : DATA.flows.ready;
  let i = flow.indexOf(order.status);
  if (i < 0) i = order.status === 'Delivered' ? flow.length - 1 : 0;
  return { flow, i };
}

/* ============ LAYOUT (পেজের কাঠামো) ============ */
const NAV = [['', 'Home'], ['shop', 'Shop'], ['custom-dressmaking', 'Custom Dressmaking'], ['designs', 'Designs'], ['book', 'Book Measurement'], ['track', 'Track Order'], ['blog', 'Blog'], ['outlet', 'Outlet']];
function bagCount() { return ui.bag.reduce((a, l) => a + l.qty, 0); }
function headerHTML(route) {
  const navKeys = { '': 'home', shop: 'shop', 'custom-dressmaking': 'custom', designs: 'designs', book: 'book', track: 'track', blog: 'blog', outlet: 'outlet' };
  return `
  <div class="demo-banner">${t('demoNote')}</div>
  <div class="announce">${esc(db.cms.announcement)}</div>
  <header class="site-header">
    <button class="icon-btn menu-btn menu-morph" data-action="menu" aria-label="Menu"><span></span><span></span></button>
    <a class="logo" href="${link('')}" aria-label="Dola Fashion home"><img src="${asset('dola-logo-transparent.png')}" alt="Dola Fashion"></a>
    <nav class="main-nav">${NAV.map(([r, l]) => `<a href="${link(r)}" class="${route === r ? 'on' : ''}">${t(navKeys[r] || 'home')}</a>`).join('')}</nav>
    <div class="head-actions">
      <button class="lang-btn" data-action="lang-toggle" aria-label="Language">${ui.lang === 'bn' ? 'EN' : 'বাংলা'}</button>
      <button class="lowdata-btn ${ui.lowData ? 'on' : ''}" data-action="lowdata-toggle" aria-label="Low data mode">${t('lowData')}</button>
      <button class="install-btn" data-action="install-app" ${typeof window !== 'undefined' && window.__deferredPrompt ? '' : 'hidden'}>${t('install')}</button>
      <a class="icon-btn" href="${link('wishlist')}" aria-label="Wishlist"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8z"/></svg>${ui.wishlist.length ? `<span class="badge">${ui.wishlist.length}</span>` : ''}</a>
      <a class="icon-btn" href="${link('account/overview')}" aria-label="Account"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5"/></svg></a>
      <button class="icon-btn ${bagCount() ? 'has-items' : ''}" id="bag-btn" data-action="bag-open" aria-label="Bag"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>${bagCount() ? `<span class="badge">${bagCount()}</span>` : ''}</button>
    </div>
  </header>
  <div class="mobile-menu" id="mobile-menu">
    <button class="icon-btn close-x" data-action="menu">✕</button>
    ${NAV.map(([r, l]) => `<a href="${link(r)}">${t(navKeys[r] || 'home')}</a>`).join('')}
    <a href="${link('measure-guide')}">${t('measureGuide')}</a><a href="${link('style-quiz')}">${t('styleQuiz')}</a><a href="${link('gift-cards')}">${t('giftCards')}</a>
    <a href="${link('account/overview')}">${t('account')}</a><a href="${link('wishlist')}">${t('wishlist')}</a><a href="${link('contact')}">${t('contact')}</a>
    <a href="${DATA.tel}">Call ${DATA.phone}</a>
  </div>`;
}

function footerHTML() {
  return `
  <footer class="site-footer">
    <div class="foot-grid">
      <div class="foot-brand">
        <p class="foot-tagline">${t('footTagline')}</p>
        <img class="foot-logo foot-logo-lg" src="${asset('dola-logo-transparent.png')}" alt="Dola Fashion">
        <p>Ready-to-wear and made-to-measure outfits, stitched in our own workshop with private home measurement by female staff.</p>
        <p class="demo-note">Design prototype with demo data. Demo imagery.</p>
        <div class="card-actions"><button class="lowdata-btn ${ui.lowData ? 'on' : ''}" data-action="lowdata-toggle">${t('lowData')}: ${ui.lowData ? 'On' : 'Off'}</button>
        <button class="btn btn-ghost" data-action="cursor-toggle">Gold cursor: ${ui.cursorOff ? 'Off' : 'On'}</button>
        <button class="install-btn" data-action="install-app" ${typeof window !== 'undefined' && window.__deferredPrompt ? '' : 'hidden'}>${t('install')}</button></div>
      </div>
      <div><h4>Shop</h4>${db.categories.filter(c => c.active).map(c => `<a href="${link('shop')}?cat=${encodeURIComponent(c.name)}">${esc(c.name)}</a>`).join('')}<a href="${link('designs')}">Design Gallery</a><a href="${link('book')}">Book Measurement</a><a href="${link('collections/eid')}">Eid Collection</a><a href="${link('collections/boishakh')}">Boishakh Collection</a><a href="${link('gift-cards')}">${t('giftCards')}</a></div>
      <div><h4>Company</h4><a href="${link('about')}">About</a><a href="${link('our-story')}">Our Story</a><a href="${link('outlet')}">Outlet</a><a href="${link('blog')}">Blog</a><a href="${link('contact')}">Contact</a><a href="${link('dhaka-home-measurement')}">ঢাকায় বাসায় মাপ</a></div>
      <div><h4>Help</h4><a href="${link('faq')}">FAQ</a><a href="${link('delivery-policy')}">Delivery</a><a href="${link('returns')}">Returns</a><a href="${link('privacy')}">Privacy</a><a href="${link('terms')}">Terms</a><a href="${link('track')}">Track Order</a><a href="${link('measure-guide')}">${t('measureGuide')}</a><a href="${link('video-consult')}">Video Consultation</a><a href="${link('swatch-kit')}">Swatch Kit</a><a href="${link('wedding-planner')}">${t('weddingPlanner')}</a><a href="${link('style-quiz')}">${t('styleQuiz')}</a></div>
      <div><h4>Visit &amp; contact</h4>
        <p>${DATA.outlet.place}<br>${DATA.outlet.hours}</p>
        <p><a href="${DATA.tel}">Call ${DATA.phone}</a><br><a href="${DATA.wa}" target="_blank" rel="noopener noreferrer">WhatsApp us</a><br><a href="${DATA.instagram}" target="_blank" rel="noopener noreferrer">@dolafashion.bd on Instagram</a></p>
        <form class="news-form" data-form="newsletter"><label>New collections, first</label><div><input name="email" type="email" placeholder="Your email" aria-label="Email"><button class="btn btn-gold" type="submit">Subscribe</button></div><small class="field-err" data-err="email"></small></form>
      </div>
    </div>
    <div class="foot-base">© Dola Fashion · Jamuna Future Park, Kuril, Dhaka · ${DATA.phone} · Demo prototype — no real orders are taken here.</div>
  </footer>
  <nav class="mobile-bar">
    <a href="${link('book')}">Book</a><a href="${DATA.tel}">Call</a><a href="${DATA.wa}" target="_blank" rel="noopener noreferrer">WhatsApp</a><button data-action="bag-open">Bag${bagCount() ? ` (${bagCount()})` : ''}</button>
  </nav>`;
}

function roleSwitcherHTML() {
  return `
  <div class="role-wrap">
    <button class="role-pill" data-action="role-toggle">View the demo as: <strong>${esc(roleLabel())}</strong> ▾</button>
    <div class="role-panel" id="role-panel">
      <p class="role-head">Prototype access — choose a role to review the design. No password is needed in this demo.</p>
      ${DATA.roles.map(r => `<button class="role-item ${ui.role === r.id ? 'on' : ''}" data-action="role-set" data-role="${r.id}">${esc(r.label)}</button>`).join('')}
      <button class="role-reset" data-action="reset-demo">Reset demo data</button>
    </div>
  </div>`;
}
function bagDrawerHTML() {
  const m = bagMath(ui.checkoutArea, ui.coupon);
  return `
  <div class="drawer-wrap" id="bag-drawer"><div class="drawer">
    <div class="drawer-head"><h3>Your bag ${bagCount() ? `(${bagCount()})` : ''}</h3><button class="icon-btn" data-action="bag-close">✕</button></div>
    ${ui.bag.length === 0 ? '<p class="empty">Your bag is empty. <a href="' + link('shop') + '">Browse the shop</a></p>' : ui.bag.map((l, i) => {
      const p = productOf(l.pid);
      return `<div class="bag-line"><img src="${prodImg(p)}" alt="${esc(p.name)}">
        <div class="bag-info"><strong>${esc(p.name)}</strong><small>${esc(l.color)} · ${deliveryLabel(p, l.size).text}</small>
        <div class="bag-controls">
          <select data-change="bag-size" data-i="${i}" aria-label="Size">${[...DATA.sizes, 'Custom Fit'].map(s => `<option ${s === l.size ? 'selected' : ''}>${s}</option>`).join('')}</select>
          <span class="qty"><button data-action="bag-qty" data-i="${i}" data-d="-1">−</button><b>${l.qty}</b><button data-action="bag-qty" data-i="${i}" data-d="1">+</button></span>
          <button class="link-btn" data-action="bag-remove" data-i="${i}">Remove</button>
        </div></div><div class="bag-price">${money(bagLinePrice(l) * l.qty)}</div></div>`;
    }).join('')}
    ${ui.bag.length ? `<div class="bag-sum"><div><span>Subtotal</span><b>${money(m.subtotal)}</b></div>${m.discount ? `<div><span>Coupon</span><b>−${money(m.discount)}</b></div>` : ''}${m.bundleDiscount ? `<div><span>Bundle (−5%)</span><b>−${money(m.bundleDiscount)}</b></div>` : ''}<div><span>Delivery</span><b>${m.delivery === 0 ? 'Free' : money(m.delivery)}</b></div><div class="total"><span>Total</span><b>${money(m.total)}</b></div>
    <a class="btn btn-maroon btn-block" href="${link('checkout')}">Checkout</a><a class="btn btn-ghost btn-block" href="${link('bag')}">View bag</a></div>` : ''}
  </div></div>`;
}
function cookieHTML() {
  if (ui.cookie) return '';
  return `<div class="cookie-bar"><p>We use cookies for analytics only with your consent. This is a demo; no real tracking runs here.</p><div><button class="btn btn-maroon" data-action="cookie" data-v="accepted">Accept</button><button class="btn btn-ghost" data-action="cookie" data-v="declined">Decline</button></div></div>`;
}
function layout(route, main, opts = {}) {
  return `<div id="scroll-thread" aria-hidden="true"></div><div id="gold-cursor" aria-hidden="true"></div>${headerHTML(route)}<main class="page ${opts.cls || ''}">${main}</main>${footerHTML()}${roleSwitcherHTML()}${bagDrawerHTML()}${cookieHTML()}<button id="view-cart-pill" class="view-cart-pill" data-action="bag-open" ${bagCount() ? '' : 'hidden'}>${esc(t('viewCart'))} · <b>${money(bagMath(ui.checkoutArea, ui.coupon).total)}</b></button><button id="to-top" class="needle-top" data-action="to-top" aria-label="Back to top">↑</button>`;
}
function imgTag(src, alt, cls = '', opts = {}) {
  const file = String(src).split('/').pop();
  const [w, h] = IMG_SIZE[file] || [800, 1000];
  const altFull = `${alt} · ${altBnFor(file)}`;
  const eager = opts.eager ? 'eager' : 'lazy';
  if (!/\.jpe?g$/i.test(file)) {
    return `<span class="imgwrap loading ${cls}"><img class="fp" src="${src}" alt="${esc(altFull)}" width="${w}" height="${h}" loading="${eager}"><span class="demo-tag">Demo imagery</span></span>`;
  }
  const base = src.replace(/\.jpe?g$/i, '');
  const low = typeof ui !== 'undefined' && ui && ui.lowData;
  const jpg = low ? `${base}-480.jpg` : src;
  const webp = low ? `${base}-480.webp` : `${base}.webp`;
  return `<span class="imgwrap loading ${cls}"><picture><source srcset="${webp}" type="image/webp"><img class="fp" src="${jpg}" data-fallback="${src}" alt="${esc(altFull)}" width="${w}" height="${h}" loading="${eager}"></picture><span class="demo-tag">Demo imagery</span></span>`;
}

function priceHTML(p) {
  const s = salePrice(p);
  return p.discount ? `<span class="price">${money(s)}</span> <span class="price-old">${money(p.price)}</span> <span class="off">−${p.discount}%</span>` : `<span class="price">${money(s)}</span>`;
}
function productCard(p) {
  const r = ratingOf(p.id); const d = deliveryLabel(p);
  const wished = ui.wishlist.includes(p.id);
  return `<article class="card product-card reveal" data-flip-id="${p.id}">
    <a class="card-img" href="${link('product/' + p.id)}">${imgTag(prodImg(p), p.name)}${p.isNew ? '<span class="tag-new">New</span>' : ''}${p.discount ? `<span class="tag-off">−${p.discount}%</span>` : ''}</a>
    <button class="wish-btn ${wished ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-label="Wishlist">${wished ? '♥' : '♡'}</button>
    <div class="card-body">
      <small class="card-cat">${esc(p.category)} · ${esc(p.collection)}</small>
      <h3><a href="${link('product/' + p.id)}">${esc(p.name)}</a></h3>
      <div class="card-price">${priceHTML(p)}</div>
      ${r.count ? `<div class="card-rating"><span class="stars">${stars(r.avg)}</span> ${r.avg.toFixed(1)} (${r.count} review${r.count > 1 ? 's' : ''})</div>` : ''}
      <span class="stock-badge ${d.made ? 'made' : 'ready'}">${d.text}</span> <span class="fit-badge">${esc(p.fitNote || 'True to size')}</span>
      ${ui.lang === 'bn' ? `<small class="card-cat">${esc(catBn(p.category))}</small>` : ''}
      <div class="card-actions"><button class="btn btn-maroon" data-action="quick" data-id="${p.id}">Quick view</button><a class="btn btn-ghost" href="${link('product/' + p.id)}">Details</a></div>
    </div></article>`;
}
function designCard(d) {
  const o = outfitMath({ designId: d.id, fabric: d.fabric, neckline: 'Round', sleeve: 'Three-quarter', length: 'Knee length' });
  return `<article class="card design-card reveal" data-flip-id="${d.id}">
    <a class="card-img arch" href="#" data-action="design-open" data-id="${d.id}">${imgTag(hangerImg(d), d.name)}</a>
    <div class="card-body">
      <small class="card-cat">${esc(d.id)} · ${esc(d.category)} · ${esc(d.occasion)}</small>
      <h3>${esc(d.name)}</h3>
      <p class="card-sub">${esc(d.fabric)} · ${esc(d.color)} · ${esc(d.style)}</p>
      <div class="card-price"><span class="price">from ${money(o.outfit)}</span></div>
      <small class="price-note">Stitching ${money(o.stitching)} + fabric ${money(o.fabric)}${o.premium ? ` + design ${money(o.premium)}` : ''}</small>
      <div class="card-actions"><button class="btn btn-maroon" data-action="design-order" data-id="${d.id}">Order this design</button><button class="btn btn-ghost" data-action="design-open" data-id="${d.id}">View</button></div>
    </div></article>`;
}
function sectionHead(label, title, sub = '') {
  let ttl = String(title).replace(/<em>/g, '<em class="accent-w">');
  const plain = ttl.replace(/<[^>]+>/g, '').trim();
  if (plain && !/[.।?!]$/.test(plain)) ttl += '.';
  return `<div class="sec-head reveal"><span class="sec-label">${esc(label)}</span><h2>${ttl}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
}
function heroTitleHTML() {
  const src = (ui.lang === 'bn') ? t('heroTitleBn') : db.cms.heroTitle;
  return src.split(' ').map((w, i) => {
    const bare = w.replace(/[.,।]/g, '');
    const accent = /^(perfect|নিখুঁত)$/i.test(bare);
    const inner = accent ? `<em class="accent-w">${esc(w)}</em>` : esc(w);
    return `<span class="w" style="animation-delay:${i * 0.12}s">${inner}</span>`;
  }).join(' ');
}
const SILK_WAVE = `<svg class="silk-wave" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="silkGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a1220"/><stop offset=".5" stop-color="#7a2e3a"/><stop offset="1" stop-color="#9d4a58"/></linearGradient><linearGradient id="silkGrad2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9d4a58"/><stop offset=".5" stop-color="#7a2e3a"/><stop offset="1" stop-color="#4a1220"/></linearGradient></defs><g class="wave-sway"><path class="wave-back" d="M0,118 C240,58 480,182 720,118 C960,58 1200,182 1440,108 L1440,220 L0,220 Z" fill="url(#silkGrad2)" opacity=".55"/><path class="wave-front" d="M0,152 C260,90 520,202 780,140 C1040,84 1240,192 1440,140 L1440,220 L0,220 Z" fill="url(#silkGrad)"/><path class="wave-fringe" d="M0,152 C260,90 520,202 780,140 C1040,84 1240,192 1440,140" fill="none" stroke="#b68d40" stroke-width="3"/></g></svg>`;
const BUILDER_WAVES = `<svg class="builder-waves" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path class="bw bw-gold" d="M0,80 C200,30 400,130 600,80 C800,30 1000,130 1200,80" fill="none" stroke="#b68d40" stroke-width="2"/><path class="bw bw-rose" d="M0,160 C200,110 400,210 600,160 C800,110 1000,210 1200,160" fill="none" stroke="#9d4a58" stroke-width="2"/><path class="bw bw-maroon" d="M0,240 C200,190 400,290 600,240 C800,190 1000,290 1200,240" fill="none" stroke="#7a2e3a" stroke-width="2"/></svg>`;
/* Builder display math: honest itemised preview. bookingMath/outfitMath unchanged. */
function builderMath(b) {
  const hasFabric = !!b.fabric, hasCat = !!b.category;
  if (!hasFabric && !hasCat) return { stitching: 0, fabric: 0, adj: 0, visit: 0, delivery: 0, total: 0, bridal: false, advance: 0, due: 0, empty: true };
  if (hasFabric && hasCat) return { ...bookingMath({ ...b, mode: 'home' }), empty: false };
  const stitching = hasCat ? (DATA.stitching[b.category] ?? 900) : 0;
  const fabric = hasFabric ? fabricOf(b.fabric).price : 0;
  const adj = styleAdjustments(b);
  const visit = DATA.visitFee.home, delivery = DATA.delivery.inside;
  const total = stitching + fabric + adj + visit + delivery;
  const bridal = b.category === 'Bridal';
  const advance = bridal ? Math.round(total * 0.5) : 0;
  return { stitching, fabric, adj, visit, delivery, total, bridal, advance, due: total - advance, empty: false };
}
/* Try the Look: 3 looks mapped to real products (bundle saving mirrors bagMath exactly) */
const LOOKS = [
  { nameKey: 'look1Name', parade: 1, img: 'try-look.jpg', items: [{ pid: 'noor', x: 50, y: 38 }, { pid: 'hijab', x: 66, y: 55 }, { pid: 'tote', x: 38, y: 72 }] },
  { nameKey: 'look2Name', parade: 2, img: 'parade-2.jpg', items: [{ pid: 'maharani', x: 50, y: 40 }, { pid: 'tote', x: 64, y: 68 }] },
  { nameKey: 'look3Name', parade: 3, img: 'parade-3.jpg', items: [{ pid: 'mishti', x: 50, y: 38 }, { pid: 'hijab', x: 62, y: 52 }, { pid: 'tote', x: 36, y: 74 }] },
];
const PARADE_LOOK = [0, 1, 2, 1, 2];
function lookBundleSave(pids) {
  const set = new Set(pids); let save = 0;
  Object.entries(DATA.bundles || {}).forEach(([pid, partners]) => {
    if (set.has(pid) && partners.every(id => set.has(id))) save += bundleMath([pid, ...partners]).save;
  });
  return save;
}
function lookTotals(look) {
  const items = look.items.map(it => ({ ...it, p: productOf(it.pid), price: salePrice(productOf(it.pid)) }));
  const sum = items.reduce((a, x) => a + x.price, 0);
  const save = lookBundleSave(items.map(x => x.pid));
  return { items, sum, save, total: sum - save };
}
const FILMS = [
  { img: 'hero-atelier.jpg', titleKey: 'filmAtelier' },
  { img: 'sewing.jpg', titleKey: 'filmStitch' },
  { img: 'bridal.jpg', titleKey: 'filmBridal' },
];
const REELS = [
  { img: 'reel-1.jpg', titleKey: 'reelTwirl', pid: 'noor' },
  { img: 'reel-2.jpg', titleKey: 'reelGold', pid: 'maharani' },
  { img: 'reel-3.jpg', titleKey: 'reelZari', pid: 'mishti' },
];
function bridalItems() {
  const byKey = {};
  ['DL-DSN-110', 'DL-DSN-111', 'DL-DSN-112'].forEach(id => {
    const d = designOf(id); if (!d) return;
    const o = outfitMath({ designId: d.id, fabric: d.fabric, neckline: 'Round', sleeve: 'Three-quarter', length: 'Knee length' });
    byKey['d' + id.slice(-3)] = { key: 'd' + id.slice(-3), kind: 'design', id: d.id, name: d.name, price: o.outfit, img: designImg(d) };
  });
  ['maharani', 'aranya'].forEach(pid => {
    const p = productOf(pid); if (!p) return;
    byKey['p' + pid] = { key: 'p' + pid, kind: 'product', id: pid, name: p.name, price: salePrice(p), img: prodImg(p) };
  });
  const order = (ui.bridalOrder && ui.bridalOrder.length === 5) ? ui.bridalOrder : ['d110', 'd112', 'd111', 'pmaharani', 'paranya'];
  return order.map(k => byKey[k]).filter(Boolean);
}
function bridalCenterInfoHTML(item) {
  if (!item) return '';
  return `<h3>${esc(item.name)}</h3><p class="bridal-price">${item.kind === 'design' ? 'from ' : ''}${money(item.price)}</p>
  <button class="btn btn-maroon bridal-book-pill" data-action="bridal-book" data-key="${item.key}">${t('bookBridal')}</button>
  <p class="advance-note">${t('advance50')}</p>`;
}
function bridalFanHTML() {
  const items = bridalItems();
  const center = items[2];
  return `<div class="bridal-fan" id="bridal-fan">${items.map((it, i) => {
    const off = i - 2;
    return `<article class="bridal-card fan-pos-${off < 0 ? 'm' + (-off) : off} ${i === 2 ? 'bridal-center center' : ''}" data-key="${it.key}" style="--i:${off}"><button class="bridal-arch-btn" data-action="bridal-pick" data-key="${it.key}" aria-label="${esc(it.name)}">${imgTag(it.img, it.name, 'arch')}</button><h3>${esc(it.name)}</h3><p>${it.kind === 'design' ? 'from ' : ''}${money(it.price)}</p></article>`;
  }).join('')}</div><div class="bridal-center-info" id="bridal-center-info">${bridalCenterInfoHTML(center)}</div>`;
}
function museCardHTML(entry) {
  if (entry.kind === 'design') {
    const d = entry.d; const o = outfitMath({ designId: d.id, fabric: d.fabric, neckline: 'Round', sleeve: 'Three-quarter', length: 'Knee length' });
    return `<article class="muse-card reveal"><a class="card-img arch" href="#" data-action="design-open" data-id="${d.id}">${imgTag(designImg(d), d.name)}</a><div class="muse-in"><h3>${esc(d.name)}</h3><p class="price">from ${money(o.outfit)}</p><button class="btn btn-maroon" data-action="design-order" data-id="${d.id}">Order this design</button></div></article>`;
  }
  const p = entry.p;
  return `<article class="muse-card reveal"><a class="card-img arch" href="${link('product/' + p.id)}">${imgTag(asset(entry.img), p.name)}</a><div class="muse-in"><h3><a href="${link('product/' + p.id)}">${esc(p.name)}</a></h3><div class="card-price">${priceHTML(p)}</div><button class="btn btn-maroon" data-action="quick" data-id="${p.id}">${t('addBag')}</button></div></article>`;
}
function lookDetailHTML(idx) {
  const look = LOOKS[idx] || LOOKS[0];
  const lt = lookTotals(look);
  const pts = lt.items.map(x => [x.x, x.y]);
  let path = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) path += ` Q ${pts[i - 1][0] + 10} ${pts[i - 1][1]}, ${pts[i][0]} ${pts[i][1]}`;
  return `<div class="look-detail">
    <div class="look-img">${imgTag(asset(look.img), t(look.nameKey), 'arch')}<svg class="look-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" fill="none" stroke="#b68d40" stroke-width="0.5"/></svg>
      ${lt.items.map((x, i) => `<button class="hotspot" style="left:${x.x}%;top:${x.y}%" data-action="hotspot" data-n="${i + 1}" aria-label="${esc(x.p.name)}">${i + 1}</button>`).join('')}
    </div>
    <div class="look-panel">
      <h3>${esc(t(look.nameKey))}</h3>
      ${lt.items.map((x, i) => `<div class="look-row" id="look-${i + 1}"><span class="look-n">${i + 1}</span><span>${esc(x.p.name)}</span><b>${money(x.price)}</b></div>`).join('')}
      ${lt.save ? `<div class="look-row look-save"><span>${t('bundleSave')}</span><b>−${money(lt.save)}</b></div>` : ''}
      <div class="look-total"><span>${t('completeLook')}</span><b id="look-total-num" data-v="${lt.total}">${money(lt.total)}</b></div>
      <p class="price-note">${t('lookNote')}</p>
      <div class="card-actions"><button class="btn btn-maroon look-add-pill" data-action="look-add">${t('addFullLook')} · <span class="look-add-price">${money(lt.total)}</span></button><button class="btn btn-ghost" data-action="look-book">${t('bookVisit')}</button></div>
    </div>
  </div>`;
}
function filmMainHTML() {
  const f = FILMS[ui.filmIdx || 0] || FILMS[0];
  return `${imgTag(asset(f.img), t(f.titleKey))}<span class="play-btn">▶</span><span class="film-cap">${esc(t(f.titleKey))} · Demo film</span>`;
}
function theatreHTML() {
  const idx = ((ui.theatreIdx || 0) % REELS.length + REELS.length) % REELS.length;
  const cur = REELS[idx], prev = REELS[(idx + REELS.length - 1) % REELS.length], next = REELS[(idx + 1) % REELS.length];
  const p = productOf(cur.pid);
  return `<div class="theatre" role="dialog" aria-label="${esc(t(cur.titleKey))}">
    <button class="icon-btn close-x theatre-close" data-action="theatre-close" aria-label="Close">✕</button>
    <button class="theatre-arrow theatre-prev" data-action="theatre-nav" data-d="-1" aria-label="Previous reel">‹</button>
    <div class="theatre-stage" id="theatre-stage">
      <div class="theatre-side theatre-side-prev" aria-hidden="true">${imgTag(asset(prev.img), t(prev.titleKey))}</div>
      <div class="theatre-reel">${imgTag(asset(cur.img), t(cur.titleKey), 'reel-zoom')}<div class="reel-progress"><span></span></div><span class="film-cap">${esc(t(cur.titleKey))} · Demo reel</span></div>
      <div class="theatre-side theatre-side-next" aria-hidden="true">${imgTag(asset(next.img), t(next.titleKey))}</div>
    </div>
    <button class="theatre-arrow theatre-next" data-action="theatre-nav" data-d="1" aria-label="Next reel">›</button>
    ${p ? `<div class="theatre-info"><b>${esc(p.name)}</b><span class="price">${money(salePrice(p))}</span><button class="btn btn-maroon" data-action="theatre-book" data-id="${p.id}">${t('bookVisit')}</button><button class="btn btn-gold" data-action="quick" data-id="${p.id}">${t('addBag')}</button></div>` : ''}
  </div>`;
}
function updateViewCart() {
  const pill = $('#view-cart-pill'); if (!pill) return;
  const drawerOpen = $('#bag-drawer')?.classList.contains('open');
  if (!bagCount() || drawerOpen) { pill.classList.remove('show'); pill.hidden = true; return; }
  pill.hidden = false;
  requestAnimationFrame(() => pill.classList.add('show'));
  pill.innerHTML = `${esc(t('viewCart'))} · <b>${money(bagMath(ui.checkoutArea, ui.coupon).total)}</b>`;
}

/* ============ HOME (হোম পেজ) ============ */
function homeView() {
  const best = db.products.filter(p => p.active && p.isBest).slice(0, 4);
  const popular = db.products.filter(p => p.active).slice(0, 4);
  const moods = [['ঈদ · Eid', 'Eid', 'three-piece.jpg'], ['বৈশাখ · Boishakh', 'Festival', 'kurti.jpg'], ['বিয়ে · Wedding', 'Wedding', 'bridal.jpg'], ['উৎসব · Festival', 'Party', 'gown.jpg'], ['অফিস · Office', 'Office', 'kurti.jpg'], ['প্রতিদিন · Everyday', 'Casual', 'hero-model.jpg']];
  const pubReviews = db.reviews.filter(x => x.status === 'Published');
  const b = ui.builder; const bm = builderMath(b);
  const chosenCount = [b.fabric, b.category].filter(Boolean).length;
  const selFabric = ui.fabricSel ? DATA.fabrics.find(f => f.name === ui.fabricSel) : null;
  const museEntries = [
    ...best.map((p, i) => ({ kind: 'product', p, img: `parade-${i + 1}.jpg` })),
    ...['DL-DSN-110', 'DL-DSN-101'].map(id => designOf(id)).filter(Boolean).map(d => ({ kind: 'design', d })),
  ];
  return layout('', `
  <section class="hero">
    <div class="curtain left curtain-subtle"></div><div class="curtain right curtain-subtle"></div>
    <img class="hero-img focus-pull" src="${asset('hero-atelier.jpg')}" alt="Dola Fashion atelier"><canvas id="dust-canvas" aria-hidden="true"></canvas><div class="scroll-hint" aria-hidden="true"><span>Scroll</span><span class="scroll-arrow">↓</span></div>
    <div class="hero-veil"></div>
    ${SILK_WAVE}
    <div class="hero-in">
      <span class="sec-label light">Custom tailoring · Dhaka</span>
      <h1 class="hero-title">${heroTitleHTML()}</h1>
      <p>${esc(db.cms.heroText)}</p>
      <div class="hero-cta"><a class="btn btn-maroon btn-lg" href="${link('book')}">${esc(db.cms.heroPrimary)}</a><a class="btn btn-cream btn-lg" href="${link('shop')}">${esc(db.cms.heroSecondary)}</a></div>
      <div class="hero-stats">
        <span><b>8</b> Dhaka home-visit areas</span><span><b>Female</b> measurement staff</span><span>Stitching from <b>৳500</b></span><span><b>8</b> tracked stages</span>
      </div>
      <span class="demo-tag hero-tag">Demo imagery</span>
    </div>
    <div class="marquee"><div class="marquee-track">${'<span>Female home measurement ✦ Stitching from ৳500 ✦ Eight Dhaka areas ✦ Cash on delivery ✦ Jamuna Future Park ✦ </span>'.repeat(4)}</div></div>
    <div class="marquee"><div class="marquee-track rev">${'<span>বাসায় মহিলা কর্মীর মাপ ✦ ক্যাশ অন ডেলিভারি ✦ ঢাকার ৮ এলাকা ✦ সেলাই ৳৫০০ থেকে ✦ </span>'.repeat(4)}</div></div>
  </section>
  ${trustStripHTML()}
  ${archDivider()}

  <section class="story">
    <div class="thread-line"><div class="thread-fill" id="thread-fill"></div><span class="needle-dot" id="story-needle" aria-hidden="true"></span></div>
    <span class="ghost-word" aria-hidden="true">মাপ</span>
    ${sectionHead('Our story', t('headStory'), 'Five held moments — measurement, cutting, stitching, finishing, and the first wearing.')}
    <div class="story-sticky">${['home-measurement.jpg', 'cutting.jpg', 'sewing.jpg', 'finishing.jpg', 'life-seated.jpg'].map((im, i) => `<span class="story-img-xfade ${i === 0 ? 'active' : ''}" data-story-idx="${i}">${imgTag(asset(im), 'Story step ' + (i + 1))}</span>`).join('')}</div>
    ${[['home-measurement.jpg', 'Measured at home', 'A verified female specialist visits your home, records your fit and helps you choose fabric. Your measurements stay private and can be reused for 180 days.'],
       ['cutting.jpg', 'Cut for your body', 'Patterns are drafted from your own measurement sheet, and you approve the design before any fabric is cut.'],
       ['sewing.jpg', 'Stitched with care', 'Each outfit is assigned to a named tailor and stitched in our own workshop.'],
       ['finishing.jpg', 'Finished & checked', 'Hems, buttons and steam pressing — then a seven-point quality check before delivery.'],
       ['life-seated.jpg', t('storyJoy'), t('storyJoyText')]]
      .map(([img, ttl, txt], i) => `<div class="story-row reveal ${i % 2 ? 'flip' : ''}"><div class="story-img">${imgTag(asset(img), ttl)}</div><div class="story-txt" data-story-idx="${i}"><span class="sec-label">Step ${i + 1} of 5</span><h3>${esc(ttl)}</h3><p>${esc(txt)}</p></div></div>`).join('')}
  </section>

  <section class="section">${sectionHead('Six moods', t('headMoods'), 'Tap a mood to see matching designs.')}
    <div class="mood-grid">${moods.map(([ttl, occ, img]) => `<a class="mood-card reveal" href="${link('designs')}?occasion=${encodeURIComponent(occ)}">${imgTag(asset(img), ttl, 'arch')}<span>${ttl}</span></a>`).join('')}</div>
  </section>

  <section class="section look-sec">${sectionHead('Try the look', t('headLook'), 'Tap a model, then tap a number to see what each part costs.')}
    <div class="parade-strip" id="parade-strip"><div class="parade-track">${[1, 2, 3, 4, 5].map(n => `<button class="parade-card ${PARADE_LOOK[n - 1] === (ui.lookIdx || 0) ? 'on' : ''}" data-action="look-pick" data-i="${PARADE_LOOK[n - 1]}" data-parade="${n}" aria-label="${esc(t(LOOKS[PARADE_LOOK[n - 1]].nameKey))}">${imgTag(asset(`parade-${n}.jpg`), t(LOOKS[PARADE_LOOK[n - 1]].nameKey), 'arch')}<span>${esc(t(LOOKS[PARADE_LOOK[n - 1]].nameKey))}</span></button>`).join('')}</div></div>
    <div id="look-detail-wrap">${lookDetailHTML(ui.lookIdx || 0)}</div>
  </section>

  ${archDivider()}
  <section class="section">${sectionHead('Pick a fabric', t('headFabric'), 'Tap a fabric card or its + button, then book with that fabric carried into your booking. Prices are for a full outfit.')}
    <div class="fabric-rail">${DATA.fabrics.filter(f => f.price > 0).map((f, i) => `
      <article class="fabric-card reveal ${ui.fabricSel === f.name ? 'on' : ''}" data-fabric="${esc(f.name)}" style="transform:rotate(${i % 2 ? 1.6 : -1.6}deg)" data-action="fabric-select" data-f="${esc(f.name)}">
        <div class="fabric-name">${esc(f.name)}</div>
        ${imgTag(asset(f.img), f.name)}
        <div class="fabric-in"><p>${esc(f.note)}</p><div class="fabric-foot"><b>${money(f.price)}</b><button class="plus-btn fab-plus" data-action="fabric-select" data-f="${esc(f.name)}" aria-label="Choose ${esc(f.name)}">+</button></div></div>
      </article>`).join('')}
    </div>
    <div class="fab-price-pill" id="fab-pill" ${selFabric ? '' : 'hidden'}>${selFabric ? `<span class="fab-pill-name">${esc(selFabric.name)}</span><b>${money(selFabric.price)}</b><button class="btn btn-maroon" data-action="fabric-pick" data-f="${esc(selFabric.name)}">${t('bookWithFabric')}</button>` : ''}</div>
  </section>

  <section class="section">${sectionHead('Designs rail', t('headRail'), 'Filter, open a design, choose size or Custom Fit.')}
    <div class="rail-filters">${['All', 'Three Piece', 'Kurti', 'Dress', 'Bridal', 'Other Custom Outfit'].map(c => `<button class="chip ${ui.designFilter.cat === c ? 'on' : ''}" data-action="rail-filter" data-c="${c}">${c} <small>${c === 'All' ? db.designs.filter(d => d.active).length : db.designs.filter(d => d.active && d.category === c).length}</small></button>`).join('')}</div>
    <div class="rail" id="design-rail">${db.designs.filter(d => d.active && (ui.designFilter.cat === 'All' || d.category === ui.designFilter.cat)).map(designCard).join('')}</div>
    <p class="center"><a class="btn btn-ghost" href="${link('designs')}">See all designs</a></p>
  </section>

  <section class="section muse-sec">${sectionHead('Loved right now', t('headMuse'))}
    <div class="muse-marquee" aria-hidden="true"><div class="muse-marquee-track">${(`<span>${esc(t('museMarquee'))}</span>`).repeat(4)}</div></div>
    <div class="muse-rail">${museEntries.map(museCardHTML).join('')}</div>
    <div class="grid">${best.map(productCard).join('')}</div>
  </section>

  <section class="section film-sec film-letterbox">${sectionHead('Film & reels', t('headFilm'), 'Demo film posters — the live store plays short product videos here.')}
    <div class="film-frame">
      <button class="film-main" data-action="film-open">${filmMainHTML()}</button>
      <div class="film-thumbs">${FILMS.map((f, i) => `<button class="film-thumb ${(ui.filmIdx || 0) === i ? 'on' : ''}" data-action="film-thumb" data-i="${i}" aria-label="${esc(t(f.titleKey))}">${imgTag(asset(f.img), t(f.titleKey))}<span>${esc(t(f.titleKey))}</span></button>`).join('')}</div>
    </div>
    <a class="btn btn-maroon film-book-btn" href="${link('book')}">${t('bookVisit')}</a>
    <div class="reels reels-3d">${REELS.map((r, i) => `
      <button class="reel" data-action="reel-open" data-pid="${r.pid}" data-i="${i}" data-t="${esc(t(r.titleKey))}">${imgTag(asset(r.img), t(r.titleKey))}<span class="reel-cap">${esc(t(r.titleKey))}</span></button>`).join('')}
    </div>
  </section>

  <section class="section bridal-sec"><canvas id="dust-canvas" aria-hidden="true"></canvas>${sectionHead('Bridal collection', t('headBridal'), 'Bridal and wedding outfits need a 50% advance. Fitting timeline is shared at booking.')}
    ${bridalFanHTML()}
  </section>

  <section class="section builder-sec" id="builder">${BUILDER_WAVES}${sectionHead('Outfit builder', t('headBuilder'), 'Every choice updates the total instantly — stitching, fabric, visit and delivery.')}
    <div class="builder-grid">
      <div class="builder-img">${bm.empty
        ? `${imgTag(asset('tryon-studio.jpg'), 'Try-on studio', 'arch builder-empty-img')}<div class="builder-overlay builder-empty-note"><b>${esc(t('builderEmpty'))}</b></div>`
        : `${imgTag(asset(b.fabric ? fabricOf(b.fabric).img : 'tryon-studio.jpg'), b.fabric ? 'Chosen fabric' : 'Try-on studio', 'arch')}<div class="builder-tint" style="background:${(COL[b.color] || {}).hex || '#7a2e3a'}"></div><div class="builder-overlay"><b>${esc(b.category || (b.fabric ? t('builderOneMore') : t('builderEmpty')))}</b><span>${[b.fabric, b.color, b.neckline, b.sleeve, b.length].filter(Boolean).map(esc).join(' · ')}</span></div>`}</div>
      <div class="builder-form">
        <label>Outfit type</label><div class="chip-row">${Object.keys(DATA.stitching).map(c => `<button class="chip ${b.category === c ? 'on' : ''}" data-action="build-set" data-k="category" data-v="${c}">${c}</button>`).join('')}</div>
        <label>Fabric</label><div class="swatch-dot-row">${DATA.fabrics.map(f => `<button class="swatch-dot ${b.fabric === f.name ? 'on' : ''}" data-action="build-set" data-k="fabric" data-v="${esc(f.name)}" aria-label="${esc(f.name)} ${f.price ? money(f.price) : '৳0'}" title="${esc(f.name)}">${imgTag(asset(f.img), f.name, 'swatch-dot-img')}<span class="swatch-dot-name">${esc(f.name)}</span><span class="swatch-dot-price">${f.price ? money(f.price) : '৳0'}</span></button>`).join('')}</div>
        <label>Colour</label><div class="swatch-row">${DATA.colors.map(c => `<button class="swatch ${b.color === c.name ? 'on' : ''}" style="background:${c.hex}" data-action="build-set" data-k="color" data-v="${c.name}" aria-label="${c.name}"></button>`).join('')}</div>
        <label>Neckline</label><div class="chip-row">${DATA.necklines.map(x => `<button class="chip ${b.neckline === x.name ? 'on' : ''}" data-action="build-set" data-k="neckline" data-v="${x.name}">${x.name}${x.add ? ` +${money(x.add)}` : ''}</button>`).join('')}</div>
        <label>Sleeve</label><div class="chip-row">${DATA.sleeves.map(x => `<button class="chip ${b.sleeve === x.name ? 'on' : ''}" data-action="build-set" data-k="sleeve" data-v="${x.name}">${x.name}${x.add ? ` ${x.add > 0 ? '+' : ''}${money(x.add)}` : ''}</button>`).join('')}</div>
        <label>Length</label><div class="chip-row">${DATA.lengths.map(x => `<button class="chip ${b.length === x.name ? 'on' : ''}" data-action="build-set" data-k="length" data-v="${x.name}">${x.name}${x.add ? ` +${money(x.add)}` : ''}</button>`).join('')}</div>
        <div class="builder-sum">
          ${b.category ? `<div><span>Stitching (${esc(b.category)})</span><b>${money(bm.stitching)}</b></div>` : ''}
          ${b.fabric ? `<div><span>Fabric (${esc(b.fabric)})</span><b>${money(bm.fabric)}</b></div>` : ''}
          ${bm.adj ? `<div><span>Style choices</span><b>${money(bm.adj)}</b></div>` : ''}
          ${!bm.empty ? `<div><span>Home visit</span><b>${money(bm.visit)}</b></div><div><span>Delivery (inside Dhaka)</span><b>${money(bm.delivery)}</b></div>` : ''}
          <p class="builder-fabric-name">${b.fabric ? `${esc(b.fabric)} · ${money(fabricOf(b.fabric).price)}` : esc(t('builderEmpty'))}</p>
          <div class="builder-price"><span>Total</span><b id="builder-total" class="odo" data-v="${bm.total}">${money(bm.total)}</b></div>
          <div class="thread-line"><div class="thread-fill builder-thread" data-w="${(chosenCount / 2) * 100}" style="width:${(chosenCount / 2) * 100}%"></div></div>
          ${bm.bridal ? `<div class="advance-note">Bridal advance (50%): <b>${money(bm.advance)}</b> · Due on delivery: <b>${money(bm.due)}</b></div>` : (!bm.empty ? `<div class="advance-note">Pay on delivery, or start with a ৳500 booking advance.</div>` : '')}
          <p class="price-note">${bm.empty ? esc(t('builderEmpty')) : (chosenCount >= 2 ? 'Your outfit is ready to book.' : esc(t('builderOneMore')))}</p>
          <button class="btn btn-maroon btn-block" data-action="builder-book">Book this outfit</button>
        </div>
      </div>
    </div>
  </section>

  <section class="section">${sectionHead('Open prices', t('headPrices'), 'No surprises at the last step — the same numbers appear in booking.')}
    <div class="price-tables">
      <div class="price-box reveal"><h3>Stitching</h3>${Object.entries(DATA.stitching).map(([k, v]) => `<div><span>${k}</span><b>from ${money(v)}</b></div>`).join('')}<div><span>Home measurement visit</span><b>${money(200)}</b></div><div><span>Custom Fit on ready items</span><b>+${money(DATA.customFitFee)}</b></div></div>
      <div class="price-box reveal"><h3>Fabric (full outfit)</h3>${DATA.fabrics.map(f => `<div><span>${esc(f.name)}</span><b>${f.price ? money(f.price) : 'Free'}</b></div>`).join('')}</div>
      <div class="price-box reveal"><h3>Delivery</h3><div><span>Inside Dhaka</span><b>${money(DATA.delivery.inside)}</b></div><div><span>Outside Dhaka</span><b>${money(DATA.delivery.outside)}</b></div><div><span>Orders ${money(DATA.delivery.freeAbove)}+</span><b>Free (Dhaka)</b></div><div><span>Ready pieces</span><b>2–4 days</b></div><div><span>Made to order</span><b>7–14 days</b></div></div>
    </div>
  </section>

  <section class="section">${sectionHead('Customer words', t('headReviews'), 'These are demo reviews for this prototype. The live store shows verified customer reviews.')}
    <div class="grid reviews-grid">${pubReviews.map(rv => { const p = productOf(rv.productId); return `<article class="card review-card reveal"><div class="stars">${stars(rv.rating)}</div><p>“${esc(rv.text)}”</p><small>${esc(rv.name)} · on <a href="${link('product/' + rv.productId)}">${esc(p ? p.name : '')}</a> · Demo review</small></article>`; }).join('')}</div>
  </section>

  <section class="section outlet-sec"><div class="outlet-grid">
    <div class="reveal">${imgTag(asset('outlet.jpg'), 'Dola Fashion outlet', 'arch')}</div>
    <div class="reveal">${sectionHead('Visit us', t('headOutlet'))}
      <p>Touch the fabrics, try ready-to-wear and be measured in store. Ask the mall information desk for the Dola Fashion outlet — our shop number and floor will be published here once confirmed.</p>
      <p><b>${DATA.outlet.place}</b><br>${DATA.outlet.hours}</p>
      <div class="card-actions"><a class="btn btn-maroon" href="${DATA.outlet.maps}" target="_blank" rel="noopener noreferrer">Get directions</a><a class="btn btn-ghost" href="${DATA.tel}">Call us</a><a class="btn btn-ghost" href="${link('outlet')}">Outlet details</a></div>
    </div></div>
  </section>

  <section class="section">${sectionHead('From the journal', t('headJournal'))}
    <div class="grid">${DATA.posts.map(postCard).join('')}</div>
  </section>
  ${recentRowHTML()}
  <section class="section">${sectionHead('Popular right now', t('headPopular'))}
    <div class="grid">${popular.map(productCard).join('')}</div>
  </section>`);
}
function postCard(p) {
  const words = p.body.join(' ').split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 180));
  return `<article class="card reveal"><a class="card-img" href="${link('blog/' + p.slug)}">${imgTag(asset(p.img), p.title)}</a>
    <div class="card-body"><small class="card-cat">${esc(p.tag)} · ${p.date} · ${mins} min read · Dola Fashion Team</small>
    <h3><a href="${link('blog/' + p.slug)}">${esc(p.title)}</a></h3><p>${esc(p.body[0].slice(0, 110))}…</p>
    <a class="btn btn-ghost" href="${link('blog/' + p.slug)}">Read</a></div></article>`;
}

/* ============ SHOP / PRODUCT / DESIGNS (শপ ও পণ্য) ============ */
function shopView() {
  const s = ui.shop;
  let list = db.products.filter(p => p.active);
  if (s.cat !== 'All') list = list.filter(p => p.category === s.cat);
  if (s.q) list = list.filter(p => (p.name + ' ' + p.fabric + ' ' + p.category + ' ' + p.collection).toLowerCase().includes(s.q.toLowerCase()));
  if (s.size) list = list.filter(p => (p.stock[s.size] || 0) > 0);
  if (s.color) list = list.filter(p => p.colors.some(c => c.name === s.color));
  if (s.fabric) list = list.filter(p => p.fabric.toLowerCase().includes(s.fabric.toLowerCase()));
  if (s.inStock) list = list.filter(p => Object.values(p.stock).some(v => v > 0));
  list = list.filter(p => salePrice(p) <= s.max);
  if (s.sort === 'low') list.sort((a, b) => salePrice(a) - salePrice(b));
  else if (s.sort === 'high') list.sort((a, b) => salePrice(b) - salePrice(a));
  else if (s.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (s.sort === 'rating') list.sort((a, b) => ratingOf(b.id).avg - ratingOf(a.id).avg);
  const fabrics = [...new Set(db.products.map(p => p.fabric))];
  return layout('shop', `
  ${sectionHead('Shop', 'Ready & made-to-order <em>pieces</em>', 'Every card says whether a piece is ready stock or made to order, and how long it takes.')}
  <div class="shop-layout">
    <aside class="filters">
      <button class="btn btn-ghost filter-toggle" data-action="filters-toggle">Filters & search</button>
      <div class="filter-body" id="filter-body">
        <label>Search</label><input type="search" value="${esc(s.q)}" data-input="shop-q" placeholder="Search name or fabric">
        <label>Category</label><div class="chip-col">${['All', ...db.categories.filter(c => c.active).map(c => c.name)].map(c => `<button class="chip ${s.cat === c ? 'on' : ''}" data-action="shop-cat" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>
        <label>Size in stock</label><div class="chip-row">${DATA.sizes.map(z => `<button class="chip ${s.size === z ? 'on' : ''}" data-action="shop-size" data-v="${z}">${z}</button>`).join('')}</div>
        <label>Colour</label><div class="swatch-row">${DATA.colors.map(c => `<button class="swatch ${s.color === c.name ? 'on' : ''}" style="background:${c.hex}" data-action="shop-color" data-v="${c.name}" aria-label="${c.name}"></button>`).join('')}</div>
        <label>Fabric</label><select data-change="shop-fabric"><option value="">All fabrics</option>${fabrics.map(f => `<option ${s.fabric === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}</select>
        <label>Max price: <b>${money(s.max)}</b></label><input type="range" min="450" max="15000" step="50" value="${s.max}" data-input="shop-max">
        <label class="check"><input type="checkbox" data-change="shop-stock" ${s.inStock ? 'checked' : ''}> In stock only</label>
        <label>Sort</label><select data-change="shop-sort">${[['featured', 'Featured'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['name', 'Name'], ['rating', 'Rating']].map(([v, l]) => `<option value="${v}" ${s.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
        <button class="btn btn-ghost" data-action="shop-clear">Clear filters</button>
      </div>
    </aside>
    <div class="shop-main">
      <p class="result-count">${list.length} product${list.length === 1 ? '' : 's'}</p>
      ${list.length ? `<div class="grid">${list.map(productCard).join('')}</div>` : '<p class="empty">No products match these filters. <button class="link-btn" data-action="shop-clear">Clear filters</button></p>'}
    </div>
  </div>`);
}
function sizeGuideHTML() {
  return `<div class="modal-pad"><h3>Size guide</h3>
  <p>Body measurements (inches) and the garment measurements we cut to. Between sizes? Choose Custom Fit and we tailor to your saved measurements.</p>
  <div class="table-wrap"><table><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Garment bust</th><th>Garment waist</th><th>Garment hip</th></tr></thead>
  <tbody>${DATA.sizeGuide.map(g => `<tr><td><b>${g.size}</b></td><td>${g.bust}</td><td>${g.waist}</td><td>${g.hip}</td><td>${g.gbust}</td><td>${g.gwaist}</td><td>${g.ghip}</td></tr>`).join('')}</tbody></table></div>
  <h4>How to measure</h4><ul class="plain-list"><li><b>Bust:</b> around the fullest part, tape level.</li><li><b>Waist:</b> around the natural waist, one finger loose.</li><li><b>Hip:</b> around the fullest part of the hips.</li><li><b>Sleeve:</b> shoulder point to wrist with arm slightly bent.</li></ul>
  <p class="price-note">Fit note: slim fit adds about 2″ ease, regular 3–4″, loose 5″+. Demo model wears size M.</p>
  <button class="btn btn-maroon" data-action="modal-close">Close</button></div>`;
}
function productViewsFor(p) {
  const flat = p.kind === 'kurti' ? 'flat-kurti.jpg' : p.kind === 'gown' || p.kind === 'dress' ? 'flat-gown.jpg' : 'flat-three-piece.jpg';
  const detail = /jamdani/i.test(p.fabric) ? 'detail-jamdani.jpg' : /embroider|chikan/i.test(p.fabric + p.pattern) ? 'detail-embroidery.jpg' : 'detail-buttons.jpg';
  const life = p.collection === 'Eid' || p.collection === 'Premium' ? 'life-eid.jpg' : p.collection === 'Office' ? 'life-office.jpg' : p.kind === 'gown' ? 'life-bridal-fitting.jpg' : 'life-office.jpg';
  const fabImg = fabricOf(/jacquard/i.test(p.fabric) ? 'Silk Jacquard' : /jamdani/i.test(p.fabric) ? 'Jamdani' : /georgette/i.test(p.fabric) ? 'Georgette' : /organza/i.test(p.fabric) ? 'Organza' : /katan/i.test(p.fabric) ? 'Katan' : 'Cotton Lawn').img;
  return [
    ['front', prodImg(p), 'Front'], ['back', asset('hero-model.jpg'), 'Back'], ['side', asset('hero-model.jpg'), 'Side'],
    ['fabric', asset(fabImg), 'Fabric close-up'], ['flat', asset(flat), 'Flat lay'], ['detail', asset(detail), 'Detail'], ['life', asset(life), 'Lifestyle'],
  ];
}
function productView(id) {
  const p = productOf(id);
  if (!p || !p.active) return notFoundView();
  const r = ratingOf(id);
  const sel = { color: p.colors[0].name, size: '', qty: 1, view: 'front', estArea: 'inside' };
  window.__prodSel = sel;
  const views = productViewsFor(p);
  const related = db.products.filter(x => x.active && x.id !== id && x.category === p.category).slice(0, 3);
  const d = deliveryLabel(p);
  const est = deliveryEstimate(sel.estArea, d.made);
  const qas = qaForProduct(p);
  const fab = fabricOf(/jacquard/i.test(p.fabric) ? 'Silk Jacquard' : /jamdani/i.test(p.fabric) ? 'Jamdani' : 'Cotton Lawn');
  const outSizes = DATA.sizes.filter(z => p.stock[z] === 0);
  return layout('shop', `
  <p class="crumbs"><a href="${link('shop')}">Shop</a> / ${esc(p.category)} / ${esc(p.name)}</p>
  ${trustStripHTML()}
  <div class="product-grid">
    <div class="gallery">
      <div class="gallery-main magnifier" id="gallery-main" data-views="${views.map(v => v[0]).join(',')}">${imgTag(views[0][1], p.name + ' front', '', { eager: true })}<button class="zoom-btn" data-action="zoom" data-src="${views[0][1]}">Zoom</button></div>
      <div class="gallery-thumbs">${views.map(([v, src, l]) => `<button class="thumb ${v === 'front' ? 'on' : ''}" data-action="gal-view" data-v="${v}" data-src="${src}"><img src="${src}" alt="${l}" loading="lazy"><span>${l}</span></button>`).join('')}
      <button class="thumb video-thumb" data-action="film-open"><span class="play-btn small">▶</span><span>Demo film</span></button></div>
      <p class="price-note">Demo imagery — 7 views (front, back, side, fabric, flat, detail, lifestyle). Drag the main photo sideways to rotate views; hover to magnify on desktop.</p>
      <p class="price-note">Model 5'6" · wears size M (demo)</p>
    </div>
    <div class="product-info">
      <small class="card-cat">${esc(p.category)} · ${esc(p.collection)} · SKU ${esc(p.sku)}</small>
      <h1>${esc(p.name)}</h1>${ui.lang === 'bn' ? `<small class="card-cat">${esc(catBn(p.category))}</small>` : ''}
      ${r.count ? `<div class="card-rating"><span class="stars">${stars(r.avg)}</span> ${r.avg.toFixed(1)} (${r.count} review${r.count > 1 ? 's' : ''})</div>` : '<div class="card-rating">No reviews yet</div>'}
      <div class="product-price">${priceHTML(p)}</div>
      <span class="stock-badge ${d.made ? 'made' : 'ready'}">${d.text}</span>
      <span class="fit-badge">${esc(p.fitNote || 'True to size')}</span>
      <p>${esc(p.description)}</p>
      <label>Colour: <b id="p-color-name">${esc(sel.color)}</b></label>
      <div class="swatch-row">${p.colors.map(c => `<button class="swatch ${c.name === sel.color ? 'on' : ''}" style="background:${c.hex}" data-action="p-color" data-v="${c.name}" aria-label="${c.name}"></button>`).join('')}</div>
      <label>Size <button class="link-btn" data-action="size-guide">Size guide</button> <button class="link-btn" data-action="size-reco" data-id="${p.id}">${t('sizeReco')}</button></label>
      <div class="chip-row" id="p-sizes">${DATA.sizes.map(z => `<button class="chip" data-action="p-size" data-v="${z}" ${p.stock[z] === 0 ? 'disabled' : ''}>${z}${p.stock[z] === 0 ? ' · out' : p.stock[z] <= 3 ? ` · Only ${p.stock[z]} left` : ''}</button>`).join('')}
      <button class="chip custom-chip" data-action="p-size" data-v="Custom Fit">Custom Fit +${money(DATA.customFitFee)}</button></div>
      <small class="field-err" id="p-size-err"></small>
      <p class="price-note" id="p-fit-note">Fit: ${esc(p.fitNote || 'True to size')}. Custom Fit adds ${money(DATA.customFitFee)} and is made to your measurements in 7–14 working days.</p>
      ${outSizes.length ? `<form class="stock-alert-form" data-form="stock-alert" data-id="${p.id}"><h4>Back in stock alert</h4><label>Size</label><select name="size">${outSizes.map(z => `<option>${z}</option>`).join('')}</select><label>Phone *</label><input name="phone" inputmode="tel" placeholder="01XXXXXXXXX"><small class="field-err" data-err="phone"></small><button class="btn btn-ghost" type="submit">Notify me (demo)</button></form>` : ''}
      <label>Quantity</label>
      <span class="qty big"><button data-action="p-qty" data-d="-1">−</button><b id="p-qty">1</b><button data-action="p-qty" data-d="1">+</button></span>
      <div class="product-actions">
        <button class="btn btn-maroon btn-lg" id="add-btn" data-action="p-add" data-id="${p.id}">${t('addBag')}</button>
        <button class="btn btn-gold btn-lg" data-action="p-buy" data-id="${p.id}">${t('buyNow')}</button>
        <button class="btn btn-ghost" data-action="wish" data-id="${p.id}">${ui.wishlist.includes(p.id) ? '♥ Saved' : '♡ Wishlist'}</button>
        <button class="btn btn-ghost" data-action="tryon-open" data-kind="product" data-id="${p.id}">${t('tryOn')}</button>
        <a class="btn btn-ghost" href="${DATA.wa}?text=${encodeURIComponent('Hello Dola Fashion, I have a question about ' + p.name)}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
      </div>
      <div class="delivery-est"><label>Delivery estimate</label><select data-change="est-area"><option value="inside">Inside Dhaka</option><option value="outside">Outside Dhaka</option></select><p class="price-note" id="est-out">${esc(est.text)}</p></div>
      ${bundleBoxHTML(p)}
      <div class="accordions">
        <details open><summary>Delivery & fitting</summary><p>${d.made ? 'Made to order in 7–14 working days after design approval.' : 'Ready stock: dispatched in 2–4 working days.'} Inside Dhaka ${money(DATA.delivery.inside)} (free on orders ${money(DATA.delivery.freeAbove)}+), outside Dhaka ${money(DATA.delivery.outside)}. Custom Fit pieces take 7–14 working days.</p></details>
        <details><summary>Fabric & care</summary><p>${esc(p.fabric)}. ${esc(p.care)}</p><p class="price-note">${esc(fab.composition || '')} · ${esc(fab.weight || '')} · ${esc(fab.width || '')}</p></details>
        <details><summary>Returns & alteration</summary><p>Ready items: exchange within 3 days, unused with tags. Custom Fit: free fit alteration within 7 days. Damaged or wrong items are picked up free. <a href="${link('returns')}">Full policy</a></p></details>
      </div>
    </div>
  </div>
  <section class="section"><h2>${t('reviews')} ${r.count ? `(${r.count})` : ''}</h2>
    <p class="price-note">Demo reviews for this prototype. The live store shows verified customer reviews only.</p>
    ${r.list.length ? r.list.map(rv => `<article class="review-row"><div class="stars">${stars(rv.rating)}</div><p>“${esc(rv.text)}”</p>${rv.photo ? `<img class="review-photo" src="${rv.photo}" alt="Customer review photo (demo)">` : ''}<small>${esc(rv.name)} · ${rv.date}${rv.size ? ` · Size ${esc(rv.size)}` : ''}${rv.fitTag ? ` · ${esc(rv.fitTag)}` : ''} · Demo review</small>${rv.reply ? `<p class="review-reply"><b>Dola Fashion:</b> ${esc(rv.reply)}</p>` : ''}</article>`).join('') : '<p>No reviews yet for this piece.</p>'}
    <form class="review-form" data-form="review" data-id="${p.id}"><h3>${t('writeReview')}</h3>
      <label>Your name *</label><input name="name"><small class="field-err" data-err="name"></small>
      <label>Rating *</label><select name="rating"><option value="">Choose</option><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select><small class="field-err" data-err="rating"></small>
      <label>Size bought</label><select name="size"><option value="">—</option>${[...DATA.sizes, 'Custom Fit'].map(z => `<option>${z}</option>`).join('')}</select>
      <label>Fit</label><select name="fitTag"><option value="">—</option><option>Runs small</option><option>True to size</option><option>Runs large</option></select>
      <label>Photo (optional, JPG/PNG/WebP ≤ 8 MB)</label><input type="file" name="photo" accept="image/jpeg,image/png,image/webp" data-change="review-photo"><small class="field-err" data-err="photo"></small>
      <label>Review *</label><textarea name="text" rows="3"></textarea><small class="field-err" data-err="text"></small>
      <button class="btn btn-maroon" type="submit">Submit review</button><p class="price-note">Reviews and photos are checked before publishing.</p></form>
  </section>
  <section class="section"><h2>${t('questions')}</h2>
    ${qas.length ? qas.map(q => `<div class="qa-item"><p><b>Q:</b> ${esc(q.question)} <small>— ${esc(q.name)} · Demo Q&amp;A</small></p><p><b>A:</b> ${esc(q.answer)}</p></div>`).join('') : '<p>No questions yet. Ask the first one.</p>'}
    <form class="qa-form" data-form="qa-ask" data-id="${p.id}"><h3>${t('askQ')}</h3>
      <label>Your name *</label><input name="name"><small class="field-err" data-err="name"></small>
      <label>Question *</label><textarea name="question" rows="2"></textarea><small class="field-err" data-err="question"></small>
      <button class="btn btn-maroon" type="submit">Ask (demo)</button><p class="price-note">Questions are answered by our team before publishing.</p></form>
  </section>
  ${recentRowHTML()}
  ${related.length ? `<section class="section"><h2>You may also like</h2><div class="grid">${related.map(productCard).join('')}</div></section>` : ''}
  <div class="sticky-add"><div><b>${esc(p.name)}</b><span>${money(salePrice(p))}</span></div><button class="btn btn-maroon" data-action="p-add" data-id="${p.id}">${t('addBag')}</button></div>`);
}
function tryOnHTML(kind, id) {
  const isDesign = kind === 'design';
  const item = isDesign ? designOf(id) : productOf(id);
  const img = isDesign ? designImg(item) : prodImg(item);
  const price = isDesign ? outfitMath({ designId: item.id, fabric: item.fabric, neckline: 'Round', sleeve: 'Three-quarter', length: 'Knee length' }).outfit : salePrice(item);
  return `<div class="modal-pad quick"><button class="icon-btn close-x" data-action="modal-close">✕</button>
  <h3>${t('tryOn')}</h3>
  <p class="price-note">Demo preview only — this does not fit the outfit onto your photo. Your photo stays on your device and is never uploaded in this demo.</p>
  <label>Your photo (stays on device)</label><input type="file" accept="image/jpeg,image/png,image/webp" data-change="tryon-photo"><small class="field-err" data-err="tryon"></small>
  <div class="quick-grid"><div id="tryon-photo-out">${imgTag(asset('tryon-studio.jpg'), 'Try-on studio demo')}</div>
  <div>${imgTag(img, item.name)}<h4>${esc(item.name)}</h4><p class="price">${money(price)}</p>
  <div class="card-actions">${isDesign ? `<button class="btn btn-maroon" data-action="design-order" data-id="${item.id}">Book this design</button>` : `<a class="btn btn-maroon" href="${link('book')}">Book measurement</a><a class="btn btn-ghost" href="${link('product/' + item.id)}">View product</a>`}</div></div></div></div>`;
}
function sizeRecoHTML(p) {
  return `<div class="modal-pad"><button class="icon-btn close-x" data-action="modal-close">✕</button><h3>${t('sizeReco')}</h3>
  <p>Demo size guidance for <b>${esc(p.name)}</b> (${esc(p.fitNote || 'True to size')}). Between sizes? Custom Fit is tailored to your measurements.</p>
  <form data-form="size-reco" data-id="${p.id}">
    <label>Height (cm) *</label><input name="height" type="number" min="120" max="210" inputmode="numeric"><small class="field-err" data-err="height"></small>
    <label>Weight (kg) *</label><input name="weight" type="number" min="30" max="180" inputmode="numeric"><small class="field-err" data-err="weight"></small>
    <label>Usual size</label><select name="usual"><option value="">—</option>${DATA.sizes.map(z => `<option>${z}</option>`).join('')}</select>
    <button class="btn btn-maroon" type="submit">Recommend my size</button>
    <div id="reco-out"></div></form></div>`;
}

function designsView() {
  const f = ui.designFilter;
  let list = db.designs.filter(d => d.active);
  if (f.cat !== 'All') list = list.filter(d => d.category === f.cat);
  if (f.style !== 'All') list = list.filter(d => d.style === f.style);
  if (f.occasion !== 'All') list = list.filter(d => d.occasion === f.occasion);
  if (f.fabric !== 'All') list = list.filter(d => d.fabric === f.fabric);
  const styles = [...new Set(db.designs.map(d => d.style))], occs = [...new Set(db.designs.map(d => d.occasion))], fabs = [...new Set(db.designs.map(d => d.fabric))];
  return layout('designs', `
  ${sectionHead('Design gallery', 'Designs to <em>make yours</em>', 'Every card shows the full from-price: stitching + fabric + design. The booking total always matches.')}
  <div class="filter-bar">
    <div class="chip-row">${['All', 'Three Piece', 'Kurti', 'Dress', 'Bridal', 'Other Custom Outfit'].map(c => `<button class="chip ${f.cat === c ? 'on' : ''}" data-action="d-filter" data-k="cat" data-v="${c}">${c}</button>`).join('')}</div>
    <div class="filter-selects">
      <select data-change="d-filter-sel" data-k="style"><option value="All">All styles</option>${styles.map(s => `<option ${f.style === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
      <select data-change="d-filter-sel" data-k="occasion"><option value="All">All occasions</option>${occs.map(s => `<option ${f.occasion === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
      <select data-change="d-filter-sel" data-k="fabric"><option value="All">All fabrics</option>${fabs.map(s => `<option ${f.fabric === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
    </div>
  </div>
  <p class="result-count">${list.length} design${list.length === 1 ? '' : 's'}</p>
  ${list.length ? `<div class="grid">${list.map(designCard).join('')}</div>` : '<p class="empty">No designs match. Try clearing a filter.</p>'}
  <section class="section center"><h3>Have your own design in mind?</h3><p>Book a measurement and upload a reference photo, or describe your idea — our team will confirm the price before cutting.</p><a class="btn btn-maroon" href="${link('book')}">Book measurement</a></section>`);
}
function customView() {
  return layout('custom-dressmaking', `
  ${sectionHead('Custom dressmaking', 'Stitched for <em>your</em> measurements', 'Choose a design and fabric, or bring your own. Female measurement staff visit your home in eight Dhaka areas.')}
  <div class="story-row reveal"><div class="story-img">${imgTag(asset('home-measurement.jpg'), 'Home measurement')}</div>
  <div class="story-txt"><h3>How it works</h3><ol class="steps-list"><li><b>Book a visit</b> — home (৳200), existing measurement (free), or outlet (free).</li><li><b>Be measured</b> — a verified female specialist records 26 measurement points.</li><li><b>Approve the design</b> — see the fit preview and confirm before cutting.</li><li><b>Receive your outfit</b> — 8 tracked stages, delivered to your door.</li></ol>
  <a class="btn btn-maroon" href="${link('book')}">Book measurement</a></div></div>
  <section class="section"><h2>Stitching prices</h2><div class="price-tables">
    <div class="price-box reveal"><h3>Stitching (from)</h3>${Object.entries(DATA.stitching).map(([k, v]) => `<div><span>${k}</span><b>${money(v)}</b></div>`).join('')}<p class="price-note">Bridal stitching is included in bridal design prices (from ৳9,500 with Katan). Final price depends on design and fabric — always shown itemised before you confirm.</p></div>
    <div class="price-box reveal"><h3>Fabric (full outfit)</h3>${DATA.fabrics.map(f => `<div><span>${esc(f.name)}</span><b>${f.price ? money(f.price) : 'Free'}</b></div>`).join('')}</div>
    <div class="price-box reveal"><h3>Home visit areas (8)</h3>${DATA.homeZones.map(z => `<div><span>${z}</span><b>Visit ৳200</b></div>`).join('')}<p class="price-note">Outside these areas? Book an outlet measurement at Jamuna Future Park — ready items deliver anywhere in Bangladesh.</p></div>
  </div></section>
  <section class="section"><h2>Alterations</h2><div class="price-tables"><div class="price-box reveal">
    <div><span>Fit alteration (custom orders, within 7 days)</span><b>Free</b></div>
    <div><span>Hem shortening</span><b>৳200</b></div><div><span>Sleeve shortening</span><b>৳150</b></div>
    <div><span>Waist adjustment</span><b>৳250</b></div><div><span>Zipper replacement</span><b>৳200</b></div>
    <p class="price-note">Demo alteration price list for this prototype.</p></div></div></section>
  ${fabricQuizHTML()}
  <section class="section"><h2>Questions</h2>${DATA.faqs.slice(0, 6).map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>`);
}
function infoView(key) {
  const pg = DATA.pages[key];
  if (!pg) return notFoundView();
  const team = key === 'about' ? `<section class="section"><h2>Our demo team</h2><div class="grid">${db.staff.filter(s => ['Measurement', 'Tailor', 'QC'].includes(s.job)).map(s => `<article class="card reveal"><div class="card-body"><h3>${esc(s.name)}</h3><p>${esc(s.job)}${s.verifiedFemale ? ' · Verified female staff' : ''}</p><div class="card-rating"><span class="stars">${stars(s.rating)}</span> ${s.rating}</div>${s.zones.length ? `<small>Areas: ${s.zones.join(', ')}</small>` : ''}</div></article>`).join('')}</div></section>` : '';
  return layout(key, `${sectionHead('Dola Fashion', esc(pg.title))}<p class="lead">${esc(pg.intro)}</p>
  ${pg.sections.map(([t, b]) => `<section class="info-sec reveal"><h3>${esc(t)}</h3><p>${esc(b)}</p></section>`).join('')}${team}`);
}
function outletView() {
  return layout('outlet', `
  ${sectionHead('Outlet', 'Jamuna <em>Future Park</em>')}
  <div class="outlet-grid"><div class="reveal">${imgTag(asset('outlet.jpg'), 'Dola Fashion outlet', 'arch')}</div>
  <div class="reveal"><h3>${DATA.outlet.name}</h3><p><b>${DATA.outlet.place}</b></p><p>${DATA.outlet.hours}</p>
  <p>Our shop number and floor will be published here once confirmed — please ask the mall information desk for Dola Fashion, or call us and we will guide you.</p>
  <p>Outlet measurement is free. Home measurement covers: ${DATA.homeZones.join(', ')}.</p>
  <div class="card-actions"><a class="btn btn-maroon" href="${DATA.outlet.maps}" target="_blank" rel="noopener noreferrer">Get directions</a><a class="btn btn-ghost" href="${DATA.tel}">Call ${DATA.phone}</a><a class="btn btn-ghost" href="${DATA.wa}" target="_blank" rel="noopener noreferrer">WhatsApp</a><a class="btn btn-ghost" href="${link('book')}">Book outlet measurement</a></div>
  </div></div>`);
}
function blogView() {
  return layout('blog', `${sectionHead('Journal', 'Care, fit & <em>occasion</em> guides')}<div class="grid">${DATA.posts.map(postCard).join('')}</div>`);
}
function postView(slug) {
  const p = DATA.posts.find(x => x.slug === slug);
  if (!p) return notFoundView();
  const words = p.body.join(' ').split(/\s+/).length;
  return layout('blog', `<p class="crumbs"><a href="${link('blog')}">Journal</a> / ${esc(p.title)}</p>
  <article class="post"><span class="sec-label">${esc(p.tag)}</span><h1>${esc(p.title)}</h1>
  <p class="post-meta">Dola Fashion Team · ${p.date} · ${Math.max(1, Math.round(words / 180))} min read</p>
  ${imgTag(asset(p.img), p.title, 'post-img')}${p.body.map(b => `<p>${esc(b)}</p>`).join('')}
  <p><a class="btn btn-maroon" href="${link('book')}">Book a measurement</a></p></article>`);
}
function contactView() {
  return layout('contact', `${sectionHead('Contact', 'Talk to <em>us</em>')}
  <div class="contact-grid">
    <div class="reveal"><h3>Reach us</h3>
      <p><a href="${DATA.tel}">Call ${DATA.phone}</a></p>
      <p><a href="${DATA.wa}" target="_blank" rel="noopener noreferrer">WhatsApp ${DATA.phone}</a></p>
      <p><a href="${DATA.instagram}" target="_blank" rel="noopener noreferrer">Instagram @dolafashion.bd</a></p>
      <p>${DATA.outlet.place}<br>${DATA.outlet.hours}</p>
      <p class="price-note">Demo contact page — messages are stored as demo leads in this prototype.</p></div>
    <form class="contact-form reveal" data-form="contact">
      <label>Your name *</label><input name="name"><small class="field-err" data-err="name"></small>
      <label>Phone *</label><input name="phone" inputmode="tel"><small class="field-err" data-err="phone"></small>
      <label>Email</label><input name="email" type="email"><small class="field-err" data-err="email"></small>
      <label>Message *</label><textarea name="message" rows="4"></textarea><small class="field-err" data-err="message"></small>
      <button class="btn btn-maroon" type="submit">Send message</button>
    </form>
  </div>`);
}
function faqView() {
  return layout('faq', `${sectionHead('FAQ', 'Questions, <em>answered</em>')}${DATA.faqs.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
  <p class="center">Still unsure? <a href="${DATA.wa}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a> or <a href="${DATA.tel}">call us</a>.</p>`);
}
function trackView() {
  const res = ui.trackResult;
  return layout('track', `${sectionHead('Track order', 'Follow your <em>outfit</em>', 'Custom orders move through 8 stages; ready orders through 5.')}
  <form class="track-form" data-form="track">
    <label>Order number *</label><input name="orderId" placeholder="DL-ORD-6001"><small class="field-err" data-err="orderId"></small>
    <label>Phone number *</label><input name="phone" inputmode="tel" placeholder="01700010000"><small class="field-err" data-err="phone"></small>
    <button class="btn btn-maroon" type="submit">Track</button>
    <p class="price-note">Demo hint: try order DL-ORD-6001 with phone 01700010000 (demo customer).</p>
  </form>
  <div id="track-out">${res ? trackResultHTML(res) : ''}</div>
  ${isCustomer() ? `<section class="section"><h3>Your orders</h3>${db.orders.filter(o => o.customerId === 'C-1001').slice(-5).reverse().map(o => `<div class="order-row"><span><b>${o.id}</b> · ${esc(o.items[0]?.name || '')}</span><span class="status-chip">${esc(o.status)}</span><button class="btn btn-ghost" data-action="track-own" data-id="${o.id}">Track</button></div>`).join('')}</section>` : ''}`);
}
function trackResultHTML(o) {
  const { flow, i } = trackStageIndex(o);
  const eta = o.status === 'Delivered' ? 'Delivered' : 'Estimated delivery: ' + addDays(o.type === 'custom' ? 6 : 2, new Date(o.date));
  return `<div class="track-card"><h3>${o.id}</h3><p>${esc(o.items.map(x => x.name).join(', '))} · ${money(o.total)} · ${esc(o.method)}</p>
  <div class="track-line">${flow.map((s, k) => `<div class="track-step ${k <= i ? 'done' : ''}"><span class="track-dot">${k <= i ? '✓' : k + 1}</span><small>${s}</small></div>`).join('')}</div>
  <p class="price-note">Swipe sideways to see all stages. ${eta}. Demo tracking data.</p></div>`;
}
function wishlistView() {
  const list = ui.wishlist.map(productOf).filter(Boolean);
  return layout('wishlist', `${sectionHead('Wishlist', 'Saved <em>pieces</em>')}${list.length ? `<p><button class="btn btn-gold" data-action="wish-share">Share wishlist</button></p><div class="grid">${list.map(productCard).join('')}</div>` : '<p class="empty">Your wishlist is empty. <a href="' + link('shop') + '">Browse the shop</a></p>'}`);
}
function bagView() {
  const m = bagMath(ui.checkoutArea, ui.coupon);
  return layout('bag', `${sectionHead('Bag', 'Your <em>bag</em>')}
  ${ui.bag.length === 0 ? '<p class="empty">Your bag is empty. <a href="' + link('shop') + '">Browse the shop</a></p>' : `
  <div class="bag-page">${ui.bag.map((l, i) => { const p = productOf(l.pid); return `<div class="bag-line"><img src="${prodImg(p)}" alt="${esc(p.name)}"><div class="bag-info"><strong>${esc(p.name)}</strong><small>${esc(l.color)} · ${deliveryLabel(p, l.size).text}</small><div class="bag-controls"><select data-change="bag-size" data-i="${i}">${[...DATA.sizes, 'Custom Fit'].map(s => `<option ${s === l.size ? 'selected' : ''}>${s}</option>`).join('')}</select><span class="qty"><button data-action="bag-qty" data-i="${i}" data-d="-1">−</button><b>${l.qty}</b><button data-action="bag-qty" data-i="${i}" data-d="1">+</button></span><button class="link-btn" data-action="bag-remove" data-i="${i}">Remove</button></div></div><div class="bag-price">${money(bagLinePrice(l) * l.qty)}</div></div>`; }).join('')}
  <div class="bag-sum"><div><span>Subtotal</span><b>${money(m.subtotal)}</b></div>${m.discount ? `<div><span>Coupon</span><b>−${money(m.discount)}</b></div>` : ''}${m.bundleDiscount ? `<div><span>Bundle (−5%)</span><b>−${money(m.bundleDiscount)}</b></div>` : ''}<div><span>Delivery (inside Dhaka)</span><b>${m.delivery === 0 ? 'Free' : money(m.delivery)}</b></div><div class="total"><span>Total</span><b>${money(m.total)}</b></div>
  <a class="btn btn-maroon btn-block" href="${link('checkout')}">Checkout</a></div></div>`}`);
}
function notFoundView() {
  return layout('404', `<div class="notfound"><span class="sec-label">404</span><h1>This page could not be found</h1>
  <p>The page you are looking for may have moved. Try the shop, designs, or book a measurement instead.</p>
  <div class="card-actions center"><a class="btn btn-maroon" href="${link('')}">Home</a><a class="btn btn-ghost" href="${link('shop')}">Shop</a><a class="btn btn-ghost" href="${link('designs')}">Designs</a></div></div>`);
}
function quickViewHTML(p) {
  const r = ratingOf(p.id);
  return `<div class="modal-pad quick">
    <button class="icon-btn close-x" data-action="modal-close">✕</button>
    <div class="quick-grid"><div>${imgTag(prodImg(p), p.name)}</div>
    <div><small class="card-cat">${esc(p.category)} · ${esc(p.collection)}</small><h3>${esc(p.name)}</h3>
    ${r.count ? `<div class="card-rating"><span class="stars">${stars(r.avg)}</span> ${r.avg.toFixed(1)} (${r.count})</div>` : ''}
    <div class="product-price">${priceHTML(p)}</div>
    <span class="stock-badge ${deliveryLabel(p).made ? 'made' : 'ready'}">${deliveryLabel(p).text}</span>
    <label>Colour</label><div class="swatch-row">${p.colors.map((c, i) => `<button class="swatch ${i === 0 ? 'on' : ''}" style="background:${c.hex}" data-action="q-color" data-v="${c.name}" aria-label="${c.name}"></button>`).join('')}</div>
    <label>Size</label><div class="chip-row">${DATA.sizes.map(z => `<button class="chip" data-action="q-size" data-v="${z}" ${p.stock[z] === 0 ? 'disabled' : ''}>${z}</button>`).join('')}<button class="chip" data-action="q-size" data-v="Custom Fit">Custom Fit +${money(DATA.customFitFee)}</button></div>
    <small class="field-err" id="q-err"></small>
    <div class="card-actions"><button class="btn btn-maroon" data-action="q-add" data-id="${p.id}">Add to bag</button><a class="btn btn-ghost" href="${link('product/' + p.id)}">Full details</a></div>
    </div></div></div>`;
}
function designModalHTML(d) {
  const o = outfitMath({ designId: d.id, fabric: d.fabric, neckline: 'Round', sleeve: 'Three-quarter', length: 'Knee length' });
  return `<div class="modal-pad quick">
    <button class="icon-btn close-x" data-action="modal-close">✕</button>
    <div class="quick-grid"><div>${imgTag(designImg(d), d.name, 'arch')}
      <div class="gallery-thumbs"><button class="thumb on" data-action="d-view" data-v="front"><span>Front</span></button><button class="thumb" data-action="d-view" data-v="back"><span>Back</span></button></div></div>
    <div><small class="card-cat">${esc(d.id)} · ${esc(d.category)} · ${esc(d.occasion)}</small><h3>${esc(d.name)}</h3>
    <p>${esc(d.style)} style in ${esc(d.color)}, made in ${esc(d.fabric)}. Made to your measurements in 7–14 working days.</p>
    <div class="builder-sum"><div><span>Stitching</span><b>${money(o.stitching)}</b></div><div><span>Fabric (${esc(d.fabric)})</span><b>${money(o.fabric)}</b></div>${o.premium ? `<div><span>Design & finishing</span><b>${money(o.premium)}</b></div>` : ''}<div class="total"><span>From</span><b>${money(o.outfit)}</b></div>
    ${d.occasion === 'Wedding' || d.category === 'Bridal' ? '<p class="advance-note">Wedding/bridal: 50% advance to start production.</p>' : ''}</div>
    <label>Size</label><div class="chip-row">${DATA.sizes.map(z => `<button class="chip" data-action="d-size" data-v="${z}">${z}</button>`).join('')}<button class="chip on" data-action="d-size" data-v="Custom Fit">Custom Fit</button></div>
    <div class="card-actions"><button class="btn btn-maroon" data-action="design-order" data-id="${d.id}">Order this design</button><button class="btn btn-gold" data-action="tryon-open" data-kind="design" data-id="${d.id}">Try-on preview (demo)</button><button class="btn btn-ghost" data-action="modal-close">Close</button></div>
    </div></div></div>`;
}
function filmModalHTML() {
  const f = FILMS[ui.filmIdx || 0] || FILMS[0];
  return `<div class="modal-pad film-modal"><button class="icon-btn close-x" data-action="modal-close">✕</button>
  <div class="film-stage">${imgTag(asset(f.img), t(f.titleKey))}<button class="play-btn film-play" data-action="film-play-toggle" aria-label="Play or pause demo film"><span class="play-icon">▶</span></button><span class="film-cap">${esc(t(f.titleKey))} — demo film. The live store plays a short video here.</span></div>
  <p>Watch how an outfit moves from measurement to cutting, stitching, finishing and quality check.</p>
  <a class="btn btn-maroon" href="${link('book')}">Book a measurement</a></div>`;
}
function reelModalHTML(pid, title) {
  const i = REELS.findIndex(r => r.pid === pid);
  if (i >= 0) ui.theatreIdx = i;
  return theatreHTML();
}


/* ===== নতুন পেজসমূহ (মাপ গাইড, কুইজ, প্ল্যানার, কালেকশন) ===== */
const MEASURE_STEPS = [
  ['Bust', 'Upper Body.Bust', 'Tape around the fullest part of the bust, level all around. Keep it snug, not tight.', 50, 30],
  ['Waist', 'Upper Body.Waist', 'Around the natural waist — the narrowest point. Keep one finger loose.', 50, 46],
  ['Hip', 'Upper Body.Hip', 'Around the fullest part of the hips, feet together.', 50, 60],
  ['Shoulder', 'Upper Body.Shoulder', 'From one shoulder point to the other, across the back.', 50, 18],
  ['Sleeve Length', 'Upper Body.Sleeve Length', 'Shoulder point to wrist, arm slightly bent.', 74, 40],
  ['Armhole', 'Upper Body.Armhole', 'Around the armhole where the sleeve joins.', 68, 26],
  ['Full Length', 'Dress.Full Length', 'Shoulder point down to where you want the outfit to end.', 50, 84],
  ['Thigh', 'Lower Body.Thigh', 'Around the fullest part of the thigh (for salwar/trousers).', 44, 70],
];
function measureGuideView() {
  if (!ui.measureGuide) ui.measureGuide = { step: 0, values: {}, fit: '' };
  const g = ui.measureGuide;
  const conf = fitConfidence(g.values, g.fit);
  let body = '';
  if (g.step === 0) {
    body = `<div class="story-row"><div class="story-img">${imgTag(asset('measure-self.jpg'), 'Self measurement at home', 'arch')}</div>
    <div class="story-txt"><h3>Measure yourself at home</h3><p>Eight measurements, one soft tape, about five minutes. Your specialist confirms exact values at the visit or before cutting.</p>
    <p class="price-note">Honest note: camera AI measurement comes later. In this demo your photos stay on your device and nothing is uploaded.</p>
    <label>Your fit preference</label><div class="chip-row">${['Slim Fit', 'Regular Fit', 'Loose Fit'].map(f => `<button class="chip ${g.fit === f ? 'on' : ''}" data-action="mg-fit" data-v="${f}">${f}</button>`).join('')}</div>
    <div class="book-nav"><span></span><button class="btn btn-maroon" data-action="mg-next">Start measuring</button></div></div></div>`;
  } else if (g.step <= MEASURE_STEPS.length) {
    const [label, key, tip, x, y] = MEASURE_STEPS[g.step - 1];
    body = `<div class="fit-grid"><div class="fit-img">${imgTag(asset('measure-self.jpg'), 'Measurement photo guide', 'arch')}
      ${MEASURE_STEPS.map((s, i) => `<button class="hotspot guide-dot ${i === g.step - 1 ? 'on spotlight' : ''}" style="left:${s[3]}%;top:${s[4]}%" data-action="mg-goto" data-v="${i + 1}" aria-label="${s[0]}">${i + 1}</button>`).join('')}</div>
    <div><span class="sec-label">Measurement ${g.step} of ${MEASURE_STEPS.length}</span><h3>${label}</h3><p>${tip}</p>
    <label>${label} (inches) *</label><input type="number" step="0.1" min="5" max="80" value="${esc(g.values[key] ?? '')}" data-input="mg-value" data-k="${key}" inputmode="decimal">
    <small class="field-err" data-err="mg"></small>
    <p class="price-note">Standard starting point: ${DATA.measureDefaults[key]}″ — replace it with your own tape reading.</p>
    <div class="book-nav"><button class="btn btn-ghost" data-action="mg-back">Back</button><button class="btn btn-maroon" data-action="mg-next">${g.step === MEASURE_STEPS.length ? 'Review' : 'Next'}</button></div></div></div>`;
  } else {
    body = `<h3>Review your measurements</h3>
    <div class="measure-card"><h4>Fit confidence: ${conf}%</h4><div class="thread-line"><div class="thread-fill" style="width:${conf}%"></div></div>
    <p class="price-note">Confidence grows with completed measurements and a saved fit preference. Your specialist still confirms before cutting.</p>
    ${MEASURE_STEPS.map(([label, key]) => `<label>${label} (in)</label><input type="number" step="0.1" min="5" max="80" value="${esc(g.values[key] ?? '')}" data-input="mg-value" data-k="${key}" inputmode="decimal">`).join('')}
    <label>Fit preference</label><div class="chip-row">${['Slim Fit', 'Regular Fit', 'Loose Fit'].map(f => `<button class="chip ${g.fit === f ? 'on' : ''}" data-action="mg-fit" data-v="${f}">${f}</button>`).join('')}</div></div>
    <div class="card-actions"><button class="btn btn-maroon" data-action="mg-save">${isCustomer() ? 'Save to my measurements' : 'Use in booking (self measurement)'}</button>
    <a class="btn btn-ghost" href="${link('book')}">Book a home visit instead</a><button class="btn btn-ghost" data-action="mg-back">Back</button></div>
    <p class="price-note">Demo: saved measurements stay in this browser's demo data.</p>`;
  }
  return layout('measure-guide', `${sectionHead('Measure guide', 'Your tape, <em>your fit</em>', 'Guided self measurement — or book a female specialist to visit your home.')}${body}`);
}
function collectionView(kind) {
  const c = DATA.collections[kind];
  if (!c) return notFoundView();
  const days = daysLeft(c.orderBy);
  const prods = db.products.filter(p => p.active && (kind === 'eid'
    ? (p.category === 'Three Piece' || p.kind === 'gown' || p.collection === 'Eid')
    : (p.pattern === 'block' || p.collection === 'Pohela Boishakh' || /cotton|voile|linen/i.test(p.fabric))));
  const designs = db.designs.filter(d => d.active && (kind === 'eid' ? (d.occasion === 'Eid' || d.category === 'Bridal' || d.category === 'Three Piece') : (d.occasion === 'Festival' || /cotton|linen/i.test(d.fabric))));
  return layout('collections/' + kind, `
  <section class="hero small-hero"><img class="hero-img" src="${asset(c.hero)}" alt="${esc(c.title)}"><div class="hero-veil"></div>
  <div class="hero-in"><span class="sec-label light">${esc(c.bn)}</span><h1 class="hero-title">${esc(c.title)}</h1>
  <p>Order by <b>${c.orderBy}</b> — ${days >= 0 ? `${days} days left` : 'demo date passed'} (${esc(c.note)})</p>
  <div class="hero-cta"><a class="btn btn-maroon btn-lg" href="${link('book')}">Book measurement</a><a class="btn btn-cream btn-lg" href="${link('designs')}">See designs</a></div></div></section>
  ${trustStripHTML()}
  <section class="section"><h2>Pieces for ${esc(c.title)}</h2><div class="grid">${prods.map(productCard).join('')}</div></section>
  <section class="section"><h2>Designs to make yours</h2><div class="grid">${designs.map(designCard).join('')}</div></section>`);
}
function weddingPlannerView() {
  const date = ui.weddingDate || '';
  const steps = [['Video consultation & design talk', -90], ['Home measurement visit', -60], ['Design approval', -45], ['Trial fitting', -14], ['Final delivery', -3]];
  return layout('wedding-planner', `${sectionHead('Wedding planner', 'Your bridal <em>timeline</em>', 'Enter the wedding date and we count backwards. Bridal orders need a 50% advance.')}
  <div class="story-row"><div class="story-img">${imgTag(asset('wedding-plan.jpg'), 'Wedding planning', 'arch')}</div>
  <div class="story-txt"><form data-form="wedding"><label>Wedding date *</label><input type="date" name="date" min="${todayISO()}" value="${esc(date)}"><small class="field-err" data-err="date"></small>
  <button class="btn btn-maroon" type="submit">Build my timeline</button></form>
  ${date ? `<div class="planner-timeline">${steps.map(([label, off]) => `<div class="planner-step"><b>${addDays(off, new Date(date + 'T00:00:00'))}</b><span>${label} (${Math.abs(off)} days before)</span></div>`).join('')}<div class="planner-step big"><b>${esc(date)}</b><span>Wedding day</span></div></div>
  <p class="price-note">Demo timeline. Production takes 7–14 working days after design approval; bridal fittings are confirmed at booking.</p>
  <button class="btn btn-maroon" data-action="planner-book">Book bridal fitting</button>` : '<p class="price-note">Demo planner — dates are guidance, not a booking.</p>'}
  </div></div>`);
}
function dhakaHomeView() {
  return layout('dhaka-home-measurement', `
  <section class="hero small-hero"><img class="hero-img" src="${asset('home-measurement.jpg')}" alt="বাসায় মাপ নেওয়া"><div class="hero-veil"></div>
  <div class="hero-in"><span class="sec-label light">ঢাকায় বাসায় মাপ</span><h1 class="hero-title">মহিলা কর্মী বাসায় এসে মাপ নেবেন</h1>
  <p>ভিড়ের দোকানে না গিয়ে নিজের বাসায় আরামে মাপ দিন। মাপ আপনার কাছেই গোপন থাকে।</p>
  <div class="hero-cta"><a class="btn btn-maroon btn-lg" href="${link('book')}">মাপের বুকিং করুন</a><a class="btn btn-cream btn-lg" href="${DATA.tel}">কল করুন ${DATA.phone}</a></div></div></section>
  <section class="section"><h2>কোন এলাকায় যাই</h2><p>ঢাকার ৮ এলাকায় বাসায় মাপ নেওয়া হয়:</p>
  <div class="chip-row">${DATA.homeZones.map(z => `<span class="chip">${z}</span>`).join('')}</div>
  <p class="price-note">এলাকার নাম ইংরেজিতে দেওয়া হলো যাতে বুকিংয়ের সময় সহজে মিলিয়ে নিতে পারেন। অন্য এলাকায় থাকলে যমুনা ফিউচার পার্ক আউটলেটে ফ্রি মাপ নেওয়া যায়।</p></section>
  <section class="section"><h2>দাম</h2><div class="price-tables">
    <div class="price-box"><h3>বাসায় মাপ</h3><div><span>ভিজিট ফি</span><b>৳২০০</b></div><div><span>আউটলেটে মাপ</span><b>ফ্রি</b></div><div><span>সেলাই শুরু</span><b>৳৫০০ থেকে</b></div></div>
    <div class="price-box"><h3>ডেলিভারি</h3><div><span>ঢাকার ভিতরে</span><b>৳৮০</b></div><div><span>ঢাকার বাইরে</span><b>৳১৫০</b></div><div><span>৫,০০০ টাকার বেশি অর্ডার</span><b>ঢাকায় ফ্রি</b></div></div>
  </div><p class="price-note">ডেমো দাম — আসল দোকান চালু হলে এখানেই চূড়ান্ত দাম জানানো হবে।</p></section>
  <section class="section"><h2>কীভাবে কাজ করে</h2><ol class="steps-list">
    <li><b>বুকিং করুন</b> — তারিখ ও সময় বেছে নিন।</li><li><b>মহিলা কর্মী বাসায় আসবেন</b> — আগেই তার নাম জানানো হবে, সঙ্গে থাকবে পরিচয় কার্ড।</li>
    <li><b>মাপ ও ডিজাইন ঠিক করুন</b> — কাপড় কাটার আগে ডিজাইন দেখে অনুমোদন দেবেন।</li><li><b>পোশাক বাসায় পৌঁছে যাবে</b> — ৮ ধাপে অর্ডার ট্র্যাক করতে পারবেন।</li></ol></section>
  <section class="section"><h2>সাধারণ প্রশ্ন</h2>
    <details class="faq-item"><summary>কে মাপ নিতে আসবেন?</summary><p>শুধু আমাদের যাচাই করা মহিলা কর্মী। আসার আগে তার নাম জানানো হয় এবং তিনি পরিচয় কার্ড সঙ্গে রাখেন। পরিবারের কেউ পাশে থাকতে পারেন।</p></details>
    <details class="faq-item"><summary>আমার মাপ কি গোপন থাকবে?</summary><p>হ্যাঁ। আপনার মাপ শুধু আপনি ও আপনার অর্ডারের দায়িত্বে থাকা কর্মী দেখতে পাবেন। যেকোনো সময় মাপ মুছে ফেলতে বলতে পারবেন।</p></details>
    <details class="faq-item"><summary>সময় বদলাতে চাইলে?</summary><p>নির্ধারিত সময়ের অন্তত ৩ ঘণ্টা আগে জানালে ফ্রি সময় বদলানো যায়।</p></details>
    <details class="faq-item"><summary>নিজের কাপড় দিতে পারব?</summary><p>পারবেন। বুকিংয়ের সময় “My own fabric” বেছে নিন; কর্মী ভিজিটের সময় কাপড় নিয়ে আসবেন। সেলাই ৳৫০০ থেকে শুরু।</p></details>
  </section>
  <section class="section center"><a class="btn btn-maroon btn-lg" href="${link('book')}">এখনই মাপের বুকিং করুন</a></section>`);
}
function videoConsultView() {
  const last = ui.lastConsult;
  return layout('video-consult', `${sectionHead('Video consultation', 'Talk it through, <em>face to face</em>', 'Design and fabric advice before you book. Demo requests only — no real call is placed here.')}
  <div class="story-row"><div class="story-img">${imgTag(asset('video-consult.jpg'), 'Video consultation', 'arch')}</div>
  <div class="story-txt">${last ? `<div class="note-box big"><h3>Consultation requested (demo)</h3><p><b>${esc(last.id)}</b> · ${esc(last.date)} · ${esc(last.slot)}</p><p>In the live store we would call ${esc(last.phone)} to confirm and share the call link. You can also message us now:</p><a class="btn btn-maroon" href="${DATA.wa}?text=${encodeURIComponent('Hello Dola Fashion, I requested a video consultation (' + last.id + ') for ' + last.date + ' ' + last.slot)}" target="_blank" rel="noopener noreferrer">WhatsApp us</a></div>` : ''}
  <form data-form="consult"><label>Your name *</label><input name="name"><small class="field-err" data-err="name"></small>
  <label>Phone *</label><input name="phone" inputmode="tel"><small class="field-err" data-err="phone"></small>
  <label>Date *</label><input type="date" name="date" min="${todayISO()}" value="${addDays(1)}" data-change="consult-date"><small class="field-err" data-err="date"></small>
  <label>Time slot *</label><div class="chip-row">${DATA.slots.map((s, i) => { const taken = (db.consults || []).some(c => c.date === (ui.consultDate || addDays(1)) && c.slot === s && c.status !== 'Cancelled'); return `<button type="button" class="chip ${(ui.consultSlot || '') === s ? 'on' : ''}" data-action="consult-slot" data-v="${esc(s)}" ${taken ? 'disabled' : ''}>${s}${taken ? ' · Booked' : ''}</button>`; }).join('')}</div><small class="field-err" data-err="slot"></small>
  <label>What would you like to discuss?</label><textarea name="note" rows="2" placeholder="Bridal design, fabric choice…"></textarea>
  <button class="btn btn-maroon" type="submit">Request consultation (demo)</button></form></div></div>`);
}
function swatchKitView() {
  const sel = ui.swatchSel || [];
  const last = ui.lastSwatch;
  return layout('swatch-kit', `${sectionHead('Swatch kit', 'Feel the fabric <em>first</em>', 'Pick up to 3 fabrics. Demo request — the live store confirms any swatch fee before dispatch.')}
  <div class="story-row"><div class="story-img">${imgTag(asset('swatch-kit.jpg'), 'Fabric swatch kit', 'arch')}</div>
  <div class="story-txt">${last ? `<div class="note-box big"><h3>Swatch kit requested (demo)</h3><p><b>${esc(last.id)}</b> · ${last.fabrics.map(esc).join(', ')}</p><p>We would confirm by phone at ${esc(last.phone)} before dispatch in the live store.</p></div>` : ''}
  <h3>Choose up to 3 fabrics (${sel.length}/3)</h3>
  <div class="swatch-grid">${DATA.fabrics.filter(f => f.price > 0).map(f => `<button class="fabric-mini-card ${sel.includes(f.name) ? 'on' : ''}" data-action="swatch-toggle" data-v="${esc(f.name)}"><img src="${asset(f.img)}" alt="${esc(f.name)}"><b>${esc(f.name)}</b><span>${money(f.price)}</span></button>`).join('')}</div>
  <form data-form="swatch"><label>Your name *</label><input name="name"><small class="field-err" data-err="name"></small>
  <label>Phone *</label><input name="phone" inputmode="tel"><small class="field-err" data-err="phone"></small>
  <label>Address *</label><textarea name="address" rows="2"></textarea><small class="field-err" data-err="address"></small>
  <label>Landmark</label><input name="landmark" placeholder="Near the mosque / school…">
  <small class="field-err" data-err="fabrics"></small>
  <button class="btn btn-maroon" type="submit">Request swatch kit (demo)</button></form></div></div>`);
}
const QUIZ_QS = [
  ['occasion', 'What is the occasion?', [['Eid', 'Eid'], ['Wedding', 'Wedding'], ['Office', 'Office'], ['Casual', 'Everyday'], ['Party', 'Party / festival']]],
  ['style', 'Which style feels like you?', [['Traditional', 'Traditional'], ['Minimal', 'Minimal'], ['Fusion', 'Fusion'], ['Contemporary', 'Contemporary']]],
  ['mood', 'Pick a colour mood', [['Maroon', 'Deep maroon & gold'], ['Ivory', 'Soft ivory'], ['Emerald', 'Emerald green'], ['Rose', 'Rose & blush'], ['Indigo', 'Indigo blue']]],
  ['budget', 'Your budget for the outfit?', [['2000', 'Up to ৳2,000'], ['4000', 'Up to ৳4,000'], ['8000', 'Up to ৳8,000'], ['99999', 'Premium, no limit']]],
];
function styleQuizView() {
  if (!ui.quiz) ui.quiz = { step: 0, answers: {} };
  const q = ui.quiz;
  let body = '';
  if (q.step < QUIZ_QS.length) {
    const [key, label, opts] = QUIZ_QS[q.step];
    body = `<span class="sec-label">Question ${q.step + 1} of ${QUIZ_QS.length}</span><h3>${label}</h3>
    <div class="quiz-opts">${opts.map(([v, l]) => `<button class="quiz-opt ${q.answers[key] === v ? 'on' : ''}" data-action="quiz-answer" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div>
    <div class="book-nav"><button class="btn btn-ghost" data-action="quiz-back" ${q.step === 0 ? 'disabled' : ''}>Back</button><span></span></div>`;
  } else {
    const a = q.answers;
    const budget = +a.budget || 99999;
    const designs = db.designs.filter(d => d.active && d.price <= budget && (d.occasion === a.occasion || d.style === a.style || d.color === a.mood))
      .sort((x, y) => ((y.occasion === a.occasion) + (y.style === a.style) + (y.color === a.mood)) - ((x.occasion === a.occasion) + (x.style === a.style) + (x.color === a.mood))).slice(0, 3);
    const prods = db.products.filter(p => p.active && salePrice(p) <= budget && (p.collection === a.occasion || p.colors.some(c => c.name === a.mood))).slice(0, 3);
    body = `<h3>Your top matches</h3><p class="price-note">Demo suggestions from your answers — prices are the same itemised prices as booking.</p>
    ${designs.length ? `<div class="grid">${designs.map(designCard).join('')}</div>` : ''}
    ${prods.length ? `<h4>Ready pieces in budget</h4><div class="grid">${prods.map(productCard).join('')}</div>` : ''}
    ${!designs.length && !prods.length ? '<p class="empty">No exact match in that budget — try the design gallery or book a consultation.</p>' : ''}
    <div class="card-actions"><button class="btn btn-ghost" data-action="quiz-restart">Retake quiz</button><a class="btn btn-maroon" href="${link('book')}">Book measurement</a></div>`;
  }
  return layout('style-quiz', `${sectionHead('Style quiz', 'Four questions, <em>three matches</em>')}<div class="book-box">${body}</div>`);
}
function giftCardsView() {
  const mine = (db.giftCards || []).filter(g => (isCustomer() ? g.customerId === 'C-1001' : (ui.myGiftCodes || []).includes(g.code)));
  const last = ui.lastGift;
  const checked = ui.giftCheck;
  return layout('gift-cards', `${sectionHead('Gift cards', 'Give a <em>perfect fit</em>', 'Demo gift cards — codes work at this demo checkout. No real payment is taken.')}
  <div class="checkout-grid"><div>
  ${last ? `<div class="note-box big"><h3>Gift card created (demo)</h3><p>Code: <b>${esc(last.code)}</b> · ${money(last.amount)}</p><p>Share the code with your loved one. It can be redeemed at checkout; leftover balance stays on the card.</p></div>` : ''}
  <form data-form="giftcard-buy"><h3>Buy a gift card</h3>
    <label>Amount</label><div class="chip-row">${[500, 1000, 2000, 5000].map(v => `<button type="button" class="chip ${(ui.giftAmount || 1000) === v ? 'on' : ''}" data-action="gift-amount" data-v="${v}">${money(v)}</button>`).join('')}</div>
    <label>Your name *</label><input name="name"><small class="field-err" data-err="name"></small>
    <label>For (recipient name)</label><input name="recipient" placeholder="Optional">
    <button class="btn btn-maroon" type="submit">Create gift card (demo)</button></form>
  <form data-form="giftcard-check"><h3>Check a balance</h3><label>Gift card code</label><input name="code" placeholder="DOLA-GIFT-XXXXX"><small class="field-err" data-err="code"></small>
    <button class="btn btn-ghost" type="submit">Check balance</button>
    ${checked ? `<p class="note-box">${esc(checked)}</p>` : ''}</form></div>
  <aside class="order-sum"><h3>My gift cards</h3>${mine.length ? mine.map(g => `<div class="sum-line"><span><b>${esc(g.code)}</b><small>${esc(g.status)} · bought ${g.date}</small></span><b>${money(g.balance)}</b></div>`).join('') : '<p>No gift cards yet.</p>'}
  <p class="price-note">Redeem at checkout: enter the code in the gift card box. Demo cards only work in this prototype.</p></aside></div>`);
}
function fabricQuizHTML() {
  const fq = ui.fabricQuiz || {};
  const done = fq.feel && fq.season && fq.budget;
  let rec = '';
  if (done) {
    let f = 'Cotton Lawn';
    if (fq.feel === 'rich') f = fq.budget === 'high' ? 'Katan' : 'Silk Jacquard';
    else if (fq.feel === 'flowy') f = fq.season === 'hot' ? 'Georgette' : 'Organza';
    else if (fq.feel === 'heritage') f = 'Jamdani';
    else f = fq.season === 'hot' ? 'Cotton Lawn' : 'Linen';
    const fab = fabricOf(f);
    rec = `<div class="note-box big"><h3>We suggest: ${esc(fab.name)} — ${money(fab.price)}</h3><p>${esc(fab.note)}. ${esc(fab.composition || '')}</p><button class="btn btn-maroon" data-action="fabric-pick" data-f="${esc(fab.name)}">Book with ${esc(fab.name)}</button></div>`;
  }
  return `<section class="section"><h2>Fabric quiz</h2><p>Three quick questions and we suggest a fabric.</p>
  <label>How should it feel?</label><div class="chip-row">${[['soft', 'Soft & breathable'], ['flowy', 'Flowy drape'], ['rich', 'Rich & festive'], ['heritage', 'Handloom heritage']].map(([v, l]) => `<button class="chip ${fq.feel === v ? 'on' : ''}" data-action="fquiz" data-k="feel" data-v="${v}">${l}</button>`).join('')}</div>
  <label>Season?</label><div class="chip-row">${[['hot', 'Hot days'], ['mild', 'Mild / evening']].map(([v, l]) => `<button class="chip ${fq.season === v ? 'on' : ''}" data-action="fquiz" data-k="season" data-v="${v}">${l}</button>`).join('')}</div>
  <label>Fabric budget?</label><div class="chip-row">${[['low', 'Under ৳1,500'], ['mid', '৳1,500–2,500'], ['high', 'Premium']].map(([v, l]) => `<button class="chip ${fq.budget === v ? 'on' : ''}" data-action="fquiz" data-k="budget" data-v="${v}">${l}</button>`).join('')}</div>
  ${rec}</section>`;
}

/* ============ BOOKING (বুকিং) ============ */
function freshBook(patch = {}) {
  const fp = (typeof db !== 'undefined' && db && typeof ui !== 'undefined' && ui && ui.role === 'customer') ? (demoCustomer()?.fitPrefs || {}) : {};
  return {
    step: 1, mode: 'home', service: 'outfit', alterationType: 'hem', category: 'Three Piece', designId: '', designSource: 'gallery', designNote: '', uploadName: '',
    fabric: 'Cotton Lawn', color: 'Maroon', neckline: 'Round', sleeve: 'Three-quarter', length: 'Knee length', notes: '',
    studio: { buttons: 'Standard', lining: 'None', embroidery: 'None', monogram: '' },
    groupCount: 1, groupNames: [''], landmark: '', express: false, selfValues: null,
    fitPref: fp.fit || 'Regular Fit', sleevePref: fp.sleeve || 'Three-quarter', fitNotePref: fp.note || '',
    name: '', phone: '', email: '', area: 'Gulshan', address: '', date: addDays(1), slot: '', measurementId: '', payChoice: 'delivery', method: 'Cash on Delivery', agree: false, fitAction: '',
    ...patch,
  };
}
function slotState(date, slotIdx) {
  const now = new Date();
  const d = new Date(date + 'T00:00:00');
  const slotStart = [10, 12, 15, 17][slotIdx];
  if (d < new Date(now.getFullYear(), now.getMonth(), now.getDate())) return 'past';
  if (iso(d) === todayISO() && now.getHours() >= slotStart) return 'past';
  if (iso(d) === todayISO() && slotIdx === 2) return 'booked';
  const taken = db.bookings.some(b => b.date === date && b.slot === DATA.slots[slotIdx] && b.status !== 'Cancelled');
  return taken ? 'booked' : 'open';
}
function bookView() {
  if (!ui.book) ui.book = freshBook();
  const b = ui.book;
  const m = bookingMath(b);
  const steps = b.service === 'alteration' ? ['Service', 'Alteration type', 'Your garment', 'Options', 'Your details', 'Confirm', 'Fit preview'] : ['Service', 'Category', 'Design', 'Fabric & style', 'Your details', 'Confirm', 'Fit preview'];
  const designsForCat = db.designs.filter(d => d.active && (d.category === b.category || (b.category === 'Other Custom Outfit' && d.category === 'Other Custom Outfit')));
  const myMeasurements = isCustomer() ? db.measurements.filter(x => x.customerId === 'C-1001') : [];
  let body = '';
  if (b.step === 1) {
    body = `<h3>Choose a service</h3><div class="opt-grid">
      ${[['home', 'Home Measurement', '৳200 visit · female specialist at your home (8 areas)'], ['existing', 'Existing Measurement', 'Free · reuse a saved measurement (180 days)'], ['outlet', 'Outlet Measurement', 'Free · at Jamuna Future Park'], ['self', 'Self Measurement (guided)', 'Free visit · measure yourself with our guide']].map(([v, t, s]) => `
      <button class="opt-card ${b.mode === v ? 'on' : ''}" data-action="book-set" data-k="mode" data-v="${v}"><b>${t}</b><span>${s}</span></button>`).join('')}
    </div>
    ${b.mode === 'self' ? `<p class="note-box">Use the guided <a href="${link('measure-guide')}">measure guide</a> first, or enter measurements with your specialist's phone guidance. Visit fee ৳0.</p>` : ''}
    <h3>What do you need?</h3><div class="opt-grid">
      <button class="opt-card ${b.service !== 'alteration' ? 'on' : ''}" data-action="book-service" data-v="outfit"><b>New outfit</b><span>Design + fabric + stitching</span></button>
      <button class="opt-card ${b.service === 'alteration' ? 'on' : ''}" data-action="book-service" data-v="alteration"><b>Alteration</b><span>Hem ৳300 · Waist ৳500 · Full refit ৳900</span></button>
    </div>
    ${b.mode === 'existing' ? (isCustomer() ? `<label>Saved measurement</label><div class="chip-col">${myMeasurements.map(x => `<button class="chip ${b.measurementId === x.id ? 'on' : ''}" data-action="book-set" data-k="measurementId" data-v="${x.id}">${esc(x.profile)} · ${x.date} (${Math.round((Date.now() - new Date(x.date)) / 864e5)} days ago)</button>`).join('')}</div><small class="field-err" data-err="measurementId"></small>` : '<p class="note-box">Existing measurements belong to your account. Switch “View the demo as” to Customer to try saved measurements, or choose Home or Outlet measurement.</p>') : ''}
    <div class="book-nav"><span></span><button class="btn btn-maroon" data-action="book-next">Continue</button></div>`;
  } else if (b.step === 2 && b.service === 'alteration') {
    body = `<h3>Alteration type</h3><div class="opt-grid">
      ${Object.entries(DATA.alterations).map(([v, a]) => `<button class="opt-card ${b.alterationType === v ? 'on' : ''}" data-action="book-set" data-k="alterationType" data-v="${v}"><b>${a.label}</b><span>${money(a.price)}</span></button>`).join('')}
    </div><p class="price-note">Total = alteration + visit + delivery ৳80. Outlet visit has no fees. Fit alteration for custom orders within 7 days is free — mention it in the notes.</p>
    <div class="book-nav"><button class="btn btn-ghost" data-action="book-back">Back</button><button class="btn btn-maroon" data-action="book-next">Continue</button></div>`;
  } else if (b.step === 2) {
    body = `<h3>Outfit category</h3><div class="opt-grid">
      ${Object.keys(DATA.stitching).map(c => `<button class="opt-card ${b.category === c ? 'on' : ''}" data-action="book-cat" data-v="${c}"><b>${c}</b><span>Stitching from ${money(DATA.stitching[c])}${c === 'Bridal' ? ' · 50% advance' : ''}</span></button>`).join('')}
    </div><div class="book-nav"><button class="btn btn-ghost" data-action="book-back">Back</button><button class="btn btn-maroon" data-action="book-next">Continue</button></div>`;
  } else if (b.step === 3 && b.service === 'alteration') {
    body = `<h3>Your garment</h3>
    <label>Describe the garment and what to change *</label><textarea rows="4" data-input="book-note" placeholder="e.g. Maroon three piece — shorten the kameez hem by 2 inches">${esc(b.designNote)}</textarea><small class="field-err" data-err="designNote"></small>
    <label>Photo of the garment (optional)</label><input type="file" accept="image/jpeg,image/png,image/webp" data-change="book-upload"><p class="price-note">${b.uploadName ? 'Selected: ' + esc(b.uploadName) : 'JPG/PNG/WebP up to 8 MB. Demo: the photo stays on your device.'}</p><small class="field-err" data-err="upload"></small>
    <div class="book-nav"><button class="btn btn-ghost" data-action="book-back">Back</button><button class="btn btn-maroon" data-action="book-next">Continue</button></div>`;
  } else if (b.step === 3) {
    body = `<h3>Choose a design</h3>
    <div class="chip-row">${[['gallery', 'From gallery'], ['upload', 'Upload a photo'], ['request', 'Describe my idea']].map(([v, l]) => `<button class="chip ${b.designSource === v ? 'on' : ''}" data-action="book-set" data-k="designSource" data-v="${v}">${l}</button>`).join('')}</div>
    ${b.designSource === 'gallery' ? `<div class="grid book-designs">${(designsForCat.length ? designsForCat : db.designs.filter(d => d.active)).map(d => `<article class="card ${b.designId === d.id ? 'selected' : ''}"><button class="card-img arch" data-action="book-design" data-id="${d.id}">${imgTag(designImg(d), d.name)}</button><div class="card-body"><h4>${esc(d.name)}</h4><small>${esc(d.id)} · ${esc(d.fabric)}</small><div class="card-price"><span class="price">from ${money(d.price)}</span></div><button class="btn ${b.designId === d.id ? 'btn-gold' : 'btn-maroon'}" data-action="book-design" data-id="${d.id}">${b.designId === d.id ? 'Selected ✓' : 'Choose'}</button></div></article>`).join('')}</div><small class="field-err" data-err="designId"></small>` : ''}
    ${b.designSource === 'upload' ? `<label>Reference photo</label><input type="file" accept="image/*" data-change="book-upload"><p class="price-note">${b.uploadName ? 'Selected: ' + esc(b.uploadName) : 'Upload a clear photo of the design you like. Demo: the photo stays on your device.'}</p><small class="field-err" data-err="upload"></small>` : ''}
    ${b.designSource === 'request' ? `<label>Describe your design *</label><textarea rows="4" data-input="book-note" placeholder="Neckline, sleeves, occasion, colours…">${esc(b.designNote)}</textarea><small class="field-err" data-err="designNote"></small>` : ''}
    <div class="book-nav"><button class="btn btn-ghost" data-action="book-back">Back</button><button class="btn btn-maroon" data-action="book-next">Continue</button></div>`;
  } else if (b.step === 4 && b.service === 'alteration') {
    body = `<h3>Options</h3>
    <label>Speed</label><div class="chip-row">
      <button class="chip ${!b.express ? 'on' : ''}" data-action="book-express" data-v="off">Standard · ${m.deliveryDays}</button>
      <button class="chip ${b.express ? 'on' : ''}" data-action="book-express" data-v="on">Express +${money(Math.max(300, Math.round(m.alteration * 0.5)))} · faster (demo)</button></div>
    <label>Special instructions</label><textarea rows="3" data-input="book-notes" placeholder="Anything our tailors should know">${esc(b.notes)}</textarea>
    <div class="builder-sum"><div><span>${esc(m.alterationLabel)}</span><b>${money(m.alteration)}</b></div>${m.express ? `<div><span>Express</span><b>${money(m.express)}</b></div>` : ''}<div class="total"><span>Alteration total</span><b>${money(m.alteration + m.express)}</b></div></div>
    <div class="book-nav"><button class="btn btn-ghost" data-action="book-back">Back</button><button class="btn btn-maroon" data-action="book-next">Continue</button></div>`;
  } else if (b.step === 4) {
    body = `<h3>Fabric & style</h3>
    <label>Fabric</label><div class="fabric-mini">${DATA.fabrics.map(f => `<button class="fabric-mini-card ${b.fabric === f.name ? 'on' : ''}" data-action="book-set" data-k="fabric" data-v="${esc(f.name)}"><img src="${asset(f.img)}" alt="${esc(f.name)}"><b>${esc(f.name)}</b><span>${f.price ? money(f.price) : 'Free'}</span></button>`).join('')}</div>
    <label>Colour</label><div class="swatch-row">${DATA.colors.map(c => `<button class="swatch ${b.color === c.name ? 'on' : ''}" style="background:${c.hex}" data-action="book-set" data-k="color" data-v="${c.name}" aria-label="${c.name}"></button>`).join('')}</div>
    <label>Neckline</label><div class="chip-row">${DATA.necklines.map(x => `<button class="chip ${b.neckline === x.name ? 'on' : ''}" data-action="book-set" data-k="neckline" data-v="${x.name}">${x.name}${x.add ? ` +${money(x.add)}` : ''}</button>`).join('')}</div>
    <label>Sleeve</label><div class="chip-row">${DATA.sleeves.map(x => `<button class="chip ${b.sleeve === x.name ? 'on' : ''}" data-action="book-set" data-k="sleeve" data-v="${x.name}">${x.name}${x.add ? ` ${x.add > 0 ? '+' : ''}${money(x.add)}` : ''}</button>`).join('')}</div>
    <label>Length</label><div class="chip-row">${DATA.lengths.map(x => `<button class="chip ${b.length === x.name ? 'on' : ''}" data-action="book-set" data-k="length" data-v="${x.name}">${x.name}${x.add ? ` +${money(x.add)}` : ''}</button>`).join('')}</div>
    <h4>Studio options</h4>
    <label>Buttons</label><div class="chip-row">${DATA.studio.buttons.map(x => `<button class="chip ${b.studio.buttons === x.name ? 'on' : ''}" data-action="book-studio" data-k="buttons" data-v="${x.name}">${x.name}${x.add ? ` +${money(x.add)}` : ''}</button>`).join('')}</div>
    <label>Lining</label><div class="chip-row">${DATA.studio.lining.map(x => `<button class="chip ${b.studio.lining === x.name ? 'on' : ''}" data-action="book-studio" data-k="lining" data-v="${x.name}">${x.name}${x.add ? ` +${money(x.add)}` : ''}</button>`).join('')}</div>
    <label>Embroidery</label><div class="chip-row">${DATA.studio.embroidery.map(x => `<button class="chip ${b.studio.embroidery === x.name ? 'on' : ''}" data-action="book-studio" data-k="embroidery" data-v="${x.name}">${x.name}${x.add ? ` +${money(x.add)}` : ''}</button>`).join('')}</div>
    <label>Monogram (optional, +${money(DATA.studio.monogramFee)}) <small id="mono-count">${(b.studio.monogram || '').length}/12</small></label><input name="monogram" maxlength="12" value="${esc(b.studio.monogram || '')}" data-input="book-monogram" placeholder="Up to 12 characters">
    <label>Fit preference ${isCustomer() ? '(from your profile)' : ''}</label><div class="chip-row">${['Slim Fit', 'Regular Fit', 'Loose Fit'].map(f => `<button class="chip ${b.fitPref === f ? 'on' : ''}" data-action="book-set" data-k="fitPref" data-v="${f}">${f}</button>`).join('')}</div>
    <label>Special instructions</label><textarea rows="3" data-input="book-notes" placeholder="Anything our tailors should know">${esc(b.notes)}</textarea>
    <div class="builder-sum"><div><span>Stitching</span><b>${money(m.stitching)}</b></div><div><span>Fabric</span><b>${money(m.fabric)}</b></div>${m.premium ? `<div><span>Design & finishing</span><b>${money(m.premium)}</b></div>` : ''}${m.adj ? `<div><span>Style choices</span><b>${money(m.adj)}</b></div>` : ''}${m.studio ? `<div><span>Studio options</span><b>${money(m.studio)}</b></div>` : ''}<div class="total"><span>Outfit total (per person)</span><b>${money(m.perPerson)}</b></div></div>
    <div class="book-nav"><button class="btn btn-ghost" data-action="book-back">Back</button><button class="btn btn-maroon" data-action="book-next">Continue</button></div>`;
  } else if (b.step === 5) {
    const outside = b.mode === 'home' && !DATA.homeZones.includes(b.area);
    body = `<h3>Your details</h3>
    <form data-form="book-details" novalidate>
      <label>Full name *</label><input name="name" value="${esc(b.name)}"><small class="field-err" data-err="name"></small>
      <label>Phone *</label><input name="phone" inputmode="tel" value="${esc(b.phone)}"><small class="field-err" data-err="phone"></small>
      <label>Email</label><input name="email" type="email" value="${esc(b.email)}"><small class="field-err" data-err="email"></small>
      ${b.mode !== 'outlet' ? `<label>Area *</label><select name="area" data-change="book-area">${DATA.allAreas.map(a => `<option ${b.area === a ? 'selected' : ''}>${a}</option>`).join('')}</select><small class="field-err" data-err="area"></small>
      ${outside ? '<p class="note-box">Home visits cover 8 areas: ' + DATA.homeZones.join(', ') + '. For ' + esc(b.area) + ', please choose Outlet Measurement — or continue and our team will confirm by phone (demo).</p>' : ''}
      <label>Home address *</label><textarea name="address" rows="2">${esc(b.address)}</textarea><small class="field-err" data-err="address"></small>
      <label>Landmark</label><input name="landmark" value="${esc(b.landmark || '')}" placeholder="Near the mosque / school…">` : '<p class="note-box">Outlet measurement at Jamuna Future Park — no home address needed.</p>'}
      <label>How many people? (group booking 1–6)</label><select name="groupCount" data-change="book-group-count">${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}" ${b.groupCount === n ? 'selected' : ''}>${n} person${n > 1 ? 's' : ''}</option>`).join('')}</select>
      ${b.groupCount > 1 ? Array.from({ length: b.groupCount - 1 }, (_, i) => `<label>Person ${i + 2} name</label><input name="gname${i}" value="${esc((b.groupNames || [])[i + 1] || '')}" data-input="book-gname" data-i="${i + 1}" placeholder="Name">`).join('') + '<p class="price-note">Outfit price is per person; the visit and delivery are charged once.</p>' : ''}
      <label>Date *</label><input type="date" name="date" min="${todayISO()}" value="${esc(b.date)}" data-change="book-date"><small class="field-err" data-err="date"></small>
      <label>Time slot *</label><div class="chip-row">${DATA.slots.map((s, i) => { const st = slotState(b.date, i); return `<button type="button" class="chip ${b.slot === s ? 'on' : ''}" data-action="book-set" data-k="slot" data-v="${esc(s)}" ${st !== 'open' ? 'disabled' : ''}>${s}${st === 'booked' ? ' · Booked' : st === 'past' ? ' · Past' : ''}</button>`; }).join('')}</div><small class="field-err" data-err="slot"></small>
      <div class="book-nav"><button type="button" class="btn btn-ghost" data-action="book-back">Back</button><button class="btn btn-maroon" type="submit">Review booking</button></div>
    </form>`;
  } else if (b.step === 6) {
    const d = b.designId ? designOf(b.designId) : null;
    body = `<h3>Confirm your booking</h3>
    <div class="confirm-grid"><div>
      <p><b>Service:</b> ${DATA.serviceLabel[b.mode]}${b.service === 'alteration' ? ` · Alteration (${esc(m.alterationLabel)})` : ''}</p>
      ${b.groupCount > 1 ? `<p><b>Group:</b> ${b.groupCount} people — ${[b.name, ...(b.groupNames || []).slice(1)].filter(Boolean).map(esc).join(', ')}</p>` : ''}
      <label>Speed</label><div class="chip-row">
        <button class="chip ${!b.express ? 'on' : ''}" data-action="book-express" data-v="off">Standard · ${m.deliveryDays}</button>
        <button class="chip ${b.express ? 'on' : ''}" data-action="book-express" data-v="on">Express +${money(m.expressPer || Math.max(300, Math.round(m.stitching * 0.5)))} per outfit · faster (demo)</button></div>
      <p><b>Outfit:</b> ${esc(b.category)}${d ? ` · ${esc(d.name)} (${esc(d.id)})` : b.designSource === 'upload' ? ' · Your uploaded design' : ' · Your described design'}</p>
      <p><b>Fabric:</b> ${esc(b.fabric)} · ${esc(b.color)} · ${esc(b.neckline)} · ${esc(b.sleeve)} · ${esc(b.length)}</p>
      <p><b>Appointment:</b> ${esc(b.date)} · ${esc(b.slot)}${b.mode !== 'outlet' ? ` · ${esc(b.area)}` : ' · Jamuna Future Park outlet'}</p>
      <p><b>Name:</b> ${esc(b.name)} · ${esc(b.phone)}</p>
      <label>Payment</label>
      ${m.bridal ? `<p class="advance-note">Bridal/wedding orders need a 50% advance: <b>${money(m.advance)}</b>. Due on delivery: <b>${money(m.due)}</b>.</p>` : `<div class="chip-col">
        <button class="chip ${b.payChoice === 'delivery' ? 'on' : ''}" data-action="book-set" data-k="payChoice" data-v="delivery">Pay on delivery — full amount in cash</button>
        <button class="chip ${b.payChoice === 'advance' ? 'on' : ''}" data-action="book-set" data-k="payChoice" data-v="advance">Pay ৳500 booking advance now</button></div>`}
      <label>Method (demo)</label><div class="chip-row">${DATA.payMethods.map(x => `<button class="chip ${b.method === x ? 'on' : ''}" data-action="book-set" data-k="method" data-v="${x}">${x}</button>`).join('')}</div>
      <label class="check"><input type="checkbox" data-change="book-agree" ${b.agree ? 'checked' : ''}> I agree to the measurement terms and privacy note. *</label><small class="field-err" data-err="agree"></small>
    </div>
    <div class="builder-sum"><h4>Booking summary</h4>
      <div><span>Stitching (${esc(b.category)})</span><b>${money(m.stitching)}</b></div>
      <div><span>Fabric (${esc(b.fabric)})</span><b>${money(m.fabric)}</b></div>
      ${m.premium ? `<div><span>Design & finishing</span><b>${money(m.premium)}</b></div>` : ''}
      ${m.adj ? `<div><span>Style choices</span><b>${money(m.adj)}</b></div>` : ''}
      ${m.studio ? `<div><span>Studio options${m.studioDetail.monogramText ? ` (monogram “${esc(m.studioDetail.monogramText)}”)` : ''}</span><b>${money(m.studio)}</b></div>` : ''}
      ${b.groupCount > 1 ? `<div><span>Outfit × ${b.groupCount} people</span><b>${money(m.outfit)}</b></div>` : ''}
      ${m.express ? `<div><span>Express</span><b>${money(m.express)}</b></div>` : ''}
      ${b.mode === 'home' ? `<div><span>Home visit</span><b>${money(m.visit)}</b></div>` : ''}
      ${b.mode !== 'outlet' ? `<div><span>Delivery</span><b>${money(m.delivery)}</b></div>` : ''}
      <div class="total"><span>Total</span><b>${money(m.total)}</b></div>
      ${m.advance ? `<div><span>Advance now</span><b>${money(m.advance)}</b></div><div><span>Due on delivery</span><b>${money(m.due)}</b></div>` : ''}
      <p class="price-note">Demo booking — no real payment is taken. Production starts after you approve the design.</p>
    </div></div>
    <div class="book-nav"><button class="btn btn-ghost" data-action="book-back">Back</button><button class="btn btn-maroon" data-action="book-confirm">Confirm appointment</button></div>`;
  } else if (b.step === 7) {
    const msr = b.measurementId ? db.measurements.find(x => x.id === b.measurementId) : null;
    const vals = msr ? msr.values : DATA.measureDefaults;
    const hotspots = [['Bust', 'Upper Body.Bust', 50, 30], ['Waist', 'Upper Body.Waist', 50, 48], ['Hip', 'Upper Body.Hip', 50, 62], ['Sleeve', 'Upper Body.Sleeve Length', 72, 42], ['Length', 'Dress.Full Length', 50, 85]];
    body = `<h3>Fit preview</h3>
    <p>${msr ? `Using your saved measurement (${esc(msr.profile)}, ${msr.date}).` : 'Preview with standard measurements. Your specialist confirms exact values at the visit.'} Tap a point to see the measurement.</p>
    <div class="fit-grid"><div class="fit-img">${imgTag(asset('try-look.jpg'), 'Fit preview', 'arch')}${hotspots.map(([l, k, x, y]) => `<button class="hotspot" style="left:${x}%;top:${y}%" data-action="fit-hot" data-l="${l}" data-v="${vals[k]}" aria-label="${l}">•</button>`).join('')}</div>
    <div><div class="fit-out" id="fit-out">Tap a point on the outfit.</div>
    <div class="builder-sum"><div><span>Total</span><b>${money(m.total)}</b></div>${m.advance ? `<div><span>Advance</span><b>${money(m.advance)}</b></div>` : ''}<div><span>Appointment</span><b>${esc(b.date)} · ${esc(b.slot)}</b></div></div>
    <div class="card-actions"><button class="btn btn-maroon" data-action="book-approve">Approve fit</button><button class="btn btn-ghost" data-action="book-changes">Request changes</button></div>
    <p class="price-note">Approving creates your demo booking and order. Nothing is charged.</p></div></div>`;
  }
  return layout('book', `${sectionHead('Book measurement', 'Seven steps to your <em>perfect fit</em>')}
  <div class="book-steps">${steps.map((s, i) => `<span class="book-step ${b.step === i + 1 ? 'on' : b.step > i + 1 ? 'done' : ''}"><b>${i + 1}</b>${s}</span>`).join('')}</div>
  <div class="thread-line"><div class="thread-fill" style="width:${(b.step / 7) * 100}%"></div></div>
  <div class="book-box">${body}</div>`);
}
function bookStepTo(fn) {
  const box = $('.book-box');
  if (!box || !motionOK()) { fn(); return; }
  box.classList.add('step-out');
  setTimeout(() => { fn(); const nb = $('.book-box'); if (nb) { nb.classList.add('step-in'); setTimeout(() => nb.classList.remove('step-in'), 360); } }, 300);
}
function builderCrossfade(oldSrc) {
  if (!oldSrc || !motionOK()) return;
  const wrap = $('.builder-img'); if (!wrap) return;
  const ghost = document.createElement('img');
  ghost.src = oldSrc; ghost.alt = ''; ghost.className = 'builder-ghost';
  ghost.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none';
  wrap.appendChild(ghost);
  ghost.animate([{ opacity: 1, transform: 'scale(1.04)' }, { opacity: 0, transform: 'scale(1)' }], { duration: 520, easing: EASE_IO }).onfinish = () => ghost.remove();
}
function syncBookDetails() {
  const f = document.querySelector('[data-form="book-details"]'); if (!f) return;
  const d = formData(f);
  ['name', 'phone', 'email', 'address', 'landmark'].forEach(k => { if (d[k] != null) ui.book[k] = d[k]; });
  ui.book.groupNames = ui.book.groupNames || [''];
  ui.book.groupNames[0] = ui.book.name;
}
function validateBookStep() {
  const b = ui.book; const errs = {};
  if (b.step === 1 && b.mode === 'existing' && isCustomer() && !b.measurementId) errs.measurementId = 'Choose a saved measurement to continue.';
  if (b.step === 3 && b.service === 'alteration') {
    if (b.designNote.trim().length < 8) errs.designNote = 'Describe the garment and the change in a few words.';
  } else if (b.step === 3) {
    if (b.designSource === 'gallery' && !b.designId) errs.designId = 'Choose a design to continue.';
    if (b.designSource === 'upload' && !b.uploadName) errs.upload = 'Choose a photo to continue.';
    if (b.designSource === 'request' && b.designNote.trim().length < 8) errs.designNote = 'Describe your design in a few words.';
  }
  return errs;
}
function showErrs(errs) {
  $$('.field-err').forEach(e => { const k = e.dataset.err; if (k && errs[k]) e.textContent = errs[k]; });
  const firstKey = Object.keys(errs)[0];
  if (firstKey) {
    const field = document.querySelector(`[name="${firstKey}"]`) || document.querySelector(`[data-err="${firstKey}"]`);
    if (field) {
      retrigger(field, 'err-shake');
      field.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto', block: 'center' });
      if (field.focus) setTimeout(() => field.focus(), 120);
    }
  }
  const first = Object.values(errs)[0]; if (first) toast(first);
}
function completeBooking(approved) {
  const b = ui.book; const m = bookingMath(b);
  const id = `DL-BKG-${todayISO().replaceAll('-', '')}-${++db.seq}`;
  const oid = `DL-ORD-${++db.seq}`;
  const staffId = b.mode === 'outlet' ? 'S-F4' : (db.staff.find(s => s.job === 'Measurement' && s.zones.includes(b.area))?.id || 'S-F1');
  const booking = {
    id, customerId: isCustomer() ? 'C-1001' : 'GUEST', name: b.name, phone: b.phone, email: b.email, address: b.address, landmark: b.landmark || '', area: b.area, mode: b.mode, category: b.category,
    service: b.service || 'outfit', alterationType: b.alterationType || '', groupCount: b.groupCount || 1, groupNames: (b.groupNames || []).slice(0, b.groupCount || 1),
    studio: b.studio || {}, express: !!b.express, fitPref: b.fitPref || '', selfValues: b.selfValues || null,
    designId: b.designId || '', designSource: b.designSource, designNote: b.designNote, ownFabric: b.fabric === 'My own fabric', fabric: b.fabric, color: b.color,
    neckline: b.neckline, sleeve: b.sleeve, length: b.length, notes: b.notes, date: b.date, slot: b.slot, staffId,
    charges: { stitching: m.stitching, fabric: m.fabric, visit: m.visit, studio: m.studio || 0, express: m.express || 0, alteration: m.alteration || 0 }, payment: b.method, step: 1, status: 'Assigned', createdAt: todayISO(), demoApproved: approved, orderId: oid,
  };
  db.bookings.push(booking);
  const d = b.designId ? designOf(b.designId) : null;
  db.orders.push({
    id: oid, customerId: booking.customerId, type: 'custom', channel: 'Online',
    items: [{ name: b.service === 'alteration' ? `Alteration — ${m.alterationLabel}` : d ? `Custom ${d.name}` : `Custom ${b.category}`, category: b.category, size: 'Custom Fit', color: b.color, qty: m.groupCount || 1, price: m.perPerson }],
    subtotal: m.outfit + (m.express || 0), discount: 0, deliveryFee: m.delivery, visitFee: m.visit, total: m.total, paid: m.advance, refunded: 0, method: b.method,
    status: 'Confirmed', date: todayISO(), area: b.area, landmark: b.landmark || '', bookingId: id, history: [{ status: 'Confirmed', date: todayISO() }],
  });
  earnLoyalty(m.total, oid);
  if (m.advance) db.payments.push({ id: `PAY-${db.seq}`, orderId: oid, customerId: booking.customerId, amount: m.advance, method: b.method, date: todayISO(), kind: 'Payment' });
  ui.lastBooking = { id, oid, staff: staffOf(staffId)?.name || 'Dola team', date: b.date, slot: b.slot, total: m.total, advance: m.advance, due: m.due, approved };
  ui.book = null; save();
  openModal(`<div class="modal-pad center"><h3>Booking confirmed (demo)</h3>
    <p>Booking <b>${id}</b> · Order <b>${oid}</b></p>
    <p>Your measurement specialist <b>${esc(ui.lastBooking.staff)}</b> will visit on <b>${esc(b.date)}</b>, <b>${esc(b.slot)}</b>. We will call ${esc(b.phone)} before arriving. A demo SMS/WhatsApp confirmation would be sent here in the live store.</p>
    <p>Total ${money(m.total)}${m.advance ? ` · Advance ${money(m.advance)} · Due on delivery ${money(m.due)}` : ' · Pay on delivery'}.</p>
    <p>${approved ? 'Fit approved. Production starts after measurement verification.' : 'Changes requested. Our team will confirm the updated fit before cutting.'}</p>
    <div class="card-actions center"><a class="btn btn-maroon" href="${link('track')}">Track order</a><button class="btn btn-ghost" data-action="modal-close">Close</button></div></div>`);
  celebrate();
}

/* ============ CHECKOUT (চেকআউট) ============ */
function checkoutView() {
  const m = bagMath(ui.checkoutArea, ui.coupon);
  const cust = isCustomer() ? demoCustomer() : null;
  return layout('checkout', `${sectionHead('Checkout', 'Almost <em>yours</em>', 'Guest checkout — no account needed. Demo checkout: no real payment is taken.')}
  ${ui.bag.length === 0 ? '<p class="empty">Your bag is empty. <a href="' + link('shop') + '">Browse the shop</a></p>' : `
  <div class="checkout-grid">
    <form class="checkout-form" data-form="checkout" novalidate>
      <h3>Delivery details</h3>
      <label>Full name *</label><input name="name" value="${cust ? esc(cust.name) : ''}"><small class="field-err" data-err="name"></small>
      <label>Phone *</label><input name="phone" inputmode="tel" value="${cust ? esc(cust.phone) : ''}"><small class="field-err" data-err="phone"></small>
      <label>Email</label><input name="email" type="email" value="${cust ? esc(cust.email) : ''}"><small class="field-err" data-err="email"></small>
      <label>Delivery area *</label><div class="chip-row">
        <button type="button" class="chip ${ui.checkoutArea === 'inside' ? 'on' : ''}" data-action="co-area" data-v="inside">Inside Dhaka · ${money(DATA.delivery.inside)}</button>
        <button type="button" class="chip ${ui.checkoutArea === 'outside' ? 'on' : ''}" data-action="co-area" data-v="outside">Outside Dhaka · ${money(DATA.delivery.outside)}</button></div>
      <label>District / area *</label><select name="district">${DATA.allAreas.map(a => `<option>${a}</option>`).join('')}</select><small class="field-err" data-err="district"></small>
      <label>Address *</label><textarea name="address" rows="2"></textarea><small class="field-err" data-err="address"></small>
      <label>Landmark</label><input name="landmark" placeholder="Near the mosque / school…">
      <label>Order note</label><input name="note" placeholder="Please call before arriving">
      <label class="check"><input type="checkbox" data-change="co-giftwrap" ${ui.giftWrap ? 'checked' : ''}> Gift wrap +${money(DATA.giftWrapFee)}</label>
      <p class="note-box">After you place the order, we call to confirm before dispatch (demo). Your order will show “Awaiting confirmation call” until confirmed.</p>
      <h3>Payment (demo)</h3>
      <div class="chip-col">${DATA.payMethods.map((x, i) => `<label class="pay-opt"><input type="radio" name="method" value="${x}" ${i === 0 ? 'checked' : ''}> ${x}${x === 'Cash on Delivery' ? ' — pay the rider' : ' — simulated in this demo'}</label>`).join('')}</div>
      <p class="price-note">Trust note: the live store shows payment logos and secure checkout badges here. No real money moves in this demo.</p>
      <button class="btn btn-maroon btn-lg btn-block" type="submit">Place order (demo)</button>
    </form>
    <aside class="order-sum"><h3>Order summary</h3>
      ${ui.bag.map(l => { const p = productOf(l.pid); return `<div class="sum-line"><img src="${prodImg(p)}" alt=""><span>${esc(p.name)}<small>${esc(l.color)} · ${esc(l.size)} × ${l.qty}</small></span><b>${money(bagLinePrice(l) * l.qty)}</b></div>`; }).join('')}
      <form class="coupon-form" data-form="coupon"><input name="code" placeholder="Coupon code" value="${esc(ui.coupon)}"><button class="btn btn-ghost" type="submit">Apply</button></form>
      ${m.couponMsg ? `<p class="price-note">${esc(m.couponMsg)}</p>` : '<p class="price-note">Demo hint: coupons are managed in Admin → Marketing.</p>'}
      <form class="coupon-form" data-form="giftcard-apply"><input name="code" placeholder="Gift card code" value="${esc(ui.giftCardCode)}"><button class="btn btn-ghost" type="submit">Redeem</button></form>
      ${m.giftMsg ? `<p class="price-note">${esc(m.giftMsg)}</p>` : ''}
      <label class="check"><input type="checkbox" data-change="co-loyalty" ${ui.useLoyalty ? 'checked' : ''}> Use loyalty points (balance ${loyaltyBalance()} pts · 100 pts = ৳50, max 20%)</label>
      <div class="builder-sum"><div><span>Subtotal</span><b>${money(m.subtotal)}</b></div>${m.discount ? `<div><span>Coupon discount</span><b>−${money(m.discount)}</b></div>` : ''}${m.bundleDiscount ? `<div><span>Bundle discount (−5%)</span><b>−${money(m.bundleDiscount)}</b></div>` : ''}${m.loyaltyDiscount ? `<div><span>Loyalty (${m.loyaltyPointsUsed} pts)</span><b>−${money(m.loyaltyDiscount)}</b></div>` : ''}${m.giftWrap ? `<div><span>Gift wrap</span><b>${money(m.giftWrap)}</b></div>` : ''}<div><span>Delivery</span><b>${m.delivery === 0 ? 'Free' : money(m.delivery)}</b></div>${m.giftApplied ? `<div><span>Gift card</span><b>−${money(m.giftApplied)}</b></div>` : ''}<div class="total"><span>Total</span><b>${money(m.total)}</b></div><div><span>Points you will earn</span><b>${m.pointsEarn} pts</b></div></div>
      <p class="price-note">Ready pieces: 2–4 working days. Custom Fit: 7–14 working days. Free delivery inside Dhaka on orders ${money(DATA.delivery.freeAbove)}+.</p>
    </aside>
  </div>`}`);
}
function placeOrder(form) {
  const m = bagMath(ui.checkoutArea, ui.coupon);
  const oid = `DL-ORD-${++db.seq}`;
  const hasCustom = ui.bag.some(l => l.size === 'Custom Fit' || productOf(l.pid).madeToOrder);
  const order = {
    id: oid, customerId: isCustomer() ? 'C-1001' : 'GUEST', type: hasCustom ? 'custom' : 'ready', channel: 'Online',
    items: ui.bag.map(l => { const p = productOf(l.pid); return { name: p.name, productId: p.id, category: p.category, size: l.size, color: l.color, qty: l.qty, price: bagLinePrice(l) }; }),
    subtotal: m.subtotal, discount: m.discount + (m.bundleDiscount || 0) + (m.loyaltyDiscount || 0), bundleDiscount: m.bundleDiscount || 0, loyaltyDiscount: m.loyaltyDiscount || 0,
    giftWrapFee: m.giftWrap || 0, giftCardApplied: m.giftApplied || 0, giftCardCode: m.giftCard ? m.giftCard.code : '',
    deliveryFee: m.delivery, visitFee: 0, total: m.total,
    paid: form.method === 'Cash on Delivery' ? 0 : m.total, refunded: 0, method: form.method,
    status: 'Awaiting confirmation call', date: todayISO(), area: form.district, landmark: form.landmark || '', address: form.address || '', note: form.note || '',
    history: [{ status: 'Awaiting confirmation call', date: todayISO() }],
  };
  db.orders.push(order);
  if (order.paid) db.payments.push({ id: `PAY-${db.seq}`, orderId: oid, customerId: order.customerId, amount: order.paid, method: form.method, date: todayISO(), kind: 'Payment' });
  if (m.coupon) { const c = db.coupons.find(x => x.code === m.coupon.code); if (c) c.uses++; }
  if (m.giftCard && m.giftApplied) { m.giftCard.balance -= m.giftApplied; if (m.giftCard.balance <= 0) { m.giftCard.balance = 0; m.giftCard.status = 'Used'; } }
  if (m.loyaltyPointsUsed) spendLoyalty(m.loyaltyPointsUsed, oid);
  const earned = earnLoyalty(m.total, oid);
  order.items.forEach(it => { const p = productOf(it.productId); if (p && p.stock[it.size] != null) p.stock[it.size] = Math.max(0, p.stock[it.size] - it.qty); });
  ui.bag = []; ui.coupon = ''; ui.giftCardCode = ''; ui.useLoyalty = false; ui.giftWrap = false; ui.lastOrder = oid; save();
  openModal(`<div class="modal-pad center"><h3>Order placed (demo)</h3><p>Order <b>${oid}</b> · Total <b>${money(m.total)}</b></p>
  <p>Status: <b>Awaiting confirmation call</b> — we would call ${esc(form.phone)} to confirm before dispatch in the live store. This is a demo order; no real payment was taken and nothing will be shipped.</p>
  ${earned ? `<p>You earned <b>${earned} loyalty points</b> (demo).</p>` : ''}
  <div class="card-actions center"><a class="btn btn-maroon" href="${link('track')}">Track order</a><a class="btn btn-gold" href="${DATA.wa}?text=${encodeURIComponent(waOrderText(order))}" target="_blank" rel="noopener noreferrer">Send summary on WhatsApp</a><a class="btn btn-ghost" href="${link('shop')}">Continue shopping</a></div></div>`);
  celebrate();
}

/* ============ ACCOUNT (অ্যাকাউন্ট) ============ */
const ACCOUNT_VIEWS = [['overview', 'Overview'], ['orders', 'My Orders'], ['tracking', 'Tracking'], ['measurements', 'My Measurements'], ['measurement-card', 'Measurement Card'], ['designs', 'My Designs'], ['appointments', 'Appointments'], ['wishlist', 'Wishlist'], ['loyalty', 'Loyalty Points'], ['gift-cards', 'Gift Cards'], ['profile', 'Profile'], ['addresses', 'Addresses'], ['payments', 'Payments'], ['returns', 'Returns'], ['support', 'Support']];
function accountView(view) {
  if (!isCustomer()) {
    return layout('account', `${sectionHead('Account', 'Demo <em>customer</em> account')}
    <div class="note-box big"><p>Accounts are private in the live store. In this demo, switch <b>“View the demo as”</b> (bottom-left) to <b>Customer</b> to see the demo customer account. Public guests never see anyone’s name, address or measurements.</p>
    <button class="btn btn-maroon" data-action="role-set" data-role="customer">View as demo customer</button></div>`);
  }
  const cust = demoCustomer();
  const myOrders = db.orders.filter(o => o.customerId === 'C-1001').sort((a, b) => b.date.localeCompare(a.date));
  const active = myOrders.filter(o => o.status !== 'Delivered');
  const myMsr = db.measurements.filter(x => x.customerId === 'C-1001');
  const myBookings = db.bookings.filter(b => b.customerId === 'C-1001').sort((a, b) => b.date.localeCompare(a.date));
  let body = '';
  if (view === 'overview') {
    body = `<div class="stat-grid">
      <div class="stat-card"><b>${active.length}</b><span>Active orders</span></div>
      <div class="stat-card"><b>${myOrders.length}</b><span>Total orders</span></div>
      <div class="stat-card"><b>${myMsr.length}</b><span>Saved measurements</span></div>
      <div class="stat-card"><b>${ui.wishlist.length}</b><span>Wishlist items</span></div>
      <div class="stat-card"><b>${cust.loyaltyPoints || 0}</b><span>Loyalty points (demo)</span></div></div>
      ${myMsr.some(x => (Date.now() - new Date(x.date)) / 864e5 > 180) ? '<p class="note-box">One saved measurement is over 180 days old. Please re-measure before your next custom order — <a href="' + link('book') + '">book a visit</a> or use the <a href="' + link('measure-guide') + '">measure guide</a>.</p>' : ''}
      <h3>Latest orders</h3>${myOrders.slice(0, 3).map(o => orderRow(o)).join('') || '<p>No orders yet.</p>'}
      <h3>Saved measurements</h3>${myMsr.map(x => `<div class="order-row"><span><b>${esc(x.profile)}</b> · ${x.date} · ${esc(x.fit)}</span><a class="btn btn-ghost" href="${link('account/measurements')}">View</a></div>`).join('')}`;
  } else if (view === 'orders') {
    body = myOrders.length ? myOrders.map(o => orderRow(o, true)).join('') : '<p>No orders yet.</p>';
  } else if (view === 'tracking') {
    body = myOrders.length ? myOrders.map(o => trackResultHTML(o)).join('') : '<p>No orders to track.</p>';
  } else if (view === 'measurements') {
    body = myMsr.map(x => `<article class="card msr-card"><div class="card-body"><h3>${esc(x.profile)}</h3>
      <p>${x.date} · ${esc(x.fit)} · by ${esc(staffOf(x.staffId)?.name || '')} · ${x.adminApproved ? 'Approved' : 'Pending approval'}</p>
      ${(Date.now() - new Date(x.date)) / 864e5 > 180 ? `<p class="note-box">This measurement is ${Math.round((Date.now() - new Date(x.date)) / 864e5)} days old (over 180). Please re-measure for a correct fit. <a href="${link('measure-guide')}">Measure guide</a> · <a href="${link('book')}">Book a visit</a></p>` : `<p class="price-note">Valid for ${Math.max(0, 180 - Math.round((Date.now() - new Date(x.date)) / 864e5))} more days.</p>`}
      <button class="btn btn-ghost" data-action="msr-show" data-id="${x.id}">Show values</button>
      <div class="msr-values" id="msr-${x.id}" hidden>${Object.entries(DATA.measureGroups).map(([g, fields]) => `<h4>${g}</h4><div class="msr-grid">${fields.map(f => `<span>${f}<b>${x.values[g + '.' + f]}″</b></span>`).join('')}</div>`).join('')}
      <h4>Version history</h4>${x.history.map(h => `<p class="price-note">v${h.version} · ${h.date} · ${esc(h.by)} · ${esc(h.note)}</p>`).join('')}
      <button class="btn btn-ghost danger" data-action="msr-delete" data-id="${x.id}">Delete measurement</button></div>
      <p class="price-note">Measurements are private. In the live store they are visible only to you and your assigned staff.</p></div></article>`).join('') || '<p>No measurements saved.</p>';
  } else if (view === 'measurement-card') {
    const x = myMsr[0];
    body = x ? `<div class="measure-card"><h3>Measurement card — ${esc(cust.name)}</h3>
      <p>${esc(x.profile)} · ${x.date} · ${esc(x.fit)} · Demo card</p>
      ${Object.entries(DATA.measureGroups).map(([g, fields]) => `<h4>${g}</h4><div class="msr-grid">${fields.map(f => `<span>${f}<b>${x.values[g + '.' + f]}″</b></span>`).join('')}</div>`).join('')}
      <p class="price-note">Show this card at the outlet, or share it with your tailor. Measurements are private demo data.</p>
      <div class="card-actions"><button class="btn btn-maroon" data-action="print-card">Print card</button>
      <button class="btn btn-ghost" data-action="share-card" data-text="${esc(`Dola Fashion measurement card — ${cust.name}, ${x.profile}, ${x.date}. Bust ${x.values['Upper Body.Bust']}in, Waist ${x.values['Upper Body.Waist']}in, Hip ${x.values['Upper Body.Hip']}in (demo)`)}">Share card</button></div></div>`
      : '<p>No measurements saved yet. <a href="' + link('measure-guide') + '">Use the measure guide</a>.</p>';
  } else if (view === 'loyalty') {
    const log = (db.loyaltyLog || []).filter(l => l.customerId === 'C-1001').slice().reverse();
    body = `<div class="stat-grid"><div class="stat-card"><b>${cust.loyaltyPoints || 0}</b><span>Points balance (demo)</span></div>
      <div class="stat-card"><b>${money(Math.floor((cust.loyaltyPoints || 0) / 100) * 50)}</b><span>Worth at checkout</span></div></div>
      <p>Earn 1 point per ৳100 of an order total. Redeem 100 points = ৳50, up to 20% of the subtotal after coupon.</p>
      <h3>Points history</h3>${log.length ? log.map(l => `<div class="order-row"><span>${l.date} · ${esc(l.kind)} · ${esc(l.orderId || '')}</span><b>${l.points > 0 ? '+' : ''}${l.points} pts</b></div>`).join('') : '<p>No points activity yet. Points appear here after demo orders.</p>'}`;
  } else if (view === 'gift-cards') {
    const mine = (db.giftCards || []).filter(g => g.customerId === 'C-1001');
    body = `${mine.length ? mine.map(g => `<div class="order-row"><span><b>${esc(g.code)}</b> · ${esc(g.status)} · bought ${g.date}${g.recipient ? ` · for ${esc(g.recipient)}` : ''}</span><b>${money(g.balance)}</b></div>`).join('') : '<p>No gift cards yet.</p>'}
      <p><a class="btn btn-maroon" href="${link('gift-cards')}">Buy a gift card</a></p>`;
  } else if (view === 'designs') {
    const seen = new Set(); const mine = myBookings.filter(b => b.designId && !seen.has(b.designId) && seen.add(b.designId));
    body = mine.length ? `<div class="grid">${mine.map(b => designCard(designOf(b.designId))).join('')}</div>` : '<p>No saved designs yet. Designs from your bookings appear here.</p>';
  } else if (view === 'appointments') {
    body = myBookings.map(b => `<div class="order-row"><span><b>${b.id}</b> · ${esc(DATA.serviceLabel[b.mode])} · ${b.date} · ${esc(b.slot)}</span><span class="status-chip">${esc(b.status)}</span>
      ${b.status !== 'Completed' && b.status !== 'Cancelled' ? `<button class="btn btn-ghost" data-action="appt-reschedule" data-id="${b.id}">Reschedule</button><button class="btn btn-ghost danger" data-action="appt-cancel" data-id="${b.id}">Cancel</button>` : ''}</div>`).join('') || '<p>No appointments.</p>';
  } else if (view === 'wishlist') {
    body = ui.wishlist.length ? `<div class="grid">${ui.wishlist.map(productOf).filter(Boolean).map(productCard).join('')}</div>` : '<p>Wishlist is empty.</p>';
  } else if (view === 'profile') {
    body = `<form data-form="profile"><label>Full name *</label><input name="name" value="${esc(cust.name)}"><small class="field-err" data-err="name"></small>
    <label>Phone *</label><input name="phone" value="${esc(cust.phone)}"><small class="field-err" data-err="phone"></small>
    <label>Email *</label><input name="email" type="email" value="${esc(cust.email)}"><small class="field-err" data-err="email"></small>
    <label>Area</label><select name="area">${DATA.homeZones.map(a => `<option ${cust.area === a ? 'selected' : ''}>${a}</option>`).join('')}</select>
    <h3>Fit preferences</h3>
    <label>Preferred fit</label><select name="fit">${['Slim Fit', 'Regular Fit', 'Loose Fit'].map(f => `<option ${cust.fitPrefs?.fit === f ? 'selected' : ''}>${f}</option>`).join('')}</select>
    <label>Sleeve preference</label><select name="sleevePref">${DATA.sleeves.map(s => `<option ${cust.fitPrefs?.sleeve === s.name ? 'selected' : ''}>${s.name}</option>`).join('')}</select>
    <label>Fit note for our tailors</label><input name="fitNote" value="${esc(cust.fitPrefs?.note || '')}" placeholder="e.g. Keep side slits modest">
    <button class="btn btn-maroon" type="submit">Save changes (demo)</button></form>`;
  } else if (view === 'addresses') {
    const list = db.addresses.filter(a => a.customerId === 'C-1001');
    body = list.map(a => `<div class="order-row"><span><b>${esc(a.label)}</b> · ${esc(a.line)}, ${esc(a.area)} ${a.isDefault ? '· Default' : ''}</span>
      <span><button class="btn btn-ghost" data-action="addr-default" data-id="${a.id}">Make default</button><button class="btn btn-ghost danger" data-action="addr-delete" data-id="${a.id}">Delete</button></span></div>`).join('') +
      `<form data-form="address"><h3>Add address</h3><label>Label *</label><input name="label" placeholder="Home"><small class="field-err" data-err="label"></small>
      <label>Address *</label><input name="line" placeholder="House, road, block"><small class="field-err" data-err="line"></small>
      <label>Area *</label><select name="area">${DATA.homeZones.map(a => `<option>${a}</option>`).join('')}</select>
      <button class="btn btn-maroon" type="submit">Add address</button></form>`;
  } else if (view === 'payments') {
    const pays = db.payments.filter(p => p.customerId === 'C-1001').sort((a, b) => b.date.localeCompare(a.date));
    body = `<div class="table-wrap"><table><thead><tr><th>Date</th><th>Order</th><th>Method</th><th>Kind</th><th>Amount</th></tr></thead><tbody>${pays.map(p => `<tr><td>${p.date}</td><td>${p.orderId}</td><td>${esc(p.method)}</td><td>${esc(p.kind)}</td><td>${money(p.amount)}</td></tr>`).join('')}</tbody></table></div><p class="price-note">Demo payment records.</p>`;
  } else if (view === 'returns') {
    const reqs = db.requests.filter(x => x.customerId === 'C-1001');
    body = reqs.map(x => `<div class="order-row"><span><b>${x.id}</b> · ${esc(x.kind)} · ${esc(x.orderId)}<br><small>${esc(x.reason)}</small></span><span class="status-chip">${esc(x.status)}</span></div>`).join('') +
      `<form data-form="request"><h3>New request</h3><label>Order *</label><select name="orderId">${myOrders.map(o => `<option>${o.id}</option>`).join('')}</select>
      <label>Type *</label><select name="kind"><option>Alteration</option><option>Exchange</option><option>Return</option></select>
      <label>Reason *</label><textarea name="reason" rows="3"></textarea><small class="field-err" data-err="reason"></small>
      <button class="btn btn-maroon" type="submit">Submit request</button>
      <p class="price-note">Ready items: exchange within 3 days. Custom: free fit alteration within 7 days. Damaged/wrong items: free pickup.</p></form>`;
  } else if (view === 'support') {
    const tks = db.tickets.filter(x => x.customerId === 'C-1001');
    body = tks.map(t => `<article class="card"><div class="card-body"><h3>${esc(t.subject)}</h3><p>${esc(t.message)}</p><small>${t.date} · ${esc(t.status)}</small>${t.reply ? `<p class="review-reply"><b>Dola Fashion:</b> ${esc(t.reply)}</p>` : ''}</div></article>`).join('') +
      `<form data-form="ticket"><h3>New support ticket</h3><label>Subject *</label><input name="subject"><small class="field-err" data-err="subject"></small>
      <label>Message *</label><textarea name="message" rows="3"></textarea><small class="field-err" data-err="message"></small>
      <button class="btn btn-maroon" type="submit">Send ticket</button></form>`;
  }
  return layout('account', `${sectionHead('Account', `Hello, <em>${esc(cust.name.split(' ')[0])}</em>`, 'Demo customer account — all data on this page is demo data.')}
  <div class="account-layout"><aside class="account-nav">${ACCOUNT_VIEWS.map(([v, l]) => `<a href="${link('account/' + v)}" class="${view === v ? 'on' : ''}">${l}</a>`).join('')}
  <a href="${link('shop')}">← Back to shop</a></aside><div class="account-main">${body}</div></div>`);
}
function orderRow(o, detail = false) {
  const { flow, i } = trackStageIndex(o);
  return `<article class="card order-card"><div class="card-body">
    <div class="order-head"><b>${o.id}</b><span class="status-chip">${esc(o.status)}</span></div>
    <p>${o.items.map(x => `${esc(x.name)} (${esc(x.size)} × ${x.qty})`).join(', ')}</p>
    <p class="price-note">${o.date} · ${esc(o.channel)} · ${esc(o.method)} · Total ${money(o.total)} · Paid ${money(o.paid)}${o.total - o.paid > 0 ? ` · Due ${money(o.total - o.paid)}` : ''} · Demo order</p>
    <div class="track-line small">${flow.map((s, k) => `<div class="track-step ${k <= i ? 'done' : ''}"><span class="track-dot">${k <= i ? '✓' : k + 1}</span><small>${s}</small></div>`).join('')}</div>
    ${detail ? `<div class="builder-sum"><div><span>Subtotal</span><b>${money(o.subtotal)}</b></div>${o.discount ? `<div><span>Discount</span><b>−${money(o.discount)}</b></div>` : ''}${o.visitFee ? `<div><span>Home visit</span><b>${money(o.visitFee)}</b></div>` : ''}<div><span>Delivery</span><b>${money(o.deliveryFee)}</b></div><div class="total"><span>Total</span><b>${money(o.total)}</b></div></div>` : ''}
  </div></article>`;
}

/* ============ ADMIN / POS / STAFF (অ্যাডমিন) ============ */
const maskPhone = p => p && p.length > 6 ? p.slice(0, 3) + '•••••' + p.slice(-3) : '•••';
function adminShell(moduleId, main) {
  const groups = {};
  DATA.modules.forEach(([id, label, g]) => { if (can(id)) (groups[g] = groups[g] || []).push([id, label]); });
  return `<div class="demo-banner">Demo website — orders, bookings and payments are simulated. Demo imagery.</div>
  <div class="admin-layout">
    <aside class="admin-side">
      <a class="admin-logo" href="${link('')}"><img src="${asset('dola-logo-transparent.png')}" alt="Dola Fashion"></a>
      <p class="admin-role">Viewing as <b>${esc(roleLabel())}</b> (demo)</p>
      ${Object.entries(groups).map(([g, ms]) => `<h5>${g}</h5>${ms.map(([id, l]) => `<a href="${link('admin/' + id)}" class="${moduleId === id ? 'on' : ''}">${l}</a>`).join('')}`).join('')}
      ${can('pos') ? `<h5>Store</h5><a href="${link('pos')}" class="${moduleId === 'pos' ? 'on' : ''}">POS Billing</a>` : ''}
      <a href="${link('')}">← Back to store</a>
    </aside>
    <main class="admin-main">${main}</main>
  </div>${roleSwitcherHTML()}${cookieHTML()}`;
}
function adminDenied(moduleId) {
  return adminShell(moduleId, `<div class="note-box big"><h2>No access</h2><p>The <b>${esc(roleLabel())}</b> role cannot open this module in the demo permission matrix. Switch role with “View the demo as”.</p></div>`);
}
function tbl(headers, rows) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('') || `<tr><td colspan="${headers.length}">No records.</td></tr>`}</tbody></table></div>`;
}
function barChart(data, label) {
  const max = Math.max(...data.map(d => d[1]), 1);
  return `<div class="chart"><h4>${esc(label)}</h4><div class="bars">${data.map(([l, v]) => `<div class="bar-col"><div class="bar" style="height:${Math.max(4, v / max * 100)}%"><span>${money(v)}</span></div><small>${esc(l)}</small></div>`).join('')}</div></div>`;
}
function monthKey(d) { return d.slice(0, 7); }
function lastMonths(n) { const out = []; const now = new Date(); for (let i = n - 1; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); out.push(iso(d).slice(0, 7)); } return out; }
function adminView(moduleId) {
  if (!can(moduleId)) return adminDenied(moduleId);
  const edit = can(moduleId, 'edit');
  const q = (ui.adminQ || '').toLowerCase();
  const searchBox = `<div class="admin-tools"><input type="search" placeholder="Search…" value="${esc(ui.adminQ)}" data-input="admin-q">${edit ? '' : '<span class="status-chip">View only</span>'}</div>`;
  let main = '';
  const head = t => `<div class="admin-head"><h2>${t}</h2><span class="status-chip">Demo data</span></div>${searchBox}`;
  if (moduleId === 'dashboard') {
    const revenue = db.payments.reduce((a, p) => a + p.amount, 0);
    const months = lastMonths(6).map(mk => [mk, db.payments.filter(p => monthKey(p.date) === mk).reduce((a, p) => a + p.amount, 0)]);
    const low = db.items.filter(i => i.stock <= i.reorder);
    main = head('Dashboard') + `<div class="stat-grid">
      <div class="stat-card"><b>${money(revenue)}</b><span>Total revenue (demo)</span></div>
      <div class="stat-card"><b>${db.orders.length}</b><span>Orders</span></div>
      <div class="stat-card"><b>${db.customers.length}</b><span>Customers</span></div>
      <div class="stat-card"><b>${db.bookings.filter(b => b.date === todayISO()).length}</b><span>Visits today</span></div>
      <div class="stat-card"><b>${db.jobs.filter(j => !j.released).length}</b><span>Jobs in production</span></div>
      <div class="stat-card"><b>${low.length}</b><span>Low-stock items</span></div>
      <div class="stat-card"><b>${(db.loyaltyLog || []).reduce((a, l) => a + Math.max(0, l.points), 0)}</b><span>Loyalty points issued (demo)</span></div>
      <div class="stat-card"><b>${(db.qa || []).filter(q => q.status === 'Pending').length}</b><span>Q&amp;A pending</span></div></div>
      ${barChart(months, 'Revenue by month')}
      <h3>Recent orders</h3>${tbl(['Order', 'Customer', 'Total', 'Status', 'Date'], db.orders.slice(-8).reverse().map(o => `<tr><td>${o.id}</td><td>${esc(customerOf(o.customerId)?.name || 'Guest')}</td><td>${money(o.total)}</td><td><span class="status-chip">${esc(o.status)}</span></td><td>${o.date}</td></tr>`))}
      <h3>Notices</h3>${db.notices.map(x => `<p class="note-box">${esc(x.text)} <small>(${x.date})</small></p>`).join('')}`;
  } else if (moduleId === 'customers') {
    const seg = c => { const os = db.orders.filter(o => o.customerId === c.id); if (c.abandoned) return 'Abandoned Cart'; if (!os.length) return 'New'; if (os.some(o => o.type === 'custom')) return 'Custom Order'; if (os.reduce((a, o) => a + o.total, 0) > 15000) return 'Premium'; return 'Repeat'; };
    const list = db.customers.filter(c => !q || c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
    main = head('Customer Management') + tbl(['ID', 'Name', 'Phone', 'Area', 'Segment', 'Orders', 'Spent', ''], list.map(c => {
      const os = db.orders.filter(o => o.customerId === c.id);
      return `<tr><td>${c.id}</td><td>${esc(c.name)}</td><td>${ui.role === 'super-admin' ? esc(c.phone) : maskPhone(c.phone)}</td><td>${esc(c.area)}</td><td>${seg(c)}</td><td>${os.length}</td><td>${money(os.reduce((a, o) => a + o.total, 0))}</td><td><button class="btn btn-ghost" data-action="cust-view" data-id="${c.id}">View</button></td></tr>`;
    })) + (edit ? `<form data-form="customer"><h3>Add customer (demo)</h3><label>Name *</label><input name="name"><small class="field-err" data-err="name"></small><label>Phone *</label><input name="phone"><small class="field-err" data-err="phone"></small><label>Area</label><select name="area">${DATA.homeZones.map(a => `<option>${a}</option>`).join('')}</select><button class="btn btn-maroon" type="submit">Add customer</button></form>` : '');
  } else if (moduleId === 'bookings' || moduleId === 'assignment') {
    const list = db.bookings.filter(b => !q || b.id.toLowerCase().includes(q) || b.name.toLowerCase().includes(q)).sort((a, b) => b.date.localeCompare(a.date));
    main = head(moduleId === 'bookings' ? 'Booking Management' : 'Staff Assignment') + tbl(['Booking', 'Customer', 'Service', 'Date / slot', 'Area', 'Staff', 'Status', ''], list.map(b => `<tr><td>${b.id}</td><td>${esc(b.name)}</td><td>${DATA.serviceLabel[b.mode]}</td><td>${b.date}<br><small>${esc(b.slot)}</small></td><td>${esc(b.area)}</td>
      <td>${edit ? `<select data-change="assign" data-id="${b.id}">${db.staff.filter(s => s.job === 'Measurement').map(s => `<option value="${s.id}" ${b.staffId === s.id ? 'selected' : ''}>${esc(s.name)}${s.zones.includes(b.area) ? ' ★' : ''}</option>`).join('')}</select>` : esc(staffOf(b.staffId)?.name || '')}</td>
      <td><span class="status-chip">${esc(b.status)}</span></td><td><button class="btn btn-ghost" data-action="booking-view" data-id="${b.id}">View</button></td></tr>`)) +
      '<p class="price-note">★ = staff covers this area. Assignment checks area coverage in the demo.</p>' +
      `<h3>Video consultations</h3>${tbl(['ID', 'Name', 'Phone', 'Date / slot', 'Note', 'Status'], (db.consults || []).map(c => `<tr><td>${c.id}</td><td>${esc(c.name)}</td><td>${esc(c.phone)}</td><td>${c.date}<br><small>${esc(c.slot)}</small></td><td>${esc(c.note)}</td><td><span class="status-chip">${esc(c.status)}</span></td></tr>`))}
      <h3>Swatch kit requests</h3>${tbl(['ID', 'Name', 'Phone', 'Fabrics', 'Landmark', 'Status'], (db.swatches || []).map(s => `<tr><td>${s.id}</td><td>${esc(s.name)}</td><td>${esc(s.phone)}</td><td>${s.fabrics.map(esc).join(', ')}</td><td>${esc(s.landmark)}</td><td><span class="status-chip">${esc(s.status)}</span></td></tr>`))}`;
  } else if (moduleId === 'measurements') {
    main = head('Measurement Management') + tbl(['ID', 'Customer', 'Profile', 'Date', 'By', 'Customer OK', 'Admin OK', ''], db.measurements.map(x => `<tr><td>${x.id}</td><td>${esc(customerOf(x.customerId)?.name || '')}</td><td>${esc(x.profile)}</td><td>${x.date}</td><td>${esc(staffOf(x.staffId)?.name || '')}</td><td>${x.customerApproved ? 'Yes' : 'No'}</td><td>${x.adminApproved ? 'Yes' : 'Pending'}</td>
      <td><button class="btn btn-ghost" data-action="msr-admin-view" data-id="${x.id}">Values</button>${edit && !x.adminApproved ? `<button class="btn btn-maroon" data-action="msr-approve" data-id="${x.id}">Approve</button>` : ''}</td></tr>`));
  } else if (moduleId === 'products') {
    const list = db.products.filter(p => !q || p.name.toLowerCase().includes(q));
    main = head('Product Management') + tbl(['SKU', 'Name', 'Category', 'Price', 'Sale', 'Stock S/M/L/XL', 'Active', ''], list.map(p => `<tr><td>${p.sku}</td><td>${esc(p.name)}</td><td>${esc(p.category)}</td>
      <td>${edit ? `<input class="mini" type="number" value="${p.price}" data-change="prod-price" data-id="${p.id}">` : money(p.price)}</td><td>${money(salePrice(p))}</td>
      <td>${DATA.sizes.map(z => `${z}:${p.stock[z]}`).join(' ')}</td><td>${p.active ? 'Yes' : 'No'}</td>
      <td>${edit ? `<button class="btn btn-ghost" data-action="prod-toggle" data-id="${p.id}">${p.active ? 'Hide' : 'Show'}</button>` : ''}</td></tr>`)) +
      `<h3>Back-in-stock alerts</h3>${tbl(['Product', 'Size', 'Phone', 'Date', 'Notified'], (db.stockAlerts || []).map(s => `<tr><td>${esc(productOf(s.productId)?.name || s.productId)}</td><td>${esc(s.size)}</td><td>${esc(s.phone)}</td><td>${s.date}</td><td>${s.notified ? 'Yes' : 'No'}</td></tr>`))}` +
      (edit ? `<form data-form="product"><h3>Add product (demo)</h3><label>Name *</label><input name="name"><small class="field-err" data-err="name"></small><label>Category</label><select name="category">${db.categories.map(c => `<option>${esc(c.name)}</option>`).join('')}</select><label>Price (৳) *</label><input name="price" type="number" min="1"><small class="field-err" data-err="price"></small><button class="btn btn-maroon" type="submit">Add product</button></form>` : '');
  } else if (moduleId === 'categories') {
    main = head('Category Management') + tbl(['Category', 'Blurb', 'Products', 'Active', ''], db.categories.map(c => `<tr><td>${esc(c.name)}</td><td>${esc(c.blurb)}</td><td>${db.products.filter(p => p.category === c.name).length}</td><td>${c.active ? 'Yes' : 'No'}</td><td>${edit ? `<button class="btn btn-ghost" data-action="cat-toggle" data-id="${esc(c.id)}">${c.active ? 'Hide' : 'Show'}</button>` : ''}</td></tr>`));
  } else if (moduleId === 'designs') {
    main = head('Design Gallery Management') + tbl(['ID', 'Name', 'Category', 'Fabric', 'From price', 'Active', ''], db.designs.map(d => `<tr><td>${d.id}</td><td>${esc(d.name)}</td><td>${esc(d.category)}</td><td>${esc(d.fabric)}</td>
      <td>${edit ? `<input class="mini" type="number" value="${d.price}" data-change="design-price" data-id="${d.id}">` : money(d.price)}</td><td>${d.active ? 'Yes' : 'No'}</td>
      <td>${edit ? `<button class="btn btn-ghost" data-action="design-toggle" data-id="${d.id}">${d.active ? 'Hide' : 'Show'}</button>` : ''}</td></tr>`)) +
      '<p class="price-note">Design “from” price = stitching + its fabric + design premium. Changing it updates shop cards and booking totals together.</p>';
  } else if (moduleId === 'orders') {
    const list = db.orders.filter(o => !q || o.id.toLowerCase().includes(q)).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 40);
    main = head('Order Management') + tbl(['Order', 'Customer', 'Type', 'Total', 'Paid', 'Status', ''], list.map(o => {
      const flow = o.type === 'custom' ? DATA.flows.custom : DATA.flows.ready; const i = flow.indexOf(o.status);
      return `<tr><td>${o.id}</td><td>${esc(customerOf(o.customerId)?.name || 'Guest')}</td><td>${o.type}</td><td>${money(o.total)}</td><td>${money(o.paid)}</td><td><span class="status-chip">${esc(o.status)}</span></td>
      <td>${edit && o.status === 'Awaiting confirmation call' ? `<button class="btn btn-gold" data-action="order-confirm" data-id="${o.id}">Confirm (after call)</button>` : ''}${edit && i >= 0 && i < flow.length - 1 ? `<button class="btn btn-maroon" data-action="order-advance" data-id="${o.id}">→ ${flow[i + 1]}</button>` : ''}${edit && o.paid > o.refunded ? `<button class="btn btn-ghost" data-action="order-refund" data-id="${o.id}">Refund</button>` : ''}</td></tr>`;
    }));
  } else if (moduleId === 'production') {
    main = head('Production Management') + db.jobs.map(j => {
      const qcDone = Object.values(j.qc).filter(Boolean).length;
      return `<article class="card job-card"><div class="card-body"><div class="order-head"><b>${j.id} · ${esc(j.title)}</b><span class="status-chip">${DATA.stages[j.stage]}</span></div>
      <p class="price-note">Order ${j.orderId} · ${esc(customerOf(j.customerId)?.name || '')} · Tailor ${esc(staffOf(j.tailorId)?.name || '')} · Due ${j.due}${j.due < todayISO() && !j.released ? ' · <b class="danger-txt">Overdue</b>' : ''}</p>
      <div class="track-line small">${DATA.stages.map((s, k) => `<div class="track-step ${k <= j.stage ? 'done' : ''}"><span class="track-dot">${k <= j.stage ? '✓' : k + 1}</span><small>${s}</small></div>`).join('')}</div>
      <p>Materials: ${j.materialsAllocated ? 'Allocated' : 'Not allocated'} · Material cost ${money(j.materialCost)} · Labour ${money(j.laborCost)} · QC ${qcDone}/7 · Supervisor ${j.supervisorApproved ? 'approved' : 'pending'}</p>
      <div class="qc-grid">${DATA.qcChecks.map(c => `<label class="check"><input type="checkbox" data-change="qc" data-id="${j.id}" data-c="${esc(c)}" ${j.qc[c] ? 'checked' : ''} ${edit ? '' : 'disabled'}> ${c}</label>`).join('')}</div>
      ${edit ? `<div class="card-actions">${!j.materialsAllocated ? `<button class="btn btn-ghost" data-action="job-allocate" data-id="${j.id}">Allocate materials</button>` : ''}${j.stage < 9 ? `<button class="btn btn-maroon" data-action="job-advance" data-id="${j.id}">Advance to ${DATA.stages[j.stage + 1]}</button>` : ''}${j.stage >= 7 && !j.supervisorApproved ? `<button class="btn btn-gold" data-action="job-approve" data-id="${j.id}">Supervisor approve</button>` : ''}${j.supervisorApproved && !j.released ? `<button class="btn btn-maroon" data-action="job-release" data-id="${j.id}">Release for delivery</button>` : ''}</div>` : ''}
      <details><summary>Stage log</summary>${j.log.map(l => `<p class="price-note">${l.date} · ${esc(l.stage)} · ${esc(l.by)}</p>`).join('')}</details>
      </div></article>`;
    }).join('');
  } else if (moduleId === 'inventory') {
    main = head('Inventory Management') + tbl(['ID', 'Item', 'Category', 'Stock', 'Reorder at', 'Avg cost', 'Supplier', ''], db.items.map(i => `<tr class="${i.stock <= i.reorder ? 'low-row' : ''}"><td>${i.id}</td><td>${esc(i.name)}</td><td>${esc(i.category)}</td>
      <td>${edit ? `<input class="mini" type="number" value="${i.stock}" data-change="inv-stock" data-id="${i.id}"> ${i.unit}` : `${i.stock} ${i.unit}`}</td><td>${i.reorder}</td><td>${money(i.avgCost)}</td><td>${esc(db.suppliers.find(s => s.id === i.supplierId)?.name || '')}</td><td>${i.stock <= i.reorder ? '<span class="status-chip warn">Low</span>' : ''}</td></tr>`)) +
      `<h3>Stock ledger</h3>${tbl(['Date', 'Item', 'Type', 'Qty', 'Ref'], db.ledger.slice().reverse().map(l => `<tr><td>${l.date}</td><td>${esc(db.items.find(i => i.id === l.itemId)?.name || l.itemId)}</td><td>${esc(l.type)}</td><td>${l.qty}</td><td>${esc(l.ref)}</td></tr>`))}`;
  } else if (moduleId === 'suppliers') {
    main = head('Supplier Management') + tbl(['Supplier', 'Contact', 'Area', 'Supplies'], db.suppliers.map(s => `<tr><td>${esc(s.name)}</td><td>${esc(s.contact)}</td><td>${esc(s.area)}</td><td>${esc(s.supplies)}</td></tr>`)) +
      `<h3>Purchase orders</h3>${tbl(['PO', 'Supplier', 'Item', 'Qty', 'Status', ''], db.pos.map(p => `<tr><td>${p.id}</td><td>${esc(db.suppliers.find(s => s.id === p.supplierId)?.name || '')}</td><td>${esc(db.items.find(i => i.id === p.itemId)?.name || '')}</td><td>${p.qty}</td><td><span class="status-chip">${esc(p.status)}</span></td><td>${edit && p.status === 'Ordered' ? `<button class="btn btn-maroon" data-action="po-receive" data-id="${p.id}">Receive stock</button>` : ''}</td></tr>`))}` +
      (edit ? `<form data-form="po"><h3>New purchase order</h3><label>Supplier</label><select name="supplierId">${db.suppliers.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select><label>Item</label><select name="itemId">${db.items.map(i => `<option value="${i.id}">${esc(i.name)}</option>`).join('')}</select><label>Qty *</label><input name="qty" type="number" min="1"><small class="field-err" data-err="qty"></small><button class="btn btn-maroon" type="submit">Create PO</button></form>` : '');
  } else if (moduleId === 'delivery') {
    const list = db.orders.filter(o => ['Delivery', 'Shipped', 'Ready for Delivery', 'Processing'].includes(o.status) || (o.type === 'custom' && o.status === 'Packaging'));
    main = head('Delivery Management') + tbl(['Order', 'Customer', 'Area', 'Total', 'Due', 'Status', ''], list.map(o => `<tr><td>${o.id}</td><td>${esc(customerOf(o.customerId)?.name || 'Guest')}</td><td>${esc(o.area)}</td><td>${money(o.total)}</td><td>${money(o.total - o.paid)}</td><td><span class="status-chip">${esc(o.status)}</span></td>
      <td>${edit ? `<button class="btn btn-maroon" data-action="deliver" data-id="${o.id}">Mark delivered</button>` : ''}</td></tr>`)) +
      `<p class="price-note">Riders: ${db.staff.filter(s => s.job === 'Rider').map(s => `${esc(s.name)} (${s.zones.join(', ')})`).join(' · ')}</p>`;
  } else if (moduleId === 'finance') {
    const rev = db.payments.reduce((a, p) => a + p.amount, 0);
    const exp = db.expenses.reduce((a, e) => a + e.amount, 0);
    const months = lastMonths(6).map(mk => [mk, db.payments.filter(p => monthKey(p.date) === mk).reduce((a, p) => a + p.amount, 0)]);
    main = head('Finance Management') + `<div class="stat-grid"><div class="stat-card"><b>${money(rev)}</b><span>Payments received</span></div><div class="stat-card"><b>${money(exp)}</b><span>Expenses</span></div><div class="stat-card"><b>${money(rev - exp)}</b><span>Net (demo)</span></div><div class="stat-card"><b>${money(db.orders.reduce((a, o) => a + (o.total - o.paid), 0))}</b><span>Due from customers</span></div></div>
    ${barChart(months, 'Payments by month')}
    ${tbl(['Date', 'Order', 'Customer', 'Method', 'Kind', 'Amount'], db.payments.slice(-25).reverse().map(p => `<tr><td>${p.date}</td><td>${p.orderId}</td><td>${esc(customerOf(p.customerId)?.name || 'Guest')}</td><td>${esc(p.method)}</td><td>${esc(p.kind)}</td><td>${money(p.amount)}</td></tr>`))}`;
  } else if (moduleId === 'expenses') {
    main = head('Expense Management') + tbl(['Date', 'Head', 'Note', 'Amount'], db.expenses.slice().reverse().slice(0, 30).map(e => `<tr><td>${e.date}</td><td>${esc(e.head)}</td><td>${esc(e.note)}</td><td>${money(e.amount)}</td></tr>`)) +
      (edit ? `<form data-form="expense"><h3>Add expense</h3><label>Head</label><select name="head">${['Fabric', 'Labor', 'Salary', 'Rent', 'Electricity', 'Marketing', 'Packaging', 'Delivery', 'Other'].map(h => `<option>${h}</option>`).join('')}</select><label>Amount (৳) *</label><input name="amount" type="number" min="1"><small class="field-err" data-err="amount"></small><label>Note</label><input name="note"><button class="btn btn-maroon" type="submit">Add expense</button></form>` : '');
  } else if (moduleId === 'marketing') {
    main = head('Marketing Management') + `<h3>Coupons</h3>${tbl(['Code', 'Value', 'Min order', 'Uses', 'Active', ''], db.coupons.map(c => `<tr><td>${c.code}</td><td>${c.kind === 'percent' ? c.value + '%' : money(c.value)}</td><td>${money(c.min)}</td><td>${c.uses}</td><td>${c.active ? 'Yes' : 'No'}</td><td>${edit ? `<button class="btn btn-ghost" data-action="coupon-toggle" data-id="${c.code}">${c.active ? 'Deactivate' : 'Activate'}</button>` : ''}</td></tr>`))}
    ${edit ? `<form data-form="coupon-admin"><h3>New coupon</h3><label>Code *</label><input name="code"><small class="field-err" data-err="code"></small><label>Kind</label><select name="kind"><option value="percent">Percent %</option><option value="flat">Flat ৳</option></select><label>Value *</label><input name="value" type="number" min="1"><small class="field-err" data-err="value"></small><label>Minimum order</label><input name="min" type="number" min="0" value="0"><button class="btn btn-maroon" type="submit">Create coupon</button></form>` : ''}
    <h3>Gift cards</h3>${tbl(['Code', 'Amount', 'Balance', 'Status', 'Buyer', 'Date'], (db.giftCards || []).map(g => `<tr><td>${esc(g.code)}</td><td>${money(g.amount)}</td><td>${money(g.balance)}</td><td>${esc(g.status)}</td><td>${esc(g.buyer)}</td><td>${g.date}</td></tr>`))}
    <h3>Campaigns</h3>${tbl(['Campaign', 'Channel', 'Segment', 'Status', 'Reach', 'Spend', 'Revenue'], db.campaigns.map(c => `<tr><td>${esc(c.name)}</td><td>${esc(c.channel)}</td><td>${esc(c.segment)}</td><td>${esc(c.status)}</td><td>${c.reach}</td><td>${money(c.spend)}</td><td>${money(c.revenue)}</td></tr>`))}
    <h3>Leads</h3>${tbl(['Date', 'Name', 'Contact', 'Message', 'Handled', ''], db.leads.map(l => `<tr><td>${l.date}</td><td>${esc(l.name)}</td><td>${esc(l.contact)}</td><td>${esc(l.message)}</td><td>${l.handled ? 'Yes' : 'No'}</td><td>${edit && !l.handled ? `<button class="btn btn-ghost" data-action="lead-done" data-id="${l.id}">Mark handled</button>` : ''}</td></tr>`))}`;
  } else if (moduleId === 'reports') {
    const byCat = {}; db.orders.forEach(o => o.items.forEach(it => { byCat[it.category] = (byCat[it.category] || 0) + it.price * it.qty; }));
    const byChan = {}; db.orders.forEach(o => { byChan[o.channel] = (byChan[o.channel] || 0) + o.total; });
    const months = lastMonths(6).map(mk => [mk, db.orders.filter(o => monthKey(o.date) === mk).reduce((a, o) => a + o.total, 0)]);
    main = head('Reports & Analytics') + barChart(months, 'Order value by month') + barChart(Object.entries(byCat), 'Sales by category') + barChart(Object.entries(byChan), 'Sales by channel') +
      `<p class="price-note">All figures are computed live from demo orders and payments.</p>`;
  } else if (moduleId === 'reviews') {
    main = head('Reviews Management') + db.reviews.slice().reverse().map(rv => `<article class="card"><div class="card-body"><div class="stars">${stars(rv.rating)}</div><p>“${esc(rv.text)}”</p>
      <small>${esc(rv.name)} · ${esc(productOf(rv.productId)?.name || rv.productId)} · ${rv.date} · <span class="status-chip">${esc(rv.status)}</span> · Demo review</small>
      ${rv.reply ? `<p class="review-reply"><b>Reply:</b> ${esc(rv.reply)}</p>` : ''}
      ${rv.photo ? `<img class="review-photo" src="${rv.photo}" alt="Review photo (demo)">` : ''}
      ${edit ? `<div class="card-actions">${rv.status === 'Pending' ? `<button class="btn btn-maroon" data-action="rev-approve" data-id="${rv.id}">Approve</button><button class="btn btn-ghost danger" data-action="rev-reject" data-id="${rv.id}">Reject</button>` : ''}</div>
      <form data-form="rev-reply" data-id="${rv.id}"><input name="reply" placeholder="Reply to this review"><button class="btn btn-ghost" type="submit">Reply</button></form>` : ''}</div></article>`).join('') +
      `<h3>Product Q&amp;A</h3>${(db.qa || []).slice().reverse().map(q => `<article class="card"><div class="card-body"><p><b>Q:</b> ${esc(q.question)}</p><small>${esc(q.name)} · ${esc(productOf(q.productId)?.name || q.category)} · ${q.date} · <span class="status-chip">${esc(q.status)}</span></small>${q.answer ? `<p class="review-reply"><b>A:</b> ${esc(q.answer)}</p>` : ''}${edit && q.status === 'Pending' ? `<form data-form="qa-answer" data-id="${q.id}"><input name="answer" placeholder="Write the answer"><button class="btn btn-maroon" type="submit">Answer & publish</button></form>` : ''}</div></article>`).join('')}`;
  } else if (moduleId === 'content') {
    main = head('Website Content & SEO') + `<h3>Hero content</h3><form data-form="cms">
      <label>Announcement</label><input name="announcement" value="${esc(db.cms.announcement)}">
      <label>Hero title</label><input name="heroTitle" value="${esc(db.cms.heroTitle)}">
      <label>Hero text</label><textarea name="heroText" rows="2">${esc(db.cms.heroText)}</textarea>
      ${edit ? '<button class="btn btn-maroon" type="submit">Save content</button>' : ''}</form>
      <h3>SEO pages</h3>${tbl(['Path', 'Title', 'Description'], db.seo.map(s => `<tr><td>${esc(s.path)}</td><td>${edit ? `<input class="wide" value="${esc(s.title)}" data-change="seo-title" data-p="${esc(s.path)}">` : esc(s.title)}</td><td>${esc(s.description)}</td></tr>`))}
      <h3>Blog posts</h3>${tbl(['Slug', 'Title', 'Date'], DATA.posts.map(p => `<tr><td>${p.slug}</td><td>${esc(p.title)}</td><td>${p.date}</td></tr>`))}`;
  } else if (moduleId === 'roles') {
    const mods = [...DATA.modules.map(m => m[0]), 'pos'];
    main = head('Role & Permission Management') + `<div class="table-wrap"><table><thead><tr><th>Role</th>${mods.map(m => `<th>${m}</th>`).join('')}</tr></thead><tbody>
      ${Object.keys(db.permissions).map(role => `<tr><td>${esc(DATA.roles.find(r => r.id === role)?.label || role)}</td>${mods.map(m => `<td>${edit && role !== 'super-admin' ? `<select data-change="perm" data-role="${role}" data-m="${m}">${['none', 'view', 'edit'].map(v => `<option ${db.permissions[role][m] === v ? 'selected' : ''}>${v}</option>`).join('')}</select>` : db.permissions[role][m]}</td>`).join('')}</tr>`).join('')}
      </tbody></table></div><p class="price-note">Changes apply immediately in this demo.</p>`;
  } else if (moduleId === 'settings') {
    main = head('System Settings') + `<form data-form="settings"><label>Site name</label><input name="siteName" value="${esc(db.tracking.siteName)}">
    <label class="check"><input type="checkbox" name="pixelOn" ${db.tracking.pixelOn ? 'checked' : ''}> Meta Pixel (demo toggle)</label>
    <label class="check"><input type="checkbox" name="ga4On" ${db.tracking.ga4On ? 'checked' : ''}> Google Analytics (demo toggle)</label>
    <label class="check"><input type="checkbox" name="noindex" ${db.tracking.noindex ? 'checked' : ''}> Noindex (demo)</label>
    ${edit ? '<button class="btn btn-maroon" type="submit">Save settings</button>' : ''}</form>
    <h3>Demo data</h3><p>Reset restores all demo products, orders, bookings and settings.</p><button class="btn btn-ghost danger" data-action="reset-demo">Reset demo data</button>`;
  }
  return adminShell(moduleId, main);
}
function posView() {
  if (!can('pos')) return adminDenied('pos');
  const cart = ui.pos.cart;
  const subtotal = cart.reduce((a, l) => a + salePrice(productOf(l.pid)) * l.qty, 0);
  const total = Math.max(0, subtotal - ui.pos.discount);
  return adminShell('pos', `<div class="admin-head"><h2>POS Billing</h2><span class="status-chip">Demo till</span></div>
  <div class="pos-grid"><div class="pos-products">${db.products.filter(p => p.active).map(p => `<button class="pos-item" data-action="pos-add" data-id="${p.id}"><img src="${prodImg(p)}" alt=""><b>${esc(p.name)}</b><span>${money(salePrice(p))}</span></button>`).join('')}</div>
  <aside class="pos-cart"><h3>Bill</h3>
    ${cart.length ? cart.map((l, i) => { const p = productOf(l.pid); return `<div class="sum-line"><span>${esc(p.name)}<small>${esc(l.size)} × ${l.qty}</small></span><span class="qty"><button data-action="pos-qty" data-i="${i}" data-d="-1">−</button><button data-action="pos-qty" data-i="${i}" data-d="1">+</button></span><b>${money(salePrice(p) * l.qty)}</b></div>`; }).join('') : '<p class="empty">Tap a product to add it.</p>'}
    <label>Discount (৳)</label><input type="number" min="0" value="${ui.pos.discount}" data-input="pos-discount">
    <label>Payment</label><div class="chip-row">${['Cash on Delivery', 'bKash', 'Nagad', 'Card'].map(x => `<button class="chip ${ui.pos.method === x ? 'on' : ''}" data-action="pos-method" data-v="${x}">${x}</button>`).join('')}</div>
    <div class="builder-sum"><div><span>Subtotal</span><b>${money(subtotal)}</b></div><div><span>Discount</span><b>−${money(ui.pos.discount)}</b></div><div class="total"><span>Total</span><b>${money(total)}</b></div></div>
    <button class="btn btn-maroon btn-block" data-action="pos-checkout" ${cart.length ? '' : 'disabled'}>Complete sale & print receipt</button>
    <div id="pos-receipt"></div>
  </aside></div>`);
}
function staffView() {
  const me = staffOf(ui.staffId) || db.staff[0];
  const mine = db.bookings.filter(b => b.staffId === me.id && b.status !== 'Completed' && b.status !== 'Cancelled').sort((a, b) => a.date.localeCompare(b.date));
  return `<div class="demo-banner">Demo website — orders, bookings and payments are simulated. Demo imagery.</div>
  <div class="staff-layout">
    <header class="staff-head"><a href="${link('')}"><img src="${asset('dola-logo-transparent.png')}" alt="Dola Fashion"></a>
    <div><h2>Measurement staff app</h2><p>Viewing as <b>${esc(roleLabel())}</b> (demo)</p></div>
    <select data-change="staff-pick">${db.staff.filter(s => s.job === 'Measurement').map(s => `<option value="${s.id}" ${me.id === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></header>
    ${db.notices.filter(x => x.to === 'staff').map(x => `<p class="note-box">${esc(x.text)}</p>`).join('')}
    <h3>Today & upcoming assignments for ${esc(me.name)}</h3>
    ${mine.length ? mine.map(b => {
      const step = ui.staffStep[b.id] ?? b.step;
      return `<article class="card job-card"><div class="card-body">
      <div class="order-head"><b>${b.id}</b><span class="status-chip">${esc(b.status)}</span></div>
      <p>${esc(b.name)} · ${esc(b.area)} · ${b.date} · ${esc(b.slot)} · ${esc(b.category)}${b.designId ? ' · ' + esc(designOf(b.designId)?.name || '') : ''}</p>
      <div class="track-line small">${DATA.fieldSteps.map((s, k) => `<div class="track-step ${k < step ? 'done' : ''}"><span class="track-dot">${k < step ? '✓' : k + 1}</span><small>${s}</small></div>`).join('')}</div>
      ${step < 9 ? `<button class="btn btn-maroon" data-action="staff-step" data-id="${b.id}">Complete: ${DATA.fieldSteps[step]}</button>` : '<p class="price-note">Visit complete.</p>'}
      ${step >= 5 ? `<details><summary>Measurement form</summary><form data-form="staff-measure" data-id="${b.id}">
        ${Object.entries(DATA.measureGroups).map(([g, fields]) => `<h4>${g}</h4><div class="msr-form-grid">${fields.map(f => `<label>${f}<input type="number" step="0.1" name="${g}.${f}" value="${DATA.measureDefaults[g + '.' + f]}"></label>`).join('')}</div>`).join('')}
        <label>Fit preference</label><select name="fit"><option>Regular Fit</option><option>Slim Fit</option><option>Loose Fit</option></select>
        <label>Notes</label><input name="notes" placeholder="Keep side slits modest">
        <button class="btn btn-gold" type="submit">Submit measurement</button></form></details>` : ''}
      </div></article>`;
    }).join('') : '<p class="empty">No open assignments.</p>'}
    <p><a href="${link('')}">← Back to store</a></p>
  </div>${roleSwitcherHTML()}${cookieHTML()}`;
}

/* ============ ROUTER ============ */
/* ===== রাউটার (নিরাপদ প্যারামিটারসহ) ===== */
function currentRoute() {
  if (typeof window !== 'undefined' && window.ROUTE != null) return window.ROUTE;
  try {
    let basePath = '/';
    if (__scriptSrc) { const u = new URL(__scriptSrc, location.href); basePath = u.pathname.slice(0, u.pathname.length - 'app.js'.length); }
    let p = location.pathname;
    if (basePath && p.startsWith(basePath)) p = p.slice(basePath.length);
    return p.replace(/\/index\.html$/, '').replace(/^\/+|\/+$/g, '');
  } catch (e) { return ''; }
}
const CANON = 'https://sajidmahmud24k-ai.github.io/dola-fashion-website/';
function applySEO(route) {
  const key = '/' + route;
  const s = db.seo.find(x => x.path === key) || db.seo.find(x => x.path === '/');
  let title = s.title, desc = s.description;
  if (route.startsWith('product/')) { const p = productOf(route.split('/')[1]); if (p) { title = `${p.name} | Dola Fashion`; desc = p.description; } }
  if (route.startsWith('blog/')) { const p = DATA.posts.find(x => x.slug === route.split('/')[1]); if (p) { title = `${p.title} | Dola Fashion`; desc = p.body[0]; } }
  if (route === 'dhaka-home-measurement') { title = 'ঢাকায় বাসায় মাপ | Dola Fashion'; desc = 'মহিলা কর্মী বাসায় এসে মাপ নেন — ঢাকার ৮ এলাকায়।'; }
  document.title = title;
  const set = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', val); };
  set('meta[name="description"]', desc); set('meta[property="og:title"]', title); set('meta[property="og:description"]', desc);
  injectJSONLD(route, title);
}
function injectJSONLD(route, title) {
  document.getElementById('dola-jsonld')?.remove();
  const url = CANON + (route ? route + '/' : '');
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: CANON }];
  if (route) {
    const parts = route.split('/');
    parts.forEach((part, i) => crumbs.push({ '@type': 'ListItem', position: i + 2, name: part.replace(/-/g, ' '), item: CANON + parts.slice(0, i + 1).join('/') + '/' }));
  }
  const graph = [{ '@type': 'BreadcrumbList', itemListElement: crumbs }];
  if (route === '' || route === 'home') {
    graph.push({ '@type': 'ClothingStore', name: 'Dola Fashion', url: CANON, logo: CANON + 'assets/dola-logo-transparent.png', telephone: '+8801892580609', priceRange: '৳৳', openingHours: 'Mo-Su 11:00-20:00', address: { '@type': 'PostalAddress', streetAddress: 'Jamuna Future Park, Kuril', addressLocality: 'Dhaka', addressCountry: 'BD' }, areaServed: DATA.homeZones });
  }
  if (route.startsWith('product/')) {
    const p = productOf(route.split('/')[1]);
    if (p) graph.push({ '@type': 'Product', name: p.name, image: CANON + 'assets/' + (PRODUCT_IMG[p.kind] || 'three-piece.jpg'), sku: p.sku, description: p.description, offers: { '@type': 'Offer', price: salePrice(p), priceCurrency: 'BDT', availability: Object.values(p.stock).some(v => v > 0) ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', url } });
  }
  if (route === 'faq') {
    graph.push({ '@type': 'FAQPage', mainEntity: DATA.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  }
  if (route.startsWith('blog/')) {
    const p = DATA.posts.find(x => x.slug === route.split('/')[1]);
    if (p) graph.push({ '@type': 'Article', headline: p.title, datePublished: p.date, author: { '@type': 'Organization', name: 'Dola Fashion' }, image: CANON + 'assets/' + p.img });
  }
  const el = document.createElement('script');
  el.type = 'application/ld+json'; el.id = 'dola-jsonld';
  el.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(el);
}
function sanitizeParams(params) {
  const cats = ['All', ...db.categories.map(c => c.name)];
  const cat = params.get('cat');
  if (cat && cats.includes(cat)) ui.shop.cat = cat;
  if (!cats.includes(ui.shop.cat)) ui.shop.cat = 'All';
  const occs = ['All', ...new Set(db.designs.map(d => d.occasion))];
  const occ = params.get('occasion');
  if (occ && occs.includes(occ)) ui.designFilter.occasion = occ;
  if (!occs.includes(ui.designFilter.occasion)) ui.designFilter.occasion = 'All';
  const design = params.get('design');
  if (design && designOf(design)) { ui.book = freshBook({ designId: design, designSource: 'gallery' }); const d = designOf(design); ui.book.category = d.category; ui.book.fabric = d.fabric; }
  const fabric = params.get('fabric');
  if (fabric && DATA.fabrics.some(f => f.name === fabric)) { ui.book = freshBook({ fabric, step: 4 }); }
  const w = params.get('w');
  if (w) {
    const ids = w.split(',').filter(id => productOf(id));
    ids.forEach(id => { if (!ui.wishlist.includes(id)) ui.wishlist.push(id); });
  }
}
function render() {
  const doRender = () => {
    try {
      const route = currentRoute();
      const params = new URLSearchParams(location.search);
      sanitizeParams(params);
      if (route.startsWith('product/')) {
        const pid = route.split('/')[1];
        if (productOf(pid)) { ui.recent = [pid, ...(ui.recent || []).filter(x => x !== pid)].slice(0, 8); }
      }
      let html;
      if (route === '' || route === 'home') html = homeView();
      else if (route === 'shop') html = shopView();
      else if (route.startsWith('product/')) html = productView(route.split('/')[1]);
      else if (route === 'designs') html = designsView();
      else if (route === 'custom-dressmaking') html = customView();
      else if (route === 'book') html = bookView();
      else if (route === 'checkout') html = checkoutView();
      else if (route === 'bag') html = bagView();
      else if (route === 'wishlist') html = wishlistView();
      else if (route === 'track') html = trackView();
      else if (route === 'outlet') html = outletView();
      else if (route === 'blog') html = blogView();
      else if (route.startsWith('blog/')) html = postView(route.split('/')[1]);
      else if (route === 'contact') html = contactView();
      else if (route === 'faq') html = faqView();
      else if (route === 'collections/eid') html = collectionView('eid');
      else if (route === 'collections/boishakh') html = collectionView('boishakh');
      else if (route === 'wedding-planner') html = weddingPlannerView();
      else if (route === 'dhaka-home-measurement') html = dhakaHomeView();
      else if (route === 'video-consult') html = videoConsultView();
      else if (route === 'swatch-kit') html = swatchKitView();
      else if (route === 'style-quiz') html = styleQuizView();
      else if (route === 'measure-guide') html = measureGuideView();
      else if (route === 'gift-cards') html = giftCardsView();
      else if (DATA.pages[route]) html = infoView(route);
      else if (route.startsWith('account/')) html = accountView(route.split('/')[1] || 'overview');
      else if (route === 'account') html = accountView('overview');
      else if (route.startsWith('admin/')) html = adminView(route.split('/')[1] || 'dashboard');
      else if (route === 'pos') html = posView();
      else if (route === 'staff') html = staffView();
      else html = notFoundView();
      $('#app').innerHTML = html;
      document.documentElement.lang = route === 'dhaka-home-measurement' ? 'bn' : (ui.lang || 'en');
      document.body.classList.toggle('low-data', !!ui.lowData);
      applySEO(route);
      if (window.__lastRoute !== route) { window.__lastRoute = route; const lg = $('.logo'); if (lg && motionOK()) retrigger(lg, 'logo-shine'); }
      initReveal(); initThread(); initImages(); enhanceForms(); initMicro(); initGallery(); initDust(); initStoryXfade(); updateViewCart();
      updateScrollFX();
      window.scrollTo(0, 0);
    } catch (err) {
      if (!window.__errShown) {
        window.__errShown = true;
        const app = $('#app');
        if (app) app.innerHTML = '<div class="notfound"><h1>Something went wrong</h1><p>Please reload the page. Your demo bag and bookings are saved in this browser.</p><button class="btn btn-maroon" data-action="reload-page">Reload page</button></div>';
      }
    }
  };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try { document.startViewTransition(doRender); return; } catch (e) { /* fall through */ }
  }
  doRender();
}

function rerender() { save(); render(); }
function initReveal() {
  const els = $$('.reveal');
  const showInView = () => els.forEach(e => { const r = e.getBoundingClientRect(); if (r.top < innerHeight * 1.05 && r.bottom > 0) e.classList.add('in'); });
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.01 });
  els.forEach(e => io.observe(e));
  showInView(); setTimeout(showInView, 350); setTimeout(showInView, 1000);
}


/* ===== ছোট ছোট অ্যানিমেশন ও ইন্টারঅ্যাকশন ===== */
function initImages() {
  $$('.imgwrap').forEach(wrap => {
    const img = $('img', wrap);
    if (!img) { wrap.classList.remove('loading'); return; }
    const done = () => { wrap.classList.remove('loading'); img.classList.add('loaded'); };
    if (img.complete && img.naturalWidth) done();
    else {
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', () => {
        const fb = img.dataset.fallback;
        const pic = img.closest('picture');
        if (pic) pic.querySelectorAll('source').forEach(s => s.remove());
        if (fb && img.src !== fb) { img.src = fb; img.addEventListener('load', done, { once: true }); }
        else done();
      }, { once: true });
    }
  });
}
const FORM_LIMITS = { name: 60, phone: 20, email: 80, address: 200, note: 500, message: 500, text: 600, question: 300, monogram: 12, landmark: 120, recipient: 60 };
const FORM_AUTOCOMPLETE = { name: 'name', phone: 'tel', email: 'email', address: 'street-address', landmark: 'address-line2' };
function enhanceForms() {
  $$('input, textarea').forEach(el => {
    const name = el.name || '';
    if (FORM_LIMITS[name]) el.maxLength = FORM_LIMITS[name];
    if (FORM_AUTOCOMPLETE[name]) el.autocomplete = FORM_AUTOCOMPLETE[name];
    if (name === 'phone') el.inputMode = 'tel';
    if (name === 'email') el.inputMode = 'email';
  });
  $$('.field-err[data-err]').forEach(err => {
    const key = err.dataset.err;
    err.id = err.id || `err-${key}-${Math.random().toString(36).slice(2, 6)}`;
    const form = err.closest('form');
    const field = form ? form.querySelector(`[name="${key}"]`) : document.querySelector(`[name="${key}"]`);
    if (field) field.setAttribute('aria-describedby', err.id);
  });
  ['contact', 'review', 'newsletter', 'qa-ask'].forEach(fname => {
    const f = document.querySelector(`[data-form="${fname}"]`);
    if (f && !f.querySelector('[name="website"]')) {
      const hp = document.createElement('input');
      hp.type = 'text'; hp.name = 'website'; hp.tabIndex = -1; hp.autocomplete = 'off'; hp.setAttribute('aria-hidden', 'true');
      hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
      f.appendChild(hp);
    }
  });
}
function isBot(d) { return !!(d && d.website); }
function updateScrollFX() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - innerHeight;
  const pct = max > 0 ? (scrollY / max) * 100 : 0;
  const thread = $('#scroll-thread');
  if (thread) thread.style.width = pct + '%';
  const top = $('#to-top');
  if (top) top.classList.toggle('show', scrollY > 600);
  const fill = $('#thread-fill');
  const story = $('.story');
  if (fill && story) {
    const r = story.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.4)));
    fill.style.height = (k * 100) + '%';
    const needle = $('#story-needle');
    if (needle) { needle.style.top = (k * 100) + '%'; needle.style.left = (50 + Math.sin(k * Math.PI * 2) * 18) + '%'; }
  }
  const hint = $('.scroll-hint');
  if (hint) hint.style.opacity = scrollY > 80 ? '0' : '1';
  if (!ui.lowData && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const heroImg = $('.hero-img');
    if (heroImg && scrollY < innerHeight) heroImg.style.transform = `translateY(${scrollY * 0.18}px) scale(1.06)`;
    const title = $('.hero-title');
    if (title && scrollY < innerHeight) title.style.letterSpacing = `${Math.min(2, scrollY / 300)}px`;
  }
}
let __scrollRaf = false;
function onScrollFX() {
  if (__scrollRaf) return;
  __scrollRaf = true;
  requestAnimationFrame(() => { __scrollRaf = false; updateScrollFX(); });
}
function initThread() { updateScrollFX(); }
function initMicro() {
  /* ওডোমিটার: সংখ্যা গুনে ওঠে */
  $$('.odo').forEach(el => { const to = +el.dataset.v || 0; countUp(el, to); });
  /* লুকের মোট দাম গুনে ওঠে */
  const lookTotal = $('#look-total-num');
  if (lookTotal) countUp(lookTotal, +lookTotal.dataset.v || 0);
  /* ব্রাইডাল ফ্যান ধাপে ধাপে খোলে (pose to pose) */
  const fan = $('.bridal-fan');
  if (fan && 'IntersectionObserver' in window) {
    $$('.bridal-card', fan).forEach((c, i) => { c.style.transitionDelay = (i * 120) + 'ms'; });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fan.classList.add('open'); io.disconnect(); } }), { threshold: 0.2 });
    io.observe(fan);
  }
  /* পর্দা খুললে ধুলো বেড়ে যায় (secondary action) */
  if ($('.curtain') && !window.__curtainBoosted && motionOK()) {
    window.__curtainBoosted = true;
    setTimeout(() => { window.__dustBoostUntil = Date.now() + 1500; }, 450);
  }
  const wave = $('.silk-wave');
  if (wave && !wave.dataset.waved) {
    wave.dataset.waved = '1';
    if (motionOK()) {
      requestAnimationFrame(() => { wave.classList.add('wave-up'); window.__dustBoostUntil = Date.now() + 1800; });
      setTimeout(() => wave.classList.add('wave-settled'), 1500);
    } else wave.classList.add('wave-settled');
  }
  const parade = $('#parade-strip');
  if (parade && !parade.dataset.bound) {
    parade.dataset.bound = '1';
    let resumeT = null;
    parade.addEventListener('pointerdown', () => { parade.classList.add('parade-paused'); clearTimeout(resumeT); });
    const resume = () => { resumeT = setTimeout(() => parade.classList.remove('parade-paused'), 2500); };
    parade.addEventListener('pointerup', resume); parade.addEventListener('pointerleave', resume);
  }
  const rail = $('#design-rail');
  if (rail && !rail.dataset.focusBound) {
    rail.dataset.focusBound = '1';
    let raf = false;
    const setFocus = () => {
      raf = false;
      const mid = rail.scrollLeft + rail.clientWidth / 2;
      let bestCard = null, bestDist = Infinity;
      $$('.design-card', rail).forEach(card => {
        const c = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.abs(c - mid);
        if (d < bestDist) { bestDist = d; bestCard = card; }
      });
      $$('.design-card', rail).forEach(card => card.classList.toggle('focus', card === bestCard));
    };
    rail.addEventListener('scroll', () => { if (!raf) { raf = true; requestAnimationFrame(setFocus); } }, { passive: true });
    setFocus();
  }
  const fanEl = $('#bridal-fan');
  if (fanEl && !fanEl.dataset.bound) {
    fanEl.dataset.bound = '1';
    let settleT = null;
    fanEl.addEventListener('scroll', () => {
      clearTimeout(settleT);
      settleT = setTimeout(() => {
        if (fanEl.scrollWidth <= fanEl.clientWidth + 4) return;
        const mid = fanEl.scrollLeft + fanEl.clientWidth / 2;
        let bestCard = null, bestDist = Infinity;
        $$('.bridal-card', fanEl).forEach(card => {
          const c = card.offsetLeft + card.offsetWidth / 2;
          const d = Math.abs(c - mid);
          if (d < bestDist) { bestDist = d; bestCard = card; }
        });
        if (bestCard && !bestCard.classList.contains('bridal-center')) actions['bridal-pick'](bestCard.querySelector('[data-action="bridal-pick"]') || bestCard);
      }, 180);
    }, { passive: true });
  }
  /* hero focus pull: blur থেকে sharp */
  const heroImg = $('.hero-img.focus-pull');
  if (heroImg) {
    const sharpen = () => setTimeout(() => heroImg.classList.add('loaded'), 600);
    if (heroImg.complete) sharpen(); else heroImg.addEventListener('load', sharpen, { once: true });
  }
  /* Try-the-Look বাঁকা সুতো আঁকা হয় */
  const lookPath = $('.look-lines path');
  if (lookPath && lookPath.getTotalLength && 'IntersectionObserver' in window) {
    const len = lookPath.getTotalLength();
    lookPath.style.strokeDasharray = len; lookPath.style.strokeDashoffset = motionOK() ? len : 0;
    const io2 = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { lookPath.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 1100, easing: EASE_IO, fill: 'forwards' }); io2.disconnect(); }
    }), { threshold: 0.3 });
    io2.observe(lookPath);
  }
  /* reels বাঁকা পথে (coverflow arc vars) */
  const reels = $('.reels-3d');
  if (reels && !reels.dataset.arcBound) {
    reels.dataset.arcBound = '1';
    const setArc = () => {
      const mid = reels.scrollLeft + reels.clientWidth / 2;
      $$('.reel', reels).forEach(card => {
        const center = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.max(-1, Math.min(1, (center - mid) / (reels.clientWidth / 2 || 1)));
        card.style.setProperty('--r', (-dist * 28) + 'deg');
        card.style.setProperty('--s', String(1 - Math.abs(dist) * 0.12));
        card.style.setProperty('--ay', (Math.abs(dist) * 16) + 'px');
      });
    };
    reels.addEventListener('scroll', setArc, { passive: true });
    setArc();
  }
  /* রেল টানা: momentum + rubber-band (gesture) */
  $$('.fabric-rail, #design-rail, .rail, .reels').forEach(rail => {
    if (rail.dataset.dragBound) return;
    rail.dataset.dragBound = '1';
    let down = false, startX = 0, startScroll = 0, vel = 0, lastX = 0, moved = 0, over = 0;
    rail.addEventListener('pointerdown', e => { down = true; moved = 0; over = 0; startX = e.clientX; lastX = e.clientX; startScroll = rail.scrollLeft; vel = 0; rail.classList.add('rail-dragging'); });
    rail.addEventListener('pointermove', e => {
      if (!down) return;
      vel = e.clientX - lastX; lastX = e.clientX;
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      const target = startScroll - (e.clientX - startX);
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      if (target < 0) { over = target; rail.scrollLeft = 0; rail.style.transform = `translateX(${(-over) * 0.35}px)`; }
      else if (target > maxScroll) { over = target - maxScroll; rail.scrollLeft = maxScroll; rail.style.transform = `translateX(${-over * 0.35}px)`; }
      else { over = 0; rail.style.transform = ''; rail.scrollLeft = target; }
    });
    const release = () => {
      if (!down) return;
      down = false;
      rail.classList.remove('rail-dragging');
      rail.style.transition = 'transform .35s cubic-bezier(.34,1.56,.64,1)';
      rail.style.transform = '';
      setTimeout(() => { rail.style.transition = ''; }, 380);
      if (!motionOK()) return;
      const glide = () => { if (Math.abs(vel) < 0.4) return; rail.scrollLeft -= vel; vel *= 0.94; requestAnimationFrame(glide); };
      glide();
    };
    rail.addEventListener('pointerup', release); rail.addEventListener('pointerleave', release);
    rail.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  });
}
function initStoryXfade() {
  const imgs = $$('.story-img-xfade');
  if (!imgs.length || !('IntersectionObserver' in window)) return;
  let token = 0;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const idx = +e.target.dataset.storyIdx || 0;
    $$('.story-txt[data-story-idx]').forEach(el => el.classList.toggle('active', +el.dataset.storyIdx === idx));
    const current = imgs.find(im => im.classList.contains('active'));
    const next = imgs.find(im => +im.dataset.storyIdx === idx);
    if (!next || current === next) return;
    const my = ++token;
    if (current) current.classList.remove('active');
    setTimeout(() => { if (token === my) next.classList.add('active'); }, motionOK() ? 400 : 0);
  }), { threshold: 0.4 });
  $$('.story-txt[data-story-idx]').forEach(el => io.observe(el));
}
function initGallery() {
  const main = $('#gallery-main');
  if (!main) return;
  const thumbs = $$('.thumb[data-v]');
  let idx = 0;
  const show = i => { idx = (i + thumbs.length) % thumbs.length; thumbs[idx]?.click(); };
  let startX = null;
  main.addEventListener('pointerdown', e => { startX = e.clientX; });
  main.addEventListener('pointerup', e => {
    if (startX == null) return;
    const dx = e.clientX - startX; startX = null;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
  });
  if (matchMedia('(pointer: fine)').matches) {
    main.addEventListener('mousemove', e => {
      const img = $('img', main); if (!img) return;
      const r = main.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
      img.style.transformOrigin = `${x}% ${y}%`;
      img.style.transform = 'scale(1.8)';
    });
    main.addEventListener('mouseleave', () => { const img = $('img', main); if (img) img.style.transform = ''; });
  }
}
function initDust() {
  if (ui.lowData || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('#dust-canvas').forEach(cv => {
    if (cv.dataset.on) return;
    cv.dataset.on = '1';
    const ctx = cv.getContext('2d');
    const resize = () => { cv.width = cv.offsetWidth || 800; cv.height = cv.offsetHeight || 400; };
    resize();
    const parts = Array.from({ length: 36 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 0.8 + Math.random() * 2, s: 0.15 + Math.random() * 0.4, a: Math.random() * Math.PI * 2 }));
    let frames = 0;
    const tick = () => {
      if (!document.body.contains(cv) || frames > 1800) return;
      frames++;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = 'rgba(186,156,107,0.55)';
      const boost = (window.__dustBoostUntil && Date.now() < window.__dustBoostUntil) ? 2.6 : 1;
      parts.forEach(p => { p.y -= p.s * boost; p.x += Math.sin(p.a += 0.01 * boost) * 0.3 * boost; if (p.y < -4) { p.y = cv.height + 4; p.x = Math.random() * cv.width; } ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); });
      requestAnimationFrame(tick);
    };
    tick();
  });
}
function flipAnimate(before, containerSel) {
  requestAnimationFrame(() => {
    $$(containerSel).forEach(el => {
      const id = el.dataset.flipId;
      if (!id || !before[id]) return;
      const now = el.getBoundingClientRect();
      const dx = before[id].left - now.left, dy = before[id].top - now.top;
      if (!dx && !dy) return;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
      el.style.transition = 'none';
      requestAnimationFrame(() => { el.style.transition = 'transform .45s ease'; el.style.transform = ''; });
    });
  });
}
function captureFlip(containerSel) {
  const map = {};
  $$(containerSel).forEach(el => { const id = el.dataset.flipId; if (id) map[id] = el.getBoundingClientRect(); });
  return map;
}
function burstAt(el) {
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 12; i++) {
    const dot = document.createElement('span');
    dot.className = 'burst-dot';
    dot.style.left = (r.left + r.width / 2) + 'px';
    dot.style.top = (r.top + r.height / 2) + 'px';
    const ang = (i / 12) * Math.PI * 2;
    const dist = 20 + (i % 4) * 9;
    dot.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
    dot.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 650);
  }
}
function toastAction(msg, label, fn) {
  const box = $('#toasts'); if (!box) return;
  const t = document.createElement('div'); t.className = 'toast toast-in';
  const span = document.createElement('span'); span.textContent = msg; t.appendChild(span);
  const btn = document.createElement('button'); btn.className = 'btn btn-gold'; btn.textContent = label;
  btn.addEventListener('click', () => { t.remove(); fn(); });
  t.appendChild(btn);
  const bar = document.createElement('span'); bar.className = 'toast-bar'; t.appendChild(bar);
  box.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 8000);
}

/* ============ ACTIONS (ক্লিকের কাজ) ============ */
function addToBag(pid, size, color, qty, fromEl) {
  const p = productOf(pid);
  if (size && DATA.sizes.includes(size) && p.stock[size] <= 0) { toast('That size is out of stock.'); return false; }
  const line = ui.bag.find(l => l.pid === pid && l.size === size && l.color === color);
  if (line) line.qty += qty; else ui.bag.push({ pid, size, color, qty });
  save(); flyToBag(fromEl);
  const bb = $('#bag-btn'); if (bb) bb.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg><span class="badge">${bagCount()}</span>`;
  toast(`${t('addedToBag')} · ${p.name} (${size})`, { dark: true });
  updateViewCart();
  if (fromEl && motionOK()) retrigger(fromEl, 'pop');
  if (bb) { bb.classList.add('has-items'); bb.classList.add('bounce'); setTimeout(() => bb.classList.remove('bounce'), 500); }
  return true;
}
const actions = {
  'menu': el => { $('#mobile-menu')?.classList.toggle('open'); el.classList.toggle('open'); },
  'bag-open': () => { const d = $('#bag-drawer'); if (d) d.outerHTML = bagDrawerHTML(); $('#bag-drawer')?.classList.add('open'); document.body.classList.add('lock'); updateViewCart(); },
  'bag-close': () => { const d = $('#bag-drawer'); if (!d) return; d.classList.add('closing'); setTimeout(() => { d.classList.remove('open'); d.classList.remove('closing'); document.body.classList.remove('lock'); updateViewCart(); }, motionOK() ? 300 : 0); },
  'bag-qty': el => { const l = ui.bag[+el.dataset.i]; l.qty = Math.max(1, l.qty + (+el.dataset.d)); rerender(); popPrices(); if ($('#bag-drawer')) $('#bag-drawer').classList.add('open'); },
  'bag-remove': el => { ui.bag.splice(+el.dataset.i, 1); rerender(); },
  'role-toggle': () => $('#role-panel')?.classList.toggle('open'),
  'role-set': el => {
    ui.role = el.dataset.role; save();
    const home = DATA.roles.find(r => r.id === ui.role)?.home ?? '';
    location.href = link(home);
  },
  'reset-demo': () => { resetDemo(); toast('Demo data reset.'); rerender(); },
  'cookie': el => { ui.cookie = el.dataset.v; save(); rerender(); toast(el.dataset.v === 'accepted' ? 'Cookies accepted (demo).' : 'Cookies declined.'); },
  'modal-close': () => closeModal(),
  'wish': el => {
    const id = el.dataset.id; const i = ui.wishlist.indexOf(id);
    if (i >= 0) { ui.wishlist.splice(i, 1); toast(t('removedWish')); } else { ui.wishlist.push(id); burstAt(el); toast(t('savedWish')); }
    rerender();
  },
  'quick': el => { document.body.classList.remove('theatre-open'); window.__qSel = { size: '', color: productOf(el.dataset.id).colors[0].name }; openModal(quickViewHTML(productOf(el.dataset.id)), true); },
  'q-color': el => { window.__qSel.color = el.dataset.v; $$('.swatch', $('#modal-box')).forEach(s => s.classList.toggle('on', s.dataset.v === el.dataset.v)); },
  'q-size': el => { window.__qSel.size = el.dataset.v; $$('[data-action="q-size"]').forEach(s => s.classList.toggle('on', s.dataset.v === el.dataset.v)); },
  'q-add': el => {
    if (!window.__qSel.size) { $('#q-err').textContent = 'Please choose a size, or Custom Fit.'; return; }
    if (addToBag(el.dataset.id, window.__qSel.size, window.__qSel.color, 1, el)) { el.textContent = 'Added ✓'; setTimeout(closeModal, 700); }
  },
  'p-color': el => { window.__prodSel.color = el.dataset.v; $('#p-color-name').textContent = el.dataset.v; $$('[data-action="p-color"]').forEach(s => s.classList.toggle('on', s.dataset.v === el.dataset.v)); },
  'p-size': el => { window.__prodSel.size = el.dataset.v; $$('[data-action="p-size"]').forEach(s => s.classList.toggle('on', s.dataset.v === el.dataset.v)); $('#p-size-err').textContent = ''; },
  'p-qty': el => { window.__prodSel.qty = Math.max(1, window.__prodSel.qty + (+el.dataset.d)); $('#p-qty').textContent = window.__prodSel.qty; },
  'p-add': el => {
    const s = window.__prodSel;
    if (!s.size) { $('#p-size-err').textContent = 'Please choose a size, or Custom Fit.'; $('#p-sizes').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (addToBag(el.dataset.id, s.size, s.color, s.qty, el)) { const t = el.textContent; el.textContent = 'Added ✓'; setTimeout(() => el.textContent = t, 1600); }
  },
  'p-buy': el => { const s = window.__prodSel; if (!s.size) { $('#p-size-err').textContent = 'Please choose a size, or Custom Fit.'; return; } if (addToBag(el.dataset.id, s.size, s.color, s.qty, el)) location.href = link('checkout'); },
  'gal-view': el => { $$('.thumb').forEach(t => t.classList.toggle('on', t.dataset.v === el.dataset.v)); $('#gallery-main').innerHTML = imgTag(el.dataset.src, el.dataset.v) + `<button class="zoom-btn" data-action="zoom" data-src="${el.dataset.src}">Zoom</button>`; },
  'zoom': el => openModal(`<div class="modal-pad"><button class="icon-btn close-x" data-action="modal-close">✕</button><div class="zoom-wrap"><img src="${el.dataset.src}" alt="Zoomed product image"></div><p class="price-note">Demo imagery. Pinch or scroll to inspect fabric detail in the live store.</p></div>`, true),
  'size-guide': () => openModal(sizeGuideHTML(), true),
  'film-open': () => openModal(filmModalHTML(), true),
  'film-play-toggle': el => { const on = el.classList.toggle('playing'); const icon = el.querySelector('.play-icon'); if (icon) icon.textContent = on ? '❚❚' : '▶'; if (motionOK() && el.animate) el.animate([{ transform: 'rotate(0deg) scale(1)' }, { transform: 'rotate(90deg) scale(0.85)' }, { transform: 'rotate(0deg) scale(1)' }], { duration: 260, easing: EASE_SPRING }); },
  'reel-open': el => { ui.theatreIdx = +(el.dataset.i ?? REELS.findIndex(r => r.pid === el.dataset.pid)) || 0; openModal(theatreHTML(), true); document.body.classList.add('theatre-open'); mountTheatre(); },
  'theatre-close': () => closeModal(),
  'theatre-nav': el => {
    const d = +el.dataset.d || 1;
    ui.theatreIdx = ((ui.theatreIdx || 0) + d + REELS.length) % REELS.length;
    const box = $('#modal-box'); box.innerHTML = theatreHTML();
    document.body.classList.add('theatre-open'); mountTheatre(); initImages();
    const stage = $('#theatre-stage');
    if (stage && motionOK() && stage.animate) stage.animate([
      { transform: `translate(${d * 60}px, 0)`, opacity: 0.4 },
      { transform: `translate(${d * 18}px, -16px)`, opacity: 0.85, offset: 0.55 },
      { transform: 'translate(0, 0)', opacity: 1 },
    ], { duration: 420, easing: EASE_IO });
  },
  'theatre-book': el => { const p = productOf(el.dataset.id); ui.book = freshBook({ category: p && p.category === 'Kurti' ? 'Kurti' : (p && p.kind === 'gown' ? 'Bridal' : 'Three Piece'), step: 4 }); save(); location.href = link('book'); },
  'film-thumb': el => {
    ui.filmIdx = +el.dataset.i || 0; save();
    $$('.film-thumb').forEach(th => th.classList.toggle('on', +th.dataset.i === ui.filmIdx));
    const main = $('.film-main'); if (main) { main.innerHTML = filmMainHTML(); initImages(); }
  },
  'hotspot': el => { const scope = el.closest('.look-detail') || document; $$('.look-row', scope).forEach(r => r.classList.remove('hot')); $('#look-' + el.dataset.n)?.classList.add('hot'); $$('.hotspot', scope).forEach(h => { h.classList.toggle('spotlight', h === el); h.classList.toggle('dimmed', h !== el); }); },
  'look-pick': el => {
    ui.lookIdx = +el.dataset.i || 0; save();
    $$('.parade-card').forEach(c => c.classList.toggle('on', +c.dataset.i === ui.lookIdx));
    const wrap = $('#look-detail-wrap');
    if (wrap) {
      wrap.innerHTML = lookDetailHTML(ui.lookIdx); initImages();
      const num = $('#look-total-num'); if (num) { const to = +num.dataset.v || 0; num.dataset.v = '0'; countUp(num, to); }
      const path = $('.look-lines path', wrap);
      if (path && path.getTotalLength && motionOK()) {
        const len = path.getTotalLength();
        path.style.strokeDasharray = len;
        path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 900, easing: EASE_IO, fill: 'forwards' });
      }
    }
  },
  'look-add': el => {
    const look = LOOKS[ui.lookIdx || 0] || LOOKS[0];
    const lt = lookTotals(look);
    lt.items.forEach(x => {
      const size = x.p.stock.M > 0 ? 'M' : 'Custom Fit';
      const color = x.p.colors[0].name;
      const line = ui.bag.find(l => l.pid === x.pid && l.size === size && l.color === color);
      if (line) line.qty++; else ui.bag.push({ pid: x.pid, size, color, qty: 1 });
    });
    save();
    const bb = $('#bag-btn');
    if (bb) bb.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg><span class="badge">${bagCount()}</span>`;
    flyToBag(el); burstAt(el);
    if (motionOK()) retrigger(el, 'pop');
    toast(`${t('addedToBag')} · ${t(look.nameKey)}`, { dark: true });
    updateViewCart();
  },
  'look-book': () => { ui.book = freshBook({ designId: 'DL-DSN-101', category: 'Three Piece', fabric: 'Silk Jacquard', step: 4 }); save(); location.href = link('book'); },
  'fabric-select': el => {
    ui.fabricSel = el.dataset.f; save();
    $$('.fabric-card').forEach(c => c.classList.toggle('on', c.dataset.fabric === ui.fabricSel));
    const card = el.closest('.fabric-card') || el;
    if (motionOK()) { card.classList.add('pull'); setTimeout(() => card.classList.remove('pull'), 220); }
    const f = DATA.fabrics.find(x => x.name === ui.fabricSel);
    const pill = $('#fab-pill');
    if (pill && f) {
      pill.hidden = false;
      pill.innerHTML = `<span class="fab-pill-name">${esc(f.name)}</span><b>${money(f.price)}</b><button class="btn btn-maroon" data-action="fabric-pick" data-f="${esc(f.name)}">${t('bookWithFabric')}</button>`;
      if (motionOK()) retrigger(pill, 'pill-in');
    }
  },
  'bridal-pick': el => {
    const key = el.dataset.key;
    const order = [...(ui.bridalOrder || ['d110', 'd112', 'd111', 'pmaharani', 'paranya'])];
    const idx = order.indexOf(key);
    if (idx < 0) return;
    if (idx === 2) {
      const item = bridalItems().find(x => x.key === key);
      if (item && item.kind === 'design') openModal(designModalHTML(designOf(item.id)), true);
      else if (item) location.href = link('product/' + item.id);
      return;
    }
    const shift = idx - 2;
    ui.bridalOrder = order.map((_, i) => order[(i + shift + order.length) % order.length]);
    save();
    const oldFan = $('#bridal-fan'), oldInfo = $('#bridal-center-info');
    if (oldFan && oldInfo) {
      const tmp = document.createElement('div'); tmp.innerHTML = bridalFanHTML();
      oldFan.replaceWith(tmp.querySelector('#bridal-fan'));
      oldInfo.replaceWith(tmp.querySelector('#bridal-center-info'));
      const nf = $('#bridal-fan'); if (nf) nf.classList.add('open');
      initImages(); initMicro();
    } else rerender();
  },
  'bridal-book': el => {
    const item = bridalItems().find(x => x.key === el.dataset.key);
    if (!item) return;
    if (item.kind === 'design') { const d = designOf(item.id); ui.book = freshBook({ designId: d.id, category: d.category, fabric: d.fabric, step: 4 }); }
    else ui.book = freshBook({ category: 'Bridal', fabric: item.id === 'aranya' ? 'Jamdani' : 'Katan', step: 4 });
    save(); location.href = link('book');
  },
  'fabric-pick': el => { const go = () => { ui.book = freshBook({ fabric: el.dataset.f, step: 4 }); save(); location.href = link('book'); }; if (motionOK()) { el.classList.add('pull'); setTimeout(go, 140); } else go(); },
  'rail-filter': el => { const before = captureFlip('#design-rail .design-card'); ui.designFilter.cat = el.dataset.c; rerender(); flipAnimate(before, '#design-rail .design-card'); },
  'design-open': el => { el.preventDefault?.(); openModal(designModalHTML(designOf(el.dataset.id)), true); },
  'd-view': el => { $$('[data-action="d-view"]').forEach(t => t.classList.toggle('on', t.dataset.v === el.dataset.v)); const img = $('.quick-grid img'); if (img) img.style.transform = el.dataset.v === 'back' ? 'scaleX(-1)' : ''; },
  'd-size': el => { $$('[data-action="d-size"]').forEach(s => s.classList.toggle('on', s.dataset.v === el.dataset.v)); },
  'design-order': el => { const d = designOf(el.dataset.id); ui.book = freshBook({ designId: d.id, category: d.category, fabric: d.fabric, step: 4 }); save(); location.href = link('book'); },
  'build-set': el => { const oldSrc = $('.builder-img img')?.src; const doIt = () => { ui.builder[el.dataset.k] = el.dataset.v; rerender(); builderCrossfade(oldSrc); popPrices(); document.getElementById('builder')?.scrollIntoView(); }; if (el.dataset.k === 'fabric' && motionOK()) { el.classList.add('pull'); setTimeout(doIt, 140); } else doIt(); },
  'builder-book': () => {
    const b = ui.builder;
    if (!b.fabric && !b.category) { toast(t('builderEmpty')); document.getElementById('builder')?.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto' }); return; }
    const patch = { color: b.color, neckline: b.neckline, sleeve: b.sleeve, length: b.length, step: 5 };
    if (b.category) patch.category = b.category;
    if (b.fabric) patch.fabric = b.fabric;
    ui.book = freshBook(patch); save(); location.href = link('book');
  },
  'shop-cat': el => { ui.shop.cat = el.dataset.v; rerender(); },
  'shop-size': el => { ui.shop.size = ui.shop.size === el.dataset.v ? '' : el.dataset.v; rerender(); },
  'shop-color': el => { ui.shop.color = ui.shop.color === el.dataset.v ? '' : el.dataset.v; rerender(); },
  'shop-clear': () => { ui.shop = freshUI().shop; rerender(); },
  'filters-toggle': () => $('#filter-body')?.classList.toggle('open'),
  'd-filter': el => { const before = captureFlip('.design-card'); ui.designFilter[el.dataset.k] = el.dataset.v; rerender(); flipAnimate(before, '.design-card'); },
  'book-set': el => { if (ui.book.step === 5) syncBookDetails(); ui.book[el.dataset.k] = el.dataset.v; rerender(); },
  'book-cat': el => { ui.book.category = el.dataset.v; ui.book.designId = ''; rerender(); },
  'book-design': el => { ui.book.designId = el.dataset.id; const d = designOf(el.dataset.id); if (d) ui.book.fabric = d.fabric; rerender(); },
  'book-next': () => { const errs = validateBookStep(); if (Object.keys(errs).length) { showErrs(errs); return; } bookStepTo(() => { ui.book.step = Math.min(7, ui.book.step + 1); rerender(); }); },
  'book-back': () => { bookStepTo(() => { ui.book.step = Math.max(1, ui.book.step - 1); rerender(); }); },
  'book-confirm': () => {
    if (!ui.book.agree) { showErrs({ agree: 'Please agree to the measurement terms to continue.' }); return; }
    bookStepTo(() => { ui.book.step = 7; rerender(); });
  },
  'book-approve': () => completeBooking(true),
  'book-changes': () => completeBooking(false),
  'fit-hot': el => { $('#fit-out').innerHTML = `<b>${esc(el.dataset.l)}:</b> ${esc(el.dataset.v)} inches`; },
  'co-area': el => { ui.checkoutArea = el.dataset.v; rerender(); popPrices(); },
  'track-own': el => { ui.trackResult = db.orders.find(o => o.id === el.dataset.id); rerender(); },
  'msr-show': el => { const v = $('#msr-' + el.dataset.id); v.hidden = !v.hidden; el.textContent = v.hidden ? 'Show values' : 'Hide values'; },
  'msr-delete': el => { db.measurements = db.measurements.filter(x => x.id !== el.dataset.id); toast('Measurement deleted (demo).'); rerender(); },
  'addr-default': el => { db.addresses.forEach(a => a.isDefault = a.id === el.dataset.id); rerender(); },
  'addr-delete': el => { db.addresses = db.addresses.filter(a => a.id !== el.dataset.id); rerender(); },
  'appt-cancel': el => { const b = db.bookings.find(x => x.id === el.dataset.id); b.status = 'Cancelled'; toast('Appointment cancelled (demo).'); rerender(); },
  'appt-reschedule': el => { const b = db.bookings.find(x => x.id === el.dataset.id); b.date = addDays(1, new Date(b.date)); toast(`Rescheduled to ${b.date} (demo).`); rerender(); },
  /* ===== v3 নতুন অ্যাকশন ===== */
  'reload-page': () => location.reload(),
  'to-top': el => {
    if (motionOK() && el.animate) el.animate([
      { transform: 'translate(0, 0)' },
      { transform: 'translate(-14px, -26px)' },
      { transform: 'translate(10px, -44px)' },
      { transform: 'translate(0, -58px)', opacity: 0.4 },
    ], { duration: 620, easing: EASE_IO });
    window.scrollTo({ top: 0, behavior: motionOK() ? 'smooth' : 'auto' });
  },
  'lang-toggle': () => { ui.lang = ui.lang === 'bn' ? 'en' : 'bn'; rerender(); toast(ui.lang === 'bn' ? 'ভাষা: বাংলা' : 'Language: English'); },
  'lowdata-toggle': () => { ui.lowData = !ui.lowData; rerender(); toast(ui.lowData ? 'Low data mode on — smaller images.' : 'Low data mode off.'); },
  'cursor-toggle': () => { ui.cursorOff = !ui.cursorOff; rerender(); },
  'install-app': async () => {
    const p = window.__deferredPrompt;
    if (!p) { toast('Install is not available in this browser yet.'); return; }
    p.prompt();
    await p.userChoice;
    window.__deferredPrompt = null; rerender();
  },
  'tryon-open': el => openModal(tryOnHTML(el.dataset.kind, el.dataset.id), true),
  'size-reco': el => openModal(sizeRecoHTML(productOf(el.dataset.id)), true),
  'reco-use': el => { closeModal(); if (window.__prodSel) { window.__prodSel.size = el.dataset.v; $$('[data-action="p-size"]').forEach(s => s.classList.toggle('on', s.dataset.v === el.dataset.v)); } toast(`Size ${el.dataset.v} selected.`); },
  'bundle-add': el => {
    const p = productOf(el.dataset.id);
    const size = window.__prodSel?.size || '';
    if (!size) { const e = $('#p-size-err'); if (e) e.textContent = 'Please choose a size for this piece first.'; return; }
    const bm = bundleMath([p.id, ...(DATA.bundles[p.id] || [])]);
    bm.list.forEach((x, i) => {
      const s = i === 0 ? size : (x.stock.M > 0 ? 'M' : 'Custom Fit');
      const line = ui.bag.find(l => l.pid === x.id && l.size === s && l.color === x.colors[0].name);
      if (line) line.qty++; else ui.bag.push({ pid: x.id, size: s, color: x.colors[0].name, qty: 1 });
    });
    save(); toast(`Bundle added. Bundle price ${money(bm.price)} (you save ${money(bm.save)} — shown in your bag total).`);
    const bb = $('#bag-btn'); if (bb) bb.classList.add('bounce');
    rerender();
  },
  'wish-share': async () => {
    const url = `${location.origin}${location.pathname}?w=${ui.wishlist.join(',')}`;
    try { if (navigator.share) { await navigator.share({ title: 'My Dola Fashion wishlist', url }); return; } } catch (e) { /* fall through */ }
    try { await navigator.clipboard.writeText(url); toast('Wishlist link copied.'); } catch (e) { toast(url); }
  },
  'book-service': el => { ui.book.service = el.dataset.v; if (el.dataset.v === 'alteration') ui.book.designId = ''; rerender(); },
  'book-studio': el => { ui.book.studio[el.dataset.k] = el.dataset.v; rerender(); },
  'book-express': el => { ui.book.express = el.dataset.v === 'on'; rerender(); },
  'mg-fit': el => { ui.measureGuide.fit = el.dataset.v; rerender(); },
  'mg-next': () => {
    const g = ui.measureGuide;
    if (g.step >= 1 && g.step <= MEASURE_STEPS.length) {
      const key = MEASURE_STEPS[g.step - 1][1];
      if (!(+g.values[key] > 0)) { showErrs({ mg: 'Enter this measurement in inches to continue.' }); return; }
    }
    g.step = Math.min(MEASURE_STEPS.length + 1, g.step + 1); rerender();
  },
  'mg-back': () => { ui.measureGuide.step = Math.max(0, ui.measureGuide.step - 1); rerender(); },
  'mg-goto': el => { ui.measureGuide.step = +el.dataset.v; rerender(); },
  'mg-save': () => {
    const g = ui.measureGuide;
    const values = { ...DATA.measureDefaults };
    Object.entries(g.values).forEach(([k, v]) => { if (+v > 0) values[k] = +v; });
    if (isCustomer()) {
      db.measurements.push({ id: `DL-MSR-${++db.seq}`, customerId: 'C-1001', profile: 'Self Measurement', template: 'Three Piece', fit: g.fit || 'Regular Fit', preferredLength: 'Knee length', sleeveStyle: 'Three-quarter', notes: 'Self-measured with the guide (demo). Specialist to confirm.', values, date: todayISO(), staffId: 'S-F1', customerApproved: true, adminApproved: false, history: [{ version: 1, date: todayISO(), by: 'Self (guide)', note: 'Self measurement', values }] });
      ui.measureGuide = { step: 0, values: {}, fit: '' };
      toast('Saved to your measurements (demo).');
      location.href = link('account/measurements');
    } else {
      ui.book = freshBook({ mode: 'self', selfValues: values, step: 2 });
      ui.measureGuide = { step: 0, values: {}, fit: '' };
      save(); toast('Self measurement attached to your booking.');
      location.href = link('book');
    }
  },
  'quiz-answer': el => { ui.quiz.answers[el.dataset.k] = el.dataset.v; ui.quiz.step = Math.min(QUIZ_QS.length, ui.quiz.step + 1); rerender(); },
  'quiz-back': () => { ui.quiz.step = Math.max(0, ui.quiz.step - 1); rerender(); },
  'quiz-restart': () => { ui.quiz = { step: 0, answers: {} }; rerender(); },
  'fquiz': el => { ui.fabricQuiz = ui.fabricQuiz || {}; ui.fabricQuiz[el.dataset.k] = el.dataset.v; rerender(); },
  'planner-book': () => { ui.book = freshBook({ category: 'Bridal', designId: 'DL-DSN-110', fabric: 'Katan', step: 4 }); save(); location.href = link('book'); },
  'consult-slot': el => { ui.consultSlot = el.dataset.v; rerender(); },
  'swatch-toggle': el => {
    ui.swatchSel = ui.swatchSel || [];
    const i = ui.swatchSel.indexOf(el.dataset.v);
    if (i >= 0) ui.swatchSel.splice(i, 1);
    else if (ui.swatchSel.length >= 3) { toast('Pick up to 3 fabrics.'); return; }
    else ui.swatchSel.push(el.dataset.v);
    rerender();
  },
  'gift-amount': el => { ui.giftAmount = +el.dataset.v; rerender(); },
  'print-card': () => window.print(),
  'share-card': async el => {
    const text = el.dataset.text || 'My Dola Fashion measurement card (demo)';
    try { if (navigator.share) { await navigator.share({ title: 'Dola Fashion', text }); return; } } catch (e) { /* fall through */ }
    try { await navigator.clipboard.writeText(text); toast('Copied — paste it anywhere to share.'); } catch (e) { toast(text); }
  },
  'order-confirm': el => {
    const o = db.orders.find(x => x.id === el.dataset.id);
    o.status = 'Confirmed';
    o.history.push({ status: 'Confirmed', date: todayISO() });
    toast('Order confirmed after confirmation call (demo).');
    rerender();
  },
  /* admin */
  'cust-view': el => { const c = customerOf(el.dataset.id); const os = db.orders.filter(o => o.customerId === c.id); openModal(`<div class="modal-pad"><button class="icon-btn close-x" data-action="modal-close">✕</button><h3>${esc(c.name)}</h3><p>${c.id} · ${esc(c.area)} · joined ${c.joined}</p><p>Phone: ${ui.role === 'super-admin' ? esc(c.phone) : maskPhone(c.phone)} · ${esc(c.email)}</p><h4>Orders (${os.length})</h4>${os.slice(-5).map(o => `<p class="price-note">${o.id} · ${money(o.total)} · ${esc(o.status)}</p>`).join('') || '<p>No orders.</p>'}</div>`, true); },
  'booking-view': el => { const b = db.bookings.find(x => x.id === el.dataset.id); openModal(`<div class="modal-pad"><button class="icon-btn close-x" data-action="modal-close">✕</button><h3>${b.id}</h3><p>${esc(b.name)} · ${esc(b.phone)} · ${esc(b.area)}</p><p>${DATA.serviceLabel[b.mode]} · ${esc(b.category)} · ${esc(b.fabric)} · ${esc(b.color)}</p><p>${b.date} · ${esc(b.slot)} · Staff: ${esc(staffOf(b.staffId)?.name || 'Unassigned')}</p><p>Charges: stitching ${money(b.charges.stitching)} + fabric ${money(b.charges.fabric)} + visit ${money(b.charges.visit)}</p></div>`, true); },
  'msr-admin-view': el => { const x = db.measurements.find(m => m.id === el.dataset.id); openModal(`<div class="modal-pad"><button class="icon-btn close-x" data-action="modal-close">✕</button><h3>${x.id} · ${esc(x.profile)}</h3>${Object.entries(DATA.measureGroups).map(([g, fields]) => `<h4>${g}</h4><div class="msr-grid">${fields.map(f => `<span>${f}<b>${x.values[g + '.' + f]}″</b></span>`).join('')}</div>`).join('')}<p class="price-note">Demo measurement values.</p></div>`, true); },
  'msr-approve': el => { db.measurements.find(m => m.id === el.dataset.id).adminApproved = true; toast('Measurement approved.'); rerender(); },
  'prod-toggle': el => { const p = productOf(el.dataset.id); p.active = !p.active; rerender(); },
  'cat-toggle': el => { const c = db.categories.find(x => x.id === el.dataset.id); c.active = !c.active; rerender(); },
  'design-toggle': el => { const d = designOf(el.dataset.id); d.active = !d.active; rerender(); },
  'order-advance': el => { const o = db.orders.find(x => x.id === el.dataset.id); const flow = o.type === 'custom' ? DATA.flows.custom : DATA.flows.ready; const i = flow.indexOf(o.status); o.status = flow[i + 1]; o.history.push({ status: o.status, date: todayISO() }); if (o.status === 'Delivered' && o.paid < o.total) { db.payments.push({ id: `PAY-${++db.seq}`, orderId: o.id, customerId: o.customerId, amount: o.total - o.paid, method: o.method, date: todayISO(), kind: 'Payment' }); o.paid = o.total; } rerender(); },
  'order-refund': el => { const o = db.orders.find(x => x.id === el.dataset.id); const amt = o.paid - o.refunded; o.refunded = o.paid; db.payments.push({ id: `PAY-${++db.seq}`, orderId: o.id, customerId: o.customerId, amount: -amt, method: o.method, date: todayISO(), kind: 'Refund' }); toast(`Refunded ${money(amt)} (demo).`); rerender(); },
  'job-allocate': el => { const j = db.jobs.find(x => x.id === el.dataset.id); j.bom.forEach(b => { const it = db.items.find(i => i.id === b.itemId); if (it) { it.stock = Math.max(0, +(it.stock - b.qty - b.wastage).toFixed(2)); db.ledger.push({ id: `L-${++db.seq}`, itemId: it.id, type: 'Production', qty: -(b.qty + b.wastage), unitCost: it.avgCost, ref: j.id, date: todayISO() }); } }); j.materialsAllocated = true; j.materialCost = 1985; toast('Materials allocated from inventory.'); rerender(); },
  'job-advance': el => { const j = db.jobs.find(x => x.id === el.dataset.id); j.stage = Math.min(9, j.stage + 1); j.log.push({ stage: DATA.stages[j.stage], date: todayISO(), by: roleLabel() }); rerender(); },
  'job-approve': el => { db.jobs.find(x => x.id === el.dataset.id).supervisorApproved = true; rerender(); },
  'job-release': el => { const j = db.jobs.find(x => x.id === el.dataset.id); j.released = true; const o = db.orders.find(x => x.id === j.orderId); if (o) { o.status = 'Delivery'; o.history.push({ status: 'Delivery', date: todayISO() }); } toast('Released for delivery.'); rerender(); },
  'po-receive': el => { const p = db.pos.find(x => x.id === el.dataset.id); const it = db.items.find(i => i.id === p.itemId); it.stock += p.qty; p.status = 'Received'; db.ledger.push({ id: `L-${++db.seq}`, itemId: it.id, type: 'Purchase', qty: p.qty, unitCost: p.unitCost, ref: p.id, date: todayISO() }); toast('Stock received.'); rerender(); },
  'deliver': el => { const o = db.orders.find(x => x.id === el.dataset.id); o.status = 'Delivered'; o.history.push({ status: 'Delivered', date: todayISO() }); if (o.paid < o.total) { db.payments.push({ id: `PAY-${++db.seq}`, orderId: o.id, customerId: o.customerId, amount: o.total - o.paid, method: o.method, date: todayISO(), kind: 'Payment' }); o.paid = o.total; } rerender(); },
  'coupon-toggle': el => { const c = db.coupons.find(x => x.code === el.dataset.id); c.active = !c.active; rerender(); },
  'lead-done': el => { db.leads.find(x => x.id === el.dataset.id).handled = true; rerender(); },
  'rev-approve': el => { db.reviews.find(x => x.id === el.dataset.id).status = 'Published'; rerender(); },
  'rev-reject': el => { db.reviews.find(x => x.id === el.dataset.id).status = 'Rejected'; rerender(); },
  'pos-add': el => { const l = ui.pos.cart.find(x => x.pid === el.dataset.id); if (l) l.qty++; else ui.pos.cart.push({ pid: el.dataset.id, size: 'M', qty: 1 }); rerender(); },
  'pos-qty': el => { const l = ui.pos.cart[+el.dataset.i]; l.qty += (+el.dataset.d); if (l.qty <= 0) ui.pos.cart.splice(+el.dataset.i, 1); rerender(); },
  'pos-method': el => { ui.pos.method = el.dataset.v; rerender(); },
  'pos-checkout': () => {
    const cart = ui.pos.cart; if (!cart.length) return;
    const subtotal = cart.reduce((a, l) => a + salePrice(productOf(l.pid)) * l.qty, 0);
    const total = Math.max(0, subtotal - ui.pos.discount);
    const oid = `DL-ORD-${++db.seq}`;
    db.orders.push({ id: oid, customerId: 'GUEST', type: 'ready', channel: 'Outlet', items: cart.map(l => ({ name: productOf(l.pid).name, productId: l.pid, category: productOf(l.pid).category, size: l.size, color: productOf(l.pid).colors[0].name, qty: l.qty, price: salePrice(productOf(l.pid)) })), subtotal, discount: ui.pos.discount, deliveryFee: 0, visitFee: 0, total, paid: total, refunded: 0, method: ui.pos.method, status: 'Delivered', date: todayISO(), area: 'Outlet', history: [{ status: 'Delivered', date: todayISO() }] });
    db.payments.push({ id: `PAY-${db.seq}`, orderId: oid, customerId: 'GUEST', amount: total, method: ui.pos.method, date: todayISO(), kind: 'Payment' });
    cart.forEach(l => { const p = productOf(l.pid); p.stock[l.size] = Math.max(0, p.stock[l.size] - l.qty); });
    const receipt = `<div class="receipt"><h4>Dola Fashion — Demo receipt</h4><p>${oid} · ${todayISO()} · Jamuna Future Park</p>${cart.map(l => `<div><span>${esc(productOf(l.pid).name)} × ${l.qty}</span><b>${money(salePrice(productOf(l.pid)) * l.qty)}</b></div>`).join('')}<div><span>Discount</span><b>−${money(ui.pos.discount)}</b></div><div class="total"><span>Total (${esc(ui.pos.method)})</span><b>${money(total)}</b></div><p class="price-note">Demo sale — no real payment taken.</p><button class="btn btn-ghost" onclick="window.print()">Print receipt</button></div>`;
    ui.pos.cart = []; ui.pos.discount = 0; save();
    $('#pos-receipt').innerHTML = receipt; toast('Sale complete (demo).');
    setTimeout(rerender, 1200);
  },
  'staff-step': el => {
    const b = db.bookings.find(x => x.id === el.dataset.id);
    const step = ui.staffStep[b.id] ?? b.step;
    ui.staffStep[b.id] = Math.min(9, step + 1); b.step = ui.staffStep[b.id];
    b.status = b.step >= 9 ? 'Completed' : b.step >= 5 ? 'In Progress' : 'Assigned';
    rerender();
  },
};
const changes = {
  'bag-size': el => { ui.bag[+el.dataset.i].size = el.value; rerender(); },
  'shop-fabric': el => { ui.shop.fabric = el.value; rerender(); },
  'shop-sort': el => { ui.shop.sort = el.value; rerender(); },
  'shop-stock': el => { ui.shop.inStock = el.checked; rerender(); },
  'd-filter-sel': el => { ui.designFilter[el.dataset.k] = el.value; rerender(); },
  'book-area': el => { syncBookDetails(); ui.book.area = el.value; rerender(); },
  'book-date': el => { syncBookDetails(); ui.book.date = el.value; ui.book.slot = ''; rerender(); },
  'book-agree': el => { ui.book.agree = el.checked; save(); },
  'book-upload': el => { const f = el.files?.[0]; const err = document.querySelector('[data-err="upload"]'); const msg = validateUpload(f, err); ui.book.uploadName = msg ? '' : (f?.name || ''); if (msg) { toast(msg); return; } rerender(); },
  'assign': el => { db.bookings.find(b => b.id === el.dataset.id).staffId = el.value; toast('Staff assigned.'); rerender(); },
  'prod-price': el => { productOf(el.dataset.id).price = Math.max(1, +el.value || 1); toast('Price updated.'); rerender(); },
  'design-price': el => { designOf(el.dataset.id).price = Math.max(1, +el.value || 1); toast('Design price updated everywhere.'); rerender(); },
  'inv-stock': el => { db.items.find(i => i.id === el.dataset.id).stock = Math.max(0, +el.value || 0); rerender(); },
  'qc': el => { db.jobs.find(j => j.id === el.dataset.id).qc[el.dataset.c] = el.checked; save(); },
  'perm': el => { db.permissions[el.dataset.role][el.dataset.m] = el.value; toast('Permission updated.'); save(); },
  'seo-title': el => { db.seo.find(s => s.path === el.dataset.p).title = el.value; toast('SEO title updated.'); save(); },
  'est-area': el => { if (window.__prodSel) { window.__prodSel.estArea = el.value; const p = productOf(currentRoute().split('/')[1]); const est = deliveryEstimate(el.value, deliveryLabel(p).made); const out = $('#est-out'); if (out) out.textContent = est.text; } },
  'review-photo': el => {
    const file = el.files?.[0];
    const err = el.closest('form')?.querySelector('[data-err="photo"]');
    const msg = validateUpload(file, err);
    if (msg) { window.__reviewPhoto = ''; return; }
    resizePhoto(file, url => { window.__reviewPhoto = url; toast(url ? 'Photo ready (demo, stays in this browser).' : 'Could not read that photo.'); });
  },
  'tryon-photo': el => {
    const file = el.files?.[0];
    const err = el.closest('.modal-pad')?.querySelector('[data-err="tryon"]');
    const msg = validateUpload(file, err);
    if (msg) return;
    const url = URL.createObjectURL(file);
    const out = $('#tryon-photo-out');
    if (out) out.innerHTML = `<img src="${url}" alt="Your photo (on this device only)" style="max-width:100%"><p class="price-note">Your photo — shown side by side for colour reference. Demo only; no fitting is applied and nothing is uploaded.</p>`;
  },
  'book-group-count': el => {
    const n = Math.min(6, Math.max(1, +el.value || 1));
    ui.book.groupCount = n;
    ui.book.groupNames = Array.from({ length: n }, (_, i) => (ui.book.groupNames || [])[i] || '');
    syncBookDetails(); rerender();
  },
  'co-giftwrap': el => { ui.giftWrap = el.checked; rerender(); popPrices(); },
  'co-loyalty': el => { ui.useLoyalty = el.checked; rerender(); popPrices(); },
  'consult-date': el => { ui.consultDate = el.value; ui.consultSlot = ''; rerender(); },
  'staff-pick': el => { ui.staffId = el.value; rerender(); },
};
const inputs = {
  'shop-q': el => { ui.shop.q = el.value; const pos = el.selectionStart; rerender(); const n = $('[data-input="shop-q"]'); n.focus(); n.setSelectionRange(pos, pos); },
  'shop-max': el => { ui.shop.max = +el.value; rerender(); },
  'book-note': el => { ui.book.designNote = el.value; save(); },
  'book-notes': el => { ui.book.notes = el.value; save(); },
  'admin-q': el => { ui.adminQ = el.value; const pos = el.selectionStart; rerender(); const n = $('[data-input="admin-q"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } },
  'book-monogram': el => { ui.book.studio.monogram = el.value.slice(0, DATA.studio.monogramMax); save(); const out = $('#mono-count'); if (out) out.textContent = `${ui.book.studio.monogram.length}/12`; },
  'book-gname': el => { ui.book.groupNames[+el.dataset.i] = el.value.slice(0, 60); save(); },
  'mg-value': el => { ui.measureGuide.values[el.dataset.k] = el.value; save(); },
  'pos-discount': el => { ui.pos.discount = Math.max(0, +el.value || 0); save(); },
};
function formData(form) { const o = {}; new FormData(form).forEach((v, k) => o[k] = typeof v === 'string' ? v.trim() : v); return o; }
function validPhone(p) { return /^01[3-9]\d{8}$/.test(String(p).replace(/[\s-]/g, '')) || /^\+?8801[3-9]\d{8}$/.test(String(p).replace(/[\s-]/g, '')); }
function validEmail(e) { return !e || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
const forms = {
  'newsletter': f => { const d = formData(f); if (isBot(d)) { toast('Subscribed (demo).'); f.reset(); return; } if (!validEmail(d.email) || !d.email) { showErrs({ email: 'Enter a valid email.' }); return; } toast('Subscribed (demo).'); f.reset(); },
  'contact': f => {
    const d = formData(f); if (isBot(d)) { toast('Message sent (demo). We reply within one working day.'); f.reset(); return; } const errs = {};
    if (!d.name) errs.name = 'Your name is required.';
    if (!validPhone(d.phone)) errs.phone = 'Enter a valid Bangladeshi mobile number.';
    if (!validEmail(d.email)) errs.email = 'Enter a valid email.';
    if (!d.message || d.message.length < 5) errs.message = 'Write a short message.';
    if (Object.keys(errs).length) { showErrs(errs); return; }
    db.leads.push({ id: `LD-${++db.seq}`, name: d.name, contact: d.phone, message: d.message, source: 'Contact form', date: todayISO(), handled: false });
    toast('Message sent (demo). We reply within one working day.'); f.reset(); save();
  },
  'review': f => {
    const d = formData(f);
    if (isBot(d)) { toast('Thanks! Your review is pending approval (demo).'); f.reset(); return; }
    const errs = {};
    if (!d.name) errs.name = 'Your name is required.';
    if (!d.rating) errs.rating = 'Choose a rating.';
    if (!d.text || d.text.length < 5) errs.text = 'Write a short review.';
    if (Object.keys(errs).length) { showErrs(errs); return; }
    db.reviews.push({ id: `REV-${++db.seq}`, productId: f.dataset.id, name: d.name, rating: +d.rating, text: d.text.slice(0, 600), size: d.size || '', fitTag: d.fitTag || '', photo: window.__reviewPhoto || '', pendingPhoto: window.__reviewPhoto || '', status: 'Pending', date: todayISO(), reply: '' });
    window.__reviewPhoto = '';
    toast('Thanks! Your review is pending approval (demo).'); f.reset(); save();
  },
  'qa-ask': f => {
    const d = formData(f);
    if (isBot(d)) { toast('Thanks! Your question is pending (demo).'); f.reset(); return; }
    const errs = {};
    if (!d.name) errs.name = 'Your name is required.';
    if (!d.question || d.question.length < 5) errs.question = 'Write your question.';
    if (Object.keys(errs).length) { showErrs(errs); return; }
    const p = productOf(f.dataset.id);
    db.qa.push({ id: `QA-${++db.seq}`, productId: p.id, category: p.category, name: d.name, question: d.question.slice(0, 300), answer: '', status: 'Pending', date: todayISO() });
    toast('Thanks! Your question is pending an answer (demo).'); f.reset(); save();
  },
  'qa-answer': f => {
    const d = formData(f);
    const q = db.qa.find(x => x.id === f.dataset.id);
    if (!d.answer || d.answer.length < 3) { toast('Write an answer first.'); return; }
    q.answer = d.answer; q.status = 'Published';
    toast('Answer published (demo).'); rerender();
  },
  'stock-alert': f => {
    const d = formData(f);
    if (!validPhone(d.phone)) { showErrs({ phone: 'Enter a valid Bangladeshi mobile number.' }); return; }
    db.stockAlerts.push({ id: `SA-${++db.seq}`, productId: f.dataset.id, size: d.size, phone: d.phone, date: todayISO(), notified: false });
    toast('We will notify you when this size returns (demo).'); f.reset(); save();
  },
  'size-reco': f => {
    const d = formData(f); const errs = {};
    if (!+d.height || +d.height < 120 || +d.height > 210) errs.height = 'Enter height in cm (120–210).';
    if (!+d.weight || +d.weight < 30 || +d.weight > 180) errs.weight = 'Enter weight in kg (30–180).';
    if (Object.keys(errs).length) { showErrs(errs); return; }
    const p = productOf(f.dataset.id);
    const rec = recommendSize(d.height, d.weight, d.usual);
    let size = rec.size;
    if (/slim/i.test(p.fitNote || '') && size !== 'XL') size = DATA.sizes[Math.min(3, DATA.sizes.indexOf(size) + 1)];
    $('#reco-out').innerHTML = `<div class="note-box"><p>We recommend size <b>${size}</b> for this piece (${esc(p.fitNote || 'True to size')}). Demo guidance — Custom Fit is tailored exactly.</p><button type="button" class="btn btn-maroon" data-action="reco-use" data-v="${size}">Use size ${size}</button></div>`;
  },
  'consult': f => {
    const d = formData(f); const errs = {};
    if (!d.name) errs.name = 'Your name is required.';
    if (!validPhone(d.phone)) errs.phone = 'Enter a valid Bangladeshi mobile number.';
    if (!d.date || d.date < todayISO()) errs.date = 'Choose today or a future date.';
    if (!ui.consultSlot) errs.slot = 'Choose a time slot.';
    if (Object.keys(errs).length) { showErrs(errs); return; }
    const consult = { id: `DL-CNS-${++db.seq}`, name: d.name, phone: d.phone, date: d.date, slot: ui.consultSlot, note: d.note || '', status: 'Requested', createdAt: todayISO() };
    db.consults.push(consult);
    ui.lastConsult = consult; ui.consultSlot = '';
    toast('Video consultation requested (demo).'); rerender();
  },
  'swatch': f => {
    const d = formData(f); const errs = {};
    if (!d.name) errs.name = 'Your name is required.';
    if (!validPhone(d.phone)) errs.phone = 'Enter a valid Bangladeshi mobile number.';
    if (!d.address) errs.address = 'Delivery address is required.';
    if (!(ui.swatchSel || []).length) errs.fabrics = 'Pick at least one fabric.';
    if (Object.keys(errs).length) { showErrs(errs); return; }
    const sw = { id: `DL-SW-${++db.seq}`, name: d.name, phone: d.phone, address: d.address, landmark: d.landmark || '', fabrics: [...ui.swatchSel], status: 'Requested', date: todayISO() };
    db.swatches.push(sw);
    ui.lastSwatch = sw; ui.swatchSel = [];
    toast('Swatch kit requested (demo).'); rerender();
  },
  'wedding': f => {
    const d = formData(f);
    if (!d.date || d.date < todayISO()) { showErrs({ date: 'Choose a future wedding date.' }); return; }
    ui.weddingDate = d.date; rerender();
  },
  'giftcard-buy': f => {
    const d = formData(f);
    if (!d.name) { showErrs({ name: 'Your name is required.' }); return; }
    const amount = ui.giftAmount || 1000;
    const card = { code: giftCardCode(), amount, balance: amount, status: 'Active', customerId: isCustomer() ? 'C-1001' : 'GUEST', buyer: d.name, recipient: d.recipient || '', date: todayISO() };
    db.giftCards.push(card);
    ui.myGiftCodes = [...(ui.myGiftCodes || []), card.code];
    ui.lastGift = card;
    toast('Gift card created (demo).'); rerender();
  },
  'giftcard-check': f => {
    const d = formData(f);
    const code = String(d.code || '').trim().toUpperCase();
    if (!code) { showErrs({ code: 'Enter a gift card code.' }); return; }
    const g = db.giftCards.find(x => x.code.toUpperCase() === code);
    ui.giftCheck = g ? `Balance: ${money(g.balance)} · Status: ${g.status} (demo card)` : 'No gift card matches that code.';
    rerender();
  },
  'giftcard-apply': f => { ui.giftCardCode = formData(f).code || ''; rerender(); popPrices(); },
  'track': f => {
    const d = formData(f); const errs = {};
    if (!d.orderId) errs.orderId = 'Order number is required.';
    if (!validPhone(d.phone)) errs.phone = 'Enter the phone used for the order.';
    if (Object.keys(errs).length) { showErrs(errs); return; }
    const o = db.orders.find(x => x.id.toUpperCase() === d.orderId.toUpperCase());
    const cust = o ? customerOf(o.customerId) : null;
    const phoneOk = o && (cust ? cust.phone === d.phone.replace(/[\s-]/g, '') : d.phone.replace(/[\s-]/g, '') === '01700010000');
    if (!o || !phoneOk) { $('#track-out').innerHTML = '<p class="note-box">No order matches that number and phone. Check both and try again.</p>'; return; }
    ui.trackResult = o; rerender();
  },
  'book-details': f => {
    const d = formData(f); const b = ui.book; const errs = {};
    if (!d.name) errs.name = 'Your name is required.';
    if (!validPhone(d.phone)) errs.phone = 'Enter a valid Bangladeshi mobile number.';
    if (!validEmail(d.email)) errs.email = 'Enter a valid email.';
    if (b.mode !== 'outlet') {
      if (!d.area) errs.area = 'Choose your area.';
      if (!d.address) errs.address = 'Your home address is required for the visit.';
    }
    if (!d.date || d.date < todayISO()) errs.date = 'Choose today or a future date.';
    if (!b.slot) errs.slot = 'Choose a time slot.';
    if (Object.keys(errs).length) { showErrs(errs); return; }
    Object.assign(b, { name: d.name, phone: d.phone, email: d.email || '', area: d.area || b.area, address: d.address || '', landmark: d.landmark || '', date: d.date, step: 6 });
    b.groupNames = b.groupNames || ['']; b.groupNames[0] = d.name;
    rerender();
  },
  'checkout': f => {
    const d = formData(f); const errs = {};
    if (!d.name) errs.name = 'Your name is required.';
    if (!validPhone(d.phone)) errs.phone = 'Enter a valid Bangladeshi mobile number.';
    if (!validEmail(d.email)) errs.email = 'Enter a valid email.';
    if (!d.district) errs.district = 'Choose your district or area.';
    if (!d.address) errs.address = 'Delivery address is required.';
    if (Object.keys(errs).length) { showErrs(errs); return; }
    placeOrder(d); rerender();
  },
  'coupon': f => { ui.coupon = formData(f).code || ''; rerender(); popPrices(); },
  'profile': f => { const d = formData(f); const errs = {}; if (!d.name) errs.name = 'Name is required.'; if (!validPhone(d.phone)) errs.phone = 'Enter a valid mobile number.'; if (!validEmail(d.email) || !d.email) errs.email = 'Enter a valid email.'; if (Object.keys(errs).length) { showErrs(errs); return; } const c = demoCustomer(); Object.assign(c, { name: d.name, phone: d.phone, email: d.email, area: d.area }); c.fitPrefs = { fit: d.fit || 'Regular Fit', sleeve: d.sleevePref || 'Three-quarter', note: d.fitNote || '' }; toast('Profile saved (demo). Fit preferences will pre-fill your bookings.'); rerender(); },
  'address': f => { const d = formData(f); const errs = {}; if (!d.label) errs.label = 'Label is required.'; if (!d.line) errs.line = 'Address is required.'; if (Object.keys(errs).length) { showErrs(errs); return; } db.addresses.push({ id: `A-${++db.seq}`, customerId: 'C-1001', label: d.label, line: d.line, area: d.area, isDefault: false }); rerender(); },
  'request': f => { const d = formData(f); if (!d.reason || d.reason.length < 5) { showErrs({ reason: 'Tell us what needs attention.' }); return; } db.requests.push({ id: `REQ-${++db.seq}`, orderId: d.orderId, customerId: 'C-1001', kind: d.kind, reason: d.reason, status: 'Requested', date: todayISO() }); toast('Request submitted (demo).'); rerender(); },
  'ticket': f => { const d = formData(f); const errs = {}; if (!d.subject) errs.subject = 'Subject is required.'; if (!d.message || d.message.length < 5) errs.message = 'Write your message.'; if (Object.keys(errs).length) { showErrs(errs); return; } db.tickets.push({ id: `TKT-${++db.seq}`, customerId: 'C-1001', subject: d.subject, message: d.message, reply: '', status: 'Open', date: todayISO() }); toast('Ticket sent (demo).'); rerender(); },
  'customer': f => { const d = formData(f); const errs = {}; if (!d.name) errs.name = 'Name is required.'; if (!validPhone(d.phone)) errs.phone = 'Enter a valid mobile number.'; if (Object.keys(errs).length) { showErrs(errs); return; } db.customers.push({ id: `C-${++db.seq}`, name: d.name, phone: d.phone, email: '', area: d.area, joined: todayISO(), abandoned: false }); rerender(); },
  'product': f => { const d = formData(f); const errs = {}; if (!d.name) errs.name = 'Name is required.'; if (!d.price || +d.price < 1) errs.price = 'Enter a price.'; if (Object.keys(errs).length) { showErrs(errs); return; } const id = d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24); db.products.push({ id, name: d.name, category: d.category, collection: 'Everyday', price: +d.price, discount: 0, kind: 'kurti', pattern: 'plain', fabric: 'Cotton lawn', colors: [COL.Maroon], cost: Math.round(+d.price * 0.52), sku: `DF-NEW-${db.seq}`, care: 'Gentle hand wash.', description: d.name + ' — demo product added in admin.', stock: { S: 5, M: 5, L: 5, XL: 5 }, isNew: true, isBest: false, active: true, madeToOrder: d.category === 'Custom Outfits' }); toast('Product added. Its shop page works after the next site publish (demo).'); rerender(); },
  'po': f => { const d = formData(f); if (!d.qty || +d.qty < 1) { showErrs({ qty: 'Enter a quantity.' }); return; } db.pos.push({ id: `PO-${++db.seq}`, supplierId: d.supplierId, itemId: d.itemId, qty: +d.qty, unitCost: db.items.find(i => i.id === d.itemId).avgCost, status: 'Ordered', date: todayISO() }); rerender(); },
  'expense': f => { const d = formData(f); if (!d.amount || +d.amount < 1) { showErrs({ amount: 'Enter an amount.' }); return; } db.expenses.push({ id: `EXP-${++db.seq}`, head: d.head, amount: +d.amount, note: d.note || d.head, date: todayISO() }); rerender(); },
  'coupon-admin': f => { const d = formData(f); const errs = {}; if (!d.code) errs.code = 'Code is required.'; if (!d.value || +d.value < 1) errs.value = 'Enter a value.'; if (Object.keys(errs).length) { showErrs(errs); return; } db.coupons.push({ code: d.code.toUpperCase(), kind: d.kind, value: +d.value, min: +d.min || 0, active: true, uses: 0 }); rerender(); },
  'rev-reply': f => { const rv = db.reviews.find(x => x.id === f.dataset.id); rv.reply = formData(f).reply; rerender(); },
  'cms': f => { Object.assign(db.cms, formData(f)); toast('Content saved. See it on the home page.'); rerender(); },
  'settings': f => { const d = formData(f); db.tracking.siteName = d.siteName; db.tracking.pixelOn = !!f.pixelOn.checked; db.tracking.ga4On = !!f.ga4On.checked; db.tracking.noindex = !!f.noindex.checked; toast('Settings saved (demo).'); rerender(); },
  'staff-measure': f => {
    const d = formData(f); const b = db.bookings.find(x => x.id === f.dataset.id);
    const values = {}; Object.keys(DATA.measureDefaults).forEach(k => values[k] = +(d[k] || DATA.measureDefaults[k]));
    db.measurements.push({ id: `DL-MSR-${++db.seq}`, customerId: b.customerId === 'GUEST' ? 'C-1001' : b.customerId, profile: 'Regular Fit', template: b.category, fit: d.fit, preferredLength: b.length, sleeveStyle: b.sleeve, notes: d.notes || '', values, date: todayISO(), staffId: b.staffId, customerApproved: true, adminApproved: false, history: [{ version: 1, date: todayISO(), by: staffOf(b.staffId)?.name || 'Staff', note: 'First measurement', values }] });
    toast('Measurement submitted for admin approval (demo).'); rerender();
  },
};
function bindEvents() {
  addEventListener('scroll', onScrollFX, { passive: true });
  document.addEventListener('pointerdown', e => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    btn.classList.add('dip');
    setTimeout(() => btn.classList.remove('dip'), 200);
    if (!motionOK()) return;
    setTimeout(() => {
      const ink = document.createElement('span');
      ink.className = 'ripple-ink';
      const r = btn.getBoundingClientRect();
      ink.style.left = (e.clientX - r.left) + 'px'; ink.style.top = (e.clientY - r.top) + 'px';
      btn.appendChild(ink);
      setTimeout(() => ink.remove(), 600);
    }, 60);
  });
  if (matchMedia('(pointer: fine)').matches) {
    document.addEventListener('pointermove', e => {
      const cur = $('#gold-cursor');
      if (cur) {
        const hide = ui.cursorOff || e.target.closest('input, textarea, select');
        cur.style.opacity = hide ? '0' : '1';
        cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
      const mag = e.target.closest('.btn-maroon, .btn-gold');
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = Math.max(-4, Math.min(4, (e.clientX - (r.left + r.width / 2)) / 12));
        const dy = Math.max(-4, Math.min(4, (e.clientY - (r.top + r.height / 2)) / 12));
        mag.style.transform = `translate(${dx}px, ${dy}px)`;
      }
      const card = e.target.closest('.card');
      if (card) {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.classList.add('tilt');
        card.style.transform = `perspective(700px) rotateX(${(0.5 - py) * 6}deg) rotateY(${(px - 0.5) * 6}deg)`;
        card.style.setProperty('--shine-x', (px * 100) + '%');
        card.style.setProperty('--shine-y', (py * 100) + '%');
      }
    });
    document.addEventListener('pointerout', e => {
      const mag = e.target.closest('.btn-maroon, .btn-gold');
      if (mag && !mag.contains(e.relatedTarget)) mag.style.transform = '';
      const card = e.target.closest('.card');
      if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
    });
  }
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (el && actions[el.dataset.action]) { actions[el.dataset.action](el, e); return; }
    if (e.target.id === 'modal-wrap') closeModal();
    if (e.target.id === 'bag-drawer') actions['bag-close']();
    if (!e.target.closest('.role-wrap')) $('#role-panel')?.classList.remove('open');
  });
  document.addEventListener('change', e => { const el = e.target.closest('[data-change]'); if (el && changes[el.dataset.change]) changes[el.dataset.change](el, e); });
  document.addEventListener('input', e => { const el = e.target.closest('[data-input]'); if (el && inputs[el.dataset.input]) inputs[el.dataset.input](el, e); });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-form]'); if (!f) return;
    e.preventDefault();
    const btn = f.querySelector('[type="submit"]');
    if (btn && btn.dataset.cooldown) return;
    if (btn) { btn.dataset.cooldown = '1'; btn.disabled = true; setTimeout(() => { delete btn.dataset.cooldown; btn.disabled = false; }, 1500); }
    const name = f.dataset.form;
    if (forms[name]) forms[name](f, e);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); actions['bag-close'](); } });
}

/* ===== শুরু করা (লোডার, PWA, ত্রুটি সামলানো) ===== */
function hideLoader() {
  const l = document.getElementById('loader');
  if (!l) return;
  let seen = false;
  try { seen = sessionStorage.getItem('dola-loader-seen') === '1'; sessionStorage.setItem('dola-loader-seen', '1'); } catch (e) { /* ignore */ }
  if (seen) { l.remove(); return; }
  setTimeout(() => { l.style.opacity = '0'; setTimeout(() => l.remove(), 500); }, 350);
}
function registerPWA() {
  try {
    if (!document.querySelector('link[rel="manifest"]')) {
      const linkEl = document.createElement('link');
      linkEl.rel = 'manifest'; linkEl.href = BASE + 'manifest.webmanifest';
      document.head.appendChild(linkEl);
    }
    const theme = document.createElement('meta');
    theme.name = 'theme-color'; theme.content = '#4a1220';
    document.head.appendChild(theme);
  } catch (e) { /* ignore */ }
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE }).then(reg => {
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            toastAction('New version available.', 'Reload', () => { nw.postMessage({ type: 'SKIP_WAITING' }); setTimeout(() => location.reload(), 300); });
          }
        });
      });
    }).catch(() => { /* offline features unavailable */ });
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    window.__deferredPrompt = e;
    $$('.install-btn').forEach(b => b.hidden = false);
  });
}
function init() {
  load();
  hideLoader();
  document.body.insertAdjacentHTML('beforeend', '<div id="toasts" aria-live="polite"></div><div id="modal-wrap"><div id="modal-box" role="dialog" aria-modal="true"></div></div>');
  bindEvents();
  registerPWA();
  render();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
}
if (typeof module !== 'undefined' && module.exports) {
  load();
  module.exports = { DATA, outfitMath, bookingMath, bagMath, bundleMath, studioMath, builderMath, lookTotals, lookBundleSave, LOOKS, salePrice, styleAdjustments, recommendSize, deliveryEstimate, getDb: () => db, getUi: () => ui, buildSeed };
}
