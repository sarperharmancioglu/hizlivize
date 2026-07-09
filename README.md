# Hızlı Vize

Güven skorlu vize randevu takip ve bildirim platformu prototipi.

## Başlatma

```bash
npm run dev
```

Uygulama varsayılan olarak `http://localhost:3000` adresinde açılır.

## MVP kapsamı

- Web dashboard
- Takip kuralları
- Kaynak sağlığı
- Slot sinyal akışı
- Mock veri katmanı
- Mobil uygulamanın da kullanabileceği API route'ları

## API

- `GET /api/signals`
- `GET /api/sources`
- `GET /api/watch-rules`
- `POST /api/watch-rules`
- `POST /api/ingest`

Örnek ingest:

```bash
curl -X POST http://localhost:3000/api/ingest \
  -H "Content-Type: application/json" \
  -d "{\"sourceId\":\"src-telegram-schengen\",\"rawText\":\"Almanya Istanbul turistik randevu acildi\"}"
```

## Notlar

Instagram kaynakları resmi API veya kaynak sahibi iş birliğiyle ele alınmalı. Browser automation/scraping üretim için ana yol olarak tasarlanmamıştır; ayrı, kapatılabilir ve riskli kaynak statüsünde tutulmalıdır.
