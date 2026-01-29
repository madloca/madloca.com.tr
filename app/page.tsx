import { Hero } from "@/components/sections/hero";
import { LogoCloud } from "@/components/sections/logo-cloud";
import { ServiceCards } from "@/components/sections/service-cards";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { MetricsStrip } from "@/components/sections/metrics-strip";
import { Packages } from "@/components/sections/packages";
import { FAQ } from "@/components/sections/faq";
import { CTASection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <ServiceCards />
      <FeaturedWork />
      <Process />
      <Testimonials />
      <MetricsStrip />
      <Packages />
      <FAQ />
      <CTASection />
    </>
  );
}
