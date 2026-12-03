/* ===== Highway Bar, Grill and Restaurant: business configuration. All business facts live here.
   confirmed:false means NOT yet verified with management. While false:
     phone.confirmed    -> number hidden, no call link
     whatsapp.confirmed -> no WhatsApp button or link anywhere
     hours.confirmed    -> hours are not published
   Values are format-checked too: a "confirmed" flag with a malformed number keeps the feature off. ===== */
window.SITE = {
  name: 'Highway Bar, Grill and Restaurant',
  short: 'Highway',
  url: 'https://highway.example',               // PLACEHOLDER. Run: node scripts/set-domain.js https://your-real-domain
  address: { line: 'Kawanda–Nakyesanja, Bombo Road', country: 'Uganda', confirmed: false },  // as shown by the Google Maps listing; confirm with management
  phone: { display: '+256 766 532343', e164: '+256766532343', confirmed: false },           // reported, unverified
  whatsapp: { number: '256766532343', confirmed: false },                                   // digits with country code. Reported number, unverified
  hours: { display: '7:00 AM–11:00 PM daily', confirmed: false },                            // reported, unverified: NOT published until confirmed:true
  reservations: { enabled: false },   // "Reserve a table" appears only when true AND WhatsApp or phone is confirmed (it opens a WhatsApp message or a call; there is no booking system)
  entertainment: { liveMusic: true, events: [] },   // liveMusic comes from the client brief: set false if management does not confirm it. events: [{ date: 'Friday 7 Nov', title: 'Performer', note: '' }]. Add only CONFIRMED events
  parking: { display: 'Spacious parking area', confirmed: false },   // shown in Contact only when confirmed:true
  maps: {
    listing: 'https://maps.app.goo.gl/CUgKEQpBHfZsgLpN8',                                    // the restaurant's Google Maps listing
    query: 'Highway Bar, Grill and Restaurant, Kawanda Nakyesanja, Bombo Rd, Kawanda',       // used for the embedded map and directions
    directionsUrl: ''                                                                        // optional exact https directions link (overrides the search above)
  },
  social: {                                      // a link appears only when verified:true and the url is https
    instagram: { url: '', verified: false },
    facebook: { url: '', verified: false },
    tiktok: { url: '', verified: false }
  },
  credit: { show: false, text: 'Website by Nexora Tech Designs' },                           // set show:true only when the client approves the credit
  /* Photos: set src to a file in assets/img/. Optional: srcset + sizes for responsive files, e.g.
     srcset: 'assets/img/hero-800.webp 800w, assets/img/hero-1600.webp 1600w', sizes: '100vw' */
  images: {
    hero:  { src: 'assets/img/.jpg', alt: 'Grilled food at Highway Bar, Grill and Restaurant', label: 'hero: atmospheric grilled food or dining room, wide landscape', spec: '16:9, 2400 px wide' },
    story: { src: 'assets/img/.jpg', alt: 'Dining at Highway', label: 'the dining experience, portrait', spec: '4:5, 1400 px tall' },
    dish1: { src: 'assets/img/.jpg', alt: 'A signature dish at Highway', label: 'signature dish 1', spec: '16:11, 1800 px wide' },
    dish2: { src: 'assets/img/.jpg', alt: 'A signature dish at Highway', label: 'signature dish 2', spec: '5:6, 1400 px tall' },
    dish3: { src: 'assets/img/.jpg', alt: 'A signature dish at Highway', label: 'signature dish 3', spec: '16:11, 1800 px wide' },
    dish4: { src: 'assets/img/.jpg', alt: 'A signature dish at Highway', label: 'signature dish 4', spec: '5:6, 1400 px tall' },
    bar1:  { src: 'assets/img/.jpg', alt: 'The bar at Highway', label: 'the bar, warm light, drinks on the counter (portrait)', spec: '4:5, 1400 px tall' },
    bar2:  { src: 'assets/img/.jpg', alt: 'A drink at Highway', label: 'a drink close up (square)', spec: '1:1, 1000 px' },
    live1: { src: 'assets/img/.jpg', alt: 'Live music at Highway', label: 'live music evening: stage, performers or crowd', spec: '4:5 portrait or 1:1, 1600 px' },
    atmos: { src: 'assets/img/.jpg', alt: 'The atmosphere at Highway', label: 'interior or bar atmosphere, full width', spec: '16:9, 2400 px wide' },
    g1: { src: 'assets/img/.jpg', alt: 'Grilled dish at Highway', label: 'grilled dish' },
    g2: { src: 'assets/img/.jpg', alt: 'A drink at Highway', label: 'drink' },
    g3: { src: 'assets/img/.jpg', alt: 'Food at Highway', label: 'food' },
    g4: { src: 'assets/img/.jpg', alt: 'Interior at Highway', label: 'interior' },
    g5: { src: 'assets/img/.jpg', alt: 'Dining atmosphere at Highway', label: 'dining atmosphere (tall)' },
    g6: { src: 'assets/img/.jpg', alt: 'A table at Highway', label: 'table detail' },
    g7: { src: 'assets/img/.jpg', alt: 'Highway exterior', label: 'exterior' },
    g8: { src: 'assets/img/.jpg', alt: 'Evening at Highway', label: 'evening atmosphere (wide)' },
    exp1: { src: 'assets/img/.jpg', alt: 'Friends dining together at Highway', label: 'friends at the table', spec: '4:5' },
    exp2: { src: 'assets/img/.jpg', alt: 'A family meal at Highway', label: 'a family meal', spec: '3:4' },
    exp3: { src: 'assets/img/.jpg', alt: 'A relaxed evening at Highway', label: 'a relaxed evening', spec: '1:1' }
  }
};
