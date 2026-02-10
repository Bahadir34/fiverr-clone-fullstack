# Docker ile Fiverr Clone Çalıştırma Kılavuzu

Bu doküman, projeyi Docker ve Docker Compose ile nasıl çalıştıracağınızı adım adım anlatır.

---

## Gereksinimler

- **Docker** (20.10+)
- **Docker Compose** (v2+)

Kurulum kontrolü:

```bash
docker --version
docker compose version
```

---

## Hızlı Başlangıç (Production)

### 1. Ortam değişkenlerini ayarlayın

```bash
# Proje kök dizininde
cp .env.example .env
```

`.env` dosyasını düzenleyin; özellikle şunları girin:

- `API_SECRET_KEY` – JWT için güçlü bir secret
- `CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_API_SECRET` – Cloudinary bilgileri (görsel yükleme için)

### 2. Servisleri build edip çalıştırın

```bash
docker compose up -d --build
```

| Komut | Açıklama |
|--------|----------|
| `up` | Servisleri oluşturur ve başlatır |
| `-d` | Arka planda (detached) çalıştırır |
| `--build` | Image'ları yeniden build eder |

### 3. Erişim adresleri

- **Frontend:** http://localhost:80 (veya http://localhost)
- **Backend API:** http://localhost:3000/api/v1
- **MongoDB:** localhost:27017 (sadece aynı makineden)

### 4. Durdurma

```bash
docker compose down
```

Veritabanı verisi volume'da kalır. Volume'u da silmek için:

```bash
docker compose down -v
```

---

## Geliştirme Ortamı (Hot-Reload)

Kod değişikliklerinin anında yansıması için development compose kullanın.

### 1. Ortam dosyası (isteğe bağlı)

```bash
cp .env.example .env
# Gerekirse Cloudinary ve API_SECRET_KEY doldurun
```

### 2. Development modunda başlatma

```bash
docker compose -f docker-compose.dev.yml up --build
```

`-d` kullanmazsanız loglar terminalde görünür; durdurmak için `Ctrl+C` yeterli.

### 3. Erişim

- **Frontend (Vite):** http://localhost:5173
- **Backend:** http://localhost:3000
- **MongoDB:** localhost:27017

Backend'de `nodemon`, frontend'de Vite sayesinde dosya değişikliklerinde otomatik yeniden başlama/refresh olur.

### 4. Durdurma

```bash
docker compose -f docker-compose.dev.yml down
```

---

## Komut Referansı

| Komut | Açıklama |
|--------|----------|
| `docker compose up -d` | Servisleri arka planda başlatır |
| `docker compose up -d --build` | Image'ları build edip başlatır |
| `docker compose down` | Servisleri ve network'ü kaldırır |
| `docker compose down -v` | Servisler + volume'ları kaldırır |
| `docker compose ps` | Çalışan konteynerleri listeler |
| `docker compose logs -f backend` | Backend loglarını canlı izler |
| `docker compose logs -f` | Tüm servislerin logları |
| `docker compose restart backend` | Sadece backend'i yeniden başlatır |

---

## Opsiyonel: Nginx Reverse Proxy

Tek port (80) üzerinden hem uygulama hem API'yi sunmak için Nginx kullanabilirsiniz. CORS ayarı gerekmez; istekler aynı origin'den gider.

### Çalıştırma

```bash
docker compose -f docker-compose.yml -f docker-compose.nginx.yml up -d --build
```

- **Uygulama:** http://localhost
- **API:** http://localhost/api/v1 (Nginx backend'e proxy eder)

---

## Proje Yapısı (Docker)

```
/fiverr-clone
├── docker-compose.yml          # Production: frontend, backend, mongodb
├── docker-compose.dev.yml      # Development: hot-reload
├── docker-compose.nginx.yml    # Opsiyonel: Nginx reverse proxy
├── .env.example                 # Örnek ortam değişkenleri
├── nginx/
│   └── nginx.conf              # Reverse proxy config (opsiyonel)
├── backend/
│   ├── Dockerfile              # Multi-stage production image
│   └── .dockerignore
└── frontend/
    ├── Dockerfile              # Build (Vite) + Nginx serve
    ├── nginx.conf              # SPA routing (frontend container içi)
    └── .dockerignore
```

---

## Ortam Değişkenleri

| Değişken | Servis | Açıklama |
|----------|--------|----------|
| `PORT` | Backend | Backend portu (varsayılan: 3000) |
| `DB_URL` | Backend | MongoDB bağlantı adresi |
| `CORS_ORIGIN` | Backend | İzin verilen frontend origin |
| `API_SECRET_KEY` | Backend | JWT imza secret'ı |
| `API_EXP` | Backend | JWT süresi (örn. 7d) |
| `CLOUD_*` | Backend | Cloudinary bilgileri |
| `VITE_API_URL` | Frontend | Build zamanında API base URL (sadece build arg) |

---

## Yaygın Sorunlar ve Çözümleri

### 1. "Cannot connect to MongoDB" / Backend başlamıyor

- MongoDB'nın hazır olması için compose'da `depends_on` + `healthcheck` kullanılıyor; ilk açılışta 10–15 saniye bekleyin.
- `.env` içinde `DB_URL=mongodb://mongodb:27017/fiverr` olduğundan emin olun (compose'daki servis adı `mongodb`).

### 2. CORS hatası (production)

- Frontend farklı portta (örn. 80) çalışıyorsa backend'de `CORS_ORIGIN` bu adrese ayarlanmalı.
- Production compose'da `CORS_ORIGIN: http://localhost:80` tanımlı. Domain kullanıyorsanız `.env` ile `CORS_ORIGIN=https://yourdomain.com` verin.

### 3. Frontend API'ye istek atamıyor

- Production'da frontend build sırasında `VITE_API_URL` kullanılır. Tarayıcıdan erişeceğiniz adres ne ise (örn. `http://localhost:3000/api/v1`) build arg ile aynı olmalı.
- Nginx reverse proxy kullanıyorsanız `VITE_API_URL=/api/v1` ve `docker-compose.nginx.yml` ile çalıştırın.

### 4. Port zaten kullanımda

- 80, 3000 veya 27017 başka bir uygulama tarafından kullanılıyorsa compose'daki `ports` bölümünü değiştirin (örn. `"8080:80"`).
- Çakışan konteyneri bulmak: `lsof -i :3000` (Linux/macOS).

### 5. Development'ta node_modules güncellenmiyor

- `docker compose -f docker-compose.dev.yml down -v` ile volume'ları silip tekrar `up` yapın. Böylece `node_modules` volume'u temizlenir ve `npm install` tekrar çalışır.

### 6. Health check failed

- Backend veya MongoDB hazır olana kadar health check birkaç kez fail edebilir; `start_period` süresi dolana kadar bekleyin.
- Backend'in `/api/v1/gigs` endpoint'i erişilebilir olmalı (auth gerektirmiyorsa daha uygundur).

---

## Production Önerileri

1. **Güvenlik:** `.env` dosyasını asla repoya eklemeyin; `API_SECRET_KEY` ve Cloudinary bilgilerini güçlü tutun.
2. **HTTPS:** Canlı ortamda Nginx veya bir load balancer önünde SSL (örn. Let's Encrypt) kullanın.
3. **Loglar:** `docker compose logs` yerine bir log toplama çözümü (örn. Loki, CloudWatch) düşünün.
4. **Kaynak limiti:** `docker-compose.yml` içinde servisler için `deploy.resources.limits` ekleyebilirsiniz.

---

## Özet

| Ortam | Komut | Frontend | Backend |
|--------|--------|----------|---------|
| Production | `docker compose up -d --build` | http://localhost:80 | http://localhost:3000 |
| Development | `docker compose -f docker-compose.dev.yml up` | http://localhost:5173 | http://localhost:3000 |
| Production + Nginx | `docker compose -f docker-compose.yml -f docker-compose.nginx.yml up -d --build` | http://localhost | http://localhost/api/v1 |

İlk çalıştırmada `.env` dosyasını oluşturmayı ve gerekli değişkenleri doldurmayı unutmayın.
