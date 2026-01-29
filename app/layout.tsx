import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://madloca.com.tr"),
  title: {
    default: "madloca — Büyüme Odaklı Dijital Ajans",
    template: "%s | madloca",
  },
  description:
    "madloca, strateji, tasarım ve performans pazarlamayı harmanlayarak markaların net ve ölçülebilir sonuçlarla büyümesine yardımcı olur.",
  keywords: [
    "dijital ajans",
    "web tasarım",
    "performans pazarlama",
    "marka",
    "SEO",
    "sosyal medya",
    "büyüme pazarlama",
    "istanbul",
    "türkiye",
  ],
  authors: [{ name: "madloca" }],
  creator: "madloca",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://madloca.com.tr",
    siteName: "madloca",
    title: "madloca — Büyüme Odaklı Dijital Ajans",
    description:
      "madloca, strateji, tasarım ve performans pazarlamayı harmanlayarak markaların net ve ölçülebilir sonuçlarla büyümesine yardımcı olur.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "madloca - Büyüme Odaklı Dijital Ajans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "madloca — Büyüme Odaklı Dijital Ajans",
    description:
      "madloca, strateji, tasarım ve performans pazarlamayı harmanlayarak markaların net ve ölçülebilir sonuçlarla büyümesine yardımcı olur.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "madloca",
              url: "https://madloca.com.tr",
              logo: "https://madloca.com.tr/logo.png",
              description:
                "Strateji, tasarım ve performans pazarlamayı harmanlayan büyüme odaklı dijital ajans.",
              sameAs: [
                "https://linkedin.com/company/madloca.com.tr",
                "https://twitter.com/madloca.com.tr",
                "https://instagram.com/madloca.com.tr",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "İstanbul",
                addressCountry: "TR",
              },
              contactPoint: {
                "@type": "ContactPoint",
                email: "iletisim@madloca.com.tr",
                contactType: "müşteri hizmetleri",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <a href="#main-content" className="skip-link">
            Ana içeriğe atla
          </a>
          <Header />
          <main id="main-content" className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
