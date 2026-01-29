export interface ContentBlock {
    type: "heading" | "paragraph" | "list" | "callout" | "quote";
    content?: string;
    items?: string[];
    level?: number;
    calloutType?: "tip" | "warning" | "note";
}

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    readingTime: string;
    author: {
        name: string;
        role: string;
    };
    tableOfContents: { id: string; title: string }[];
    content: ContentBlock[];
}

export const blogPosts: BlogPost[] = [
    {
        slug: "tam-huni-pazarlama-stratejisi",
        title: "Tam Huni Pazarlama: Farkındalıktan Dönüşüme Strateji Rehberi",
        excerpt:
            "Pazarlama hunisinin her aşamasında etkili olmak için strateji, içerik ve kanal seçimi nasıl yapılır?",
        category: "Strateji",
        readingTime: "8 dk",
        author: {
            name: "madloca",
            role: "Strateji Ekibi",
        },
        tableOfContents: [
            { id: "huni-nedir", title: "Pazarlama Hunisi Nedir?" },
            { id: "farkındalik", title: "Farkındalık Aşaması" },
            { id: "degerlendirme", title: "Değerlendirme Aşaması" },
            { id: "donusum", title: "Dönüşüm Aşaması" },
            { id: "sadakat", title: "Sadakat ve Savunuculuk" },
        ],
        content: [
            {
                type: "heading",
                content: "Pazarlama Hunisi Nedir?",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Pazarlama hunisi, potansiyel müşterilerin markanızla ilk temas noktasından satın alma kararına ve ötesine kadar geçtiği yolculuğu temsil eder. Her aşamada farklı mesajlar, içerikler ve kanallar gerekir.",
            },
            {
                type: "callout",
                calloutType: "tip",
                content:
                    "Huninin her aşamasını izole düşünmeyin. Aşamalar arasındaki geçişler en az aşamaların kendisi kadar önemlidir.",
            },
            {
                type: "heading",
                content: "Farkındalık Aşaması",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Bu aşamada hedef kitleniz problemi henüz tanıyor veya çözüm arıyor. Burada satış yapmak değil, değer sunmak ve güven inşa etmek önceliktir.",
            },
            {
                type: "list",
                items: [
                    "Blog içerikleri ve SEO",
                    "Sosyal medya organik içerikleri",
                    "Video içerikler (YouTube, Reels)",
                    "Podcast ve webinarlar",
                    "PR ve medya ilişkileri",
                ],
            },
            {
                type: "heading",
                content: "Değerlendirme Aşaması",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Potansiyel müşteriler artık seçenekleri karşılaştırıyor. Markanızı rakiplerden ayıran değer önerilerini net bir şekilde iletmeniz gerekiyor.",
            },
            {
                type: "list",
                items: [
                    "Vaka çalışmaları ve başarı hikayeleri",
                    "Ürün karşılaştırma içerikleri",
                    "Demo ve deneme teklifleri",
                    "E-posta nurturing serisi",
                    "Retargeting kampanyaları",
                ],
            },
            {
                type: "heading",
                content: "Dönüşüm Aşaması",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Karar anı. Burada sürtünmeyi minimuma indirmek, güven sinyallerini güçlendirmek ve net bir CTA sunmak kritik.",
            },
            {
                type: "callout",
                calloutType: "warning",
                content:
                    "Dönüşüm aşamasında fazla bilgi istemek, formları uzatmak ve belirsiz CTA'lar kullanmak en yaygın hatalar arasında.",
            },
            {
                type: "heading",
                content: "Sadakat ve Savunuculuk",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Satış sonrası da huni devam eder. Mutlu müşteriler, en etkili pazarlama kanalınız olabilir. Onboarding, müşteri başarısı ve referans programları bu aşamanın temelini oluşturur.",
            },
            {
                type: "quote",
                content:
                    "Yeni müşteri kazanmak, mevcut müşteriyi elde tutmaktan 5-25 kat daha maliyetlidir.",
            },
        ],
    },
    {
        slug: "web-performansi-ve-donusum",
        title: "Web Performansı Neden Dönüşüm Oranını Doğrudan Etkiler?",
        excerpt:
            "Site hızı, Core Web Vitals ve kullanıcı deneyimi optimizasyonunun dönüşüm üzerindeki etkisi.",
        category: "Web",
        readingTime: "6 dk",
        author: {
            name: "madloca",
            role: "Geliştirme Ekibi",
        },
        tableOfContents: [
            { id: "hiz-neden-onemli", title: "Hız Neden Önemli?" },
            { id: "core-web-vitals", title: "Core Web Vitals" },
            { id: "optimizasyon", title: "Optimizasyon Teknikleri" },
            { id: "olcumleme", title: "Ölçümleme" },
        ],
        content: [
            {
                type: "heading",
                content: "Hız Neden Önemli?",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Google araştırmasına göre, sayfa yükleme süresi 1 saniyeden 3 saniyeye çıktığında, sayfa terk oranı %32 artıyor. 5 saniyeye çıktığında bu oran %90'a ulaşıyor.",
            },
            {
                type: "callout",
                calloutType: "note",
                content:
                    "Mobil kullanıcılar için hız daha da kritik. Türkiye'de internet trafiğinin %70'inden fazlası mobil cihazlardan geliyor.",
            },
            {
                type: "heading",
                content: "Core Web Vitals",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Google'ın Core Web Vitals metrikleri, hem SEO hem de kullanıcı deneyimi için kritik öneme sahip. LCP, FID ve CLS olmak üzere üç temel metrikten oluşuyor.",
            },
            {
                type: "list",
                items: [
                    "LCP (Largest Contentful Paint): 2.5 saniyenin altında olmalı",
                    "FID (First Input Delay): 100ms'nin altında olmalı",
                    "CLS (Cumulative Layout Shift): 0.1'in altında olmalı",
                ],
            },
            {
                type: "heading",
                content: "Optimizasyon Teknikleri",
                level: 2,
            },
            {
                type: "list",
                items: [
                    "Görsel optimizasyonu (WebP, lazy loading)",
                    "JavaScript bundle boyutunu küçültme",
                    "CDN kullanımı",
                    "Server-side rendering (SSR)",
                    "Edge caching",
                    "Critical CSS inline edilmesi",
                ],
            },
            {
                type: "heading",
                content: "Ölçümleme",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Google PageSpeed Insights, Lighthouse ve Chrome DevTools ile performansınızı düzenli olarak ölçün. Google Search Console'da Core Web Vitals raporunu takip edin.",
            },
        ],
    },
    {
        slug: "kreatif-test-cercevesi",
        title: "Reklam Kreatiflerinde A/B Test: Sistematik Yaklaşım",
        excerpt:
            "Ücretli reklamlarda kreatif testini nasıl yapılandırır, analiz eder ve ölçeklersiniz?",
        category: "Performans",
        readingTime: "7 dk",
        author: {
            name: "madloca",
            role: "Performans Ekibi",
        },
        tableOfContents: [
            { id: "neden-test", title: "Neden Test Etmeliyiz?" },
            { id: "test-degiskenleri", title: "Test Değişkenleri" },
            { id: "test-yapisi", title: "Test Yapısı" },
            { id: "analiz", title: "Sonuç Analizi" },
        ],
        content: [
            {
                type: "heading",
                content: "Neden Test Etmeliyiz?",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Reklam yorgunluğu kaçınılmaz. Aynı kreatifleri uzun süre kullanmak, performansın düşmesine neden olur. Sistematik test, kazanan içerikleri bulmanın ve ölçeklemenin tek yolu.",
            },
            {
                type: "callout",
                calloutType: "tip",
                content:
                    "Haftada en az 3-5 yeni kreatif varyasyonu test etmeyi hedefleyin. Kazananları ölçekleyin, kaybedenleri çıkarın.",
            },
            {
                type: "heading",
                content: "Test Değişkenleri",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Her testte tek bir değişkeni izole edin. Birden fazla değişkeni aynı anda test etmek, sonuçları yorumlamayı zorlaştırır.",
            },
            {
                type: "list",
                items: [
                    "Hook (ilk 3 saniye veya ilk görsel)",
                    "Format (statik vs video vs carousel)",
                    "CTA metni ve rengi",
                    "Başlık ve açıklama",
                    "Görsel stili (UGC vs profesyonel)",
                ],
            },
            {
                type: "heading",
                content: "Test Yapısı",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Test kampanyalarını ana kampanyalardan ayırın. Daha düşük bütçeyle test edin, kazananları ana kampanyalara taşıyın.",
            },
            {
                type: "callout",
                calloutType: "warning",
                content:
                    "İstatistiksel anlamlılık için yeterli veriye ulaşmadan karar vermeyin. Genellikle en az 1000 gösterim gerekir.",
            },
            {
                type: "heading",
                content: "Sonuç Analizi",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Sadece CTR'ye bakmayın. Dönüşüm oranı, maliyetler ve ROAS'ı birlikte değerlendirin. Yüksek CTR düşük dönüşümle sonuçlanabilir.",
            },
        ],
    },
    {
        slug: "seo-icerik-stratejisi-2024",
        title: "2024'te SEO İçerik Stratejisi: AI Çağında Organik Büyüme",
        excerpt:
            "AI araçları, E-E-A-T ve değişen arama davranışları ışığında SEO içerik stratejisi.",
        category: "SEO",
        readingTime: "9 dk",
        author: {
            name: "madloca",
            role: "SEO Ekibi",
        },
        tableOfContents: [
            { id: "degisen-arama", title: "Değişen Arama Davranışları" },
            { id: "eeat", title: "E-E-A-T ve Güvenilirlik" },
            { id: "ai-ve-seo", title: "AI ve SEO" },
            { id: "icerik-stratejisi", title: "İçerik Stratejisi" },
        ],
        content: [
            {
                type: "heading",
                content: "Değişen Arama Davranışları",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Zero-click aramalar artıyor. Google, arama sonuçlarında daha fazla bilgiyi doğrudan gösteriyor. Bu, SEO stratejisini yeniden düşünmeyi gerektiriyor.",
            },
            {
                type: "heading",
                content: "E-E-A-T ve Güvenilirlik",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Experience (Deneyim), Expertise (Uzmanlık), Authoritativeness (Otorite) ve Trustworthiness (Güvenilirlik). Google, içeriğin arkasındaki insanları ve kurumları değerlendiriyor.",
            },
            {
                type: "list",
                items: [
                    "Yazar biyografileri ve uzmanlık kanıtları",
                    "Gerçek deneyim ve örnek olay çalışmaları",
                    "Güvenilir kaynaklara referanslar",
                    "Güncel ve doğru bilgi",
                ],
            },
            {
                type: "heading",
                content: "AI ve SEO",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "AI araçları içerik üretimini demokratikleştirdi ama aynı zamanda kalite çıtasını yükseltti. AI ile üretilen jenerik içerik artık sıralanmakta zorlanıyor.",
            },
            {
                type: "callout",
                calloutType: "tip",
                content:
                    "AI'ı araştırma ve taslak oluşturma için kullanın, ancak özgün bakış açısı ve gerçek uzmanlık ekleyin.",
            },
            {
                type: "heading",
                content: "İçerik Stratejisi",
                level: 2,
            },
            {
                type: "list",
                items: [
                    "Konu kümeleri (topic clusters) oluşturun",
                    "Uzun kuyruk anahtar kelimelere odaklanın",
                    "Kullanıcı niyetini derinlemesine anlayın",
                    "Özgün veri ve araştırmalar paylaşın",
                    "Düzenli olarak güncelleyin",
                ],
            },
        ],
    },
    {
        slug: "dijital-ajans-secimi",
        title: "Doğru Dijital Ajansı Nasıl Seçersiniz?",
        excerpt:
            "Markanız için doğru dijital partner seçiminde dikkat etmeniz gereken kriterler.",
        category: "Strateji",
        readingTime: "5 dk",
        author: {
            name: "madloca",
            role: "Strateji Ekibi",
        },
        tableOfContents: [
            { id: "ihtiyac-analizi", title: "İhtiyaç Analizi" },
            { id: "degerlendir-kriterleri", title: "Değerlendirme Kriterleri" },
            { id: "sorulmasi-gerekenler", title: "Sorulması Gerekenler" },
            { id: "kirmizi-bayraklar", title: "Kırmızı Bayraklar" },
        ],
        content: [
            {
                type: "heading",
                content: "İhtiyaç Analizi",
                level: 2,
            },
            {
                type: "paragraph",
                content:
                    "Ajans aramadan önce, neye ihtiyacınız olduğunu net bir şekilde tanımlayın. Marka mı, web sitesi mi, performans pazarlama mı? Tek bir iş mi, uzun süreli partnership mi?",
            },
            {
                type: "heading",
                content: "Değerlendirme Kriterleri",
                level: 2,
            },
            {
                type: "list",
                items: [
                    "Sektör deneyimi ve referanslar",
                    "Portföy kalitesi ve çeşitliliği",
                    "Süreç şeffaflığı ve raporlama",
                    "Ekip yapısı ve yetkinlikler",
                    "İletişim tarzı ve responsiveness",
                    "Fiyatlandırma modeli ve netliği",
                ],
            },
            {
                type: "heading",
                content: "Sorulması Gerekenler",
                level: 2,
            },
            {
                type: "list",
                items: [
                    "Benzer bir proje yaptınız mı? Sonuçlar ne oldu?",
                    "Proje ekibimiz kimlerden oluşacak?",
                    "Raporlama nasıl ve ne sıklıkla yapılacak?",
                    "Beklenen zaman çizelgesi nedir?",
                    "Scope değişikliklerini nasıl yönetiyorsunuz?",
                ],
            },
            {
                type: "heading",
                content: "Kırmızı Bayraklar",
                level: 2,
            },
            {
                type: "callout",
                calloutType: "warning",
                content:
                    "Garantili sonuç vaatleri, çok düşük fiyatlar, belirsiz süreçler ve referans vermekten kaçınma dikkat edilmesi gereken işaretler.",
            },
            {
                type: "quote",
                content:
                    "En ucuz ajans nadiren en iyi seçimdir. Değer önerisi ve sonuç kalitesi, fiyattan daha belirleyicidir.",
            },
        ],
    },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogPostSlugs(): string[] {
    return blogPosts.map((post) => post.slug);
}

export function getBlogCategories(): string[] {
    return [...new Set(blogPosts.map((post) => post.category))];
}
