"use client";

import { motion } from "framer-motion";
import { Search, Target, Hammer, LineChart } from "lucide-react";
import { Container } from "@/components/layout/container";

const steps = [
    {
        icon: Search,
        title: "Keşif",
        description: "İhtiyaçlarınızı anlıyor, pazar ve rakip verilerini analiz ediyoruz.",
    },
    {
        icon: Target,
        title: "Strateji",
        description: "Markanızın büyüme yol haritasını ve kilit mesajlarını belirliyoruz.",
    },
    {
        icon: Hammer,
        title: "Üretim",
        description: "Yüksek standartlarda tasarım ve geliştirme süreçlerini tamamlıyoruz.",
    },
    {
        icon: LineChart,
        title: "Optimizasyon",
        description: "Verileri okuyor, performansı artırmak için sürekli iyileştiriyoruz.",
    },
];

export function Process() {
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
                        Karmaşadan sonuca 4 adım.
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Şeffaf, ölçülebilir ve hız odaklı çalışma disiplinimizle tanışın.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative">
                    {/* Horizontal Connector Line for Desktop */}
                    <div className="hidden lg:block absolute top-12 left-0 w-full h-px bg-foreground/5 -z-0" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center relative z-10"
                        >
                            <div className="inline-flex items-center justify-center w-24 h-24 rounded-[32px] bg-background border-4 border-muted/50 mb-6 relative shadow-sm group hover:border-primary/20 transition-all duration-300">
                                <step.icon className="w-10 h-10 text-foreground group-hover:scale-110 transition-transform" />
                                <div
                                    className="absolute -top-3 -right-3 w-10 h-10 rounded-full flex items-center justify-center text-sm font-extrabold text-white shadow-lg"
                                    style={{ background: "var(--gradient-brand)" }}
                                >
                                    0{index + 1}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-3 tracking-tight">{step.title}</h3>
                            <p className="text-muted-foreground leading-relaxed px-4">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
