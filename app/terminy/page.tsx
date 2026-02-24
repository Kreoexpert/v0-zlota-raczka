"use client"

import React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, ChevronRight, Calendar, Clock, CheckCircle, Phone, User, Mail, Wrench, ArrowLeft, Sun, Sunset, Moon, Loader2 } from "lucide-react"
import Link from "next/link"

const WEB3FORMS_ACCESS_KEY = "688dae4c-1fdd-43b7-8bd1-2c824d52529e"

interface BookingForm {
  name: string
  phone: string
  email: string
  service: string
  description: string
  preferredTime: string
}

const SERVICES = [
  "Hydraulika",
  "Elektryka", 
  "Montaż mebli",
  "Drobne remonty",
  "Malowanie",
  "Montaż karniszy i rolet",
  "Naprawa drzwi i okien",
  "Inne"
]

const DAYS = ["Pon", "Wt", "Śr", "Czw", "Pt", "Sob", "Nd"]
const MONTHS = [
  "Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec",
  "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"
]

const TIME_SLOTS = [
  { value: "08:00-10:00", label: "08:00 - 10:00", period: "rano", icon: Sun },
  { value: "10:00-12:00", label: "10:00 - 12:00", period: "rano", icon: Sun },
  { value: "12:00-14:00", label: "12:00 - 14:00", period: "południe", icon: Sun },
  { value: "14:00-16:00", label: "14:00 - 16:00", period: "popołudnie", icon: Sunset },
  { value: "16:00-18:00", label: "16:00 - 18:00", period: "popołudnie", icon: Sunset },
  { value: "18:00-20:00", label: "18:00 - 20:00", period: "wieczór", icon: Moon },
]

export default function TerminyPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState<BookingForm>({
    name: "",
    phone: "",
    email: "",
    service: "",
    description: "",
    preferredTime: ""
  })
  const [error, setError] = useState<string | null>(null)
  const [bookedTimes, setBookedTimes] = useState<string[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  const supabase = createClient()

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1

    const days: (number | null)[] = []
    
    for (let i = 0; i < startingDay; i++) {
      days.push(null)
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i)
    }
    
    return days
  }

  const isPastDate = (day: number) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    return checkDate < today
  }

  const isWeekend = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    const dayOfWeek = date.getDay()
    return dayOfWeek === 0 || dayOfWeek === 6
  }

  const isToday = (dateStr: string) => {
    const today = new Date()
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
    return dateStr === todayStr
  }

  const isSlotPassed = (slotValue: string, dateStr: string) => {
    if (!isToday(dateStr)) return false
    const now = new Date()
    const [startTime] = slotValue.split("-")
    const [hours, minutes] = startTime.split(":").map(Number)
    return now.getHours() > hours || (now.getHours() === hours && now.getMinutes() >= minutes)
  }

  const fetchBookedTimes = async (dateStr: string) => {
    setLoadingSlots(true)
    try {
      // Pobierz rezerwacje ktore sa potwierdzone lub oczekujace na dany dzien
      const { data } = await supabase
        .from("bookings")
        .select("preferred_time")
        .eq("preferred_date", dateStr)
        .in("status", ["pending", "confirmed"])
      
      if (data) {
        setBookedTimes(data.map(b => b.preferred_time).filter(Boolean))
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
    setForm({ ...form, preferredTime: "" })
    fetchBookedTimes(dateStr)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDate || !form.preferredTime) return

    setSubmitting(true)
    setError(null)

    try {
      // Wyślij email przez Web3Forms
      const web3formsResponse = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nowa rezerwacja terminu: ${form.service} - ${form.name}`,
          from_name: "Złota Rączka - Rezerwacja Terminu",
          name: form.name,
          phone: form.phone,
          email: form.email || "Nie podano",
          service: form.service,
          message: form.description || "Brak opisu",
          preferred_date: formatDate(selectedDate),
          preferred_time: form.preferredTime.replace("-", " - "),
          booking_details: `Data: ${formatDate(selectedDate)}\nGodzina: ${form.preferredTime.replace("-", " - ")}\nUsługa: ${form.service}\nTelefon: ${form.phone}\nEmail: ${form.email || "Nie podano"}\n\nOpis: ${form.description || "Brak"}`,
        }),
      })

      const web3formsResult = await web3formsResponse.json()

      if (!web3formsResult.success) {
        console.error("Web3Forms error:", web3formsResult)
        setError("Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń pod +48 453 633 382.")
        setSubmitting(false)
        return
      }

      // Zapisz do bazy danych (opcjonalnie, nawet jesli nie zadziala, email poszedl)
      try {
        await supabase
          .from("bookings")
          .insert({
            customer_name: form.name,
            customer_phone: form.phone,
            customer_email: form.email || null,
            service: form.service,
            message: form.description || null,
            preferred_date: selectedDate,
            preferred_time: form.preferredTime,
            status: "pending"
          })
      } catch (dbErr) {
        console.error("Database error (non-critical):", dbErr)
        // Kontynuuj - email zostal wyslany
      }

      setSuccess(true)
      setForm({ name: "", phone: "", email: "", service: "", description: "", preferredTime: "" })
      setSelectedDate(null)
    } catch (err) {
      console.error("Unexpected error:", err)
      setError("Wystąpił błąd. Spróbuj ponownie lub zadzwoń pod +48 453 633 382.")
    }

    setSubmitting(false)
  }

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-lg w-full text-center border-green-500/30 bg-green-500/5">
          <CardContent className="pt-10 pb-10">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in duration-300">
              <CheckCircle className="h-10 w-10 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold mb-3 text-green-500">Zapytanie wysłane!</h2>
            <p className="text-lg text-foreground mb-2">
              Dziękujemy za przesłanie prośby o rezerwację terminu.
            </p>
            <p className="text-muted-foreground mb-8">
              Skontaktujemy się z Tobą telefonicznie w ciągu 24 godzin, aby potwierdzić termin wizyty.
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
                  <span>Ustalimy szczegóły zlecenia</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">3.</span>
                  <span>Przyjedziemy w umówionym terminie</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <Button onClick={() => setSuccess(false)} className="w-full" size="lg">
                Zarezerwuj kolejny termin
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
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-zinc-900 border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Wróć na stronę główną
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Zarezerwuj termin</h1>
          <p className="text-muted-foreground mt-2">
            Wybierz dogodny dzień i godzinę. Potwierdzimy termin telefonicznie.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={prevMonth}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={nextMonth}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardDescription>
                  Kliknij na dzień, aby wybrać termin wizyty
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Days header */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {DAYS.map(day => (
                    <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                      {day}
                    </div>
                  ))}
                </div>
                
                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-1">
                  {getDaysInMonth().map((day, index) => {
                    if (day === null) {
                      return <div key={`empty-${index}`} className="aspect-square" />
                    }

                    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                    const isPast = isPastDate(day)
                    const weekend = isWeekend(day)
                    const isSelected = selectedDate === dateStr
                    const isToday = new Date().toISOString().split("T")[0] === dateStr

                    return (
                      <button
                        key={day}
                        onClick={() => handleDateClick(day)}
                        disabled={isPast}
                        className={`
                          aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all relative
                          ${isPast ? "text-muted-foreground/30 cursor-not-allowed" : "hover:bg-primary/20 cursor-pointer"}
                          ${isSelected ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}
                          ${isToday && !isSelected ? "ring-2 ring-primary/50" : ""}
                          ${weekend && !isPast && !isSelected ? "text-primary/70" : ""}
                        `}
                      >
                        {day}
                        {!isPast && (
                          <span className={`absolute bottom-1 w-1 h-1 rounded-full ${isSelected ? "bg-primary-foreground" : "bg-green-500"}`} />
                        )}
                      </button>
                    )
                  })}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-6 mt-6 pt-4 border-t border-border text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                    <span>Dostępny</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full ring-2 ring-primary/50" />
                    <span>Dzisiaj</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary/70 font-medium">26</span>
                    <span>Weekend</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Time slots */}
            {selectedDate && (
              <Card className="animate-in slide-in-from-top-4 duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Wybierz preferowaną godzinę
                  </CardTitle>
                  <CardDescription>
                    {formatDate(selectedDate)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {loadingSlots ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                      <span className="ml-2 text-muted-foreground">Sprawdzanie dostępności...</span>
                    </div>
                  ) : (
                    <>
                      {TIME_SLOTS.filter(slot => !bookedTimes.includes(slot.value) && !isSlotPassed(slot.value, selectedDate!)).length === 0 ? (
                        <div className="text-center py-8">
                          <Clock className="h-10 w-10 mx-auto mb-3 text-muted-foreground/50" />
                          <p className="font-semibold text-muted-foreground">Brak wolnych terminów w tym dniu</p>
                          <p className="text-sm text-muted-foreground mt-1">Wybierz inny dzień z kalendarza</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {TIME_SLOTS.filter(slot => !bookedTimes.includes(slot.value) && !isSlotPassed(slot.value, selectedDate!)).map(slot => {
                            const Icon = slot.icon
                            const isSelected = form.preferredTime === slot.value
                            
                            return (
                              <button
                                key={slot.value}
                                onClick={() => setForm({ ...form, preferredTime: slot.value })}
                                className={`
                                  p-4 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-2
                                  ${isSelected 
                                    ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105" 
                                    : "border-border hover:border-primary hover:bg-primary/5"
                                  }
                                `}
                              >
                                <Icon className={`h-5 w-5 ${isSelected ? "text-primary-foreground" : "text-primary"}`} />
                                <span className="font-semibold">{slot.label}</span>
                              </button>
                            )
                          })}
                        </div>
                      )}
                      <p className="text-xs text-muted-foreground text-center mt-4">
                        Wyświetlane są tylko wolne terminy. Potwierdzimy wizytę telefonicznie.
                      </p>
                    </>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Booking form */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Twoja rezerwacja</CardTitle>
                <CardDescription>
                  {selectedDate && form.preferredTime
                    ? `${formatDate(selectedDate)}, ${form.preferredTime.replace("-", " - ")}`
                    : selectedDate 
                      ? "Wybierz godzinę z listy"
                      : "Wybierz dzień z kalendarza"
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Imię i nazwisko *
                    </Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Jan Kowalski"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Telefon *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+48 123 456 789"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email (opcjonalnie)
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="jan@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service" className="flex items-center gap-2">
                      <Wrench className="h-4 w-4" />
                      Rodzaj usługi *
                    </Label>
                    <Select
                      value={form.service}
                      onValueChange={value => setForm({ ...form, service: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Wybierz usługę" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICES.map(service => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Opis problemu (opcjonalnie)</Label>
                    <Textarea
                      id="description"
                      value={form.description}
                      onChange={e => setForm({ ...form, description: e.target.value })}
                      placeholder="Opisz krótko, z czym potrzebujesz pomocy..."
                      rows={3}
                    />
                  </div>

                  {error && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-sm">
                      {error}
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    disabled={!selectedDate || !form.preferredTime || !form.name || !form.phone || !form.service || submitting}
                  >
                    {submitting ? "Wysyłanie..." : "Wyślij prośbę o rezerwację"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Po wysłaniu prośby skontaktujemy się z Tobą telefonicznie w celu potwierdzenia terminu.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
