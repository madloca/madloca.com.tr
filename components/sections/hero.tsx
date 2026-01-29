"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { GradientText } from "@/components/brand/gradient-text";

const trustItems = ["Strateji", "Tasarım", "Performans", "Raporlama"];

export function Hero() {
    return (
        <section className="relative overflow-hidden py-20 md:py-32 lg:py-40">
            {/* Premium background pattern */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div
                    className="absolute inset-0 opacity-[0.35] dark:opacity-[0.15] bg-repeat pointer-events-none select-none"
                    style={{
                        backgroundImage: "url('/pattern.png')",
                        backgroundSize: "400px"
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background/5 via-background/40 to-background" />
            </div>

            <Container>
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[1.05] mb-8">
                            Dijital kaosun içindeki <br className="hidden md:block" />
                            <GradientText className="inline-block px-1">stratejik zanaat.</GradientText>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                        className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                    >
                        madloca; marka stratejisi, estetik mimari ve veri odaklı performans pazarlamasını harmanlayarak dijital varlığınızı net ve ölçeklenebilir bir otoriteye dönüştürür.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Button
                            asChild
                            variant="primary-gradient"
                            size="lg"
                            className="w-full sm:w-auto min-w-[180px]"
                        >
                            <Link href="/brief">
                                Teklif Al
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            variant="secondary-outline"
                            size="lg"
                            className="w-full sm:w-auto min-w-[180px]"
                        >
                            <Link href="/calismalar">
                                Çalışmaları Gör
                            </Link>
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-16 md:mt-24 flex items-center justify-center gap-4 md:gap-8 flex-wrap"
                    >
                        {trustItems.map((item, index) => (
                            <div key={item} className="flex items-center gap-3 md:gap-4">
                                <span className="text-sm font-semibold tracking-wider uppercase text-muted-foreground/60">
                                    {item}
                                </span>
                                {index < trustItems.length - 1 && (
                                    <div className="w-1.5 h-1.5 rounded-full bg-foreground/5" />
                                )}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
