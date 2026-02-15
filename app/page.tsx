import { DistrictsTicker } from "@/components/districts-ticker"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { BathroomRenovationSection } from "@/components/bathroom-renovation-section"
import { InfraredHeatingSection } from "@/components/infrared-heating-section"
import { WhyUsSection } from "@/components/why-us-section"
import { CompareSection } from "@/components/compare-section"
import { HowWeWorkSection } from "@/components/how-we-work-section"
import { ServiceAreaSection } from "@/components/service-area-section"
import { FaqSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { QuickContactButton } from "@/components/quick-contact-button"
import { Chatbot } from "@/components/chatbot"
import { ScrollToTop } from "@/components/scroll-to-top"
import { CookieConsent } from "@/components/cookie-consent"
import { DailyCounter } from "@/components/daily-counter"

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <DistrictsTicker />
      <Header hasTickerBar />
      <main className="min-h-screen bg-background">
        <HeroSection />
        <ServicesSection />
        <BathroomRenovationSection />
        <InfraredHeatingSection />
        <WhyUsSection />
        <CompareSection />
        <HowWeWorkSection />
        <ServiceAreaSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <QuickContactButton />
      <Chatbot />
      <ScrollToTop />
      <CookieConsent />
      <DailyCounter />
    </>
  )
}
