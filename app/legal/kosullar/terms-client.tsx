"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import Link from "next/link";
import { FileText, Shield, Eye, Scale } from "lucide-react";

export function TermsClient() {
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
                                Kullanım Koşulları.
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                                Hizmetlerimizi kullanırken karşılıklı sorumluluklarımızı ve yasal
                                çerçeveyi şeffaf bir şekilde sunuyoruz.
                            </p>
                            <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground/60 font-medium uppercase tracking-widest">
                                <span>Son güncelleme: Ocak 2025</span>
                                <span className="w-1 h-1 rounded-full bg-foreground/20" />
                                <span>Hizmet Standartları</span>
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
                                <section id="kabul">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">01.</span> Koşulların Kabulü
                                    </h2>
                                    <p>
                                        madloca&apos;nın web sitesine erişerek veya hizmetlerini kullanarak, bu
                                        Kullanım Koşulları&apos;na bağlı olmayı kabul etmiş olursunuz. Bu
                                        koşulları kabul etmiyorsanız, lütfen hizmetlerimizi kullanmayınız.
                                    </p>
                                </section>

                                <section id="hizmetler" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">02.</span> Hizmetler
                                    </h2>
                                    <p>
                                        madloca dijital pazarlama, marka, web tasarım ve ilgili hizmetler
                                        sunar. Belirli hizmetler, teslim edilecekler, zaman çizelgeleri ve
                                        fiyatlandırma bireysel proje tekliflerinde ve sözleşmelerde
                                        belirtilecektir.
                                    </p>
                                </section>

                                <section id="sorumluluklar" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">03.</span> Müşteri Sorumlulukları
                                    </h2>
                                    <ul>
                                        <li>Doğru ve eksiksiz bilgi sağlamak</li>
                                        <li>Zamanında geri bildirim ve onaylar vermek</li>
                                        <li>Sağladığınız materyallerin hak sahibi olmak</li>
                                        <li>Faturaları kararlaştırılan şartlara göre ödemek</li>
                                    </ul>
                                </section>

                                <section id="mulkiyet" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">04.</span> Fikri Mülkiyet
                                    </h2>
                                    <p>
                                        Tam ödeme yapıldığında, müşteriler proje sözleşmesinde belirtildiği
                                        şekilde nihai teslim edileceklerin mülkiyetini alır. madloca, aksi
                                        kararlaştırılmadıkça çalışmayı portföyünde sergileme hakkını saklı
                                        tutar.
                                    </p>
                                </section>

                                <section id="hukuk" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">05.</span> Uygulanacak Hukuk
                                    </h2>
                                    <p>
                                        Bu koşullar Türkiye Cumhuriyeti yasalarına tabidir. Herhangi bir
                                        uyuşmazlık İstanbul mahkemelerinde çözülecektir.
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
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Bağlantılar</h3>
                                    <nav className="flex flex-col gap-4">
                                        <Link href="/legal/gizlilik" className="flex items-center gap-3 text-sm font-bold hover:text-primary transition-colors group">
                                            <div className="w-10 h-10 rounded-xl bg-background border border-foreground/5 flex items-center justify-center group-hover:border-primary/20">
                                                <Shield className="w-4 h-4" />
                                            </div>
                                            Gizlilik Politikası
                                        </Link>
                                        <Link href="/legal/cerez" className="flex items-center gap-3 text-sm font-bold hover:text-primary transition-colors group">
                                            <div className="w-10 h-10 rounded-xl bg-background border border-foreground/5 flex items-center justify-center group-hover:border-primary/20">
                                                <Eye className="w-4 h-4" />
                                            </div>
                                            Çerez Politikası
                                        </Link>
                                    </nav>
                                </div>

                                <div className="p-8 rounded-[24px] bg-primary/5 border border-primary/10 space-y-4">
                                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                                        <Scale className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold tracking-tight leading-tight">Yasal Danışmanlık</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Koşullar hakkında detaylı bilgi için hukuk birimimize ulaşabilirsiniz.
                                    </p>
                                    <a
                                        href="mailto:iletisim@madloca.com.tr"
                                        className="inline-block text-sm font-bold text-primary hover:underline"
                                    >
                                        iletisim@madloca.com.tr
                                    </a>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
