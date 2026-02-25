"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Layers, Thermometer, Bath, PaintBucket, Zap, Droplets, Sofa, Hammer, DoorOpen, Wrench,
  Check, ChevronLeft, ChevronRight, Calendar, Clock, Sun, Sunset, Moon,
  Phone, User, Mail, MapPin, FileText, Send, Loader2, CheckCircle, AlertCircle,
  ArrowLeft, ArrowRight, ShieldCheck, Star, BadgeCheck, X, MessageSquareText, Pencil,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/client"
import { submitOrderForm } from "@/app/actions/order"
import Link from "next/link"

const WEB3FORMS_ACCESS_KEY = "688dae4c-1fdd-43b7-8bd1-2c824d52529e"

// ========== DATA ==========

const serviceCategories = [
  {
    id: "podlogi",
    name: "Podłogi",
    fullName: "Podłogi - panele laminowane i winylowe",
    icon: Layers,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    hintTags: [
      "Panele laminowane", "Panele winylowe", "Panele w jodełkę",
      "Demontaż starych paneli", "Wyrównanie podłoża", "Listwy przypodłogowe",
      "Listwa progowa", "Gruntowanie",
    ],
    placeholder: "Opisz czego potrzebujesz, np. ułożyć panele winylowe w salonie 25m2, najpierw usunąć stare panele...",
  },
  {
    id: "ogrzewanie",
    name: "Ogrzewanie",
    fullName: "Ogrzewanie podłogowe na podczerwień",
    icon: Thermometer,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
    hintTags: [
      "Folia grzewcza pod panele", "Mata grzewcza pod płytki",
      "Termostat manualny", "Termostat smart Wi-Fi",
      "Podłączenie do instalacji", "Przygotowanie podłoża",
    ],
    placeholder: "Opisz czego potrzebujesz, np. montaż ogrzewania podłogowego w łazience 8m2 pod płytki z termostatem Wi-Fi...",
  },
  {
    id: "lazienka",
    name: "Łazienki",
    fullName: "Remonty łazienek",
    icon: Bath,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/30",
    hintTags: [
      "Skucie płytek", "Wymiana wanny", "Montaż kabiny prysznicowej",
      "Montaż WC", "Układanie płytek", "Hydroizolacja",
      "Montaż umywalki", "Bateria podtynkowa", "Odpływ liniowy",
      "Sufit podwieszany GK", "Zabudowa stelaża", "Nisza w ścianie",
    ],
    placeholder: "Opisz co chcesz zrobić, np. remont łazienki 5m2 - skucie starych płytek, nowe płytki 60x60, wymiana wanny na kabinę...",
  },
  {
    id: "malowanie",
    name: "Malowanie",
    fullName: "Malowanie i gładzie",
    icon: PaintBucket,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
    hintTags: [
      "Malowanie ścian", "Malowanie sufitów", "Gładź gipsowa",
      "Szpachlowanie ubytków", "Gruntowanie",
    ],
    placeholder: "Opisz co chcesz pomalować, np. malowanie 3 pokoi (ok. 45m2 ścian), sufit w kuchni, wcześniej trzeba zaszpachlować...",
  },
  {
    id: "elektryka",
    name: "Elektryka",
    fullName: "Elektryka - drobne prace",
    icon: Zap,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/30",
    hintTags: [
      "Wymiana gniazdka", "Montaż lampy sufitowej", "Montaż kinkietu",
      "Montaż żyrandola", "Taśma LED", "Diagnostyka usterki",
      "Wymiana bezpiecznika",
    ],
    placeholder: "Opisz czego potrzebujesz, np. wymiana 4 gniazdek w salonie, montaż lampy sufitowej i 3mb taśmy LED w kuchni...",
  },
  {
    id: "hydraulika",
    name: "Hydraulika",
    fullName: "Hydraulika - drobne prace",
    icon: Droplets,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    hintTags: [
      "Wymiana baterii", "Wymiana syfonu", "Podłączenie pralki",
      "Naprawa spłuczki", "Udrożnienie odpływu", "Udrożnienie WC",
      "Silikonowanie",
    ],
    placeholder: "Opisz problem lub usługę, np. cieknie bateria w kuchni, trzeba wymienić na nową + podłączyć zmywarkę...",
  },
  {
    id: "meble",
    name: "Meble",
    fullName: "Montaż mebli i wyposażenia",
    icon: Sofa,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30",
    hintTags: [
      "Szafa", "Komoda", "Łóżko", "Biurko", "Regał",
      "Uchwyt TV", "Karnisz", "Półka", "Lustro", "Kuchnia IKEA",
    ],
    placeholder: "Opisz co trzeba złożyć/zamontować, np. szafa 3-drzwiowa IKEA PAX, łóżko 160x200, 2 szafki nocne i uchwyt TV na ścianę...",
  },
  {
    id: "wiercenie",
    name: "Wiercenie",
    fullName: "Wiercenie i mocowania",
    icon: Hammer,
    color: "text-slate-400",
    bgColor: "bg-slate-500/10",
    borderColor: "border-slate-500/30",
    hintTags: [
      "Wiercenie w betonie", "Wiercenie w płytkach",
      "Akcesoria łazienkowe", "Suszarka łazienkowa", "Kołki i uchwyty",
    ],
    placeholder: "Opisz co trzeba zamocować/wywiercić, np. 6 otworów w betonie na kołki, montaż suszarki łazienkowej i zestawu wieszaków...",
  },
  {
    id: "drzwi-okna",
    name: "Drzwi i okna",
    fullName: "Drzwi, okna, zamki",
    icon: DoorOpen,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    hintTags: [
      "Regulacja drzwi", "Regulacja okna", "Wymiana klamki",
      "Wymiana zamka", "Wymiana uszczelek",
    ],
    placeholder: "Opisz problem, np. drzwi balkonowe nie domykają się, 2 okna do regulacji, wymiana zamka w drzwiach wejściowych...",
  },
  {
    id: "naprawy",
    name: "Drobne naprawy",
    fullName: "Drobne naprawy i serwis domowy",
    icon: Wrench,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    borderColor: "border-teal-500/30",
    hintTags: [
      "Naprawa mebli", "Wymiana silikonów", "Naprawa listew",
      "Montaż wieszaków", "Naprawa progów",
    ],
    placeholder: "Opisz co wymaga naprawy, np. 2 szuflady nie domykają się, wymiana silikonów wokół wanny, naprawa listwy w korytarzu...",
  },
]

const DAYS = ["Pon", "Wt", "Śr", "Czw", "Pt", "Sob", "Nd"]
const MONTHS = [
  "Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec",
  "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień",
]

const TIME_SLOTS = [
  { value: "08:00-10:00", label: "08:00 - 10:00", icon: Sun },
  { value: "10:00-12:00", label: "10:00 - 12:00", icon: Sun },
  { value: "12:00-14:00", label: "12:00 - 14:00", icon: Sun },
  { value: "14:00-16:00", label: "14:00 - 16:00", icon: Sunset },
  { value: "16:00-18:00", label: "16:00 - 18:00", icon: Sunset },
  { value: "18:00-20:00", label: "18:00 - 20:00", icon: Moon },
]

// Category description typed by the customer
interface CategoryDescription {
  categoryId: string
  categoryName: string
  color: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  selectedTags: string[]
}

const STEPS = [
  { number: 1, label: "Usługi", icon: Wrench },
  { number: 2, label: "Termin", icon: Calendar },
  { number: 3, label: "Dane", icon: User },
  { number: 4, label: "Podsumowanie", icon: FileText },
]

// ========== COMPONENT ==========

export default function ZamowFachowcaPage() {
  const [step, setStep] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [categoryDescriptions, setCategoryDescriptions] = useState<CategoryDescription[]>([])
  const [isUrgent, setIsUrgent] = useState(false)

  // Temp state for current category being edited
  const [currentDescription, setCurrentDescription] = useState("")
  const [currentTags, setCurrentTags] = useState<string[]>([])

  // Calendar
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [bookedTimes, setBookedTimes] = useState<string[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  // Customer form
  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [customerAddress, setCustomerAddress] = useState("")
  const [customerMessage, setCustomerMessage] = useState("")
  const [consent, setConsent] = useState(false)

  // Submit
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)
  const [success, setSuccess] = useState(false)

  const supabase = createClient()

  // ========== CATEGORY DESCRIPTION LOGIC ==========

  const openCategory = (catId: string) => {
    if (selectedCategory === catId) {
      setSelectedCategory(null)
      return
    }
    setSelectedCategory(catId)
    // Load existing description if any
    const existing = categoryDescriptions.find((cd) => cd.categoryId === catId)
    if (existing) {
      setCurrentDescription(existing.description)
      setCurrentTags(existing.selectedTags)
    } else {
      setCurrentDescription("")
      setCurrentTags([])
    }
  }

  const toggleTag = (tag: string) => {
    setCurrentTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const saveCurrentCategory = () => {
    if (!selectedCategory) return
    const cat = serviceCategories.find((c) => c.id === selectedCategory)
    if (!cat) return

    // Only save if there's content
    if (currentDescription.trim() === "" && currentTags.length === 0) return

    setCategoryDescriptions((prev) => {
      const others = prev.filter((cd) => cd.categoryId !== selectedCategory)
      return [
        ...others,
        {
          categoryId: selectedCategory,
          categoryName: cat.fullName,
          color: cat.color,
          icon: cat.icon,
          description: currentDescription.trim(),
          selectedTags: currentTags,
        },
      ]
    })
  }

  const removeCategory = (catId: string) => {
    setCategoryDescriptions((prev) => prev.filter((cd) => cd.categoryId !== catId))
    if (selectedCategory === catId) {
      setSelectedCategory(null)
      setCurrentDescription("")
      setCurrentTags([])
    }
  }

  // Auto-save when switching categories
  const handleCategoryClick = (catId: string) => {
    // Save current before switching
    if (selectedCategory && selectedCategory !== catId) {
      saveCurrentCategory()
    }
    openCategory(catId)
  }

  // ========== CALENDAR LOGIC ==========

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startingDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1
    const days: (number | null)[] = []
    for (let i = 0; i < startingDay; i++) days.push(null)
    for (let i = 1; i <= lastDay.getDate(); i++) days.push(i)
    return days
  }

  const isPastDate = (day: number) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return new Date(currentDate.getFullYear(), currentDate.getMonth(), day) < today
  }

  const isWeekend = (day: number) => {
    const d = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).getDay()
    return d === 0 || d === 6
  }

  const isTodayDate = (dateStr: string) => {
    const today = new Date()
    return (
      dateStr ===
      `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
    )
  }

  const isSlotPassed = (slotValue: string, dateStr: string) => {
    if (!isTodayDate(dateStr)) return false
    const now = new Date()
    const [startTime] = slotValue.split("-")
    const [hours] = startTime.split(":").map(Number)
    return now.getHours() >= hours
  }

  const fetchBookedTimes = async (dateStr: string) => {
    setLoadingSlots(true)
    try {
      const { data } = await supabase
        .from("bookings")
        .select("preferred_time")
        .eq("preferred_date", dateStr)
        .in("status", ["pending", "confirmed"])
      if (data) {
        setBookedTimes(data.map((b) => b.preferred_time).filter(Boolean))
      } else {
        setBookedTimes([])
      }
    } catch {
      setBookedTimes([])
    }
    setLoadingSlots(false)
  }

  const handleDateClick = (day: number) => {
    if (isPastDate(day)) return
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    setSelectedDate(dateStr)
    setSelectedTime("")
    fetchBookedTimes(dateStr)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
  }

  // ========== SUBMIT ==========

  const generateSummaryText = () => {
    let summary = "=== ZAMÓWIENIE FACHOWCA ===\n\n"
    summary += "OPIS ZLECENIA OD KLIENTA:\n"
    summary += "-".repeat(40) + "\n"
    categoryDescriptions.forEach((cd) => {
      summary += `\n[${cd.categoryName}]\n`
      if (cd.selectedTags.length > 0) {
        summary += `Wybrane podpowiedzi: ${cd.selectedTags.join(", ")}\n`
      }
      if (cd.description) {
        summary += `Opis klienta: ${cd.description}\n`
      }
    })
    summary += "\n" + "-".repeat(40) + "\n"
    summary += `Wycena: INDYWIDUALNA - do ustalenia\n`
    if (isUrgent) summary += `UWAGA: Klient zaznaczył PILNE/AWARIA\n`
    if (selectedDate) summary += `\nTermin: ${formatDate(selectedDate)}`
    if (selectedTime) summary += `, godz. ${selectedTime.replace("-", " - ")}`
    summary += `\nAdres: ${customerAddress}\n`
    if (customerMessage) summary += `Dodatkowy opis: ${customerMessage}\n`
    return summary
  }

  const handleSubmit = async () => {
    if (!consent) {
      setSubmitStatus({ type: "error", message: "Musisz wyrazić zgodę na przetwarzanie danych." })
      return
    }
    setIsSubmitting(true)
    setSubmitStatus(null)

    const summaryText = generateSummaryText()
    const servicesList = categoryDescriptions.map((cd) => {
      const parts = [cd.categoryName]
      if (cd.selectedTags.length > 0) parts.push(`(${cd.selectedTags.join(", ")})`)
      if (cd.description) parts.push(`- ${cd.description}`)
      return parts.join(" ")
    }).join(" | ")

    try {
      // Web3Forms
      const web3Response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nowe zamówienie fachowca - ${customerName}`,
          from_name: "Złota Rączka - Zamów Fachowca",
          name: customerName,
          phone: customerPhone,
          email: customerEmail || "Nie podano",
          address: customerAddress,
          message: customerMessage || "Brak dodatkowego opisu",
          order_details: summaryText,
          services: servicesList,
          preferred_date: selectedDate ? formatDate(selectedDate) : "Nie wybrano",
          preferred_time: selectedTime ? selectedTime.replace("-", " - ") : "Nie wybrano",
          urgency: isUrgent ? "PILNE" : "Standardowa",
        }),
      })

      const web3Result = await web3Response.json()

      // Supabase + email via server action
      await submitOrderForm({
        name: customerName,
        phone: customerPhone,
        email: customerEmail,
        address: customerAddress,
        message: customerMessage,
        services: servicesList,
        preferredDate: selectedDate || "",
        preferredTime: selectedTime || "",
        urgency: isUrgent ? "Pilna" : "Standardowa",
        totalEstimate: "Wycena indywidualna",
      })

      if (web3Result.success) {
        // Google Ads conversion tracking
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "conversion", {
            send_to: "AW-10953195902/2fD4COvx5_wbEP6C8uYo",
          })
        }
        setSuccess(true)
      } else {
        setSubmitStatus({ type: "error", message: "Nie udało się wysłać. Spróbuj ponownie lub zadzwoń." })
      }
    } catch {
      setSubmitStatus({ type: "error", message: "Wystąpił błąd. Spróbuj ponownie lub zadzwoń pod +48 453 633 382." })
    }

    setIsSubmitting(false)
  }

  // ========== VALIDATION ==========

  const canGoToStep2 = categoryDescriptions.length > 0 || (selectedCategory !== null && (currentDescription.trim().length > 0 || currentTags.length > 0))
  const canGoToStep3 = true // termin opcjonalny
  const canGoToStep4 = customerName.trim() !== "" && customerPhone.trim() !== "" && customerAddress.trim() !== ""

  // Save current category before going to next step
  const handleNextStep = () => {
    if (step === 1 && selectedCategory) {
      saveCurrentCategory()
    }
    setStep(step + 1)
  }

  // ========== SUCCESS SCREEN ==========

  if (success) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-background flex items-center justify-center p-4 pt-32">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
            <Card className="max-w-lg w-full text-center border-green-500/30 bg-green-500/5">
              <CardContent className="pt-10 pb-10">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
                <h2 className="text-3xl font-bold mb-3 text-green-500">Zamówienie wysłane!</h2>
                <p className="text-lg text-foreground mb-2">Dziękujemy za zamówienie fachowca.</p>
                <p className="text-muted-foreground mb-8">
                  Skontaktujemy się z Tobą telefonicznie w ciągu 24 godzin, aby potwierdzić szczegóły i przygotować wycenę.
                </p>
                <div className="bg-zinc-800/50 rounded-lg p-4 mb-8 text-left">
                  <h3 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wide">Co dalej?</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">1.</span>
                      <span>Otrzymasz telefon z indywidualną wyceną</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">2.</span>
                      <span>Ustalimy dokładny termin i szczegóły</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">3.</span>
                      <span>Fachowiec przyjedzie w umówionym terminie</span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <Button
                    onClick={() => {
                      setSuccess(false)
                      setStep(1)
                      setCategoryDescriptions([])
                      setSelectedCategory(null)
                      setCurrentDescription("")
                      setCurrentTags([])
                      setSelectedDate(null)
                      setSelectedTime("")
                      setCustomerName("")
                      setCustomerPhone("")
                      setCustomerEmail("")
                      setCustomerAddress("")
                      setCustomerMessage("")
                      setConsent(false)
                      setIsUrgent(false)
                    }}
                    className="w-full"
                    size="lg"
                  >
                    Zamów kolejną usługę
                  </Button>
                  <Link href="/">
                    <Button variant="outline" className="w-full bg-transparent" size="lg">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Wróć na stronę główną
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
        <Footer />
      </>
    )
  }

  // ========== MAIN RENDER ==========

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
              Szybkie zamawianie
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-3 text-balance">
              Zamów <span className="text-primary">fachowca</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Wybierz kategorię, opisz czego potrzebujesz i zostaw dane. Skontaktujemy się z indywidualną wyceną.
            </p>
          </motion.div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between max-w-xl mx-auto">
              {STEPS.map((s, i) => {
                const isActive = step === s.number
                const isDone = step > s.number
                const Icon = s.icon
                return (
                  <React.Fragment key={s.number}>
                    <button
                      onClick={() => {
                        if (isDone) {
                          if (step === 1 && selectedCategory) saveCurrentCategory()
                          setStep(s.number)
                        }
                      }}
                      className={`flex flex-col items-center gap-1.5 transition-all ${isDone ? "cursor-pointer" : "cursor-default"}`}
                      disabled={!isDone && !isActive}
                      aria-label={`Krok ${s.number}: ${s.label}`}
                    >
                      <div
                        className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                          isActive
                            ? "bg-primary border-primary text-primary-foreground"
                            : isDone
                              ? "bg-green-500/20 border-green-500 text-green-500"
                              : "bg-secondary border-border text-muted-foreground"
                        }`}
                      >
                        {isDone ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                      </div>
                      <span
                        className={`text-xs md:text-sm font-medium ${
                          isActive ? "text-primary" : isDone ? "text-green-500" : "text-muted-foreground"
                        }`}
                      >
                        {s.label}
                      </span>
                    </button>
                    {i < STEPS.length - 1 && (
                      <div
                        className={`flex-1 h-0.5 mx-2 rounded-full transition-colors ${
                          step > s.number ? "bg-green-500" : "bg-border"
                        }`}
                      />
                    )}
                  </React.Fragment>
                )
              })}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 min-w-0">
              <AnimatePresence mode="wait">
                {/* ========== STEP 1: SERVICES ========== */}
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                    {/* Category tiles */}
                    <h2 className="text-xl font-semibold mb-2">Czego potrzebujesz?</h2>
                    <p className="text-sm text-muted-foreground mb-4">
                      Wybierz kategorię i opisz swoimi słowami co trzeba zrobić. Możesz wybrać kilka kategorii.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
                      {serviceCategories.map((cat) => {
                        const Icon = cat.icon
                        const isActive = selectedCategory === cat.id
                        const hasDescription = categoryDescriptions.some((cd) => cd.categoryId === cat.id)
                        return (
                          <button
                            key={cat.id}
                            onClick={() => handleCategoryClick(cat.id)}
                            className={`relative p-3 md:p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all text-center ${
                              isActive
                                ? `${cat.bgColor} ${cat.borderColor}`
                                : hasDescription
                                  ? `bg-card border-green-500/30`
                                  : "border-border hover:border-primary/30 bg-card"
                            }`}
                          >
                            {hasDescription && (
                              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-green-500" />
                            )}
                            <div className={`w-10 h-10 rounded-lg ${cat.bgColor} flex items-center justify-center`}>
                              <Icon className={`h-5 w-5 ${cat.color}`} />
                            </div>
                            <span className="text-xs md:text-sm font-medium leading-tight">{cat.name}</span>
                          </button>
                        )
                      })}
                    </div>

                    {/* Category detail panel */}
                    <AnimatePresence mode="wait">
                      {selectedCategory && (
                        <motion.div
                          key={selectedCategory}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          {(() => {
                            const cat = serviceCategories.find((c) => c.id === selectedCategory)
                            if (!cat) return null
                            return (
                              <Card className="bg-zinc-900/50 border-zinc-800">
                                <CardHeader className="pb-3">
                                  <CardTitle className="flex items-center gap-3 text-lg">
                                    <div className={`w-10 h-10 ${cat.bgColor} rounded-lg flex items-center justify-center`}>
                                      <cat.icon className={`h-5 w-5 ${cat.color}`} />
                                    </div>
                                    {cat.fullName}
                                  </CardTitle>
                                  <CardDescription>
                                    Kliknij podpowiedzi lub opisz własnymi słowami czego potrzebujesz
                                  </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  {/* Hint tags */}
                                  <div>
                                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                                      Podpowiedzi - kliknij co pasuje:
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                      {cat.hintTags.map((tag) => {
                                        const isSelected = currentTags.includes(tag)
                                        return (
                                          <button
                                            key={tag}
                                            onClick={() => toggleTag(tag)}
                                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                                              isSelected
                                                ? `${cat.bgColor} ${cat.borderColor} border ${cat.color}`
                                                : "bg-zinc-800/70 border border-zinc-700 text-muted-foreground hover:border-zinc-500 hover:text-foreground"
                                            }`}
                                          >
                                            {isSelected && <Check className="inline h-3.5 w-3.5 mr-1 -mt-0.5" />}
                                            {tag}
                                          </button>
                                        )
                                      })}
                                    </div>
                                  </div>

                                  {/* Free text description */}
                                  <div>
                                    <Label className="text-foreground flex items-center gap-2 mb-2">
                                      <Pencil className="h-4 w-4 text-primary" />
                                      Opisz szczegóły
                                    </Label>
                                    <Textarea
                                      placeholder={cat.placeholder}
                                      value={currentDescription}
                                      onChange={(e) => setCurrentDescription(e.target.value)}
                                      className="min-h-[120px] bg-zinc-800/50 border-zinc-700 focus:border-primary"
                                    />
                                    <p className="text-xs text-muted-foreground mt-2">
                                      Im więcej szczegółów podasz, tym dokładniejsza będzie wycena.
                                    </p>
                                  </div>

                                  {/* Save button */}
                                  <Button
                                    onClick={() => {
                                      saveCurrentCategory()
                                      setSelectedCategory(null)
                                    }}
                                    disabled={currentDescription.trim() === "" && currentTags.length === 0}
                                    className="w-full gap-2"
                                  >
                                    <Check className="h-4 w-4" />
                                    Zapisz i dodaj do zamówienia
                                  </Button>
                                </CardContent>
                              </Card>
                            )
                          })()}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Saved category descriptions */}
                    {categoryDescriptions.length > 0 && (
                      <div className="mt-6">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                          Twoje zlecenie ({categoryDescriptions.length} {categoryDescriptions.length === 1 ? "kategoria" : categoryDescriptions.length < 5 ? "kategorie" : "kategorii"})
                        </h3>
                        <div className="space-y-3">
                          {categoryDescriptions.map((cd) => {
                            const CatIcon = cd.icon
                            return (
                              <div key={cd.categoryId} className="p-4 rounded-xl bg-card border border-border">
                                <div className="flex items-start justify-between gap-3 mb-2">
                                  <div className="flex items-center gap-2">
                                    <CatIcon className={`h-5 w-5 ${cd.color} shrink-0`} />
                                    <span className="font-semibold text-sm">{cd.categoryName}</span>
                                  </div>
                                  <div className="flex items-center gap-1 shrink-0">
                                    <button
                                      onClick={() => handleCategoryClick(cd.categoryId)}
                                      className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                                      aria-label="Edytuj"
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      onClick={() => removeCategory(cd.categoryId)}
                                      className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                                      aria-label="Usun"
                                    >
                                      <X className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                                {cd.selectedTags.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5 mb-2">
                                    {cd.selectedTags.map((tag) => (
                                      <span key={tag} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                                {cd.description && (
                                  <p className="text-sm text-muted-foreground leading-relaxed">
                                    {cd.description}
                                  </p>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Urgency toggle */}
                    <div className="mt-6">
                      <button
                        onClick={() => setIsUrgent(!isUrgent)}
                        className={`w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all ${
                          isUrgent ? "bg-red-500/10 border-red-500/30" : "bg-card border-border hover:border-red-500/20"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${isUrgent ? "bg-red-500 border-red-500" : "border-muted-foreground/30"}`}>
                            {isUrgent && <Check className="h-3 w-3 text-foreground" />}
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-semibold text-red-500">Pilne / Awaria 24h</p>
                            <p className="text-xs text-muted-foreground">Szybsza reakcja - dokładną wycenę ustalimy telefonicznie</p>
                          </div>
                        </div>
                      </button>
                    </div>

                    {/* Info box */}
                    <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20">
                      <div className="flex items-start gap-3">
                        <MessageSquareText className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Indywidualna wycena</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Na podstawie Twojego opisu przygotujemy dokładną wycenę i skontaktujemy się telefonicznie.
                            Ceny znajdziesz również w naszym{" "}
                            <Link href="/cennik" className="text-primary hover:underline">cenniku</Link>.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ========== STEP 2: CALENDAR ========== */}
                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                    <h2 className="text-xl font-semibold mb-4">Kiedy mamy przyjechać?</h2>
                    <p className="text-sm text-muted-foreground mb-6">
                      Wybierz preferowany termin. Potwierdzimy dostępność telefonicznie.
                    </p>

                    <Card className="mb-6">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <Calendar className="h-5 w-5 text-primary" />
                            {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
                          </CardTitle>
                          <div className="flex gap-2">
                            <Button variant="outline" size="icon" onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>
                              <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="icon" onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-7 gap-1 mb-2">
                          {DAYS.map((day) => (
                            <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                              {day}
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                          {getDaysInMonth().map((day, index) => {
                            if (day === null) return <div key={`empty-${index}`} className="aspect-square" />
                            const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                            const isPast = isPastDate(day)
                            const weekend = isWeekend(day)
                            const isSelected = selectedDate === dateStr
                            const todayCheck = new Date().toISOString().split("T")[0] === dateStr

                            return (
                              <button
                                key={day}
                                onClick={() => handleDateClick(day)}
                                disabled={isPast}
                                className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all relative
                                  ${isPast ? "text-muted-foreground/30 cursor-not-allowed" : "hover:bg-primary/20 cursor-pointer"}
                                  ${isSelected ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}
                                  ${todayCheck && !isSelected ? "ring-2 ring-primary/50" : ""}
                                  ${weekend && !isPast && !isSelected ? "text-primary/70" : ""}
                                `}
                              >
                                {day}
                                {!isPast && <span className={`absolute bottom-1 w-1 h-1 rounded-full ${isSelected ? "bg-primary-foreground" : "bg-green-500"}`} />}
                              </button>
                            )
                          })}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Time slots */}
                    {selectedDate && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                              <Clock className="h-5 w-5 text-primary" />
                              Preferowana godzina
                            </CardTitle>
                            <CardDescription>{formatDate(selectedDate)}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            {loadingSlots ? (
                              <div className="flex items-center justify-center py-8">
                                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                                <span className="ml-2 text-muted-foreground">Sprawdzanie dostępności...</span>
                              </div>
                            ) : (
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {TIME_SLOTS.filter(
                                  (slot) => !bookedTimes.includes(slot.value) && !isSlotPassed(slot.value, selectedDate!)
                                ).map((slot) => {
                                  const Icon = slot.icon
                                  const isActive = selectedTime === slot.value
                                  return (
                                    <button
                                      key={slot.value}
                                      onClick={() => setSelectedTime(slot.value)}
                                      className={`p-4 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-2 ${
                                        isActive
                                          ? "bg-primary text-primary-foreground border-primary"
                                          : "border-border hover:border-primary hover:bg-primary/5"
                                      }`}
                                    >
                                      <Icon className={`h-5 w-5 ${isActive ? "text-primary-foreground" : "text-primary"}`} />
                                      <span className="font-semibold text-sm">{slot.label}</span>
                                    </button>
                                  )
                                })}
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {/* ========== STEP 3: CUSTOMER DATA ========== */}
                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                    <h2 className="text-xl font-semibold mb-4">Twoje dane</h2>

                    <Card>
                      <CardContent className="pt-6 space-y-5">
                        <div>
                          <Label htmlFor="order-name" className="text-foreground">
                            Imię i nazwisko <span className="text-destructive">*</span>
                          </Label>
                          <Input
                            id="order-name"
                            placeholder="Jan Kowalski"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="mt-1.5 bg-secondary border-border"
                            required
                            autoComplete="name"
                          />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <Label htmlFor="order-phone" className="text-foreground">
                              Telefon <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              id="order-phone"
                              type="tel"
                              placeholder="+48 123 456 789"
                              value={customerPhone}
                              onChange={(e) => setCustomerPhone(e.target.value)}
                              className="mt-1.5 bg-secondary border-border"
                              required
                              autoComplete="tel"
                            />
                          </div>
                          <div>
                            <Label htmlFor="order-email" className="text-foreground">
                              Email (opcjonalnie)
                            </Label>
                            <Input
                              id="order-email"
                              type="email"
                              placeholder="jan@przyklad.pl"
                              value={customerEmail}
                              onChange={(e) => setCustomerEmail(e.target.value)}
                              className="mt-1.5 bg-secondary border-border"
                              autoComplete="email"
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="order-address" className="text-foreground">
                            Adres / dzielnica <span className="text-destructive">*</span>
                          </Label>
                          <Input
                            id="order-address"
                            placeholder="np. Mokotów, ul. Przykładowa 15"
                            value={customerAddress}
                            onChange={(e) => setCustomerAddress(e.target.value)}
                            className="mt-1.5 bg-secondary border-border"
                            required
                            autoComplete="street-address"
                          />
                        </div>

                        <div>
                          <Label htmlFor="order-message" className="text-foreground">
                            Dodatkowe uwagi (opcjonalnie)
                          </Label>
                          <Textarea
                            id="order-message"
                            placeholder="Np. preferujesz kontakt SMS, masz psa, klucze u sąsiada..."
                            value={customerMessage}
                            onChange={(e) => setCustomerMessage(e.target.value)}
                            className="mt-1.5 bg-secondary border-border min-h-[100px]"
                          />
                        </div>

                        <div className="space-y-3 p-4 bg-secondary/50 rounded-lg border border-border">
                          <div className="flex items-start gap-3">
                            <Checkbox
                              id="order-consent"
                              checked={consent}
                              onCheckedChange={(checked) => setConsent(checked === true)}
                              className="mt-0.5 shrink-0 border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                            />
                            <Label htmlFor="order-consent" className="text-sm text-foreground cursor-pointer leading-relaxed">
                              Wyrażam zgodę na przetwarzanie moich danych osobowych w celu realizacji zamówienia i kontaktu zwrotnego.
                              <span className="text-destructive ml-1">*</span>
                            </Label>
                          </div>
                          <div className="flex items-center gap-3 pl-7 text-sm">
                            <Link href="/polityka-prywatnosci" className="text-primary hover:underline" target="_blank">
                              Polityka Prywatności
                            </Link>
                            <span className="text-muted-foreground">{"•"}</span>
                            <Link href="/rodo" className="text-primary hover:underline" target="_blank">
                              RODO
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* ========== STEP 4: SUMMARY ========== */}
                {step === 4 && (
                  <motion.div key="step4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                    <h2 className="text-xl font-semibold mb-4">Podsumowanie zamówienia</h2>

                    {/* Services summary */}
                    <Card className="mb-4 bg-zinc-900/50 border-zinc-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Wrench className="h-5 w-5 text-primary" />
                          Opis zlecenia
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {categoryDescriptions.map((cd) => {
                            const CatIcon = cd.icon
                            return (
                              <div key={cd.categoryId} className="pb-4 border-b border-zinc-800 last:border-0 last:pb-0">
                                <div className="flex items-center gap-2 mb-2">
                                  <CatIcon className={`h-5 w-5 ${cd.color} shrink-0`} />
                                  <span className="font-semibold text-sm">{cd.categoryName}</span>
                                </div>
                                {cd.selectedTags.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5 mb-2">
                                    {cd.selectedTags.map((tag) => (
                                      <span key={tag} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                                {cd.description && (
                                  <p className="text-sm text-muted-foreground leading-relaxed">{cd.description}</p>
                                )}
                              </div>
                            )
                          })}
                        </div>
                        <div className="mt-4 pt-3 border-t border-zinc-700">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Wycena:</span>
                            <span className="font-semibold text-primary">Indywidualna - ustalimy telefonicznie</span>
                          </div>
                          {isUrgent && (
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="outline" className="border-red-500/30 text-red-500">
                                Pilne / Awaria
                              </Badge>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Date/time summary */}
                    <Card className="mb-4 bg-zinc-900/50 border-zinc-800">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-3">
                          <Calendar className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm font-medium">
                              {selectedDate ? formatDate(selectedDate) : "Termin do ustalenia telefonicznie"}
                            </p>
                            {selectedTime && (
                              <p className="text-xs text-muted-foreground">
                                Godzina: {selectedTime.replace("-", " - ")}
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Customer summary */}
                    <Card className="mb-6 bg-zinc-900/50 border-zinc-800">
                      <CardContent className="pt-6 space-y-2">
                        <div className="flex items-center gap-3">
                          <User className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="text-sm">{customerName}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="text-sm">{customerPhone}</span>
                        </div>
                        {customerEmail && (
                          <div className="flex items-center gap-3">
                            <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                            <span className="text-sm">{customerEmail}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-3">
                          <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="text-sm">{customerAddress}</span>
                        </div>
                        {customerMessage && (
                          <div className="flex items-start gap-3 pt-2 border-t border-zinc-800">
                            <FileText className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{customerMessage}</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Status messages */}
                    {submitStatus && (
                      <div
                        className={`mb-4 p-4 rounded-lg flex items-center gap-3 ${
                          submitStatus.type === "success"
                            ? "bg-green-500/10 border border-green-500/30 text-green-400"
                            : "bg-destructive/10 border border-destructive/30 text-destructive"
                        }`}
                        role="alert"
                      >
                        {submitStatus.type === "success" ? (
                          <CheckCircle className="w-5 h-5 shrink-0" />
                        ) : (
                          <AlertCircle className="w-5 h-5 shrink-0" />
                        )}
                        <p className="text-sm">{submitStatus.message}</p>
                      </div>
                    )}

                    <p className="text-xs text-muted-foreground mb-4 text-center">
                      Dokładną wycenę przygotujemy indywidualnie i potwierdzimy telefonicznie.
                    </p>

                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting || !consent}
                      className="w-full gap-2"
                      size="lg"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Wysyłanie zamówienia...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Wyślij zapytanie
                        </>
                      )}
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between mt-8">
                <Button
                  variant="outline"
                  className="bg-transparent gap-2"
                  onClick={() => {
                    if (step === 1 && selectedCategory) saveCurrentCategory()
                    setStep(Math.max(1, step - 1))
                  }}
                  disabled={step === 1}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Wstecz
                </Button>
                {step < 4 && (
                  <Button
                    className="gap-2"
                    onClick={handleNextStep}
                    disabled={
                      (step === 1 && !canGoToStep2) ||
                      (step === 2 && !canGoToStep3) ||
                      (step === 3 && !canGoToStep4)
                    }
                  >
                    Dalej
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* ========== SIDEBAR ========== */}
            <div className="space-y-4">
              {/* Mini summary */}
              <Card className="sticky top-28 bg-zinc-900/50 border-zinc-800">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Twoje zamówienie</CardTitle>
                </CardHeader>
                <CardContent>
                  {categoryDescriptions.length === 0 ? (
                    <div className="text-center py-6">
                      <MessageSquareText className="h-8 w-8 text-muted-foreground/30 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Wybierz kategorie i opisz czego potrzebujesz
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-3 max-h-64 overflow-y-auto scrollbar-thin">
                        {categoryDescriptions.map((cd) => {
                          const CatIcon = cd.icon
                          return (
                            <div key={cd.categoryId} className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700">
                              <div className="flex items-center gap-2 mb-1.5">
                                <CatIcon className={`h-4 w-4 ${cd.color} shrink-0`} />
                                <span className="text-xs font-semibold truncate">{cd.categoryName}</span>
                              </div>
                              {cd.selectedTags.length > 0 && (
                                <div className="flex flex-wrap gap-1 mb-1.5">
                                  {cd.selectedTags.slice(0, 3).map((tag) => (
                                    <span key={tag} className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-medium">
                                      {tag}
                                    </span>
                                  ))}
                                  {cd.selectedTags.length > 3 && (
                                    <span className="text-[10px] text-muted-foreground">+{cd.selectedTags.length - 3}</span>
                                  )}
                                </div>
                              )}
                              {cd.description && (
                                <p className="text-[11px] text-muted-foreground line-clamp-2">{cd.description}</p>
                              )}
                            </div>
                          )
                        })}
                      </div>
                      <div className="mt-3 pt-3 border-t border-zinc-700">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Wycena:</span>
                          <span className="font-semibold text-primary">Indywidualna</span>
                        </div>
                        {isUrgent && (
                          <Badge variant="outline" className="mt-2 border-red-500/30 text-red-500 text-xs">
                            Pilne / Awaria
                          </Badge>
                        )}
                      </div>
                    </>
                  )}

                  {/* Selected date/time */}
                  {selectedDate && (
                    <div className="mt-4 pt-3 border-t border-zinc-700">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>{formatDate(selectedDate)}</span>
                      </div>
                      {selectedTime && (
                        <div className="flex items-center gap-2 text-sm mt-1">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>{selectedTime.replace("-", " - ")}</span>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Cennik link */}
              <Card className="bg-zinc-900/50 border-zinc-800">
                <CardContent className="pt-6">
                  <Link href="/cennik">
                    <Button variant="outline" className="w-full bg-transparent border-primary/30 hover:bg-primary/10">
                      <FileText className="mr-2 h-4 w-4 text-primary" />
                      Zobacz pełny cennik
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Trust badges */}
              <Card className="bg-zinc-900/50 border-zinc-800">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-5 w-5 text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Gwarancja na usługi</p>
                      <p className="text-xs text-muted-foreground">12 miesięcy gwarancji</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Star className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Doświadczeni fachowcy</p>
                      <p className="text-xs text-muted-foreground">Ponad 1000 realizacji</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center shrink-0">
                      <BadgeCheck className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Darmowa wycena</p>
                      <p className="text-xs text-muted-foreground">Wycena przed rozpoczęciem</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-zinc-700">
                    <a href="tel:+48453633382" className="flex items-center gap-3 group" onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}>
                      <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shrink-0">
                        <Phone className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium group-hover:text-primary transition-colors">+48 453 633 382</p>
                        <p className="text-xs text-muted-foreground">Zadzwoń, jeśli masz pytania</p>
                      </div>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
