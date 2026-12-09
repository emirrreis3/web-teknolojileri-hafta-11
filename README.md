# Web Teknolojileri — Kampüs Etkinlik Rehberi (Sprint 11)
**Full-Stack Entegrasyon: Axios API İstemcisi, JWT Oturum Yönetimi, Korumalı Rotalar ve CORS**

* **Canlı Dağıtım (Vercel):** [https://web-teknolojileri-hafta-10.vercel.app/](https://web-teknolojileri-hafta-10.vercel.app/)
* **GitHub Reposu:** [https://github.com/emirrreis3/web-teknolojileri-hafta-11](https://github.com/emirrreis3/web-teknolojileri-hafta-11)

---

## Öğrenci Bilgileri
* **Adı Soyadı:** Emir Demir
* **Öğrenci Numarası:** 2416501048
* **Bölüm:** Bilgisayar Mühendisliği
* **Ders:** Web Teknolojileri ve Programlama
* **Özel Stil:** Font: `system-ui, sans-serif` | Renk Tonu (`--ton`): `328` (`2416501048 mod 360 = 328`) (Fuşya / Pembe)
* **Künye (Footer):** `Emir Demir · 2416501048 · 2026`

---

## Sprint 11 Yenilikleri ve Kazanımları

1. **Ortak Axios İstemcisi (`src/api/client.ts`):**
   - API adresi yalnızca `import.meta.env.VITE_API_BASE_URL` üzerinden okunur; kod içinde sabit adres veya `fetch` kullanılmaz.
   - Request interceptor ile `localStorage` içindeki `token`, tüm isteklere `Authorization: Bearer <token>` başlığı olarak eklenir.
   - `getErrorMessage` yardımcısı ağ hatalarını, `401`, `403`, `404` ve backend hata mesajlarını kullanıcı dostu cümlelere çevirir.
2. **Gerçek API Entegrasyonu (`src/data` Kaldırıldı):**
   - `src/data` sahte veri klasörü kaldırıldı; ana sayfa (`/events/upcoming`), liste ve arama/kategori filtreleme (`/events?search=&category=`) ile detay sayfası (`/events/:id`) doğrudan backend'e bağlandı.
   - Tüm veri yükleyen sayfalarda üç durum (`Yükleniyor...`, `role="alert"` hata mesajı ve `Henüz etkinlik yok.`) uygulanır.
3. **Kimlik Doğrulama, Oturum Kalıcılığı ve Korumalı Rotalar:**
   - `AuthContext` (`register`, `login`, `logout`, `/auth/me`) ile sayfa yenilense bile oturum korunur; `401` durumunda geçersiz token temizlenir.
   - Menü (`Navigation`) oturum durumuna göre güncellenir; giriş yapıldığında kullanıcının adı ve `Çıkış` düğmesi görünür.
   - `ProtectedRoute` bileşeni `/admin`, `/admin/new` ve `/admin/:id/edit` rotalarını giriş yapmamış kullanıcılara kapatır.
4. **Sahiplik Kontrolü ve Canlı CRUD:**
   - Etkinlik ekleme, düzenleme ve silme işlemleri API yanıtı üzerinden state'i günceller; sayfa yenilemeden liste güncellenir.
   - `Düzenle` ve `Sil` düğmeleri ile detaydaki güncelleme bağlantısı yalnızca etkinliğin sahibine (`user._id === event.owner`) görünür; çift gönderimi önlemek için form düğmeleri istek süresince kilitlenir.
5. **Daraltılmış CORS (`backend/src/app.js`):**
   - Backend yalnızca `process.env.CORS_ORIGIN` (`http://localhost:5173`) adresinden gelen isteklere izin verir.

---

## REST API Sözleşmesi

| Method | Yol (Path) | Açıklama | Başarılı Durum | Hata Durumu | Gövde (Body) / Parametre |
|---|---|---|---|---|---|
| `GET` | `/health` | Sağlık kontrolü ve öğrenci no | `200 OK` | — | — |
| `GET` | `/events` | Etkinlik listesi (arama ve kategori filtresi) | `200 OK` | `500` | Query: `?search=atölye` & `?category=Atölye` |
| `GET` | `/events/upcoming` | Yaklaşan etkinlikler (en yakın önce) | `200 OK` | `500` | — |
| `GET` | `/events/:id` | Tek etkinlik detayı | `200 OK` | `404 Not Found` | Parametre: `:id` |
| `POST` | `/events` | Yeni etkinlik oluşturma | `201 Created` | `400 Bad Request` | JSON Body: `title`, `category`, `capacity`, `date`, `time`, `location`, `description` |
| `PATCH` | `/events/:id` | Kısmi etkinlik güncelleme | `200 OK` | `400 / 404` | Parametre: `:id`, JSON Body: Güncellenecek alanlar |
| `DELETE` | `/events/:id` | Etkinlik silme | `204 No Content` | `404 Not Found` | Parametre: `:id` |

### Hata Yanıt Formatı (400 / 404)
```json
{
  "error": {
    "message": "Event not found"
  }
}
```

---

## Proje Klasör Yapısı

```
web-teknolojileri-sprint-9/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js       # Mongoose MongoDB Atlas bağlantısı
│   │   ├── controllers/
│   │   │   └── event-controller.js # CRUD & arama/filtreleme controller mantığı
│   │   ├── data/
│   │   │   └── seed-events.js    # 6 başlangıç etkinliği (2 geçmiş tarihli)
│   │   ├── models/
│   │   │   └── event-model.js    # Event Mongoose şeması (Date getter/setter, enum)
│   │   ├── routes/
│   │   │   └── event-routes.js   # Route tanımları (/upcoming önce, PATCH, DELETE)
│   │   ├── utils/
│   │   │   └── date.js           # parseDate, formatDate, todayStart yardımcıları
│   │   ├── app.js                # Express konfigürasyonu ve hata middleware'i
│   │   ├── seed.js               # İdempotent veritabanı tohumlama scripti
│   │   └── server.js             # Sunucu başlatıcı (Port 3000)
│   ├── requests/
│   │   ├── kampus-api.json       # Sprint 9 Postman test koleksiyonu
│   │   └── run-results.json      # Newman 45 test 0 hata çalıştırma raporu
│   ├── README.md                 # Backend özel dokümantasyonu
│   └── package.json
├── src/                          # Frontend React + TypeScript kaynak kodları
│   ├── components/               # UI bileşenleri (EventCard, EventList, EventFilter, Header, Navigation vb.)
│   ├── context/                  # React Context API global state yönetimi
│   ├── pages/                    # 10 adet sayfa bileşeni (Home, Events, Detail, Admin, Login vb.)
│   ├── types/                    # TypeScript arayüz ve tip tanımları
│   └── utils/                    # Frontend yardımcı fonksiyonları
├── dist/                         # Üretim derlemesi (Production build)
├── index.html                    # Ana HTML şablonu
├── package.json
└── README.md
```

---

## Kurulum ve Çalıştırma

Gereksinimler: **Node.js 18+** ve **npm**

### 1. Backend Servisi
```bash
cd backend

# Bağımlılıkları yükleyin
npm install

# Başlangıç verilerini veritabanına yükleyin (6 etkinlik)
npm run seed

# Geliştirme sunucusunu başlatın (http://localhost:3000)
npm run dev
```

### 2. Frontend Uygulaması
```bash
# Proje ana dizininde:
npm install
npm run dev
```
Geliştirme sunucusu `http://localhost:5173` adresinde çalışır.

---

## Testleri Çalıştırma (Newman CLI)

Backend sunucusu çalışırken (`http://localhost:3000`):

```bash
newman run https://webdersi.vercel.app/test.json
```

**Sonuç Özeti:**
```
Iterations: 1/1
Requests: 18/18
Assertions: 45/45 (0 Failed, 0 Error, %100 Başarı)
```
Tüm testler yeşil tik ile doğrulanmıştır.
