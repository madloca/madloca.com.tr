"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Container } from "@/components/layout/container";
import { Wordmark } from "@/components/brand/wordmark";
import { ThemeToggle } from "@/components/brand/theme-toggle";

const navigation = [
    { name: "Hizmetler", href: "/hizmetler" },
    { name: "Çalışmalar", href: "/calismalar" },
    { name: "Hakkımızda", href: "/hakkimizda" },
    { name: "Blog", href: "/blog" },
    { name: "İletişim", href: "/iletisim" },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-background/95 backdrop-blur-md shadow-sm py-3"
                    : "bg-transparent py-5"
            )}
        >
            <Container>
                <nav className="flex items-center justify-between" aria-label="Main navigation">
                    {/* Logo */}
                    <Link href="/" className="relative z-10" aria-label="Go to homepage">
                        <Wordmark size="lg" />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors relative group",
                                    pathname === item.href || pathname.startsWith(item.href + "/")
                                        ? "text-foreground"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {item.name}
                                <span
                                    className={cn(
                                        "absolute -bottom-1 left-0 h-0.5 bg-gradient-brand transition-all duration-300",
                                        pathname === item.href || pathname.startsWith(item.href + "/")
                                            ? "w-full"
                                            : "w-0 group-hover:w-full"
                                    )}
                                />
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden lg:flex items-center gap-3">
                        <ThemeToggle />
                        <Button asChild className="bg-gradient-brand hover:brightness-110 text-white rounded-[16px] px-8 py-6 font-bold tracking-tight shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 border-none">
                            <Link href="/brief">Teklif Al</Link>
                        </Button>
                    </div>

                    {/* Mobile Menu */}
                    <div className="flex lg:hidden items-center gap-2">
                        <ThemeToggle />
                        <Sheet open={isOpen} onOpenChange={setIsOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" aria-label="Open menu">
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-full sm:w-[400px] p-0">
                                <SheetTitle className="sr-only">Navigasyon Menüsü</SheetTitle>
                                <SheetDescription className="sr-only">
                                    Mobil cihazlar için ana navigasyon menüsü.
                                </SheetDescription>
                                <div className="flex flex-col h-full">
                                    <div className="flex items-center justify-between p-6 border-b">
                                        <Wordmark size="lg" />
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => setIsOpen(false)}
                                            aria-label="Close menu"
                                        >
                                            <X className="h-5 w-5" />
                                        </Button>
                                    </div>

                                    <nav className="flex-1 p-6">
                                        <ul className="space-y-4">
                                            <AnimatePresence>
                                                {navigation.map((item, index) => (
                                                    <motion.li
                                                        key={item.name}
                                                        initial={{ opacity: 0, x: 20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: index * 0.05 }}
                                                    >
                                                        <Link
                                                            href={item.href}
                                                            onClick={() => setIsOpen(false)}
                                                            className={cn(
                                                                "block text-2xl font-semibold py-2 transition-colors",
                                                                pathname === item.href || pathname.startsWith(item.href + "/")
                                                                    ? "text-foreground"
                                                                    : "text-muted-foreground hover:text-foreground"
                                                            )}
                                                        >
                                                            {item.name}
                                                        </Link>
                                                    </motion.li>
                                                ))}
                                            </AnimatePresence>
                                        </ul>
                                    </nav>

                                    <div className="p-6 border-t">
                                        <Button
                                            asChild
                                            className="w-full bg-gradient-brand hover:bg-gradient-brand-hover text-white rounded-xl h-12"
                                        >
                                            <Link href="/brief" onClick={() => setIsOpen(false)}>
                                                Teklif Al
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </nav>
            </Container>
        </header>
    );
}
