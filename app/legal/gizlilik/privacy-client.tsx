"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import Link from "next/link";
import { Shield, Lock, Eye, FileText } from "lucide-react";

export function PrivacyClient() {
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
                                Gizlilik Politikası.
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                                Verilerinizin güvenliği bizim için en öncelikli konudur. madloca olarak
                                şeffaflık ilkemiz gereği verilerinizi nasıl koruduğumuzu açıklıyoruz.
                            </p>
                            <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground/60 font-medium uppercase tracking-widest">
                                <span>Son güncelleme: Ocak 2025</span>
                                <span className="w-1 h-1 rounded-full bg-foreground/20" />
                                <span>Sürüm 1.2</span>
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
                                <section id="giris">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">01.</span> Giriş
                                    </h2>
                                    <p>
                                        madloca (&quot;biz&quot;, &quot;bizim&quot; veya &quot;şirketimiz&quot;) gizliliğinize saygı duyar
                                        ve kişisel verilerinizi korumaya kararlıdır. Bu gizlilik politikası,
                                        web sitemizi ziyaret ettiğinizde veya hizmetlerimizi kullandığınızda
                                        bilgilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu
                                        açıklar.
                                    </p>
                                </section>

                                <section id="veri-sorumlusu" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">02.</span> Veri Sorumlusu
                                    </h2>
                                    <p>
                                        6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) kapsamında,
                                        kişisel verilerinizin veri sorumlusu madloca&apos;dır. Veri sorumlusu
                                        olarak, kişisel verilerinizin işlenmesinden sorumluyuz.
                                    </p>
                                </section>

                                <section id="topladigimiz-bilgiler" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">03.</span> Topladığımız Bilgiler
                                    </h2>
                                    <p>Aşağıdaki türde bilgileri toplayabiliriz:</p>
                                    <ul>
                                        <li>
                                            <strong>İletişim Bilgileri:</strong> İletişim formlarımızı
                                            doldurduğunuzda ad, e-posta adresi, telefon numarası ve şirket adı.
                                        </li>
                                        <li>
                                            <strong>Proje Bilgileri:</strong> Brief formumuz aracılığıyla
                                            gönderilen işiniz ve proje gereksinimleriniz hakkındaki detaylar.
                                        </li>
                                        <li>
                                            <strong>Kullanım Verileri:</strong> Web sitemizi nasıl kullandığınız
                                            hakkında bilgiler, ziyaret edilen sayfalar ve harcanan zaman dahil.
                                        </li>
                                        <li>
                                            <strong>Teknik Veriler:</strong> IP adresi, tarayıcı türü ve cihaz
                                            bilgileri.
                                        </li>
                                    </ul>
                                </section>

                                <section id="isleme-amaçlari" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">04.</span> İşleme Amaçları
                                    </h2>
                                    <p>Kişisel verilerinizi aşağıdaki amaçlarla işliyoruz:</p>
                                    <ul>
                                        <li>Hizmetlerimizi sunmak ve sözleşme yükümlülüklerimizi yerine getirmek</li>
                                        <li>Taleplerinize yanıt vermek ve müşteri desteği sağlamak</li>
                                        <li>Hizmetlerimizi ve kullanıcı deneyimini iyileştirmek</li>
                                        <li>İş geliştirme ve pazarlama faaliyetleri yürütmek (onayınız dahilinde)</li>
                                    </ul>
                                </section>

                                <section id="kvkk-haklari" className="mt-16">
                                    <h2 className="flex items-center gap-3 text-3xl">
                                        <span className="text-primary italic">05.</span> KVKK Haklarınız
                                    </h2>
                                    <p>KVKK&apos;nın 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:</p>
                                    <ul>
                                        <li>Verilerinizin işlenip işlenmediğini öğrenme</li>
                                        <li>Eksik veya yanlış verilerin düzeltilmesini isteme</li>
                                        <li>Verilerin silinmesini veya yok edilmesini talep etme</li>
                                        <li>Kişisel verilerinizin aktarıldığı üçüncü kişileri bilme</li>
                                    </ul>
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
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Hızlı Erişim</h3>
                                    <nav className="flex flex-col gap-4">
                                        <Link href="/legal/cerez" className="flex items-center gap-3 text-sm font-bold hover:text-primary transition-colors group">
                                            <div className="w-10 h-10 rounded-xl bg-background border border-foreground/5 flex items-center justify-center group-hover:border-primary/20">
                                                <Eye className="w-4 h-4" />
                                            </div>
                                            Çerez Politikası
                                        </Link>
                                        <Link href="/legal/kosullar" className="flex items-center gap-3 text-sm font-bold hover:text-primary transition-colors group">
                                            <div className="w-10 h-10 rounded-xl bg-background border border-foreground/5 flex items-center justify-center group-hover:border-primary/20">
                                                <FileText className="w-4 h-4" />
                                            </div>
                                            Kullanım Koşulları
                                        </Link>
                                    </nav>
                                </div>

                                <div className="p-8 rounded-[24px] bg-primary/5 border border-primary/10 space-y-4">
                                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                                        <Lock className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold tracking-tight leading-tight">KVKK Sorularınız</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Veri haklarınızla ilgili her türlü soru için KVKK sorumlumuza ulaşabilirsiniz.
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
