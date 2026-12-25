# Ghost Message: uygulama planı

Bu dosya, projeyi yeni bir oturumda kodlayacak agent içindir. Baştan sona oku, sonra "Yapılacaklar" bölümünü sırayla uygula ve biten adımları `[x]` yap.

## Proje

Kullanıcı bir mesaj yazar ve bir şifre belirler. Mesaj şifrelenip linkin içine yerleşir. Linki alan kişi şifreyi girer ve mesajı okur. Amaç, mesajın hiçbir veritabanına veya başka bir yere kaydedilmeden iletilmesidir.

## Değişmez kurallar

1. **`encode` ve `decode` fonksiyonlarını yazma.** Bu kodu proje sahibi kendisi yazacak. Yalnızca aşağıdaki taslağı oluştur; kripto kodu, örnek çözüm veya kripto kütüphanesi ekleme.
2. **Mesajı ve şifreyi hiçbir yere kaydetme.** Backend, veritabanı, `localStorage`, `sessionStorage`, cookie, analytics ve `console.log` yok. İkisi de yalnızca React state'inde durur; şifre URL'ye asla yazılmaz.
3. **Mesajı düz metin olarak göster.** `dangerouslySetInnerHTML` kullanma.
4. Arayüz dili Türkçe.
5. `package-lock.json` içindeki commit edilmemiş değişiklik kullanıcıya ait. Geri alma.
6. Kullanıcı istemeden commit veya push yapma.

## Mevcut durum

- Vite 8, React 19, TypeScript 6 ve React Compiler kurulu. Arayüz tamamlandı, `encode` ve `decode` boş taslak.
- `react-router` kurulu, test altyapısı yok.
- Seçilen tasarım: **A Buğu**. Stiller `src/index.css` dosyasında; örnek dosya (`design-options/`) silindi.

## Sayfalar

### `/` Ana sayfa

- Sol üstte `Ghost Message` (ana sayfaya link).
- Ortalanmış başlık: "Mesajın yalnızca şifreyi bilene görünür"
- Açıklama: "Mesajını yaz, bir şifre belirle, oluşan linki gönder. Mesaj hiçbir veritabanına kaydedilmez, linkin içinde taşınır."
- Ortada turkuaz **Mesaj gönder** butonu, `/create-message` adresine gider.
- Altında buğulu örnek mesaj: "Cuma 19.30’da eski iskelede buluşalım. Anahtar sende kalsın." Üzerine gelince, odaklanınca veya dokununca netleşir.
- En altta üç adım:
  - **Yaz ve şifrele:** Mesajını yaz, yanına karşı tarafın bileceği bir şifre koy.
  - **Linki gönder:** Oluşan linki istediğin uygulamadan paylaş.
  - **Şifreyle aç:** Karşı taraf linki açar, şifreyi girer ve mesajı okur.

### `/create-message` Mesaj yazma

- Başlık: "Mesajını yaz"
- Solda geniş textarea (etiket "Mesajın", placeholder "Mesajını buraya yaz"), yanda şifre alanı (etiket "Şifre").
- Şifre alanı `type="text"` ve `autocomplete="off"`: kullanıcı belirlediği şifreyi görebilmeli.
- Şifrenin altında: "Şifreyi karşı tarafa linkten ayrı bir yoldan ilet."
- **Mesajı oluştur** butonu, iki alan da dolana kadar pasif. Yalnızca boşluktan oluşan mesaj boş sayılır. Şifre kırpılmaz, olduğu gibi kullanılır.
- Şifre alanı odaktayken yazılmış mesaj hafifçe buğulanır.
- Gönderince `encode(message, password)` çağrılır. Bu sırada buton pasiftir.
- Başarılı olursa form yerine aynı sayfada sonuç gösterilir (ayrı route yok):
  - Başlık "Linkin hazır", altında tam link
  - "Linki gönder, şifreyi ayrı bir yoldan ilet."
  - **Linki kopyala** butonu. Başarılıysa "Link kopyalandı", başarısızsa "Kopyalanamadı, linki elle seç".
- Hata olursa form ve içeriği korunur, şu mesaj gösterilir: "Mesaj oluşturulamadı. Tekrar dene."

Link biçimi:

```ts
`${window.location.origin}/view-message/${encodeURIComponent(hash)}`
```

### `/view-message/:hash` Mesajı açma

- Başlık "Sana bir mesaj var", altında buğulu dolgu metni. Dolgu gerçek mesaj değildir, `aria-hidden` olmalı.
- Etiket "Mesajı açmak için şifreyi gir", `type="password"` ve `autocomplete="off"` alan, **Mesajı aç** butonu. Şifre boşken buton pasif.
- Gönderince `decode(hash, password)` çağrılır. React Router `:hash` parametresini zaten çözer; tekrar `decodeURIComponent` uygulama.
- Başarılı olursa başlık "Mesajın" olur ve mesaj buğudan netleşerek belirir. Satır sonları korunur (`white-space: pre-wrap`). Altında **Sen de mesaj gönder** butonu `/create-message` adresine gider.
- `decode` hata verirse: "Mesaj açılamadı. Şifreyi ve linki kontrol edip tekrar dene." Alan `role="alert"` olmalı.

### Diğer adresler

"Bu sayfa bulunamadı" ve ana sayfaya dönen bir link.

## `encode` ve `decode` taslağı

`src/lib/crypto.ts` dosyasını tam olarak şöyle oluştur ve içini doldurma:

```ts
/** Mesajı şifreler ve URL içinde güvenle taşınabilen bir metin döndürür. */
export async function encode(message: string, password: string): Promise<string> {
  // TODO: Proje sahibi yazacak.
  void [message, password]
  throw new Error('encode henüz yazılmadı')
}

/** Metni çözer ve mesajı döndürür. Şifre yanlışsa veya veri bozuksa hata fırlatır. */
export async function decode(hash: string, password: string): Promise<string> {
  // TODO: Proje sahibi yazacak.
  void [hash, password]
  throw new Error('decode henüz yazılmadı')
}
```

`void` ve `throw` satırları yalnızca boş fonksiyonun `tsc` ve ESLint'ten geçmesi içindir. Fonksiyonlar yazılana kadar arayüzde hata mesajlarının görünmesi beklenen davranıştır.

### Proje sahibi için notlar

- SHA-256 tek yönlüdür, hash'ten mesaja dönülemez. Öneri: Web Crypto API ile AES-GCM, anahtar için PBKDF2 (SHA-256).
- Her mesajda yeni rastgele salt ve IV üret, çıktıya şifreli metinle birlikte koy.
- Çıktı için base64url kullan. Normal base64 içindeki `/`, `+` ve `=` URL'de sorun çıkarır.
- AES-GCM yanlış şifrede kendiliğinden hata verir, bu da `decode` sözleşmesine uyar.
- Koda gömülü sabit key tarayıcıda herkese görünür. Güvenlik kullanıcının şifresine dayanır.
- Path içindeki hash, barındıran sunucunun loglarına düşebilir. `/view-message#hash` biçimi bunu önler, ama şu anki karar path biçimidir.
- Web Crypto yalnızca HTTPS'te ve localhost'ta çalışır.

## Tasarım dili: Buğu

Sayfa beyaz, sakin ve ferah. Tek akılda kalıcı öğe, mesajın buğudan netleşmesi. Başka süs ekleme: gradyan, gölge, kart, ikon veya sayfa giriş animasyonu yok.

| Token | Değer | Kullanım |
|---|---|---|
| `--bg` | `#ffffff` | Zemin |
| `--ink` | `#000000` | Metin, buton hover zemini |
| `--muted` | `#444444` | İkincil metin |
| `--turquoise` | `#14cfc3` | Buton zemini, üzerinde siyah metin |
| `--turquoise-deep` | `#007a74` | Buğulu metin, odak çerçevesi |
| `--field` | `#eef6f5` | Input, textarea ve link kutusu zemini |
| `--disabled-bg` / `--disabled-ink` | `#e6e9e9` / `#5c6464` | Pasif buton |
| `--error` | `#a8123a` | Hata metni |

- Beyaz zeminde metin için `--turquoise` kullanma, kontrastı yetersiz. `--turquoise-deep` kullan.
- **Yazı tipi:** Figtree 400, 500, 600. Google'a istek gitmemesi için `@fontsource-variable/figtree` paketiyle projeden sun.
- **Boyutlar:** gövde 18px / 1.5. Ana başlık `clamp(38px, 5.4vw, 68px)`, satır 1.06, harf aralığı -0.03em, ağırlık 600. Sayfa başlığı 38px. Açılan mesaj 28px / 1.45.
- **Biçim:** buton tam yuvarlak (999px), alanlar 14px köşe, kenarlık yok.
- **Yerleşim:** yazma ekranı en fazla 1040px, `1fr 300px` grid, 40px boşluk. Sonuç ve açma ekranları en fazla 620px, ortalı. 800px altında tek sütun.
- **Buğu:** kapalı mesaj `blur(12px)`, yazarken `blur(7px)`, netleşme 0.7 ile 0.9 saniye arası.
- **Erişilebilirlik:** her alanın `label`'ı olsun, `:focus-visible` belirgin olsun, `prefers-reduced-motion` açıkken animasyon ve geçişler kapansın.

## Dosya yapısı

```text
src/
  main.tsx
  App.tsx                  route tanımları
  index.css                token'lar ve tüm stiller
  lib/crypto.ts            boş encode ve decode
  components/Layout.tsx    üst kısım ve Outlet
  pages/Home.tsx
  pages/CreateMessage.tsx
  pages/ViewMessage.tsx
  pages/NotFound.tsx
```

## Yapılacaklar

- [x] Tasarım yönünü seç (A Buğu)
- [x] `react-router` ve `@fontsource-variable/figtree` paketlerini kur
- [x] Şablon kalıntılarını temizle: `App.css`, `src/assets/`, `public/icons.svg` ve `App.tsx` ile `index.css` içeriği
- [x] `index.html`: `lang="tr"`, başlık "Ghost Message", kısa açıklama, `<meta name="referrer" content="no-referrer">` ve projeye uygun basit bir favicon
- [x] `src/lib/crypto.ts` taslağını oluştur
- [x] Token'ları ve temel stilleri yaz
- [x] Route'ları ve `Layout` bileşenini kur
- [x] Ana sayfa
- [x] Mesaj yazma sayfası ve link sonucu
- [x] Mesaj açma sayfası
- [x] Bulunamadı sayfası
- [x] Aşağıdaki kontrolleri yap
- [x] Kullanıcı onaylarsa `design-options/` klasörünü sil

## Bitti sayılması için

- [x] `npm run build` ve `npm run lint` hatasız
- [x] Üç sayfa masaüstünde ve 375px genişlikte yatay kaydırma olmadan düzgün
- [x] Buton iki alan dolmadan etkinleşmiyor
- [x] Taslak fonksiyonlarla hata mesajları görünüyor ve form içeriği korunuyor
- [x] Başarılı akış, `crypto.ts` geçici olarak sahte dönüşlerle değiştirilip denendi: link oluşuyor, kopyalanıyor, mesaj açılıyor. Sonra dosya boş taslağa geri döndürüldü.
- [x] `/view-message/ornek` adresi doğrudan açılınca ve yenilenince çalışıyor
- [x] Tüm akış yalnızca klavyeyle tamamlanabiliyor

## Yayına alırken

Uygulama tek sayfalıdır. Barındırma servisi bilinmeyen tüm adresleri `index.html` dosyasına yönlendirmeli, yoksa paylaşılan linkler 404 verir. Servis henüz seçilmedi. Uzun mesajlar uzun link üretir; bazı uygulamalar çok uzun linkleri kesebilir.
