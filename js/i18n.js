/* Fısıltı · dil desteği (TR / EN)
   Sayfa Türkçe yazılır; İngilizce seçiliyse metinler buradaki sözlükle değiştirilir.
   Yeni bir Türkçe metin eklersen İngilizcesini EN listesine de ekle. */
(() => {
  const KEY = 'fisilti-lang';
  let lang = 'tr';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    lang = q === 'en' || q === 'tr' ? q : (localStorage.getItem(KEY) || ((navigator.language || '').startsWith('tr') ? 'tr' : 'en'));
    if (q) localStorage.setItem(KEY, q);
  } catch (e) {}
  if (lang !== 'en') lang = 'tr';

  const EN = {
    'Fısıltı · Klasikleri dinle, oku': 'Fısıltı · Listen to and read the classics',
    'Fısıltı ile dünya klasiklerini dinle ya da oku. Türkçe, Özbekçe, İngilizce, Arapça ve İspanyolca. 7 gün ücretsiz.': 'Listen to or read world classics with Fısıltı. In Turkish, Uzbek, English, Arabic and Spanish. 7 days free.',
    'Fısıltı · Klasikler sana fısıldasın': 'Fısıltı · Let the classics whisper to you',
    'Dünya klasiklerini dinle ya da oku. Beş dilde, tek uygulamada. 7 gün ücretsiz.': 'Listen to or read world classics. Five languages, one app. 7 days free.',
    'Fısıltı ana sayfa': 'Fısıltı home', 'Bölümler': 'Sections', 'Raf': 'Shelf', 'Dinle & Oku': 'Listen & Read', 'Diller': 'Languages',
    'Fiyatlar': 'Pricing', 'Tüm kitaplar': 'All books', 'İndir': 'Download', 'Menüyü aç': 'Open menu', 'Menüyü kapat': 'Close menu', 'Mobil menü': 'Mobile menu',
    '7 gün ücretsiz': '7 days free', "Google Play'den indir": 'Get it on Google Play', "Google Play'de yayında": 'Live on Google Play',
    'Klasikler': 'Let the classics', 'sana fısıldasın.': 'whisper to you.',
    'Dünya klasiklerini dinle ya da oku. Türkçe, Özbekçe, İngilizce, Arapça ve İspanyolca, hepsi tek bir uygulamada.': 'Listen to or read world classics. Turkish, Uzbek, English, Arabic and Spanish, all in one app.',
    'Hemen indir': 'Download now', 'Çok yakında': 'Coming soon', 'İlk 7 gün ücretsiz · İstediğin an iptal et': 'First 7 days free · Cancel anytime', 'Aşağı kaydır': 'Scroll down',
    'Kütüphane': 'Library', 'Raftan bir kitap': 'Pull a book', 'çek.': 'off the shelf.',
    'Bir kitabın sırtına dokun, kapağı sana dönsün. İlk sayfasını oku, hoşuna giderse uygulamada kaldığın yerden devam et.': 'Tap a spine and the cover turns to you. Read the first page, and if you like it, pick up right there in the app.',
    'Öne çıkan kitaplar': 'Featured books', 'İlk sayfayı oku': 'Read the first page', 'Örnek dinle': 'Listen to a sample', 'Durdur': 'Stop',
    'Birinci bölüm': 'Chapter one', 'Devamı uygulamada →': 'Continue in the app →',
    'Tek dokunuş': 'One tap', 'Yolda': 'Listen', 'dinle,': 'on the go,', 'akşam': 'read', 'oku.': 'at night.',
    'Otobüste kulaklıkla başladığın kitaba evde sayfadan devam et. Fısıltı kaldığın cümleyi hatırlar ve sesle yazı arasında kaybolmazsın.': 'Start a book with headphones on the bus, finish it on the page at home. Fısıltı remembers your sentence, so you never get lost between audio and text.',
    'Doğal sesli anlatıcılar': 'Natural-sounding narrators', 'Gündüz, sepya ve gece okuma temaları': 'Day, sepia and night reading themes', 'Sevdiğin cümleleri koleksiyonlara kaydet': 'Save favourite lines into collections',
    'Mod': 'Mode', 'Dinle': 'Listen', 'Oku': 'Read', 'Sabahattin Ali · Bölüm 1': 'Sabahattin Ali · Chapter 1', '🌙 Uyku: 15 dk': '🌙 Sleep: 15 min', 'Koleksiyona eklendi · Hayat': 'Added to collection · Life',
    'Beş dil, tek kitap': 'Five languages, one book', 'Aynı hikâye,': 'One story,', 'beş farklı ses.': 'five voices.',
    "Ömer Seyfettin'in “Kaşağı”sını kendi dilinde oku ya da öğrendiğin dilde dene. Diller arasında tek dokunuşla geç.": "Read Ömer Seyfettin's “The Curry Comb” in your own language or try the one you're learning. Switch languages with a single tap.",
    'Dil seç': 'Choose language', 'Türkçe': 'Turkish', 'Özbekçe': 'Uzbek', 'İngilizce': 'English', 'Arapça': 'Arabic', 'İspanyolca': 'Spanish',
    'İçeride neler var': "What's inside", 'Küçük ayrıntılar,': 'Small details,', 'büyük keyif.': 'big delight.',
    'Uyku zamanlayıcısı': 'Sleep timer', '15 dakika, bölüm sonu ya da istediğin süre. Ses yavaşça kısılır, sen uykuya dalarsın.': '15 minutes, end of chapter or any time you like. The voice fades out softly as you drift off.',
    'Alıntı koleksiyonları': 'Quote collections', 'Bir cümleyi “Aşk”, “Hayat” gibi kendi koleksiyonuna kaydet, notunu ekle. Hangi bölümden olduğu hep yanında.': 'Save a line into your own collections like “Love” or “Life” and add a note. The chapter it came from stays with it.',
    'Çevrimdışı': 'Offline', 'Kitabı indir, uçakta, metroda ya da köyde internetsiz dinle.': 'Download a book and listen without internet, on a plane, on the metro or in the village.',
    'Çocuk modu': 'Kids mode', 'Masallar için renkli, sade ve ayrı bir dünya.': 'A colourful, simple world of its own for fairy tales.',
    'Aile planı': 'Family plan', 'Tek abonelik, 3 ayrı profil. Herkesin rafı, ilerlemesi ve alıntıları kendine ait.': 'One subscription, 3 profiles. Everyone keeps their own shelf, progress and quotes.',
    '← kaydır →': '← swipe →', 'klasik kitap': 'classic books', 'dil': 'languages', 'gün ücretsiz': 'days free',
    'Abonelik': 'Subscription', 'Önce 7 gün': 'Try it free', 'ücretsiz': 'for 7 days', 'dene.': 'first.',
    'Deneme bitmeden iptal edersen hiçbir ücret ödemezsin.': "Cancel before the trial ends and you won't pay a thing.",
    'Plan seç': 'Choose a plan', 'Aylık': 'Monthly', 'Yıllık': 'Yearly', 'Aile': 'Family', '/ay': '/mo', '/yıl': '/yr', 'İlk 3 ay': 'First 3 months',
    'Tüm kitaplar, 5 dil': 'All books, 5 languages', 'Dinle + oku': 'Listen + read', 'Çevrimdışı indirme': 'Offline downloads',
    'En avantajlı · %65 tasarruf': 'Best value · save 65%', 'Ayda yaklaşık': 'About', '125 ₺': '125 ₺ a month',
    'Aylık plandaki her şey': 'Everything in Monthly', 'Yılda tek ödeme': 'One payment a year', 'Aylık plana göre çok daha ucuz': 'Much cheaper than monthly',
    '3 profil': '3 profiles', 'tek abonelikte': 'on one subscription', 'Herkese ayrı raf': 'A shelf for everyone', 'Çocuk modu dahil': 'Kids mode included', 'Ayrı ilerleme ve alıntılar': 'Separate progress and quotes',
    'Fiyatlar Türkiye içindir. Kesin tutarı uygulama mağazası gösterir.': 'Prices are for Turkey. The app store shows the exact amount.',
    'Sorular': 'Questions', 'Merak': 'Frequently', 'edilenler': 'asked',
    'Ücretsiz deneme nasıl işliyor?': 'How does the free trial work?',
    "Aboneliği başlattığında ilk 7 gün ücretsizdir. Deneme bitmeden Google Play'deki “Abonelikler” bölümünden iptal edersen hiçbir ücret alınmaz.": "The first 7 days of your subscription are free. Cancel from “Subscriptions” in Google Play before the trial ends and you won't be charged.",
    "iPhone'da kullanabilir miyim?": 'Can I use it on iPhone?', "App Store sürümü çok yakında geliyor. O zamana kadar Fısıltı'yı tarayıcından": 'The App Store version is coming soon. Until then you can use Fısıltı in your browser at',
    'adresinde kullanabilir, ana ekranına ekleyebilirsin.': 'and add it to your home screen.',
    'Hangi dillerde kitap var?': 'Which languages are the books in?', 'Türkçe, Özbekçe, İngilizce, Arapça ve İspanyolca. Bazı kitaplar birkaç dilde birden var, aralarında tek dokunuşla geçebilirsin.': 'Turkish, Uzbek, English, Arabic and Spanish. Some books come in several languages and you can switch with one tap.',
    'İnternetim yokken dinleyebilir miyim?': 'Can I listen without internet?', 'Evet. Abonelikle kitapları telefonuna indirip internetsiz dinleyebilir ve okuyabilirsin.': 'Yes. With a subscription you can download books to your phone and listen or read offline.',
    'Kitaplar yasal mı?': 'Are the books legal?', "Evet. Fısıltı'daki eserler telif süresi dolmuş, kamuya mal olmuş klasiklerden seçilir.": "Yes. Fısıltı's titles are public-domain classics whose copyright has expired.",
    'Aboneliğimi nasıl iptal ederim?': 'How do I cancel my subscription?', 'Google Play → Profil → Ödemeler ve abonelikler → Abonelikler → Fısıltı → İptal et. Ayrıntılar': 'Google Play → Profile → Payments & subscriptions → Subscriptions → Fısıltı → Cancel. Details in the',
    'abonelik koşullarında': 'subscription terms',
    'Kapıyı': 'Open', 'arala.': 'the door.', 'Bu gece ilk kitabını dinle. 7 gün bizden.': 'Listen to your first book tonight. The first 7 days are on us.',
    'iPhone veya bilgisayar': 'iPhone or computer', 'Tarayıcıda aç': 'Open in browser', 'Alt menü': 'Footer menu', 'İletişim': 'Contact', 'Gizlilik': 'Privacy', 'Koşullar': 'Terms',
    'Tüm kitaplar · Fısıltı': 'All books · Fısıltı', 'Fısıltı kütüphanesindeki bütün klasikler: Türkçe, Özbekçe, İngilizce, Arapça ve İspanyolca.': 'Every classic in the Fısıltı library: Turkish, Uzbek, English, Arabic and Spanish.',
    'Bütün': 'The whole', 'raf': 'shelf', 'Kitap ya da yazar ara…': 'Search books or authors…', 'Kitap ya da yazar ara': 'Search books or authors', 'Filtreler': 'Filters', 'Ana sayfa': 'Home',
    'Hepsi': 'All', 'Dil': 'Language', 'Tür': 'Genre', 'Roman': 'Novel', 'Öykü': 'Stories', 'Şiir': 'Poetry', 'Polisiye': 'Mystery', 'Fantastik': 'Fantasy', 'Tiyatro': 'Drama', 'Felsefe': 'Philosophy', 'Tarih': 'History',
    'Şiirler': 'Poems', 'kapağı': 'cover', 'Bu seçimde kitap yok. Başka bir dil ya da tür dene.': 'No books match. Try another language or genre.',
    'kitap bulundu': 'books found', 'App Store çok yakında': 'App Store coming soon', 'klasik, 5 dil. Hepsi tek abonelikte.': 'classics, 5 languages. All in one subscription.',
  };

  const t = (s) => (lang === 'en' && EN[s] != null ? EN[s] : s);
  window.FI18N = { lang, t, book: (b) => (lang === 'en' ? { title: t(b.te || b.t), desc: b.de || b.d } : { title: b.t, desc: b.d }) };

  // Dil düğmeleri (TR / EN)
  const setLang = (l) => { try { localStorage.setItem(KEY, l); } catch (e) {} const u = new URL(location.href); u.searchParams.set('lang', l); location.replace(u.toString()); };
  document.querySelectorAll('[data-setlang]').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.setlang === lang);
    b.addEventListener('click', () => { if (b.dataset.setlang !== lang) setLang(b.dataset.setlang); });
  });

  if (lang === 'tr') return;
  document.documentElement.lang = 'en';
  document.title = t(document.title);
  document.querySelectorAll('meta[name=description],meta[property="og:title"],meta[property="og:description"]').forEach((m) => m.setAttribute('content', t(m.getAttribute('content'))));
  document.querySelectorAll('[aria-label],[placeholder],[title]').forEach((el) => ['aria-label', 'placeholder', 'title'].forEach((a) => { if (el.hasAttribute(a)) el.setAttribute(a, t(el.getAttribute(a))); }));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest('script,style,.ph-read-text,.lang-tabs') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((n) => { const k = n.textContent.trim(); if (k && EN[k] != null) n.textContent = n.textContent.replace(k, EN[k]); });
})();
