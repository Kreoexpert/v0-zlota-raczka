import { NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { createClient } from "@/lib/supabase/server"

const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY!)

// InPost shipping prices
const SHIPPING_PRICES: Record<string, { price: number; courier: string; name: string; type: string }> = {
  "inpost-pp-mini": { price: 11.99, courier: "InPost", name: "Paczkomat-Paczkomat Mini", type: "paczkomat" },
  "inpost-pp-mala": { price: 16.99, courier: "InPost", name: "Paczkomat-Paczkomat Mala", type: "paczkomat" },
  "inpost-pp-srednia": { price: 18.99, courier: "InPost", name: "Paczkomat-Paczkomat Srednia", type: "paczkomat" },
  "inpost-pp-duza": { price: 20.99, courier: "InPost", name: "Paczkomat-Paczkomat Duza", type: "paczkomat" },
  "inpost-pd-mini": { price: 14.99, courier: "InPost", name: "Paczkomat-Dom Mini", type: "dom" },
  "inpost-pd-mala": { price: 19.99, courier: "InPost", name: "Paczkomat-Dom Mala", type: "dom" },
  "inpost-pd-srednia": { price: 20.99, courier: "InPost", name: "Paczkomat-Dom Srednia", type: "dom" },
  "inpost-pd-duza": { price: 25.99, courier: "InPost", name: "Paczkomat-Dom Duza", type: "dom" },
}
const FREE_SHIPPING_THRESHOLD = 500

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { items, customer } = body

    const supabase = await createClient()

    // Validate products
    const productIds = items.map((item: { productId: string }) => item.productId)
    const { data: products, error } = await supabase
      .from("shop_products")
      .select("id, name, price, is_available, model")
      .in("id", productIds)

    if (error || !products) {
      return NextResponse.json({ error: "Nie udalo sie pobrac produktow" }, { status: 400 })
    }

    for (const item of items) {
      const product = products.find((p: { id: string }) => p.id === item.productId)
      if (!product) {
        return NextResponse.json({ error: "Produkt nie zostal znaleziony" }, { status: 400 })
      }
      if (!product.is_available) {
        return NextResponse.json({ error: `Produkt ${product.name} jest niedostepny` }, { status: 400 })
      }
    }

    // Calculate totals
    const subtotal = items.reduce((sum: number, item: { productId: string; quantity: number }) => {
      const product = products.find((p: { id: string }) => p.id === item.productId)!
      return sum + product.price * item.quantity
    }, 0)

    const shippingOptionId = customer.shippingOptionId || "inpost-pp-mala"
    const shippingOption = SHIPPING_PRICES[shippingOptionId] || null
    const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (shippingOption?.price ?? 0)
    const total = subtotal + shippingCost

    // Generate order number
    const date = new Date()
    const dateStr = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase()
    const orderNumber = `WC-${dateStr}-${rand}`

    // Create order items
    const orderItems = items.map((item: { productId: string; quantity: number }) => {
      const product = products.find((p: { id: string }) => p.id === item.productId)!
      return {
        product_id: product.id,
        name: product.name,
        model: product.model,
        price: product.price,
        quantity: item.quantity,
      }
    })

    // Insert order
    const { data: order, error: orderError } = await supabase
      .from("shop_orders")
      .insert({
        order_number: orderNumber,
        status: "pending",
        customer_name: customer.name,
        customer_email: customer.email,
        customer_phone: customer.phone,
        shipping_address: customer.address,
        shipping_city: customer.city,
        shipping_postal_code: customer.postalCode,
        items: orderItems,
        subtotal,
        shipping_cost: shippingCost,
        total,
        notes: customer.notes || null,
        invoice_requested: customer.invoiceRequested || false,
        invoice_company_name: customer.invoiceCompanyName || null,
        invoice_nip: customer.invoiceNip || null,
        invoice_address: customer.invoiceAddress || null,
        invoice_city: customer.invoiceCity || null,
        invoice_postal_code: customer.invoicePostalCode || null,
        // InPost parcel locker data
        inpost_point_name: customer.inpostPoint?.name || null,
        inpost_point_address: customer.inpostPoint ? `${customer.inpostPoint.address.line1}, ${customer.inpostPoint.address.line2}` : null,
        inpost_point_city: customer.inpostPoint?.address?.line2?.split(" ")[0] || null,
        shipping_option_id: shippingOptionId,
        shipping_option_name: shippingOption?.name || null,
      })
      .select("id")
      .single()

    if (orderError) {
      console.error("[v0] Order creation error:", orderError)
      return NextResponse.json({ error: "Nie udalo sie utworzyc zamowienia" }, { status: 500 })
    }

    // Create Stripe line items
    const lineItems = items.map((item: { productId: string; quantity: number }) => {
      const product = products.find((p: { id: string }) => p.id === item.productId)!
      return {
        price_data: {
          currency: "pln",
          product_data: {
            name: product.name,
            description: product.model ? `Model: ${product.model}` : undefined,
          },
          unit_amount: Math.round(product.price * 100),
        },
        quantity: item.quantity,
      }
    })

    if (shippingCost > 0) {
      const shippingName = shippingOption
        ? `Dostawa: ${shippingOption.courier} - ${shippingOption.name}`
        : "Dostawa kurierska"
      lineItems.push({
        price_data: {
          currency: "pln",
          product_data: {
            name: shippingName,
            description: shippingOption?.type === "paczkomat" ? "Paczkomat" : "Dostawa pod drzwi",
          },
          unit_amount: Math.round(shippingCost * 100),
        },
        quantity: 1,
      })
    }

    // Create Stripe session
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || `https://${process.env.VERCEL_URL}` || "http://localhost:3000"
    const session = await stripeInstance.checkout.sessions.create({
      ui_mode: "embedded",
      redirect_on_completion: "if_required",
      return_url: `${baseUrl}/sklep/zamowienie/powrot?session_id={CHECKOUT_SESSION_ID}`,
      line_items: lineItems,
      mode: "payment",
      metadata: {
        order_id: order.id,
        order_number: orderNumber,
      },
      customer_email: customer.email,
    })

    // Update order with stripe session
    await supabase
      .from("shop_orders")
      .update({ stripe_session_id: session.id })
      .eq("id", order.id)

    return NextResponse.json({ clientSecret: session.client_secret, orderNumber })
  } catch (err) {
    console.error("[v0] Checkout error:", err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Blad serwera" },
      { status: 500 }
    )
  }
}
