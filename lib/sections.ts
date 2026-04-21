import { sql } from "@/lib/db"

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
  panels: "PanelsSection",
  infrared: "InfraredHeatingSection",
  whyus: "WhyUsSection",
  "why-us": "WhyUsSection",

  howwework: "HowWeWorkSection",
  "how-we-work": "HowWeWorkSection",
  servicearea: "ServiceAreaSection",
  "service-area": "ServiceAreaSection",
  faq: "FaqSection",
  contact: "ContactSection",
}

// Default section data as fallback when DB is unavailable
export const DEFAULT_SECTIONS: Pick<PageSection, "section_key" | "title" | "subtitle" | "description" | "is_visible" | "sort_order">[] = [
  { section_key: "hero", title: "DAMBUD TEAM profesjonalne remonty łazienek", subtitle: "Działamy w Warszawie i okolicach", description: "Zamienimy Twoją łazienkę w luksusowe prywatne spa. Profesjonalne projektowanie, najwyższej jakości materiały i wykończenie pod klucz. Gwarancja na wszystkie prace i dokonamy remontu bez stresu i bałaganu.", is_visible: true, sort_order: 1 },
  { section_key: "services", title: "Nasze uslugi", subtitle: "Co robimy najlepiej", description: "Oferujemy szeroki zakres uslug remontowo-wykonczeniowych.", is_visible: true, sort_order: 2 },
  { section_key: "bathroom", title: "Remonty lazienek", subtitle: "Kompleksowe remonty", description: "Wykonujemy kompleksowe remonty lazienek - od prac instalacyjnych hydraulicznych i elektrycznych, przez ukladanie gresu i plytek, az po pelne wykonczenie.", is_visible: true, sort_order: 3 },
  { section_key: "panels", title: "Panele podlogowe, scienne i okladziny", subtitle: "Podlogi i sciany", description: "Ukladamy panele podlogowe i scienne oraz montujemy nowoczesne okladziny scienne do lazienek, kuchni i pomieszczen mieszkalnych.", is_visible: false, sort_order: 4 },
  { section_key: "infrared", title: "Ogrzewanie na podczerwien", subtitle: null, description: "Nowoczesne panele grzewcze na podczerwien - energooszczedne i zdrowe cieplo.", is_visible: false, sort_order: 5 },
  { section_key: "howwework", title: "Jak pracujemy?", subtitle: null, description: "Poznaj nasz sprawdzony proces realizacji zlecen.", is_visible: true, sort_order: 6 },
  { section_key: "whyus", title: "Dlaczego my?", subtitle: null, description: "Poznaj powody, dla ktorych klienci nam ufaja.", is_visible: true, sort_order: 7 },
  { section_key: "servicearea", title: "Obszar dzialania", subtitle: null, description: "Dzialamy na terenie Warszawy i okolic.", is_visible: true, sort_order: 8 },
  { section_key: "faq", title: "Czesto zadawane pytania", subtitle: null, description: "Odpowiedzi na najczesciej zadawane pytania.", is_visible: true, sort_order: 9 },
  { section_key: "contact", title: "Kontakt", subtitle: null, description: "Skontaktuj sie z nami, aby umowic wizyte.", is_visible: true, sort_order: 10 },
]

// Fetch all sections (for homepage rendering)
export async function getPageSections(): Promise<PageSection[]> {
  try {
    const data = await sql`
      SELECT 
        id::text, 
        section_key, 
        title, 
        content as subtitle,
        content as description,
        is_visible, 
        display_order as sort_order,
        metadata as extra_data,
        created_at::text,
        updated_at::text
      FROM page_sections 
      ORDER BY display_order ASC
    `

    if (!data || data.length === 0) {
      return DEFAULT_SECTIONS.map((s, i) => ({
        id: `default-${i}`,
        ...s,
        extra_data: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }))
    }

    return data as PageSection[]
  } catch (error) {
    console.error("Error fetching page sections:", error)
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
    const data = await sql`
      SELECT 
        id::text, 
        section_key, 
        title, 
        content as subtitle,
        content as description,
        is_visible, 
        display_order as sort_order,
        metadata as extra_data,
        created_at::text,
        updated_at::text
      FROM page_sections 
      WHERE is_visible = true
      ORDER BY display_order ASC
    `

    if (!data || data.length === 0) {
      return DEFAULT_SECTIONS.filter(s => s.is_visible).map((s, i) => ({
        id: `default-${i}`,
        ...s,
        extra_data: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }))
    }

    return data as PageSection[]
  } catch (error) {
    console.error("Error fetching visible sections:", error)
    return DEFAULT_SECTIONS.filter(s => s.is_visible).map((s, i) => ({
      id: `default-${i}`,
      ...s,
      extra_data: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }))
  }
}
