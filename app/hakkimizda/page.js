import Link from "next/link";
import { COMPANY } from "../../lib/companyInfo";
import { jsonLdString } from "../../lib/jsonLd";
import { socialMeta } from "../../lib/seoMeta";
import SeoFooter from "../../components/SeoFooter";

// İşinn nedir sorusuna (marka aramaları, yapay zekâ özetleri) tek, tutarlı ve doğrulanabilir
// cevap. Her cümle platformun gerçek durumuna dayanır: komisyon yok, ödemeye aracılık yok,
// ürün satışı yok, "Doğrulandı" yalnızca telefon doğrulaması. Kişisel kurucu hikâyesi
// kurucunun onayıyla eklenmek üzere bilerek eklenmedi.
const BASE_URL = "https://www.isinn.com.tr";
const URL = `${BASE_URL}/hakkimizda`;
const TITLE = "İşinn Nedir? Türkiye'de Hizmet Vitrini Platformu | Hakkımızda";
const DESCRIPTION = "İşinn, Türkiye'de freelance uzmanları ve hizmet verenleri keşfetmeni, becerini bir hizmet vitrinine dönüştürmeni sağlayan bir platformdur. Komisyon almaz, ödemeye aracılık etmez, ürün satmaz.";
const UPDATED = "2026-10-20";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, url: URL }),
};

const DOES = [
  "Becerini fark etmene yardım eder: Yeteneğini Farket aracı yazdıklarından 1-2 hizmet fikri ve hazır bir vitrin taslağı önerir.",
  "Hizmetini fotoğraflı bir vitrinde sergilemeni sağlar; şirket kurman gerekmez.",
  "Hizmet arayanların vitrinleri kategori, şehir ve konuma göre bulmasını ve doğrudan iletişime geçmesini sağlar.",
  "Hizmet arayanlar için ücretsizdir; hizmet verenlerden sabit üyelik ücreti alır (1 Ocak 2027'ye kadar ücretsiz).",
];
const DOESNT = [
  "Komisyon almaz: kazandığın işten İşinn'e pay vermezsin.",
  "Kullanıcılar arasındaki ödemeye aracılık etmez; emanet (escrow) ya da sonuç garantisi sunmaz.",
  "Ürün satışı yapmaz ve ürün satışına yönlendirmez: mağaza, sepet ya da kargo yoktur.",
  "Kazanç ya da iş garantisi vermez; araçtaki öneriler başlangıç noktasıdır.",
  "“Doğrulandı” rozeti yalnızca telefon numarasının SMS ile doğrulandığını gösterir; kimlik, belge ya da hizmet kalitesi doğrulaması değildir.",
];
const FAQ = [
  { q: "İşinn bir banka ya da iş ilanı sitesi mi?", a: "Hayır. İşinn, hizmet verenlerin vitrin açtığı ve hizmet arayanların onlarla doğrudan iletişime geçtiği bir hizmet keşif platformudur. Bir bankayla ya da banka ürünüyle bağı yoktur; iş ilanı yayınlamaz, personel aramaya aracılık etmez." },
  { q: "İşinn nedir?", a: "İşinn, insanların becerilerini fark edip hizmet vitrinine dönüştürmesine ve Türkiye'de yerel ya da uzaktan hizmet arayanlarla buluşmasına yardım eden bir hizmet keşif platformudur." },
  { q: "İşinn güvenilir mi?", a: "İşinn, Code G Teknoloji ve Ticaret Limited Şirketi'nin markasıdır ve şirket bilgileri bu sayfada yer alır. Telefon numarasını SMS ile doğrulayan hizmet verenlerin vitrininde “Doğrulandı” rozeti görünür; bu bir kimlik ya da kalite doğrulaması değildir. İşinn ödemeye aracılık etmediği için karar vermeden önce vitrini ve değerlendirmeleri incelemeni, ücret ve iptal koşullarını yazılı netleştirmeni öneririz." },
  { q: "İşinn komisyon alıyor mu?", a: "Hayır. Hizmet verenler sabit üyelik ücreti öder, kazandıkları işten komisyon ödemez. Üyelik 1 Ocak 2027'ye kadar ücretsizdir." },
];

export default function HakkimizdaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${URL}#page`,
        url: URL,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: "tr",
        dateModified: UPDATED,
        isPartOf: { "@id": `${BASE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "İşinn", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Hakkımızda", item: URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-5 py-10">
        <nav aria-label="Sayfa yolu" className="text-xs mb-4" style={{ color: "#6B7280" }}>
          <Link href="/" style={{ color: "#2563EB" }}>İşinn</Link> › Hakkımızda
        </nav>
        <h1 className="font-sans text-3xl font-black mb-3" style={{ color: "#0F1115" }}>İşinn Nedir? Ne Yapar, Ne Yapmaz</h1>
        <p className="text-base mb-3" style={{ color: "#374151" }}>
          <b>Kısa cevap:</b> İşinn, Türkiye'de freelance uzmanları ve hizmet verenleri keşfetmeni, becerini bir hizmet vitrinine dönüştürmeni sağlayan bir platformdur. Komisyon almaz, ödemeye aracılık etmez, ürün satmaz.
        </p>
        <p className="text-xs mb-8" style={{ color: "#6B7280" }}>Son güncelleme: 20 Ekim 2026</p>

        <h2 className="font-sans text-xl font-black mb-3" style={{ color: "#0F1115" }}>Kimler için?</h2>
        <p className="text-sm mb-8" style={{ color: "#374151" }}>
          Öncelikle üç gruba destek olmak için kurduk: çalışan annelere, evden bir şeyler yapıp şirket kurmadan “nasıl görünür olabilirim” diyen ev kadınlarına ve okurken gelire ihtiyacı olan gençlere. İşini fotoğraf ve videoyla göstermek isteyen gerçek profesyoneller ve hizmet arayan herkes de İşinn'i kullanabilir. İşinn'i kullanmak için 18 yaşından büyük olmak gerekir.
        </p>

        <h2 className="font-sans text-xl font-black mb-3" style={{ color: "#0F1115" }}>Nasıl çalışır?</h2>
        <ol className="list-decimal pl-5 space-y-2 mb-8 text-sm" style={{ color: "#374151" }}>
          <li><b>Becerini keşfet.</b> <Link href="/yetenegini-farket" style={{ color: "#2563EB" }}>Yeteneğini Farket</Link> ile ne sunabileceğini bul ya da doğrudan vitrinini oluştur.</li>
          <li><b>Vitrinini yayınla.</b> Başlık, açıklama ve fotoğraflarla hizmetini tanıt; yayın otomatik değildir, karar senindir.</li>
          <li><b>Müşteriyle doğrudan görüş.</b> Ücret, ödeme ve iptal koşulları senin ve müşterinin arasındadır.</li>
        </ol>

        <div className="grid gap-4 mb-8 sm:grid-cols-2">
          <div className="rounded-2xl p-4" style={{ background: "#F0FDF4" }}>
            <h2 className="font-sans text-base font-black mb-2" style={{ color: "#166534" }}>İşinn ne yapar?</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm" style={{ color: "#374151" }}>{DOES.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          <div className="rounded-2xl p-4" style={{ background: "#FEF3C7" }}>
            <h2 className="font-sans text-base font-black mb-2" style={{ color: "#92400E" }}>İşinn ne yapmaz?</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm" style={{ color: "#374151" }}>{DOESNT.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </div>

        <h2 className="font-sans text-xl font-black mb-4" style={{ color: "#0F1115" }}>Sıkça Sorulan Sorular</h2>
        <div className="space-y-5 mb-8">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="text-sm font-bold mb-1" style={{ color: "#0F1115" }}>{f.q}</h3>
              <p className="text-sm" style={{ color: "#4B5563" }}>{f.a}</p>
            </div>
          ))}
        </div>

        <h2 className="font-sans text-xl font-black mb-3" style={{ color: "#0F1115" }}>Rehberleri nasıl hazırlıyoruz?</h2>
        <ul className="list-disc pl-5 space-y-2 mb-3 text-sm" style={{ color: "#374151" }}>
          <li>Kazanç ya da iş vaadi vermeyiz. Sayılar ölçüm ya da kaynaklı veri değil de tahminse, yazıda “tahmin” diye belirtiriz.</li>
          <li>Vergi, hukuk ve sağlık gibi konularda kesin hüküm vermeyiz; ilgili resmî kuruma ya da bir uzmana yönlendiririz.</li>
          <li>Her yazıda yayın ve güncelleme tarihi görünür; içeriği değiştirdiğimizde güncelleme tarihi de değişir.</li>
          <li>Rehberlerin hazırlanmasında yapay zekâ araçlarından yardım alınır.</li>
        </ul>
        <p className="text-sm mb-8" style={{ color: "#374151" }}>Bir yazıda yanlış ya da eksik bir bilgi görürsen <a href={`mailto:${COMPANY.email}`} style={{ color: "#2563EB" }}>{COMPANY.email}</a> adresine yaz, düzeltelim.</p>

        <h2 className="font-sans text-xl font-black mb-3" style={{ color: "#0F1115" }}>Kurucu</h2>
        <p className="text-sm mb-8" style={{ color: "#374151" }}>
          İşinn'in kurucusu Esra Güneş'tir. <a href="https://www.linkedin.com/in/esra-g-037912138/" rel="me noopener" target="_blank" style={{ color: "#2563EB" }}>LinkedIn profili</a>
        </p>

        <h2 id="kunye" className="font-sans text-xl font-black mb-3" style={{ color: "#0F1115", scrollMarginTop: 80 }}>Şirket bilgileri ve iletişim</h2>
        <p className="text-sm mb-2" style={{ color: "#374151" }}>İşinn, <a href={COMPANY.website} rel="noopener" style={{ color: "#2563EB" }}>{COMPANY.legalName}</a> markasıdır.</p>
        <ul className="text-sm space-y-1 mb-8" style={{ color: "#374151" }}>
          <li>Adres: {COMPANY.address}</li>
          <li>Telefon: {COMPANY.phone}</li>
          <li>E-posta: <a href={`mailto:${COMPANY.email}`} style={{ color: "#2563EB" }}>{COMPANY.email}</a></li>
          <li>MERSİS No: {COMPANY.mersis}</li>
          <li>Vergi No: {COMPANY.vkn}</li>
        </ul>

        <div className="flex flex-wrap gap-4 text-sm font-bold" style={{ color: "#2563EB" }}>
          <a href="https://www.linkedin.com/company/145299576/" rel="me noopener" target="_blank">LinkedIn</a>
          <a href="https://www.instagram.com/isinn.com.tr/" rel="me noopener" target="_blank">Instagram</a>
          <a href="https://www.tiktok.com/@isinn.com.tr" rel="me noopener" target="_blank">TikTok</a>
          <Link href="/rehber">Rehberler</Link>
          <Link href="/yetenegini-farket">Yeteneğini Farket</Link>
          <Link href="/gizlilik-politikasi">Gizlilik Politikası</Link>
          <Link href="/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</Link>
          <Link href="/kullanim-sartlari">Kullanım Şartları</Link>
        </div>
      </div>
      <SeoFooter />
    </>
  );
}
