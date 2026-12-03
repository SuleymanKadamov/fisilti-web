/* Fısıltı · tüm kitaplar sayfası */
(() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const I = window.FI18N || { lang: 'tr', t: s => s, book: b => ({ title: b.t, desc: b.d }) };
  const t = I.t;
  const B = window.FISILTI_BOOKS || [];
  const LANG = Object.fromEntries(Object.entries({ tr: 'Türkçe', uz: 'Özbekçe', en: 'İngilizce', ar: 'Arapça', es: 'İspanyolca' }).map(([a, v]) => [a, t(v)]));
  const CAT = Object.fromEntries(Object.entries({ roman: 'Roman', oyku: 'Öykü', siir: 'Şiir', polisiye: 'Polisiye', fantastik: 'Fantastik', tiyatro: 'Tiyatro', felsefe: 'Felsefe', tarih: 'Tarih' }).map(([a, v]) => [a, t(v)]));
  const grid = document.getElementById('grid'), filters = document.getElementById('filters'), q = document.getElementById('q');
  let lang = 'all', cat = 'all';
  document.getElementById('catCount').textContent = `${B.length} ${t('klasik, 5 dil. Hepsi tek abonelikte.')}`;

  // İki ayrı filtre satırı: Dil ve Tür (birlikte çalışır)
  const cats = Object.entries(CAT).filter(([k]) => B.some(b => b.k.includes(k)));
  const row = (name, label, items) => `<div class="f-row" data-group="${name}" role="group" aria-label="${esc(label)}">
      <div class="f-chips">${[['all', t('Hepsi')], ...items].map(([k, v]) => `<button type="button" data-v="${esc(k)}" aria-pressed="${k === 'all'}">${esc(v)}</button>`).join('')}</div>
    </div>`;
  filters.innerHTML = row('lang', t('Dil'), Object.entries(LANG)) + row('cat', t('Tür'), cats);
  filters.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const r = b.closest('.f-row');
    if (r.dataset.group === 'lang') lang = b.dataset.v; else cat = b.dataset.v;
    r.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    r.querySelector('.f-chips').scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' });
    render();
  });
  const fade = () => filters.querySelectorAll('.f-chips').forEach(c => c.classList.toggle('overflow', c.scrollWidth > c.clientWidth + 2));
  fade(); addEventListener('resize', fade);
  q.addEventListener('input', render);

  const norm = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '');
  function render() {
    const term = norm(q.value.trim());
    const list = B.filter(b => {
      if (lang !== 'all' && !b.l.includes(lang)) return false;
      if (cat !== 'all' && !b.k.includes(cat)) return false;
      return !term || norm(b.t + ' ' + (b.te || '') + ' ' + b.a).includes(term);
    });
    grid.innerHTML = list.length ? list.map(b => `
      <a class="card" href="https://play.google.com/store/apps/details?id=com.fisiltiapp.kitap" target="_blank" rel="noopener noreferrer" title="${esc(I.book(b).desc)}">
        <div class="card-cover"><img src="img/covers/${encodeURIComponent(b.id)}.webp" alt="${esc(I.book(b).title)} ${esc(t('kapağı'))}" loading="lazy"></div>
        <h3>${esc(I.book(b).title)}</h3><p>${esc(b.a)}</p>
        <div class="langs">${b.l.map(l => `<span>${esc(l.toUpperCase())}</span>`).join('')}</div>
      </a>`).join('') : `<p class="empty">${esc(t('Bu seçimde kitap yok. Başka bir dil ya da tür dene.'))}</p>`;
    // kartlar sırayla belirir
    grid.querySelectorAll('.card').forEach((c, i) => { c.style.animationDelay = `${Math.min(i, 18) * 30}ms`; });
    document.getElementById('catCount').textContent = lang === 'all' && cat === 'all' && !term
      ? `${B.length} ${t('klasik, 5 dil. Hepsi tek abonelikte.')}` : `${list.length} ${t('kitap bulundu')}`;
  }
  render();
})();
