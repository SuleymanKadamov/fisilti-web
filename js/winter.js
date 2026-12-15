/* =========================================================
   Fısıltı · Kış Masalı (yılbaşı teması)
   1 Aralık – 5 Ocak arası kendiliğinden açılır, sonra site normal haline döner.
   Önizleme için: ?tema=yilbasi · kapatmak için: ?tema=normal
   Kar, uygulamadaki gibi: yavaşça yağar, kartların üstüne konar ve biriktikçe kabarır;
   parmakla (telefonda) ya da fareyle (bilgisayarda) üstünden geçince birikmiş kar dökülür.
   ========================================================= */
(() => {
  const q = new URLSearchParams(location.search).get('tema');
  const now = new Date(), M = now.getMonth(), D = now.getDate();
  const on = q === 'yilbasi' ? true : q === 'normal' ? false : (M === 11 || (M === 0 && D <= 5));
  if (!on) return;

  const html = document.documentElement;
  html.classList.add('yilbasi');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const I = window.FI18N || { lang: 'tr', t: (s) => s };
  const EN = I.lang === 'en';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = innerWidth < 700;
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  $$('.xm-only').forEach((el) => el.removeAttribute('hidden'));

  /* ---------------- gökyüzü: yıldızlar + ışık zinciri ---------------- */
  const stars = $('.wstars');
  if (stars) {
    let h = '';
    for (let i = 0; i < (mobile ? 40 : 80); i++) {
      const z = (1 + Math.random() * 1.6).toFixed(1);
      h += `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 58).toFixed(1)}%;width:${z}px;height:${z}px;opacity:${(.25 + Math.random() * .6).toFixed(2)};animation-delay:${(-Math.random() * 4).toFixed(1)}s"></i>`;
    }
    stars.innerHTML = h;
  }
  function garland() {
    const hero = $('#hero'); if (!hero) return;
    $('.wgarland', hero)?.remove();
    const W = hero.clientWidth, H = mobile ? 36 : 44, waves = Math.max(3, Math.round(W / 240));
    const yAt = (x) => 9 + 7 * Math.sin((x / W) * Math.PI * waves);
    let d = '';
    for (let x = 0; x <= W; x += 6) d += `${x ? 'L' : 'M'}${x} ${yAt(x).toFixed(1)} `;
    const C = ['#FFC46B', '#FF7A5A', '#FFE8AA', '#F0A050'];
    const n = Math.max(9, Math.round(W / 64));
    let b = '';
    for (let i = 0; i < n; i++) {
      const x = ((i + .5) * W) / n;
      b += `<i style="left:${x.toFixed(0)}px;top:${(yAt(x) + 3).toFixed(1)}px;--c:${C[i % 4]};animation-delay:${((i * .43) % 2.6).toFixed(2)}s"></i>`;
    }
    const g = document.createElement('div');
    g.className = 'wgarland'; g.setAttribute('aria-hidden', 'true');
    g.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#3A2820" stroke-width="1.4"/></svg>${b}`;
    hero.appendChild(g);
  }
  garland();
  let gw = innerWidth;
  addEventListener('resize', () => { if (Math.abs(innerWidth - gw) > 40) { gw = innerWidth; garland(); } });

  /* ---------------- yeni yıl sayacı ---------------- */
  const year = M === 0 ? now.getFullYear() : now.getFullYear() + 1;
  const target = new Date(year, 0, 1, 0, 0, 0);
  const chip = $('#nyChip'), title = $('#xcTitle');
  const daysLeft = () => Math.ceil((target - new Date()) / 864e5);
  if (M === 0) {
    if (chip) chip.textContent = EN ? `Happy ${year}!` : `${year} başladı, mutlu yıllar!`;
    if (title) title.textContent = EN ? `${year} is here. Start it with a book.` : `${year} geldi. İlk kitabın seninle.`;
    $('#xcDigits')?.remove();
  } else {
    const n = daysLeft();
    if (chip) chip.textContent = n <= 1 ? (EN ? 'New Year is tomorrow' : 'Yeni yıl yarın') : (EN ? `${n} days to New Year` : `Yeni yıla ${n} gün`);
    if (title) title.textContent = EN ? `Step into ${year} with a book.` : `${year}'ye bir kitapla gir.`;
    const cells = Object.fromEntries($$('#xcDigits b').map((b) => [b.dataset.u, b]));
    const pad = (v) => String(v).padStart(2, '0');
    const tick = () => {
      let ms = Math.max(0, target - new Date());
      const v = { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
      for (const k in v) {
        const el = cells[k]; if (!el) continue;
        const txt = pad(v[k]);
        if (el.textContent !== txt) { el.textContent = txt; if (!reduced) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); } }
      }
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------------- arka plan sesleri ---------------- */
  const players = {};
  $$('.xn-amb button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.amb, playing = btn.getAttribute('aria-pressed') === 'true';
      $$('.xn-amb button').forEach((b) => { b.setAttribute('aria-pressed', 'false'); players[b.dataset.amb]?.pause(); });
      if (playing) return;
      const a = players[k] || (players[k] = Object.assign(new Audio(`audio/ambient/${k}.mp3`), { loop: true, volume: .7 }));
      a.currentTime = 0;
      a.play().then(() => btn.setAttribute('aria-pressed', 'true')).catch(() => {});
    });
  });

  /* ---------------- günün alıntısı (gerçek ilk cümleler) ---------------- */
  const B = window.FISILTI_BOOKS || [];
  const pick = ['kurk-mantolu-madonna', 'otkan-kunlar', 'kasagi-ve-diger-hikayeler', 'dracula', 'secret-garden', 'kuyucakli-yusuf'];
  const quotes = pick.map((id) => B.find((b) => b.id === id)).filter((b) => b && b.x).map((b) => {
    const s = (b.x[1].match(/^.{20,160}?[.!?…](?=\s|$)/) || [b.x[1].slice(0, 120) + '…'])[0];
    return { q: s.trim(), c: `${EN ? (b.te || b.t) : b.t} · ${b.a}`, dir: b.x[0] === 'ar' ? 'rtl' : 'ltr' };
  }).filter((x) => x.q.length > 25);
  const nq = $('#xnQuote'), nc = $('#xnCite'), card = $('#xnNotif');
  let qi = 0;
  const showQ = () => {
    if (!quotes.length || !card) return;
    const x = quotes[qi++ % quotes.length];
    card.classList.remove('in');
    setTimeout(() => { nq.textContent = x.q; nq.dir = x.dir; nc.textContent = x.c; card.classList.add('in'); }, reduced ? 0 : 450);
  };
  if (card) {
    let timer;
    new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) { showQ(); if (!reduced) timer = setInterval(showQ, 5200); }
    }, { threshold: .5 }).observe(card);
  }

  /* ---------------- okuma hedefi: raf dolsun ---------------- */
  const range = $('#xnRange'), gN = $('#xnGoal'), gT = $('#xnGoalTxt'), shelf = $('#xnShelf');
  const goal = () => {
    const n = +range.value;
    gN.textContent = n;
    gT.textContent = EN
      ? (n === 12 ? 'books · one a month' : n < 12 ? `books · one every ${Math.round(12 / n * 10) / 10} months` : `books · about ${Math.round(n / 12 * 10) / 10} a month`)
      : (n === 12 ? 'kitap · ayda bir' : n < 12 ? `kitap · ${Math.round(12 / n * 10) / 10} ayda bir` : `kitap · ayda ~${Math.round(n / 12 * 10) / 10}`);
    const cols = B.slice(0, 60).map((b) => b.c);
    let h = '';
    for (let i = 0; i < n; i++) h += `<i style="--c:${esc(cols[(i * 7) % cols.length] || '#6B2222')};--w:${5 + (i * 3) % 4}px;--h:${28 + (i * 11) % 16}px;animation-delay:${Math.min(i, 20) * 12}ms"></i>`;
    shelf.innerHTML = h;
  };
  if (range) { range.addEventListener('input', goal); goal(); }

  /* ---------------- hediye kutusu: kaydırınca açılır ---------------- */
  const box = $('.xg-box');
  if (box) {
    const set = (p) => {
      p = Math.max(0, Math.min(1, p));
      box.style.setProperty('--lid', `${(-16 * p).toFixed(1)}deg`);
      box.style.setProperty('--lidx', `${(-70 * p).toFixed(1)}px`);
      box.style.setProperty('--lidy', `${(-150 * p).toFixed(1)}px`);
      box.style.setProperty('--by', `${(70 + 170 * Math.max(0, p - .25) / .75).toFixed(0)}px`);
      box.style.setProperty('--o', (p * 1).toFixed(2));
    };
    if (reduced) set(1);
    else {
      const upd = () => { const r = box.getBoundingClientRect(); set((innerHeight * .9 - r.top) / (innerHeight * .55)); };
      addEventListener('scroll', upd, { passive: true }); upd();
    }
  }

  /* =========================================================
     KAR: yağar, kartların üstüne konar, dokununca dökülür
     ========================================================= */
  const cv = document.createElement('canvas');
  cv.className = 'snow-layer'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);

  // Üstüne kar konabilen yüzeyler
  const SEL = '[data-snow], .shelf-board';
  const piles = new Map(); // el -> {bins, max}
  const pileOf = (el) => {
    let p = piles.get(el);
    if (!p) {
      const w = el.getBoundingClientRect().width;
      const n = Math.max(8, Math.round(w / 12));
      const max = Math.min(16, 8 + w / 60);
      // başta biraz kar olsun (açılır açılmaz görünsün), kenarlarda daha az
      const bins = Array.from({ length: n }, (_, i) => { const e = Math.sin(Math.PI * (i + .5) / n); return max * (.25 + Math.random() * .2) * Math.pow(e, .6); });
      p = { bins, max }; piles.set(el, p);
    }
    return p;
  };
  let surfaces = [];
  const scan = () => {
    surfaces = [];
    for (const el of document.querySelectorAll(SEL)) {
      const r = el.getBoundingClientRect();
      if (r.width < 40 || r.bottom < -40 || r.top > H + 40) continue;
      if (getComputedStyle(el).visibility === 'hidden') continue;
      const op = +getComputedStyle(el).opacity; if (op < .5) continue;
      const rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      surfaces.push({ el, r, inset: Math.min(rad * .55, 18) + 2, p: pileOf(el) });
    }
  };
  const heightAt = (s, x) => {
    const { bins } = s.p, L = s.r.left + s.inset, R = s.r.right - s.inset;
    if (x < L || x > R) return -1;
    const f = (x - L) / (R - L) * (bins.length - 1), i = Math.floor(f), t = f - i;
    return bins[i] * (1 - t) + (bins[Math.min(i + 1, bins.length - 1)] || 0) * t;
  };
  const addSnow = (s, x, amt) => {
    const { bins, max } = s.p, L = s.r.left + s.inset, R = s.r.right - s.inset;
    const i = Math.round((x - L) / (R - L) * (bins.length - 1));
    [[0, 1], [-1, .55], [1, .55], [-2, .2], [2, .2]].forEach(([o, k]) => {
      const j = i + o; if (j < 0 || j >= bins.length) return;
      const edge = Math.pow(Math.sin(Math.PI * (j + .5) / bins.length), .5);
      bins[j] = Math.min(max * (.35 + .65 * edge), bins[j] + amt * k);
    });
  };

  // Kar taneleri
  const N = reduced ? 0 : (mobile ? 50 : 110);
  const mk = (init) => {
    const big = Math.random() < .04;
    return { x: Math.random() * W, y: init ? Math.random() * H : -12, r: big ? 6 + Math.random() * 5 : 1 + Math.random() * 1.9,
      vy: big ? .9 + Math.random() * .4 : .35 + Math.random() * .55, sw: 3 + Math.random() * 6, ph: Math.random() * 6.28, big };
  };
  const flakes = Array.from({ length: N }, () => mk(true));
  const clumps = []; // dökülen kar parçaları
  let lastScroll = scrollY;

  // Dokununca / fareyle geçince dökülsün
  const knock = (px, py, vx = 0) => {
    for (const s of surfaces) {
      const h = heightAt(s, px); if (h <= .5) continue;
      const top = s.r.top - h;
      if (py < top - 22 || py > s.r.top + 14) continue;
      const { bins } = s.p, L = s.r.left + s.inset, R = s.r.right - s.inset;
      bins.forEach((v, j) => {
        const bx = L + (R - L) * j / (bins.length - 1);
        if (Math.abs(bx - px) < 26 && v > .4) {
          const take = v * .85; bins[j] = v - take;
          for (let k = 0; k < Math.min(4, 1 + take / 3); k++) {
            clumps.push({ x: bx + (Math.random() - .5) * 8, y: s.r.top - v * Math.random(), vx: vx * .15 + (Math.random() - .5) * 2.2, vy: -1.2 - Math.random() * 1.6, r: 1.4 + Math.random() * 2.2, a: 1 });
          }
        }
      });
    }
  };
  let lx = null;
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { knock(e.clientX, e.clientY, lx == null ? 0 : e.clientX - lx); lx = e.clientX; } }, { passive: true });
  addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) knock(t.clientX, t.clientY); }, { passive: true });
  addEventListener('touchstart', (e) => { const t = e.touches[0]; if (t) knock(t.clientX, t.clientY); }, { passive: true });

  const drawPile = (s) => {
    const { bins } = s.p; if (!bins.some((v) => v > .6)) return;
    const L = s.r.left + s.inset, R = s.r.right - s.inset, top = s.r.top + 1.5, n = bins.length;
    const px = (j) => L + (R - L) * j / (n - 1);
    ctx.beginPath();
    ctx.moveTo(L - 4, top);
    ctx.lineTo(px(0), top - bins[0]);
    for (let j = 1; j < n; j++) {
      const mx = (px(j - 1) + px(j)) / 2, my = top - (bins[j - 1] + bins[j]) / 2;
      ctx.quadraticCurveTo(px(j - 1), top - bins[j - 1], mx, my);
    }
    ctx.lineTo(px(n - 1), top - bins[n - 1]);
    ctx.lineTo(R + 4, top);
    // alt kenar: karın kartın üst kenarına hafifçe sarkan dudağı
    ctx.quadraticCurveTo((L + R) / 2, top + 3.5, L - 4, top);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, top - s.p.max, 0, top + 3);
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(.7, '#F4EEE6'); g.addColorStop(1, '#D9D2CC');
    ctx.fillStyle = g;
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
    ctx.fill();
    ctx.shadowColor = 'transparent';
  };

  let visible = !document.hidden, scanT = 0;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
  (function frame(t) {
    requestAnimationFrame(frame);
    if (!visible) return;
    if (t - scanT > 120 || scrollY !== lastScroll) { scan(); scanT = t; lastScroll = scrollY; }
    ctx.clearRect(0, 0, W, H);
    for (const s of surfaces) drawPile(s);
    // taneler
    for (const f of flakes) {
      const py = f.y;
      f.y += f.vy;
      const x = f.x + Math.sin(t / 1600 + f.ph) * f.sw;
      if (!f.big) {
        // bir kartın üstüne mi kondu?
        for (const s of surfaces) {
          const h = heightAt(s, x); if (h < 0) continue;
          const top = s.r.top - h;
          if (py <= top && f.y >= top) { addSnow(s, x, f.r * .55); Object.assign(f, mk(false)); break; }
        }
      }
      if (f.y > H + 12) Object.assign(f, mk(false));
      if (f.big) {
        const g = ctx.createRadialGradient(x, f.y, 0, x, f.y, f.r * 2);
        g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, f.y, f.r * 2, 0, 6.29); ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.29); ctx.fill();
      }
    }
    // dökülen kar parçaları
    for (let i = clumps.length - 1; i >= 0; i--) {
      const c = clumps[i];
      c.vy += .22; c.x += c.vx; c.y += c.vy; c.a -= .006;
      if (c.y > H + 10 || c.a <= 0) { clumps.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,255,255,${c.a})`; ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 6.29); ctx.fill();
    }
  })(0);
})();
