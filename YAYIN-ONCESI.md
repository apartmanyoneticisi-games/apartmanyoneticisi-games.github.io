# Yayın öncesi yapılacaklar

Bu site, oyun henüz yayınlanmadan hazırlandı. Aşağıdaki maddeler mağaza
başvurusundan **önce** tamamlanmalıdır. Hiçbiri uydurma bilgiyle doldurulmadı.

## 1. AdMob
- [x] AdMob hesabı açıldı; yayıncı kimliği `pub-2578222103819209` (AdMob panelinden).
- [x] `app-ads.txt` kök dizine eklendi (satır AdMob yayıncı kimliğinden türetildi).
- [ ] Canlıya alındıktan sonra `https://apartmanyoneticisi-games.github.io/app-ads.txt`
      adresinden erişilebildiği doğrulanacak.
- [ ] Oyun Play'de yayınlanınca AdMob'da uygulamalara mağaza bağlantısı eklenecek
      ("Mağaza ekle"); uygulamanın geliştirici sitesi olarak bu adres tanımlanacak.
- [ ] `privacy.html` 4. ve 6. bölümlerdeki "yayın öncesi tamamlanacak" kutuları
      gerçek SDK sürümü, reklam birimleri ve varsa mediation ağlarıyla doldurulacak.

## 2. Uygulama içi satın alım
- [ ] Google Play Billing ve Apple StoreKit entegrasyonu tamamlanacak.
- [ ] `terms.html` 6. bölümüne ürün adları, fiyat aralıkları ve oyun içindeki
      "satın alımları geri yükle" düğmesinin menü yolu yazılacak.

## 3. Gizlilik onayı (UMP)
- [ ] Google UMP onay akışı oyuna eklenecek.
- [ ] `privacy-choices.html` 2. bölümüne oyun içi menü yolu yazılacak
      (örn. Menü → Gizlilik tercihleri).
- [ ] Sayfanın başındaki "Mevcut durum" kutusu güncellenecek.

## 4. Mağaza beyanları
- [ ] Google Play **Veri Güvenliği** formu `privacy.html` ile birebir eşleştirilecek.
- [ ] Apple **App Privacy** (nutrition label) beyanı aynı şekilde eşleştirilecek.
- [ ] Yaş derecelendirmesi (IARC / Apple) belirlenecek ve politikaya eklenecek.
- [ ] Mağaza listeleme sayfalarına gizlilik politikası adresi girilecek:
      https://apartmanyoneticisi-games.github.io/privacy.html

## 5. Site içeriği
- [ ] Gerçek oyun ekran görüntüleri `index.html` içindeki galeri alanına eklenecek
      (şu an yer tutucu; temsilî görsel oynanış gibi sunulmadı).
- [ ] Mağaza bağlantıları yayına alındığında "YAKINDA" rozetleri gerçek
      bağlantılarla değiştirilecek.
- [ ] Geliştirici ticari unvanı / kayıtlı adres varsa `privacy.html` 1. bölüme eklenecek.
- [ ] Open Graph görseli (1200x630 PNG) hazırlanıp `og:image` etiketi eklenebilir.
- [ ] Politika ve koşul sayfalarındaki "son güncelleme" tarihleri yenilenecek.

## 6. Yayın sonrası doğrulama
- [ ] Beş sayfanın da https adresinden açıldığı kontrol edilecek.
- [ ] `sitemap.xml` ve `robots.txt` erişilebilirliği kontrol edilecek.
- [ ] Google Search Console'a site eklenip sitemap gönderilecek (isteğe bağlı).
