"use client"

import React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { createBrowserClient } from "@supabase/ssr"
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
  ChevronLeft, ChevronRight, FileText, Star, Edit, Eye, Save, MessageSquare, Upload, ImageIcon, Loader2, ArrowLeft, Home, Layout
} from "lucide-react"
import Link from "next/link"
import { AdminSectionsTab } from "@/components/admin-sections-tab"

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
  
  // Keep refs updated
  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])
  
  useEffect(() => {
    localValueRef.current = localValue
  }, [localValue])

  // Sync local value when external value changes (e.g., when editing a post or form reset)
  useEffect(() => {
    // Only sync if we're not currently typing (no pending timeout)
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

  // Flush pending changes on blur - critical for mobile!
  const handleBlur = useCallback((e: React.FocusEvent<HTMLTextAreaElement>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    // Immediately sync the current local value
    onChangeRef.current(localValueRef.current)
    onBlur?.(e)
  }, [onBlur])

  // Cleanup timeout on unmount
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
  
  // Keep refs updated
  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])
  
  useEffect(() => {
    localValueRef.current = localValue
  }, [localValue])

  // Sync local value when external value changes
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

  // Flush pending changes on blur - critical for mobile!
  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    // Immediately sync the current local value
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
  slot_id: string
  customer_name: string
  customer_phone: string
  customer_email: string
  service: string
  message: string
  status: string
  created_at: string
  availability_slots?: AvailabilitySlot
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

interface Review {
  id: string
  author_name: string
  author_email: string
  rating: number
  title: string
  content: string
  service_type: string
  is_verified: boolean
  is_approved: boolean
  is_featured: boolean
  admin_response: string | null
  created_at: string
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [slots, setSlots] = useState<AvailabilitySlot[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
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

  // Review response form
  const [respondingToReview, setRespondingToReview] = useState<string | null>(null)
  const [adminResponse, setAdminResponse] = useState("")

  // Image upload
  const [uploadingImage, setUploadingImage] = useState(false)
  
  // Form submission feedback
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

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
      fetchReviews()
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
    const { data } = await supabase
      .from("availability_slots")
      .select("*")
      .order("date", { ascending: true })
      .order("start_time", { ascending: true })
    
    if (data) setSlots(data)
  }

  const fetchBookings = async () => {
    const { data } = await supabase
      .from("bookings")
      .select("*, availability_slots(*)")
      .order("created_at", { ascending: false })
    
    if (data) setBookings(data)
  }

  const fetchBlogPosts = async () => {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false })
    
    if (error) {
      console.error("[v0] fetchBlogPosts error:", error)
    }
    if (data) setBlogPosts(data)
  }

  const fetchReviews = async () => {
    const { data } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false })
    
    if (data) setReviews(data)
  }

  const addSlot = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const { error } = await supabase.from("availability_slots").insert({
      date: newSlotDate,
      start_time: newSlotStartTime,
      end_time: newSlotEndTime,
      is_available: true,
    })

    if (!error) {
      fetchSlots()
      setNewSlotDate("")
      setNewSlotStartTime("08:00")
      setNewSlotEndTime("09:00")
    }
    setLoading(false)
  }

  const addMultipleSlots = async () => {
    if (!newSlotDate) return
    setLoading(true)

    const timeSlots = [
      { start: "08:00", end: "10:00" },
      { start: "10:00", end: "12:00" },
      { start: "12:00", end: "14:00" },
      { start: "14:00", end: "16:00" },
      { start: "16:00", end: "18:00" },
    ]

    const slotsToInsert = timeSlots.map(slot => ({
      date: newSlotDate,
      start_time: slot.start,
      end_time: slot.end,
      is_available: true,
    }))

    await supabase.from("availability_slots").insert(slotsToInsert)
    fetchSlots()
    setNewSlotDate("")
    setLoading(false)
  }

  const deleteSlot = async (id: string) => {
    await supabase.from("availability_slots").delete().eq("id", id)
    fetchSlots()
  }

  const toggleSlotAvailability = async (id: string, currentStatus: boolean) => {
    await supabase
      .from("availability_slots")
      .update({ is_available: !currentStatus })
      .eq("id", id)
    fetchSlots()
  }

  const updateBookingStatus = async (id: string, status: string, slotId: string) => {
    await supabase.from("bookings").update({ status }).eq("id", id)
    
    if (status === "confirmed") {
      await supabase
        .from("availability_slots")
        .update({ is_available: false })
        .eq("id", slotId)
    } else if (status === "cancelled") {
      await supabase
        .from("availability_slots")
        .update({ is_available: true })
        .eq("id", slotId)
    }
    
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

    // Walidacja - upewnij sie ze pola sa wypelnione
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

    const now = new Date().toISOString()

    try {
      if (editingPost) {
        // Przy edycji - nie nadpisuj created_at, a published_at tylko gdy zmienia się status na opublikowany
        const updateData: Record<string, unknown> = {
          title: postForm.title.trim(),
          slug: postForm.slug.trim(),
          excerpt: postForm.excerpt.trim(),
          content: postForm.content.trim(),
          cover_image: postForm.cover_image || null,
          category: postForm.category,
          tags: postForm.tags.split(",").map(t => t.trim()).filter(Boolean),
          is_published: postForm.is_published,
          updated_at: now
        }
        
        // Ustaw published_at tylko gdy post jest publikowany po raz pierwszy
        if (postForm.is_published && !editingPost.published_at) {
          updateData.published_at = now
        } else if (!postForm.is_published) {
          updateData.published_at = null
        }
        // Jeśli post był już opublikowany i nadal jest - nie zmieniaj published_at

        const { error } = await supabase
          .from("blog_posts")
          .update(updateData)
          .eq("id", editingPost.id)
        
        if (error) {
          console.error("[v0] Supabase update error:", error)
          setSaveError(`Błąd zapisu: ${error.message}`)
          setLoading(false)
          return
        }
      } else {
        // Przy tworzeniu nowego posta - ustaw created_at i published_at
        const insertData = {
          title: postForm.title.trim(),
          slug: postForm.slug.trim(),
          excerpt: postForm.excerpt.trim(),
          content: postForm.content.trim(),
          cover_image: postForm.cover_image || null,
          category: postForm.category,
          tags: postForm.tags.split(",").map(t => t.trim()).filter(Boolean),
          is_published: postForm.is_published,
          created_at: now,
          updated_at: now,
          published_at: postForm.is_published ? now : null
        }

        const { error } = await supabase
          .from("blog_posts")
          .insert(insertData)
        
        if (error) {
          console.error("[v0] Supabase insert error:", error)
          setSaveError(`Błąd zapisu: ${error.message}`)
          setLoading(false)
          return
        }
      }

      setSaveSuccess(true)
      fetchBlogPosts()
      resetPostForm()
      
      // Ukryj komunikat sukcesu po 3 sekundach
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (err) {
      console.error("[v0] Save post error:", err)
      setSaveError(`Nieoczekiwany blad: ${err instanceof Error ? err.message : 'Sprobuj ponownie'}`)
    } finally {
      setLoading(false)
    }
  }

  const deletePost = async (id: string) => {
    if (confirm("Czy na pewno chcesz usunac ten post?")) {
      await supabase.from("blog_posts").delete().eq("id", id)
      fetchBlogPosts()
    }
  }

  const togglePostPublished = async (id: string, currentStatus: boolean) => {
    await supabase
      .from("blog_posts")
      .update({ 
        is_published: !currentStatus,
        published_at: !currentStatus ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq("id", id)
    fetchBlogPosts()
  }

  // Review functions
  const toggleReviewApproved = async (id: string, currentStatus: boolean) => {
    await supabase
      .from("reviews")
      .update({ is_approved: !currentStatus })
      .eq("id", id)
    fetchReviews()
  }

  const toggleReviewFeatured = async (id: string, currentStatus: boolean) => {
    await supabase
      .from("reviews")
      .update({ is_featured: !currentStatus })
      .eq("id", id)
    fetchReviews()
  }

  const submitAdminResponse = async (reviewId: string) => {
    await supabase
      .from("reviews")
      .update({ admin_response: adminResponse })
      .eq("id", reviewId)
    fetchReviews()
    setRespondingToReview(null)
    setAdminResponse("")
  }

  const deleteReview = async (id: string) => {
    if (confirm("Czy na pewno chcesz usunac te opinie?")) {
      await supabase.from("reviews").delete().eq("id", id)
      fetchReviews()
    }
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
    return timeStr.slice(0, 5)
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
          {/* Dark overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
          {/* Text overlay */}
          <div className="relative z-10 p-10 pb-14 w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/90 flex items-center justify-center">
                <Home className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-foreground font-bold text-xl tracking-tight">Zlota Raczka</span>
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
          {/* Mobile background image */}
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

          {/* Desktop back link */}
          <div className="hidden lg:block p-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Powrót do strony głównej
            </Link>
          </div>

          {/* Login form centered */}
          <div className="flex-1 flex items-center justify-center px-6 py-8 lg:py-0">
            <div className="w-full max-w-sm">
              {/* Mobile branding */}
              <div className="lg:hidden flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-primary/90 flex items-center justify-center">
                  <Home className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-foreground font-bold text-lg tracking-tight">Złota Rączka</span>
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
  const pendingReviews = reviews.filter(r => !r.is_approved)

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
        {(pendingBookings.length > 0 || pendingReviews.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {pendingBookings.length > 0 && (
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
                      <p className="text-sm text-muted-foreground">Przejdź do zakładki Rezerwacje</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            {pendingReviews.length > 0 && (
              <Card className="border-blue-500/50 bg-blue-500/10">
                <CardContent className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <Star className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-blue-400">
                        {pendingReviews.length} {pendingReviews.length === 1 ? "opinia oczekuje" : "opinii oczekuje"}
                      </p>
                      <p className="text-sm text-muted-foreground">Przejdź do zakładki Opinie</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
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
            <TabsTrigger value="reviews" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground relative">
              <Star className="h-4 w-4 mr-1" />
              Opinie
              {pendingReviews.length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-blue-500 rounded-full text-xs text-white font-bold">
                  {pendingReviews.length}
                </span>
              )}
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
                      onClick={addMultipleSlots}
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
                                      onClick={() => toggleSlotAvailability(slot.id, slot.is_available)}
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

                              {booking.availability_slots && (
                                <div className="flex items-center gap-2 text-sm bg-muted/50 px-3 py-2 rounded-lg w-fit">
                                  <Calendar className="h-4 w-4 text-primary" />
                                  <span>{formatDate(booking.availability_slots.date)}</span>
                                  <span className="text-muted-foreground">|</span>
                                  <Clock className="h-4 w-4 text-primary" />
                                  <span>
                                    {formatTime(booking.availability_slots.start_time)} - {formatTime(booking.availability_slots.end_time)}
                                  </span>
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
                                  onClick={() => updateBookingStatus(booking.id, "confirmed", booking.slot_id)}
                                  className="flex-1 md:flex-none bg-green-600 hover:bg-green-700"
                                >
                                  <Check className="h-4 w-4 mr-2" />
                                  Potwierdz
                                </Button>
                                <Button
                                  variant="outline"
                                  onClick={() => updateBookingStatus(booking.id, "cancelled", booking.slot_id)}
                                  className="flex-1 md:flex-none bg-transparent border-red-500/50 text-red-500 hover:bg-red-500/10"
                                >
                                  <X className="h-4 w-4 mr-2" />
                                  Odrzuc
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="bg-muted/30 px-4 py-2 text-xs text-muted-foreground border-t border-border">
                          Utworzono: {new Date(booking.created_at).toLocaleString("pl-PL")}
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
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {editingPost ? <Edit className="h-5 w-5 text-primary" /> : <Plus className="h-5 w-5 text-primary" />}
                  {editingPost ? "Edytuj post" : "Dodaj nowy post"}
                </CardTitle>
                <CardDescription>
                  {editingPost ? "Edytuj istniejacy wpis na blogu" : "Utworz nowy wpis na blogu/poradniku"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={savePost} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Tytul</Label>
                      <DebouncedInput
                        id="title"
                        value={postForm.title}
                        onChange={(value) => handleTitleChange(value)}
                        placeholder="Tytul artykulu"
                        className="bg-background border-border"
                        required
                        delay={200}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="slug">Slug (URL)</Label>
                      <DebouncedInput
                        id="slug"
                        value={postForm.slug}
                        onChange={(value) => setPostForm(prev => ({ ...prev, slug: value }))}
                        placeholder="tytul-artykulu"
                        className="bg-background border-border"
                        required
                        delay={200}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Kategoria</Label>
                      <Select 
                        value={postForm.category} 
                        onValueChange={(value) => setPostForm(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger className="bg-background border-border">
                          <SelectValue placeholder="Wybierz kategorie" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hydraulika">Hydraulika</SelectItem>
                          <SelectItem value="elektryka">Elektryka</SelectItem>
                          <SelectItem value="remonty">Remonty</SelectItem>
                          <SelectItem value="ogrzewanie">Ogrzewanie</SelectItem>
                          <SelectItem value="porady">Porady</SelectItem>
                          <SelectItem value="poradnik">Poradnik</SelectItem>
                          <SelectItem value="aktualnosci">Aktualnosci</SelectItem>
                          <SelectItem value="realizacje">Realizacje</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tags">Tagi (oddzielone przecinkami)</Label>
                      <DebouncedInput
                        id="tags"
                        value={postForm.tags}
                        onChange={(value) => setPostForm(prev => ({ ...prev, tags: value }))}
                        placeholder="hydraulika, porady, zima"
                        className="bg-background border-border"
                        delay={150}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Obrazek glowny (opcjonalnie)</Label>
                    <div className="flex flex-col gap-3">
                      {postForm.cover_image && (
                        <div className="relative w-full max-w-md">
                          <img 
                            src={postForm.cover_image || "/placeholder.svg"} 
                            alt="Podglad obrazka" 
                            className="w-full h-40 object-cover rounded-lg border border-border"
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute top-2 right-2 h-8 w-8"
                            onClick={() => setPostForm(prev => ({ ...prev, cover_image: "" }))}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <label className="flex-1">
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0]
                              if (!file) return
                              
                              setUploadingImage(true)
                              try {
                                const formData = new FormData()
                                formData.append('file', file)
                                
                                const response = await fetch('/api/upload', {
                                  method: 'POST',
                                  body: formData,
                                })
                                
                                if (response.ok) {
                                  const { url } = await response.json()
                                  setPostForm(prev => ({ ...prev, cover_image: url }))
                                } else {
                                  alert('Błąd podczas uploadu obrazka')
                                }
                              } catch (err) {
                                console.error('Upload error:', err)
                                alert('Błąd podczas uploadu obrazka')
                              } finally {
                                setUploadingImage(false)
                              }
                            }}
                          />
                          <div className={`flex items-center justify-center gap-2 px-4 py-2 border border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${uploadingImage ? 'opacity-50 pointer-events-none' : ''}`}>
                            {uploadingImage ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Wysylanie...</span>
                              </>
                            ) : (
                              <>
                                <Upload className="h-4 w-4" />
                                <span>Wybierz plik z komputera</span>
                              </>
                            )}
                          </div>
                        </label>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Lub wklej URL obrazka:
                      </p>
                      <DebouncedInput
                        id="cover_image"
                        value={postForm.cover_image}
                        onChange={(value) => setPostForm(prev => ({ ...prev, cover_image: value }))}
                        placeholder="https://example.com/image.jpg"
                        className="bg-background border-border"
                        delay={300}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="excerpt">Krotki opis (zajawka)</Label>
                    <DebouncedTextarea
                      id="excerpt"
                      value={postForm.excerpt}
                      onChange={(value) => setPostForm(prev => ({ ...prev, excerpt: value }))}
                      placeholder="Krotki opis artykulu wyswietlany na liscie..."
                      className="bg-background border-border h-20"
                      delay={150}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="content">Tresc (Markdown)</Label>
                    <DebouncedTextarea
                      id="content"
                      value={postForm.content}
                      onChange={(value) => setPostForm(prev => ({ ...prev, content: value }))}
                      placeholder="# Naglowek&#10;&#10;Tresc artykulu...&#10;&#10;## Podnaglowek&#10;&#10;- punkt 1&#10;- punkt 2"
                      className="bg-background border-border min-h-[300px] font-mono text-sm"
                      required
                      delay={150}
                    />
                    <p className="text-xs text-muted-foreground">
                      Mozesz uzywac Markdown: # naglowki, **pogrubienie**, *kursywa*, - listy, [link](url)
                    </p>
                  </div>

                  {/* Komunikaty o bledach/sukcesie */}
                  {saveError && (
                    <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">
                      <p className="font-semibold">Blad!</p>
                      <p className="text-sm">{saveError}</p>
                    </div>
                  )}
                  {saveSuccess && (
                    <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400">
                      <p className="font-semibold">Sukces!</p>
                      <p className="text-sm">Post zostal zapisany pomyslnie.</p>
                    </div>
                  )}

                  <div className="flex flex-col gap-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Switch
                        id="is_published"
                        checked={postForm.is_published}
                        onCheckedChange={(checked) => setPostForm(prev => ({ ...prev, is_published: checked }))}
                      />
                      <Label htmlFor="is_published">Opublikowany</Label>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {editingPost && (
                        <Button type="button" variant="outline" onClick={resetPostForm} className="bg-transparent">
                          Anuluj
                        </Button>
                      )}
                      <Button type="submit" disabled={loading} className="flex-1 md:flex-none min-h-[44px]">
                        {loading ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Zapisywanie...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            {editingPost ? "Zapisz zmiany" : "Utworz post"}
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Lista postow ({blogPosts.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {blogPosts.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Brak postow</p>
                    <p className="text-sm">Dodaj pierwszy post powyzej</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {blogPosts.map((post) => (
                      <div
                        key={post.id}
                        className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold">{post.title}</h3>
                              {getCategoryBadge(post.category)}
                              {post.is_published ? (
                                <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50">
                                  Opublikowany
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-gray-500/20 text-gray-400 border-gray-500/50">
                                  Szkic
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-1">{post.excerpt}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Eye className="h-3 w-3" />
                                {post.views_count} wyswietl.
                              </span>
                              <span>
                                {new Date(post.created_at).toLocaleDateString("pl-PL")}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => togglePostPublished(post.id, post.is_published)}
                              className="bg-transparent"
                            >
                              {post.is_published ? "Ukryj" : "Publikuj"}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => editPost(post)}
                              className="bg-transparent"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deletePost(post.id)}
                              className="bg-transparent text-red-500 hover:bg-red-500/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* OPINIE TAB */}
          <TabsContent value="reviews" className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  Opinie klientow ({reviews.length})
                </CardTitle>
                <CardDescription>Zatwierdzaj i odpowiadaj na opinie</CardDescription>
              </CardHeader>
              <CardContent>
                {reviews.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Brak opinii</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div
                        key={review.id}
                        className={`border rounded-lg p-4 ${
                          !review.is_approved
                            ? "border-blue-500/50 bg-blue-500/5"
                            : "border-border"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-semibold">{review.author_name}</h3>
                                <div className="flex items-center gap-0.5">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-4 w-4 ${
                                        i < review.rating ? "fill-yellow-500 text-yellow-500" : "text-muted"
                                      }`}
                                    />
                                  ))}
                                </div>
                                {review.is_approved ? (
                                  <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50">
                                    Zatwierdzona
                                  </Badge>
                                ) : (
                                  <Badge variant="outline" className="bg-blue-500/20 text-blue-400 border-blue-500/50">
                                    Oczekuje
                                  </Badge>
                                )}
                                {review.is_featured && (
                                  <Badge variant="outline" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">
                                    Wyrozn.
                                  </Badge>
                                )}
                              </div>
                              {review.title && <p className="font-medium">{review.title}</p>}
                              <p className="text-sm text-muted-foreground">{review.content}</p>
                              {review.service_type && (
                                <p className="text-xs text-muted-foreground">
                                  Usluga: {review.service_type}
                                </p>
                              )}
                              <p className="text-xs text-muted-foreground">
                                {new Date(review.created_at).toLocaleString("pl-PL")}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => toggleReviewApproved(review.id, review.is_approved)}
                                className={`bg-transparent ${
                                  review.is_approved 
                                    ? "text-red-500 hover:bg-red-500/10" 
                                    : "text-green-500 hover:bg-green-500/10"
                                }`}
                              >
                                {review.is_approved ? (
                                  <>
                                    <X className="h-4 w-4 mr-1" />
                                    Cofnij
                                  </>
                                ) : (
                                  <>
                                    <Check className="h-4 w-4 mr-1" />
                                    Zatwierdz
                                  </>
                                )}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => toggleReviewFeatured(review.id, review.is_featured)}
                                className="bg-transparent"
                              >
                                <Star className={`h-4 w-4 mr-1 ${review.is_featured ? "fill-yellow-500 text-yellow-500" : ""}`} />
                                {review.is_featured ? "Usun wyrozn." : "Wyroznij"}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setRespondingToReview(review.id)
                                  setAdminResponse(review.admin_response || "")
                                }}
                                className="bg-transparent"
                              >
                                <MessageSquare className="h-4 w-4 mr-1" />
                                Odpowiedz
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => deleteReview(review.id)}
                                className="bg-transparent text-red-500 hover:bg-red-500/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>

                          {review.admin_response && respondingToReview !== review.id && (
                            <div className="mt-3 pl-4 border-l-2 border-primary/50 bg-primary/5 p-3 rounded-r-lg">
                              <p className="text-xs font-semibold text-primary mb-1">Odpowiedz Zlotej Raczki:</p>
                              <p className="text-sm">{review.admin_response}</p>
                            </div>
                          )}

                          {respondingToReview === review.id && (
                            <div className="mt-3 space-y-2 p-3 bg-muted/50 rounded-lg">
                              <Label htmlFor={`response-${review.id}`}>Twoja odpowiedz:</Label>
                              <Textarea
                                id={`response-${review.id}`}
                                value={adminResponse}
                                onChange={(e) => setAdminResponse(e.target.value)}
                                placeholder="Dziekujemy za opinie..."
                                className="bg-background border-border"
                              />
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => submitAdminResponse(review.id)}
                                >
                                  <Save className="h-4 w-4 mr-1" />
                                  Zapisz
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setRespondingToReview(null)
                                    setAdminResponse("")
                                  }}
                                  className="bg-transparent"
                                >
                                  Anuluj
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sections Tab */}
          <TabsContent value="sections">
            <AdminSectionsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
