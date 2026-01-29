import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Wrench, Target, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { CTASection } from "@/components/sections/cta-section";
import { getServiceBySlug, getAllServiceSlugs } from "@/lib/data/services";

interface ServicePageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service) return {};

    return {
        title: service.title,
        description: service.heroSubtitle,
    };
}

export default async function ServicePage({ params }: ServicePageProps) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);

    if (!service) {
        notFound();
    }

    return (
        <>
            {/* Back Link */}
            <section className="pt-8">
                <Container>
                    <Link
                        href="/hizmetler"
                        className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Tüm Hizmetler
                    </Link>
                </Container>
            </section>

            {/* Hero */}
            <section className="section-padding pb-12">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        <div className="lg:col-span-2">
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1]">
                                {service.heroTitle}
                            </h1>
                            <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                                {service.heroSubtitle}
                            </p>
                            <div className="mt-10">
                                <Button
                                    asChild
                                    variant="primary-gradient"
                                    size="lg"
                                    className="min-w-[200px]"
                                >
                                    <Link href="/brief">Teklif Talep Et</Link>
                                </Button>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <Card className="rounded-[24px] border-foreground/5 bg-muted/20 sticky top-24 shadow-sm">
                                <CardContent className="p-8 space-y-8">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center shrink-0 shadow-sm">
                                            <Clock className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">Tipik Süre</p>
                                            <p className="text-base font-bold text-foreground">
                                                {service.sidebar.timeline}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center shrink-0 shadow-sm">
                                            <Wrench className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-2">Teknoloji & Araçlar</p>
                                            <div className="flex flex-wrap gap-2">
                                                {service.sidebar.tools.map((tool) => (
                                                    <Badge key={tool} variant="secondary" className="bg-background text-[10px] font-bold uppercase tracking-wider">
                                                        {tool}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center shrink-0 shadow-sm">
                                            <Target className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-2">En Uygun Segment</p>
                                            <div className="flex flex-wrap gap-2">
                                                {service.sidebar.bestFor.map((item) => (
                                                    <Badge key={item} variant="outline" className="border-foreground/10 text-[10px] font-bold uppercase tracking-wider">
                                                        {item}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Deliverables */}
            <section className="section-padding bg-muted/30">
                <Container>
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                            Neler alırsınız.
                        </h2>
                        <p className="text-lg text-muted-foreground">Proje kapsamında teslim edilecek temel çıktılar.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {service.deliverables.map((deliverable) => (
                            <Card key={deliverable.title} className="rounded-[24px] border-foreground/5 bg-background shadow-card">
                                <CardHeader className="p-8 pb-4">
                                    <CardTitle className="text-xl font-bold tracking-tight">{deliverable.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-8 pt-0">
                                    <ul className="space-y-3">
                                        {deliverable.items.map((item) => (
                                            <li
                                                key={item}
                                                className="text-sm font-medium text-muted-foreground flex items-start gap-3"
                                            >
                                                <div className="w-1.5 h-1.5 rounded-full mt-2 bg-gradient-brand shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Who It's For */}
            <section className="section-padding">
                <Container>
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                            Kimler için.
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {service.whoItsFor.map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-4 p-6 rounded-[20px] bg-muted/30 border border-foreground/5"
                            >
                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                    <Check className="w-4 h-4 text-primary" />
                                </div>
                                <p className="font-medium text-foreground">{item}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Process */}
            <section className="section-padding bg-muted/30">
                <Container>
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                            Sürecimiz.
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {service.process.map((step) => (
                            <div key={step.step} className="relative p-6 rounded-[24px] bg-background border border-foreground/5 shadow-sm">
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-extrabold text-sm mb-6 shadow-md"
                                    style={{ background: "var(--gradient-brand)" }}
                                >
                                    0{step.step}
                                </div>
                                <h3 className="text-lg font-bold mb-3 tracking-tight">{step.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* FAQs */}
            <section className="section-padding">
                <Container>
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                            SSS.
                        </h2>
                    </div>
                    <div className="max-w-3xl">
                        <Accordion type="single" collapsible className="w-full space-y-4">
                            {service.faqs.map((faq, index) => (
                                <AccordionItem key={index} value={`item-${index}`} className="border border-foreground/5 rounded-[16px] px-6 bg-muted/20">
                                    <AccordionTrigger className="text-left hover:no-underline py-6">
                                        <span className="text-lg font-bold tracking-tight">{faq.question}</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </Container>
            </section>

            <CTASection
                title={`${service.shortTitle} ile büyümeye başlayın.`}
                subtitle="Hedeflerinizi paylaşın, markanız için en doğru stratejiyi birlikte kurgulayalım. 24 saat içinde dönüş yapıyoruz."
            />
        </>
    );
}
