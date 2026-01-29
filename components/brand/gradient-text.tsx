"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GradientTextProps {
    children: ReactNode;
    className?: string;
    as?: "span" | "p" | "h1" | "h2" | "h3" | "h4";
    variant?: "brand" | "mad" | "loca";
}

export function GradientText({
    children,
    className,
    as: Component = "span",
    variant = "brand",
}: GradientTextProps) {
    const gradientVar = {
        brand: "var(--gradient-brand)",
        mad: "var(--gradient-mad)",
        loca: "var(--gradient-loca)",
    }[variant];

    return (
        <Component
            className={cn("text-gradient", className)}
            style={{
                background: gradientVar,
            }}
        >
            {children}
        </Component>
    );
}
