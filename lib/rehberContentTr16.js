// Şirketler için freelance uzman bulma (2026-12-03). /sirketler-icin iniş sayfası kurucu kararıyla kaldırıldı ("ana sayfa
// daha cool", "rehber ekle"); şirketlere yönelik içerik bu rehbere taşındı, eski adres buraya yönlenir (next.config.js).
// Kurallar: yalnızca sitede gerçekte olan davranış yazılır (eşleştirme /api/need-match, talep uygun vitrin sahiplerine
// günlük bildirim, iki taraflı onay, DEMO etiketi). Vergi/hukuk konularında kesin hüküm yok, "muhasebecine/avukatına danış".
export const REHBER_POSTS_TR16 = [
  {
    slug: "sirketler-icin-freelance-uzman-bulma",
    seoTitle: "Şirketler İçin Freelance Uzman Bulma: Adım Adım Rehber (2026)",
    title: "Şirketin İçin Freelance Uzman Nasıl Bulunur?",
    description: "Web sitesi, tasarım, mühendislik, video ya da çeviri: şirketin için doğru freelance uzmanı bulmak, seçmek ve işi güvenle başlatmak için adım adım rehber.",
    category: "genel",
    bodyHtml: `
      <p>Her iş için kadrolu eleman almak gerekmez. Kurumsal web sitesi, katalog çevirisi, fuar videosu, bir makinenin mekanik tasarımı ya da ekip için kısa bir eğitim (bkz. <a href="/rehber/kurumsal-atolye-ve-ekip-etkinligi">kurumsal atölye ve ekip etkinliği</a>) gibi <b>belirli, bitişi olan işler</b> çoğu zaman bir freelance uzmanla daha hızlı ve esnek yapılır. Bu rehber, bir şirketin doğru uzmanı bulup işi sorunsuz başlatması için izleyebileceği adımları anlatıyor.</p>

      <h2>1. İşi tek paragrafta tanımla</h2>
      <p>Uzman aramadan önce şunları yaz: ne yapılacak, ne zamana kadar, sonunda elinde ne olacak (dosya, site, video, rapor), kim onay verecek ve aklındaki bütçe aralığı. "Web sitemizi yenilemek istiyoruz" yerine "Mevcut 6 sayfalık kurumsal sitemizi mobil uyumlu hale getirecek, Türkçe ve İngilizce olacak, ürün sayfalarını biz dolduracağız" gibi bir tanım, doğru uzmanı bulmayı ve teklifleri karşılaştırmayı kolaylaştırır. Ayrıntılı şablon için: <a href="/rehber/freelancer-ile-calismadan-once-brief-nasil-hazirlanir">freelancer ile çalışmadan önce brief nasıl hazırlanır</a>.</p>

      <h2>2. Uzmanı yaptığı işten seç</h2>
      <p>Özgeçmiş ve unvan yerine <b>daha önce yaptığı işlere</b> bak: benzer bir site, benzer bir çeviri, benzer bir makine projesi. Kendi sektörüne yakın örnekler varsa daha iyi. Örnek göremiyorsan ilk görüşmede iste; gizlilik nedeniyle paylaşamıyorsa işin ne olduğunu ve onun rolünü anlatmasını iste.</p>

      <h2>3. Kısa bir görüşme yap, doğru soruları sor</h2>
      <ul>
        <li>Bu işe benzer en son ne yaptın, ne kadar sürdü?</li>
        <li>İşi tek başına mı yapacaksın, yoksa başka birine de verecek misin?</li>
        <li>Teslim edeceğin dosyaların ve kaynak kodun/tasarım dosyalarının sahibi kim olacak?</li>
        <li>Kaç revizyon dahil, ek değişiklikler nasıl ücretlendirilir?</li>
        <li>Faturalı çalışabiliyor musun?</li>
      </ul>
      <p>Daha fazla soru için: <a href="/rehber/freelancer-ile-calismadan-once-sorulacak-sorular">freelancer ile çalışmadan önce sorulacak sorular</a>.</p>

      <h2>4. Büyük işlerde küçük bir deneme ile başla</h2>
      <p>İş büyükse önce küçük, ücretli bir parça iste: bir sayfanın tasarımı, iki sayfalık çeviri, tek bir parçanın çizimi. Çalışma tarzını, iletişimini ve teslim kalitesini düşük riskle görürsün.</p>

      <h2>5. Anlaşmayı yazıya dök</h2>
      <p>Kapsam, teslim tarihleri, ödeme planı (örneğin başlangıç, ara teslim ve son teslim olarak bölünmüş), revizyon sayısı, gizlilik ve dosyaların mülkiyeti yazılı olsun; kısa bir e-posta bile hiç yoktan iyidir. Uzman şirketiniz adına fatura ya da serbest meslek makbuzu kesecekse bunu baştan konuşun. Vergi ve sözleşme ayrıntıları için muhasebecine ya da avukatına danış.</p>

      <h2>Freelance uzman mı, ajans mı?</h2>
      <p>Tek kişinin yapabileceği, kapsamı net işlerde freelance uzman genellikle daha hızlı ve doğrudan iletişim sunar. Birden fazla uzmanlık gerektiren, uzun süreli ya da kesintisiz destek isteyen işlerde ajans daha uygun olabilir. Web sitesi özelinde karşılaştırma: <a href="/rehber/web-sitesi-freelancer-mi-ajans-mi">web sitesi için freelancer mı ajans mı</a>.</p>

      <h2>İşinn'de şirket olarak uzman bulmak</h2>
      <p>İşinn'de uzmanlar <b>vitrin</b> açar: yaptıkları işlerin fotoğrafları, nasıl çalıştıkları ve varsa müşteri yorumları burada durur. Şirket olarak iki yolun var:</p>
      <ul>
        <li><b>Ne aradığını yaz:</b> Ana sayfadaki "Ne arıyorsun?" kutusuna isteğini kendi cümlenle yaz; yapay zekâ vitrinleri tarar, isteğine en yakın olanları üste koyar. Beğendiğin uzmana doğrudan mesaj atarsın.</li>
        <li><b>Talep yaz:</b> Uygun vitrin çıkmazsa ihtiyacını talep olarak yayınla; talebin, o alanda vitrini olan uzmanlara bildirim olarak gider.</li>
      </ul>
      <p>Bilmen gerekenler: İşinn yeni, bazı alanlarda vitrin sayısı henüz az. Platformu tanıtmak için hazırlanan örnek vitrinler <b>DEMO</b> etiketi taşır. İşinn ödemeye aracılık etmez; anlaşma ve ödeme sizin aranızdadır. İş bitince iki taraf da onaylarsa vitrinde iki taraflı onaylı iş olarak görünür.</p>
      <p>Fiyat fikri edinmek için: <a href="/rehber/web-sitesi-yaptirma-fiyatlari-2026">web sitesi yaptırma fiyatları 2026</a>, <a href="/rehber/ceviri-ucretleri-2026">çeviri ücretleri 2026</a>. Hangi sitede freelancer bulunacağını karşılaştırmak için: <a href="/rehber/freelancer-nerede-bulunur-bionluk-armut-linkedin-isinn">freelancer nerede bulunur</a>.</p>
    `,
    ctaText: "Ne aradığını yaz, uzmanını bul",
    ctaHref: "/?view=needMatch&utm_source=rehber&utm_campaign=sirketler",
    faq: [
      { q: "Şirket olarak freelance uzman nasıl bulunur?", a: "Önce işi tek paragrafta tanımla (ne, ne zamana kadar, sonunda ne teslim edilecek). Sonra uzmanı unvanından değil yaptığı işlerden seç, kısa bir görüşme yap ve anlaşmayı yazıya dök. İşinn'de isteğini kendi cümlenle yazarsan yapay zekâ en uygun vitrinleri sıralar." },
      { q: "Freelance uzmandan fatura alabilir miyim?", a: "Uzmanın vergi durumuna bağlıdır; şirketi ya da serbest meslek kaydı olan uzmanlar fatura veya serbest meslek makbuzu kesebilir. Bunu ilk görüşmede sor; ayrıntılar için muhasebecine danış." },
      { q: "Freelance uzmanın işi gerçekten yapabileceğini nasıl anlarım?", a: "Benzer işlerden örnek iste, varsa müşteri yorumlarına bak ve büyük işlerde önce küçük, ücretli bir deneme işi ver." },
      { q: "Aradığım alanda uzman bulamazsam ne yapmalıyım?", a: "İşinn'de ihtiyacını talep olarak yaz; talebin o alanda vitrini olan uzmanlara bildirim olarak gider ve uygun olan sana yazabilir." },
    ],
  },
];

export const REHBER_META_TR16 = {
  "sirketler-icin-freelance-uzman-bulma": {
    published: "2026-12-03", updated: "2026-12-03",
    shortAnswer: "Şirketin için freelance uzman bulmak için önce işi tek paragrafta tanımla, uzmanı unvanından değil yaptığı işlerden seç, kısa bir görüşmede teslim, revizyon, dosya mülkiyeti ve faturayı sor, büyük işlerde küçük bir deneme işiyle başla ve anlaşmayı yazıya dök.",
  },
};
