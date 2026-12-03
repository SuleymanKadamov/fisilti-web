# Fısıltı · web sitesi

Tanıtım sitesi. Saf HTML/CSS/JS; derleme gerekmez.

- `index.html` – ana sayfa (açılış, havada süzülen kitaplar, 3D raf, dinle+oku, 5 dil, özellikler, fiyat, SSS)
- `kitaplar.html` – bütün kitaplar, dil/tür filtresi ve arama
- `js/books.js` – kitap listesi (uygulama içeriğinden üretildi)
- `img/covers/` – kapaklar (webp)
- `audio/` – örnek sesler (bkz. audio/BENIOKU.md). Yeni ses ekleyince `js/main.js` içindeki `AUDIO` listesine kitabın kimliğini de ekle.
- `fonts/`, `js/vendor/` – yazı tipleri ve GSAP kendi içinde (dışarıya istek yok)

## Bilgisayarda açmak
Klasörde: `npx serve .` (ya da VS Code "Live Server") → tarayıcıda aç.

## GitHub Pages'e koymak
1. GitHub'da yeni repo: `fisilti-web` (Public).
2. Bu klasörde:
   ```
   git init
   git add .
   git commit -m "Fısıltı web sitesi"
   git branch -M main
   git remote add origin https://github.com/SuleymanKadamov/fisilti-web.git
   git push -u origin main
   ```
3. Repo → Settings → Pages → Source: "Deploy from a branch" → main / root → Save.
4. Birkaç dakika sonra: https://suleymankadamov.github.io/fisilti-web/

## Güvenlik
- Site dışarıdan hiçbir dosya yüklemez: yazı tipleri ve GSAP `fonts/` ile `js/vendor/` içinde. Google'a ya da bir CDN'e istek gitmez (KVKK açısından da temiz).
- Her sayfada sıkı bir Content-Security-Policy var: sadece kendi dosyalarımız çalışabilir, satır içi script yasak, form gönderme ve gömülü nesne yasak.
- Kitap verisi sayfaya yazılırken HTML kaçışlanır (XSS koruması).
- Dışarı giden bütün bağlantılar `rel="noopener noreferrer"` ile açılır.
- Repoda hiçbir anahtar/şifre yok. `.gitignore` `.env` dosyalarının yanlışlıkla eklenmesini engeller. Supabase, OpenRouter vb. anahtarları ASLA bu klasöre koyma.

Lisanslar: GSAP 3.12.5 (GreenSock standart lisansı, ücretsiz kullanım) · Fraunces ve Inter (SIL Open Font License 1.1).
