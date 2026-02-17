"use client"

import { useState, useEffect, useCallback } from "react"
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
  Lock, LogOut, Plus, Trash2, Edit, Save, X, Package, Tag, ShoppingCart, ArrowLeft, Home, Loader2,
} from "lucide-react"
import Link from "next/link"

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
  items: Array<{
    name: string
    model: string | null
    price: number
    quantity: number
  }>
  total: number
  created_at: string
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
    specifications: "" as string,
  })
  const [savingProduct, setSavingProduct] = useState(false)

  // Category form
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null)
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    slug: "",
    description: "",
    sort_order: "0",
  })
  const [savingCategory, setSavingCategory] = useState(false)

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
    const [catResult, prodResult, ordResult] = await Promise.all([
      supabase.from("shop_categories").select("*").order("sort_order"),
      supabase.from("shop_products").select("*").order("created_at", { ascending: false }),
      supabase.from("shop_orders").select("*").order("created_at", { ascending: false }),
    ])
    setCategories(catResult.data || [])
    setProducts(prodResult.data || [])
    setOrders(ordResult.data || [])
    setLoading(false)
  }, [])

  useEffect(() => {
    if (isAuthenticated) fetchData()
  }, [isAuthenticated, fetchData])

  // Product CRUD
  const resetProductForm = () => {
    setEditingProduct(null)
    setProductForm({
      name: "", slug: "", category_id: "", description: "", full_description: "",
      price: "", original_price: "", model: "", voltage: "", power: "",
      is_available: true, is_featured: false, specifications: "",
    })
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
      specifications: product.specifications ? JSON.stringify(product.specifications, null, 2) : "",
    })
  }

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    setSavingProduct(true)

    let specs = {}
    try {
      specs = productForm.specifications ? JSON.parse(productForm.specifications) : {}
    } catch {
      specs = {}
    }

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
      specifications: specs,
      brand: "Worcraft",
    }

    if (editingProduct?.id) {
      await supabase.from("shop_products").update(payload).eq("id", editingProduct.id)
    } else {
      await supabase.from("shop_products").insert(payload)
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

  // Category CRUD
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

  // Order status update
  const updateOrderStatus = async (id: string, status: string) => {
    await supabase.from("shop_orders").update({ status, updated_at: new Date().toISOString() }).eq("id", id)
    await fetchData()
  }

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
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
            </TabsList>

            {/* PRODUCTS TAB */}
            <TabsContent value="products">
              <Card className="bg-card mb-6">
                <CardHeader>
                  <CardTitle className="text-foreground text-base">
                    {editingProduct ? "Edytuj produkt" : "Dodaj produkt"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={saveProduct} className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <Label className="text-muted-foreground text-xs">Nazwa *</Label>
                      <Input
                        required
                        value={productForm.name}
                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value, slug: generateSlug(e.target.value) })}
                        className="bg-input text-foreground"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label className="text-muted-foreground text-xs">Slug</Label>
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
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label className="text-muted-foreground text-xs">Moc</Label>
                      <Input
                        value={productForm.power}
                        onChange={(e) => setProductForm({ ...productForm, power: e.target.value })}
                        className="bg-input text-foreground"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <Label className="text-muted-foreground text-xs">Krotki opis</Label>
                      <Textarea
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        rows={2}
                        className="bg-input text-foreground"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <Label className="text-muted-foreground text-xs">Pelny opis</Label>
                      <Textarea
                        value={productForm.full_description}
                        onChange={(e) => setProductForm({ ...productForm, full_description: e.target.value })}
                        rows={3}
                        className="bg-input text-foreground"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <Label className="text-muted-foreground text-xs">{'Specyfikacja (JSON: {"klucz": "wartosc"})'}</Label>
                      <Textarea
                        value={productForm.specifications}
                        onChange={(e) => setProductForm({ ...productForm, specifications: e.target.value })}
                        rows={4}
                        className="bg-input text-foreground font-mono text-xs"
                      />
                    </div>
                    <div className="flex items-center gap-6 sm:col-span-2">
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
                    <div className="flex items-center gap-2 sm:col-span-2">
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
                  </form>
                </CardContent>
              </Card>

              {/* Products list */}
              <div className="flex flex-col gap-3">
                {products.map((p) => (
                  <div key={p.id} className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-foreground truncate">{p.name}</span>
                        {p.is_featured && <Badge className="bg-primary text-primary-foreground text-[10px]">Polecany</Badge>}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {p.model && <span>Model: {p.model}</span>}
                        <span>{p.price.toFixed(2)} zl</span>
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

            {/* CATEGORIES TAB */}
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

            {/* ORDERS TAB */}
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
                      <CardContent className="p-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                          <div>
                            <span className="text-sm font-bold text-foreground">
                              {order.order_number || order.id.slice(0, 8)}
                            </span>
                            <span className="text-xs text-muted-foreground ml-3">
                              {new Date(order.created_at).toLocaleDateString("pl-PL")}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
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
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-2 text-xs text-muted-foreground mb-3">
                          <div>Klient: <span className="text-foreground">{order.customer_name}</span></div>
                          <div>Email: <span className="text-foreground">{order.customer_email}</span></div>
                          {order.customer_phone && <div>Tel: <span className="text-foreground">{order.customer_phone}</span></div>}
                          {order.shipping_city && <div>Miasto: <span className="text-foreground">{order.shipping_city}</span></div>}
                        </div>
                        <div className="border-t border-border pt-2">
                          {order.items?.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs py-1">
                              <span className="text-foreground">{item.name} x{item.quantity}</span>
                              <span className="text-foreground">{(item.price * item.quantity).toFixed(2)} zl</span>
                            </div>
                          ))}
                          <div className="flex items-center justify-between text-sm font-bold text-foreground pt-2 border-t border-border mt-2">
                            <span>Razem:</span>
                            <span>{order.total.toFixed(2)} zl</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}
