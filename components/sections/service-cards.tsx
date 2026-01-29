"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Palette, Globe, TrendingUp, Users, Search, Film } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/layout/container";

const services = [
    {
        icon: Palette,
        title: "Stratejik Marka & Kimlik Tasarımı",
        description: "Sadece bir logo değil, markanızın ruhunu ve pazar konumunu tanımlayan bütünüyle entegre bir görsel dil inşa ediyoruz. Hikayenizi, hedef kitlenizin zihninde silinmez bir iz bırakacak şekilde somutlaştırıyoruz.",
        deliverables: ["Marka Arketip Analizi", "Görsel Stil Rehberi", "Bütünleşik İletişim Tonu"],
        slug: "marka-kimlik",
    },
    {
        icon: Globe,
        title: "Yüksek Performanslı Web Ekosistemleri",
        description: "Next.js ve modern teknolojilerle, hızın ve estetiğin doruk noktasında web deneyimleri geliştiriyoruz. Kullanıcı yolculuğunu (UX) veriyle optimize ederek, ziyaretçilerinizi sadık müşterilere dönüştüren arayüzler tasarlıyoruz.",
        deliverables: ["Headless CMS Entegrasyonu", "A/B Test Odaklı Tasarım", "SEO Mimari Yapılandırması"],
        slug: "web-tasarim",
    },
    {
        icon: TrendingUp,
        title: "ROI Odaklı Performans Pazarlaması",
        description: "Bütçenizi değil, kârınızı artırıyoruz. Google ve Meta ekosistemlerinde derinlemesine veri analitiği ve kreatif optimizasyon kullanarak, markanızın ölçeklenebilir bir büyüme motoruna sahip olmasını sağlıyoruz.",
        deliverables: ["Dönüşüm Optimizasyonu (CRO)", "Hassas Hedefleme Stratejisi", "Şeffaf Veri Raporlaması"],
        slug: "performans-pazarlama",
    },
    {
        icon: Users,
        title: "Algoritma Dostu Sosyal Medya Mühendisliği",
        description: "Sosyal medyayı sadece bir vitrin değil, topluluk inşası ve etkileşim merkezi olarak konumlandırıyoruz. Viral potansiyeli yüksek, estetik değeri üst düzey ve stratejik içerik planlarıyla görünürlüğünüzü maksimize ediyoruz.",
        deliverables: ["Yaratıcı İçerik Prodüksiyonu", "Etkileşim Analitiği", "Kriz & İtibar Yönetimi"],
        slug: "sosyal-medya",
    },
    {
        icon: Search,
        title: "Teknik SEO & İçerik Otoritesi",
        description: "Arama motorlarında sadece üst sıralarda yer almayı değil, sektörünüzde bir bilgi otoritesi olmayı hedefliyoruz. Teknik altyapıdan semantik içerik stratejisine kadar markanızı dijital dünyada kalıcı bir zirveye taşıyoruz.",
        deliverables: ["Semantik İçerik Planlama", "Backlink & Otorite İnşası", "Teknik Denetim & Hız"],
        slug: "seo-icerik",
    },
    {
        icon: Film,
        title: "Kreatif Prodüksiyon & Multimedya",
        description: "Motion graphics'ten sinematik sosyal medya reklamlarına kadar, dikkati milisaniyeler içinde yakalayan görsel hikayeler üretiyoruz. Markanızın mesajını en etkileyici ve modern formatlarda hayata geçiriyoruz.",
        deliverables: ["Motion Graphics & Animasyon", "Kreatif Video Reklam", "3D Görselleştirme"],
        slug: "yaratici-studyo",
    },
];

export function ServiceCards() {
    return (
        <section className="section-padding bg-muted/30">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        İşinizi büyütecek çözümler.
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Markanızın ihtiyacı olan tüm dijital kasları tek bir çatı altında topladık.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Link href={`/hizmetler/${service.slug}`}>
                                <Card className="group h-full rounded-[32px] overflow-hidden border-foreground/5 bg-background shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2">
                                    <CardHeader className="p-10 pb-4">
                                        <div
                                            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 shadow-xl group-hover:shadow-primary/20"
                                            style={{ background: "var(--gradient-brand)" }}
                                        >
                                            <service.icon className="w-8 h-8 text-white" />
                                        </div>
                                        <CardTitle className="text-3xl font-extrabold tracking-tighter mb-4 group-hover:text-primary transition-colors leading-tight">
                                            {service.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="px-10 pb-10">
                                        <p className="text-muted-foreground leading-relaxed transition-colors group-hover:text-foreground/80 mb-8 text-lg">
                                            {service.description}
                                        </p>
                                        <ul className="space-y-3 mb-8">
                                            {service.deliverables.map((item) => (
                                                <li key={item} className="flex items-center gap-3 text-sm font-bold text-foreground/60 group-hover:text-foreground/90 transition-colors uppercase tracking-widest">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-brand" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="flex items-center text-sm font-bold tracking-widest uppercase text-foreground/40 group-hover:text-primary transition-colors">
                                            Hizmeti İncele
                                            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
