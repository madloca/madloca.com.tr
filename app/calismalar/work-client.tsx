"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { CTASection } from "@/components/sections/cta-section";
import { WorkGrid } from "@/components/work/work-grid";

interface WorkClientProps {
    items: any[];
}

export function WorkClient({ items }: WorkClientProps) {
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
                                Öne Çıkan Çalışmalar
                            </span>
                            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
                                Çalışmalar. <br />
                                <span className="text-muted-foreground">Sınırları zorluyoruz.</span>
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                                Markaların hikayelerini sonuçlarla harmanlıyoruz.
                                Strateji ve tasarımın kesiştiği noktada ürettiğimiz vaka çalışmalarını inceleyin.
                            </p>
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Work Grid */}
            <section className="pb-24">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <WorkGrid items={items} />
                    </motion.div>
                </Container>
            </section>

            <CTASection
                title="Sıradaki başarı hikayesi sizinki olsun."
                subtitle="Birlikte sergilemeye değer bir şey yaratalım."
            />
        </>
    );
}
