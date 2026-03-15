"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Lock, LogOut, Plus, Trash2, Edit, Save, X, Package, Tag, ShoppingCart,
  ArrowLeft, Home, Loader2, Upload, ImageIcon, GripVertical, ClipboardList,
  Printer, Settings,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import Link from "next/link"
import Image from "next/image"

const ADMIN_PASSWORD = "1.Kuba1212"

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  sort_order: number
  created_at: string
}

interface Product {
  id: string
  category_id: string | null
  name: string
  slug: string
  description: string | null
  full_description: string | null
  price: number
  original_price: number | null
  specifications: Record<string, string>
  images: string[]
  is_available: boolean
  is_featured: boolean
  brand: string
  model: string | null
  voltage: string | null
  power: string | null
  created_at: string
}

interface Order {
  id: string
  order_number: string | null
  status: string
  customer_name: string
  customer_email: string
  customer_phone: string | null
  shipping_address: string | null
  shipping_city: string | null
  shipping_postal_code: string | null
  notes: string | null
  subtotal: number | null
  shipping_cost: number | null
  invoice_requested: boolean | null
  invoice_company_name: string | null
  invoice_nip: string | null
  invoice_address: string | null
  invoice_city: string | null
  invoice_postal_code: string | null
  inpost_point_name: string | null
  inpost_point_address: string | null
  inpost_point_city: string | null
  shipping_option_name: string | null
  items: Array<{
    name: string
    model: string | null
    price: number
    quantity: number
  }>
  total: number
  created_at: string
}

interface SpecRow {
  key: string
  value: string
}

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ąàáâãäå]/g, "a")
    .replace(/[ćčç]/g, "c")
    .replace(/[ęèéêë]/g, "e")
    .replace(/[ìíîï]/g, "i")
    .replace(/[łl]/g, "l")
    .replace(/[ńñ]/g, "n")
    .replace(/[óòôõö]/g, "o")
    .replace(/[śš]/g, "s")
    .replace(/[ùúûü]/g, "u")
    .replace(/[żź]/g, "z")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function specsToRows(specs: Record<string, string> | null): SpecRow[] {
  if (!specs || Object.keys(specs).length === 0) return [{ key: "", value: "" }]
  return Object.entries(specs).map(([key, value]) => ({ key, value }))
}

function rowsToSpecs(rows: SpecRow[]): Record<string, string> {
  const specs: Record<string, string> = {}
  for (const row of rows) {
    const k = row.key.trim()
    const v = row.value.trim()
    if (k && v) specs[k] = v
  }
  return specs
}

export default function AdminShopPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [loginError, setLoginError] = useState("")

  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  // Product form
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null)
  const [productForm, setProductForm] = useState({
    name: "",
    slug: "",
    category_id: "",
    description: "",
    full_description: "",
    price: "",
    original_price: "",
    model: "",
    voltage: "",
    power: "",
    is_available: true,
    is_featured: false,
  })
  const [specRows, setSpecRows] = useState<SpecRow[]>([{ key: "", value: "" }])
  const [showSpecPaste, setShowSpecPaste] = useState(false)
  const [specPasteText, setSpecPasteText] = useState("")
  const [productImages, setProductImages] = useState<string[]>([])
  const [uploadingImage, setUploadingImage] = useState(false)
  const [savingProduct, setSavingProduct] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Category form
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null)
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    slug: "",
    description: "",
    sort_order: "0",
  })
  const [savingCategory, setSavingCategory] = useState(false)

  // Receipt dialog state
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null)

  // Popup settings state
  const [popupSettings, setPopupSettings] = useState({
    enabled: false,
    title: "",
    description: "",
    image_url: "",
  })
  const [savingPopup, setSavingPopup] = useState(false)
  const [uploadingPopupImage, setUploadingPopupImage] = useState(false)
  const popupImageInputRef = useRef<HTMLInputElement>(null)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setLoginError("")
    } else {
      setLoginError("Niepoprawne haslo")
    }
  }

  const fetchData = useCallback(async () => {
    setLoading(true)
    const [catResult, prodResult, ordResult, popupResult] = await Promise.all([
      supabase.from("shop_categories").select("*").order("sort_order"),
      supabase.from("shop_products").select("*").order("created_at", { ascending: false }),
      supabase.from("shop_orders").select("*").order("created_at", { ascending: false }),
      supabase.from("shop_popup_settings").select("*").single(),
    ])
    setCategories(catResult.data || [])
    setProducts(prodResult.data || [])
    setOrders(ordResult.data || [])
    if (popupResult.data) {
      setPopupSettings({
        enabled: popupResult.data.is_enabled,
        title: popupResult.data.title || "",
        description: popupResult.data.description || "",
        image_url: popupResult.data.image_url || "",
      })
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (isAuthenticated) fetchData()
  }, [isAuthenticated, fetchData])

  // ========== IMAGE UPLOAD ==========
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploadingImage(true)
    const newUrls: string[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const formData = new FormData()
      formData.append("file", file)
      formData.append("folder", "shop")

      try {
        const res = await fetch("/api/upload", { method: "POST", body: formData })
        const data = await res.json()
        if (data.url) newUrls.push(data.url)
      } catch (err) {
        console.error("Upload error:", err)
      }
    }

    setProductImages((prev) => [...prev, ...newUrls])
    setUploadingImage(false)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const removeImage = async (url: string) => {
    try {
      await fetch("/api/upload", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      })
    } catch (err) {
      console.error("Delete error:", err)
    }
    setProductImages((prev) => prev.filter((u) => u !== url))
  }

  // ========== POPUP IMAGE UPLOAD ==========
  const handlePopupImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploadingPopupImage(true)
    const file = files[0]
    const formData = new FormData()
    formData.append("file", file)
    formData.append("folder", "popup")

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData })
      const data = await res.json()
      if (data.url) {
        setPopupSettings({ ...popupSettings, image_url: data.url })
      }
    } catch (err) {
      console.error("Upload error:", err)
    }

    setUploadingPopupImage(false)
    if (popupImageInputRef.current) popupImageInputRef.current.value = ""
  }

  const removePopupImage = async () => {
    if (!popupSettings.image_url) return
    try {
      await fetch("/api/upload", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: popupSettings.image_url }),
      })
    } catch (err) {
      console.error("Delete error:", err)
    }
    setPopupSettings({ ...popupSettings, image_url: "" })
  }

  const savePopup = async () => {
    setSavingPopup(true)
    try {
      // First, check if a record exists
      const { data: existingData } = await supabase
        .from("shop_popup_settings")
        .select("id")
        .limit(1)
        .single()
      
      if (existingData) {
        // Update existing record
        const { error } = await supabase
          .from("shop_popup_settings")
          .update({
            is_enabled: popupSettings.enabled,
            title: popupSettings.title,
            description: popupSettings.description,
            image_url: popupSettings.image_url,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingData.id)
        
        if (error) {
          console.error("Update error:", error)
        }
      } else {
        // Insert new record
        const { error } = await supabase
          .from("shop_popup_settings")
          .insert({
            is_enabled: popupSettings.enabled,
            title: popupSettings.title,
            description: popupSettings.description,
            image_url: popupSettings.image_url,
          })
        
        if (error) {
          console.error("Insert error:", error)
        }
      }
    } catch (err) {
      console.error("Error:", err)
    }
    setSavingPopup(false)
  }

  // ========== SPEC ROWS ==========
  const addSpecRow = () => {
    setSpecRows((prev) => [...prev, { key: "", value: "" }])
  }

  const updateSpecRow = (index: number, field: "key" | "value", val: string) => {
    setSpecRows((prev) => prev.map((r, i) => (i === index ? { ...r, [field]: val } : r)))
  }

  const parseSpecPaste = () => {
    if (!specPasteText.trim()) return
    const lines = specPasteText.trim().split("\n")
    const parsed: SpecRow[] = []
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed) continue
      // Skip header line like "Specyfikacja techniczna"
      const parts = trimmed.split("\t")
      if (parts.length >= 2) {
        const key = parts[0].trim()
        const value = parts.slice(1).join(" ").trim()
        if (key && value) parsed.push({ key, value })
      } else {
        // Try splitting by multiple spaces (4+)
        const spaceParts = trimmed.split(/\s{4,}/)
        if (spaceParts.length >= 2) {
          const key = spaceParts[0].trim()
          const value = spaceParts.slice(1).join(" ").trim()
          if (key && value) parsed.push({ key, value })
        }
      }
    }
    if (parsed.length > 0) {
      setSpecRows(parsed)
      setSpecPasteText("")
      setShowSpecPaste(false)
    }
  }

  const removeSpecRow = (index: number) => {
    setSpecRows((prev) => {
      if (prev.length <= 1) return [{ key: "", value: "" }]
      return prev.filter((_, i) => i !== index)
    })
  }

  // ========== PRODUCT CRUD ==========
  const resetProductForm = () => {
    setEditingProduct(null)
    setProductForm({
      name: "", slug: "", category_id: "", description: "", full_description: "",
      price: "", original_price: "", model: "", voltage: "", power: "",
      is_available: true, is_featured: false,
    })
    setSpecRows([{ key: "", value: "" }])
    setProductImages([])
    setShowSpecPaste(false)
    setSpecPasteText("")
  }

  const editProduct = (product: Product) => {
    setEditingProduct(product)
    setProductForm({
      name: product.name,
      slug: product.slug,
      category_id: product.category_id || "",
      description: product.description || "",
      full_description: product.full_description || "",
      price: String(product.price),
      original_price: product.original_price ? String(product.original_price) : "",
      model: product.model || "",
      voltage: product.voltage || "",
      power: product.power || "",
      is_available: product.is_available,
      is_featured: product.is_featured,
    })
    setSpecRows(specsToRows(product.specifications))
    setProductImages(product.images || [])
  }

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    setSavingProduct(true)

    const payload = {
      name: productForm.name,
      slug: productForm.slug || generateSlug(productForm.name),
      category_id: productForm.category_id || null,
      description: productForm.description,
      full_description: productForm.full_description,
      price: parseFloat(productForm.price),
      original_price: productForm.original_price ? parseFloat(productForm.original_price) : null,
      model: productForm.model || null,
      voltage: productForm.voltage || null,
      power: productForm.power || null,
      is_available: productForm.is_available,
      is_featured: productForm.is_featured,
      specifications: rowsToSpecs(specRows),
      images: productImages,
      brand: "Erbauer",
    }

    if (editingProduct?.id) {
      const { error } = await supabase.from("shop_products").update(payload).eq("id", editingProduct.id)
      if (error) { alert(`Blad aktualizacji: ${error.message}`); setSavingProduct(false); return }
    } else {
      const { error } = await supabase.from("shop_products").insert(payload)
      if (error) { alert(`Blad dodawania: ${error.message}`); setSavingProduct(false); return }
    }

    resetProductForm()
    await fetchData()
    setSavingProduct(false)
  }

  const deleteProduct = async (id: string) => {
    if (!confirm("Czy na pewno chcesz usunac ten produkt?")) return
    await supabase.from("shop_products").delete().eq("id", id)
    await fetchData()
  }

  const toggleAvailability = async (id: string, currentValue: boolean) => {
    await supabase.from("shop_products").update({ is_available: !currentValue }).eq("id", id)
    await fetchData()
  }

  // ========== CATEGORY CRUD ==========
  const resetCategoryForm = () => {
    setEditingCategory(null)
    setCategoryForm({ name: "", slug: "", description: "", sort_order: "0" })
  }

  const editCategory = (cat: Category) => {
    setEditingCategory(cat)
    setCategoryForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description || "",
      sort_order: String(cat.sort_order),
    })
  }

  const saveCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    setSavingCategory(true)

    const payload = {
      name: categoryForm.name,
      slug: categoryForm.slug || generateSlug(categoryForm.name),
      description: categoryForm.description,
      sort_order: parseInt(categoryForm.sort_order) || 0,
    }

    if (editingCategory?.id) {
      await supabase.from("shop_categories").update(payload).eq("id", editingCategory.id)
    } else {
      await supabase.from("shop_categories").insert(payload)
    }

    resetCategoryForm()
    await fetchData()
    setSavingCategory(false)
  }

  const deleteCategory = async (id: string) => {
    if (!confirm("Czy na pewno chcesz usunac te kategorie?")) return
    await supabase.from("shop_categories").delete().eq("id", id)
    await fetchData()
  }

  // ========== ORDER STATUS ==========
  const updateOrderStatus = async (id: string, status: string) => {
    await supabase.from("shop_orders").update({ status, updated_at: new Date().toISOString() }).eq("id", id)
    await fetchData()
  }

  // ========== DELETE ORDER ==========
  const deleteOrder = async (id: string) => {
    if (!confirm("Czy na pewno chcesz usunąć to zamówienie? Ta operacja jest nieodwracalna.")) return
    
    try {
      const response = await fetch(`/api/admin/orders?id=${id}`, {
        method: "DELETE",
        headers: {
          "x-admin-password": ADMIN_PASSWORD,
        },
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        alert(`Błąd podczas usuwania zamówienia: ${data.error}`)
        return
      }
      
      // Update local state immediately
      setOrders(prevOrders => prevOrders.filter(order => order.id !== id))
    } catch (err) {
      console.log("[v0] Delete order exception:", err)
      alert("Wystąpił błąd podczas usuwania zamówienia")
    }
  }

  // ========== PRINT RECEIPT ==========
  const printReceipt = () => {
    const printContent = document.getElementById("receipt-content")
    if (!printContent) return

    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Paragon - ${receiptOrder?.order_number || receiptOrder?.id.slice(0, 8)}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: Arial, sans-serif; padding: 30px; max-width: 400px; margin: 0 auto; }
          @media print {
            body { padding: 20px; }
          }
        </style>
      </head>
      <body>
        ${printContent.innerHTML}
      </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.focus()
    printWindow.print()
    printWindow.close()
  }

  // ========== LOGIN SCREEN ==========
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-background px-4">
        <div className="container mx-auto py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Powrot do strony glownej
          </Link>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <Card className="w-full max-w-sm bg-card">
            <CardHeader className="text-center">
              <Lock className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle className="text-foreground">Panel Admina - Sklep</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <Input
                  type="password"
                  placeholder="Haslo administratora"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-input text-foreground"
                />
                {loginError && <p className="text-sm text-destructive">{loginError}</p>}
                <Button type="submit" className="bg-primary text-primary-foreground">
                  Zaloguj sie
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-lg font-bold text-foreground">Sklep - Panel Admina</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <Home className="w-5 h-5" />
            </Link>
            <Button variant="outline" size="sm" onClick={() => setIsAuthenticated(false)} className="gap-2 bg-transparent">
              <LogOut className="w-4 h-4" />
              Wyloguj
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <Tabs defaultValue="products">
            <TabsList className="mb-6">
              <TabsTrigger value="products" className="gap-2">
                <Package className="w-4 h-4" />
                Produkty ({products.length})
              </TabsTrigger>
              <TabsTrigger value="categories" className="gap-2">
                <Tag className="w-4 h-4" />
                Kategorie ({categories.length})
              </TabsTrigger>
              <TabsTrigger value="orders" className="gap-2">
                <ShoppingCart className="w-4 h-4" />
                Zamowienia ({orders.length})
              </TabsTrigger>
              <TabsTrigger value="popup" className="gap-2">
                <Settings className="w-4 h-4" />
                Popup
              </TabsTrigger>
            </TabsList>

            {/* ==================== PRODUCTS TAB ==================== */}
            <TabsContent value="products">
              <Card className="bg-card mb-6">
                <CardHeader>
                  <CardTitle className="text-foreground text-base">
                    {editingProduct ? "Edytuj produkt" : "Dodaj nowy produkt"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={saveProduct} className="flex flex-col gap-6">
                    {/* Basic info */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Nazwa *</Label>
                        <Input
                          required
                          value={productForm.name}
                          onChange={(e) => setProductForm({ ...productForm, name: e.target.value, slug: generateSlug(e.target.value) })}
                          className="bg-input text-foreground"
                          placeholder="np. Erbauer EXT Wkretarka udarowa 18V"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Slug (adres URL)</Label>
                        <Input
                          value={productForm.slug}
                          onChange={(e) => setProductForm({ ...productForm, slug: e.target.value })}
                          className="bg-input text-foreground"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Kategoria</Label>
                        <select
                          value={productForm.category_id}
                          onChange={(e) => setProductForm({ ...productForm, category_id: e.target.value })}
                          className="px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground"
                        >
                          <option value="">-- Brak --</option>
                          {categories.map((c) => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Model</Label>
                        <Input
                          value={productForm.model}
                          onChange={(e) => setProductForm({ ...productForm, model: e.target.value })}
                          className="bg-input text-foreground"
                          placeholder="np. CID-S20Li"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Cena (PLN) *</Label>
                        <Input
                          required
                          type="number"
                          step="0.01"
                          value={productForm.price}
                          onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                          className="bg-input text-foreground"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Cena przed przecena</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={productForm.original_price}
                          onChange={(e) => setProductForm({ ...productForm, original_price: e.target.value })}
                          className="bg-input text-foreground"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Napiecie</Label>
                        <Input
                          value={productForm.voltage}
                          onChange={(e) => setProductForm({ ...productForm, voltage: e.target.value })}
                          className="bg-input text-foreground"
                          placeholder="np. 20V"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Moc</Label>
                        <Input
                          value={productForm.power}
                          onChange={(e) => setProductForm({ ...productForm, power: e.target.value })}
                          className="bg-input text-foreground"
                          placeholder="np. 160Nm"
                        />
                      </div>
                    </div>

                    {/* Descriptions */}
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Krotki opis</Label>
                        <Textarea
                          value={productForm.description}
                          onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                          rows={2}
                          className="bg-input text-foreground"
                          placeholder="Krotki opis produktu widoczny na liscie"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Pelny opis</Label>
                        <Textarea
                          value={productForm.full_description}
                          onChange={(e) => setProductForm({ ...productForm, full_description: e.target.value })}
                          rows={4}
                          className="bg-input text-foreground"
                          placeholder="Szczegolowy opis produktu widoczny na stronie produktu"
                        />
                      </div>
                    </div>

                    {/* ========== IMAGES UPLOAD ========== */}
                    <div className="flex flex-col gap-3">
                      <Label className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Zdjecia produktu</Label>

                      {/* Uploaded images grid */}
                      {productImages.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                          {productImages.map((url, idx) => (
                            <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-border bg-muted/30">
                              <Image
                                src={url}
                                alt={`Zdjecie ${idx + 1}`}
                                fill
                                className="object-cover"
                              />
                              {idx === 0 && (
                                <span className="absolute top-1 left-1 bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 rounded font-semibold">
                                  Glowne
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => removeImage(url)}
                                className="absolute top-1 right-1 p-1 rounded-full bg-destructive/90 text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Upload button */}
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="flex flex-col items-center justify-center gap-2 py-8 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-muted/20 transition-colors"
                      >
                        {uploadingImage ? (
                          <Loader2 className="w-6 h-6 animate-spin text-primary" />
                        ) : (
                          <Upload className="w-6 h-6 text-muted-foreground" />
                        )}
                        <span className="text-sm text-muted-foreground">
                          {uploadingImage ? "Przesylanie..." : "Kliknij aby dodac zdjecia"}
                        </span>
                        <span className="text-xs text-muted-foreground/60">
                          JPG, PNG, WebP, GIF - maks. 5MB
                        </span>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        multiple
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </div>

                    {/* ========== SPECIFICATIONS - KEY/VALUE ROWS ========== */}
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <Label className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Parametry / Specyfikacja</Label>
                        <div className="flex items-center gap-2">
                          <Button type="button" variant="outline" size="sm" onClick={() => setShowSpecPaste(!showSpecPaste)} className="gap-1.5 bg-transparent text-xs h-7">
                            <ClipboardList className="w-3 h-3" />
                            {showSpecPaste ? "Anuluj wklejanie" : "Wklej specyfikacje"}
                          </Button>
                          <Button type="button" variant="outline" size="sm" onClick={addSpecRow} className="gap-1.5 bg-transparent text-xs h-7">
                            <Plus className="w-3 h-3" />
                            Dodaj parametr
                          </Button>
                        </div>
                      </div>
                      {showSpecPaste && (
                        <div className="flex flex-col gap-2 p-3 bg-muted/30 border border-border rounded-lg">
                          <p className="text-xs text-muted-foreground">
                            Wklej specyfikacje ze strony produktu. Format: kazdy wiersz to &quot;Nazwa[tab]Wartosc&quot;. Naglowki bez wartosci zostana pominiete.
                          </p>
                          <textarea
                            value={specPasteText}
                            onChange={(e) => setSpecPasteText(e.target.value)}
                            className="w-full min-h-[200px] px-3 py-2 bg-input border border-border rounded-lg text-xs text-foreground font-mono focus:outline-none focus:ring-2 focus:ring-ring resize-y"
                            placeholder={"Typ produktu\tAkumulator do elektronarzedzi\nMarka\tErbauer\nNapiecie\t18V"}
                          />
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">
                              {specPasteText.trim().split("\n").filter(l => l.trim()).length} linii
                            </span>
                            <Button type="button" size="sm" onClick={parseSpecPaste} className="gap-1.5 text-xs h-7">
                              Zastosuj
                            </Button>
                          </div>
                        </div>
                      )}
                      <div className="flex flex-col gap-2">
                        {specRows.map((row, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <GripVertical className="w-4 h-4 text-muted-foreground/40 shrink-0" />
                            <Input
                              value={row.key}
                              onChange={(e) => updateSpecRow(idx, "key", e.target.value)}
                              className="bg-input text-foreground flex-1"
                              placeholder="Nazwa parametru (np. Waga)"
                            />
                            <Input
                              value={row.value}
                              onChange={(e) => updateSpecRow(idx, "value", e.target.value)}
                              className="bg-input text-foreground flex-1"
                              placeholder="Wartosc (np. 1.1 kg)"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeSpecRow(idx)}
                              className="shrink-0 text-muted-foreground hover:text-destructive p-1 h-auto"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Switches + save */}
                    <div className="flex flex-col gap-4 border-t border-border pt-4">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={productForm.is_available}
                            onCheckedChange={(v) => setProductForm({ ...productForm, is_available: v })}
                          />
                          <Label className="text-sm text-foreground">Dostepny</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={productForm.is_featured}
                            onCheckedChange={(v) => setProductForm({ ...productForm, is_featured: v })}
                          />
                          <Label className="text-sm text-foreground">Polecany</Label>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button type="submit" disabled={savingProduct} className="gap-2 bg-primary text-primary-foreground">
                          {savingProduct ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                          {editingProduct ? "Zapisz zmiany" : "Dodaj produkt"}
                        </Button>
                        {editingProduct && (
                          <Button type="button" variant="outline" onClick={resetProductForm} className="gap-2 bg-transparent">
                            <X className="w-4 h-4" />
                            Anuluj
                          </Button>
                        )}
                      </div>
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Products list */}
              <div className="flex flex-col gap-3">
                {products.map((p) => (
                  <div key={p.id} className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg">
                    {/* Thumbnail */}
                    <div className="w-14 h-14 rounded-md overflow-hidden bg-muted/30 border border-border shrink-0 relative">
                      {p.images && p.images.length > 0 ? (
                        <Image src={p.images[0]} alt={p.name} fill className="object-cover" />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <ImageIcon className="w-5 h-5 text-muted-foreground/40" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-foreground truncate">{p.name}</span>
                        {p.is_featured && <Badge className="bg-primary text-primary-foreground text-[10px]">Polecany</Badge>}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {p.model && <span>Model: {p.model}</span>}
                        <span>{p.price.toFixed(2)} zl</span>
                        {p.images && p.images.length > 0 && (
                          <span className="flex items-center gap-1">
                            <ImageIcon className="w-3 h-3" />
                            {p.images.length}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Switch
                        checked={p.is_available}
                        onCheckedChange={() => toggleAvailability(p.id, p.is_available)}
                      />
                      <Button size="sm" variant="outline" onClick={() => editProduct(p)} className="bg-transparent">
                        <Edit className="w-3.5 h-3.5" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => deleteProduct(p.id)} className="bg-transparent text-destructive hover:text-destructive">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* ==================== CATEGORIES TAB ==================== */}
            <TabsContent value="categories">
              <Card className="bg-card mb-6">
                <CardHeader>
                  <CardTitle className="text-foreground text-base">
                    {editingCategory ? "Edytuj kategorie" : "Dodaj kategorie"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={saveCategory} className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <Label className="text-muted-foreground text-xs">Nazwa *</Label>
                      <Input
                        required
                        value={categoryForm.name}
                        onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value, slug: generateSlug(e.target.value) })}
                        className="bg-input text-foreground"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label className="text-muted-foreground text-xs">Slug</Label>
                      <Input
                        value={categoryForm.slug}
                        onChange={(e) => setCategoryForm({ ...categoryForm, slug: e.target.value })}
                        className="bg-input text-foreground"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <Label className="text-muted-foreground text-xs">Opis</Label>
                      <Textarea
                        value={categoryForm.description}
                        onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                        rows={2}
                        className="bg-input text-foreground"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label className="text-muted-foreground text-xs">Kolejnosc</Label>
                      <Input
                        type="number"
                        value={categoryForm.sort_order}
                        onChange={(e) => setCategoryForm({ ...categoryForm, sort_order: e.target.value })}
                        className="bg-input text-foreground"
                      />
                    </div>
                    <div className="flex items-end gap-2">
                      <Button type="submit" disabled={savingCategory} className="gap-2 bg-primary text-primary-foreground">
                        {savingCategory ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        {editingCategory ? "Zapisz" : "Dodaj"}
                      </Button>
                      {editingCategory && (
                        <Button type="button" variant="outline" onClick={resetCategoryForm} className="gap-2 bg-transparent">
                          <X className="w-4 h-4" /> Anuluj
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>

              <div className="flex flex-col gap-3">
                {categories.map((c) => (
                  <div key={c.id} className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg">
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-semibold text-foreground">{c.name}</span>
                      <span className="text-xs text-muted-foreground ml-2">/{c.slug}</span>
                      {c.description && (
                        <p className="text-xs text-muted-foreground mt-1 truncate">{c.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-muted-foreground">#{c.sort_order}</span>
                      <Button size="sm" variant="outline" onClick={() => editCategory(c)} className="bg-transparent">
                        <Edit className="w-3.5 h-3.5" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => deleteCategory(c.id)} className="bg-transparent text-destructive hover:text-destructive">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* ==================== ORDERS TAB ==================== */}
            <TabsContent value="orders">
              {orders.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4 text-muted-foreground">
                  <ShoppingCart className="w-16 h-16 opacity-30" />
                  <p>Brak zamowien</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {orders.map((order) => (
                    <Card key={order.id} className="bg-card">
                      <CardContent className="p-5">
                        {/* Header: order number, date, status */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-border">
                          <div>
                            <span className="text-sm font-bold text-foreground">
                              {order.order_number || order.id.slice(0, 8)}
                            </span>
                            <span className="text-xs text-muted-foreground ml-3">
                              {new Date(order.created_at).toLocaleDateString("pl-PL")}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setReceiptOrder(order)}
                              className="gap-1.5 bg-transparent text-xs"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              Paragon
                            </Button>
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                              className="px-2 py-1 bg-input border border-border rounded text-xs text-foreground"
                            >
                              <option value="pending">Oczekujace</option>
                              <option value="paid">Oplacone</option>
                              <option value="shipped">Wyslane</option>
                              <option value="completed">Zakonczone</option>
                              <option value="cancelled">Anulowane</option>
                            </select>
                            <Badge variant={
                              order.status === "paid" ? "default" :
                              order.status === "completed" ? "default" :
                              order.status === "cancelled" ? "destructive" : "secondary"
                            } className={
                              order.status === "paid" ? "bg-green-500/10 text-green-500" :
                              order.status === "completed" ? "bg-primary/10 text-primary" : ""
                            }>
                              {order.status}
                            </Badge>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => deleteOrder(order.id)}
                              className="bg-transparent text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </div>

                        {/* Customer info + shipping address */}
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div className="flex flex-col gap-1.5">
                            <h4 className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">Dane klienta</h4>
                            <div className="text-xs text-muted-foreground">Imie i nazwisko: <span className="text-foreground font-medium">{order.customer_name}</span></div>
                            <div className="text-xs text-muted-foreground">Email: <span className="text-foreground font-medium">{order.customer_email}</span></div>
                            {order.customer_phone && <div className="text-xs text-muted-foreground">Telefon: <span className="text-foreground font-medium">{order.customer_phone}</span></div>}
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <h4 className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">Adres dostawy</h4>
                            {order.shipping_address && <div className="text-xs text-foreground font-medium">{order.shipping_address}</div>}
                            <div className="text-xs text-foreground">
                              {order.shipping_postal_code && <span>{order.shipping_postal_code} </span>}
                              {order.shipping_city && <span>{order.shipping_city}</span>}
                            </div>
                            {!order.shipping_address && !order.shipping_city && (
                              <div className="text-xs text-muted-foreground italic">Brak adresu</div>
                            )}
                          </div>
                        </div>

                        {/* Invoice data */}
                        {order.invoice_requested && (
                          <div className="mb-4 p-3 bg-muted/30 border border-border rounded-lg">
                            <h4 className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">Dane do faktury VAT</h4>
                            <div className="grid sm:grid-cols-2 gap-1.5">
                              {order.invoice_company_name && (
                                <div className="text-xs text-muted-foreground sm:col-span-2">Firma: <span className="text-foreground font-medium">{order.invoice_company_name}</span></div>
                              )}
                              {order.invoice_nip && (
                                <div className="text-xs text-muted-foreground">NIP: <span className="text-foreground font-medium">{order.invoice_nip}</span></div>
                              )}
                              {order.invoice_address && (
                                <div className="text-xs text-muted-foreground">Adres: <span className="text-foreground font-medium">{order.invoice_address}</span></div>
                              )}
                              <div className="text-xs text-muted-foreground">
                                {order.invoice_postal_code && <span>{order.invoice_postal_code} </span>}
                                {order.invoice_city && <span className="text-foreground font-medium">{order.invoice_city}</span>}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* InPost Locker Data */}
                        {order.inpost_point_name && (
                          <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                            <h4 className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">Paczkomat InPost</h4>
                            <div className="flex flex-col gap-1.5">
                              <div className="text-xs text-muted-foreground">Nazwa: <span className="text-foreground font-medium">{order.inpost_point_name}</span></div>
                              {order.inpost_point_address && (
                                <div className="text-xs text-muted-foreground">Adres: <span className="text-foreground font-medium">{order.inpost_point_address}</span></div>
                              )}
                              {order.inpost_point_city && (
                                <div className="text-xs text-muted-foreground">Miasto: <span className="text-foreground font-medium">{order.inpost_point_city}</span></div>
                              )}
                              {order.shipping_option_name && (
                                <div className="text-xs text-muted-foreground">Opcja dostawy: <span className="text-foreground font-medium">{order.shipping_option_name}</span></div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Notes */}
                        {order.notes && (
                          <div className="mb-4 p-3 bg-muted/20 border border-border rounded-lg">
                            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Uwagi klienta</h4>
                            <p className="text-xs text-foreground">{order.notes}</p>
                          </div>
                        )}

                        {/* Order items */}
                        <div className="border-t border-border pt-3">
                          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Produkty</h4>
                          {order.items?.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs py-1.5">
                              <span className="text-foreground">{item.name} {item.model ? `(${item.model})` : ""} x{item.quantity}</span>
                              <span className="text-foreground font-medium">{(item.price * item.quantity).toFixed(2)} zl</span>
                            </div>
                          ))}
                          <div className="border-t border-border mt-2 pt-2 flex flex-col gap-1">
                            {order.subtotal != null && (
                              <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <span>Produkty:</span>
                                <span>{order.subtotal.toFixed(2)} zl</span>
                              </div>
                            )}
                            {order.shipping_cost != null && (
                              <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <span>Dostawa:</span>
                                <span>{order.shipping_cost === 0 ? "Gratis" : `${order.shipping_cost.toFixed(2)} zl`}</span>
                              </div>
                            )}
                            <div className="flex items-center justify-between text-sm font-bold text-foreground pt-1 border-t border-border mt-1">
                              <span>Razem:</span>
                              <span>{order.total.toFixed(2)} zl</span>
                            </div>
                          </div>
                        </div>


                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* ==================== POPUP TAB ==================== */}
            <TabsContent value="popup">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="text-foreground text-base">Ustawienia popupu</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-6">
                    {/* Enable/Disable */}
                    <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg border border-border">
                      <Switch
                        checked={popupSettings.enabled}
                        onCheckedChange={(v) => setPopupSettings({ ...popupSettings, enabled: v })}
                      />
                      <div className="flex-1">
                        <Label className="text-sm font-semibold text-foreground">Wlacz popup</Label>
                        <p className="text-xs text-muted-foreground mt-0.5">Gdy wlaczony, popup pojawi sie na stronie sklepu</p>
                      </div>
                    </div>

                    {/* Form fields */}
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Tytul *</Label>
                        <Input
                          required
                          value={popupSettings.title}
                          onChange={(e) => setPopupSettings({ ...popupSettings, title: e.target.value })}
                          className="bg-input text-foreground"
                          placeholder="np. Specjalna oferta"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label className="text-muted-foreground text-xs">Opis *</Label>
                        <Textarea
                          required
                          value={popupSettings.description}
                          onChange={(e) => setPopupSettings({ ...popupSettings, description: e.target.value })}
                          rows={4}
                          className="bg-input text-foreground"
                          placeholder="Wpisz tresc popupu..."
                        />
                      </div>

                      {/* Image upload */}
                      <div className="flex flex-col gap-3">
                        <Label className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">Zdjecie popupu</Label>

                        {/* Current image */}
                        {popupSettings.image_url && (
                          <div className="relative w-full h-48 rounded-lg overflow-hidden border border-border bg-muted/30 group">
                            <Image
                              src={popupSettings.image_url}
                              alt="Popup image"
                              fill
                              className="object-cover"
                            />
                            <button
                              type="button"
                              onClick={removePopupImage}
                              className="absolute top-2 right-2 p-2 rounded-full bg-destructive/90 text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        )}

                        {/* Upload button */}
                        {!popupSettings.image_url && (
                          <div
                            onClick={() => popupImageInputRef.current?.click()}
                            className="flex flex-col items-center justify-center gap-2 py-8 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-muted/20 transition-colors"
                          >
                            <Upload className="w-6 h-6 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Kliknij aby dodac zdjecie</span>
                          </div>
                        )}

                        <input
                          ref={popupImageInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handlePopupImageUpload}
                          disabled={uploadingPopupImage}
                          className="hidden"
                        />
                      </div>
                    </div>

                    {/* Save button */}
                    <div className="flex items-center gap-2 border-t border-border pt-4">
                      <Button
                        onClick={savePopup}
                        disabled={savingPopup}
                        className="gap-2 bg-primary text-primary-foreground"
                      >
                        {savingPopup ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        Zapisz ustawienia popupu
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>

      {/* Receipt Dialog */}
      <Dialog open={!!receiptOrder} onOpenChange={(open) => !open && setReceiptOrder(null)}>
        <DialogContent className="sm:max-w-lg bg-card">
          <DialogHeader>
            <DialogTitle className="text-foreground">Paragon</DialogTitle>
          </DialogHeader>
          
          {receiptOrder && (
            <div className="flex flex-col gap-4">
              {/* Receipt Preview */}
              <div id="receipt-content" className="bg-white text-black p-6 rounded-lg">
                <div className="receipt" style={{ fontFamily: 'Arial, sans-serif', border: '2px solid #000', padding: '20px' }}>
                  
                  {/* Header - Company Info */}
                  <div style={{ textAlign: 'center', paddingBottom: '15px', marginBottom: '15px', borderBottom: '2px solid #000' }}>
                    <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#000', letterSpacing: '2px' }}>ZŁOTA RĄCZKA</div>
                    <div style={{ fontSize: '11px', marginTop: '8px', color: '#000', lineHeight: '1.6' }}>
                      <div>ul. Jana Blatona 1/72</div>
                      <div>01-494 Warszawa</div>
                      <div style={{ marginTop: '4px' }}>Tel: 531 123 661</div>
                    </div>
                  </div>

                  {/* Receipt title */}
                  <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', letterSpacing: '3px', color: '#000' }}>PARAGON</div>
                    <div style={{ fontSize: '10px', color: '#000', marginTop: '4px' }}>Nr: {receiptOrder.order_number || receiptOrder.id.slice(0, 8)}</div>
                    <div style={{ fontSize: '10px', color: '#000' }}>Data: {new Date(receiptOrder.created_at).toLocaleString("pl-PL")}</div>
                  </div>

                  {/* Customer info */}
                  <div style={{ marginBottom: '15px', paddingBottom: '10px', borderBottom: '1px solid #000' }}>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#000', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Nabywca</div>
                    <div style={{ fontSize: '12px', color: '#000', lineHeight: '1.5' }}>
                      <div style={{ fontWeight: '500' }}>{receiptOrder.customer_name}</div>
                      {receiptOrder.customer_email && <div>{receiptOrder.customer_email}</div>}
                      {receiptOrder.customer_phone && <div>Tel: {receiptOrder.customer_phone}</div>}
                      {receiptOrder.shipping_address && (
                        <div style={{ marginTop: '6px' }}>
                          <div>{receiptOrder.shipping_address}</div>
                          <div>{receiptOrder.shipping_postal_code} {receiptOrder.shipping_city}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Items */}
                  <div style={{ marginBottom: '15px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#000', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Pozycje</div>
                    {receiptOrder.items?.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '6px 0', borderBottom: '1px solid #ccc' }}>
                        <div style={{ flex: 1, fontSize: '12px' }}>
                          <div style={{ fontWeight: '500', color: '#000' }}>{item.name}</div>
                          {item.model && <div style={{ fontSize: '10px', color: '#000' }}>{item.model}</div>}
                          <div style={{ fontSize: '10px', color: '#000', marginTop: '2px' }}>{item.quantity} szt. x {item.price.toFixed(2)} zł</div>
                        </div>
                        <div style={{ fontSize: '12px', fontWeight: '600', color: '#000' }}>{(item.price * item.quantity).toFixed(2)} zł</div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div style={{ background: '#f5f5f5', padding: '12px', border: '1px solid #000' }}>
                    {receiptOrder.subtotal != null && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#000', marginBottom: '6px' }}>
                        <span>Produkty:</span>
                        <span>{receiptOrder.subtotal.toFixed(2)} zł</span>
                      </div>
                    )}
                    {receiptOrder.shipping_cost != null && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#000', marginBottom: '8px' }}>
                        <span>Dostawa:</span>
                        <span>{receiptOrder.shipping_cost === 0 ? "GRATIS" : `${receiptOrder.shipping_cost.toFixed(2)} zł`}</span>
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 'bold', color: '#000', paddingTop: '8px', borderTop: '2px solid #000' }}>
                      <span>RAZEM:</span>
                      <span>{receiptOrder.total.toFixed(2)} zł</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div style={{ textAlign: 'center', marginTop: '20px', paddingTop: '12px', borderTop: '2px solid #000' }}>
                    <div style={{ fontSize: '12px', color: '#000', fontWeight: '500' }}>Dziękujemy za zakupy!</div>
                    <div style={{ fontSize: '10px', color: '#000', marginTop: '4px', fontWeight: 'bold' }}>ZŁOTA RĄCZKA - Sklep z elektronarzędziami</div>
                  </div>
                </div>
              </div>

              {/* Print Button */}
              <Button onClick={printReceipt} className="w-full gap-2 bg-primary text-primary-foreground">
                <Printer className="w-4 h-4" />
                Drukuj paragon
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
