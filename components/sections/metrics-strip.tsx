"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/layout/container";

const metrics = [
    { value: 10, suffix: "+", label: "Sektör Deneyimi" },
    { value: 60, suffix: "+", label: "Başarılı Lansman" },
    { value: 4, suffix: " Hafta", label: "Ortalama İlk Teslim" },
    { value: 7, suffix: " Gün", label: "Düzenli Raporlama" },
];

function Counter({
    value,
    suffix,
    inView,
}: {
    value: number;
    suffix: string;
    inView: boolean;
}) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!inView) return;

        let start = 0;
        const duration = 2000;
        const increment = value / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [inView, value]);

    return (
        <span className="text-white text-4xl md:text-6xl font-extrabold tracking-tighter">
            {count}
            {suffix}
        </span>
    );
}

export function MetricsStrip() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="py-20 bg-[#0B1220] overflow-hidden" ref={ref}>
            <Container>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                            className="text-center group"
                        >
                            <div className="mb-2">
                                <Counter value={metric.value} suffix={metric.suffix} inView={inView} />
                            </div>
                            <p className="text-sm md:text-base font-medium text-white/50 uppercase tracking-[0.2em]">
                                {metric.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
