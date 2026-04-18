import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { ServicesSection } from "@/components/sections/services-section"
import { WhyMentalHealthSection } from "@/components/sections/why-mental-health-section"
import { BenefitsSection } from "@/components/sections/benefits-section"
import { AboutMeSection } from "@/components/sections/about-me-section"
import { CTASection } from "@/components/sections/cta-section"
import { ContactSection } from "@/components/sections/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen pt-20 sm:pt-24">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyMentalHealthSection />
      <BenefitsSection />
      <AboutMeSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </main>
  )
}
