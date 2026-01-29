"use client";

import { motion } from "framer-motion";
import { Target, Heart, Zap, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/layout/container";
import { CTASection } from "@/components/sections/cta-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const values = [
    {
        icon: Target,
        title: "Radikal Şeffaflık",
        description:
            "Aldığımız her karar veriyle desteklenir ve raporlanır. Performans göstermeyen bir estetik, bizim dünyamızda yer bulamaz.",
    },
    {
        icon: Heart,
        title: "Dijital Zanaatkarlık",
        description:
            "Detaylar bizim için birer takıntı. Tipografiden geçiş animasyonlarına kadar her şeyi bir zanaat eseri olarak ele alıyoruz.",
    },
    {
        icon: Zap,
        title: "Çevik İlerleme",
        description:
            "Kaliteden ödün vermeden, pazarın hızına uyum sağlıyoruz. Büyümeniz bekleyemez, biz de bekletmiyoruz.",
    },
];

const team = [
    {
        name: "Arda Mad",
        role: "Founder & Creative Director",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
    },
    {
        name: "Selin Loca",
        role: "Head of Strategy",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop",
    },
    {
        name: "Can Demir",
        role: "Technical Lead",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop",
    },
];

const capabilities = [
    "Marka Stratejisi",
    "Görsel Kimlik",
    "Web Tasarım",
    "Web Geliştirme",
    "Performans Pazarlama",
    "Sosyal Medya",
    "İçerik Stratejisi",
    "SEO",
    "Yaratıcı Prodüksiyon",
    "Analitik & Raporlama",
];

export function AboutClient() {
    return (
        <>
            {/* Hero */}
            <section className="section-padding overflow-hidden">
                <Container>
                    <div className="max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                                Bizi Tanıyın
                            </span>
                            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
                                Çılgın fikirler. <br />
                                <span className="text-gradient">Yerel zanaat.</span> <br />
                                <span className="text-muted-foreground">Küresel standartlar.</span>
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                                Dijital kaosun içindeki özel alanınız. madloca olarak markaların hikayelerini
                                data ve tasarımla buluşturuyoruz.
                            </p>
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Mission */}
            <section className="pb-24">
                <Container>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="relative p-8 md:p-16 lg:p-20 rounded-[40px] bg-muted/20 border border-foreground/5 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-brand opacity-[0.03] pointer-events-none" />

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8 text-gradient">
                                    Misyonumuz
                                </h2>
                                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                    <p>
                                        Hırslı markaların dijital mükemmellik aracılığıyla büyümesine
                                        yardımcı olmak için varız. Harika pazarlamanın yaratıcılık ve
                                        hesap verebilirliğin bir karışımı olduğuna inanıyoruz — iyi
                                        görünmeli ve çok çalışmalı.
                                    </p>
                                    <p>
                                        Sadece teslimat değil, işlerini anlayan ve başarılarına yatırım
                                        yapan stratejik bir ortak isteyen kurucu, pazarlamacı ve büyüme
                                        ekipleriyle ortaklık kuruyoruz.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center justify-center">
                                <div className="aspect-square w-full max-w-md rounded-3xl bg-background/50 border border-foreground/5 flex items-center justify-center relative group">
                                    <div className="absolute inset-4 rounded-2xl bg-gradient-brand opacity-10 group-hover:opacity-20 transition-opacity" />
                                    <div className="relative z-10 text-center p-8">
                                        <div className="text-5xl font-black mb-2 text-gradient">2026</div>
                                        <div className="text-sm font-bold uppercase tracking-widest">Yolculuk Başladı</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </Container>
            </section>

            {/* Values */}
            <section className="section-padding bg-muted/30">
                <Container>
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Değerlerimiz.</h2>
                        <p className="text-muted-foreground">Karakterimizi belirleyen ve projelerimize yön veren temel taşlarımız.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="h-full rounded-[32px] bg-background border-foreground/5 shadow-card hover:shadow-card-hover transition-all duration-300">
                                    <CardContent className="p-10 text-center">
                                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8">
                                            <value.icon className="w-8 h-8 text-primary" />
                                        </div>
                                        <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {value.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Team */}
            <section className="section-padding">
                <Container>
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-gradient">Ekip.</h2>
                        <p className="text-muted-foreground">Her biri kendi alanında uzman, butik bir yapının parçası.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="text-center rounded-[32px] bg-muted/20 border-foreground/5 overflow-hidden group">
                                    <CardContent className="p-10">
                                        <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500 border-2 border-primary/20">
                                            <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2 tracking-tight">{member.name}</h3>
                                        <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">{member.role}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Capabilities */}
            <section className="section-padding bg-muted/50">
                <Container>
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Yeteneklerimiz.</h2>
                        <p className="text-muted-foreground">Markanızın büyümesi için sunduğumuz entegre çözümler.</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                        {capabilities.map((cap, index) => (
                            <motion.span
                                key={cap}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="px-6 py-3 bg-background rounded-2xl text-sm font-bold border border-foreground/5 hover:border-primary/20 hover:text-primary transition-all cursor-default"
                            >
                                {cap}
                            </motion.span>
                        ))}
                    </div>
                </Container>
            </section>

            <CTASection
                title="Büyük düşünelim."
                subtitle="Sizin için neler yapabileceğimizi görmek için bir görüşme planlayın."
            />
        </>
    );
}
