import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/layout/container";
import { CTASection } from "@/components/sections/cta-section";
import { getBlogPostBySlug, getAllBlogPostSlugs } from "@/lib/data/posts";

interface InsightPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllBlogPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);
    if (!post) return {};

    return {
        title: post.title,
        description: post.excerpt,
    };
}

export default async function InsightPage({ params }: InsightPageProps) {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        notFound();
    }

    return (
        <>
            {/* Back Link */}
            <section className="pt-8">
                <Container>
                    <Link
                        href="/blog"
                        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Tüm Yazılar
                    </Link>
                </Container>
            </section>

            {/* Hero */}
            <section className="section-padding pb-12">
                <Container>
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 mb-4">
                            <Badge variant="secondary">{post.category}</Badge>
                            <span className="flex items-center text-sm text-muted-foreground">
                                <Clock className="w-4 h-4 mr-1" />
                                {post.readingTime}
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
                            {post.title}
                        </h1>
                        <div className="mt-6 flex items-center gap-3">
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                                style={{ background: "var(--gradient-brand)" }}
                            >
                                {post.author.name[0]}
                            </div>
                            <div>
                                <p className="font-medium text-sm">{post.author.name}</p>
                                <p className="text-xs text-muted-foreground">{post.author.role}</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Content */}
            <section className="pb-16 md:pb-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                        {/* Table of Contents - Desktop */}
                        <aside className="hidden lg:block">
                            <Card className="rounded-2xl sticky top-24">
                                <CardContent className="pt-6">
                                    <h3 className="font-semibold text-sm mb-4">İçindekiler</h3>
                                    <nav>
                                        <ul className="space-y-2">
                                            {post.tableOfContents.map((item) => (
                                                <li key={item.id}>
                                                    <a
                                                        href={`#${item.id}`}
                                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                                    >
                                                        {item.title}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </nav>
                                </CardContent>
                            </Card>
                        </aside>

                        {/* Article Content */}
                        <article className="lg:col-span-3 max-w-3xl">
                            <div className="prose prose-lg dark:prose-invert max-w-none">
                                {post.content.map((block, index) => {
                                    switch (block.type) {
                                        case "heading": {
                                            const headingId = block.content
                                                ?.toLowerCase()
                                                .replace(/\s+/g, "-");
                                            const headingClass = "scroll-mt-24 font-bold tracking-tight mt-8 mb-4";
                                            if (block.level === 3) {
                                                return (
                                                    <h3 key={index} id={headingId} className={headingClass}>
                                                        {block.content}
                                                    </h3>
                                                );
                                            }
                                            return (
                                                <h2 key={index} id={headingId} className={headingClass}>
                                                    {block.content}
                                                </h2>
                                            );
                                        }

                                        case "paragraph":
                                            return (
                                                <p
                                                    key={index}
                                                    className="text-muted-foreground leading-relaxed mb-4"
                                                >
                                                    {block.content}
                                                </p>
                                            );

                                        case "list":
                                            return (
                                                <ul key={index} className="list-disc list-inside space-y-2 mb-4">
                                                    {block.items?.map((item, i) => (
                                                        <li key={i} className="text-muted-foreground">
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            );

                                        case "callout":
                                            const calloutStyles = {
                                                tip: "border-l-green-500 bg-green-500/5",
                                                warning: "border-l-amber-500 bg-amber-500/5",
                                                note: "border-l-blue-500 bg-blue-500/5",
                                            };
                                            return (
                                                <div
                                                    key={index}
                                                    className={`border-l-4 p-4 rounded-r-lg mb-4 ${calloutStyles[block.calloutType || "note"]
                                                        }`}
                                                >
                                                    <p className="text-sm font-medium mb-1 capitalize">
                                                        {block.calloutType || "Note"}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {block.content}
                                                    </p>
                                                </div>
                                            );

                                        case "quote":
                                            return (
                                                <blockquote
                                                    key={index}
                                                    className="border-l-4 border-primary pl-4 italic text-lg my-6"
                                                >
                                                    {block.content}
                                                </blockquote>
                                            );

                                        default:
                                            return null;
                                    }
                                })}
                            </div>
                        </article>
                    </div>
                </Container>
            </section>

            <CTASection
                title="Daha derine inmek mi istiyorsunuz?"
                subtitle="Strateji oturumu planlayın ve kişisel rehberlik alın."
            />
        </>
    );
}
