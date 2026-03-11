"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { ArrowLeft, ShoppingBag, Loader2, CheckCircle } from "lucide-react"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { useCart } from "./cart-provider"
import { SHIPPING_OPTIONS, FREE_SHIPPING_THRESHOLD, getShippingCost } from "@/lib/shipping-options"
import { InpostGeowidget, type InpostPoint } from "./inpost-geowidget"

const StripeCheckout = dynamic(
  () => import("./stripe-checkout-embed"),
  { ssr: false, loading: () => <div className="min-h-[550px] flex items-center justify-center text-muted-foreground"><Loader2 className="w-6 h-6 animate-spin" /></div> }
)

type Step = "form" | "payment" | "success"

export function OrderForm() {
  const { items, totalPrice, totalItems, clearCart } = useCart()
  const [step, setStep] = useState<Step>("form")
  const [loading, setLoading] = useState(false)
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [orderNumber, setOrderNumber] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [selectedShipping, setSelectedShipping] = useState<string>(SHIPPING_OPTIONS[0].id)
  const [selectedPoint, setSelectedPoint] = useState<InpostPoint | null>(null)
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
    invoiceRequested: false,
    invoiceCompanyName: "",
    invoiceNip: "",
    invoiceAddress: "",
    invoiceCity: "",
    invoicePostalCode: "",
  })

  const isFreeShipping = totalPrice >= FREE_SHIPPING_THRESHOLD
  const shippingCost = getShippingCost(selectedShipping, totalPrice)
  const selectedOption = SHIPPING_OPTIONS.find((o) => o.id === selectedShipping)
  const grandTotal = totalPrice + shippingCost



  const isPaczkomat = SHIPPING_OPTIONS.find((o) => o.id === selectedShipping)?.type === "paczkomat"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Walidacja - jesli paczkomat, musi byc wybrany punkt
    if (isPaczkomat && !selectedPoint) {
      setError("Wybierz paczkomat z mapy aby kontynuowac.")
      return
    }

    setLoading(true)

    try {
      const checkoutItems = items.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }))

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: checkoutItems,
          customer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            address: form.address,
            city: form.city,
            postalCode: form.postalCode,
            notes: form.notes,
            invoiceRequested: form.invoiceRequested,
            invoiceCompanyName: form.invoiceCompanyName,
            invoiceNip: form.invoiceNip,
            invoiceAddress: form.invoiceAddress,
            invoiceCity: form.invoiceCity,
            invoicePostalCode: form.invoicePostalCode,
            shippingOptionId: selectedShipping,
            inpostPoint: selectedPoint
              ? {
                  name: selectedPoint.name,
                  address: selectedPoint.address.line1,
                  city: selectedPoint.address.line2,
                }
              : null,
          },
        }),
      })

      const result = await res.json()
      if (!res.ok) {
        throw new Error(result.error || "Blad tworzenia zamowienia")
      }

      setClientSecret(result.clientSecret)
      setOrderNumber(result.orderNumber)
      setStep("payment")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wystapil blad podczas tworzenia zamowienia")
    } finally {
      setLoading(false)
    }
  }

  const handleComplete = useCallback(() => {
    clearCart()
    setStep("success")
  }, [clearCart])

  if (items.length === 0 && step !== "success") {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <ShoppingBag className="w-20 h-20 text-muted-foreground/20" />
        <h2 className="text-xl font-semibold text-foreground">Koszyk jest pusty</h2>
        <p className="text-muted-foreground text-center">
          Dodaj produkty do koszyka, aby zlozyc zamowienie.
        </p>
        <Link href="/sklep">
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <ArrowLeft className="w-4 h-4" />
            Przejdz do sklepu
          </Button>
        </Link>
      </div>
    )
  }

  if (step === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6 max-w-lg mx-auto text-center">
        <CheckCircle className="w-20 h-20 text-green-500" />
        <h2 className="text-2xl font-bold text-foreground">Zamowienie przyjete!</h2>
        {orderNumber && (
          <p className="text-muted-foreground">
            Numer zamowienia: <span className="text-foreground font-semibold">{orderNumber}</span>
          </p>
        )}
        <p className="text-muted-foreground">
          Dziekujemy za zakup! Potwierdzenie zostanie wyslane na podany adres email.
          Skontaktujemy sie w sprawie dostawy.
        </p>
        <Link href="/sklep">
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            Kontynuuj zakupy
          </Button>
        </Link>
      </div>
    )
  }

  if (step === "payment" && clientSecret) {
    return (
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => setStep("form")}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Powrot do formularza
        </button>
        <h2 className="text-lg font-bold text-foreground mb-4">Platnosc</h2>
        <div className="bg-card border border-border rounded-lg p-4 min-h-[600px]">
          <StripeCheckout clientSecret={clientSecret} onComplete={handleComplete} />
        </div>
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Form */}
      <form onSubmit={handleSubmit} className="lg:col-span-2 flex flex-col gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Dane dostawy</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm text-muted-foreground">
                Imie i nazwisko *
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm text-muted-foreground">
                Email *
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-sm text-muted-foreground">
                Telefon *
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="address" className="text-sm text-muted-foreground">
                Adres dostawy *
              </label>
              <input
                id="address"
                type="text"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Ulica i numer domu/mieszkania"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="city" className="text-sm text-muted-foreground">
                Miasto *
              </label>
              <input
                id="city"
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="postalCode" className="text-sm text-muted-foreground">
                Kod pocztowy *
              </label>
              <input
                id="postalCode"
                type="text"
                required
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="00-000"
              />
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="notes" className="text-sm text-muted-foreground">
                Uwagi do zamowienia
              </label>
              <textarea
                id="notes"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                placeholder="Opcjonalne uwagi..."
              />
            </div>
          </div>
        </div>

        {/* Shipping method selection */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold text-foreground mb-1">Metoda dostawy - InPost</h2>
          {isFreeShipping && (
            <p className="text-sm text-green-500 font-medium mb-4">
              Darmowa dostawa przy zamowieniach od {FREE_SHIPPING_THRESHOLD} zl!
            </p>
          )}
          {!isFreeShipping && (
            <p className="text-xs text-muted-foreground mb-4">
              Darmowa dostawa od {FREE_SHIPPING_THRESHOLD} zl (brakuje {(FREE_SHIPPING_THRESHOLD - totalPrice).toFixed(2)} zl)
            </p>
          )}

          {/* Typ nadania */}
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Typ nadania</p>
          <div className="flex flex-col gap-2 mb-5">
            {(["paczkomat", "dom"] as const).map((shippingType) => {
              const isGroupSelected = SHIPPING_OPTIONS.find((o) => o.id === selectedShipping)?.type === shippingType
              return (
                <button
                  key={shippingType}
                  type="button"
                  onClick={() => {
                    const firstOfType = SHIPPING_OPTIONS.find((o) => o.type === shippingType)
                    if (firstOfType) {
                      setSelectedShipping(firstOfType.id)
                      setSelectedPoint(null)
                    }
                  }}
                  className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-colors ${
                    isGroupSelected ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${isGroupSelected ? "border-primary" : "border-muted-foreground/40"}`}>
                    {isGroupSelected && <div className="w-2 h-2 rounded-full bg-primary" />}
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {shippingType === "paczkomat" ? "Paczkomat - Paczkomat" : "Paczkomat - Dom"}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Rozmiar przesylki */}
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Rozmiar przesylki</p>
          <div className="flex flex-col gap-2">
            {SHIPPING_OPTIONS
              .filter((o) => o.type === (SHIPPING_OPTIONS.find((s) => s.id === selectedShipping)?.type || "paczkomat"))
              .map((option) => {
                const isSelected = selectedShipping === option.id
                const displayPrice = isFreeShipping ? 0 : option.price
                const sizeName = option.description.split(":")[0]
                const sizeDesc = option.description.split(":")[1]?.trim() || ""
                return (
                  <label
                    key={option.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      isSelected ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      value={option.id}
                      checked={isSelected}
                      onChange={() => setSelectedShipping(option.id)}
                      className="accent-primary w-4 h-4 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-semibold text-foreground">{sizeName}</span>
                      <p className="text-xs text-muted-foreground">{sizeDesc}</p>
                    </div>
                    <div className="text-right shrink-0">
                      {displayPrice === 0 ? (
                        <span className="text-sm font-bold text-green-500">Gratis</span>
                      ) : (
                        <span className="text-sm font-bold text-primary">{option.price.toFixed(2)} zl</span>
                      )}
                    </div>
                  </label>
                )
              })}
          </div>

          {/* Wybor paczkomatu - pokazuje sie tylko dla typu paczkomat */}
          {isPaczkomat && (
            <div className="mt-5">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                Wybierz paczkomat *
              </p>
              <InpostGeowidget
                selectedPoint={selectedPoint}
                onSelect={setSelectedPoint}
                onClear={() => setSelectedPoint(null)}
              />
            </div>
          )}
        </div>

        {/* Invoice section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <input
              id="invoiceRequested"
              type="checkbox"
              checked={form.invoiceRequested}
              onChange={(e) => setForm({ ...form, invoiceRequested: e.target.checked })}
              className="w-4 h-4 rounded border-border accent-primary"
            />
            <label htmlFor="invoiceRequested" className="text-lg font-bold text-foreground cursor-pointer">
              Chce fakture VAT
            </label>
          </div>

          {form.invoiceRequested && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="invoiceCompanyName" className="text-sm text-muted-foreground">
                  Nazwa firmy *
                </label>
                <input
                  id="invoiceCompanyName"
                  type="text"
                  required
                  value={form.invoiceCompanyName}
                  onChange={(e) => setForm({ ...form, invoiceCompanyName: e.target.value })}
                  className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Nazwa firmy"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="invoiceNip" className="text-sm text-muted-foreground">
                  NIP *
                </label>
                <input
                  id="invoiceNip"
                  type="text"
                  required
                  value={form.invoiceNip}
                  onChange={(e) => setForm({ ...form, invoiceNip: e.target.value })}
                  className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="0000000000"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="invoiceAddress" className="text-sm text-muted-foreground">
                  Adres firmy *
                </label>
                <input
                  id="invoiceAddress"
                  type="text"
                  required
                  value={form.invoiceAddress}
                  onChange={(e) => setForm({ ...form, invoiceAddress: e.target.value })}
                  className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Ulica i numer"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="invoiceCity" className="text-sm text-muted-foreground">
                  Miasto *
                </label>
                <input
                  id="invoiceCity"
                  type="text"
                  required
                  value={form.invoiceCity}
                  onChange={(e) => setForm({ ...form, invoiceCity: e.target.value })}
                  className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="invoicePostalCode" className="text-sm text-muted-foreground">
                  Kod pocztowy *
                </label>
                <input
                  id="invoicePostalCode"
                  type="text"
                  required
                  value={form.invoicePostalCode}
                  onChange={(e) => setForm({ ...form, invoicePostalCode: e.target.value })}
                  className="px-3 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="00-000"
                />
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Przetwarzanie...
            </>
          ) : (
            "Przejdz do platnosci"
          )}
        </Button>
      </form>

      {/* Summary */}
      <div className="lg:col-span-1">
        <div className="bg-card border border-border rounded-lg p-6 sticky top-28">
          <h2 className="text-lg font-bold text-foreground mb-4">Twoje zamowienie</h2>

          <div className="flex flex-col gap-3 mb-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex items-start justify-between gap-2 text-sm">
                <div className="min-w-0">
                  <p className="text-foreground font-medium truncate">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground">x{item.quantity}</p>
                </div>
                <span className="text-foreground shrink-0">
                  {(item.product.price * item.quantity).toFixed(2)} zl
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-3 flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Produkty ({totalItems})</span>
              <span className="text-foreground">{totalPrice.toFixed(2)} zl</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-muted-foreground">Dostawa InPost</span>
                {selectedOption && (
                  <span className="text-[10px] text-muted-foreground">{selectedOption.name} ({selectedOption.description.split(":")[0]})</span>
                )}
              </div>
              <span className="text-foreground">
                {shippingCost === 0 ? (
                  <span className="text-green-500 font-medium">Gratis</span>
                ) : (
                  `${shippingCost.toFixed(2)} zl`
                )}
              </span>
            </div>
            <div className="border-t border-border pt-3 mt-1 flex items-center justify-between">
              <span className="font-bold text-foreground">Razem</span>
              <span className="text-xl font-bold text-foreground">{grandTotal.toFixed(2)} zl</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
