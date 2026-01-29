"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface WorkItem {
    slug: string | null;
    title: string;
    tags: string[];
    gradient: string;
    outcome: string;
    isReal: boolean;
}

interface WorkGridProps {
    items: WorkItem[];
}

const filters = ["Tümü", "Marka", "Web", "Performans", "Sosyal", "SEO", "Yaratıcı"];

export function WorkGrid({ items }: WorkGridProps) {
    const [activeFilter, setActiveFilter] = useState("Tümü");

    const filteredItems =
        activeFilter === "Tümü"
            ? items
            : items.filter((item) =>
                item.tags.some((tag) =>
                    tag.toLowerCase().includes(activeFilter.toLowerCase())
                )
            );

    return (
        <>
            {/* Filters */}
            <div className="flex flex-wrap gap-4 mb-12">
                {filters.map((filter) => (
                    <Button
                        key={filter}
                        variant={activeFilter === filter ? "primary-gradient" : "secondary-outline"}
                        size="sm"
                        className="rounded-full px-6"
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter}
                    </Button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredItems.map((item, index) => (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                        {item.isReal && item.slug ? (
                            <Link href={`/projeler/${item.slug}`}>
                                <Card className="h-full group card-hover cursor-pointer rounded-[24px] overflow-hidden border-foreground/5 bg-background shadow-card hover:shadow-card-hover transition-all duration-300">
                                    <div
                                        className={`aspect-[4/3] bg-gradient-to-br ${item.gradient} relative overflow-hidden`}
                                    >
                                        <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center font-bold text-foreground">
                                            Çalışmayı Görüntüle
                                        </div>
                                        <div className="absolute top-4 left-4 right-4 flex gap-2">
                                            {item.tags.map((tag) => (
                                                <Badge
                                                    key={tag}
                                                    variant="secondary"
                                                    className="bg-white/90 dark:bg-black/90 text-[10px] font-bold uppercase tracking-wider"
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <CardContent className="p-8">
                                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-muted-foreground leading-relaxed text-sm">
                                            {item.outcome}
                                        </p>
                                    </CardContent>
                                </Card>
                            </Link>
                        ) : (
                            <Card className="h-full rounded-[24px] overflow-hidden border-foreground/5 bg-background/50 shadow-sm opacity-70">
                                <div
                                    className={`aspect-[4/3] bg-gradient-to-br ${item.gradient} relative overflow-hidden grayscale`}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-xs font-bold uppercase tracking-widest bg-background/80 px-4 py-2 rounded-full border border-foreground/5">
                                            Yakında
                                        </span>
                                    </div>
                                </div>
                                <CardContent className="p-8">
                                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground text-sm">{item.outcome}</p>
                                </CardContent>
                            </Card>
                        )}
                    </motion.div>
                ))}
            </div>
        </>
    );
}
