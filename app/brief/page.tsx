"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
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

const goals = [
    "Marka/Kimlik",
    "Web Tasarım",
    "Web Geliştirme",
    "Performans Pazarlama",
    "Sosyal Medya",
    "SEO & İçerik",
    "Yaratıcı Prodüksiyon",
    "Diğer",
];

const budgetRanges = [
    "100.000₺ altı",
    "100.000₺ - 300.000₺",
    "300.000₺ - 600.000₺",
    "600.000₺ - 1.000.000₺",
    "1.000.000₺+",
    "Henüz belirsiz",
];

const timelines = [
    "Hemen",
    "1 ay içinde",
    "1-3 ay",
    "3-6 ay",
    "Acele yok",
];

const formSchema = z.object({
    name: z.string().min(2, "İsim en az 2 karakter olmalı"),
    email: z.string().email("Geçerli bir e-posta adresi girin"),
    company: z.string().min(1, "Şirket adı gerekli"),
    website: z.string().optional(),
    industry: z.string().optional(),
    goals: z.array(z.string()).min(1, "En az bir hedef seçin"),
    budget: z.string().min(1, "Bütçe aralığı seçin"),
    timeline: z.string().min(1, "Zaman çizelgesi seçin"),
    message: z.string().min(10, "Projeniz hakkında daha fazla detay verin"),
});

type FormData = z.infer<typeof formSchema>;

export default function BriefPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            company: "",
            website: "",
            industry: "",
            goals: [],
            budget: "",
            timeline: "",
            message: "",
        },
    });

    async function onSubmit(data: FormData) {
        setIsSubmitting(true);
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
                            Proje başlat.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl"
                        >
                            Detayları paylaşın, size özel bir teklif hazırlayalım.
                            Ne kadar çok bilgi verirseniz, o kadar iyi yardımcı olabiliriz.
                        </motion.p>
                    </div>
                </Container>
            </section>

            {/* Brief Form */}
            <section className="pb-24">
                <Container>
                    <div className="max-w-3xl mx-auto">
                        {isSubmitted ? (
                            <Card className="rounded-[32px] border-foreground/5 bg-background shadow-card overflow-hidden">
                                <CardContent className="py-20 text-center">
                                    <div
                                        className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg"
                                        style={{ background: "var(--gradient-brand)" }}
                                    >
                                        <CheckCircle2 className="w-10 h-10 text-white" />
                                    </div>
                                    <h3 className="text-3xl font-extrabold mb-4 tracking-tight">Brief alındı!</h3>
                                    <p className="text-muted-foreground text-lg">
                                        Projenizi inceleyip 48 saat içinde size stratejik bir teklif ile dönüş yapacağız.
                                    </p>
                                </CardContent>
                            </Card>
                        ) : (
                            <Card className="rounded-[32px] border-foreground/5 bg-background shadow-card overflow-hidden">
                                <CardHeader className="p-10 pb-0">
                                    <CardTitle className="text-2xl font-bold tracking-tight">Proje Detayları</CardTitle>
                                </CardHeader>
                                <CardContent className="p-10 pt-8">
                                    <Form {...form}>
                                        <form
                                            onSubmit={form.handleSubmit(onSubmit)}
                                            className="space-y-12"
                                        >
                                            {/* Contact Info */}
                                            <div className="space-y-6">
                                                <h3 className="text-xs font-bold uppercase tracking-widest text-primary">01 / İletişim Bilgileri</h3>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                    <FormField
                                                        control={form.control}
                                                        name="name"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Adınız *</FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        placeholder="Ahmet Yılmaz"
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
                                                                        placeholder="ahmet@sirket.com"
                                                                        className="rounded-[12px] bg-muted/20 border-foreground/5 h-12 focus:ring-primary/20"
                                                                        {...field}
                                                                    />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>
                                            </div>

                                            {/* Company Info */}
                                            <div className="space-y-6">
                                                <h3 className="text-xs font-bold uppercase tracking-widest text-primary">02 / Şirket Bilgileri</h3>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                    <FormField
                                                        control={form.control}
                                                        name="company"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Şirket Adı *</FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        placeholder="ABC Teknoloji"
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
                                                        name="website"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Web Sitesi</FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        placeholder="https://sirket.com"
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
                                                    name="industry"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Sektör</FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    placeholder="örn. SaaS, E-ticaret, Finans..."
                                                                    className="rounded-[12px] bg-muted/20 border-foreground/5 h-12 focus:ring-primary/20"
                                                                    {...field}
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>

                                            {/* Goals */}
                                            <div className="space-y-6">
                                                <h3 className="text-xs font-bold uppercase tracking-widest text-primary">03 / Hedefler</h3>
                                                <FormField
                                                    control={form.control}
                                                    name="goals"
                                                    render={() => (
                                                        <FormItem>
                                                            <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4 block">Neye ihtiyacınız var? *</FormLabel>
                                                            <div className="grid grid-cols-2 gap-4 mt-2">
                                                                {goals.map((goal) => (
                                                                    <FormField
                                                                        key={goal}
                                                                        control={form.control}
                                                                        name="goals"
                                                                        render={({ field }) => (
                                                                            <FormItem className="flex items-center space-x-3 space-y-0 p-4 rounded-[12px] bg-muted/20 border border-foreground/5 hover:bg-muted/30 transition-colors">
                                                                                <FormControl>
                                                                                    <Checkbox
                                                                                        checked={field.value?.includes(goal)}
                                                                                        onCheckedChange={(checked) => {
                                                                                            if (checked) {
                                                                                                field.onChange([
                                                                                                    ...(field.value || []),
                                                                                                    goal,
                                                                                                ]);
                                                                                            } else {
                                                                                                field.onChange(
                                                                                                    field.value?.filter(
                                                                                                        (v) => v !== goal
                                                                                                    )
                                                                                                );
                                                                                            }
                                                                                        }}
                                                                                    />
                                                                                </FormControl>
                                                                                <FormLabel className="text-sm font-medium cursor-pointer">
                                                                                    {goal}
                                                                                </FormLabel>
                                                                            </FormItem>
                                                                        )}
                                                                    />
                                                                ))}
                                                            </div>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>

                                            {/* Budget & Timeline */}
                                            <div className="space-y-6">
                                                <h3 className="text-xs font-bold uppercase tracking-widest text-primary">04 / Bütçe & Süre</h3>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                    <FormField
                                                        control={form.control}
                                                        name="budget"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Bütçe Aralığı *</FormLabel>
                                                                <Select
                                                                    onValueChange={field.onChange}
                                                                    defaultValue={field.value}
                                                                >
                                                                    <FormControl>
                                                                        <SelectTrigger className="rounded-[12px] bg-muted/20 border-foreground/5 h-12">
                                                                            <SelectValue placeholder="Aralık seçin" />
                                                                        </SelectTrigger>
                                                                    </FormControl>
                                                                    <SelectContent>
                                                                        {budgetRanges.map((range) => (
                                                                            <SelectItem key={range} value={range}>
                                                                                {range}
                                                                            </SelectItem>
                                                                        ))}
                                                                    </SelectContent>
                                                                </Select>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        name="timeline"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Zaman Çizelgesi *</FormLabel>
                                                                <Select
                                                                    onValueChange={field.onChange}
                                                                    defaultValue={field.value}
                                                                >
                                                                    <FormControl>
                                                                        <SelectTrigger className="rounded-[12px] bg-muted/20 border-foreground/5 h-12">
                                                                            <SelectValue placeholder="Süre seçin" />
                                                                        </SelectTrigger>
                                                                    </FormControl>
                                                                    <SelectContent>
                                                                        {timelines.map((t) => (
                                                                            <SelectItem key={t} value={t}>
                                                                                {t}
                                                                            </SelectItem>
                                                                        ))}
                                                                    </SelectContent>
                                                                </Select>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>
                                            </div>

                                            {/* Message */}
                                            <div className="space-y-6">
                                                <h3 className="text-xs font-bold uppercase tracking-widest text-primary">05 / Proje Detayı</h3>
                                                <FormField
                                                    control={form.control}
                                                    name="message"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Bize anlatın *</FormLabel>
                                                            <FormControl>
                                                                <Textarea
                                                                    placeholder="Ne elde etmeye çalışıyorsunuz? Hangi zorluklarla karşılaşıyorsunuz? İlgili bağlam..."
                                                                    className="rounded-[12px] bg-muted/20 border-foreground/5 min-h-[150px] focus:ring-primary/20"
                                                                    {...field}
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>

                                            <Button
                                                type="submit"
                                                size="lg"
                                                variant="primary-gradient"
                                                className="w-full"
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting ? "Gönderiliyor..." : "Brief Gönder"}
                                            </Button>
                                        </form>
                                    </Form>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </Container>
            </section>
        </>
    );
}
