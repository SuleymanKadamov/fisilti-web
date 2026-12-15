/* =========================================================
   Fısıltı · web sitesi etkileşimleri
   ========================================================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const BOOKS = window.FISILTI_BOOKS || [];
  const byId = Object.fromEntries(BOOKS.map(b => [b.id, b]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!window.gsap;
  const isTouch = matchMedia('(hover: none)').matches;
  const mobile = () => innerWidth < 700;
  const I = window.FI18N || { lang: 'tr', t: s => s, book: b => ({ title: b.t, desc: b.d }) };
  const t = I.t;
  const LANG = Object.fromEntries(Object.entries({ tr: 'Türkçe', uz: 'Özbekçe', en: 'İngilizce', ar: 'Arapça', es: 'İspanyolca' }).map(([k, v]) => [k, t(v)]));
  const cover = id => `img/covers/${encodeURIComponent(id)}.webp`;
  // HTML'e yazılan her metin önce kaçışlanır (XSS koruması)
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Örnek sesi olan kitaplar (audio/<id>.mp3). Yeni ses ekleyince buraya da ekle.
  const AUDIO = new Set(['kurk-mantolu-madonna', 'kasagi-ve-diger-hikayeler', 'otkan-kunlar', 'wizard-of-oz']);

  if (reduced || !hasGsap) document.documentElement.classList.add('reduced');

  // Yılbaşı teması winter.js'te açılır (1 Aralık – 5 Ocak). Açıksa hero tozu yerine onun karı yağar.
  const XMAS = document.documentElement.classList.contains('yilbasi');
  $('#year').textContent = new Date().getFullYear();
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------------- Açılış (oturumda bir kez) ---------------- */
  function playIntro(done) {
    const intro = $('#intro');
    let seen = false;
    try { seen = sessionStorage.getItem('fisilti-intro') === '1'; } catch (e) {}
    if (seen || reduced || !hasGsap) { intro.classList.add('gone'); done(); return; }
    try { sessionStorage.setItem('fisilti-intro', '1'); } catch (e) {}
    document.body.classList.add('locked');
    const tl = gsap.timeline({ onComplete: () => { intro.classList.add('gone'); document.body.classList.remove('locked'); } });
    tl.to('.intro-glow', { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' })
      .fromTo('.intro-key', { opacity: 0, scale: .6, y: 10 }, { opacity: 1, scale: 1, y: 0, duration: .9, ease: 'back.out(1.6)' }, .15)
      .to('.intro-word', { opacity: 1, y: -4, duration: .7 }, .55)
      .to('.intro-key', { scale: 14, duration: 1.0, ease: 'power3.in' }, 1.55)
      .to('.intro-word', { opacity: 0, duration: .3 }, 1.55)
      .to('.intro-glow', { scale: 5, duration: 1.0, ease: 'power3.in' }, 1.55)
      .add(done, 2.25)
      .to(intro, { opacity: 0, duration: .6 }, 2.25);
    intro.addEventListener('click', () => tl.progress(.85), { once: true });
  }

  /* ---------------- Toz zerrecikleri (logodaki ışık gibi) ---------------- */
  function dust() {
    const c = $('#dust'); if (!c || reduced || XMAS) return;
    const ctx = c.getContext('2d');
    let w, h, dpr, parts = [], visible = true;
    const N = mobile() ? 28 : 60;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); w = c.offsetWidth; h = c.offsetHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const spawn = (init) => ({ x: Math.random() * w, y: init ? Math.random() * h : h + 10, r: Math.random() * 1.8 + .4, s: Math.random() * .35 + .12, a: Math.random() * .6 + .2, p: Math.random() * 6.28 });
    size(); parts = Array.from({ length: N }, () => spawn(true));
    addEventListener('resize', size);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(c);
    (function tick(t) {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        for (const p of parts) {
          p.y -= p.s; p.x += Math.sin(t / 1800 + p.p) * .25;
          if (p.y < -10) Object.assign(p, spawn(false));
          const tw = .55 + .45 * Math.sin(t / 700 + p.p * 3);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
          g.addColorStop(0, `rgba(251,227,188,${p.a * tw})`); g.addColorStop(1, 'rgba(240,163,94,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.29); ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    })(0);
  }

  /* ---------------- Hero: havada süzülen kitaplar ---------------- */
  // [kitap, x%, y%, genişlik(px), derinlik(0-1), dönüş Y, dönüş Z]
  const FLOAT_DESKTOP = [
    ['kurk-mantolu-madonna', 7, 16, 150, .9, 22, -6],
    ['dracula', 22, 64, 118, .6, 28, 5],
    ['hound-baskervilles', 3, 62, 96, .35, 18, -10],
    ['wizard-of-oz', 17, 8, 84, .3, 30, 8],
    ['kasagi-ve-diger-hikayeler', 80, 12, 140, .85, -24, 7],
    ['otkan-kunlar', 88, 58, 122, .65, -30, -5],
    ['metamorphosis', 70, 70, 94, .4, -18, 9],
    ['dorian-gray', 66, 4, 80, .25, -26, -8],
    ['don-quijote', 36, 80, 78, .25, 14, -6],
    ['kelile', 56, 84, 86, .3, -14, 6],
  ];
  const FLOAT_MOBILE = [
    ['kurk-mantolu-madonna', 4, 9, 84, .8, 22, -6],
    ['kasagi-ve-diger-hikayeler', 72, 7, 80, .75, -24, 7],
    ['wizard-of-oz', 40, 3, 58, .35, 10, 4],
    ['dracula', 2, 80, 76, .6, 24, 6],
    ['otkan-kunlar', 74, 80, 78, .65, -26, -5],
    ['metamorphosis', 42, 88, 56, .3, -10, -6],
  ];
  function heroBooks() {
    const stage = $('#floatStage');
    // Orta genişlikte (tablet / dar pencere) ortadaki kitaplar yazıya binmesin, kitaplar biraz küçülsün
    const k = mobile() ? 1 : Math.min(1, Math.max(.62, innerWidth / 1300));
    const list = mobile() ? FLOAT_MOBILE : FLOAT_DESKTOP.filter(([, x, y]) => innerWidth >= 1100 || x <= 10 || x >= 80 || y <= 20);
    stage.innerHTML = list.map(([id, x, y, w0, z, ry, rz], i) => { const w = Math.round(w0 * k); return `<div class="fb" data-z="${z}" style="left:${x}%;top:${y}%;--w:${w}px;transform:rotateY(${ry}deg) rotateZ(${rz}deg);filter:${z < .45 ? `blur(${(0.45 - z) * 5}px) brightness(.7)` : 'none'}">
         <div class="fb-in"><img src="${cover(id)}" alt="" draggable="false"></div></div>`; }).join('');
    if (!hasGsap || reduced) return;
    const fbs = $$('.fb', stage);
    // nefes alır gibi süzülme
    fbs.forEach(el => {
      gsap.to($('.fb-in', el), { y: gsap.utils.random(-18, 18), rotation: gsap.utils.random(-3, 3), duration: gsap.utils.random(3.5, 6.5), ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });
    // fare ile derinlik (parallax)
    if (!isTouch) {
      const hero = $('#hero');
      hero.addEventListener('pointermove', e => {
        const dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5;
        fbs.forEach(el => { const z = +el.dataset.z; gsap.to(el, { x: -dx * 70 * z, y: -dy * 50 * z, duration: 1.2, ease: 'power3.out', overwrite: 'auto' }); });
        gsap.to('.hero-light', { x: dx * 40, y: dy * 30, duration: 1.5, overwrite: 'auto' });
      });
    }
    // aşağı kaydırınca kitaplar yukarı uçup dağılır
    if (window.ScrollTrigger) {
      fbs.forEach(el => {
        const z = +el.dataset.z, left = parseFloat(el.style.left) < 50;
        gsap.to($('.fb-in', el).parentElement, {
          yPercent: -120 - z * 220, xPercent: (left ? -1 : 1) * 40 * z, rotateX: 25, opacity: 0, ease: 'none',
          scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: .6 }
        });
      });
      gsap.to('.hero-copy', { y: -80, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: '30% top', end: 'bottom top', scrub: .5 } });
    }
  }
  function heroIn() {
    if (!hasGsap || reduced) return;
    const tl = gsap.timeline();
    tl.from('.hero-title .line>span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .12 })
      .from('.eyebrow', { opacity: 0, y: 14, duration: .6 }, .1)
      .from('.hero-sub, .hero .cta-row, .hero-note', { opacity: 0, y: 20, duration: .8, stagger: .1, ease: 'power3.out' }, .45)
      .from('.fb', { opacity: 0, scale: .6, z: -400, duration: 1.6, ease: 'expo.out', stagger: { each: .07, from: 'center' } }, .1);
  }

  /* ---------------- Raf ---------------- */
  const SHELF = ['kurk-mantolu-madonna', 'kasagi-ve-diger-hikayeler', 'hound-baskervilles', 'dracula', 'otkan-kunlar',
    'wizard-of-oz', 'dorian-gray', 'dede-korkut', 'metamorphosis', 'poe-tales', 'frankenstein', 'don-quijote',
    'kelile', 'jungle-book', 'gatsby', 'yunus-emre', 'sirca-kosk', 'looking-glass'].filter(id => byId[id]);
  const shelf = $('#shelf'), detail = $('#bookDetail'), audio = $('#sampleAudio');
  let current = null, typeTimer = null;

  function buildShelf() {
    shelf.innerHTML = SHELF.map((id, n) => {
      const b = byId[id], d = 30 + ((n * 37) % 17);
      return `<button class="slot" role="option" aria-selected="false" data-id="${esc(id)}" style="--d:${d}px;--c:${esc(b.c)};--i:${esc(b.i)}" aria-label="${esc(I.book(b).title)}, ${esc(b.a)}">
        <div class="book3d">
          <div class="face f-front"><img src="${cover(id)}" alt="" loading="lazy"></div>
          <div class="face f-back"></div>
          <div class="face f-spine"><span class="sp-band"></span><span class="sp-title">${esc(I.book(b).title)}</span><span class="sp-key"></span></div>
          <div class="face f-pages"></div>
          <div class="face f-top"></div>
        </div></button>`;
    }).join('');
    shelf.addEventListener('click', e => { const s = e.target.closest('.slot'); if (s) openBook(s.dataset.id, true); });
    shelf.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      const i = SHELF.indexOf(current) + (e.key === 'ArrowRight' ? 1 : -1);
      if (SHELF[i]) { openBook(SHELF[i], true); $(`.slot[data-id="${SHELF[i]}"]`).focus(); }
    });
    if (hasGsap && !reduced && window.ScrollTrigger) {
      gsap.from('.slot', { y: -160, opacity: 0, rotateZ: () => gsap.utils.random(-12, 12), duration: 1, ease: 'bounce.out', stagger: .05,
        scrollTrigger: { trigger: shelf, start: 'top 80%', once: true } });
    }
    openBook(SHELF[0], false);
  }

  function openBook(id, user) {
    if (id === current) return;
    current = id;
    const b = byId[id];
    $$('.slot', shelf).forEach(s => { const on = s.dataset.id === id; s.classList.toggle('open', on); s.setAttribute('aria-selected', on); });
    if (user && shelf.scrollWidth > shelf.clientWidth) {
      // Sadece rafın kendisini kaydırır (scrollIntoView bütün sayfayı yana kaydırıyordu)
      const s = $(`.slot[data-id="${id}"]`, shelf);
      const bw = parseFloat(getComputedStyle(shelf).getPropertyValue('--bw')) || 140;
      setTimeout(() => shelf.scrollTo({ left: s.offsetLeft + (bw + 26) / 2 - shelf.clientWidth / 2, behavior: 'smooth' }), 60);
    }
    stopAudio();
    detail.classList.add('swap');
    setTimeout(() => {
      $('#bdAuthor').textContent = b.a;
      $('#bdTitle').textContent = I.book(b).title;
      $('#bdLangs').innerHTML = b.l.map(l => `<span>${esc(LANG[l])}</span>`).join('');
      $('#bdDesc').textContent = I.book(b).desc;
      renderPage(b);
      detail.classList.remove('swap');
      checkAudio(id);
    }, user ? 380 : 0);
  }

  // İlk sayfa: kelime kelime belirir
  function renderPage(b) {
    clearInterval(typeTimer);
    const el = $('#bdText');
    const [lang, text] = b.x || ['tr', ''];
    el.dir = lang === 'ar' ? 'rtl' : 'ltr';
    el.lang = lang;
    $('.page-chapter').textContent = lang === I.lang ? t('Birinci bölüm') : `${t('Birinci bölüm')} · ${LANG[lang]}`;
    const words = text.split(/\s+/);
    el.innerHTML = words.map(w => `<span class="w">${esc(w)}</span>`).join(' ');
    const spans = $$('.w', el);
    if (reduced) { spans.forEach(s => s.classList.add('on')); return; }
    let i = 0;
    typeTimer = setInterval(() => { for (let k = 0; k < 3 && i < spans.length; k++) spans[i++].classList.add('on'); if (i >= spans.length) clearInterval(typeTimer); }, 28);
  }
  $('#bdRead').addEventListener('click', () => { renderPage(byId[current]); window.scrollTo({ top: $('#bdPage').getBoundingClientRect().top + scrollY - innerHeight / 2 + 150, behavior: 'smooth' }); });

  // Örnek ses: audio/<kitap-id>.mp3 dosyası varsa "Örnek dinle" düğmesi çıkar
  function checkAudio(id) {
    $('#bdListen').hidden = !AUDIO.has(id);
  }
  function stopAudio() {
    audio.pause(); $('#bdListen').classList.remove('playing'); $('#bdListen span').textContent = t('Örnek dinle');
    $$('.w.lit').forEach(w => w.classList.remove('lit'));
  }
  $('#bdListen').addEventListener('click', () => {
    if (!audio.paused) { stopAudio(); return; }
    if (!AUDIO.has(current)) return;
    const src = `audio/${encodeURIComponent(current)}.mp3`;
    if (!audio.src.endsWith(src)) audio.src = src;
    $$('.w', $('#bdText')).forEach(w => w.classList.add('on'));
    audio.play().then(() => { $('#bdListen').classList.add('playing'); $('#bdListen span').textContent = t('Durdur'); }).catch(() => {});
  });
  // Dinlerken yazı da takip eder (yaklaşık)
  audio.addEventListener('timeupdate', () => {
    const ws = $$('.w', $('#bdText')); if (!audio.duration || !ws.length) return;
    const idx = Math.min(ws.length - 1, Math.floor(audio.currentTime * 1.95)); // anlatıcı saniyede ~2 kelime okuyor
    ws.forEach((w, k) => w.classList.toggle('lit', k === idx));
  });
  audio.addEventListener('ended', stopAudio);

  /* ---------------- Dinle / Oku telefonu ---------------- */
  function phone() {
    const ph = $('#phone'), sw = $('.mode-switch');
    $('.ph-wave').innerHTML = Array.from({ length: 34 }, (_, i) => `<i style="--h:${8 + Math.abs(Math.sin(i * 1.7)) * 24}px;animation-delay:${(i % 7) * -.17}s"></i>`).join('');
    let auto = null;
    const set = (m) => {
      ph.dataset.mode = m; sw.classList.toggle('read', m === 'read');
      $$('button', sw).forEach(b => b.setAttribute('aria-selected', b.dataset.mode === m));
    };
    $$('button', sw).forEach(b => b.addEventListener('click', () => { clearInterval(auto); set(b.dataset.mode); }));
    if (!reduced) {
      new IntersectionObserver(([e]) => {
        clearInterval(auto);
        if (e.isIntersecting) auto = setInterval(() => set(ph.dataset.mode === 'listen' ? 'read' : 'listen'), 4200);
      }, { threshold: .4 }).observe(ph);
    }
  }

  /* ---------------- Beş dil ---------------- */
  function langs() {
    const M = window.FISILTI_MULTI || {}, wrap = $('.lang-text-wrap');
    const show = (l) => {
      wrap.classList.add('out');
      setTimeout(() => {
        $('#langTitle').textContent = M[l]?.t || '';
        $('#langText').textContent = M[l]?.x || '';
        wrap.dir = l === 'ar' ? 'rtl' : 'ltr'; wrap.lang = l;
        wrap.classList.remove('out');
      }, reduced ? 0 : 300);
      $$('.lang-tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.l === l));
    };
    $$('.lang-tabs button').forEach(b => b.addEventListener('click', () => show(b.dataset.l)));
    show('tr');
  }

  /* ---------------- Genel kaydırma efektleri ---------------- */
  function scrollFx() {
    // menü: aşağı inerken gizlen, yukarı çıkınca görün
    let last = 0; const nav = $('#nav');
    addEventListener('scroll', () => {
      const y = scrollY;
      nav.classList.toggle('scrolled', y > 40);
      nav.classList.toggle('hide', y > 500 && y > last + 4);
      if (y < last - 4) nav.classList.remove('hide');
      last = y;
    }, { passive: true });

    // kutularda fareyi takip eden ışık
    $$('.tile').forEach(t => t.addEventListener('pointermove', e => {
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', `${e.clientX - r.left}px`); t.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));

    if (!hasGsap || reduced || !window.ScrollTrigger) { $$('[data-count]').forEach(el => el.textContent = el.dataset.count); return; }

    ScrollTrigger.batch('.reveal', {
      start: 'top 88%', once: true,
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .1 })
    });
    $$('[data-count]').forEach(el => {
      const o = { v: 0 };
      gsap.to(o, { v: +el.dataset.count, duration: 1.8, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v),
        scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    gsap.fromTo('.final-rays', { '--s': .4 }, { '--s': 1.3, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'center center', scrub: true } });
    gsap.from('.final-keyhole', { scale: .5, opacity: 0, duration: 1.2, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.final', start: 'top 75%', once: true } });
    gsap.from('.phone', { rotateY: -25, rotateX: 8, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.phone', start: 'top 85%', once: true } });
  }


  /* ---------------- Mobil menü ---------------- */
  function menu() {
    const btn = $('#menuBtn'), m = $('#menu');
    const set = (open) => {
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', t(open ? 'Menüyü kapat' : 'Menüyü aç'));
      m.setAttribute('aria-hidden', !open);
      $('#nav').classList.remove('hide');
    };
    btn.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
    $$('a', m).forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  /* ---------------- Başlıklar kelime kelime ---------------- */
  function splitHeadings() {
    if (!hasGsap || reduced || !window.ScrollTrigger) return;
    $$('.section h2, .final h2').forEach(h => {
      const words = [];
      const walk = (node, wrapEm) => {
        [...node.childNodes].forEach(n => {
          if (n.nodeType === 3) {
            n.textContent.split(/(\s+)/).forEach(part => {
              if (!part) return;
              if (/^\s+$/.test(part)) { words.push(document.createTextNode(' ')); return; }
              const wd = document.createElement('span'); wd.className = 'wd';
              const wi = document.createElement('span'); wi.className = 'wi'; wi.textContent = part;
              wd.appendChild(wi);
              if (wrapEm) { const em = document.createElement('em'); em.appendChild(wd); words.push(em); } else words.push(wd);
            });
          } else if (n.nodeName === 'BR') words.push(document.createElement('br'));
          else walk(n, n.nodeName === 'EM');
        });
      };
      walk(h, false);
      h.textContent = ''; words.forEach(w => h.appendChild(w)); h.classList.add('split');
      gsap.from($$('.wi', h), { yPercent: 110, rotate: 4, opacity: 0, duration: 1, ease: 'power4.out', stagger: .06,
        scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });
  }

  /* ---------------- İlerleme çubuğu + fener + mıknatıs ---------------- */
  function extras() {
    const bar = $('#progress');
    const upd = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`; };
    addEventListener('scroll', upd, { passive: true }); upd();

    if (reduced) return;
    const lan = $('#lantern');
    let lx = innerWidth / 2, ly = innerHeight / 2, tx = lx, ty = ly, raf = 0;
    const loop = () => { lx += (tx - lx) * .12; ly += (ty - ly) * .12; lan.style.transform = `translate(${lx}px,${ly}px)`; raf = Math.abs(tx - lx) + Math.abs(ty - ly) > .5 ? requestAnimationFrame(loop) : 0; };
    if (isTouch) {
      // Telefon: parmak nereye dokunursa ışık orada yanar, parmakla birlikte gider, bırakınca söner
      let off;
      const at = (t, jump) => { tx = t.clientX; ty = t.clientY; if (jump) { lx = tx; ly = ty; lan.style.transform = `translate(${lx}px,${ly}px)`; } lan.classList.add('on'); clearTimeout(off); if (!raf) raf = requestAnimationFrame(loop); };
      addEventListener('touchstart', e => {
        const t = e.touches[0]; if (!t) return; at(t, true);
        const r = document.createElement('span'); r.className = 'tap-ring'; r.setAttribute('aria-hidden', 'true');
        r.style.setProperty('--p', `translate(${t.clientX}px,${t.clientY}px)`); document.body.appendChild(r);
        setTimeout(() => r.remove(), 800);
      }, { passive: true });
      addEventListener('touchmove', e => { if (e.touches[0]) at(e.touches[0], false); }, { passive: true });
      const end = () => { off = setTimeout(() => lan.classList.remove('on'), 350); };
      addEventListener('touchend', end, { passive: true }); addEventListener('touchcancel', end, { passive: true });
      return;
    }
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; lan.classList.add('on'); if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
    document.addEventListener('pointerleave', () => lan.classList.remove('on'));

    // mıknatıs düğmeler
    $$('.btn-glow, .store-btn:not(.is-soon)').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .28}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });

    // fiyat kartları fareye göre eğilir
    $$('.plan').forEach(p => {
      const base = p.classList.contains('plan-best') ? 'translateY(-10px)' : '';
      p.addEventListener('pointermove', e => {
        if (innerWidth <= 700) return;
        const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        p.style.transform = `${base} rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      });
      p.addEventListener('pointerleave', () => { p.style.transform = ''; });
    });
  }

  /* ---------------- Fiyat: telefonda sekmeli kaydırma ---------------- */
  function plans() {
    const box = $('#plans'), cards = $$('.plan', box), tabs = $$('.plan-tabs button'), pill = $('.pt-pill');
    const mark = (i) => {
      cards.forEach((c, k) => c.classList.toggle('active', k === i));
      tabs.forEach((t, k) => t.setAttribute('aria-selected', k === i));
      pill.style.transform = `translateX(${i * 100}%)`;
    };
    const go = (i, smooth) => {
      const c = cards[i];
      box.scrollTo({ left: c.offsetLeft - (box.clientWidth - c.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
      mark(i);
    };
    tabs.forEach((t, i) => t.addEventListener('click', () => go(i, true)));
    let tmr;
    box.addEventListener('scroll', () => {
      clearTimeout(tmr);
      tmr = setTimeout(() => {
        const mid = box.scrollLeft + box.clientWidth / 2;
        let best = 0, d = 1e9;
        cards.forEach((c, k) => { const dd = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (dd < d) { d = dd; best = k; } });
        mark(best);
      }, 60);
    }, { passive: true });
    const init = () => { if (innerWidth <= 700) go(1, false); else cards.forEach(c => c.classList.add('active')); };
    init(); addEventListener('resize', init);
  }

  /* ---------------- Başlat ---------------- */
  menu();
  splitHeadings();
  if (!XMAS) heroBooks();
  dust();
  buildShelf();
  phone();
  langs();
  scrollFx();
  extras();
  plans();
  playIntro(heroIn);

  let wasMobile = mobile();
  let lastW = innerWidth;
  addEventListener('resize', () => { if (mobile() !== wasMobile || Math.abs(innerWidth - lastW) > 200) { lastW = innerWidth; wasMobile = mobile(); if (!XMAS) heroBooks(); hasGsap && window.ScrollTrigger && ScrollTrigger.refresh(); } });
})();
