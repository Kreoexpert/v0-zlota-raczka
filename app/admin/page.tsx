"use client"

import React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { 
  Calendar, Clock, Plus, Trash2, Check, X, Phone, Mail, User, Lock, LogOut, 
  ChevronLeft, ChevronRight, FileText, Edit, Eye, Save, Upload, ImageIcon, Loader2, ArrowLeft, Home, Layout
} from "lucide-react"
import Link from "next/link"
import { AdminSectionsTab } from "@/components/admin-sections-tab"
import {
  getAvailabilitySlots,
  addAvailabilitySlot,
  addMultipleSlots,
  deleteAvailabilitySlot,
  toggleSlotAvailability,
  getBookings,
  updateBookingStatus,
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  toggleBlogPostPublished,
} from "@/app/actions/admin"

const ADMIN_PASSWORD = "1.Kuba1212"

// Debounced textarea component with flush on blur for mobile compatibility
const DebouncedTextarea = React.memo(function DebouncedTextarea({ 
  value, 
  onChange, 
  delay = 300,
  onBlur,
  ...props 
}: { 
  value: string
  onChange: (value: string) => void
  delay?: number
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void
} & Omit<React.ComponentProps<typeof Textarea>, 'onChange' | 'value' | 'onBlur'>) {
  const [localValue, setLocalValue] = useState(value)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onChangeRef = useRef(onChange)
  const localValueRef = useRef(localValue)
  
  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])
  
  useEffect(() => {
    localValueRef.current = localValue
  }, [localValue])

  useEffect(() => {
    if (!timeoutRef.current && value !== localValue) {
      setLocalValue(value)
    }
  }, [value])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value
    setLocalValue(newValue)
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    timeoutRef.current = setTimeout(() => {
      onChangeRef.current(newValue)
      timeoutRef.current = null
    }, delay)
  }, [delay])

  const handleBlur = useCallback((e: React.FocusEvent<HTMLTextAreaElement>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    onChangeRef.current(localValueRef.current)
    onBlur?.(e)
  }, [onBlur])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return <Textarea value={localValue} onChange={handleChange} onBlur={handleBlur} {...props} />
})

// Debounced input component with flush on blur for mobile compatibility
const DebouncedInput = React.memo(function DebouncedInput({ 
  value, 
  onChange, 
  delay = 300,
  onBlur,
  ...props 
}: { 
  value: string
  onChange: (value: string) => void
  delay?: number
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
} & Omit<React.ComponentProps<typeof Input>, 'onChange' | 'value' | 'onBlur'>) {
  const [localValue, setLocalValue] = useState(value)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onChangeRef = useRef(onChange)
  const localValueRef = useRef(localValue)
  
  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])
  
  useEffect(() => {
    localValueRef.current = localValue
  }, [localValue])

  useEffect(() => {
    if (!timeoutRef.current && value !== localValue) {
      setLocalValue(value)
    }
  }, [value])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setLocalValue(newValue)
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    timeoutRef.current = setTimeout(() => {
      onChangeRef.current(newValue)
      timeoutRef.current = null
    }, delay)
  }, [delay])

  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    onChangeRef.current(localValueRef.current)
    onBlur?.(e)
  }, [onBlur])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return <Input value={localValue} onChange={handleChange} onBlur={handleBlur} {...props} />
})

interface AvailabilitySlot {
  id: string
  date: string
  start_time: string
  end_time: string
  is_available: boolean
}

interface Booking {
  id: string
  customer_name: string
  customer_phone: string
  customer_email: string
  service: string
  message: string
  status: string
  created_at: string
  preferred_date?: string
  preferred_time?: string
}

interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  cover_image: string
  category: string
  tags: string[]
  author: string
  is_published: boolean
  views_count: number
  created_at: string
  updated_at: string
  published_at: string | null
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [slots, setSlots] = useState<AvailabilitySlot[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  
  // New slot form
  const [newSlotDate, setNewSlotDate] = useState("")
  const [newSlotStartTime, setNewSlotStartTime] = useState("08:00")
  const [newSlotEndTime, setNewSlotEndTime] = useState("09:00")

  // Blog post form
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [postForm, setPostForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    cover_image: "",
    category: "poradnik",
    tags: "",
    is_published: false
  })

  // Form submission feedback
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    const auth = sessionStorage.getItem("admin_auth")
    if (auth === "true") {
      setIsAuthenticated(true)
    }
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      fetchSlots()
      fetchBookings()
      fetchBlogPosts()
    }
  }, [isAuthenticated])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      sessionStorage.setItem("admin_auth", "true")
      setError("")
    } else {
      setError("Niepoprawne haslo")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem("admin_auth")
  }

  const fetchSlots = async () => {
    const { data } = await getAvailabilitySlots()
    if (data) setSlots(data as AvailabilitySlot[])
  }

  const fetchBookings = async () => {
    const { data } = await getBookings()
    if (data) setBookings(data as Booking[])
  }

  const fetchBlogPosts = async () => {
    const { data } = await getBlogPosts()
    if (data) setBlogPosts(data as BlogPost[])
  }

  const addSlot = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const { error } = await addAvailabilitySlot(newSlotDate, newSlotStartTime, newSlotEndTime)

    if (!error) {
      fetchSlots()
      setNewSlotDate("")
      setNewSlotStartTime("08:00")
      setNewSlotEndTime("09:00")
    }
    setLoading(false)
  }

  const handleAddMultipleSlots = async () => {
    if (!newSlotDate) return
    setLoading(true)
    await addMultipleSlots(newSlotDate)
    fetchSlots()
    setNewSlotDate("")
    setLoading(false)
  }

  const deleteSlot = async (id: string) => {
    await deleteAvailabilitySlot(id)
    fetchSlots()
  }

  const handleToggleSlotAvailability = async (id: string, currentStatus: boolean) => {
    await toggleSlotAvailability(id, currentStatus)
    fetchSlots()
  }

  const handleUpdateBookingStatus = async (id: string, status: string) => {
    await updateBookingStatus(id, status)
    fetchBookings()
    fetchSlots()
  }

  // Blog functions
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[ąàáâãäå]/g, 'a')
      .replace(/[ćç]/g, 'c')
      .replace(/[ę]/g, 'e')
      .replace(/[ł]/g, 'l')
      .replace(/[ń]/g, 'n')
      .replace(/[óòôõö]/g, 'o')
      .replace(/[ś]/g, 's')
      .replace(/[ź]/g, 'z')
      .replace(/[ż]/g, 'z')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const handleTitleChange = useCallback((title: string) => {
    setPostForm(prev => ({
      ...prev,
      title,
      slug: editingPost ? prev.slug : generateSlug(title)
    }))
  }, [editingPost])

  const resetPostForm = () => {
    setEditingPost(null)
    setPostForm({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      cover_image: "",
      category: "hydraulika",
      tags: "",
      is_published: false
    })
  }

  const editPost = (post: BlogPost) => {
    setEditingPost(post)
    setPostForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || "",
      content: post.content,
      cover_image: post.cover_image || "",
      category: post.category,
      tags: post.tags?.join(", ") || "",
      is_published: post.is_published
    })
  }

  const savePost = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaveError(null)
    setSaveSuccess(false)
    setLoading(true)

    if (!postForm.title.trim()) {
      setSaveError("Tytul jest wymagany")
      setLoading(false)
      return
    }
    if (!postForm.slug.trim()) {
      setSaveError("Slug jest wymagany")
      setLoading(false)
      return
    }
    if (!postForm.content.trim()) {
      setSaveError("Tresc jest wymagana")
      setLoading(false)
      return
    }

    try {
      const postData = {
        title: postForm.title.trim(),
        slug: postForm.slug.trim(),
        excerpt: postForm.excerpt.trim(),
        content: postForm.content.trim(),
        cover_image: postForm.cover_image || "",
        category: postForm.category,
        tags: postForm.tags.split(",").map(t => t.trim()).filter(Boolean),
        is_published: postForm.is_published,
      }

      if (editingPost) {
        const { error } = await updateBlogPost(editingPost.id, postData)
        if (error) {
          setSaveError(`Blad zapisu: ${error}`)
          setLoading(false)
          return
        }
      } else {
        const { error } = await createBlogPost(postData)
        if (error) {
          setSaveError(`Blad zapisu: ${error}`)
          setLoading(false)
          return
        }
      }

      setSaveSuccess(true)
      fetchBlogPosts()
      resetPostForm()
      
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (err) {
      console.error("[v0] Save post error:", err)
      setSaveError(`Nieoczekiwany blad: ${err instanceof Error ? err.message : 'Sprobuj ponownie'}`)
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePost = async (id: string) => {
    if (confirm("Czy na pewno chcesz usunac ten post?")) {
      await deleteBlogPost(id)
      fetchBlogPosts()
    }
  }

  const handleTogglePostPublished = async (id: string, currentStatus: boolean) => {
    await toggleBlogPostPublished(id, currentStatus)
    fetchBlogPosts()
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("pl-PL", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  const formatTime = (timeStr: string) => {
    return timeStr?.slice(0, 5) || ""
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">Oczekuje</Badge>
      case "confirmed":
        return <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50">Potwierdzona</Badge>
      case "cancelled":
        return <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/50">Anulowana</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getCategoryBadge = (category: string) => {
    const colors: Record<string, string> = {
      poradnik: "bg-blue-500/20 text-blue-400 border-blue-500/50",
      aktualnosci: "bg-green-500/20 text-green-400 border-green-500/50",
      porady: "bg-purple-500/20 text-purple-400 border-purple-500/50",
      realizacje: "bg-orange-500/20 text-orange-400 border-orange-500/50"
    }
    return <Badge variant="outline" className={colors[category] || ""}>{category}</Badge>
  }

  // Calendar navigation
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  // Get slots for current month view
  const getSlotsForMonth = () => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    return slots.filter(slot => {
      const slotDate = new Date(slot.date)
      return slotDate.getFullYear() === year && slotDate.getMonth() === month
    })
  }

  // Group slots by date
  const groupedSlots = getSlotsForMonth().reduce((acc, slot) => {
    if (!acc[slot.date]) {
      acc[slot.date] = []
    }
    acc[slot.date].push(slot)
    return acc
  }, {} as Record<string, AvailabilitySlot[]>)

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Left side - Background image */}
        <div className="relative hidden lg:flex lg:w-1/2 xl:w-3/5 items-end overflow-hidden">
          <img
            src="/images/admin-bg.jpg"
            alt="Fachowiec przy pracy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
          <div className="relative z-10 p-10 pb-14 w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/90 flex items-center justify-center">
                <Home className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-foreground font-bold text-xl tracking-tight">DAMBUD TEAM</span>
            </div>
            <h2 className="text-3xl xl:text-4xl font-bold text-foreground leading-tight text-balance">
              Panel zarzadzania<br />
              <span className="text-primary">Twoja firma, Twoje zasady.</span>
            </h2>
            <p className="mt-3 text-muted-foreground text-base max-w-md leading-relaxed">
              Zarzadzaj rezerwacjami, opiniami i blogiem z jednego miejsca.
            </p>
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="flex-1 flex flex-col bg-background min-h-screen lg:min-h-0">
          <div className="relative lg:hidden h-48 overflow-hidden">
            <img
              src="/images/admin-bg.jpg"
              alt="Fachowiec przy pracy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-background" />
            <div className="absolute top-4 left-4 z-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground transition-colors text-sm font-medium bg-black/30 backdrop-blur-sm rounded-lg px-3 py-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                Powrot
              </Link>
            </div>
          </div>

          <div className="hidden lg:block p-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Powrot do strony glownej
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-center px-6 py-8 lg:py-0">
            <div className="w-full max-w-sm">
              <div className="lg:hidden flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-primary/90 flex items-center justify-center">
                  <Home className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-foreground font-bold text-lg tracking-tight">DAMBUD TEAM</span>
              </div>

              <div className="mb-8">
                <h1 className="text-2xl font-bold text-foreground tracking-tight">Panel Administracyjny</h1>
                <p className="text-muted-foreground mt-1.5 text-sm">Wprowadz haslo, aby kontynuowac</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-foreground">Haslo</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      autoComplete="current-password"
                      inputMode="text"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Wprowadz haslo"
                      className="pl-10 h-11 bg-secondary/50 border-border focus:border-primary focus:ring-primary/20 transition-colors"
                    />
                  </div>
                </div>
                {error && (
                  <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                    <X className="h-4 w-4 shrink-0" />
                    {error}
                  </div>
                )}
                <Button type="submit" className="w-full h-11 font-semibold text-sm">
                  <Lock className="h-4 w-4 mr-2" />
                  Zaloguj sie
                </Button>
              </form>

              <p className="mt-8 text-center text-xs text-muted-foreground/60">
                Dostep tylko dla upowaznionych osob
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const pendingBookings = bookings.filter(b => b.status === "pending")

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Panel Administracyjny</h1>
              <p className="text-sm text-muted-foreground">Zarzadzaj strona</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout} className="bg-transparent">
            <LogOut className="h-4 w-4 mr-2" />
            Wyloguj
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {pendingBookings.length > 0 && (
          <div className="mb-6">
            <Card className="border-yellow-500/50 bg-yellow-500/10">
              <CardContent className="py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                    <Clock className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-yellow-400">
                      {pendingBookings.length} {pendingBookings.length === 1 ? "rezerwacja oczekuje" : "rezerwacji oczekuje"}
                    </p>
                    <p className="text-sm text-muted-foreground">Przejdz do zakladki Rezerwacje</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs defaultValue="slots" className="space-y-6">
          <TabsList className="bg-card border border-border flex-wrap h-auto p-1">
            <TabsTrigger value="slots" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Terminy
            </TabsTrigger>
            <TabsTrigger value="bookings" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground relative">
              Rezerwacje
              {pendingBookings.length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-yellow-500 rounded-full text-xs text-black font-bold">
                  {pendingBookings.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="blog" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <FileText className="h-4 w-4 mr-1" />
              Blog
            </TabsTrigger>
            <TabsTrigger value="sections" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Layout className="h-4 w-4 mr-1" />
              Sekcje
            </TabsTrigger>
          </TabsList>

          {/* TERMINY TAB */}
          <TabsContent value="slots" className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-primary" />
                  Dodaj nowy termin
                </CardTitle>
                <CardDescription>Wybierz date i godziny dostepnosci</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={addSlot} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Data</Label>
                      <Input
                        id="date"
                        type="date"
                        value={newSlotDate}
                        onChange={(e) => setNewSlotDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className="bg-background border-border"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="start">Godzina rozpoczecia</Label>
                      <Input
                        id="start"
                        type="time"
                        value={newSlotStartTime}
                        onChange={(e) => setNewSlotStartTime(e.target.value)}
                        className="bg-background border-border"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="end">Godzina zakonczenia</Label>
                      <Input
                        id="end"
                        type="time"
                        value={newSlotEndTime}
                        onChange={(e) => setNewSlotEndTime(e.target.value)}
                        className="bg-background border-border"
                        required
                      />
                    </div>
                    <div className="flex items-end gap-2">
                      <Button type="submit" disabled={loading} className="flex-1">
                        <Plus className="h-4 w-4 mr-2" />
                        Dodaj
                      </Button>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAddMultipleSlots}
                      disabled={loading || !newSlotDate}
                      className="bg-transparent"
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Dodaj caly dzien (8:00-18:00)
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Kalendarz terminow
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={prevMonth} className="bg-transparent">
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="min-w-[150px] text-center font-medium">
                      {currentMonth.toLocaleDateString("pl-PL", { month: "long", year: "numeric" })}
                    </span>
                    <Button variant="outline" size="icon" onClick={nextMonth} className="bg-transparent">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {Object.keys(groupedSlots).length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Brak terminow w tym miesiacu</p>
                    <p className="text-sm">Dodaj nowe terminy powyzej</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {Object.entries(groupedSlots)
                      .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
                      .map(([date, dateSlots]) => (
                        <div key={date} className="border border-border rounded-lg overflow-hidden">
                          <div className="bg-muted/50 px-4 py-3 border-b border-border">
                            <h3 className="font-semibold">{formatDate(date)}</h3>
                          </div>
                          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            {dateSlots
                              .sort((a, b) => a.start_time.localeCompare(b.start_time))
                              .map((slot) => (
                                <div
                                  key={slot.id}
                                  className={`flex items-center justify-between p-3 rounded-lg border ${
                                    slot.is_available
                                      ? "bg-green-500/10 border-green-500/30"
                                      : "bg-red-500/10 border-red-500/30"
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    <Clock className={`h-4 w-4 ${slot.is_available ? "text-green-500" : "text-red-500"}`} />
                                    <span className="font-medium">
                                      {formatTime(slot.start_time)} - {formatTime(slot.end_time)}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      onClick={() => handleToggleSlotAvailability(slot.id, slot.is_available)}
                                      className={`h-8 w-8 ${slot.is_available ? "hover:bg-red-500/20" : "hover:bg-green-500/20"}`}
                                      title={slot.is_available ? "Oznacz jako niedostepny" : "Oznacz jako dostepny"}
                                    >
                                      {slot.is_available ? (
                                        <X className="h-4 w-4 text-red-500" />
                                      ) : (
                                        <Check className="h-4 w-4 text-green-500" />
                                      )}
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      onClick={() => deleteSlot(slot.id)}
                                      className="h-8 w-8 hover:bg-red-500/20"
                                      title="Usun termin"
                                    >
                                      <Trash2 className="h-4 w-4 text-red-500" />
                                    </Button>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* REZERWACJE TAB */}
          <TabsContent value="bookings" className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Lista rezerwacji
                </CardTitle>
                <CardDescription>Zarzadzaj rezerwacjami klientow</CardDescription>
              </CardHeader>
              <CardContent>
                {bookings.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Brak rezerwacji</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div
                        key={booking.id}
                        className={`border rounded-lg overflow-hidden ${
                          booking.status === "pending"
                            ? "border-yellow-500/50 bg-yellow-500/5"
                            : booking.status === "confirmed"
                            ? "border-green-500/30 bg-green-500/5"
                            : "border-border"
                        }`}
                      >
                        <div className="p-4">
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center gap-3">
                                <h3 className="font-semibold text-lg">{booking.customer_name}</h3>
                                {getStatusBadge(booking.status)}
                              </div>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Phone className="h-4 w-4" />
                                  <a href={`tel:${booking.customer_phone}`} className="hover:text-primary">
                                    {booking.customer_phone}
                                  </a>
                                </div>
                                {booking.customer_email && (
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    <a href={`mailto:${booking.customer_email}`} className="hover:text-primary">
                                      {booking.customer_email}
                                    </a>
                                  </div>
                                )}
                              </div>

                              {booking.preferred_date && (
                                <div className="flex items-center gap-2 text-sm bg-muted/50 px-3 py-2 rounded-lg w-fit">
                                  <Calendar className="h-4 w-4 text-primary" />
                                  <span>{formatDate(booking.preferred_date)}</span>
                                  {booking.preferred_time && (
                                    <>
                                      <span className="text-muted-foreground">|</span>
                                      <Clock className="h-4 w-4 text-primary" />
                                      <span>{booking.preferred_time}</span>
                                    </>
                                  )}
                                </div>
                              )}

                              <div className="space-y-1">
                                <p className="text-sm">
                                  <span className="text-muted-foreground">Usluga:</span>{" "}
                                  <span className="font-medium">{booking.service}</span>
                                </p>
                                {booking.message && (
                                  <p className="text-sm">
                                    <span className="text-muted-foreground">Opis:</span>{" "}
                                    {booking.message}
                                  </p>
                                )}
                              </div>
                            </div>

                            {booking.status === "pending" && (
                              <div className="flex gap-2 md:flex-col">
                                <Button
                                  onClick={() => handleUpdateBookingStatus(booking.id, "confirmed")}
                                  className="flex-1 md:flex-none bg-green-600 hover:bg-green-700"
                                >
                                  <Check className="h-4 w-4 mr-2" />
                                  Potwierdz
                                </Button>
                                <Button
                                  variant="outline"
                                  onClick={() => handleUpdateBookingStatus(booking.id, "cancelled")}
                                  className="flex-1 md:flex-none bg-transparent border-red-500/50 text-red-500 hover:bg-red-500/10"
                                >
                                  <X className="h-4 w-4 mr-2" />
                                  Anuluj
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* BLOG TAB */}
          <TabsContent value="blog" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Blog form */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {editingPost ? <Edit className="h-5 w-5 text-primary" /> : <Plus className="h-5 w-5 text-primary" />}
                    {editingPost ? "Edytuj post" : "Nowy post"}
                  </CardTitle>
                  <CardDescription>
                    {editingPost ? "Edytuj istniejacy artykul" : "Dodaj nowy artykul na bloga"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={savePost} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Tytul</Label>
                      <DebouncedInput
                        id="title"
                        value={postForm.title}
                        onChange={handleTitleChange}
                        placeholder="Tytul artykulu"
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="slug">Slug (URL)</Label>
                      <DebouncedInput
                        id="slug"
                        value={postForm.slug}
                        onChange={(slug) => setPostForm(prev => ({ ...prev, slug }))}
                        placeholder="tytul-artykulu"
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="excerpt">Zajawka</Label>
                      <DebouncedTextarea
                        id="excerpt"
                        value={postForm.excerpt}
                        onChange={(excerpt) => setPostForm(prev => ({ ...prev, excerpt }))}
                        placeholder="Krotki opis artykulu..."
                        className="bg-background border-border min-h-[80px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="content">Tresc</Label>
                      <DebouncedTextarea
                        id="content"
                        value={postForm.content}
                        onChange={(content) => setPostForm(prev => ({ ...prev, content }))}
                        placeholder="Pelna tresc artykulu..."
                        className="bg-background border-border min-h-[200px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cover_image">URL obrazka</Label>
                      <DebouncedInput
                        id="cover_image"
                        value={postForm.cover_image}
                        onChange={(cover_image) => setPostForm(prev => ({ ...prev, cover_image }))}
                        placeholder="https://..."
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="category">Kategoria</Label>
                        <Select
                          value={postForm.category}
                          onValueChange={(category) => setPostForm(prev => ({ ...prev, category }))}
                        >
                          <SelectTrigger className="bg-background border-border">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hydraulika">Hydraulika</SelectItem>
                            <SelectItem value="elektryka">Elektryka</SelectItem>
                            <SelectItem value="remonty">Remonty</SelectItem>
                            <SelectItem value="ogrzewanie">Ogrzewanie</SelectItem>
                            <SelectItem value="porady">Porady</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tags">Tagi (oddzielone przecinkami)</Label>
                        <DebouncedInput
                          id="tags"
                          value={postForm.tags}
                          onChange={(tags) => setPostForm(prev => ({ ...prev, tags }))}
                          placeholder="tag1, tag2, tag3"
                          className="bg-background border-border"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        id="is_published"
                        checked={postForm.is_published}
                        onCheckedChange={(is_published) => setPostForm(prev => ({ ...prev, is_published }))}
                      />
                      <Label htmlFor="is_published">Opublikuj od razu</Label>
                    </div>

                    {saveError && (
                      <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                        <X className="h-4 w-4 shrink-0" />
                        {saveError}
                      </div>
                    )}

                    {saveSuccess && (
                      <div className="flex items-center gap-2 text-sm text-green-400 bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-2">
                        <Check className="h-4 w-4 shrink-0" />
                        Post zapisany pomyslnie!
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button type="submit" disabled={loading} className="flex-1">
                        {loading ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4 mr-2" />
                        )}
                        {editingPost ? "Zapisz zmiany" : "Dodaj post"}
                      </Button>
                      {editingPost && (
                        <Button type="button" variant="outline" onClick={resetPostForm} className="bg-transparent">
                          Anuluj
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Blog posts list */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Lista postow
                  </CardTitle>
                  <CardDescription>{blogPosts.length} postow</CardDescription>
                </CardHeader>
                <CardContent>
                  {blogPosts.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Brak postow</p>
                      <p className="text-sm">Dodaj pierwszy post</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {blogPosts.map((post) => (
                        <div
                          key={post.id}
                          className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-medium truncate">{post.title}</h3>
                                {getCategoryBadge(post.category)}
                              </div>
                              <p className="text-sm text-muted-foreground truncate">{post.excerpt}</p>
                              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                                <span>{new Date(post.created_at).toLocaleDateString("pl-PL")}</span>
                                <Badge variant={post.is_published ? "default" : "secondary"} className="text-xs">
                                  {post.is_published ? "Opublikowany" : "Szkic"}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleTogglePostPublished(post.id, post.is_published)}
                                className="h-8 w-8"
                                title={post.is_published ? "Cofnij publikacje" : "Opublikuj"}
                              >
                                <Eye className={`h-4 w-4 ${post.is_published ? "text-green-500" : "text-muted-foreground"}`} />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => editPost(post)}
                                className="h-8 w-8"
                                title="Edytuj"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeletePost(post.id)}
                                className="h-8 w-8 hover:bg-red-500/20"
                                title="Usun"
                              >
                                <Trash2 className="h-4 w-4 text-red-500" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* SEKCJE TAB */}
          <TabsContent value="sections">
            <AdminSectionsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
