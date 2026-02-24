import { createClient } from "@/lib/supabase/server"

export interface PageSection {
  id: string
  section_key: string
  title: string
  subtitle: string | null
  description: string | null
  is_visible: boolean
  sort_order: number
  extra_data: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

// Map section_key to the React component name
export const SECTION_COMPONENTS: Record<string, string> = {
  hero: "HeroSection",
  services: "ServicesSection",
  bathroom: "BathroomRenovationSection",
  infrared: "InfraredHeatingSection",
  whyus: "WhyUsSection",
  compare: "CompareSection",
  howwework: "HowWeWorkSection",
  servicearea: "ServiceAreaSection",
  faq: "FaqSection",
  contact: "ContactSection",
}

// Default section data as fallback when DB is unavailable
export const DEFAULT_SECTIONS: Pick<PageSection, "section_key" | "title" | "subtitle" | "description" | "is_visible" | "sort_order">[] = [
  { section_key: "hero", title: "Złota Rączka Warszawa", subtitle: "Fachowa pomoc w Twoim domu", description: "Profesjonalne usługi remontowo-wykończeniowe w Warszawie i okolicach.", is_visible: true, sort_order: 1 },
  { section_key: "services", title: "Nasze usługi", subtitle: "Co robimy najlepiej", description: "Oferujemy szeroki zakres usług remontowo-wykończeniowych.", is_visible: true, sort_order: 2 },
  { section_key: "bathroom", title: "Remonty łazienek i układanie płytek", subtitle: null, description: "Specjalizujemy się w remontach łazienek bez skuwania płytek oraz profesjonalnym układaniu płytek ceramicznych i gresowych.", is_visible: true, sort_order: 3 },
  { section_key: "infrared", title: "Ogrzewanie na podczerwień", subtitle: null, description: "Nowoczesne panele grzewcze na podczerwień - energooszczędne i zdrowe ciepło.", is_visible: true, sort_order: 4 },
  { section_key: "whyus", title: "Dlaczego my?", subtitle: null, description: "Poznaj powody, dla których klienci nam ufają.", is_visible: true, sort_order: 5 },
  { section_key: "compare", title: "Porównaj metody", subtitle: null, description: "Zobacz różnice między tradycyjnym remontem a naszym podejściem.", is_visible: true, sort_order: 6 },
  { section_key: "howwework", title: "Jak pracujemy?", subtitle: null, description: "Poznaj nasz sprawdzony proces realizacji zleceń.", is_visible: true, sort_order: 7 },
  { section_key: "servicearea", title: "Obszar działania", subtitle: null, description: "Działamy na terenie Warszawy i okolic.", is_visible: true, sort_order: 8 },
  { section_key: "faq", title: "Często zadawane pytania", subtitle: null, description: "Odpowiedzi na najczęściej zadawane pytania.", is_visible: true, sort_order: 9 },
  { section_key: "contact", title: "Kontakt", subtitle: null, description: "Skontaktuj się z nami, aby umówić wizytę.", is_visible: true, sort_order: 10 },
]

// Fetch all sections (for homepage rendering)
export async function getPageSections(): Promise<PageSection[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("page_sections")
      .select("*")
      .order("sort_order", { ascending: true })

    if (error) {
      console.error("Error fetching page sections:", error)
      return DEFAULT_SECTIONS.map((s, i) => ({
        id: `default-${i}`,
        ...s,
        extra_data: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }))
    }

    return data as PageSection[]
  } catch {
    return DEFAULT_SECTIONS.map((s, i) => ({
      id: `default-${i}`,
      ...s,
      extra_data: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }))
  }
}

// Fetch visible sections only (for public homepage)
export async function getVisibleSections(): Promise<PageSection[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("page_sections")
      .select("*")
      .eq("is_visible", true)
      .order("sort_order", { ascending: true })

    if (error) {
      console.error("Error fetching visible sections:", error)
      return DEFAULT_SECTIONS.filter(s => s.is_visible).map((s, i) => ({
        id: `default-${i}`,
        ...s,
        extra_data: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }))
    }

    return data as PageSection[]
  } catch {
    return DEFAULT_SECTIONS.filter(s => s.is_visible).map((s, i) => ({
      id: `default-${i}`,
      ...s,
      extra_data: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }))
  }
}
