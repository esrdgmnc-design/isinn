import ProviderLandingClient from "../../components/ProviderLandingClient";
import { getProviderAudience, PROVIDER_FAQ } from "../../lib/providerLandingContent";
import { jsonLdString } from "../../lib/jsonLd";

// Ücretli sosyal medya reklamlarının (Meta/TikTok, sağlayıcı kazanımı) yönlendirdiği
// iniş sayfası. Soğuk trafiğe ana uygulamayı değil, tek bir net teklifi gösterir.
// ?meslek=temizlik|nakliye|nailart ile reklam setine göre başlık değişir.
// Rakip adı bilerek hiç geçmiyor (ücretli reklamda karşılaştırmalı reklam riski
// organik paylaşımdan yüksek, bkz. TTK m.55 / Ticari Reklam Yönetmeliği).

// 2026-12-01: parametresiz /hizmet-ver dizine açıldı. Türkçe tarafta hizmet verenlere yönelik dizine açık sayfa yoktu;
// ChatGPT'den gelenler bu yüzden İngilizce /en sayfasına iniyordu. ?meslek= sürümleri reklam iniş sayfası olarak kalır,
// canonical ile buraya bağlanır.
const CANONICAL = "https://www.isinn.com.tr/hizmet-ver";
const SEO_TITLE = "Hizmet Ver, Vitrinini Aç: Özel Ders ve Danışmanlık — İşinn";
const SEO_DESCRIPTION = "Özel ders veriyor, danışmanlık ya da freelance hizmet sunuyorsan İşinn'de vitrin aç; işini göster, seni arayan doğrudan yazsın. Komisyon yok.";

export function generateMetadata({ searchParams }) {
  const audience = getProviderAudience(searchParams?.meslek);
  if (!searchParams?.meslek) {
    return { title: SEO_TITLE, description: SEO_DESCRIPTION, alternates: { canonical: CANONICAL } };
  }
  return {
    title: `${audience.title} — İşinn`,
    description: audience.headline,
    alternates: { canonical: CANONICAL },
    robots: { index: false, follow: true }, // reklam iniş sayfası, organik indekste rekabet etmesin
  };
}

export default function HizmetVerPage({ searchParams }) {
  const audience = getProviderAudience(searchParams?.meslek);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PROVIDER_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="max-w-md mx-auto px-5 py-14 text-center">
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqLd) }} />
      <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#2563EB" }}>{audience.title}</p>
      <h1 className="font-sans text-3xl font-black mb-3" style={{ color: "#0F1115" }}>{audience.headline}</h1>
      <p className="text-sm mb-2" style={{ color: "#4B5563" }}>{audience.sub}</p>
      <p className="text-xs mb-4" style={{ color: "#9CA3AF" }}>İşinn, hizmet almak isteyenlerle hizmet vermek isteyenleri buluşturan, fayda ve güven odaklı bir platformdur.</p>
      <span
        className="inline-block text-xs font-bold px-4 py-2 rounded-full text-white mb-8"
        style={{ background: "#2563EB" }}
      >
        {/* 2026-10-17: eski "İlk 3 Ay Ücretsiz" metni yanlıştı; ücretsiz lansman dönemi 1 Ocak 2027e kadar (lib/freePeriod.js). */}
        1 Ocak 2027&apos;ye kadar ücretsiz
      </span>

      <div className="rounded-2xl border p-5 mb-8 text-left space-y-3" style={{ borderColor: "#E4E4E7" }}>
        {[
          "Lansman sürecinde ücretsiz — kart bilgisi talep edilmez",
          "Komisyon uygulanmaz — kazancınızın tamamı size kalır",
          "Teklif ya da mesaj başına ücret alınmaz",
          "Vitrininiz dışında, müşterilerin paylaştığı açık iş ilanlarına da teklif verebilirsiniz",
        ].map((t, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#2563EB" }} />
            <p className="text-sm" style={{ color: "#0F1115" }}>{t}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-5 mb-8 text-left" style={{ background: "#EFF6FF" }}>
        <p className="text-sm font-bold mb-1" style={{ color: "#1D4ED8" }}>Sosyal medya hesabınız zaten mı var?</p>
        <p className="text-sm mb-4" style={{ color: "#0F1115" }}>İşinn onun yerine geçmez, tamamlar: sosyal medyada sizi zaten bilenler görür; İşinn'de o an tam olarak sizin hizmetinizi arayan, sizi hiç tanımayan yeni müşterilere ulaşırsınız.</p>
        <div className="space-y-3">
          {[
            "Müşteriler uygulama içinde sizi harita üzerinden ve kategoriye göre filtreleyerek hemen bulur.",
            "Müşterilerin paylaştığı açık iş ilanlarını görüp doğrudan teklif verebilirsiniz.",
            "İş yaptıkça müşterilerinizin bıraktığı fotoğraflı yorum ve puanlar, hak ettiğiniz değere ulaşmanızı destekler.",
          ].map((t, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#2563EB" }} />
              <p className="text-sm" style={{ color: "#0F1115" }}>{t}</p>
            </div>
          ))}
        </div>
      </div>

      <ProviderLandingClient audienceSlug={searchParams?.meslek || "genel"} />

      <div className="mt-12 text-left">
        <h2 className="font-sans text-lg font-black mb-4" style={{ color: "#0F1115" }}>Sıkça Sorulan Sorular</h2>
        <div className="space-y-4">
          {PROVIDER_FAQ.map((f, i) => (
            <div key={i}>
              <p className="text-sm font-bold mb-1" style={{ color: "#0F1115" }}>{f.q}</p>
              <p className="text-sm" style={{ color: "#6B7280" }}>{f.a}</p>
            </div>
          ))}
        </div>
        <p className="text-sm mt-6" style={{ color: "#6B7280" }}>
          Becerini ek gelire nasıl çevirebileceğini düşünüyorsan:{" "}
          <a href="/rehber/ek-gelir-ve-freelance-is-yollari" className="underline" style={{ color: "#2563EB" }}>ek gelir için ne yapılır?</a>
        </p>
      </div>
    </div>
  );
}
