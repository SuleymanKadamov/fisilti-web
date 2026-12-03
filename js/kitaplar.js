/* Fısıltı · tüm kitaplar sayfası */
(() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const B = window.FISILTI_BOOKS || [];
  const LANG = { tr: 'Türkçe', uz: 'Özbekçe', en: 'İngilizce', ar: 'Arapça', es: 'İspanyolca' };
  const CAT = { roman: 'Roman', oyku: 'Öykü', siir: 'Şiir', polisiye: 'Polisiye', fantastik: 'Fantastik', tiyatro: 'Tiyatro', felsefe: 'Felsefe', tarih: 'Tarih' };
  const grid = document.getElementById('grid'), filters = document.getElementById('filters'), q = document.getElementById('q');
  let active = 'all';
  document.getElementById('catCount').textContent = `${B.length} klasik, 5 dil. Hepsi tek abonelikte.`;

  const chips = [['all', 'Hepsi'], ...Object.entries(LANG).map(([k, v]) => ['l:' + k, v]), ...Object.entries(CAT).filter(([k]) => B.some(b => b.k.includes(k))).map(([k, v]) => ['k:' + k, v])];
  filters.innerHTML = chips.map(([k, v]) => `<button type="button" data-f="${esc(k)}" aria-pressed="${k === 'all'}">${esc(v)}</button>`).join('');
  filters.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    active = b.dataset.f;
    filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    render();
  });
  q.addEventListener('input', render);

  const norm = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '');
  function render() {
    const term = norm(q.value.trim());
    const list = B.filter(b => {
      if (active.startsWith('l:') && !b.l.includes(active.slice(2))) return false;
      if (active.startsWith('k:') && !b.k.includes(active.slice(2))) return false;
      return !term || norm(b.t + ' ' + b.a).includes(term);
    });
    grid.innerHTML = list.length ? list.map(b => `
      <a class="card" href="https://play.google.com/store/apps/details?id=com.fisiltiapp.kitap" target="_blank" rel="noopener noreferrer" title="${esc(b.d)}">
        <div class="card-cover"><img src="img/covers/${encodeURIComponent(b.id)}.webp" alt="${esc(b.t)} kapağı" loading="lazy"></div>
        <h3>${esc(b.t)}</h3><p>${esc(b.a)}</p>
        <div class="langs">${b.l.map(l => `<span>${esc(l.toUpperCase())}</span>`).join('')}</div>
      </a>`).join('') : '<p class="empty">Bu aramada kitap bulunamadı.</p>';
  }
  render();
})();
