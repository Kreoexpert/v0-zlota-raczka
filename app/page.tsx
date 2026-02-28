import { DistrictsTicker } from "@/components/districts-ticker"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { BathroomRenovationSection } from "@/components/bathroom-renovation-section"
import { PanelsSection } from "@/components/panels-section"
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
import { getVisibleSections, type PageSection } from "@/lib/sections"

function renderSection(section: PageSection) {
  const props = {
    title: section.title || undefined,
    subtitle: section.subtitle || undefined,
    description: section.description || undefined,
  }

  switch (section.section_key) {
    case "hero":
      return <HeroSection key={section.section_key} {...props} />
    case "services":
      return <ServicesSection key={section.section_key} {...props} />
    case "bathroom":
      return <BathroomRenovationSection key={section.section_key} {...props} />
    case "panels":
      return <PanelsSection key={section.section_key} {...props} />
    case "infrared":
      return <InfraredHeatingSection key={section.section_key} {...props} />
    case "whyus":
    case "why-us":
      return <WhyUsSection key={section.section_key} {...props} />
    case "compare":
      return <CompareSection key={section.section_key} {...props} />
    case "howwework":
    case "how-we-work":
      return <HowWeWorkSection key={section.section_key} {...props} />
    case "servicearea":
    case "service-area":
      return <ServiceAreaSection key={section.section_key} {...props} />
    case "faq":
      return <FaqSection key={section.section_key} {...props} />
    case "contact":
      return <ContactSection key={section.section_key} {...props} />
    default:
      return null
  }
}

export default async function HomePage() {
  const sections = await getVisibleSections()

  return (
    <>
      <JsonLd />
      <DistrictsTicker />
      <Header hasTickerBar />
      <main className="min-h-screen bg-background">
        {sections.map((section) => renderSection(section))}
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
