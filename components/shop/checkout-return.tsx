"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CheckCircle, XCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "./cart-provider"

interface CheckoutReturnProps {
  sessionId?: string
}

export function CheckoutReturn({ sessionId }: CheckoutReturnProps) {
  const { clearCart } = useCart()
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [orderNumber, setOrderNumber] = useState<string | null>(null)

  useEffect(() => {
    if (!sessionId) {
      setStatus("error")
      return
    }

    async function checkSession() {
      try {
        const res = await fetch(`/api/checkout/status?session_id=${sessionId}`)
        const data = await res.json()

        if (res.ok && data.status === "complete") {
          setOrderNumber(data.orderNumber)
          clearCart()
          setStatus("success")
        } else {
          setStatus("error")
        }
      } catch {
        setStatus("error")
      }
    }

    checkSession()
  }, [sessionId, clearCart])

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <h2 className="text-xl font-semibold text-foreground">Weryfikacja platnosci...</h2>
        <p className="text-muted-foreground text-center">
          Prosze czekac, sprawdzamy status platnosci.
        </p>
      </div>
    )
  }

  if (status === "error") {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6 max-w-lg mx-auto text-center">
        <XCircle className="w-20 h-20 text-destructive" />
        <h2 className="text-2xl font-bold text-foreground">Blad platnosci</h2>
        <p className="text-muted-foreground">
          Nie udalo sie potwierdzic platnosci. Jesli pieniadze zostaly pobrane,
          prosimy o kontakt - rozwiazemy sprawe.
        </p>
        <div className="flex gap-3">
          <Link href="/sklep">
            <Button variant="outline">Wrocdo sklepu</Button>
          </Link>
          <Link href="/kontakt">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Kontakt
            </Button>
          </Link>
        </div>
      </div>
    )
  }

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
