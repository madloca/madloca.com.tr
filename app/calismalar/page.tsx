import { Metadata } from "next";
import { WorkClient } from "./work-client";
import { caseStudies } from "@/lib/data/work";

export const metadata: Metadata = {
    title: "Çalışmalar",
    description:
        "Madloca tarafından hayata geçirilen marka, web ve performans odaklı vaka çalışmaları. Gerçek başarı hikayeleri.",
};

const placeholderItems = [
    { title: "Solaris Fintech", tags: ["Fintech", "Web"], gradient: "from-blue-500/20 to-indigo-500/20", outcome: "Yenilikçi dijital bankacılık arayüzü" },
    { title: "Aethelgard", tags: ["E-Ticaret", "Marka"], gradient: "from-purple-500/20 to-pink-500/20", outcome: "Bütünleşik dijital marka kimliği" },
    { title: "Luminary Creative", tags: ["Yaratıcı", "Performans"], gradient: "from-teal-500/20 to-emerald-500/20", outcome: "Global pazarlar için içerik stratejisi" },
];

export default function WorkPage() {
    const allItems = [
        ...caseStudies.map((cs) => ({
            slug: cs.slug,
            title: cs.client,
            tags: cs.tags,
            gradient: cs.gradient,
            outcome: cs.outcome,
            isReal: true,
        })),
        ...placeholderItems.map((item) => ({
            slug: null,
            title: item.title,
            tags: item.tags,
            gradient: item.gradient,
            outcome: item.outcome,
            isReal: false,
        })),
    ];

    return <WorkClient items={allItems} />;
}
