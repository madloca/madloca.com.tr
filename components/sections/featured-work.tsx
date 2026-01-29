"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

const caseStudies = [
    {
        title: "Klu360",
        outcome: "360° interaktif panoromik kampüs turu deneyimi.",
        tags: ["Open Source", "Web"],
        gradient: "from-purple-500/20 to-blue-500/20",
        slug: "klu360",
    },
    {
        title: "Wallst Consulting",
        outcome: "Dijital vize ve göçmenlik süreçleri yönetim platformu.",
        tags: ["Web", "Legal"],
        gradient: "from-indigo-500/20 to-cyan-500/20",
        slug: "wallst-consulting",
    },
    {
        title: "Inalsoft",
        outcome: "PHP tabanlı modern ve kapsamlı proje yönetim sistemi.",
        tags: ["SaaS", "Open Source"],
        gradient: "from-blue-500/20 to-teal-500/20",
        slug: "inalsoft-project-management",
    },
];

export function FeaturedWork() {
    return (
        <section className="section-padding">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16"
                >
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                            Öne çıkan projeler.
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Gerçek markalar için ürettiğimiz sonuç odaklı çözümler.
                        </p>
                    </div>
                    <Button asChild variant="secondary-outline" size="lg" className="self-start md:self-auto">
                        <Link href="/calismalar">
                            Tüm çalışmaları gör
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </Button>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {caseStudies.map((study, index) => (
                        <motion.div
                            key={study.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Link href={`/calismalar/${study.slug}`}>
                                <Card className="h-full group card-hover cursor-pointer rounded-[24px] overflow-hidden border-foreground/5 bg-background shadow-card hover:shadow-card-hover transition-all duration-300">
                                    <div
                                        className={`aspect-[4/3] bg-gradient-to-br ${study.gradient} relative overflow-hidden`}
                                    >
                                        <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center font-bold text-foreground">
                                            Çalışmayı Görüntüle
                                        </div>
                                        <div className="absolute top-4 left-4 flex gap-2">
                                            {study.tags.map((tag) => (
                                                <Badge key={tag} variant="secondary" className="bg-white/90 dark:bg-black/90 text-[10px] font-bold uppercase tracking-wider">
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <CardContent className="p-8">
                                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                            {study.title}
                                        </h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {study.outcome}
                                        </p>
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
