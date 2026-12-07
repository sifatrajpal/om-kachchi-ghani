{
  // mobile menu
  const mb = document.getElementById('menuBtn'), ln = document.getElementById('links');
  if (mb && ln) {
    mb.addEventListener('click', () => { const o = ln.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
    ln.addEventListener('click', e => { if (e.target.closest('a')) { ln.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });
  }

  // header: hide on scroll down, show on scroll up
  const hdr = document.getElementById('hdr');
  let last = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    hdr.classList.toggle('shadow', y > 10);
    hdr.classList.toggle('hide', y > last && y > 400 && !(ln && ln.classList.contains('open')));
    last = y;
  }, { passive: true });

  // reveal on scroll
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  } else els.forEach(el => el.classList.add('in'));

  // videos: play muted only while on screen; show placeholder if file is missing; sound toggle
  const vids = document.querySelectorAll('.vid');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    const v = e.target.querySelector('video');
    if (!v || e.target.classList.contains('missing')) return;
    if (e.isIntersecting && !reduce) { v.play().catch(() => {}); } else { v.pause(); }
  }), { threshold: .35 }) : null;
  vids.forEach(box => {
    const v = box.querySelector('video');
    if (!v) return;
    const src = v.querySelector('source');
    const miss = () => box.classList.add('missing');
    if (src) src.addEventListener('error', miss);
    v.addEventListener('error', miss);
    if (vio) vio.observe(box);
    const b = box.querySelector('.snd');
    if (b) b.addEventListener('click', () => {
      v.muted = !v.muted;
      if (!v.muted) { v.play().catch(() => {}); document.querySelectorAll('.vid video').forEach(o => { if (o !== v) o.muted = true; }); }
      document.querySelectorAll('.vid .snd').forEach(x => x.setAttribute('aria-pressed', !x.closest('.vid').querySelector('video').muted));
      b.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off');
    });
  });

  // price unit toggle (landing page)
  const labels = { l: 'per litre', kg: 'per kilo', tin: 'per 15 kg tin' };
  const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
  const tbtns = document.querySelectorAll('.toggle button');
  tbtns.forEach(b => b.addEventListener('click', () => {
    const u = b.dataset.unit;
    tbtns.forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('.price[data-l]').forEach(p => {
      const v = p.dataset[u], s = p.querySelector('.v');
      p.querySelector('.u').textContent = labels[u];
      s.style.opacity = 0;
      setTimeout(() => {
        if (v) { s.textContent = fmt(v); s.classList.remove('na'); }
        else { s.textContent = 'Not in tins'; s.classList.add('na'); }
        s.style.opacity = 1;
      }, 180);
    });
  }));

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
}
