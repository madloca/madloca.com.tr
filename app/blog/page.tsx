import { Metadata } from "next";
import { BlogClient } from "./blog-client";
import { blogPosts, getBlogCategories } from "@/lib/data/posts";

export const metadata: Metadata = {
    title: "Blog",
    description:
        "Strateji, tasarım, performans ve aradaki her şey hakkında düşünceler.",
};

export default function InsightsPage() {
    const categories = getBlogCategories();
    const simplifiedPosts = blogPosts.map((post) => ({
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        category: post.category,
        readingTime: post.readingTime,
    }));

    return <BlogClient posts={simplifiedPosts} categories={categories} />;
}
