"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";

const brands = [
    "Wall Street Consulting LLC.",
    "Yetkin Holding",
    "Pepino Woman",
    "Twin Design",
];

export function LogoCloud() {
    return (
        <section className="py-12 border-y border-foreground/5 bg-background overflow-hidden">
            <Container>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="flex flex-col items-center"
                >
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground/50 mb-10">
                        Bize Güvenen Markalar
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                        {brands.map((brand, index) => (
                            <motion.div
                                key={brand}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-xl md:text-2xl font-black tracking-tighter text-foreground/80"
                            >
                                {brand}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </Container>
        </section>
    );
}
