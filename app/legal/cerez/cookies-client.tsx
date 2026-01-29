"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import Link from "next/link";
import { Cookie, Eye, Shield, Lock } from "lucide-react";

export function CookiesClient() {
    return (
        <>
            <section className="section-padding pb-12">
                <Container>
                    <div className="max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-8">
                                Çerez Politikası.
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                                Web sitemizde en iyi deneyimi sunmak için çerezleri nasıl kullandığımızı
                                ve tercihleriniz üzerindeki kontrolünüzü açıklıyoruz.
                            </p>
                            <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground/60 font-medium uppercase tracking-widest">
                                <span>Son güncelleme: Ocak 2025</span>
                                <span className="w-1 h-1 rounded-full bg-foreground/20" />
                                <span>Şeffaflık Modu</span>
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>

            <section className="pb-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-8 space-y-16">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="prose prose-lg dark:prose-invert prose-headings:font-extrabold prose-headings:tracking-tight max-w-none"
                            >
                                <section id="cerez-nedir">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">01.</span> Çerez Nedir?
                                    </h2>
                                    <p>
                                        Çerezler, bir web sitesini ziyaret ettiğinizde cihazınıza yerleştirilen
                                        küçük metin dosyalarıdır. Web sitelerinin daha verimli çalışmasına
                                        yardımcı olur ve web sitesi sahiplerine bilgi sağlar.
                                    </p>
                                </section>

                                <section id="kullanim-amaclari" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">02.</span> Nasıl Kullanıyoruz?
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose mt-8">
                                        <div className="p-6 rounded-2xl bg-muted/20 border border-foreground/5">
                                            <h4 className="font-bold mb-2">Zorunlu Çerezler</h4>
                                            <p className="text-sm text-muted-foreground">Sitenin çalışması için teknik olarak gerekli olan, kapatılamayan çerezler.</p>
                                        </div>
                                        <div className="p-6 rounded-2xl bg-muted/20 border border-foreground/5">
                                            <h4 className="font-bold mb-2">Analiz Çerezleri</h4>
                                            <p className="text-sm text-muted-foreground">Ziyaretçi trafiğini anonim olarak ölçmemize yarayan çerezler.</p>
                                        </div>
                                        <div className="p-6 rounded-2xl bg-muted/20 border border-foreground/5">
                                            <h4 className="font-bold mb-2">Tercih Çerezleri</h4>
                                            <p className="text-sm text-muted-foreground">Dil ve tema gibi kişisel ayarlarınızı hatırlayan çerezler.</p>
                                        </div>
                                        <div className="p-6 rounded-2xl bg-muted/20 border border-foreground/5">
                                            <h4 className="font-bold mb-2">Pazarlama Çerezleri</h4>
                                            <p className="text-sm text-muted-foreground">İlgi alanlarınıza göre reklam göstermemizi sağlayan çerezler.</p>
                                        </div>
                                    </div>
                                </section>

                                <section id="yonetim" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">03.</span> Çerez Yönetimi
                                    </h2>
                                    <p>
                                        Çerezleri tarayıcı ayarlarınız üzerinden her zaman kontrol edebilirsiniz.
                                        Ancak bazı çerezlerin devre dışı bırakılması, sitemizdeki deneyiminizi
                                        kısıtlayabilir.
                                    </p>
                                </section>
                            </motion.div>
                        </div>

                        <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="space-y-6"
                            >
                                <div className="p-8 rounded-[24px] bg-muted/20 border border-foreground/5 space-y-6">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Diğer Sayfalar</h3>
                                    <nav className="flex flex-col gap-4">
                                        <Link href="/legal/gizlilik" className="flex items-center gap-3 text-sm font-bold hover:text-primary transition-colors group">
                                            <div className="w-10 h-10 rounded-xl bg-background border border-foreground/5 flex items-center justify-center group-hover:border-primary/20">
                                                <Shield className="w-4 h-4" />
                                            </div>
                                            Gizlilik Politikası
                                        </Link>
                                        <Link href="/legal/kosullar" className="flex items-center gap-3 text-sm font-bold hover:text-primary transition-colors group">
                                            <div className="w-10 h-10 rounded-xl bg-background border border-foreground/5 flex items-center justify-center group-hover:border-primary/20">
                                                <Lock className="w-4 h-4" />
                                            </div>
                                            Kullanım Koşulları
                                        </Link>
                                    </nav>
                                </div>

                                <div className="p-8 rounded-[24px] bg-primary/5 border border-primary/10 space-y-4">
                                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                                        <Cookie className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold tracking-tight leading-tight">Çerez Ayarlarınız</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Tarayıcı ayarlarınızı kullanarak tüm çerezleri silebilir veya engelleyebilirsiniz.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
