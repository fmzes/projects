# Giyim Mağazası

Tişört ve eşofman satan bir spor giyim markası için hazırlanmış alışveriş sitesi. Üyelik, sepet, sipariş takibi, stok ve yönetim paneli vardır.

**Site:** https://vigosgiyim.vercel.app

![Ana sayfa](ekran-goruntuleri/ana-sayfa.png)

## Mağaza

- **Ürünler:** 23 ürün. Tür, renk ve sıralamaya göre süzülür.
- **Kombin:** Tişört ve eşofman yan yana denenir, tek seferde sepete eklenir.
- **Üyelik:** Hesap açma, 30 gün açık kalan oturum, parola sıfırlama ve hesap silme.
- **Favoriler:** Beğenilen ürünler hesaba kaydedilir, başka cihazda da görünür.
- **Sipariş:** Teslimat adresiyle verilir, durumu hesaptan izlenir. Hazırlanmaya başlayana kadar iptal edilebilir.
- **Animasyon:** Ana sayfadaki büyük yazı kumaş gibi dalgalanır.

| Mağaza | Ürün sayfası |
|---|---|
| ![Mağaza](ekran-goruntuleri/magaza.png) | ![Ürün sayfası](ekran-goruntuleri/urun.png) |

| Kombin | Hesap ve sipariş |
|---|---|
| ![Kombin bölümü](ekran-goruntuleri/kombin.png) | ![Hesap sayfası](ekran-goruntuleri/hesap.png) |

### Telefon

<img src="ekran-goruntuleri/telefon.png" alt="Telefonda ana sayfa" width="260"> <img src="ekran-goruntuleri/telefon-magaza.png" alt="Telefonda mağaza" width="260">

## Yönetim paneli

Mağaza sahibi siparişleri, stoğu ve üyeleri buradan yönetir.

- **Siparişler:** Müşteri, ürün, adres ve tutar tek satırda. Durum değiştirme, arama ve süzme.
- **Stok:** Her ürünün her bedeni ayrı sayılır. Sipariş gelince düşer, iptal edilince geri eklenir. Biten ürün sitede görünmez.

![Siparişler](ekran-goruntuleri/yonetim-siparisler.png)

| Stok | Üyeler |
|---|---|
| ![Stok](ekran-goruntuleri/yonetim-stok.png) | ![Üyeler](ekran-goruntuleri/yonetim-uyeler.png) |

Görüntülerdeki kişi, adres ve siparişler örnektir.

Yönetim panelinin ve sunucunun kodu bu repoda yoktur.

## Kullanılanlar

HTML, CSS, JavaScript, Node.js, PostgreSQL, Vercel

## Dosyalar

```
site/build.mjs          Sayfaları üretir
site/src/               Tarayıcı kodu, görünüm ve ürün listesi
site/public/            Ürün görselleri ve yazı tipi
ekran-goruntuleri/      Bu sayfadaki görseller
```

`site` klasöründe `npm run build` sayfaları `dist/public` içine yazar. Üyelik ve sipariş, sunucu kodu olmadığı için bu kopyada çalışmaz.
