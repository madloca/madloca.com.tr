export interface Service {
    slug: string;
    title: string;
    shortTitle: string;
    description: string;
    heroTitle: string;
    heroSubtitle: string;
    deliverables: {
        title: string;
        items: string[];
    }[];
    whoItsFor: string[];
    process: {
        step: number;
        title: string;
        description: string;
    }[];
    faqs: {
        question: string;
        answer: string;
    }[];
    sidebar: {
        timeline: string;
        tools: string[];
        bestFor: string[];
    };
}

export const services: Service[] = [
    {
        slug: "marka-kimlik",
        title: "Marka & Kimlik",
        shortTitle: "Marka",
        description: "Her yerde tutarlı, net bir kimlik.",
        heroTitle: "Ölçülebilir büyüme için marka kimliği",
        heroSubtitle:
            "Güçlü bir marka, güvenilirlik ve tanınırlık demektir. Stratejik yaklaşım ve yaratıcı tasarımla markanızı rakiplerden ayırıyoruz. Logo sistemlerinden ses tonuna, dijital varlıklardan basılı materyallere kadar tutarlı bir kimlik inşa ediyoruz.",
        deliverables: [
            {
                title: "Görsel Kimlik",
                items: [
                    "Logo sistemi ve varyasyonları",
                    "Renk paleti ve tipografi",
                    "İkon ve görsel dil",
                    "Marka kılavuzu",
                ],
            },
            {
                title: "Marka Stratejisi",
                items: [
                    "Marka konumlandırma",
                    "Hedef kitle analizi",
                    "Rakip araştırması",
                    "Mesaj çerçevesi",
                ],
            },
            {
                title: "Uygulama",
                items: [
                    "Sosyal medya şablonları",
                    "Sunum tasarımları",
                    "Kartvizit ve kırtasiye",
                    "Dijital varlık kiti",
                ],
            },
        ],
        whoItsFor: [
            "Yeni kurulan startuplar ve girişimler",
            "Yeniden konumlanmak isteyen markalar",
            "Tutarlılık arayan büyüyen şirketler",
            "Dijital dönüşüm geçiren kurumlar",
        ],
        process: [
            {
                step: 1,
                title: "Keşif",
                description: "Markanızı, hedeflerinizi ve pazarınızı anlıyoruz.",
            },
            {
                step: 2,
                title: "Strateji",
                description: "Konumlandırma ve mesaj çerçevesi oluşturuyoruz.",
            },
            {
                step: 3,
                title: "Tasarım",
                description: "Görsel kimlik sistemini geliştiriyoruz.",
            },
            {
                step: 4,
                title: "Teslimat",
                description: "Tüm varlıkları ve kılavuzları teslim ediyoruz.",
            },
        ],
        faqs: [
            {
                question: "Marka kimliği projesi ne kadar sürer?",
                answer:
                    "Kapsamına bağlı olarak 4-8 hafta arasında değişir. Tam kimlik sistemi genellikle 6 hafta sürer.",
            },
            {
                question: "Mevcut logomuzu koruyabilir miyiz?",
                answer:
                    "Evet, mevcut logonuzu modernize edebilir veya tamamen yeni bir sistem oluşturabiliriz.",
            },
            {
                question: "Kaç revizyon hakkımız var?",
                answer:
                    "Her aşamada 2 revizyon hakkı standart paketimize dahildir. Ek revizyonlar ayrıca fiyatlandırılır.",
            },
        ],
        sidebar: {
            timeline: "4-8 hafta",
            tools: ["Figma", "Adobe CC", "Notion"],
            bestFor: ["Startuplar", "Yeniden markalaşma", "Kurumsal kimlik"],
        },
    },
    {
        slug: "web-tasarim",
        title: "Web Tasarım & Geliştirme",
        shortTitle: "Web",
        description: "Hızlı, modern ve dönüşüm odaklı siteler.",
        heroTitle: "Dönüşüm odaklı web tasarım",
        heroSubtitle:
            "Sadece güzel değil, aynı zamanda performanslı web siteleri tasarlıyoruz. Next.js, headless CMS ve modern teknolojilerle hızlı, SEO uyumlu ve dönüşüm optimizasyonlu siteler inşa ediyoruz.",
        deliverables: [
            {
                title: "Tasarım",
                items: [
                    "UX araştırması ve wireframe",
                    "UI tasarımı",
                    "Responsive tasarım",
                    "Prototip ve animasyonlar",
                ],
            },
            {
                title: "Geliştirme",
                items: [
                    "Next.js / React geliştirme",
                    "CMS entegrasyonu",
                    "API entegrasyonları",
                    "Performans optimizasyonu",
                ],
            },
            {
                title: "Lansman",
                items: [
                    "SEO yapılandırması",
                    "Analytics kurulumu",
                    "Hosting ve deployment",
                    "Eğitim ve dokümantasyon",
                ],
            },
        ],
        whoItsFor: [
            "Yeni web sitesi ihtiyacı olan firmalar",
            "Mevcut sitesini modernize etmek isteyenler",
            "E-ticaret ve SaaS şirketleri",
            "Kurumsal web projesi gerektiren işletmeler",
        ],
        process: [
            {
                step: 1,
                title: "Planlama",
                description: "Site haritası, kullanıcı akışları ve gereksinimler.",
            },
            {
                step: 2,
                title: "Tasarım",
                description: "Wireframe'den yüksek çözünürlüklü tasarıma.",
            },
            {
                step: 3,
                title: "Geliştirme",
                description: "Kod yazımı, entegrasyonlar ve test.",
            },
            {
                step: 4,
                title: "Lansman",
                description: "Yayına alma, izleme ve optimizasyon.",
            },
        ],
        faqs: [
            {
                question: "Hangi teknolojileri kullanıyorsunuz?",
                answer:
                    "Next.js, React, TypeScript, Tailwind CSS, Sanity/Contentful CMS ve Vercel/AWS altyapısı kullanıyoruz.",
            },
            {
                question: "Mevcut sitemizi yeniden tasarlayabilir misiniz?",
                answer:
                    "Evet, mevcut sitenizi analiz edip modern bir yapıya taşıyabiliriz. İçerik göçü de yapıyoruz.",
            },
            {
                question: "Lansman sonrası destek sağlıyor musunuz?",
                answer:
                    "Evet, bakım paketlerimiz ve aylık destek planlarımız mevcut.",
            },
        ],
        sidebar: {
            timeline: "6-12 hafta",
            tools: ["Next.js", "Figma", "Sanity", "Vercel"],
            bestFor: ["Kurumsal siteler", "SaaS", "E-ticaret"],
        },
    },
    {
        slug: "performans-pazarlama",
        title: "Performans Pazarlama",
        shortTitle: "Performans",
        description: "Sonuç odaklı ücretli reklam yönetimi.",
        heroTitle: "Ölçülebilir sonuçlar için performans pazarlama",
        heroSubtitle:
            "Meta, Google ve LinkedIn reklamlarınızı yönetiyoruz. Hedef kitle analizi, A/B testleri ve sürekli optimizasyonla ROAS'ınızı maksimize ediyoruz. Haftalık raporlarla şeffaf bir süreç sunuyoruz.",
        deliverables: [
            {
                title: "Strateji",
                items: [
                    "Kanal ve bütçe planlaması",
                    "Hedef kitle segmentasyonu",
                    "Kampanya yapısı tasarımı",
                    "KPI belirleme",
                ],
            },
            {
                title: "Uygulama",
                items: [
                    "Reklam hesabı kurulumu",
                    "Kampanya oluşturma",
                    "Piksel ve izleme kurulumu",
                    "Kreatif üretim koordinasyonu",
                ],
            },
            {
                title: "Optimizasyon",
                items: [
                    "Günlük izleme",
                    "A/B testleri",
                    "Bütçe optimizasyonu",
                    "Haftalık raporlama",
                ],
            },
        ],
        whoItsFor: [
            "Lead generation ihtiyacı olan B2B şirketler",
            "E-ticaret markaları",
            "Uygulama geliştiriciler",
            "İç ekibi olmayan veya desteklenmesi gereken markalar",
        ],
        process: [
            {
                step: 1,
                title: "Audit",
                description: "Mevcut hesapları ve verileri analiz ediyoruz.",
            },
            {
                step: 2,
                title: "Strateji",
                description: "Kanal, hedef kitle ve mesaj stratejisi belirliyoruz.",
            },
            {
                step: 3,
                title: "Lansman",
                description: "Kampanyaları yayına alıyoruz.",
            },
            {
                step: 4,
                title: "Ölçekleme",
                description: "Verilere göre optimize edip büyütüyoruz.",
            },
        ],
        faqs: [
            {
                question: "Minimum reklam bütçesi ne kadar olmalı?",
                answer:
                    "Etkili sonuçlar için aylık minimum 10.000 TL reklam bütçesi öneriyoruz.",
            },
            {
                question: "Hangi platformlarda çalışıyorsunuz?",
                answer:
                    "Meta (Facebook/Instagram), Google Ads, LinkedIn, TikTok ve YouTube reklamları yönetiyoruz.",
            },
            {
                question: "Sonuçları ne sıklıkla raporluyorsunuz?",
                answer:
                    "Haftalık detaylı raporlar ve aylık strateji toplantıları yapıyoruz.",
            },
        ],
        sidebar: {
            timeline: "Sürekli",
            tools: ["Meta Business Suite", "Google Ads", "Analytics", "Looker Studio"],
            bestFor: ["Lead gen", "E-ticaret", "Uygulama yüklemeleri"],
        },
    },
    {
        slug: "sosyal-medya",
        title: "Sosyal Medya",
        shortTitle: "Sosyal",
        description: "Markanıza uygun, özgün içerikler.",
        heroTitle: "Markanızla bütünleşik sosyal medya yönetimi",
        heroSubtitle:
            "Sosyal medya varlığınızı stratejik olarak yönetiyoruz. İçerik planlaması, görsel tasarım, topluluk yönetimi ve performans analizi ile markanızı büyütüyoruz.",
        deliverables: [
            {
                title: "Strateji",
                items: [
                    "Kanal stratejisi",
                    "İçerik takvimi",
                    "Ses tonu rehberi",
                    "Rakip analizi",
                ],
            },
            {
                title: "İçerik",
                items: [
                    "Görsel tasarım",
                    "Video içerik",
                    "Copywriting",
                    "Story/Reels üretimi",
                ],
            },
            {
                title: "Yönetim",
                items: [
                    "Yayınlama ve planlama",
                    "Topluluk yönetimi",
                    "DM yanıtları",
                    "Aylık raporlama",
                ],
            },
        ],
        whoItsFor: [
            "Aktif sosyal medya varlığı isteyen markalar",
            "İç kaynağı olmayan şirketler",
            "Tutarlı içerik üretmekte zorlanan işletmeler",
            "Topluluk oluşturmak isteyen markalar",
        ],
        process: [
            {
                step: 1,
                title: "Analiz",
                description: "Mevcut durumu ve rakipleri inceliyoruz.",
            },
            {
                step: 2,
                title: "Planlama",
                description: "İçerik stratejisi ve takvimi oluşturuyoruz.",
            },
            {
                step: 3,
                title: "Üretim",
                description: "İçerikleri tasarlayıp onaylatıyoruz.",
            },
            {
                step: 4,
                title: "Yönetim",
                description: "Yayınlama, etkileşim ve raporlama.",
            },
        ],
        faqs: [
            {
                question: "Hangi platformları yönetiyorsunuz?",
                answer:
                    "Instagram, LinkedIn, Twitter/X, TikTok ve Facebook hesaplarını yönetiyoruz.",
            },
            {
                question: "Ayda kaç içerik üretiyorsunuz?",
                answer:
                    "Paketlere göre değişmekle birlikte, aylık 12-30 içerik arası üretim yapıyoruz.",
            },
            {
                question: "Kendi içeriklerimizi de kullanabilir misiniz?",
                answer:
                    "Evet, mevcut içeriklerinizi optimize edip kullanabiliriz.",
            },
        ],
        sidebar: {
            timeline: "Sürekli",
            tools: ["Later", "Canva Pro", "CapCut", "Notion"],
            bestFor: ["B2C markalar", "Startuplar", "Kurumsal hesaplar"],
        },
    },
    {
        slug: "seo-icerik",
        title: "SEO & İçerik",
        shortTitle: "SEO",
        description: "Organik aramada uzun vadeli büyüme.",
        heroTitle: "SEO ve içerik ile organik büyüme",
        heroSubtitle:
            "Teknik SEO, içerik stratejisi ve on-page optimizasyonla arama motorlarında görünürlüğünüzü artırıyoruz. Bileşik büyüme sağlayan, uzun vadeli bir strateji inşa ediyoruz.",
        deliverables: [
            {
                title: "Teknik SEO",
                items: [
                    "Site hızı optimizasyonu",
                    "Mobil uyumluluk",
                    "Yapısal veri (Schema)",
                    "Crawl ve endeksleme düzeltmeleri",
                ],
            },
            {
                title: "İçerik",
                items: [
                    "Anahtar kelime araştırması",
                    "İçerik stratejisi",
                    "Blog yazıları",
                    "Sayfa içeriği optimizasyonu",
                ],
            },
            {
                title: "Off-Page",
                items: [
                    "Backlink stratejisi",
                    "Dijital PR",
                    "Rakip analizi",
                    "Aylık raporlama",
                ],
            },
        ],
        whoItsFor: [
            "Organik trafik büyütmek isteyen siteler",
            "Blog veya içerik temelli markalar",
            "E-ticaret siteleri",
            "Uzun vadeli yatırım yapabilecek işletmeler",
        ],
        process: [
            {
                step: 1,
                title: "Audit",
                description: "Teknik ve içerik analizini yapıyoruz.",
            },
            {
                step: 2,
                title: "Strateji",
                description: "Anahtar kelime ve içerik yol haritası çıkarıyoruz.",
            },
            {
                step: 3,
                title: "Uygulama",
                description: "Teknik düzeltmeler ve içerik üretimi.",
            },
            {
                step: 4,
                title: "İzleme",
                description: "Sıralama ve trafik takibi, aylık raporlama.",
            },
        ],
        faqs: [
            {
                question: "SEO ne zaman sonuç verir?",
                answer:
                    "SEO uzun vadeli bir yatırımdır. Genellikle 3-6 ay içinde ilk sonuçları görmeye başlarsınız.",
            },
            {
                question: "İçerik de üretiyor musunuz?",
                answer:
                    "Evet, SEO uyumlu blog yazıları ve sayfa içerikleri üretiyoruz.",
            },
            {
                question: "Garantili sıralama veriyor musunuz?",
                answer:
                    "Sıralama garantisi vermek etik değildir. Ancak veriye dayalı süreçlerle sonuç alma hedefliyoruz.",
            },
        ],
        sidebar: {
            timeline: "6+ ay",
            tools: ["Ahrefs", "Semrush", "Screaming Frog", "GSC"],
            bestFor: ["Bloglar", "E-ticaret", "SaaS"],
        },
    },
    {
        slug: "yaratici-studyo",
        title: "Yaratıcı Stüdyo",
        shortTitle: "Yaratıcı",
        description: "Dikkat çeken tasarım ve video içerikler.",
        heroTitle: "Fark yaratan yaratıcı içerikler",
        heroSubtitle:
            "Reklam kreatifleri, video düzenleme, motion graphics ve sosyal medya görselleri üretiyoruz. Markanızın dikkat çekmesini sağlayacak içerikler yaratıyoruz.",
        deliverables: [
            {
                title: "Reklam Kreatifleri",
                items: [
                    "Static görsel tasarımlar",
                    "Carousel reklamları",
                    "Video reklamları",
                    "A/B test varyasyonları",
                ],
            },
            {
                title: "Video Prodüksiyon",
                items: [
                    "Video düzenleme",
                    "Motion graphics",
                    "Reels/Shorts üretimi",
                    "Ürün videoları",
                ],
            },
            {
                title: "Tasarım Varlıkları",
                items: [
                    "Sosyal medya şablonları",
                    "Sunum tasarımları",
                    "E-posta görselleri",
                    "Banner ve display reklamlar",
                ],
            },
        ],
        whoItsFor: [
            "Reklam kampanyası yürüten markalar",
            "Sosyal medyada içerik ihtiyacı olanlar",
            "Video içerik üretmek isteyenler",
            "E-ticaret markaları",
        ],
        process: [
            {
                step: 1,
                title: "Brief",
                description: "İhtiyaçları ve hedefleri belirliyoruz.",
            },
            {
                step: 2,
                title: "Konsept",
                description: "Yaratıcı konseptler geliştiriyoruz.",
            },
            {
                step: 3,
                title: "Üretim",
                description: "Tasarım ve video üretimi.",
            },
            {
                step: 4,
                title: "Iterasyon",
                description: "Geri bildirime göre optimize ediyoruz.",
            },
        ],
        faqs: [
            {
                question: "Reklam için görsel başına fiyat mı?",
                answer:
                    "Hem görsel başına hem de aylık paket şeklinde çalışabiliyoruz. Paket seçenekleri daha avantajlıdır.",
            },
            {
                question: "Video çekimi de yapıyor musunuz?",
                answer:
                    "Video düzenleme ve motion graphics yapıyoruz. Profesyonel çekim gerekliyse prodüksiyon partnerleriyle çalışıyoruz.",
            },
            {
                question: "Teslim süresi ne kadar?",
                answer:
                    "Basit görseller 2-3 iş günü, video projeler 5-7 iş gününde tamamlanır.",
            },
        ],
        sidebar: {
            timeline: "Proje bazlı",
            tools: ["Adobe CC", "After Effects", "Figma", "CapCut"],
            bestFor: ["Reklam kampanyaları", "Sosyal medya", "E-ticaret"],
        },
    },
];

export function getServiceBySlug(slug: string): Service | undefined {
    return services.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
    return services.map((service) => service.slug);
}
