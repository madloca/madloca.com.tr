"use client";

import { motion } from "framer-motion";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/layout/container";

const faqs = [
    {
        question: "Madloca ile çalışma süreci nasıl başlıyor?",
        answer:
            "Sözleşme ve ön ödeme aşamalarının ardından, markanızın dinamiklerini anlamak için kapsamlı bir keşif (discovery) seansı düzenliyoruz. Genellikle 1-2 hafta içinde ilk stratejik adımları atmış oluyoruz. Vizyonunuzu dijital bir zanaat eserine dönüştürmek için acele etmiyor, her detayı titizlikle planlıyoruz.",
    },
    {
        question: "Aylık stratejik ortaklık (retainer) modeliniz neleri kapsıyor?",
        answer:
            "Sadece teknik destek değil, markanızın dijital büyüme hücrelerini yönetiyoruz. Esnek çalışma saatleri, haftalık şeffaf raporlama, sürekli A/B testleri, SEO optimizasyonu ve öncelikli kreatif destek bu modelimizin temelini oluşturuyor. Bizimle çalışmak, kendi dijital departmanınıza sahip olmak gibidir.",
    },
    {
        question: "Bir proje için müşteriden beklentileriniz nelerdir?",
        answer:
            "Sizi dinlemeyi seviyoruz. Başarı için açık bir iletişim, detaylı bir brief ve markanızın geleceğine dair tutkunuz bizim için en büyük girdidir. Teknik tarafta ise platform erişimleri ve mevcut marka varlıklarınız başlangıç için yeterlidir.",
    },
    {
        question: "Veri ve raporlama şeffaflığını nasıl sağlıyorsunuz?",
        answer:
            "Karmaşık tablolar yerine anlamlı içgörüler sunuyoruz. Haftalık olarak ROI (Yatırım Getirisi), dönüşüm oranları ve kullanıcı davranışlarını içeren sade ama derinlemesine raporlar paylaşıyoruz. Her kuruşun nereye harcandığını ve ne getirdiğini bilmek en doğal hakkınız.",
    },
    {
        question: "Mevcut yazılım veya pazarlama ekibimizle entegre çalışabilir misiniz?",
        answer:
            "Kesinlikle. Madloca, bir 'eklenti' (plug-in) gibi çalışacak şekilde tasarlanmıştır. Dahili ekiplerinizin süreçlerini bozmadan, onlara stratejik ve teknik bir kaldıraç etkisi sağlıyoruz. Slack veya tercih ettiğiniz diğer iletişim araçları üzerinden senkronize oluyoruz.",
    },
    {
        question: "Lansman sonrası destek ve bakım süreciniz nasıl işliyor?",
        answer:
            "Lansman bizim için sadece bir başlangıç. Teslimat sonrası belirli bir süre boyunca sistemlerin stabilitesini izliyor ve gerekli ince ayarları yapıyoruz. Uzun vadeli başarınız için ise web ekosisteminizi güncel, güvenli ve performanslı tutacak bakım paketlerimiz mevcuttur.",
    },
];

export function FAQ() {
    return (
        <section className="section-padding">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        SSS.
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Merak edilenler ve çalışma disiplinimiz hakkında detaylar.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto"
                >
                    <Accordion type="single" collapsible className="w-full space-y-4">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`} className="border border-foreground/5 rounded-[16px] px-6 bg-muted/20">
                                <AccordionTrigger className="text-left hover:no-underline py-6">
                                    <span className="text-lg font-bold tracking-tight">{faq.question}</span>
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>
            </Container>
        </section>
    );
}
