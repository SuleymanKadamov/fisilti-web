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
     KAR
     - Yağan kar: tüm sayfanın önünde sabit tek bir katman. Üç derinlik (uzak / orta / yakın),
       yakındakiler büyük ve bulanık; arada rüzgâr eser. Taneler önceden çizilmiş küçük
       resimlerle (sprite) basılır, ucuzdur.
     - Biriken kar: her kartın İÇİNE yerleşen küçük bir tuval. Kartla birlikte kayar, kaydırırken
       hiçbir şey ölçülmez (eski sürümdeki yavaşlık ve "ortada kalan kar" bundan oluyordu).
       Kartların sayfadaki yeri saniyede bir ve boyut değişince ölçülür.
     ========================================================= */
  const cv = document.createElement('canvas');
  cv.className = 'snow-layer'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 1.75); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size();

  // --- tane resimleri: yumuşak kenarlı, ortası daha dolu (gerçek kar tanesi gibi) ---
  const sprite = (r, blur, alpha) => {
    const s = Math.ceil((r + blur) * 2 * 2) + 2, c = document.createElement('canvas');
    c.width = c.height = s; const g = c.getContext('2d'), m = s / 2;
    const gr = g.createRadialGradient(m, m, 0, m, m, (r + blur) * 2);
    gr.addColorStop(0, `rgba(255,255,255,${alpha})`);
    gr.addColorStop(Math.max(.05, r / (r + blur) * .5), `rgba(255,255,255,${alpha * .85})`);
    gr.addColorStop(.55, `rgba(245,248,255,${alpha * .25})`);
    gr.addColorStop(1, 'rgba(240,245,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    return { c, s };
  };
  const SPR = {
    far: [sprite(.8, .6, .55), sprite(1.1, .7, .6)],
    mid: [sprite(1.5, .9, .85), sprite(2, 1, .9), sprite(2.4, 1.2, .85)],
    near: [sprite(4, 5, .35), sprite(5.5, 7, .28)],
  };

  const LAYERS = [
    { k: 'far', n: mobile ? 26 : 60, vy: [.25, .45], sw: [2, 5], land: false },
    { k: 'mid', n: mobile ? 26 : 55, vy: [.5, .95], sw: [4, 10], land: true },
    { k: 'near', n: mobile ? 3 : 6, vy: [1.3, 2], sw: [10, 22], land: false },
  ];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const flakes = [];
  const mk = (L, f = {}, init) => Object.assign(f, {
    L, x: Math.random() * (W + 200) - 100, y: init ? Math.random() * H : -20 - Math.random() * 40,
    vy: rnd(...L.vy), sw: rnd(...L.sw), ph: Math.random() * 6.28, fr: rnd(.6, 1.4), img: SPR[L.k][Math.floor(Math.random() * SPR[L.k].length)],
  });
  if (!reduced) LAYERS.forEach((L) => { for (let i = 0; i < L.n; i++) flakes.push(mk(L, {}, true)); });

  // --- biriken kar: her kartın içine tuval ---
  const SEL = '[data-snow], .shelf-board, .slot';
  const piles = [];
  const LIP = 26; // kartın üstünde kar için ayrılan yükseklik
  function makePile(el) {
    if (el._pile) return el._pile;
    const c = document.createElement('canvas');
    c.className = 'snow-pile'; c.setAttribute('aria-hidden', 'true');
    el.appendChild(c);
    const rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    const p = { el, c, g: c.getContext('2d'), rad, bins: [], noise: [], max: 0, w: 0, dirty: true, docTop: 0, docLeft: 0, vis: false, glints: [] };
    el._pile = p; piles.push(p);
    return p;
  }
  function layoutPile(p) {
    const r = p.el.getBoundingClientRect();
    p.docTop = r.top + scrollY; p.docLeft = r.left + scrollX;
    const w = Math.round(r.width);
    if (w !== p.w && w > 0) {
      const old = p.bins;
      p.w = w;
      const inset = Math.min(p.rad * .55, 18) + 2;
      p.inset = inset;
      const n = Math.max(p.el.classList.contains('slot') ? 6 : 10, Math.round((w - inset * 2) / 7));
      p.max = p.el.classList.contains('slot') ? 9 : Math.min(18, 10 + w / 50);
      p.bins = Array.from({ length: n }, (_, i) => {
        if (old.length) return old[Math.min(old.length - 1, Math.round(i / n * old.length))];
        const e = Math.pow(Math.sin(Math.PI * (i + .5) / n), .55);
        return p.max * (.5 + Math.random() * .22) * e; // başta güzelce kar olsun
      });
      // tümsekler: rastgele ama yumuşak (iki kez komşularla ortalanır, diken diken olmasın)
      let nz = p.bins.map(() => Math.random());
      for (let k = 0; k < 2; k++) nz = nz.map((v, i) => (v * 2 + (nz[i - 1] ?? v) + (nz[i + 1] ?? v)) / 4);
      p.noise = nz.map((v) => Math.min(1, Math.max(0, (v - .5) * 2.2 + .5)));
      p.glints = Array.from({ length: Math.max(2, Math.round(w / 90)) }, () => ({ i: Math.random(), ph: Math.random() * 6.28 }));
      p.c.width = Math.round((w + 12) * dpr); p.c.height = Math.round(LIP * dpr);
      p.c.style.width = `${w + 12}px`; p.c.style.height = `${LIP}px`;
      p.g.setTransform(dpr, 0, 0, dpr, 0, 0);
      p.dirty = true;
    }
    p.vis = r.bottom > -60 && r.top < innerHeight + 60 && r.width > 0;
  }
  const heightAt = (p, xDoc) => {
    const L = p.docLeft + p.inset, R = p.docLeft + p.w - p.inset;
    if (xDoc < L || xDoc > R) return -1;
    const f = (xDoc - L) / (R - L) * (p.bins.length - 1), i = Math.floor(f), t = f - i;
    return p.bins[i] * (1 - t) + (p.bins[Math.min(i + 1, p.bins.length - 1)] || 0) * t;
  };
  const addSnow = (p, xDoc, amt) => {
    const { bins, max } = p, L = p.docLeft + p.inset, R = p.docLeft + p.w - p.inset;
    const i = Math.round((xDoc - L) / (R - L) * (bins.length - 1));
    [[0, 1], [-1, .6], [1, .6], [-2, .25], [2, .25]].forEach(([o, k]) => {
      const j = i + o; if (j < 0 || j >= bins.length) return;
      const edge = Math.pow(Math.sin(Math.PI * (j + .5) / bins.length), .5);
      bins[j] = Math.min(max * (.3 + .7 * edge), bins[j] + amt * k);
    });
    p.dirty = true;
  };

  // Gerçekçi kar yığını çizimi: tümsekli üst, gölgeli alt, hafif mavi gölge, parıltılar
  function drawPile(p, t) {
    const g = p.g, n = p.bins.length, w = p.w;
    g.clearRect(0, 0, w + 12, LIP);
    if (!p.bins.some((v) => v > .5)) return;
    const base = LIP - 3, L = 6 + p.inset, R = 6 + w - p.inset;
    const hx = (j) => L + (R - L) * j / (n - 1);
    const hy = (j) => base - p.bins[j] * (.72 + p.noise[j] * .56);
    // kartın üstüne düşen yumuşak gölge
    g.fillStyle = 'rgba(0,0,0,.28)';
    g.beginPath(); g.ellipse((L + R) / 2, base + 2.2, (R - L) / 2 + 2, 2.2, 0, 0, 6.29); g.fill();
    // kar gövdesi
    g.beginPath();
    g.moveTo(L - 5, base + 1.5);
    g.quadraticCurveTo(L - 3, hy(0), hx(0), hy(0));
    for (let j = 1; j < n; j++) { const mx = (hx(j - 1) + hx(j)) / 2, my = (hy(j - 1) + hy(j)) / 2; g.quadraticCurveTo(hx(j - 1), hy(j - 1), mx, my); }
    g.quadraticCurveTo(R + 3, hy(n - 1), R + 5, base + 1.5);
    // alt kenar: kartın köşesine biraz taşan, aşağı sarkan dudak
    for (let j = n - 1; j >= 0; j -= 3) g.lineTo(hx(j), base + 1.2 + (p.noise[j] > .7 ? 1.8 : .6));
    g.closePath();
    const top = base - p.max;
    const gr = g.createLinearGradient(0, top, 0, base + 3);
    gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(.45, '#F7F5F2'); gr.addColorStop(.85, '#DCE3EE'); gr.addColorStop(1, '#B9C3D3');
    g.fillStyle = gr; g.fill();
    // üst kenarda ışık
    g.save(); g.clip();
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(hx(0), hy(0) + .6);
    for (let j = 1; j < n; j++) g.lineTo(hx(j), hy(j) + .6);
    g.stroke();
    // yandan hafif sıcak ışık (sitenin amber ışığı karı aydınlatır)
    const side = g.createLinearGradient(L, 0, R, 0);
    side.addColorStop(0, 'rgba(255,190,120,.10)'); side.addColorStop(.5, 'rgba(255,255,255,0)'); side.addColorStop(1, 'rgba(150,175,220,.10)');
    g.fillStyle = side; g.fillRect(L - 6, top - 2, R - L + 12, p.max + 6);
    g.restore();
    // parıltılar
    for (const gl of p.glints) {
      const j = Math.min(n - 1, Math.floor(gl.i * n)); if (p.bins[j] < 2.5) continue;
      const a = Math.max(0, Math.sin(t / 900 + gl.ph)) ** 6;
      if (a < .05) continue;
      const x = hx(j), y = hy(j) + 2;
      g.fillStyle = `rgba(255,255,255,${a})`;
      g.fillRect(x - .5, y - 2.5, 1, 5); g.fillRect(x - 2.5, y - .5, 5, 1);
    }
  }

  const refresh = () => {
    document.querySelectorAll(SEL).forEach((el) => {
      if (el.getBoundingClientRect().width < (el.classList.contains('slot') ? 18 : 40)) return;
      layoutPile(makePile(el));
    });
  };
  refresh();
  setInterval(refresh, 1000);
  addEventListener('resize', () => { size(); refresh(); });
  addEventListener('scrollend', refresh, { passive: true });
  document.querySelectorAll('.bento, .plans, .shelf').forEach((sc) => sc.addEventListener('scroll', () => { clearTimeout(sc._t); sc._t = setTimeout(refresh, 120); }, { passive: true }));

  // Dokununca / fareyle geçince / kitap çekilince: kar havaya uçar, sonra süzülerek düşer
  const clumps = [];
  const puff = (x, y, vx, power) => ({ x: x + (Math.random() - .5) * 8, y, vx: vx + (Math.random() - .5) * 3 * power, vy: -(2 + Math.random() * 3.5) * power,
    r: 1 + Math.random() * 2.4, a: 1, spin: Math.random() * 6.28 });
  // bir yığının bütün karını uçur (amount: 0–1 arası ne kadarı uçsun)
  const burst = (p, amount = 1, power = 1) => {
    if (!p || !p.bins.length) return;
    const L = p.docLeft + p.inset, R = p.docLeft + p.w - p.inset;
    p.bins.forEach((v, j) => {
      if (v < .5) return;
      const take = v * amount; p.bins[j] = v - take;
      const bx = L + (R - L) * j / Math.max(1, p.bins.length - 1);
      for (let k = 0; k < Math.min(4, 1 + take / 2.5); k++) clumps.push(puff(bx - scrollX, p.docTop - scrollY - Math.random() * v, 0, power));
    });
    p.dirty = true;
  };
  // Raf: fareyle kitabın üstüne gelince, kitaba dokununca ya da raf kayınca kar uçar
  const shelfEl = document.getElementById('shelf');
  if (shelfEl) {
    shelfEl.addEventListener('pointerover', (e) => { const sl = e.target.closest('.slot'); if (sl && e.pointerType === 'mouse') burst(sl._pile, .9, .9); });
    shelfEl.addEventListener('click', (e) => { const sl = e.target.closest('.slot'); if (sl) burst(sl._pile, 1, 1.25); });
    let sx0 = shelfEl.scrollLeft;
    shelfEl.addEventListener('scroll', () => {
      const d = shelfEl.scrollLeft - sx0; sx0 = shelfEl.scrollLeft;
      if (Math.abs(d) < 2) return;
      shelfEl.querySelectorAll('.slot').forEach((sl) => { const p = sl._pile; if (p && p.vis && Math.random() < .35) { p.docLeft -= d; burst(p, .5, .7); clumps.slice(-6).forEach((c) => { c.vx -= d * .08; }); } });
    }, { passive: true });
  }
  const knock = (cx, cy, vx = 0) => {
    const x = cx + scrollX, y = cy + scrollY;
    for (const p of piles) {
      if (!p.vis) continue;
      const h = heightAt(p, x); if (h <= .5) continue;
      if (y < p.docTop - h - 22 || y > p.docTop + 14) continue;
      const L = p.docLeft + p.inset, R = p.docLeft + p.w - p.inset;
      p.bins.forEach((v, j) => {
        const bx = L + (R - L) * j / (p.bins.length - 1);
        if (Math.abs(bx - x) < 24 && v > .4) {
          const take = v * .85; p.bins[j] = v - take; p.dirty = true;
          for (let k = 0; k < Math.min(3, 1 + take / 3); k++) {
            clumps.push(puff(bx - scrollX, p.docTop - scrollY - v * Math.random(), vx * .15, 1));
          }
        }
      });
    }
  };
  let lx = null;
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { knock(e.clientX, e.clientY, lx == null ? 0 : e.clientX - lx); lx = e.clientX; } }, { passive: true });
  addEventListener('touchstart', (e) => { const t = e.touches[0]; if (t) knock(t.clientX, t.clientY); }, { passive: true });
  addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) knock(t.clientX, t.clientY); }, { passive: true });

  // Rüzgâr: yavaş dalgalanır, arada bir hafif bir esinti gelir
  let wind = 0, gust = 0, gustT = 0;
  let visible = !document.hidden;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
  let last = 0, fc = 0;
  (function frame(t) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(2.5, (t - last) / 16.7 || 1); last = t;
    if (t > gustT) { gust = (Math.random() - .3) * 1.6; gustT = t + 4000 + Math.random() * 7000; }
    wind += ((Math.sin(t / 7000) * .35 + gust) - wind) * .004 * dt;

    // biriken kar (sadece değişince ya da parıltı için ekranda olanlar)
    fc++;
    for (const p of piles) if (p.vis && (p.dirty || fc % 6 === 0)) { drawPile(p, t); p.dirty = false; }

    ctx.clearRect(0, 0, W, H);
    const sy = scrollY, sx = scrollX;
    for (const f of flakes) {
      const py = f.y;
      f.y += f.vy * dt;
      f.x += wind * (f.L.k === 'near' ? 1.6 : f.L.k === 'far' ? .5 : 1) * dt;
      const x = f.x + Math.sin(t / (1500 * f.fr) + f.ph) * f.sw;
      if (f.L.land) {
        const xd = x + sx;
        for (const p of piles) {
          if (!p.vis) continue;
          const h = heightAt(p, xd); if (h < 0) continue;
          const top = p.docTop - sy - h + LIP - 3 - LIP + 1; // yığının üst noktası (ekranda)
          if (py <= top && f.y >= top) { addSnow(p, xd, .9 + Math.random() * .7); mk(f.L, f, false); break; }
        }
      }
      if (f.y > H + 30 || f.x < -140 || f.x > W + 140) mk(f.L, f, false);
      ctx.drawImage(f.img.c, x - f.img.s / 2, f.y - f.img.s / 2);
    }
    for (let i = clumps.length - 1; i >= 0; i--) {
      const c = clumps[i];
      c.vy = Math.min(c.vy + .12 * dt, 2.2); c.vx *= .985; c.spin += .08 * dt;
      c.x += (c.vx + Math.sin(c.spin) * .35 + wind * .6) * dt; c.y += c.vy * dt; c.a -= .0045 * dt;
      if (c.y > H + 10 || c.a <= 0) { clumps.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,255,255,${c.a})`; ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 6.29); ctx.fill();
    }
  })(0);
})();
