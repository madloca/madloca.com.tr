"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Calendar, MessageCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Container } from "@/components/layout/container";

const formSchema = z.object({
    name: z.string().min(2, "İsim en az 2 karakter olmalı"),
    email: z.string().email("Geçerli bir e-posta adresi girin"),
    company: z.string().optional(),
    message: z.string().min(10, "Mesaj en az 10 karakter olmalı"),
});

type FormData = z.infer<typeof formSchema>;

const contactMethods = [
    {
        icon: Mail,
        title: "E-posta",
        value: "iletisim@madloca.com.tr",
        href: "mailto:iletisim@madloca.com.tr",
    },
    {
        icon: MessageCircle,
        title: "WhatsApp",
        value: "Bizimle sohbet edin",
        href: "https://wa.me/905307432239",
    },
    {
        icon: Calendar,
        title: "Görüşme Planla",
        value: "Toplantı ayarlayın",
        href: "#",
    },
];

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            company: "",
            message: "",
        },
    });

    async function onSubmit(data: FormData) {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        console.log(data);
        setIsSubmitting(false);
        setIsSubmitted(true);
    }

    return (
        <>
            {/* Hero */}
            <section className="section-padding pb-12">
                <Container>
                    <div className="max-w-4xl text-left">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-7xl font-extrabold tracking-tight mb-8"
                        >
                            Konuşalım.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl"
                        >
                            Markanızın bir sonraki büyüme adımını planlamak için hazırız.
                            Bize ulaşın, 24 saat içinde dönüş yapalım.
                        </motion.p>
                    </div>
                </Container>
            </section>

            {/* Contact Section */}
            <section className="pb-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Contact Form */}
                        <div className="lg:col-span-8">
                            {isSubmitted ? (
                                <Card className="rounded-[32px] border-foreground/5 bg-background shadow-card overflow-hidden">
                                    <CardContent className="py-20 text-center">
                                        <div
                                            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg"
                                            style={{ background: "var(--gradient-brand)" }}
                                        >
                                            <Send className="w-10 h-10 text-white" />
                                        </div>
                                        <h3 className="text-3xl font-extrabold mb-4 tracking-tight">Mesajınız yolda!</h3>
                                        <p className="text-muted-foreground text-lg">
                                            Ekibimizle paylaştığınız için teşekkürler. En kısa sürede iletişime geçeceğiz.
                                        </p>
                                    </CardContent>
                                </Card>
                            ) : (
                                <Card className="rounded-[32px] border-foreground/5 bg-background shadow-card overflow-hidden">
                                    <CardHeader className="p-10 pb-0">
                                        <CardTitle className="text-2xl font-bold tracking-tight">Bize yazın</CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-10 pt-8">
                                        <Form {...form}>
                                            <form
                                                onSubmit={form.handleSubmit(onSubmit)}
                                                className="space-y-8"
                                            >
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                    <FormField
                                                        control={form.control}
                                                        name="name"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">İsim *</FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        placeholder="Adınız"
                                                                        className="rounded-[12px] bg-muted/20 border-foreground/5 h-12 focus:ring-primary/20"
                                                                        {...field}
                                                                    />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        name="email"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">E-posta *</FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type="email"
                                                                        placeholder="siz@sirket.com"
                                                                        className="rounded-[12px] bg-muted/20 border-foreground/5 h-12 focus:ring-primary/20"
                                                                        {...field}
                                                                    />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>

                                                <FormField
                                                    control={form.control}
                                                    name="company"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Şirket</FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    placeholder="Şirketiniz (opsiyonel)"
                                                                    className="rounded-[12px] bg-muted/20 border-foreground/5 h-12 focus:ring-primary/20"
                                                                    {...field}
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="message"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Mesaj *</FormLabel>
                                                            <FormControl>
                                                                <Textarea
                                                                    placeholder="Projeniz veya hedefleriniz hakkında bilgi verin..."
                                                                    className="rounded-[12px] bg-muted/20 border-foreground/5 min-h-[150px] focus:ring-primary/20"
                                                                    {...field}
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <Button
                                                    type="submit"
                                                    size="lg"
                                                    variant="primary-gradient"
                                                    className="w-full"
                                                    disabled={isSubmitting}
                                                >
                                                    {isSubmitting ? "Gönderiliyor..." : "Mesaj Gönder"}
                                                </Button>
                                            </form>
                                        </Form>
                                    </CardContent>
                                </Card>
                            )}
                        </div>

                        {/* Contact Methods */}
                        <div className="lg:col-span-4 space-y-6">
                            {contactMethods.map((method) => (
                                <a
                                    key={method.title}
                                    href={method.href}
                                    target={method.href.startsWith("http") ? "_blank" : undefined}
                                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                    className="block"
                                >
                                    <Card className="rounded-[24px] border-foreground/5 bg-muted/20 hover:bg-muted/30 hover:border-foreground/10 transition-all duration-300 shadow-sm overflow-hidden">
                                        <CardContent className="p-6 flex items-center gap-5">
                                            <div
                                                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
                                                style={{ background: "var(--gradient-brand)" }}
                                            >
                                                <method.icon className="w-6 h-6 text-white" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">{method.title}</p>
                                                <p className="text-base font-bold text-foreground">
                                                    {method.value}
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </a>
                            ))}

                            <Card className="rounded-[24px] border-foreground/5 bg-background p-8 shadow-card mt-12">
                                <h3 className="text-lg font-bold mb-4 tracking-tight leading-tight">Yazılı bir brief dosyanız mı var?</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                                    Hazırladığınız detaylı dokümanları doğrudan bize iletebilirsiniz.
                                </p>
                                <Button asChild variant="secondary-outline" className="w-full rounded-full">
                                    <Link href="/brief">Dosya Yükle / Detaylı Brief</Link>
                                </Button>
                            </Card>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
