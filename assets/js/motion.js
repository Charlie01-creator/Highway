/* Motion utilities: scroll reveals, sticky-header state, light parallax. Loaded in <head> so the "js" class exists before first paint.
   Without JS (or if anything fails) every element stays visible. Honours prefers-reduced-motion. */
(() => {
  const root = document.documentElement; root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('DOMContentLoaded', () => {
    const $ = s => document.querySelector(s), els = [...document.querySelectorAll('.rv,.mask')];
    els.forEach(e => { if (e.dataset.d) e.style.setProperty('--d', e.dataset.d + 's'); });
    try {
      if (reduce || !('IntersectionObserver' in window)) els.forEach(e => e.classList.add('in'));
      else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
        els.forEach(e => io.observe(e)); }
    } catch (err) { els.forEach(e => e.classList.add('in')); }
    const hdr = $('.hdr'), solid = () => hdr.classList.toggle('solid', scrollY > 60); solid(); addEventListener('scroll', solid, { passive: true });
    const bg = $('.atmos .bg');   // parallax: desktop only, transform-only, one rAF per frame
    if (bg && !reduce && matchMedia('(min-width: 900px)').matches) { let t = false;
      const upd = () => { const r = bg.parentElement.getBoundingClientRect(); bg.style.transform = `translate3d(0,${(((r.top + r.height / 2 - innerHeight / 2) / innerHeight) * -60).toFixed(1)}px,0)`; t = false; };
      addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(upd); } }, { passive: true }); upd(); }
  });
})();
