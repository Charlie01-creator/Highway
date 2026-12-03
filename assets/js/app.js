(() => {
  'use strict';
  const C = window.SITE, M = window.MENU;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [x, v] of Object.entries(a)) x === 'class' ? e.className = v : e.setAttribute(x, v); e.append(...k); return e; };
  const isHttps = u => { try { return new URL(u).protocol === 'https:'; } catch (e) { return false; } };
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- contact readiness: on only if confirmed AND well formed ---- */
  const okPhone = C.phone.confirmed === true && /^\+[1-9]\d{7,14}$/.test(C.phone.e164 || '');
  const okWa = C.whatsapp.confirmed === true && /^[1-9]\d{7,14}$/.test(C.whatsapp.number || '');
  const okHours = C.hours.confirmed === true && !!C.hours.display;
  const safe = u => (u && isHttps(u)) ? u : '';
  const links = { tel: okPhone ? 'tel:' + C.phone.e164 : '', wa: okWa ? `https://wa.me/${C.whatsapp.number}` : '', map: safe(C.maps.listing),
    dir: safe(C.maps.directionsUrl) || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(C.maps.query)}` };
  $$('[data-link]').forEach(a => { const u = links[a.dataset.link];
    if (u) { a.href = u; if (a.dataset.link !== 'tel') { a.target = '_blank'; a.rel = 'noopener'; } } else { a.removeAttribute('href'); if (a.dataset.off === 'hide') (a.closest('li,[data-row]') || a).hidden = true; } });
  const cfg = { parking: C.parking.display || '', name: C.name, address: C.address.line + ', ' + C.address.country, phone: okPhone ? C.phone.display : 'To be confirmed', hours: okHours ? C.hours.display : 'To be confirmed' };
  $$('[data-cfg]').forEach(n => n.textContent = cfg[n.dataset.cfg]);
  $$('[data-row="wa"]').forEach(n => n.hidden = !okWa);
  $$('[data-row="parking"]').forEach(n => n.hidden = !(C.parking.confirmed === true && C.parking.display));
  /* reservations: no booking system exists. The CTA only appears when switched on AND there is a confirmed way to reach the restaurant */
  const resOn = !!(C.reservations && C.reservations.enabled === true && (okWa || okPhone));
  const resHref = okWa ? `https://wa.me/${C.whatsapp.number}?text=${encodeURIComponent('Hello Highway, I would like to reserve a table.')}` : (okPhone ? 'tel:' + C.phone.e164 : '');
  $$('[data-reserve]').forEach(a => { a.hidden = !resOn; if (resOn) { a.href = resHref; if (okWa) { a.target = '_blank'; a.rel = 'noopener'; } } });
  $$('[data-noreserve]').forEach(a => a.hidden = resOn);
  /* live music / entertainment: wording follows the flag; events render only if management has supplied them */
  const ent = C.entertainment || {}, liveOn = ent.liveMusic !== false;
  if (!liveOn) { C.images.live1.alt = 'An evening at Highway'; C.images.live1.label = 'an evening at the restaurant'; $('#live-eyebrow').textContent = 'Evenings at Highway'; $('#hlv').textContent = 'Good Evenings, After Dark.'; $('#live-copy').textContent = 'Good food, good drinks and good company.';
    $$('a[href="#live"]').forEach(a => a.textContent = 'Evenings'); }
  const evs = (ent.events || []).filter(e => e && e.title && e.date), box = $('#live-events');
  if (evs.length) { const ul = el('ul', { class: 'events rv' }); evs.forEach(e => ul.append(el('li', {}, el('span', { class: 'd' }, e.date), el('span', { class: 't' }, e.title), ...(e.note ? [el('span', { class: 'n' }, e.note)] : [])))); box.append(ul); }
  else box.append(el('p', { class: 'ev-empty rv' }, liveOn ? 'Upcoming live music events and performers will be announced here.' : 'Entertainment announcements will appear here.'));
  $('#map').src = `https://www.google.com/maps?q=${encodeURIComponent(C.maps.query)}&z=15&output=embed`;
  const soc = Object.entries(C.social || {}).filter(([, v]) => v && v.verified === true && isHttps(v.url)), sl = $('#social');
  soc.forEach(([k, v]) => sl.append(el('li', {}, el('a', { href: v.url, rel: 'noopener', target: '_blank' }, k[0].toUpperCase() + k.slice(1)))));
  $('#social-wrap').hidden = !soc.length;
  const cr = $('#credit'); if (C.credit && C.credit.show) cr.textContent = C.credit.text; else cr.hidden = true;
  $('#year').textContent = new Date().getFullYear();

  /* ---- images: placeholders until a src is set ---- */
  const fill = fig => { const d = C.images[fig.dataset.img]; if (!d) return;
    if (d.src) { fig.classList.remove('ph'); fig.removeAttribute('role'); fig.removeAttribute('aria-label');
      const a = { src: d.src, alt: d.alt, loading: fig.dataset.eager ? 'eager' : 'lazy', decoding: 'async' }; if (d.srcset) { a.srcset = d.srcset; a.sizes = d.sizes || '100vw'; }
      fig.replaceChildren(el('img', a)); if (fig.dataset.lb) { fig.tabIndex = 0; fig.setAttribute('role', 'button'); fig.setAttribute('aria-label', 'View larger: ' + d.alt); } }
    else { fig.setAttribute('role', 'img'); fig.setAttribute('aria-label', 'Placeholder: ' + d.label);
      fig.replaceChildren(el('span', {}, 'Photo to supply: ' + d.label, ...(d.spec ? [el('small', {}, d.spec)] : []))); } };

  /* ---- menu data validation ---- */
  const catIds = new Set(M.categories.map(c => c.id)), items = [], seen = new Set();
  M.items.forEach(i => { const bad = typeof i.id !== 'string' || !/^[\w-]+$/.test(i.id) || seen.has(i.id) || !i.name || !catIds.has(i.cat) || !Number.isInteger(i.price) || i.price <= 0;
    if (bad) console.warn('[Highway] Skipped invalid or duplicate menu item:', i.id); else { seen.add(i.id); items.push(i); } });
  const fmt = n => 'UGX ' + n.toLocaleString('en-US');
  const sample = () => M.isSample ? el('span', { class: 'tag' }, 'Sample') : '';
  const priceEl = i => M.pricesConfirmed === true ? el('span', { class: 'pr' }, fmt(i.price)) : el('span', { class: 'pr tbc' }, 'Price to be confirmed');

  /* ---- signature dishes ---- */
  const dishes = $('#dishes');
  items.filter(i => i.featured && i.available !== false).slice(0, 4).forEach((i, n) => {
    dishes.append(el('article', { class: 'dish' },
      el('div', { class: 'fr mask' }, el('figure', { class: 'ph', 'data-img': 'dish' + (n + 1) })),
      el('div', { class: 'rv', 'data-d': '.15' }, el('span', { class: 'num' }, '0' + (n + 1)), el('h3', {}, i.name, sample()), el('hr', { class: 'rule' }),
        el('p', { class: 'lead' }, i.desc), M.pricesConfirmed === true ? el('p', { class: 'price' }, fmt(i.price)) : el('p', { class: 'price' }, 'Price to be confirmed'))));
  });

  /* ---- gallery + lightbox ---- */
  const gal = $('#gal'), lb = $('#lb'), lbImg = $('img', lb), lbCount = $('.count', lb), shown = [];
  for (let i = 1; i <= 8; i++) gal.append(el('div', { class: 'fr mask g' + i, 'data-d': String((i % 3) * .1) }, el('figure', { class: 'ph', 'data-img': 'g' + i, 'data-lb': '1' })));
  $$('[data-img]').forEach(fill);
  $$('#gal figure').forEach(f => { const d = C.images[f.dataset.img]; if (d.src) { f._i = shown.length; shown.push(d); } });
  let cur = 0;
  const show = i => { cur = (i + shown.length) % shown.length; const d = shown[cur]; lbImg.src = d.src; lbImg.alt = d.alt; lbCount.textContent = `${cur + 1} / ${shown.length}`; };
  const open = i => { show(i); lb.showModal(); };
  gal.addEventListener('click', e => { const f = e.target.closest('figure'); if (f && f._i !== undefined) open(f._i); });
  gal.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const f = e.target.closest('figure'); if (f && f._i !== undefined) { e.preventDefault(); open(f._i); } });
  $('.pv', lb).addEventListener('click', () => show(cur - 1)); $('.nx', lb).addEventListener('click', () => show(cur + 1)); $('.x', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('stage')) lb.close(); });
  let sx = null; const st = $('.stage', lb);   // swipe
  st.addEventListener('pointerdown', e => { sx = e.clientX; }); st.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
  st.addEventListener('pointercancel', () => { sx = null; });

  /* ---- menu: category filter + search ---- */
  $('#sample').hidden = !M.isSample;
  const list = $('#mlist'), none = $('#none'), live = $('#mlive'), cats = $('#cats'); let cat = 'all', q = '';
  [{ id: 'all', name: 'All' }, ...M.categories.filter(c => items.some(i => i.cat === c.id))].forEach(c => cats.append(el('button', { type: 'button', 'data-cat': c.id, 'aria-pressed': String(c.id === 'all') }, c.name)));
  const render = () => { const rows = items.filter(i => (cat === 'all' || i.cat === cat) && (!q || (i.name + ' ' + (i.desc || '')).toLowerCase().includes(q)));
    list.replaceChildren(...rows.map((i, n) => el('li', { class: 'mi' + (i.available === false ? ' off' : '') + (i.image ? ' has-img' : ''), style: `--i:${Math.min(n, 12)}` },
      ...(i.image ? [el('img', { class: 'thumb', src: i.image, alt: i.name, loading: 'lazy', width: '72', height: '72' })] : []),
      el('div', { class: 'top' }, el('h3', {}, i.name), sample(), el('span', { class: 'lead-dots', 'aria-hidden': 'true' }), i.available === false ? el('span', { class: 'pr tbc' }, 'Unavailable today') : priceEl(i)),
      el('p', {}, i.desc || ''))));
    none.hidden = rows.length > 0; live.textContent = rows.length + (rows.length === 1 ? ' dish shown' : ' dishes shown'); };
  cats.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.cat === cat) return; cat = b.dataset.cat;
    $$('button', cats).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (reduce()) { render(); return; } list.classList.add('swap'); setTimeout(() => { render(); list.classList.remove('swap'); }, 200); });
  $('#q').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); render(); });
  render();
  $$('[data-goto-cat]').forEach(l => l.addEventListener('click', () => { const b = $(`#cats button[data-cat="${l.dataset.gotoCat}"]`); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); }));

  /* ---- navigation ---- */
  const nav = $('#nav'), burger = $('#burger'), root = document.documentElement;
  const setNav = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o)); burger.textContent = o ? 'Close' : 'Menu'; root.classList.toggle('noscroll', o && matchMedia('(max-width:960px)').matches); };
  burger.addEventListener('click', () => { const o = !nav.classList.contains('open'); setNav(o); if (o) $('a', nav).focus(); });
  $$('#nav a').forEach(a => a.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); burger.focus(); } });
  matchMedia('(min-width:961px)').addEventListener('change', e => { if (e.matches) setNav(false); });
  const navLinks = $$('#nav a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.getAttribute('href') === '#' + e.target.dataset.nav ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main [data-nav]').forEach(s => spy.observe(s));
})();
