import SirketlerLandingClient, { SirketlerTalepLink } from "../../components/SirketlerLandingClient";
import { jsonLdString } from "../../lib/jsonLd";

// 2026-12-03: şirketlerin (B2B alıcı) iniş sayfası. Kaynak metin: docs/sirketler-icin-metin-taslagi-2026-12-03.md
// (kurucu onayı). Fiyat/ücretsiz/komisyon/rakam yok; şirkete uygun alanlarda vitrin az olduğu için sayı da verilmez,
// uygun vitrin çıkmazsa talep yazma yolu öne çıkar. Yalnızca sitede gerçekte olan davranışlar yazıldı:
// eşleştirme = /api/need-match, yeni talep uygun vitrin sahiplerine günlük bildirimle gider (cron demand-followups).
const CANONICAL = "https://www.isinn.com.tr/sirketler-icin";
const SEO_TITLE = "Şirketin İçin Freelance Uzman Bul: Yazılım, Tasarım, Mühendislik | İşinn";
const SEO_DESCRIPTION = "Şirketinin işini yapacak freelance uzmanı yaptığı işlerden seç. Ne istediğini kendi cümlenle yaz, yapay zekâ en uygun vitrinleri sıralasın; uzmana doğrudan yaz.";

export const metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: { title: SEO_TITLE, description: SEO_DESCRIPTION, url: CANONICAL },
};

const GROUPS = [
  { t: "Yazılım ve web", d: "Kurumsal site, e-ticaret, web uygulaması", href: "/kategori/yazilim" },
  { t: "Mühendislik", d: "Tasarım, proje, teknik destek", href: "/kategori/muhendis" },
  { t: "Tasarım, video ve sosyal medya", d: "Logo, tanıtım videosu, sosyal medya yönetimi", href: "/kategori/video-duzenleme" },
  { t: "Çeviri, eğitim ve danışmanlık", d: "Teknik çeviri, ekip eğitimi, iş danışmanlığı", href: "/kategori/danismanlik" },
];

const STEPS = [
  { t: "Ne istediğini yaz.", d: "Teknik terim bilmen gerekmez; işi kendi cümlenle anlat." },
  { t: "Yaptığı işlere bak.", d: "Her vitrinde uzmanın fotoğrafları, örnek işleri ve yorumları var." },
  { t: "Doğrudan yaz.", d: "Uzmana İşinn içinden mesaj at; kapsamı, süreyi ve fiyatı birlikte belirleyin." },
];

const FAQ = [
  { q: "Şirket olarak İşinn'de nasıl uzman bulurum?", a: "Ne istediğini kendi cümlenle yaz; yapay zekâ en uygun vitrinleri sıralar, beğendiğin uzmana doğrudan mesaj atarsın." },
  { q: "Fatura alabilir miyim?", a: "Fatura ve sözleşme uzmanla senin aranda konuşulur. Uzmanın faturalı çalışıp çalışmadığını ona mesajla sorabilirsin." },
  { q: "Uzmanın gerçekten bu işi yaptığını nasıl anlarım?", a: "Vitrindeki örnek işlere, yorumlara ve iki taraflı onaylı işlere bak; ilk görüşmede geçmiş işlerinden örnek iste." },
  { q: "Aradığım alanda vitrin yoksa ne yapmalıyım?", a: "Talep yaz. Talebin, o alanda vitrini olan uzmanlara bildirim olarak gider; uygun olan sana yazabilir." },
];

const H2 = "font-sans text-xl font-black mb-4";
const INK = { color: "#0F1115" };
const MUTED = { color: "#6B7280" };

export default function SirketlerIcinPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="max-w-2xl mx-auto px-5 py-14">
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqLd) }} />

      <section className="text-center mb-12">
        <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#2563EB" }}>Şirketler için</p>
        <h1 className="font-sans text-3xl sm:text-4xl font-black mb-3" style={INK}>Şirketin için uzmanı, yaptığı işten seç</h1>
        <p className="text-sm sm:text-base mb-8" style={{ color: "#4B5563" }}>
          Web sitesi, tasarım, mühendislik, video, çeviri ya da danışmanlık. Ne istediğini kendi cümlenle yaz; İşinn&apos;in yapay zekâsı vitrinleri tarar, işine en uygun olanları üste koyar. Beğendiğin uzmana aracı olmadan doğrudan yazarsın.
        </p>
        <SirketlerLandingClient />
      </section>

      <section className="mb-12">
        <h2 className={H2} style={INK}>Hangi işler için?</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {GROUPS.map((g) => (
            <a key={g.href} href={g.href} className="block rounded-2xl border p-4 hover:border-[#2563EB] transition-colors" style={{ borderColor: "#E4E4E7" }}>
              <p className="text-sm font-bold" style={INK}>{g.t}</p>
              <p className="text-xs mt-1" style={MUTED}>{g.d}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className={H2} style={INK}>Nasıl çalışır?</h2>
        <div className="rounded-2xl border p-5 space-y-4" style={{ borderColor: "#F0F0F0" }}>
          {STEPS.map((s, i) => (
            <div key={s.t} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0" style={{ background: "#2563EB" }}>{i + 1}</span>
              <div>
                <p className="text-sm font-bold" style={INK}>{s.t}</p>
                <p className="text-xs" style={MUTED}>{s.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl p-5 mt-4" style={{ background: "#EFF6FF" }}>
          <p className="text-sm font-bold mb-1" style={{ color: "#1D4ED8" }}>Uygun vitrin çıkmazsa</p>
          <p className="text-sm mb-4" style={INK}>Ne aradığını talep olarak yaz; talebin o alanda vitrini olan uzmanlara bildirim olarak gider.</p>
          <SirketlerTalepLink className="inline-block text-sm font-bold px-6 py-3 rounded-full text-white" style={{ background: "#0F1115" }}>
            Talep yaz
          </SirketlerTalepLink>
        </div>
      </section>

      <section className="mb-12">
        <h2 className={H2} style={INK}>Bilmen gerekenler</h2>
        <ul className="space-y-3">
          {[
            ["İşinn yeni.", "Bazı alanlarda vitrin sayısı henüz az. Aradığını bulamazsan talep yaz; uygun bir uzman sana ulaşabilir."],
            ["Örnek vitrinler işaretlidir.", "Platformu tanıtmak için hazırlanan vitrinler DEMO etiketi taşır."],
            ["Anlaşma sizin aranızda.", "İşinn ödemeye aracılık etmez. İş bitince iki taraf da onay verirse vitrinde iki taraflı onaylı iş olarak görünür."],
          ].map(([b, t]) => (
            <li key={b} className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#2563EB" }} />
              <p className="text-sm" style={INK}><b>{b}</b> {t}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className={H2} style={INK}>Sıkça Sorulan Sorular</h2>
        <div className="space-y-4">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="text-sm font-bold mb-1" style={INK}>{f.q}</h3>
              <p className="text-sm" style={MUTED}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="text-center rounded-2xl p-8" style={{ background: "#0F1115" }}>
        <p className="font-sans text-2xl font-black text-white mb-5">İşini anlat, uzmanını bul.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#" className="inline-block text-sm font-bold px-7 py-3.5 rounded-full text-white" style={{ background: "#2563EB" }}>Uzman bul</a>
          <SirketlerTalepLink className="inline-block text-sm font-bold px-7 py-3.5 rounded-full border" style={{ borderColor: "#3F3F46", color: "#FFFFFF" }}>
            Talep yaz
          </SirketlerTalepLink>
        </div>
        <p className="text-xs mt-6" style={{ color: "#9CA3AF" }}>
          Şirketlere hizmet veriyor musun?{" "}
          <a href="/hizmet-ver?utm_source=sirketler" className="underline" style={{ color: "#93C5FD" }}>Vitrinini aç</a>
        </p>
      </section>
    </div>
  );
}
