import { NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { createClient } from "@/lib/supabase/server"

const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id")

  if (!sessionId) {
    return NextResponse.json({ error: "Brak session_id" }, { status: 400 })
  }

  try {
    const session = await stripeInstance.checkout.sessions.retrieve(sessionId)

    if (session.status === "complete") {
      const supabase = await createClient()
      const orderId = session.metadata?.order_id
      const orderNumber = session.metadata?.order_number

      if (orderId) {
        await supabase
          .from("shop_orders")
          .update({
            status: "paid",
            stripe_payment_intent: session.payment_intent as string,
            updated_at: new Date().toISOString(),
          })
          .eq("id", orderId)
      }

      return NextResponse.json({
        status: "complete",
        orderNumber: orderNumber || null,
      })
    }

    return NextResponse.json({
      status: session.status,
      orderNumber: null,
    })
  } catch (err) {
    console.error("[v0] Checkout status error:", err)
    return NextResponse.json(
      { error: "Nie udalo sie sprawdzic statusu platnosci" },
      { status: 500 }
    )
  }
}
