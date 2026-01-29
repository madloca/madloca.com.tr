"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { CTASection } from "@/components/sections/cta-section";
import { ServiceCards } from "@/components/sections/service-cards";

export function ServicesClient() {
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
                                Neler Yapıyoruz?
                            </span>
                            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
                                Hizmetler. <br />
                                <span className="text-gradient">Büyüme motorunuz.</span>
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                                Strateji, tasarım ve performans pazarlamayı tek bir çatı altında birleştiriyoruz.
                                Markanızın her aşamasında ihtiyacınız olan dijital altyapıyı inşa ediyoruz.
                            </p>
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Services Grid */}
            <section className="pb-24">
                <Container>
                    <ServiceCards />
                </Container>
            </section>

            <CTASection
                title="Sizin için doğru strateji nedir?"
                subtitle="Ücretsiz bir ön görüşme yapalım ve yol haritanızı çizelim."
            />
        </>
    );
}
