"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

const packages = [
    {
        name: "Proje Bazlı",
        description: "Marka, web sitesi, kampanyalar",
        features: [
            "Sabit kapsam ve zaman çizelgesi",
            "Özel proje ekibi",
            "Net teslimatlar",
            "Lansman sonrası destek",
        ],
        cta: "Teklif talep et",
    },
    {
        name: "Aylık Retainer",
        description: "Büyüme + içerik + optimizasyon",
        features: [
            "Esnek aylık saatler",
            "Sürekli optimizasyon",
            "Haftalık raporlama",
            "Öncelikli destek",
        ],
        featured: true,
        cta: "Teklif talep et",
    },
    {
        name: "Hızlı Başlangıç",
        description: "Landing + izleme + ilk reklamlar",
        features: [
            "2 haftalık teslimat",
            "Landing page tasarımı",
            "Analytics kurulumu",
            "İlk reklam kampanyası",
        ],
        cta: "Teklif talep et",
    },
];

export function Packages() {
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
                        Size uygun çalışma modeli.
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        İster proje bazlı, ister aylık destek; büyüme hedeflerinize en uygun yolu seçin.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={pkg.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card
                                className={`h-full rounded-[24px] overflow-hidden border-foreground/5 bg-background shadow-card hover:shadow-card-hover transition-all duration-300 relative ${pkg.featured ? "ring-2 ring-primary/20" : ""
                                    }`}
                            >
                                {pkg.featured && (
                                    <div
                                        className="absolute top-0 right-0 px-6 py-2 rounded-bl-2xl text-[10px] uppercase font-bold tracking-widest text-white shadow-lg"
                                        style={{ background: "var(--gradient-brand)" }}
                                    >
                                        En Popüler
                                    </div>
                                )}
                                <CardHeader className="p-8">
                                    <CardTitle className="text-2xl font-bold tracking-tight mb-2">{pkg.name}</CardTitle>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {pkg.description}
                                    </p>
                                </CardHeader>
                                <CardContent className="px-8 pb-8">
                                    <ul className="space-y-4 mb-10">
                                        {pkg.features.map((feature) => (
                                            <li
                                                key={feature}
                                                className="flex items-start gap-3 text-sm font-medium text-muted-foreground"
                                            >
                                                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                                    <Check className="w-3 h-3 text-primary" />
                                                </div>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button
                                        asChild
                                        size="lg"
                                        className="w-full"
                                        variant={pkg.featured ? "primary-gradient" : "secondary-outline"}
                                    >
                                        <Link href="/brief">
                                            {pkg.cta}
                                            <ArrowRight className="w-4 h-4 ml-2" />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
