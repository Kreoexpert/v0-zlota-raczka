"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Calculator, 
  Layers, 
  Thermometer, 
  Bath, 
  PaintBucket, 
  Zap, 
  Droplets, 
  Sofa,
  Hammer,
  DoorOpen,
  Wrench,
  Plus,
  Minus,
  Phone,
  ArrowRight,
  Info,
  Truck,
  Clock,
  ChevronDown,
  ChevronUp,
  Trash2,
  FileText,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

const WEB3FORMS_ACCESS_KEY = "688dae4c-1fdd-43b7-8bd1-2c824d52529e"

const phoneNumbers = [
  { name: "Numer główny (komórkowy)", number: "+48 453 633 382", href: "tel:+48453633382" },
  { name: "Numer stacjonarny", number: "22 227 07 66", href: "tel:+48222270766" },
]

// Pricing data based on actual cennik
const serviceCategories = [
  {
    id: "podlogi",
    name: "Podłogi - panele laminowane i winylowe",
    icon: Layers,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    services: [
      { id: "panele-laminowane-proste", name: "Panele laminowane (układ prosty)", price: 55, unit: "m2" },
      { id: "panele-laminowane-trudne", name: "Panele laminowane (dużo docinek, wnęki)", price: 65, unit: "m2" },
      { id: "panele-winylowe-click", name: "Panele winylowe na click", price: 65, unit: "m2" },
      { id: "panele-winylowe-klejone", name: "Panele winylowe klejone", price: 80, unit: "m2" },
      { id: "panele-winylowe-jodelka", name: "Panele winylowe w jodełkę", price: 95, unit: "m2" },
      { id: "demontaz-paneli", name: "Demontaż starych paneli / wykładziny", price: 15, unit: "m2" },
      { id: "demontaz-parkietu", name: "Demontaż parkietu", price: 30, unit: "m2" },
      { id: "gruntowanie-podlogi", name: "Gruntowanie podłoża", price: 8, unit: "m2" },
      { id: "podklad-podlogi", name: "Ułożenie podkładu", price: 8, unit: "m2" },
      { id: "wyrownianie-podlogi", name: "Wyrównanie podłoża (masa)", price: 35, unit: "m2" },
      { id: "listwy-przypodlogowe", name: "Montaż listew przypodłogowych", price: 30, unit: "mb" },
      { id: "listwy-aluminiowe", name: "Montaż listew aluminiowych", price: 35, unit: "mb" },
      { id: "listwa-progowa", name: "Montaż listwy progowej", price: 35, unit: "szt" },
      { id: "docinka-futryny", name: "Docinka pod futryny / trudne miejsca", price: 30, unit: "szt" },
    ]
  },
  {
    id: "ogrzewanie",
    name: "Ogrzewanie podłogowe na podczerwień",
    icon: Thermometer,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    services: [
      { id: "folia-grzewcza", name: "Montaz folii grzewczej (pod panele)", price: 80, unit: "m2" },
      { id: "mata-grzewcza", name: "Montaz mat grzewczych (pod plytki)", price: 95, unit: "m2" },
      { id: "przygotowanie-ogrzewanie", name: "Przygotowanie podloza pod ogrzewanie", price: 15, unit: "m2" },
      { id: "izolacja-ogrzewanie", name: "Ulozenie izolacji / warstwy", price: 20, unit: "m2" },
      { id: "termostat-manualny", name: "Montaz termostatu manualnego", price: 150, unit: "szt" },
      { id: "termostat-wifi", name: "Montaz termostatu smart Wi-Fi", price: 250, unit: "szt" },
      { id: "podlaczenie-elektryczne", name: "Podlaczenie do instalacji elektrycznej", price: 200, unit: "szt" },
      { id: "konfiguracja-app", name: "Konfiguracja aplikacji + instruktaz", price: 100, unit: "szt" },
    ]
  },
  {
    id: "lazienka",
    name: "Remonty lazienek - pelny cennik",
    icon: Bath,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    services: [
      { id: "skucie-scienne", name: "Skucie plytek sciennych", price: 70, unit: "m2" },
      { id: "skucie-podlogowe", name: "Skucie plytek podlogowych", price: 85, unit: "m2" },
      { id: "demontaz-wanny", name: "Demontaz wanny", price: 325, unit: "szt" },
      { id: "demontaz-kabiny", name: "Demontaz kabiny", price: 275, unit: "szt" },
      { id: "demontaz-wc", name: "Demontaz WC", price: 200, unit: "szt" },
      { id: "nowy-punkt-wodkan", name: "Nowy punkt wod-kan", price: 750, unit: "szt" },
      { id: "przeniesienie-punktu", name: "Przeniesienie punktu", price: 650, unit: "szt" },
      { id: "montaz-stelaza-wc", name: "Montaz stelaza WC", price: 750, unit: "szt" },
      { id: "montaz-wanny", name: "Montaz wanny", price: 800, unit: "szt" },
      { id: "montaz-kabiny-prysznic", name: "Montaz kabiny prysznicowej", price: 700, unit: "szt" },
      { id: "montaz-odplyw-liniowy", name: "Montaz odplywu liniowego", price: 550, unit: "szt" },
      { id: "montaz-bateria-podtynkowa", name: "Montaz baterii podtynkowej", price: 550, unit: "szt" },
      { id: "montaz-umywalka-szafka", name: "Montaz umywalki z szafka", price: 600, unit: "szt" },
      { id: "punkt-elektryczny-laz", name: "Nowy punkt elektryczny", price: 240, unit: "szt" },
      { id: "punkt-oswietleniowy", name: "Nowy punkt oswietleniowy", price: 275, unit: "szt" },
      { id: "montaz-led-lazienka", name: "Montaz LED", price: 225, unit: "szt" },
      { id: "wentylator-lazienka", name: "Wentylator", price: 325, unit: "szt" },
      { id: "gruntowanie-lazienka", name: "Gruntowanie", price: 20, unit: "m2" },
      { id: "hydroizolacja", name: "Hydroizolacja", price: 45, unit: "m2" },
      { id: "wyrownianie-scian-laz", name: "Wyrownanie scian", price: 65, unit: "m2" },
      { id: "wylewka-lazienka", name: "Wylewka", price: 70, unit: "m2" },
      { id: "plytki-do-60x60", name: "Plytki do 60x60", price: 140, unit: "m2" },
      { id: "plytki-30x60", name: "Plytki 30x60", price: 150, unit: "m2" },
      { id: "plytki-60x60", name: "Plytki 60x60", price: 170, unit: "m2" },
      { id: "plytki-120x60", name: "Plytki 120x60", price: 225, unit: "m2" },
      { id: "mozaika", name: "Mozaika", price: 285, unit: "m2" },
      { id: "cokoly", name: "Cokoly", price: 55, unit: "mb" },
      { id: "docinki-45", name: "Docinki 45 stopni", price: 100, unit: "mb" },
      { id: "fugowanie", name: "Fugowanie", price: 35, unit: "m2" },
      { id: "silikonowanie-lazienka", name: "Silikonowanie", price: 32, unit: "mb" },
      { id: "sufit-gk", name: "Sufit GK", price: 185, unit: "m2" },
      { id: "zabudowa-stelaza", name: "Zabudowa stelaza", price: 600, unit: "szt" },
      { id: "zabudowa-wanny", name: "Zabudowa wanny", price: 650, unit: "szt" },
      { id: "nisza-lazienka", name: "Nisza", price: 700, unit: "szt" },
    ]
  },
  {
    id: "malowanie",
    name: "Malowanie i gladzie",
    icon: PaintBucket,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    services: [
      { id: "malowanie-scian", name: "Malowanie scian (2 warstwy)", price: 28, unit: "m2" },
      { id: "malowanie-sufitow", name: "Malowanie sufitow (2 warstwy)", price: 32, unit: "m2" },
      { id: "gruntowanie-malowanie", name: "Gruntowanie przed malowaniem", price: 6, unit: "m2" },
      { id: "szpachlowanie", name: "Szpachlowanie drobnych ubytkow", price: 25, unit: "m2" },
      { id: "gladz-gipsowa", name: "Gladz gipsowa (kompleksowo)", price: 45, unit: "m2" },
      { id: "zabezpieczenie-folia", name: "Zabezpieczenie folia/papa", price: 6, unit: "m2" },
    ]
  },
  {
    id: "elektryka",
    name: "Elektryka - drobne prace",
    icon: Zap,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    services: [
      { id: "gniazdko-wlacznik", name: "Wymiana gniazdka / wlacznika", price: 90, unit: "szt" },
      { id: "gniazdko-podwojne", name: "Wymiana gniazdka podwojnego/potrojnego", price: 120, unit: "szt" },
      { id: "lampa-sufitowa", name: "Montaz lampy sufitowej / plafonu", price: 140, unit: "szt" },
      { id: "kinkiet", name: "Montaz kinkietu", price: 120, unit: "szt" },
      { id: "zyrandol", name: "Montaz zyrandola (ciezszy)", price: 220, unit: "szt" },
      { id: "gniazdo-rtv-usb", name: "Montaz gniazda RTV/USB", price: 140, unit: "szt" },
      { id: "tasma-led", name: "Montaz tasmy LED", price: 45, unit: "mb" },
      { id: "zasilacz-led", name: "Montaz zasilacza/sterownika LED", price: 120, unit: "szt" },
      { id: "diagnostyka-elektryka", name: "Diagnostyka drobnej usterki", price: 180, unit: "szt" },
      { id: "bezpiecznik", name: "Wymiana bezpiecznika/automatu", price: 120, unit: "szt" },
    ]
  },
  {
    id: "hydraulika",
    name: "Hydraulika - drobne prace",
    icon: Droplets,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    services: [
      { id: "bateria", name: "Wymiana baterii kuchennej/lazienkowej", price: 150, unit: "szt" },
      { id: "syfon", name: "Wymiana syfonu", price: 100, unit: "szt" },
      { id: "pralka-zmywarka", name: "Podlaczenie pralki lub zmywarki", price: 160, unit: "szt" },
      { id: "splluczka", name: "Naprawa splluczki WC", price: 170, unit: "szt" },
      { id: "zawor-wezyk", name: "Wymiana zaworu / wezyka / uszczelki", price: 110, unit: "szt" },
      { id: "udroznienie-zlew", name: "Udroznienie odplywu (zlew/umywalka)", price: 150, unit: "szt" },
      { id: "udroznienie-wc", name: "Udroznienie WC", price: 250, unit: "szt" },
      { id: "silikonowanie-hydraulika", name: "Silikonowanie (wanna/kabina)", price: 40, unit: "mb" },
    ]
  },
  {
    id: "meble",
    name: "Montaz mebli i wyposazenia",
    icon: Sofa,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    services: [
      { id: "krzeslo", name: "Krzeslo / taboret", price: 50, unit: "szt" },
      { id: "szafka-nocna", name: "Szafka nocna / mala szafka", price: 120, unit: "szt" },
      { id: "komoda", name: "Komoda / szafka RTV", price: 160, unit: "szt" },
      { id: "biurko", name: "Biurko / toaletka", price: 180, unit: "szt" },
      { id: "regal", name: "Regal / witryna", price: 220, unit: "szt" },
      { id: "lozko", name: "Lozko (standard)", price: 240, unit: "szt" },
      { id: "szafa-2", name: "Szafa 2-drzwiowa", price: 280, unit: "szt" },
      { id: "szafa-3", name: "Szafa 3-drzwiowa i wieksza", price: 350, unit: "szt" },
      { id: "szafka-wiszaca", name: "Montaz szafki wiszacej", price: 160, unit: "szt" },
      { id: "polka", name: "Montaz polki", price: 100, unit: "szt" },
      { id: "karnisz", name: "Montaz karnisza", price: 160, unit: "szt" },
      { id: "rolety", name: "Montaz rolet / zaluzji", price: 160, unit: "szt" },
      { id: "uchwyt-tv", name: "Montaz uchwytu TV", price: 200, unit: "szt" },
      { id: "lustro", name: "Zawieszenie lustra", price: 140, unit: "szt" },
      { id: "szafka-kuchenna-stojaca", name: "Szafka kuchenna stojaca", price: 120, unit: "szt" },
      { id: "szafka-kuchenna-wiszaca", name: "Szafka kuchenna wiszaca", price: 130, unit: "szt" },
      { id: "blat-kuchenny", name: "Montaz blatu", price: 160, unit: "mb" },
      { id: "wyciecie-blat", name: "Wyciecie otworu w blacie", price: 180, unit: "szt" },
    ]
  },
  {
    id: "wiercenie",
    name: "Wiercenie i mocowania",
    icon: Hammer,
    color: "text-slate-500",
    bgColor: "bg-slate-500/10",
    services: [
      { id: "wiercenie-beton", name: "Wiercenie w betonie/cegle", price: 50, unit: "punkt" },
      { id: "wiercenie-plytki", name: "Wiercenie w plytkach (bez pekniec)", price: 80, unit: "punkt" },
      { id: "akcesoria-lazienkowe", name: "Montaz akcesoriow lazienkowych", price: 120, unit: "zestaw" },
      { id: "suszarka-lazienkowa", name: "Montaz suszarki lazienkowej", price: 160, unit: "szt" },
    ]
  },
  {
    id: "drzwi-okna",
    name: "Drzwi, okna, zamki",
    icon: DoorOpen,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    services: [
      { id: "regulacja-drzwi", name: "Regulacja drzwi", price: 150, unit: "szt" },
      { id: "regulacja-okna", name: "Regulacja okna", price: 160, unit: "szt" },
      { id: "wymiana-klamki", name: "Wymiana klamki", price: 100, unit: "szt" },
      { id: "wymiana-zamka", name: "Wymiana zamka", price: 220, unit: "szt" },
      { id: "uszczelki-okienne", name: "Wymiana uszczelek okiennych", price: 70, unit: "szt" },
    ]
  },
  {
    id: "naprawy",
    name: "Drobne naprawy i serwis domowy",
    icon: Wrench,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    services: [
      { id: "naprawa-mebli", name: "Naprawa mebli (zawiasy, prowadnice)", price: 150, unit: "element" },
      { id: "wymiana-silikon", name: "Wymiana silikonow punktowo", price: 150, unit: "zlecenie" },
      { id: "naprawa-listew", name: "Naprawa listew, progow", price: 150, unit: "zlecenie" },
      { id: "montaz-akcesoriow", name: "Montaz akcesoriow (wieszaki, haczyki)", price: 120, unit: "zlecenie" },
    ]
  },
]

const deliveryOptions = [
  { id: "warszawa", name: "Warszawa", price: 50 },
  { id: "okolice", name: "Okolice Warszawy (do 20km)", price: 70 },
  { id: "daleko", name: "Dalsze okolice (20-40km)", price: 120 },
]

const urgencyOptions = [
  { id: "standard", name: "Standardowa (2-3 dni robocze)", multiplier: 1 },
  { id: "pilna", name: "Pilna / poza godzinami (+50%)", multiplier: 1.5 },
]

interface SelectedService {
  categoryId: string
  serviceId: string
  quantity: number
  service: {
    id: string
    name: string
    price: number
    unit: string
  }
}

export default function KalkulatorPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([])
  const [delivery, setDelivery] = useState("warszawa")
  const [urgency, setUrgency] = useState("standard")
  const [showSummary, setShowSummary] = useState(false)
  const [phoneDialogOpen, setPhoneDialogOpen] = useState(false)
  const [quoteDialogOpen, setQuoteDialogOpen] = useState(false)
  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [customerMessage, setCustomerMessage] = useState("")
  const [consent, setConsent] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [sendStatus, setSendStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const currentCategory = useMemo(() => {
    return serviceCategories.find(c => c.id === selectedCategory)
  }, [selectedCategory])

  const addService = (categoryId: string, service: typeof serviceCategories[0]['services'][0]) => {
    const existing = selectedServices.find(s => s.serviceId === service.id)
    if (existing) {
      setSelectedServices(prev => prev.map(s => 
        s.serviceId === service.id 
          ? { ...s, quantity: s.quantity + 1 }
          : s
      ))
    } else {
      setSelectedServices(prev => [...prev, {
        categoryId,
        serviceId: service.id,
        quantity: 1,
        service
      }])
    }
  }

  const updateQuantity = (serviceId: string, delta: number) => {
    setSelectedServices(prev => prev.map(s => {
      if (s.serviceId === serviceId) {
        const newQuantity = Math.max(0, s.quantity + delta)
        return { ...s, quantity: newQuantity }
      }
      return s
    }).filter(s => s.quantity > 0))
  }

  const setQuantity = (serviceId: string, quantity: number) => {
    if (quantity <= 0) {
      setSelectedServices(prev => prev.filter(s => s.serviceId !== serviceId))
    } else {
      setSelectedServices(prev => prev.map(s => 
        s.serviceId === serviceId ? { ...s, quantity } : s
      ))
    }
  }

  const removeService = (serviceId: string) => {
    setSelectedServices(prev => prev.filter(s => s.serviceId !== serviceId))
  }

  const clearAll = () => {
    setSelectedServices([])
  }

  const deliveryPrice = useMemo(() => {
    return deliveryOptions.find(d => d.id === delivery)?.price || 50
  }, [delivery])

  const urgencyMultiplier = useMemo(() => {
    return urgencyOptions.find(u => u.id === urgency)?.multiplier || 1
  }, [urgency])

  const totalPrice = useMemo(() => {
    const servicesTotal = selectedServices.reduce((sum, s) => {
      return sum + (s.service.price * s.quantity)
    }, 0)
    
    const withUrgency = servicesTotal * urgencyMultiplier
    const total = withUrgency + deliveryPrice
    
    // Minimum order value
    const minOrder = 300
    const finalServices = Math.max(servicesTotal * urgencyMultiplier, minOrder)
    
    return {
      services: servicesTotal,
      withUrgency: servicesTotal * urgencyMultiplier,
      delivery: deliveryPrice,
      total: finalServices + deliveryPrice,
      belowMinimum: servicesTotal < minOrder && servicesTotal > 0
    }
  }, [selectedServices, deliveryPrice, urgencyMultiplier])

  const getUnitLabel = (unit: string, quantity: number) => {
    switch (unit) {
      case "m2": return "m\u00B2"
      case "mb": return "mb"
      case "szt": return quantity === 1 ? "szt." : "szt."
      case "punkt": return quantity === 1 ? "punkt" : "punktow"
      case "zestaw": return quantity === 1 ? "zestaw" : "zestawow"
      case "element": return quantity === 1 ? "element" : "elementow"
      case "zlecenie": return quantity === 1 ? "zlecenie" : "zlecen"
      default: return unit
    }
  }

  const generateQuoteSummary = () => {
    const deliveryOption = deliveryOptions.find(d => d.id === delivery)
    const urgencyOption = urgencyOptions.find(u => u.id === urgency)
    
    let summary = "=== WYCENA Z KALKULATORA ===\n\n"
    summary += "WYBRANE USLUGI:\n"
    summary += "-".repeat(40) + "\n"
    
    selectedServices.forEach((item) => {
      const category = serviceCategories.find(c => c.id === item.categoryId)
      summary += `[${category?.name || ""}]\n`
      summary += `${item.service.name}\n`
      summary += `Ilosc: ${item.quantity} ${getUnitLabel(item.service.unit, item.quantity)}\n`
      summary += `Cena: ${item.service.price} zl x ${item.quantity} = ${item.service.price * item.quantity} zl\n\n`
    })
    
    summary += "-".repeat(40) + "\n"
    summary += `Uslugi razem: ${totalPrice.services} zl\n`
    if (urgency === "pilna") {
      summary += `Dodatek za pilnosc (+50%): +${Math.round(totalPrice.services * 0.5)} zl\n`
    }
    summary += `Dojazd (${deliveryOption?.name}): ${totalPrice.delivery} zl\n`
    if (totalPrice.belowMinimum) {
      summary += `(Minimalna wartosc zlecenia: 300 zl)\n`
    }
    summary += `\nRAZEM (orientacyjnie): ${totalPrice.total} zl\n`
    summary += "\n" + "=".repeat(40) + "\n"
    
    return summary
  }

  const handleSendQuote = async () => {
    if (!customerName || !customerPhone) {
      setSendStatus({
        type: "error",
        message: "Podaj imie i numer telefonu."
      })
      return
    }

    if (selectedServices.length === 0) {
      setSendStatus({
        type: "error",
        message: "Wybierz przynajmniej jedna usluge."
      })
      return
    }

    if (!consent) {
      setSendStatus({
        type: "error",
        message: "Musisz wyrazic zgode na przetwarzanie danych osobowych."
      })
      return
    }

    setIsSending(true)
    setSendStatus(null)

    const quoteSummary = generateQuoteSummary()

    try {
      const formData = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Nowa wycena z kalkulatora - ${customerName}`,
        from_name: "Zlota Raczka - Kalkulator",
        name: customerName,
        phone: customerPhone,
        email: customerEmail || "Nie podano",
        message: customerMessage || "Brak dodatkowej wiadomosci",
        quote_details: quoteSummary,
        total_price: `${totalPrice.total} zl`,
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setSendStatus({
          type: "success",
          message: "Wycena zostala wyslana! Odezwiemy sie wkrotce."
        })
        setCustomerName("")
        setCustomerPhone("")
        setCustomerEmail("")
        setCustomerMessage("")
        setConsent(false)
        setTimeout(() => {
          setQuoteDialogOpen(false)
          setSendStatus(null)
        }, 2000)
      } else {
        setSendStatus({
          type: "error",
          message: "Nie udalo sie wyslac. Sprobuj ponownie lub zadzwon pod +48 453 633 382."
        })
      }
    } catch (error) {
      setSendStatus({
        type: "error",
        message: "Wystapil blad polaczenia. Sprobuj ponownie lub zadzwon pod +48 453 633 382."
      })
    }

    setIsSending(false)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background py-8 md:py-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 md:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <Calculator className="h-4 w-4" />
              <span className="text-sm font-medium">Kalkulator wyceny</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Oblicz <span className="text-primary">koszt uslugi</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Wybierz uslugi, podaj metraz lub ilosc i sprawdz orientacyjny koszt. 
              Dokladna wycena po kontakcie telefonicznym.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Service Selection */}
            <div className="lg:col-span-2 space-y-6">
              {/* Category Selection */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      Wybierz kategorie uslug
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                      {serviceCategories.map((category) => (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => setSelectedCategory(category.id)}
                          className={`p-3 rounded-lg border transition-all text-center ${
                            selectedCategory === category.id
                              ? "border-primary bg-primary/10"
                              : "border-zinc-700 bg-zinc-800/50 hover:border-zinc-600"
                          }`}
                        >
                          <div className={`w-10 h-10 ${category.bgColor} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                            <category.icon className={`h-5 w-5 ${category.color}`} />
                          </div>
                          <span className="text-xs font-medium line-clamp-2">{category.name}</span>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Services List */}
              <AnimatePresence mode="wait">
                {currentCategory && (
                  <motion.div
                    key={currentCategory.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="bg-zinc-900/50 border-zinc-800">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <currentCategory.icon className={`h-5 w-5 ${currentCategory.color}`} />
                          {currentCategory.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {currentCategory.services.map((service) => {
                            const selected = selectedServices.find(s => s.serviceId === service.id)
                            return (
                              <div
                                key={service.id}
                                className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                                  selected 
                                    ? "border-primary/50 bg-primary/5" 
                                    : "border-zinc-700 bg-zinc-800/30 hover:bg-zinc-800/50"
                                }`}
                              >
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{service.name}</p>
                                  <p className="text-primary font-semibold">
                                    {service.price} zl / {getUnitLabel(service.unit, 1)}
                                  </p>
                                </div>
                                
                                {selected ? (
                                  <div className="flex items-center gap-2">
                                    <Button
                                      variant="outline"
                                      size="icon"
                                      className="h-8 w-8 bg-transparent"
                                      onClick={() => updateQuantity(service.id, -1)}
                                    >
                                      <Minus className="h-4 w-4" />
                                    </Button>
                                    <Input
                                      type="number"
                                      value={selected.quantity}
                                      onChange={(e) => setQuantity(service.id, Number(e.target.value))}
                                      className="w-16 h-8 text-center bg-zinc-800 border-zinc-700"
                                      min={0}
                                    />
                                    <Button
                                      variant="outline"
                                      size="icon"
                                      className="h-8 w-8 bg-transparent"
                                      onClick={() => updateQuantity(service.id, 1)}
                                    >
                                      <Plus className="h-4 w-4" />
                                    </Button>
                                    <span className="text-xs text-muted-foreground w-8">
                                      {getUnitLabel(service.unit, selected.quantity)}
                                    </span>
                                  </div>
                                ) : (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="bg-transparent"
                                    onClick={() => addService(currentCategory.id, service)}
                                  >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Dodaj
                                  </Button>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Selected Services Summary (Mobile) */}
              {selectedServices.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="lg:hidden"
                >
                  <Card className="bg-zinc-900/50 border-zinc-800">
                    <CardHeader className="pb-2">
                      <button
                        type="button"
                        onClick={() => setShowSummary(!showSummary)}
                        className="flex items-center justify-between w-full"
                      >
                        <CardTitle className="text-lg">
                          Wybrane uslugi ({selectedServices.length})
                        </CardTitle>
                        {showSummary ? (
                          <ChevronUp className="h-5 w-5" />
                        ) : (
                          <ChevronDown className="h-5 w-5" />
                        )}
                      </button>
                    </CardHeader>
                    <AnimatePresence>
                      {showSummary && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                        >
                          <CardContent>
                            <div className="space-y-2">
                              {selectedServices.map((item) => (
                                <div key={item.serviceId} className="flex items-center justify-between text-sm">
                                  <span className="flex-1 truncate">{item.service.name}</span>
                                  <span className="mx-2">{item.quantity} {getUnitLabel(item.service.unit, item.quantity)}</span>
                                  <span className="font-semibold">{item.service.price * item.quantity} zl</span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 ml-2"
                                    onClick={() => removeService(item.serviceId)}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              )}
            </div>

            {/* Right Column - Summary & Pricing */}
            <div className="space-y-6">
              {/* Options */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-lg">Opcje zlecenia</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Truck className="h-4 w-4" />
                        Dojazd
                      </Label>
                      <Select value={delivery} onValueChange={setDelivery}>
                        <SelectTrigger className="bg-zinc-800 border-zinc-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {deliveryOptions.map((option) => (
                            <SelectItem key={option.id} value={option.id}>
                              {option.name} - {option.price} zl
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Pilnosc
                      </Label>
                      <Select value={urgency} onValueChange={setUrgency}>
                        <SelectTrigger className="bg-zinc-800 border-zinc-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {urgencyOptions.map((option) => (
                            <SelectItem key={option.id} value={option.id}>
                              {option.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Selected Services (Desktop) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="hidden lg:block"
              >
                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg">Wybrane uslugi</CardTitle>
                    {selectedServices.length > 0 && (
                      <Button variant="ghost" size="sm" onClick={clearAll} className="text-xs">
                        <Trash2 className="h-3 w-3 mr-1" />
                        Wyczysc
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent>
                    {selectedServices.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <Calculator className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>Wybierz uslugi z listy</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                        {selectedServices.map((item) => {
                          const category = serviceCategories.find(c => c.id === item.categoryId)
                          return (
                            <div key={item.serviceId} className="p-3 bg-zinc-800/50 rounded-lg">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    {category && (
                                      <Badge variant="outline" className={`text-xs ${category.color} border-current`}>
                                        {category.name.split(" ")[0]}
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-sm font-medium truncate">{item.service.name}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {item.quantity} {getUnitLabel(item.service.unit, item.quantity)} x {item.service.price} zl
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="font-semibold text-primary">
                                    {item.service.price * item.quantity} zl
                                  </p>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 mt-1"
                                    onClick={() => removeService(item.serviceId)}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Price Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Podsumowanie</h3>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Uslugi:</span>
                        <span>{totalPrice.services} zl</span>
                      </div>
                      
                      {urgency === "pilna" && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Dodatek za pilnosc (+50%):</span>
                          <span className="text-primary">+{Math.round(totalPrice.services * 0.5)} zl</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Dojazd:</span>
                        <span>{totalPrice.delivery} zl</span>
                      </div>
                      
                      {totalPrice.belowMinimum && (
                        <div className="flex items-start gap-2 p-2 bg-yellow-500/10 rounded-lg text-xs">
                          <Info className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" />
                          <span className="text-yellow-500">
                            Minimalna wartosc zlecenia to 300 zl (bez dojazdu)
                          </span>
                        </div>
                      )}
                      
                      <div className="border-t border-zinc-700 pt-3">
                        <div className="flex justify-between items-end">
                          <span className="font-semibold">Razem (orientacyjnie):</span>
                          <span className="text-3xl font-bold text-primary">
                            {selectedServices.length > 0 ? totalPrice.total : 0} zl
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Oblicz koszt uslugi - detailed breakdown */}
                    {selectedServices.length > 0 && (
                      <div className="mb-4 p-4 bg-zinc-800/50 rounded-lg border border-zinc-700">
                        <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                          <Calculator className="h-4 w-4 text-primary" />
                          Oblicz koszt uslugi
                        </h4>
                        <div className="space-y-2 text-xs">
                          {selectedServices.map((item) => {
                            const category = serviceCategories.find(c => c.id === item.categoryId)
                            return (
                              <div key={item.serviceId} className="flex items-center justify-between py-1.5 border-b border-zinc-700/50 last:border-0">
                                <div className="flex-1 min-w-0">
                                  <span className="truncate block">{item.service.name}</span>
                                  <span className="text-muted-foreground">
                                    {item.quantity} {getUnitLabel(item.service.unit, item.quantity)} x {item.service.price} zl
                                  </span>
                                </div>
                                <span className="font-semibold ml-2 text-primary">{item.service.price * item.quantity} zl</span>
                              </div>
                            )
                          })}
                        </div>
                        <div className="mt-3 pt-3 border-t border-zinc-700 space-y-1.5 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Suma uslug:</span>
                            <span>{totalPrice.services} zl</span>
                          </div>
                          {urgency === "pilna" && (
                            <div className="flex justify-between text-red-400">
                              <span>Pilnosc (+50%):</span>
                              <span>+{Math.round(totalPrice.services * 0.5)} zl</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Dojazd:</span>
                            <span>{totalPrice.delivery} zl</span>
                          </div>
                          {totalPrice.belowMinimum && (
                            <div className="text-xs text-yellow-500 flex items-center gap-1">
                              <Info className="h-3 w-3" />
                              Min. wartosc zlecenia: 300 zl
                            </div>
                          )}
                          <div className="flex justify-between font-bold text-base pt-2 border-t border-zinc-700">
                            <span>RAZEM:</span>
                            <span className="text-primary">{totalPrice.total} zl</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <p className="text-xs text-muted-foreground mb-4">
                      * Cena orientacyjna. Dokladna wycena po kontakcie telefonicznym lub oględzinach.
                      Ceny dotycza robocizny - materialy po stronie klienta.
                    </p>

                    <div className="space-y-3">
                      {/* Zamow fachowca button */}
                      <Link href="/zamow-fachowca">
                        <Button size="lg" variant="outline" className="w-full bg-transparent border-primary/30 hover:bg-primary/10 mb-3">
                          <ArrowRight className="mr-2 h-4 w-4" />
                          Zamow fachowca online
                        </Button>
                      </Link>
                      
                      {/* Phone Dialog */}
                      <Dialog open={phoneDialogOpen} onOpenChange={setPhoneDialogOpen}>
                        <DialogTrigger asChild>
                          <Button size="lg" className="w-full">
                            <Phone className="mr-2 h-4 w-4" />
                            Zadzwon po wycene
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle className="text-xl font-bold">Wybierz numer telefonu</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-3 mt-4">
                            {phoneNumbers.map((phone) => (
                              <a
                                key={phone.number}
                                href={phone.href}
                                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors group"
                              >
                                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center">
                                  <Phone className="w-6 h-6 text-primary-foreground" />
                                </div>
                                <div>
                                  <div className="text-sm text-muted-foreground">{phone.name}</div>
                                  <div className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                                    {phone.number}
                                  </div>
                                </div>
                              </a>
                            ))}
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      {/* Quote Dialog */}
                      <Dialog open={quoteDialogOpen} onOpenChange={setQuoteDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="lg" className="w-full bg-transparent">
                            <Send className="mr-2 h-4 w-4" />
                            Wyslij wycene na email
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-xl font-bold">Wyslij wycene</DialogTitle>
                          </DialogHeader>
                          
                          {sendStatus && (
                            <div
                              className={`p-4 rounded-lg flex items-center gap-3 ${
                                sendStatus.type === "success"
                                  ? "bg-green-500/10 border border-green-500/30 text-green-400"
                                  : "bg-destructive/10 border border-destructive/30 text-destructive"
                              }`}
                            >
                              {sendStatus.type === "success" ? (
                                <CheckCircle className="w-5 h-5 shrink-0" />
                              ) : (
                                <AlertCircle className="w-5 h-5 shrink-0" />
                              )}
                              <p>{sendStatus.message}</p>
                            </div>
                          )}

                          {/* Quote Summary */}
                          {selectedServices.length > 0 && (
                            <div className="p-4 bg-zinc-800/50 rounded-lg mb-4">
                              <h4 className="font-semibold mb-2">Podsumowanie wyceny:</h4>
                              <div className="space-y-1 text-sm max-h-40 overflow-y-auto">
                                {selectedServices.map((item) => (
                                  <div key={item.serviceId} className="flex justify-between">
                                    <span className="truncate flex-1">{item.service.name}</span>
                                    <span className="ml-2 font-medium">{item.service.price * item.quantity} zl</span>
                                  </div>
                                ))}
                              </div>
                              <div className="border-t border-zinc-700 mt-2 pt-2 flex justify-between font-bold">
                                <span>Razem:</span>
                                <span className="text-primary">{totalPrice.total} zl</span>
                              </div>
                            </div>
                          )}

                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="quote-name">Imie i nazwisko *</Label>
                              <Input
                                id="quote-name"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                placeholder="Jan Kowalski"
                                className="mt-1.5 bg-secondary border-border"
                                disabled={isSending}
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor="quote-phone">Telefon *</Label>
                              <Input
                                id="quote-phone"
                                type="tel"
                                value={customerPhone}
                                onChange={(e) => setCustomerPhone(e.target.value)}
                                placeholder="+48 123 456 789"
                                className="mt-1.5 bg-secondary border-border"
                                disabled={isSending}
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor="quote-email">Email (opcjonalnie)</Label>
                              <Input
                                id="quote-email"
                                type="email"
                                value={customerEmail}
                                onChange={(e) => setCustomerEmail(e.target.value)}
                                placeholder="jan@przyklad.pl"
                                className="mt-1.5 bg-secondary border-border"
                                disabled={isSending}
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor="quote-message">Dodatkowe informacje</Label>
                              <Input
                                id="quote-message"
                                value={customerMessage}
                                onChange={(e) => setCustomerMessage(e.target.value)}
                                placeholder="np. preferowany termin, adres..."
                                className="mt-1.5 bg-secondary border-border"
                                disabled={isSending}
                              />
                            </div>

                            {/* RODO Consent */}
                            <div className="space-y-3 p-4 bg-secondary/50 rounded-lg border border-border">
                              <div className="flex items-start gap-3">
                                <Checkbox
                                  id="quote-consent"
                                  checked={consent}
                                  onCheckedChange={(checked) => setConsent(checked === true)}
                                  disabled={isSending}
                                  className="mt-0.5 shrink-0 border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                />
                                <Label htmlFor="quote-consent" className="text-sm text-foreground cursor-pointer leading-relaxed">
                                  Wyrazam zgode na przetwarzanie moich danych osobowych w celu realizacji zgloszenia i kontaktu zwrotnego.
                                  <span className="text-destructive ml-1">*</span>
                                </Label>
                              </div>
                              <div className="flex items-center gap-3 pl-7 text-sm">
                                <Link href="/polityka-prywatnosci" className="text-primary hover:underline" target="_blank">
                                  Polityka Prywatnosci
                                </Link>
                                <span className="text-muted-foreground">•</span>
                                <Link href="/rodo" className="text-primary hover:underline" target="_blank">
                                  RODO
                                </Link>
                              </div>
                            </div>
                            
                            <Button 
                              onClick={handleSendQuote} 
                              className="w-full" 
                              disabled={isSending || selectedServices.length === 0 || !consent}
                            >
                              {isSending ? (
                                <>
                                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                  Wysylanie...
                                </>
                              ) : (
                                <>
                                  <Send className="w-4 h-4 mr-2" />
                                  Wyslij wycene
                                </>
                              )}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Button asChild variant="ghost" size="sm" className="w-full">
                        <Link href="/cennik">
                          <FileText className="mr-2 h-4 w-4" />
                          Zobacz pelny cennik
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Info Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-sm text-muted-foreground">
                        <p className="font-medium text-foreground mb-1">Jak to dziala?</p>
                        <ul className="space-y-1 list-disc list-inside">
                          <li>Wybierz kategorie i uslugi</li>
                          <li>Podaj metraz lub ilosc</li>
                          <li>Wybierz opcje dojazdu</li>
                          <li>Zadzwon lub wyslij zapytanie</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
