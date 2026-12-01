import Link from "next/link";
import { notFound } from "next/navigation";
import { REHBER_POSTS, findRehberPost, rehberMeta } from "../../../lib/rehberContent";
import { jsonLdString } from "../../../lib/jsonLd";
import { socialMeta } from "../../../lib/seoMeta";
import SeoFooter from "../../../components/SeoFooter";
import { getGuideCategories } from "../../../lib/categoryGuides";
import ToolCallout from "../../../components/ToolCallout";
import { toolsForGuide } from "../../../lib/tools";
import { PRICE_GUIDES } from "../../../lib/priceGuides";

const BASE_URL = "https://www.isinn.com.tr";

export function generateStaticParams() {
  return REHBER_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = findRehberPost(params.slug);
  if (!post) return { title: "Rehber bulunamadı — İşinn" };
  const url = `${BASE_URL}/rehber/${post.slug}`;
  // İngilizce yazılar yayında kalır ama dizine girmez (2026-10-31): kitle Türkiye, gösterimleri kitle dışından
  // geliyordu ve sitenin sınırlı tarama/güven payını Türkçe sayfalarla paylaşıyordu. Bu yüzden hreflang da verilmez.
  const isEn = post.lang === "en";
  // 2026-11-07: arama sonucunda ~60 karakterden sonrası kesiliyor. Uzun rehberlere kısa seoTitle verilir (H1 aynı kalır);
  // marka eki yalnızca sığarsa eklenir.
  const baseTitle = post.seoTitle || post.title;
  const metaTitle = `${baseTitle} — İşinn`.length <= 62 ? `${baseTitle} — İşinn` : baseTitle;
  return {
    title: metaTitle,
    description: post.description,
    alternates: { canonical: url },
    ...(isEn ? { robots: { index: false, follow: true } } : {}),
    ...socialMeta({ title: post.title, description: post.description, url, locale: post.lang === "en" ? "en_US" : "tr_TR", type: "article" }),
  };
}

// İlgili kategoriler vitrin sayısına göre süzüldüğü için sayfa saatte bir yenilenir.
export const revalidate = 3600;

export default async function RehberPostPage({ params }) {
  const post = findRehberPost(params.slug);
  if (!post) notFound();
  const guideCategories = post.lang === "en" ? [] : await getGuideCategories(post.slug);

  // Yazılar birbirine hiç link vermiyordu — her biri kendi kategorisine tek
  // yönlü bir CTA veriyordu, aralarında iç link akışı yoktu. Aynı kategoriden
  // başlayıp gerekirse diğerleriyle 3'e tamamlayan basit bir "ilgili rehber"
  // listesi, hem kullanıcıyı sitede tutuyor hem de rehber sayfalarının
  // birbirine PageRank/keşif değeri aktarmasını sağlıyor.
  // Aynı dildeki yazılar önce gelir (İngilizce yazının "ilgili rehber"i İngilizce olsun).
  const sameLang = REHBER_POSTS.filter((p) => (p.lang || "tr") === (post.lang || "tr"));
  // Listede bu yazıdan sonrakilerden başlayıp dönen sıra: her yazı yaklaşık eşit sayıda iç bağlantı alır.
  const idx = sameLang.findIndex((p) => p.slug === post.slug);
  const rotated = idx >= 0 ? [...sameLang.slice(idx + 1), ...sameLang.slice(0, idx)] : sameLang.filter((p) => p.slug !== post.slug);
  const sameCategory = rotated.filter((p) => p.category === post.category);
  const others = rotated.filter((p) => p.category !== post.category);
  const relatedPosts = [...sameCategory, ...others].slice(0, 3);

  const meta = rehberMeta(post);
  const isEn = post.lang === "en";
  const isPriceGuide = !isEn && PRICE_GUIDES.some((g) => g.slug === post.slug);
  const L = isEn
    ? { path: "Page path", guides: "Guides", published: "Published", updated: "Updated", by: "Prepared by", short: "Short answer:", faq: "Frequently asked questions", related: "You may also like", locale: "en-US" }
    : { path: "Sayfa yolu", guides: "Rehberler", published: "Yayın", updated: "Güncelleme", by: "Hazırlayan", short: "Kısa cevap:", faq: "Sıkça Sorulan Sorular", related: "İlgini Çekebilir", locale: "tr-TR" };
  const fmtDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(L.locale, { day: "numeric", month: "long", year: "numeric" });
  // Yazar: kurucunun adı onayıyla eklenene kadar kurum (Organization). Şema, sayfadaki
  // görünür "Hazırlayan" satırıyla aynı bilgiyi taşır.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url: `${BASE_URL}/rehber/${post.slug}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}/rehber/${post.slug}` },
    image: [`${BASE_URL}/opengraph-image`],
    inLanguage: isEn ? "en" : "tr",
    datePublished: meta.published,
    dateModified: meta.updated,
    author: { "@id": `${BASE_URL}/#org` },
    publisher: { "@id": `${BASE_URL}/#org` },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "İşinn", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: L.guides, item: `${BASE_URL}/rehber` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${BASE_URL}/rehber/${post.slug}` },
    ],
  };
  // Bu sayfaya özel SSS şeması — Google'ın "İnsanlar ayrıca soruyor" kutusunda
  // gösterebileceği türden, gerçek ve sayfa içeriğiyle birebir eşleşen sorular
  // (bkz. lib/rehberContent.js'teki faq alanı). Sitedeki her sayfaya aynı genel
  // SSS'yi basmak yerine (eskiden layout'ta öyleydi) yalnızca bu yazıyla ilgili
  // sorular, yalnızca bu sayfada.
  const faqJsonLd = post.faq && post.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  } : null;

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        // eslint-disable-next-line react/no-danger
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      )}
      <div className="max-w-2xl mx-auto px-5 py-10" lang={isEn ? "en" : undefined}>
        <nav aria-label={L.path} className="text-xs" style={{ color: "#6B7280" }}>
          <Link href="/" style={{ color: "#2563EB" }}>İşinn</Link> › <Link href="/rehber" style={{ color: "#2563EB" }}>{L.guides}</Link> › <span>{post.title}</span>
        </nav>
        <h1 className="font-sans text-2xl md:text-3xl font-black mt-4 mb-2" style={{ color: "#0F1115" }}>{post.title}</h1>
        <p className="text-xs mb-5" style={{ color: "#6B7280" }}>
          {L.published}: {fmtDate(meta.published)} · {L.updated}: {fmtDate(meta.updated)} · {L.by}: İşinn
        </p>
        {meta.shortAnswer && (
          <p className="text-sm rounded-xl px-4 py-3 mb-6" style={{ background: "#EFF6FF", color: "#1E3A8A" }}>
            <b>{L.short}</b> {meta.shortAnswer}
          </p>
        )}
        {/* 2026-12-01: fiyat rehberleri Google'dan tıklama alan tek sayfa türü, ama düğme yazının sonundaydı ve rehberden
            talep/vitrin çıkmıyordu. Kısa cevabın hemen altına iki yol: talep yaz (hizmet arayan) ve vitrin aç (hizmet veren). */}
        {isPriceGuide && (
          <div className="flex flex-wrap gap-2 mb-6">
            <Link href={`/talep?utm_source=rehber&utm_medium=fiyat_rehberi&utm_campaign=${post.slug}`} className="text-sm font-bold px-4 py-2 rounded-full text-white" style={{ background: "#2563EB" }}>
              Ne istediğini yaz, uzmanlar sana ulaşsın
            </Link>
            <Link href={`/hizmet-ver?utm_source=rehber&utm_medium=fiyat_rehberi&utm_campaign=${post.slug}`} className="text-sm font-bold px-4 py-2 rounded-full" style={{ border: "1px solid #0F1115", color: "#0F1115" }}>
              Bu hizmeti veriyorsan vitrin aç
            </Link>
          </div>
        )}
        <div
          className="text-sm leading-relaxed rehber-body"
          style={{ color: "#374151" }}
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
        />
        {post.faq && post.faq.length > 0 && (
          <div className="mt-8 pt-6 border-t" style={{ borderColor: "#E5E7EB" }}>
            <h2 className="font-sans text-lg font-black mb-4" style={{ color: "#0F1115" }}>{L.faq}</h2>
            <div className="space-y-4">
              {post.faq.map((f, i) => (
                <div key={i}>
                  <p className="text-sm font-bold mb-1" style={{ color: "#0F1115" }}>{f.q}</p>
                  <p className="text-sm" style={{ color: "#4B5563" }}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        <ToolCallout tools={toolsForGuide(post.slug)} />
        <Link
          href={post.ctaHref}
          className="inline-block mt-8 text-sm font-bold px-6 py-3 rounded-full text-white"
          style={{ background: "#2563EB" }}
        >
          {post.ctaText}
        </Link>

        {!isEn && (
          <p className="text-sm mt-6" style={{ color: "#374151" }}>
            Ne sunabileceğini bilmiyor musun? <Link href="/yetenegini-farket" style={{ color: "#2563EB", fontWeight: 700 }}>Becerinden hizmet fikri al</Link>: üyelik gerekmez.
          </p>
        )}

        {guideCategories.length > 0 && (
          <div className="mt-10 pt-6 border-t" style={{ borderColor: "#E5E7EB" }}>
            <h2 className="font-sans text-lg font-black mb-3" style={{ color: "#0F1115" }}>Bu alandaki vitrinler</h2>
            <div className="flex flex-wrap gap-2">
              {guideCategories.map((c) => (
                <Link key={c.slug} href={`/kategori/${c.slug}`} className="text-sm font-bold px-4 py-2 rounded-full" style={{ background: "#EFF6FF", color: "#1D4ED8" }}>{c.name}</Link>
              ))}
            </div>
          </div>
        )}

        {relatedPosts.length > 0 && (
          <div className="mt-10 pt-6 border-t" style={{ borderColor: "#E5E7EB" }}>
            <h2 className="font-sans text-lg font-black mb-4" style={{ color: "#0F1115" }}>{L.related}</h2>
            <div className="space-y-3">
              {relatedPosts.map((p) => (
                <Link key={p.slug} href={`/rehber/${p.slug}`} className="block text-sm font-bold" style={{ color: "#2563EB" }}>
                  {p.title} →
                </Link>
              ))}
            </div>
          </div>
        )}
        <style>{`.rehber-body h2 { font-size: 18px; font-weight: 800; color: #0F1115; margin: 24px 0 8px; } .rehber-body p { margin: 0 0 12px; } .rehber-body ul { margin: 0 0 12px; padding-left: 20px; list-style: disc; } .rehber-body ol { margin: 0 0 12px; padding-left: 22px; list-style: decimal; } .rehber-body li { margin-bottom: 6px; } .rehber-body a { color: #2563EB; text-decoration: underline; } .rehber-body .tablo { overflow-x: auto; margin: 0 0 16px; } .rehber-body table { border-collapse: collapse; width: 100%; min-width: 520px; font-size: 13px; } .rehber-body th, .rehber-body td { border: 1px solid #E5E7EB; padding: 8px 10px; text-align: left; vertical-align: top; } .rehber-body th { background: #F9FAFB; color: #0F1115; font-weight: 800; }`}</style>
      </div>
      <SeoFooter />
    </>
  );
}
