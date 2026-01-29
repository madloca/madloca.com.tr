"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/layout/container";

const testimonials = [
    {
        quote: "Madloca ile çalışmaya başladığımız an, dijital vizyonumuzun sınırları genişledi. Sadece bir ajans değil, markamızın büyüme hücrelerini yöneten gerçek bir teknoloji ortağı gibi davranıyorlar. Tasarım estetiği ile veri odaklılığı bu kadar kusursuz birleştiren başka bir ekip görmedim.",
        author: "Cem Berkant",
        role: "Chief Marketing Officer",
        company: "Vesta Global",
    },
    {
        quote: "Web sitemizin yenilenme sürecinde, teknik mükemmeliyet ve kreatif cesaretin nasıl el ele yürüdüğüne şahit olduk. Madloca'nın geliştirdiği yeni arayüz, kullanıcı etkileşim oranlarımızı sadece iki ay içinde %80 artırdı. Sonuç odaklı yaklaşımları büyüleyici.",
        author: "Ayşe Derin",
        role: "Founder & Creative Director",
        company: "Luxe Atelier",
    },
    {
        quote: "Performans pazarlamasında 'şeffaflık' kelimesinin gerçek karşılığını Madloca ile bulduk. Karmaşık veri setlerini anlamlı stratejilere dönüştürüyor ve bütçemizi sanki kendi paralarıymış gibi titizlikle yönetiyorlar. Reklam harcamalarımızın geri dönüş oranı (ROAS) rekor seviyede.",
        author: "Kerim Şahin",
        role: "Head of Growth",
        company: "NeoFintech",
    },
];

export function Testimonials() {
    return (
        <section className="section-padding">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Müşterilerimiz ne diyor.
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="h-full rounded-[24px] border-foreground/5 bg-background shadow-card hover:shadow-card-hover transition-all duration-300">
                                <CardContent className="p-8">
                                    <Quote className="w-10 h-10 text-primary/20 mb-6" />
                                    <blockquote className="text-lg font-medium leading-relaxed mb-8 italic">
                                        &ldquo;{testimonial.quote}&rdquo;
                                    </blockquote>
                                    <div className="flex items-center gap-4 border-t border-foreground/5 pt-6">
                                        <div
                                            className="w-12 h-12 rounded-full flex items-center justify-center text-white text-base font-bold shrink-0"
                                            style={{ background: "var(--gradient-brand)" }}
                                        >
                                            {testimonial.author[0]}
                                        </div>
                                        <div>
                                            <p className="font-bold text-foreground leading-none mb-1">{testimonial.author}</p>
                                            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">
                                                {testimonial.role} @ {testimonial.company}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
