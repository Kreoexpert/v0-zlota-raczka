"use client"

import React, { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Layers, Thermometer, Bath, PaintBucket, Zap, Droplets, Sofa, Hammer, DoorOpen, Wrench,
  Check, ChevronLeft, ChevronRight, Calendar, Clock, Sun, Sunset, Moon,
  Phone, User, Mail, MapPin, FileText, Send, Loader2, CheckCircle, AlertCircle,
  ArrowLeft, ArrowRight, ShieldCheck, Star, BadgeCheck, HelpCircle, Calculator,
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
    name: "Podlogi",
    fullName: "Podlogi - panele laminowane i winylowe",
    icon: Layers,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    services: [
      { id: "panele-laminowane-proste", name: "Panele laminowane (uklad prosty)", price: 55, unit: "m\u00B2" },
      { id: "panele-laminowane-trudne", name: "Panele laminowane (duzo docinek)", price: 65, unit: "m\u00B2" },
      { id: "panele-winylowe-click", name: "Panele winylowe na click", price: 65, unit: "m\u00B2" },
      { id: "panele-winylowe-klejone", name: "Panele winylowe klejone", price: 80, unit: "m\u00B2" },
      { id: "panele-winylowe-jodelka", name: "Panele winylowe w jodelke", price: 95, unit: "m\u00B2" },
      { id: "demontaz-paneli", name: "Demontaz starych paneli / wykladziny", price: 15, unit: "m\u00B2" },
      { id: "gruntowanie-podlogi", name: "Gruntowanie podloza", price: 8, unit: "m\u00B2" },
      { id: "wyrownianie-podlogi", name: "Wyrownanie podloza (masa)", price: 35, unit: "m\u00B2" },
      { id: "listwy-przypodlogowe", name: "Montaz listew przypodlogowych", price: 30, unit: "mb" },
      { id: "listwa-progowa", name: "Montaz listwy progowej", price: 35, unit: "szt." },
    ],
  },
  {
    id: "ogrzewanie",
    name: "Ogrzewanie",
    fullName: "Ogrzewanie podlogowe na podczerwien",
    icon: Thermometer,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
    services: [
      { id: "folia-grzewcza", name: "Montaz folii grzewczej (pod panele)", price: 80, unit: "m\u00B2" },
      { id: "mata-grzewcza", name: "Montaz mat grzewczych (pod plytki)", price: 95, unit: "m\u00B2" },
      { id: "przygotowanie-ogrzewanie", name: "Przygotowanie podloza", price: 15, unit: "m\u00B2" },
      { id: "termostat-manualny", name: "Montaz termostatu manualnego", price: 150, unit: "szt." },
      { id: "termostat-wifi", name: "Montaz termostatu smart Wi-Fi", price: 250, unit: "szt." },
      { id: "podlaczenie-elektryczne", name: "Podlaczenie do instalacji elektrycznej", price: 200, unit: "szt." },
    ],
  },
  {
    id: "lazienka",
    name: "Lazienki",
    fullName: "Remonty lazienek - pelny cennik",
    icon: Bath,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/30",
    services: [
      { id: "skucie-scienne", name: "Skucie plytek sciennych", price: 70, unit: "m\u00B2" },
      { id: "skucie-podlogowe", name: "Skucie plytek podlogowych", price: 85, unit: "m\u00B2" },
      { id: "demontaz-wanny", name: "Demontaz wanny", price: 325, unit: "szt." },
      { id: "demontaz-kabiny", name: "Demontaz kabiny", price: 275, unit: "szt." },
      { id: "demontaz-wc", name: "Demontaz WC", price: 200, unit: "szt." },
      { id: "nowy-punkt-wodkan", name: "Nowy punkt wod-kan", price: 750, unit: "szt." },
      { id: "montaz-stelaza-wc", name: "Montaz stelaza WC", price: 750, unit: "szt." },
      { id: "montaz-wanny", name: "Montaz wanny", price: 800, unit: "szt." },
      { id: "montaz-kabiny-prysznic", name: "Montaz kabiny prysznicowej", price: 700, unit: "szt." },
      { id: "montaz-odplyw-liniowy", name: "Montaz odplywu liniowego", price: 550, unit: "szt." },
      { id: "montaz-bateria-podtynkowa", name: "Montaz baterii podtynkowej", price: 550, unit: "szt." },
      { id: "montaz-umywalka-szafka", name: "Montaz umywalki z szafka", price: 600, unit: "szt." },
      { id: "gruntowanie-lazienka", name: "Gruntowanie", price: 20, unit: "m\u00B2" },
      { id: "hydroizolacja", name: "Hydroizolacja", price: 45, unit: "m\u00B2" },
      { id: "wyrownianie-scian-laz", name: "Wyrownanie scian", price: 65, unit: "m\u00B2" },
      { id: "wylewka-lazienka", name: "Wylewka", price: 70, unit: "m\u00B2" },
      { id: "plytki-do-60x60", name: "Plytki do 60x60", price: 140, unit: "m\u00B2" },
      { id: "plytki-60x60", name: "Plytki 60x60", price: 170, unit: "m\u00B2" },
      { id: "plytki-120x60", name: "Plytki 120x60", price: 225, unit: "m\u00B2" },
      { id: "mozaika", name: "Mozaika", price: 285, unit: "m\u00B2" },
      { id: "fugowanie", name: "Fugowanie", price: 35, unit: "m\u00B2" },
      { id: "silikonowanie-lazienka", name: "Silikonowanie", price: 32, unit: "mb" },
      { id: "sufit-gk", name: "Sufit GK", price: 185, unit: "m\u00B2" },
      { id: "zabudowa-stelaza", name: "Zabudowa stelaza", price: 600, unit: "szt." },
      { id: "zabudowa-wanny", name: "Zabudowa wanny", price: 650, unit: "szt." },
      { id: "nisza-lazienka", name: "Nisza", price: 700, unit: "szt." },
    ],
  },
  {
    id: "malowanie",
    name: "Malowanie",
    fullName: "Malowanie i gladzie",
    icon: PaintBucket,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
    services: [
      { id: "malowanie-scian", name: "Malowanie scian (2 warstwy)", price: 28, unit: "m\u00B2" },
      { id: "malowanie-sufitow", name: "Malowanie sufitow (2 warstwy)", price: 32, unit: "m\u00B2" },
      { id: "gruntowanie-malowanie", name: "Gruntowanie przed malowaniem", price: 6, unit: "m\u00B2" },
      { id: "szpachlowanie", name: "Szpachlowanie drobnych ubytkow", price: 25, unit: "m\u00B2" },
      { id: "gladz-gipsowa", name: "Gladz gipsowa (kompleksowo)", price: 45, unit: "m\u00B2" },
    ],
  },
  {
    id: "elektryka",
    name: "Elektryka",
    fullName: "Elektryka - drobne prace",
    icon: Zap,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/30",
    services: [
      { id: "gniazdko-wlacznik", name: "Wymiana gniazdka / wlacznika", price: 90, unit: "szt." },
      { id: "lampa-sufitowa", name: "Montaz lampy sufitowej", price: 140, unit: "szt." },
      { id: "kinkiet", name: "Montaz kinkietu", price: 120, unit: "szt." },
      { id: "zyrandol", name: "Montaz zyrandola", price: 220, unit: "szt." },
      { id: "tasma-led", name: "Montaz tasmy LED", price: 45, unit: "mb" },
      { id: "diagnostyka-elektryka", name: "Diagnostyka usterki", price: 180, unit: "szt." },
      { id: "bezpiecznik", name: "Wymiana bezpiecznika", price: 120, unit: "szt." },
    ],
  },
  {
    id: "hydraulika",
    name: "Hydraulika",
    fullName: "Hydraulika - drobne prace",
    icon: Droplets,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    services: [
      { id: "bateria", name: "Wymiana baterii kuchennej/lazienkowej", price: 150, unit: "szt." },
      { id: "syfon", name: "Wymiana syfonu", price: 100, unit: "szt." },
      { id: "pralka-zmywarka", name: "Podlaczenie pralki lub zmywarki", price: 160, unit: "szt." },
      { id: "splluczka", name: "Naprawa splluczki WC", price: 170, unit: "szt." },
      { id: "udroznienie-zlew", name: "Udroznienie odplywu", price: 150, unit: "szt." },
      { id: "udroznienie-wc", name: "Udroznienie WC", price: 250, unit: "szt." },
      { id: "silikonowanie-hydraulika", name: "Silikonowanie (wanna/kabina)", price: 40, unit: "mb" },
    ],
  },
  {
    id: "meble",
    name: "Meble",
    fullName: "Montaz mebli i wyposazenia",
    icon: Sofa,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30",
    services: [
      { id: "krzeslo", name: "Krzeslo / taboret", price: 50, unit: "szt." },
      { id: "szafka-nocna", name: "Szafka nocna / mala szafka", price: 120, unit: "szt." },
      { id: "komoda", name: "Komoda / szafka RTV", price: 160, unit: "szt." },
      { id: "biurko", name: "Biurko / toaletka", price: 180, unit: "szt." },
      { id: "regal", name: "Regal / witryna", price: 220, unit: "szt." },
      { id: "lozko", name: "Lozko (standard)", price: 240, unit: "szt." },
      { id: "szafa-2", name: "Szafa 2-drzwiowa", price: 280, unit: "szt." },
      { id: "szafa-3", name: "Szafa 3-drzwiowa i wieksza", price: 350, unit: "szt." },
      { id: "uchwyt-tv", name: "Montaz uchwytu TV", price: 200, unit: "szt." },
      { id: "karnisz", name: "Montaz karnisza", price: 160, unit: "szt." },
      { id: "polka", name: "Montaz polki", price: 100, unit: "szt." },
      { id: "lustro", name: "Zawieszenie lustra", price: 140, unit: "szt." },
    ],
  },
  {
    id: "wiercenie",
    name: "Wiercenie",
    fullName: "Wiercenie i mocowania",
    icon: Hammer,
    color: "text-slate-400",
    bgColor: "bg-slate-500/10",
    borderColor: "border-slate-500/30",
    services: [
      { id: "wiercenie-beton", name: "Wiercenie w betonie/cegle", price: 50, unit: "punkt" },
      { id: "wiercenie-plytki", name: "Wiercenie w plytkach", price: 80, unit: "punkt" },
      { id: "akcesoria-lazienkowe", name: "Montaz akcesoriow lazienkowych", price: 120, unit: "zestaw" },
      { id: "suszarka-lazienkowa", name: "Montaz suszarki lazienkowej", price: 160, unit: "szt." },
    ],
  },
  {
    id: "drzwi-okna",
    name: "Drzwi i okna",
    fullName: "Drzwi, okna, zamki",
    icon: DoorOpen,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    services: [
      { id: "regulacja-drzwi", name: "Regulacja drzwi", price: 150, unit: "szt." },
      { id: "regulacja-okna", name: "Regulacja okna", price: 160, unit: "szt." },
      { id: "wymiana-klamki", name: "Wymiana klamki", price: 100, unit: "szt." },
      { id: "wymiana-zamka", name: "Wymiana zamka", price: 220, unit: "szt." },
      { id: "uszczelki-okienne", name: "Wymiana uszczelek okiennych", price: 70, unit: "szt." },
    ],
  },
  {
    id: "naprawy",
    name: "Drobne naprawy",
    fullName: "Drobne naprawy i serwis domowy",
    icon: Wrench,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    borderColor: "border-teal-500/30",
    services: [
      { id: "naprawa-mebli", name: "Naprawa mebli (zawiasy, prowadnice)", price: 150, unit: "element" },
      { id: "wymiana-silikon", name: "Wymiana silikonow punktowo", price: 150, unit: "zlecenie" },
      { id: "naprawa-listew", name: "Naprawa listew, progow", price: 150, unit: "zlecenie" },
      { id: "montaz-akcesoriow", name: "Montaz akcesoriow (wieszaki, haczyki)", price: 120, unit: "zlecenie" },
    ],
  },
]

const DAYS = ["Pon", "Wt", "Sr", "Czw", "Pt", "Sob", "Nd"]
const MONTHS = [
  "Styczen", "Luty", "Marzec", "Kwiecien", "Maj", "Czerwiec",
  "Lipiec", "Sierpien", "Wrzesien", "Pazdziernik", "Listopad", "Grudzien",
]

const TIME_SLOTS = [
  { value: "08:00-10:00", label: "08:00 - 10:00", icon: Sun },
  { value: "10:00-12:00", label: "10:00 - 12:00", icon: Sun },
  { value: "12:00-14:00", label: "12:00 - 14:00", icon: Sun },
  { value: "14:00-16:00", label: "14:00 - 16:00", icon: Sunset },
  { value: "16:00-18:00", label: "16:00 - 18:00", icon: Sunset },
  { value: "18:00-20:00", label: "18:00 - 20:00", icon: Moon },
]

interface SelectedService {
  categoryId: string
  serviceId: string
  quantity: number
  name: string
  price: number
  unit: string
  categoryName: string
  color: string
}

const STEPS = [
  { number: 1, label: "Uslugi", icon: Wrench },
  { number: 2, label: "Termin", icon: Calendar },
  { number: 3, label: "Dane", icon: User },
  { number: 4, label: "Podsumowanie", icon: FileText },
]

// ========== COMPONENT ==========

export default function ZamowFachowcaPage() {
  const [step, setStep] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([])
  const [isUrgent, setIsUrgent] = useState(false)
  const [customServiceDescription, setCustomServiceDescription] = useState("")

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

  // ========== SERVICE LOGIC ==========

  const toggleService = (categoryId: string, service: { id: string; name: string; price: number; unit: string }) => {
    const existing = selectedServices.find((s) => s.serviceId === service.id)
    if (existing) {
      setSelectedServices((prev) => prev.filter((s) => s.serviceId !== service.id))
    } else {
      const category = serviceCategories.find((c) => c.id === categoryId)
      setSelectedServices((prev) => [
        ...prev,
        {
          categoryId,
          serviceId: service.id,
          quantity: 1,
          name: service.name,
          price: service.price,
          unit: service.unit,
          categoryName: category?.fullName || "",
          color: category?.color || "",
        },
      ])
    }
  }

  const updateQuantity = (serviceId: string, delta: number) => {
    setSelectedServices((prev) =>
      prev
        .map((s) => {
          if (s.serviceId === serviceId) {
            return { ...s, quantity: Math.max(0, s.quantity + delta) }
          }
          return s
        })
        .filter((s) => s.quantity > 0)
    )
  }

  const totalPrice = useMemo(() => {
    const servicesTotal = selectedServices.reduce((sum, s) => sum + s.price * s.quantity, 0)
    const multiplier = isUrgent ? 1.5 : 1
    const withUrgency = servicesTotal * multiplier
    const delivery = 50
    return {
      services: servicesTotal,
      withUrgency,
      delivery,
      total: withUrgency + delivery,
    }
  }, [selectedServices, isUrgent])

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
    let summary = "=== ZAMOWIENIE FACHOWCA ===\n\n"
    summary += "WYBRANE USLUGI:\n"
    summary += "-".repeat(40) + "\n"
    selectedServices.forEach((s) => {
      summary += `[${s.categoryName}]\n`
      summary += `${s.name} x${s.quantity} ${s.unit} = ${s.price * s.quantity} zl\n\n`
    })
    if (customServiceDescription.trim()) {
      summary += `[Inna usluga - opis klienta]\n`
      summary += `${customServiceDescription.trim()}\n\n`
    }
    summary += "-".repeat(40) + "\n"
    summary += `Uslugi razem: ${totalPrice.services} zl\n`
    if (isUrgent) summary += `Dodatek za pilnosc (+50%): +${Math.round(totalPrice.services * 0.5)} zl\n`
    summary += `Dojazd: ${totalPrice.delivery} zl\n`
    summary += `RAZEM (orientacyjnie): ${totalPrice.total} zl\n`
    if (selectedDate) summary += `\nTermin: ${formatDate(selectedDate)}`
    if (selectedTime) summary += `, godz. ${selectedTime.replace("-", " - ")}`
    summary += `\nAdres: ${customerAddress}\n`
    if (customerMessage) summary += `Opis: ${customerMessage}\n`
    return summary
  }

  const handleSubmit = async () => {
    if (!consent) {
      setSubmitStatus({ type: "error", message: "Musisz wyrazic zgode na przetwarzanie danych." })
      return
    }
    setIsSubmitting(true)
    setSubmitStatus(null)

    const summaryText = generateSummaryText()
    const servicesArr = selectedServices.map((s) => `${s.name} x${s.quantity}`)
    if (customServiceDescription.trim()) {
      servicesArr.push(`Inna usluga: ${customServiceDescription.trim()}`)
    }
    const servicesList = servicesArr.join(", ")

    try {
      // Web3Forms
      const web3Response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nowe zamowienie fachowca - ${customerName}`,
          from_name: "Zlota Raczka - Zamow Fachowca",
          name: customerName,
          phone: customerPhone,
          email: customerEmail || "Nie podano",
          address: customerAddress,
          message: customerMessage || "Brak dodatkowego opisu",
          custom_service: customServiceDescription.trim() || "Brak",
          order_details: summaryText,
          total_price: `${totalPrice.total} zl`,
          preferred_date: selectedDate ? formatDate(selectedDate) : "Nie wybrano",
          preferred_time: selectedTime ? selectedTime.replace("-", " - ") : "Nie wybrano",
          urgency: isUrgent ? "PILNE (+50%)" : "Standardowa",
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
        urgency: isUrgent ? "Pilna (+50%)" : "Standardowa",
        totalEstimate: `${totalPrice.total} zl`,
      })

      if (web3Result.success) {
        setSuccess(true)
      } else {
        setSubmitStatus({ type: "error", message: "Nie udalo sie wyslac. Sprobuj ponownie lub zadzwon." })
      }
    } catch {
      setSubmitStatus({ type: "error", message: "Wystapil blad. Sprobuj ponownie lub zadzwon pod +48 453 633 382." })
    }

    setIsSubmitting(false)
  }

  // ========== VALIDATION ==========

  const canGoToStep2 = selectedServices.length > 0 || customServiceDescription.trim().length > 0
  const canGoToStep3 = true // termin opcjonalny
  const canGoToStep4 = customerName.trim() !== "" && customerPhone.trim() !== "" && customerAddress.trim() !== ""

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
                <h2 className="text-3xl font-bold mb-3 text-green-500">Zamowienie wyslane!</h2>
                <p className="text-lg text-foreground mb-2">Dziekujemy za zamowienie fachowca.</p>
                <p className="text-muted-foreground mb-8">
                  Skontaktujemy sie z Toba telefonicznie w ciagu 24 godzin, aby potwierdzic szczegoly.
                </p>
                <div className="bg-zinc-800/50 rounded-lg p-4 mb-8 text-left">
                  <h3 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wide">Co dalej?</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">1.</span>
                      <span>Otrzymasz telefon z potwierdzeniem terminu</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">2.</span>
                      <span>Ustalimy dokladna wycene i szczegoly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">3.</span>
                      <span>Fachowiec przyjedzie w umowionym terminie</span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <Button
                    onClick={() => {
                      setSuccess(false)
                      setStep(1)
                      setSelectedServices([])
                      setSelectedDate(null)
                      setSelectedTime("")
                      setCustomerName("")
                      setCustomerPhone("")
                      setCustomerEmail("")
                      setCustomerAddress("")
                      setCustomerMessage("")
                      setConsent(false)
                      setIsUrgent(false)
                      setCustomServiceDescription("")
                    }}
                    className="w-full"
                    size="lg"
                  >
                    Zamow kolejna usluge
                  </Button>
                  <Link href="/">
                    <Button variant="outline" className="w-full bg-transparent" size="lg">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Wroc na strone glowna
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
              Zamow <span className="text-primary">fachowca</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Wybierz uslugi, termin i dane kontaktowe. Potwierdzimy zamowienie telefonicznie.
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
                        if (isDone) setStep(s.number)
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
                    <h2 className="text-xl font-semibold mb-4">Co potrzebujesz?</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
                      {serviceCategories.map((cat) => {
                        const Icon = cat.icon
                        const isActive = selectedCategory === cat.id
                        const hasSelected = selectedServices.some((s) => s.categoryId === cat.id)
                        return (
                          <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(isActive ? null : cat.id)}
                            className={`relative p-3 md:p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all text-center ${
                              isActive
                                ? `${cat.bgColor} ${cat.borderColor}`
                                : "border-border hover:border-primary/30 bg-card"
                            }`}
                          >
                            {hasSelected && (
                              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-green-500" />
                            )}
                            <div className={`w-10 h-10 rounded-lg ${cat.bgColor} flex items-center justify-center`}>
                              <Icon className={`h-5 w-5 ${cat.color}`} />
                            </div>
                            <span className="text-xs md:text-sm font-medium leading-tight">{cat.name}</span>
                          </button>
                        )
                      })}
                      {/* Custom service tile */}
                      <button
                        onClick={() => setSelectedCategory(selectedCategory === "custom" ? null : "custom")}
                        className={`relative p-3 md:p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all text-center ${
                          selectedCategory === "custom"
                            ? "bg-primary/10 border-primary/30"
                            : "border-border hover:border-primary/30 bg-card"
                        }`}
                      >
                        {customServiceDescription.trim().length > 0 && (
                          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-green-500" />
                        )}
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <HelpCircle className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-xs md:text-sm font-medium leading-tight">Inna usluga</span>
                      </button>
                    </div>

                    {/* Services list for selected category */}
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
                                  <CardDescription>Zaznacz uslugi, ktore Cie interesuja</CardDescription>
                                </CardHeader>
                                <CardContent>
                                  <div className="space-y-2">
                                    {cat.services.map((service) => {
                                      const isSelected = selectedServices.some((s) => s.serviceId === service.id)
                                      return (
                                        <button
                                          key={service.id}
                                          onClick={() => toggleService(cat.id, service)}
                                          className={`w-full flex items-center justify-between p-3 rounded-lg transition-all text-left ${
                                            isSelected
                                              ? "bg-primary/10 border border-primary/30"
                                              : "bg-zinc-800/50 hover:bg-zinc-800 border border-transparent"
                                          }`}
                                        >
                                          <div className="flex items-center gap-3 min-w-0 flex-1">
                                            <div
                                              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all shrink-0 ${
                                                isSelected ? "bg-primary border-primary" : "border-muted-foreground/30"
                                              }`}
                                            >
                                              {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
                                            </div>
                                            <span className="text-sm break-words">{service.name}</span>
                                          </div>
                                          <span className="text-sm font-semibold text-primary shrink-0 ml-2">
                                            {service.price} zl / {service.unit}
                                          </span>
                                        </button>
                                      )
                                    })}
                                  </div>
                                </CardContent>
                              </Card>
                            )
                          })()}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Custom service description panel */}
                    <AnimatePresence mode="wait">
                      {selectedCategory === "custom" && (
                        <motion.div
                          key="custom-service"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Card className="bg-zinc-900/50 border-zinc-800">
                            <CardHeader className="pb-3">
                              <CardTitle className="flex items-center gap-3 text-lg">
                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                  <HelpCircle className="h-5 w-5 text-primary" />
                                </div>
                                Nie znalazles uslugi?
                              </CardTitle>
                              <CardDescription>
                                Opisz czego potrzebujesz, a my przygotujemy indywidualna wycene i skontaktujemy sie z Toba.
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <Textarea
                                placeholder="Opisz usluge, ktorej szukasz, np. montaz klimatyzacji, budowa tarasu, instalacja alarmu..."
                                value={customServiceDescription}
                                onChange={(e) => setCustomServiceDescription(e.target.value)}
                                className="min-h-[120px] bg-zinc-800/50 border-zinc-700 focus:border-primary"
                              />
                              <p className="text-xs text-muted-foreground mt-2">
                                Wycene przygotujemy indywidualnie po zapoznaniu sie z opisem.
                              </p>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Selected services with quantity */}
                    {selectedServices.length > 0 && (
                      <div className="mt-6">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                          Wybrane uslugi ({selectedServices.length})
                        </h3>
                        <div className="space-y-2">
                          {selectedServices.map((s) => (
                            <div key={s.serviceId} className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
                              <div className="flex-1 min-w-0 mr-3">
                                <p className="text-sm font-medium truncate">{s.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {s.price} zl / {s.unit}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-7 w-7 bg-transparent"
                                  onClick={() => updateQuantity(s.serviceId, -1)}
                                >
                                  <span className="text-lg leading-none">-</span>
                                </Button>
                                <span className="w-8 text-center text-sm font-semibold">{s.quantity}</span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-7 w-7 bg-transparent"
                                  onClick={() => updateQuantity(s.serviceId, 1)}
                                >
                                  <span className="text-lg leading-none">+</span>
                                </Button>
                                <span className="text-sm font-semibold text-primary w-16 text-right">
                                  {s.price * s.quantity} zl
                                </span>
                              </div>
                            </div>
                          ))}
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
                            <p className="text-xs text-muted-foreground">+50% do ceny uslugi</p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ========== STEP 2: CALENDAR ========== */}
                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                    <h2 className="text-xl font-semibold mb-4">Kiedy mamy przyjechac?</h2>
                    <p className="text-sm text-muted-foreground mb-6">
                      Wybierz preferowany termin. Potwierdzimy dostepnosc telefonicznie.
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
                                <span className="ml-2 text-muted-foreground">Sprawdzanie dostepnosci...</span>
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
                            Imie i nazwisko <span className="text-destructive">*</span>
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
                            placeholder="np. Mokotow, ul. Przykladowa 15"
                            value={customerAddress}
                            onChange={(e) => setCustomerAddress(e.target.value)}
                            className="mt-1.5 bg-secondary border-border"
                            required
                            autoComplete="street-address"
                          />
                        </div>

                        <div>
                          <Label htmlFor="order-message" className="text-foreground">
                            Opis problemu (opcjonalnie)
                          </Label>
                          <Textarea
                            id="order-message"
                            placeholder="Opisz krotko, z czym potrzebujesz pomocy..."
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
                              Wyrazam zgode na przetwarzanie moich danych osobowych w celu realizacji zamowienia i kontaktu zwrotnego.
                              <span className="text-destructive ml-1">*</span>
                            </Label>
                          </div>
                          <div className="flex items-center gap-3 pl-7 text-sm">
                            <Link href="/polityka-prywatnosci" className="text-primary hover:underline" target="_blank">
                              Polityka Prywatnosci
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
                    <h2 className="text-xl font-semibold mb-4">Podsumowanie zamowienia</h2>

                    {/* Services summary */}
                    <Card className="mb-4 bg-zinc-900/50 border-zinc-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Wrench className="h-5 w-5 text-primary" />
                          Wybrane uslugi
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {selectedServices.map((s) => (
                            <div key={s.serviceId} className="flex items-center justify-between py-2 border-b border-zinc-800 last:border-0">
                              <div>
                                <p className="text-sm font-medium">{s.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {s.quantity} {s.unit} x {s.price} zl
                                </p>
                              </div>
                              <span className="font-semibold text-sm">{s.price * s.quantity} zl</span>
                            </div>
                          ))}
                          {customServiceDescription.trim() && (
                            <div className="py-2 border-b border-zinc-800 last:border-0">
                              <div className="flex items-center gap-2 mb-1">
                                <HelpCircle className="h-4 w-4 text-primary shrink-0" />
                                <p className="text-sm font-medium">Inna usluga</p>
                              </div>
                              <p className="text-xs text-muted-foreground pl-6">{customServiceDescription.trim()}</p>
                              <p className="text-xs text-primary pl-6 mt-1">Wycena indywidualna</p>
                            </div>
                          )}
                        </div>
                        <div className="mt-4 pt-3 border-t border-zinc-700 space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Uslugi:</span>
                            <span>{totalPrice.services} zl</span>
                          </div>
                          {isUrgent && (
                            <div className="flex justify-between text-sm text-red-500">
                              <span>Pilnosc (+50%):</span>
                              <span>+{Math.round(totalPrice.services * 0.5)} zl</span>
                            </div>
                          )}
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Dojazd (Warszawa):</span>
                            <span>{totalPrice.delivery} zl</span>
                          </div>
                          <div className="flex justify-between text-lg font-bold pt-2 border-t border-zinc-700">
                            <span>Razem (orientacyjnie):</span>
                            <span className="text-primary">{totalPrice.total} zl</span>
                          </div>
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
                        {isUrgent && (
                          <Badge variant="outline" className="border-red-500/30 text-red-500">
                            Pilne / Awaria
                          </Badge>
                        )}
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
                      Podane ceny sa orientacyjne. Dokladna wycene potwierdzimy telefonicznie.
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
                          Wysylanie zamowienia...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Zamow fachowca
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
                  onClick={() => setStep(Math.max(1, step - 1))}
                  disabled={step === 1}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Wstecz
                </Button>
                {step < 4 && (
                  <Button
                    className="gap-2"
                    onClick={() => setStep(step + 1)}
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
                  <CardTitle className="text-lg">Twoje zamowienie</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedServices.length === 0 && !customServiceDescription.trim() ? (
                    <p className="text-sm text-muted-foreground py-4 text-center">
                      Wybierz uslugi z listy
                    </p>
                  ) : (
                    <>
                      {/* Oblicz koszt uslugi - detailed breakdown */}
                      <div className="mb-3 p-3 bg-zinc-800/50 rounded-lg border border-zinc-700">
                        <h4 className="text-xs font-semibold mb-2 flex items-center gap-1.5 text-primary uppercase tracking-wide">
                          <Calculator className="h-3.5 w-3.5" />
                          Oblicz koszt uslugi
                        </h4>
                        <div className="space-y-1.5 max-h-48 overflow-y-auto scrollbar-thin">
                          {selectedServices.map((s) => (
                            <div key={s.serviceId} className="flex justify-between text-xs py-1 border-b border-zinc-700/50 last:border-0">
                              <div className="flex-1 min-w-0 mr-2">
                                <span className="text-muted-foreground truncate block">{s.name}</span>
                                <span className="text-muted-foreground/70">{s.quantity} {s.unit} x {s.price} zl</span>
                              </div>
                              <span className="font-medium shrink-0 text-primary">{s.price * s.quantity} zl</span>
                            </div>
                          ))}
                          {customServiceDescription.trim() && (
                            <div className="flex justify-between text-xs py-1">
                              <span className="text-muted-foreground truncate mr-2">
                                Inna usluga (opis)
                              </span>
                              <span className="font-medium shrink-0 text-primary text-xs">Wycena indyw.</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="border-t border-zinc-700 pt-3 space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Uslugi:</span>
                          <span>{totalPrice.services} zl</span>
                        </div>
                        {isUrgent && (
                          <div className="flex justify-between text-sm text-red-500">
                            <span>Pilnosc (+50%):</span>
                            <span>+{Math.round(totalPrice.services * 0.5)} zl</span>
                          </div>
                        )}
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Dojazd:</span>
                          <span>{totalPrice.delivery} zl</span>
                        </div>
                        <div className="flex justify-between font-bold pt-2 border-t border-zinc-700">
                          <span>Razem:</span>
                          <span className="text-primary">{totalPrice.total} zl</span>
                        </div>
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

              {/* Kalkulator link */}
              <Card className="bg-zinc-900/50 border-zinc-800">
                <CardContent className="pt-6">
                  <Link href="/kalkulator">
                    <Button variant="outline" className="w-full bg-transparent border-primary/30 hover:bg-primary/10">
                      <Calculator className="mr-2 h-4 w-4 text-primary" />
                      Oblicz koszt w kalkulatorze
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
                      <p className="text-sm font-medium">Gwarancja na uslugi</p>
                      <p className="text-xs text-muted-foreground">12 miesiecy gwarancji</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Star className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Doswiadczeni fachowcy</p>
                      <p className="text-xs text-muted-foreground">Ponad 1000 realizacji</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center shrink-0">
                      <BadgeCheck className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Darmowa wycena</p>
                      <p className="text-xs text-muted-foreground">Wycena przed rozpoczeciem</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-zinc-700">
                    <a href="tel:+48453633382" className="flex items-center gap-3 group">
                      <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shrink-0">
                        <Phone className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium group-hover:text-primary transition-colors">+48 453 633 382</p>
                        <p className="text-xs text-muted-foreground">Zadzwon, jesli masz pytania</p>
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
