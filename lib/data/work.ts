export interface CaseStudyResult {
    metric: string;
    value: string;
    change: string;
}

export interface CaseStudy {
    slug: string;
    client: string;
    title: string;
    tags: string[];
    outcome: string;
    gradient: string;
    overview: string;
    challenge: string;
    approach: string;
    deliverables: string[];
    results: CaseStudyResult[];
    chartData: { name: string; value: number }[];
    learnings: string[];
    testimonial?: {
        quote: string;
        author: string;
        role: string;
    };
}

export const caseStudies: CaseStudy[] = [
    {
        slug: "klu360",
        client: "Klu360",
        title: "Klu360 — 360° İnteraktif Kampüs Deneyimi",
        tags: ["Open Source", "Web", "360°"],
        outcome: "Kırklareli Üniversitesi için 360° sanal tur projesi",
        gradient: "from-purple-500/20 to-blue-500/20",
        overview:
            "Klu360, Kırklareli Üniversitesi kampüsünü dijital ortama taşıyan devrim niteliğinde bir projedir. Aday öğrenciler ve ziyaretçiler için kampüsü panoramik görüntülerle interaktif bir şekilde keşfetme imkanı sunar.",
        challenge:
            "Fiziksel mesafelerin kampüs tanıtımını kısıtlaması ve statik fotoğrafların kampüs atmosferini yeterince yansıtamaması temel problemdi. Kullanıcı dostu ve yüksek performanslı bir sanal tur altyapısı gerekiyordu.",
        approach:
            "360° panoramik çekimler, özel geliştirilmiş bir web motoru ile birleştirildi. React ve Three.js tabanlı altyapı sayesinde tarayıcı üzerinden akıcı bir navigasyon deneyimi sağlandı. Tüm fakülteler ve sosyal alanlar için özel hotspotlar eklendi.",
        deliverables: [
            "360° Web Görüntüleyici",
            "İnteraktif Kampüs Haritası",
            "Panoramik Görüntü İşleme",
            "Hotspot Yönetim Sistemi",
            "Mobil Uyumlu Arayüz",
            "Hızlı Yükleme Optimizasyonu",
        ],
        results: [
            { metric: "Yıllık Ziyaretçi", value: "50K+", change: "Erişim" },
            { metric: "Ortalama Süre", value: "4.5dk", change: "Etkileşim" },
            { metric: "Cihaz Uyumu", value: "100%", change: "Tam Uyum" },
            { metric: "Yükleme Hızı", value: "0.8s", change: "Performans" },
        ],
        chartData: [
            { name: "Tanıtım", value: 400 },
            { name: "Lansman", value: 3200 },
            { name: "Kayıt", value: 5800 },
            { name: "Eğitim", value: 4200 },
            { name: "Dönem", value: 3600 },
            { name: "Final", value: 5120 },
        ],
        learnings: [
            "Büyük ölçekli panoramik görsellerde progressive loading kritik öneme sahip.",
            "Kullanıcıların en çok sosyal alanlarda vakit geçirdiği tespit edildi.",
            "Web tabanlı erişim, mobil uygulama indirme engelini ortadan kaldırdı.",
        ],
        testimonial: {
            quote:
                "Kampüsümüzü dijital dünyaya taşırken madloca'nın vizyonu bize ışık tuttu. Klu360, tanıtım stratejimizin en güçlü parçası haline geldi.",
            author: "Dr. Selami Akkuş",
            role: "Rektörlük Danışmanı, KLU",
        },
    },
    {
        slug: "wallst-consulting",
        client: "Wallst Consulting",
        title: "Wallst Consulting — Dijital Vize & Göçmenlik Platformu",
        tags: ["Web", "Fintech", "Legal"],
        outcome: "Vize ve göçmenlik süreçlerinde %100 dijitalleşme",
        gradient: "from-indigo-500/20 to-cyan-500/20",
        overview:
            "Wall Street Consulting şirketi için sıfırdan geliştirilen bu platform, karmaşık vize ve göçmenlik süreçlerini tamamen dijital ortama taşıyarak hem danışmanlar hem de başvuru sahipleri için süreci şeffaflaştırır.",
        challenge:
            "Kağıt üzerinde yürüyen, takibi zor ve manuel hata yapmaya müsait olan vize başvuru süreçlerinin dijital bir sisteme ihtiyaç duyması.",
        approach:
            "Kullanıcı odaklı bir başvuru paneli, otomatik belge doğrulama ve gerçek zamanlı takip sistemi inşa edildi. Veri güvenliği en üst düzeyde tutularak, hassas kişisel bilgilerin korunması sağlandı.",
        deliverables: [
            "Müşteri Başvuru Portalı",
            "Danışman Yönetim Paneli",
            "Otomatik Belge Takibi",
            "Ödeme Sistemi Entegrasyonu",
            "Hukuki Form Üretici",
            "Bildirim Merkezi",
        ],
        results: [
            { metric: "İşlem Hızı", value: "+65%", change: "Hız" },
            { metric: "Hata Oranı", value: "-90%", change: "Düşüş" },
            { metric: "Evrak Tasarrufu", value: "20K+", change: "Yıllık" },
            { metric: "Müşteri Memnuniyeti", value: "9.8/10", change: "Skor" },
        ],
        chartData: [
            { name: "Q1", value: 1250 },
            { name: "Q2", value: 3800 },
            { name: "Q3", value: 5200 },
            { name: "Q4", value: 7100 },
        ],
        learnings: [
            "Hukuki süreçlerde adım adım (stepper) form yapısı kullanıcı stresini azaltıyor.",
            "Anlık bildirimler, eksik evrak tamamlama süresini 3 kat hızlandırdı.",
            "Otomatik form doldurma özelliği, operasyon maliyetlerini düşürdü.",
        ],
        testimonial: {
            quote:
                "Wallst Consulting web platformu ile iş yükümüzü minimize ettik. Artık müşterilerimize çok daha kaliteli ve hızlı hizmet verebiliyoruz.",
            author: "Mustafa Arda",
            role: "CEO, Wallst Consulting",
        },
    },
    {
        slug: "inalsoft-project-management",
        client: "Inalsoft",
        title: "Inalsoft — Modern SaaS Proje Yönetim Sistemi",
        tags: ["Open Source", "PHP", "SaaS"],
        outcome: "PHP tabanlı, modern arayüzlü proje yönetim yazılımı",
        gradient: "from-blue-500/20 to-teal-500/20",
        overview:
            "Inalsoft, ekiplerin projelerini, görevlerini ve toplantılarını tek bir merkezden yönetmesini sağlayan modern bir SaaS platformudur. PHP tabanlı güçlü altyapısı ve kullanıcı odaklı arayüzü ile öne çıkar.",
        challenge:
            "Mevcut proje yönetim araçlarının karmaşıklığı veya yüksek maliyetleri nedeniyle, daha yalın ve etkili bir sisteme ihtiyaç duyulması.",
        approach:
            "Clean Architecture prensipleriyle PHP tabanlı bir çekirdek oluşturuldu. Kanban panoları, takvim entegrasyonu ve kapsamlı raporlama özellikleri modern bir UI/UX ile paketlendi.",
        deliverables: [
            "SaaS Mimarisi Geliştirme",
            "Modern Arayüz Tasarımı",
            "Kanban Görev Yönetimi",
            "Takvim ve Toplantı Modülü",
            "Kapsamlı Raporlama Araçları",
            "Rol Bazlı Yetkilendirme",
        ],
        results: [
            { metric: "Aktif Kullanıcı", value: "10K+", change: "Kullanıcı" },
            { metric: "Görev Tamamlama", value: "+30%", change: "Hız" },
            { metric: "Server Uptime", value: "%99.9", change: "İstikrar" },
            { metric: "API Yanıt Süresi", value: "120ms", change: "Hız" },
        ],
        chartData: [
            { name: "Alpha", value: 200 },
            { name: "Beta", value: 850 },
            { name: "Lansman", value: 3400 },
            { name: "Büyüme", value: 7800 },
            { name: "Global", value: 12000 },
        ],
        learnings: [
            "Open source topluluğunun geri bildirimleri, ürünün stabilite kazanmasında kilit rol oynadı.",
            "Hafif ve hızlı API yapısı, mobil uygulama performansını doğrudan artırdı.",
            "Drag-and-drop özellikleri yerine statik seçimlerin daha düşük hata payı olduğu görüldü.",
        ],
        testimonial: {
            quote:
                "Inalsoft, proje yönetimine bakış açımızı değiştirdi. Sadeliği ve hızı sayesinde tüm ekibimiz anında adapte oldu.",
            author: "Cem İnal",
            role: "Teknik Lider, Inalsoft",
        },
    },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
    return caseStudies.find((cs) => cs.slug === slug);
}

export function getAllCaseStudySlugs(): string[] {
    return caseStudies.map((cs) => cs.slug);
}
