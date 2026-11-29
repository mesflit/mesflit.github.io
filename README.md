# mesflit.github.io

Minimal, kompakt ve modüler kişisel geliştirici portfolyosu — **https://mesflit.github.io/**

## Mimari

Derleme (build) adımı gerektirmeyen saf HTML, CSS ve ES Modülleri ile yazılmıştır; GitHub Pages üzerinden doğrudan yayınlanır.

```text
.
├── index.html          # Semantik yapı ve SEO meta etiketleri
├── favicon.svg         # Özel vektör favicon
├── robots.txt          # Arama motoru yapılandırması
├── sitemap.xml         # Site haritası
├── css/
│   ├── tokens.css      # Renk paleti (koyu/açık tema), tipografi ve boşluk değişkenleri
│   ├── base.css        # Sıfırlama, tipografi ve erişilebilirlik kuralları
│   └── components.css  # Header, hakkımda, odak alanları, filtreler ve proje kartları
└── js/
    ├── data.js         # Tek doğruluk kaynağı: profil, linkler, odak alanları ve projeler (TR/EN)
    ├── i18n.js         # Türkçe / İngilizce dil yönetimi
    ├── github.js       # GitHub API canlı senkronizasyonu (yıldızlar + yeni depolar + canlı site algılama)
    ├── render.js       # Saf DOM render bileşenleri
    └── main.js         # Uygulama başlatma, tema, filtre ve arama yönetimi
```

## Özelleştirme

- **Hakkımda, sosyal linkler ve projeler:** [`js/data.js`](./js/data.js) dosyasını düzenlemeniz yeterlidir.
- **Canlı site linki ekleme:** Bir projenin `website` alanına URL eklendiğinde kart üzerinde otomatik olarak **Site ↗** butonu ve **Canlı Siteler** filtresi görünür.
- **Yeni GitHub depoları:** Yeni yayınlanan herkese açık depolar (ve GitHub Pages siteleri) `js/github.js` tarafından otomatik algılanır.
- **Tema renkleri:** [`css/tokens.css`](./css/tokens.css) dosyasındaki CSS değişkenlerini değiştirebilirsiniz.
