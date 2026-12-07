/** @type {import('next').NextConfig} */
const nextConfig = {
  // Aynı klasörde ikinci bir geliştirme sunucusu (ör. 3001) açılırken .next çakışmasın diye: NEXT_DIST_DIR=.next-3001.
  // Üretimde (Vercel) tanımlı değil, varsayılan .next kullanılır.
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  // public/ altındaki görsel/video/ikonlar "max-age=0, must-revalidate" ile geliyordu: her ziyarette yeniden doğrulanıyordu.
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return [
      { source: "/videos/:path*", headers: cache },
      { source: "/images/:path*", headers: cache },
      { source: "/icons/:path*", headers: cache },
      // iOS Universal Links: AASA dosyası uzantısız, JSON olarak ve yönlendirmesiz servis edilmeli.
      { source: "/.well-known/apple-app-site-association", headers: [{ key: "Content-Type", value: "application/json" }] },
      // Resmî MCP Registry alan adı doğrulaması (yapay zekâ aracı kaydı, tr.com.isinn.www/isinn). Anahtar repoda değil.
      { source: "/.well-known/mcp-registry-auth", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
    ];
  },
  // 2026-12-03: /sirketler-icin bir saat yayında kaldı, kurucu kararıyla kaldırıldı (ana sayfa tercih edildi).
  // İçerik rehber yazısına taşındı; eski adres yeni rehbere gider.
  async redirects() {
    return [
      { source: "/sirketler-icin", destination: "/rehber/sirketler-icin-freelance-uzman-bulma", permanent: true },
      // 2026-12-07 dış denetim: bu yaygın adresler 404 veriyordu. Yasal metinler "Planlar sayfası" diyor;
      // künye/iletişim bilgileri Hakkımızda'da, çerez açıklaması Gizlilik Politikası'nda.
      { source: "/planlar", destination: "/?view=pricing", permanent: false },
      { source: "/iletisim", destination: "/hakkimizda#kunye", permanent: true },
      { source: "/kunye", destination: "/hakkimizda#kunye", permanent: true },
      { source: "/cerez", destination: "/gizlilik-politikasi", permanent: true },
      { source: "/cerez-politikasi", destination: "/gizlilik-politikasi", permanent: true },
    ];
  },
  images: {
    // Yüklenen vitrin fotoğrafları benzersiz dosya adlarıyla saklanıyor; optimize edilmiş çıktı 31 gün önbellekte kalsın.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "videos.pexels.com" },
      // Gerçek vitrin/kullanıcı fotoğrafları Supabase Storage'dan geliyor —
      // next/image bu domainden optimize edebilsin diye eklendi (programatik
      // SEO sayfalarındaki ham <img> etiketlerini next/image'a taşırken
      // fark edildi, önceden sadece fallback Unsplash/Pexels görselleri
      // optimize edilebiliyordu).
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

module.exports = nextConfig;
