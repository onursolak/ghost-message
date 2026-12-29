<div align="center">

<img src="public/favicon.svg" width="88" alt="Ghost Message logosu">

# Ghost Message

**Mesajın yalnızca şifreyi bilene görünür.**

Mesajını yaz, bir şifre belirle, oluşan linki gönder.<br>
Mesaj hiçbir veritabanına kaydedilmez, şifrelenmiş olarak linkin içinde taşınır.

![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![AES-256-GCM](https://img.shields.io/badge/AES--256--GCM-Web%20Crypto-007a74)

<img src="docs/images/home.png" width="820" alt="Ghost Message ana sayfası: başlık, Mesaj gönder butonu ve buğulu örnek mesaj">

</div>

> **In English:** Ghost Message encrypts a message in your browser with a password you choose and puts the result inside a shareable link. There is no backend and no database. The interface is in Turkish.

## Özellikler

- **Sunucu tarafı yok.** Şifreleme ve çözme tamamen tarayıcıda yapılır.
- **Kayıt yok.** Veritabanı, çerez, `localStorage` ve analitik kullanılmaz.
- **Güçlü şifreleme.** AES-256-GCM ve PBKDF2, tarayıcının kendi Web Crypto API'siyle çalışır.
- **Kısa linkler.** Mesaj, kısalıyorsa şifrelenmeden önce sıkıştırılır.
- **Erişilebilir arayüz.** Klavyeyle kullanılabilir, azaltılmış hareket tercihine uyar.

## Nasıl çalışır?

| 1. Yaz ve şifrele | 2. Linki gönder |
|:---:|:---:|
| <img src="docs/images/create.png" alt="Mesaj ve şifre alanlarının olduğu yazma ekranı"> | <img src="docs/images/link.png" alt="Oluşan link ve Linki kopyala butonu"> |
| Mesajını yaz ve bir şifre belirle. | Linki paylaş, şifreyi ayrı bir yoldan ilet. |
| **3. Şifreyi gir** | **4. Mesajı oku** |
| <img src="docs/images/locked.png" alt="Buğulu mesaj ve şifre alanı"> | <img src="docs/images/opened.png" alt="Şifre girildikten sonra açılan mesaj"> |
| Karşı taraf linki açar ve şifreyi girer. | Mesaj buğudan netleşerek görünür. |

## Kurulum

Node.js 20.19+ veya 22.12+ gerekir.

```bash
git clone https://github.com/onursolak/ghost-message.git
cd ghost-message
npm install
npm run dev
```

Ardından terminalde yazan adresi aç (varsayılan: `http://localhost:5173`).

| Komut | Ne yapar? |
|---|---|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Tipleri denetler ve `dist/` klasörüne derler |
| `npm run preview` | Derlenmiş sürümü yerelde sunar |
| `npm run lint` | ESLint denetimini çalıştırır |

## Şifreleme

```mermaid
flowchart LR
    P[Şifre] --> K[PBKDF2-SHA-256<br>600.000 tur]
    S[Rastgele salt<br>16 bayt] --> K
    M[Mesaj] --> C[Sıkıştırma]
    K --> A[AES-256-GCM]
    C --> A
    A --> B[base64url]
    S --> B
    B --> L[Link]
```

Her mesaj için yeni bir salt, dolayısıyla yeni bir anahtar üretilir. GCM, içeriğin değiştirilip değiştirilmediğini de doğrular: yanlış şifre veya bozuk link mesajı açmaz. Kodun tamamı [`src/lib/aes.ts`](src/lib/aes.ts) dosyasındadır.

### Bilmen gereken sınırlar

- **Koruma şifren kadar güçlüdür.** Linki ele geçiren biri şifreleri çevrimdışı deneyebilir. Uzun ve tahmin edilmesi zor bir şifre seç. Arayüzdeki güç göstergesi yalnızca uzunluğa ve basit tekrarlara bakar.
- **Şifreyi linkle aynı yerden gönderme.**
- **Mesajın süresi dolmaz ve silinemez.** Linke ve şifreye sahip olan herkes mesajı tekrar açabilir.
- **Şifreli metin URL'nin yolundadır.** Barındırma sunucusunun loglarında ve tarayıcı geçmişinde görünebilir. Şifre ise linke hiç yazılmaz.
- **Şifre kurtarılamaz.** Unutulursa mesaj açılamaz.
- Proje bağımsız bir güvenlik denetiminden geçmedi.

## Yayına alma

`npm run build` çıktısı olan `dist/` klasörü herhangi bir statik barındırma servisinde çalışır. İki şart var:

1. Bilinmeyen adresler `index.html` dosyasına yönlendirilmeli, yoksa paylaşılan linkler 404 verir.
2. Site HTTPS üzerinden sunulmalı. Web Crypto yalnızca HTTPS'te ve localhost'ta çalışır.

## Proje yapısı

```text
src/
├── App.tsx                     Sayfa yönlendirmeleri
├── index.css                   Renkler ve tüm stiller
├── components/Layout.tsx       Ortak üst kısım
├── lib/
│   ├── aes.ts                  AES-256-GCM ve anahtar türetme
│   ├── crypto.ts               Sayfaların kullandığı encode ve decode
│   └── password-strength.ts    Şifre gücü göstergesi
└── pages/
    ├── Home.tsx                Ana sayfa
    ├── CreateMessage.tsx       Mesaj yazma ve link oluşturma
    ├── ViewMessage.tsx         Şifreyle mesajı açma
    └── NotFound.tsx            Bulunamayan sayfa
```

## Katkıda bulunma

Hata bildirimi ve önerin için [issue açabilirsin](https://github.com/onursolak/ghost-message/issues). Kod göndermeden önce `npm run lint` ve `npm run build` komutlarının hatasız geçtiğinden emin ol. Şifreli veri biçimini değiştirmek eski linkleri bozar, bu yüzden böyle bir değişikliği önce issue'da konuşalım.
