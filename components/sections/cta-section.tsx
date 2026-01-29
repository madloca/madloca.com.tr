"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

interface CTASectionProps {
    title?: string;
    subtitle?: string;
    primaryCta?: {
        text: string;
        href: string;
    };
    secondaryCta?: {
        text: string;
        href: string;
    };
}

export function CTASection({
    title = "Bir sonraki büyüme hedefinizi birlikte kurgulayalım.",
    subtitle = "Vizyonunuzu paylaşın; 24 saat içinde stratejik bir yol haritasıyla dönüş yapalım.",
    primaryCta = { text: "Teklif Al", href: "/brief" },
    secondaryCta = { text: "Görüşme Planla", href: "/iletisim" },
}: CTASectionProps) {
    return (
        <section className="section-padding">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative overflow-hidden rounded-[40px] bg-muted/50 border border-foreground/5 p-8 md:p-16 lg:p-24 text-center"
                >
                    {/* Background visual detail */}
                    <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] dark:opacity-[0.07] pointer-events-none"
                        style={{
                            background: "radial-gradient(circle, var(--color-mad) 0%, transparent 70%)",
                        }}
                    />

                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1]">
                            {title}
                        </h2>
                        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            {subtitle}
                        </p>
                        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
                            <Button
                                asChild
                                variant="primary-gradient"
                                size="lg"
                                className="w-full sm:w-auto min-w-[200px]"
                            >
                                <Link href={primaryCta.href}>
                                    {primaryCta.text}
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="secondary-outline"
                                size="lg"
                                className="w-full sm:w-auto min-w-[200px]"
                            >
                                <Link href={secondaryCta.href}>
                                    <Calendar className="w-4 h-4 mr-2" />
                                    {secondaryCta.text}
                                </Link>
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </Container>
        </section>
    );
}
