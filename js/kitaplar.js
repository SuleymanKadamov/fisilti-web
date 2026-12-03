/* Fısıltı · tüm kitaplar sayfası */
(() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const B = window.FISILTI_BOOKS || [];
  const LANG = { tr: 'Türkçe', uz: 'Özbekçe', en: 'İngilizce', ar: 'Arapça', es: 'İspanyolca' };
  const CAT = { roman: 'Roman', oyku: 'Öykü', siir: 'Şiir', polisiye: 'Polisiye', fantastik: 'Fantastik', tiyatro: 'Tiyatro', felsefe: 'Felsefe', tarih: 'Tarih' };
  const grid = document.getElementById('grid'), filters = document.getElementById('filters'), q = document.getElementById('q');
  let lang = 'all', cat = 'all';
  document.getElementById('catCount').textContent = `${B.length} klasik, 5 dil. Hepsi tek abonelikte.`;

  // İki ayrı filtre satırı: Dil ve Tür (birlikte çalışır)
  const cats = Object.entries(CAT).filter(([k]) => B.some(b => b.k.includes(k)));
  const row = (name, label, items) => `<div class="f-row" data-group="${name}" role="group" aria-label="${esc(label)}">
      <span class="f-label">${esc(label)}</span>
      <div class="f-chips">${[['all', 'Hepsi'], ...items].map(([k, v]) => `<button type="button" data-v="${esc(k)}" aria-pressed="${k === 'all'}">${esc(v)}</button>`).join('')}</div>
    </div>`;
  filters.innerHTML = row('lang', 'Dil', Object.entries(LANG)) + row('cat', 'Tür', cats);
  filters.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const r = b.closest('.f-row');
    if (r.dataset.group === 'lang') lang = b.dataset.v; else cat = b.dataset.v;
    r.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    r.querySelector('.f-chips').scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' });
    render();
  });
  q.addEventListener('input', render);

  const norm = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '');
  function render() {
    const term = norm(q.value.trim());
    const list = B.filter(b => {
      if (lang !== 'all' && !b.l.includes(lang)) return false;
      if (cat !== 'all' && !b.k.includes(cat)) return false;
      return !term || norm(b.t + ' ' + b.a).includes(term);
    });
    grid.innerHTML = list.length ? list.map(b => `
      <a class="card" href="https://play.google.com/store/apps/details?id=com.fisiltiapp.kitap" target="_blank" rel="noopener noreferrer" title="${esc(b.d)}">
        <div class="card-cover"><img src="img/covers/${encodeURIComponent(b.id)}.webp" alt="${esc(b.t)} kapağı" loading="lazy"></div>
        <h3>${esc(b.t)}</h3><p>${esc(b.a)}</p>
        <div class="langs">${b.l.map(l => `<span>${esc(l.toUpperCase())}</span>`).join('')}</div>
      </a>`).join('') : '<p class="empty">Bu seçimde kitap yok. Başka bir dil ya da tür dene.</p>';
    // kartlar sırayla belirir
    grid.querySelectorAll('.card').forEach((c, i) => { c.style.animationDelay = `${Math.min(i, 18) * 30}ms`; });
    document.getElementById('catCount').textContent = lang === 'all' && cat === 'all' && !term
      ? `${B.length} klasik, 5 dil. Hepsi tek abonelikte.` : `${list.length} kitap bulundu`;
  }
  render();
})();
