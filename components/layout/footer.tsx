import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Wordmark } from "@/components/brand/wordmark";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
    pages: [
        { name: "Ana Sayfa", href: "/" },
        { name: "Hakkımızda", href: "/hakkimizda" },
        { name: "Çalışmalar", href: "/calismalar" },
        { name: "Blog", href: "/blog" },
        { name: "İletişim", href: "/iletisim" },
    ],
    services: [
        { name: "Marka & Kimlik", href: "/hizmetler/marka-kimlik" },
        { name: "Web Ekosistemleri", href: "/hizmetler/web-tasarim" },
        { name: "Performans Pazarlama", href: "/hizmetler/performans-pazarlama" },
        { name: "Sosyal Medya", href: "/hizmetler/sosyal-medya" },
        { name: "SEO & Otorite", href: "/hizmetler/seo-icerik" },
        { name: "Kreatif Prodüksiyon", href: "/hizmetler/yaratici-studyo" },
    ],
    social: [
        { name: "LinkedIn", href: "https://linkedin.com/company/madloca.com.tr" },
        { name: "Twitter", href: "https://twitter.com/madloca_tr" },
        { name: "Instagram", href: "https://instagram.com/madloca.com.tr" },
    ],
    legal: [
        { name: "Gizlilik Politikası", href: "/legal/gizlilik" },
        { name: "Çerez Politikası", href: "/legal/cerez" },
        { name: "Kullanım Koşulları", href: "/legal/kosullar" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-muted/50 border-t" role="contentinfo">
            <Container className="section-padding">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <Link href="/" aria-label="Ana sayfaya git">
                            <Wordmark size="xl" />
                        </Link>
                        <p className="mt-6 text-base text-muted-foreground/80 leading-relaxed max-w-xs font-medium">
                            Dijital dünyadaki varlığınızı birer zanaat eserine dönüştürüyoruz. Strateji, estetik ve verinin kusursuz dengesi.
                        </p>
                    </div>

                    {/* Pages */}
                    <div>
                        <h3 className="font-semibold text-sm mb-4">Sayfalar</h3>
                        <ul className="space-y-3">
                            {footerLinks.pages.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-semibold text-sm mb-4">Hizmetler</h3>
                        <ul className="space-y-3">
                            {footerLinks.services.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="font-semibold text-sm mb-4">Sosyal</h3>
                        <ul className="space-y-3">
                            {footerLinks.social.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold text-sm mb-4">Yasal</h3>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <Separator className="my-8" />

                <div className="flex flex-col sm:flex-row justify-between items-center gap-6 text-sm font-bold tracking-tight text-muted-foreground/60 uppercase">
                    <p>© {new Date().getFullYear()} madloca. Dijital sanat ve strateji laboratuvarı.</p>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Küresel vizyon, lokal hassasiyet.
                    </div>
                </div>
            </Container>
        </footer>
    );
}
