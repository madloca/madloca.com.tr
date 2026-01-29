"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { CTASection } from "@/components/sections/cta-section";
import { InsightsGrid } from "@/components/insights/insights-grid";

interface BlogClientProps {
    posts: any[];
    categories: string[];
}

export function BlogClient({ posts, categories }: BlogClientProps) {
    return (
        <>
            {/* Hero */}
            <section className="section-padding overflow-hidden">
                <Container>
                    <div className="max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                                İçgörüler & Strateji
                            </span>
                            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
                                <span className="text-gradient">İfşa</span> ediyoruz.
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                                Strateji, tasarım, performans ve aradaki her şey hakkında dürüst düşünceler.
                                Sektör sırlarını ve büyüme yöntemlerini paylaşıyoruz.
                            </p>
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Insights Grid */}
            <section className="pb-24">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <InsightsGrid posts={posts} categories={categories} />
                    </motion.div>
                </Container>
            </section>

            <CTASection
                title="İşletmenize özel içgörüler mi istiyorsunuz?"
                subtitle="Strateji görüşmesi planlayın ve kişiselleştirilmiş öneriler alın."
            />
        </>
    );
}
