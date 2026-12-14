# Apartman Yöneticisi Tycoon — resmî web sitesi

Statik site. Derleme adımı, bağımlılık, çerez, analitik ve harici kaynak yoktur.
Yalnızca HTML, CSS ve 40 satırlık bir JavaScript (dil seçimi + mobil menü).

## Dosyalar
- `index.html` — ana sayfa (tanıtım, özellikler, bölümler, galeri yer tutucusu)
- `privacy.html` — gizlilik politikası
- `terms.html` — kullanım koşulları
- `support.html` — destek / SSS
- `privacy-choices.html` — gizlilik tercihleri
- `404.html` — bulunamadı sayfası
- `assets/style.css`, `assets/site.js`
- `sitemap.xml`, `robots.txt`, `.nojekyll`
- `YAYIN-ONCESI.md` — yayın öncesi tamamlanacaklar listesi

## GitHub Pages'e yükleme
Depo adı **apartmanyoneticisi-games.github.io** olmalıdır; kullanıcı sitesi
olduğu için içerik doğrudan kök adreste yayınlanır.

Git ile:

    cd "C:\Users\Mehmet Can Kalabaş\Downloads\Apartman-Yoneticisi-Web-Sitesi"
    git init
    git add .
    git commit -m "Resmi site ilk surum"
    git branch -M main
    git remote add origin https://github.com/apartmanyoneticisi-games/apartmanyoneticisi-games.github.io.git
    git push -u origin main

Sonraki güncellemelerde: `git add . && git commit -m "guncelleme" && git push`

Git kullanmadan: GitHub'da depoyu açıp **Add file → Upload files** ile bu
klasördeki tüm dosyaları (`assets` klasörü dâhil) sürükleyip bırakın.

Yayın ayarı: depo → **Settings → Pages → Source: Deploy from a branch**,
branch `main`, klasör `/ (root)`. İlk yayın birkaç dakika sürebilir.

> `.nojekyll` dosyası, GitHub'ın Jekyll işlemesini atlaması için eklendi;
> silmeyin. Dosya boyutu 0 bayttır ve bu normaldir.
