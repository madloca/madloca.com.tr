"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    readingTime: string;
}

interface InsightsGridProps {
    posts: BlogPost[];
    categories: string[];
}

export function InsightsGrid({ posts, categories }: InsightsGridProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("Tümü");
    const allCategories = ["Tümü", ...categories];

    const filteredPosts = posts.filter((post) => {
        const matchesSearch =
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory =
            activeCategory === "Tümü" || post.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <>
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
                <div className="relative max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        type="text"
                        placeholder="Makale ara..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 rounded-xl"
                    />
                </div>
                <div className="flex flex-wrap gap-2">
                    {allCategories.map((category) => (
                        <Button
                            key={category}
                            variant={activeCategory === category ? "default" : "outline"}
                            size="sm"
                            className={`rounded-full ${activeCategory === category
                                ? "bg-gradient-brand text-white"
                                : ""
                                }`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Posts Grid */}
            {filteredPosts.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-muted-foreground">Makale bulunamadı.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPosts.map((post, index) => (
                        <motion.div
                            key={post.slug}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                        >
                            <Link href={`/blog/${post.slug}`}>
                                <Card className="h-full group card-hover cursor-pointer rounded-2xl border-border/50 hover:border-border">
                                    {/* Thumbnail placeholder */}
                                    <div className="aspect-[16/9] bg-gradient-to-br from-purple-500/10 to-teal-500/10 rounded-t-2xl" />
                                    <CardContent className="pt-6">
                                        <div className="flex items-center gap-3 mb-3">
                                            <Badge variant="secondary">{post.category}</Badge>
                                            <span className="flex items-center text-xs text-muted-foreground">
                                                <Clock className="w-3 h-3 mr-1" />
                                                {post.readingTime}
                                            </span>
                                        </div>
                                        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                                            {post.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground line-clamp-2">
                                            {post.excerpt}
                                        </p>
                                    </CardContent>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            )}
        </>
    );
}
