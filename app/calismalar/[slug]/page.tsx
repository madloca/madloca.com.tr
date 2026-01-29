import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Quote, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { CTASection } from "@/components/sections/cta-section";
import { CaseStudyChart } from "@/components/work/case-study-chart";
import { getCaseStudyBySlug, getAllCaseStudySlugs } from "@/lib/data/work";

interface WorkDetailPageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: WorkDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const caseStudy = getCaseStudyBySlug(slug);
    if (!caseStudy) return {};

    return {
        title: caseStudy.title,
        description: caseStudy.overview.slice(0, 160),
    };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
    const { slug } = await params;
    const caseStudy = getCaseStudyBySlug(slug);

    if (!caseStudy) {
        notFound();
    }

    return (
        <>
            {/* Back Link */}
            <section className="pt-8">
                <Container>
                    <Link
                        href="/calismalar"
                        className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Tüm Çalışmalar
                    </Link>
                </Container>
            </section>

            {/* Hero */}
            <section className="section-padding pb-12">
                <Container>
                    <div className="max-w-4xl">
                        <div className="flex flex-wrap gap-3 mb-6">
                            {caseStudy.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-muted/50 border-foreground/5">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-8">
                            {caseStudy.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground font-medium">{caseStudy.outcome}</p>
                    </div>
                </Container>
            </section>

            {/* Hero Image Placeholder */}
            <section className="pb-16 md:pb-24">
                <Container>
                    <div
                        className={`aspect-[21/9] rounded-[32px] bg-gradient-to-br ${caseStudy.gradient} border border-foreground/5 shadow-2xl relative overflow-hidden`}
                    >
                        <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
                    </div>
                </Container>
            </section>

            {/* Main Content Grid */}
            <section className="pb-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Left Content */}
                        <div className="lg:col-span-8 space-y-24">
                            {/* Overview */}
                            <div>
                                <h2 className="text-2xl font-extrabold tracking-tight mb-6 flex items-center gap-3">
                                    <span className="w-8 h-px bg-primary/30" />
                                    Genel Bakış
                                </h2>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    {caseStudy.overview}
                                </p>
                            </div>

                            {/* Challenge & Approach */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div>
                                    <h3 className="text-xl font-bold tracking-tight mb-4 text-foreground">Zorluk</h3>
                                    <p className="text-muted-foreground leading-relaxed bg-muted/20 p-6 rounded-[24px] border border-foreground/5">
                                        {caseStudy.challenge}
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold tracking-tight mb-4 text-foreground">Yaklaşımımız</h3>
                                    <p className="text-muted-foreground leading-relaxed bg-muted/20 p-6 rounded-[24px] border border-foreground/5">
                                        {caseStudy.approach}
                                    </p>
                                </div>
                            </div>

                            {/* Results Table/Grid */}
                            <div>
                                <h2 className="text-2xl font-extrabold tracking-tight mb-8">Elde Edilen Sonuçlar.</h2>
                                <div className="grid grid-cols-2 gap-6">
                                    {caseStudy.results.map((result, index) => (
                                        <Card key={index} className="rounded-[24px] border-foreground/5 bg-background shadow-card text-center p-8">
                                            <p
                                                className="text-4xl md:text-5xl font-black mb-2"
                                                style={{
                                                    background: "var(--gradient-brand)",
                                                    WebkitBackgroundClip: "text",
                                                    WebkitTextFillColor: "transparent",
                                                    backgroundClip: "text",
                                                }}
                                            >
                                                {result.value}
                                            </p>
                                            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">{result.metric}</p>
                                            <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-none font-bold">
                                                {result.change}
                                            </Badge>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar / Deliverables */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-24 space-y-8">
                                <Card className="rounded-[24px] border-foreground/5 bg-muted/20 p-8 shadow-sm">
                                    <h3 className="text-lg font-bold mb-6 tracking-tight">Teslimatlar</h3>
                                    <div className="space-y-4">
                                        {caseStudy.deliverables.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex items-start gap-3"
                                            >
                                                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                                <p className="text-sm font-medium text-muted-foreground">{item}</p>
                                            </div>
                                        ))}
                                    </div>
                                </Card>

                                {caseStudy.testimonial && (
                                    <Card className="rounded-[24px] border-foreground/5 bg-background p-8 shadow-card overflow-hidden relative">
                                        <Quote className="w-12 h-12 absolute -top-4 -right-4 text-muted-foreground/5" />
                                        <p className="text-sm italic leading-relaxed text-muted-foreground mb-6 relative">
                                            &ldquo;{caseStudy.testimonial.quote}&rdquo;
                                        </p>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center text-white font-bold text-xs">
                                                {caseStudy.testimonial.author[0]}
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold">{caseStudy.testimonial.author}</p>
                                                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">{caseStudy.testimonial.role}</p>
                                            </div>
                                        </div>
                                    </Card>
                                )}
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Dynamic Chart */}
            <section className="section-padding bg-muted/30">
                <Container>
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-12 text-center">
                            <h2 className="text-3xl font-extrabold tracking-tight mb-4">Performans Verisi.</h2>
                            <p className="text-muted-foreground text-lg">Zaman içindeki büyüme ve optimizasyon grafiği.</p>
                        </div>
                        <CaseStudyChart data={caseStudy.chartData} />
                    </div>
                </Container>
            </section>

            <CTASection
                title="Sıradaki başarı hikayesi sizinki olsun."
                subtitle="Hedeflerinizi konuşalım ve markanız için ölçülebilir sonuçlar üretelim."
            />
        </>
    );
}
