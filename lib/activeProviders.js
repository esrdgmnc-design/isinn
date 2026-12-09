// Son 30 günde etkin olan vitrin sahipleri (2026-12-09).
// Neden: vitrin sahiplerinin çoğu 30+ gündür siteye girmiyor; müşteri yazınca cevap gelmiyor.
// Aramada ve "Ne arıyorsun?" sonuçlarında bu kişilerin vitrinleri üste alınır. Kimse gizlenmez, yalnızca sıra değişir.
// Etkinlik = giriş yapma (auth last_sign_in_at) VEYA uygulamada üyeyken olay (events.profile_id) VEYA mesaj gönderme.
// Oturum açık kalan kullanıcı yeniden giriş yapmadığı için yalnızca last_sign_in_at yetmez; olaylar bunu kapatır.
// Yalnızca kimlik listesi döner (tarih yok), sadece aktif vitrini olan sahipler için.
// Sunucuda çizilen kategori sayfaları ayrı bir kuralla sıralanır: lib/providerResponsiveness.js (mesaj gönderen sahipler önce).

export const ACTIVE_WINDOW_D = 30;

async function pagedColumn(admin, table, column, sinceIso) {
  const out = new Set();
  for (let from = 0; from < 50000; from += 1000) {
    const { data, error } = await admin
      .from(table)
      .select(column)
      .not(column, "is", null)
      .gte("created_at", sinceIso)
      .order("id")
      .range(from, from + 999);
    if (error) throw error;
    for (const r of data || []) out.add(r[column]);
    if (!data || data.length < 1000) break;
  }
  return out;
}

export async function getActiveProviderIds(admin, now = Date.now()) {
  const sinceIso = new Date(now - ACTIVE_WINDOW_D * 864e5).toISOString();
  const { data: services, error } = await admin.from("services").select("provider_id").eq("active", true).limit(5000);
  if (error) throw error;
  const providers = new Set((services || []).map((s) => s.provider_id).filter(Boolean));
  // Yönetici (kurucu) hesapları her gün etkin görünür; kendi vitrinleri öne çıkmasın (lib/providerResponsiveness.js ile aynı kural).
  const { data: admins } = await admin.from("profiles").select("id").eq("is_admin", true);
  for (const a of admins || []) providers.delete(a.id);
  if (providers.size === 0) return [];

  const active = new Set();
  const [eventIds, messageIds] = await Promise.all([
    pagedColumn(admin, "events", "profile_id", sinceIso),
    pagedColumn(admin, "messages", "sender_id", sinceIso),
  ]);
  for (const id of [...eventIds, ...messageIds]) if (providers.has(id)) active.add(id);

  for (let page = 1; page <= 50; page++) {
    const { data, error: authError } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (authError) throw authError;
    const users = data?.users || [];
    for (const u of users) {
      if (providers.has(u.id) && u.last_sign_in_at && u.last_sign_in_at >= sinceIso) active.add(u.id);
    }
    if (users.length < 1000) break;
  }
  return [...active];
}

// Sıralama yardımcısı: "Ne arıyorsun?" sonuçlarında uyum puanını 10'luk dilimlere ayırır,
// aynı dilimde etkin sahipler önce gelir. Kartta görünen yüzdeler böylece en fazla birkaç puan sıra dışı kalır.
export function activeFirstWithinScoreBand(items, isActive) {
  return items
    .map((it, i) => ({ it, i }))
    .sort((a, b) => {
      const band = (x) => (Number.isFinite(x.it.score) ? Math.floor(x.it.score / 10) : 0);
      return band(b) - band(a) || Number(!!isActive(b.it)) - Number(!!isActive(a.it)) || a.i - b.i;
    })
    .map((x) => x.it);
}
