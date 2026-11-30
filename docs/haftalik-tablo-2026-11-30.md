# Haftalık tablo: 30 Kasım 2026

**Kaynak ve kapsam:**
- Kaynak: veritabanı (`services`, `jobs`, `messages`, `search_queries`, `notifications`, `events`). Yalnızca okundu.
- Hariç tutulanlar: demo vitrinler ve yönetici hesaplarının talepleri, mesajları ve vitrinleri.

**Alanlar:**
- **Eğitim:** ogretmen, egitmen, muzik, kodlama, satranc, dans, diksiyon, ofis.
- **Danışmanlık:** danismanlik, muhasebe, ceviri, muhendis, avukat.

| Hafta | Alan | Aktif vitrin | Yeni vitrin | Talep | Vitrinden görüşme | Mesaj | İki taraflı onay |
|---|---|---|---|---|---|---|---|
| 8 Eki–6 Kas (30 gün) | Eğitim | 16 | 7 | 0 | 2 | 1 | 0 |
| | Danışmanlık | 6 | 4 | 0 | 0 | 0 | 1 |
| | Tüm site | 43 | 18 | 0 | 5 | 7 | 5 |
| 10–16 Kas | Eğitim | 16 | 0 | 0 | 0 | 0 | 0 |
| | Danışmanlık | 7 | 0 | 0 | 0 | 0 | 1 |
| | Tüm site | 50 | 2 | 1 | 3 | 5 | 1 |
| 17–23 Kas | Eğitim | 16 | 0 | 0 | 0 | 0 | 0 |
| | Danışmanlık | 7 | 0 | 0 | 0 | 0 | 0 |
| | Tüm site | 52 | 2 | 0 | 0 | 0 | 0 |
| 24–30 Kas | Eğitim | 16 | 0 | 0 | 0 | 0 | 1 |
| | Danışmanlık | 7 | 0 | 0 | 0 | 0 | 0 |
| | Tüm site | 54 | 2 | 0 | 0 | 0 | 1 |

**İki taraflı onaylı iş (tüm zamanlar):** 8 kayıt. 3'ü yönetici hesabıyla (test), **5'i yönetici dışı**. Yönetici dışı olanlardan biri eğitimde (25 Kasım), ikisi danışmanlıkta (19 Ekim, 14 Kasım).

**Boş arama oranı:**

| Hafta | Arama | Boş | Oran |
|---|---|---|---|
| 10–16 Kas | 15 | 5 | %33 |
| 17–23 Kas | 6 | 1 | %17 |
| 24–30 Kas | 4 | 3 | %75 |

**Yanıt (son 30 gün):** Vitrinden başlayan 7 görüşmenin 2'si yanıtlandı. İlk yanıtın medyanı 11,5 saat.

**Mesaj:** Yönetici dışı son mesaj 15 Kasım'da. O tarihten bu yana iki gerçek kullanıcı arasında mesaj yok.

## Hatırlatmalar (15 Ekim–30 Kasım)

Günlük görev (Vercel cron, her gün 07:00 UTC, /api/cron/demand-followups) çalışıyor; bildirim türleri oluşuyor:

| Bildirim | Adet |
|---|---|
| Yeni ilan eşleşmesi (new_job_match) | 8 |
| Yanıtsız mesaj hatırlatması (message_reminder) | 3 |
| Benzer vitrin önerisi (similar_vitrins) | 3 |
| Yorum isteği (review_request) | 3 (son 26 Kas) |
| Yeni mesaj (new_message) | 74, 10'u telefon bildirimi |

- Telefon bildirimi izni olan cihaz sayısı 10.
- E-postalar ayrı bir edge function ile gidiyor ve `email_sent_at` doldurulmuyor. Bu yüzden e-postaların gerçekten ulaştığı veritabanından doğrulanamıyor.

## Not
- Odak planındaki başlangıç tablosu (7 Kasım) eğitimde "14 talep" diyordu. Bu tablonun tanımıyla (`jobs`'ta service_id boş, yönetici dışı) aynı dönemde talep 0 çıkıyor.
- Eski sayı büyük olasılıkla vitrinden başlayan görüşmeleri ya da yönetici ilanlarını da sayıyordu. Bundan sonra karşılaştırma bu tablonun tanımıyla yapılmalı.
