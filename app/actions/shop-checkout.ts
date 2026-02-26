"use server"

import { stripe } from "@/lib/stripe"
import { createClient } from "@/lib/supabase/server"
// InPost shipping prices (no external API)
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
const FREE_SHIPPING_THRESHOLD_SERVER = 500

function getShippingOption(id: string) {
  return SHIPPING_PRICES[id] || null
}

function getShippingCost(optionId: string, subtotal: number): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD_SERVER) return 0
  return SHIPPING_PRICES[optionId]?.price ?? 0
}

interface CheckoutItem {
  productId: string
  quantity: number
}

interface CustomerInfo {
  name: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  notes?: string
  invoiceRequested?: boolean
  invoiceCompanyName?: string
  invoiceNip?: string
  invoiceAddress?: string
  invoiceCity?: string
  invoicePostalCode?: string
  shippingOptionId?: string
}

export async function createCheckoutSession(
  items: CheckoutItem[],
  customer: CustomerInfo
) {
  const supabase = await createClient()

  // Validate products from database (server-side price validation)
  const productIds = items.map((item) => item.productId)
  const { data: products, error } = await supabase
    .from("shop_products")
    .select("id, name, price, is_available, model")
    .in("id", productIds)

  if (error || !products) {
    throw new Error("Nie udalo sie pobrac produktow")
  }

  // Verify all products exist and are available
  for (const item of items) {
    const product = products.find((p) => p.id === item.productId)
    if (!product) {
      throw new Error(`Produkt nie zostal znaleziony`)
    }
    if (!product.is_available) {
      throw new Error(`Produkt ${product.name} jest niedostepny`)
    }
  }

  // Calculate totals
  const subtotal = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId)!
    return sum + product.price * item.quantity
  }, 0)
  const shippingOptionId = customer.shippingOptionId || "inpost-pp-mala"
  const shippingOption = getShippingOption(shippingOptionId)
  const shippingCost = getShippingCost(shippingOptionId, subtotal)
  const total = subtotal + shippingCost

  // Generate order number
  const date = new Date()
  const dateStr = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase()
  const orderNumber = `WC-${dateStr}-${rand}`

  // Create order in database
  const orderItems = items.map((item) => {
    const product = products.find((p) => p.id === item.productId)!
    return {
      product_id: product.id,
      name: product.name,
      model: product.model,
      price: product.price,
      quantity: item.quantity,
    }
  })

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
    })
    .select("id")
    .single()

  if (orderError) {
    throw new Error("Nie udalo sie utworzyc zamowienia")
  }

  // Create Stripe Checkout Session
  const lineItems = items.map((item) => {
    const product = products.find((p) => p.id === item.productId)!
    return {
      price_data: {
        currency: "pln",
        product_data: {
          name: product.name,
          description: product.model ? `Model: ${product.model}` : undefined,
        },
        unit_amount: Math.round(product.price * 100), // Stripe uses cents
      },
      quantity: item.quantity,
    }
  })

  // Add shipping if applicable
  if (shippingCost > 0) {
    const shippingName = shippingOption
      ? `Dostawa: ${shippingOption.courier} - ${shippingOption.name}`
      : "Dostawa kurierska"
    lineItems.push({
      price_data: {
        currency: "pln",
        product_data: {
          name: shippingName,
          description: shippingOption?.type === "point" ? "Punkt odbioru" : "Dostawa pod drzwi",
        },
        unit_amount: Math.round(shippingCost * 100),
      },
      quantity: 1,
    })
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || `https://${process.env.VERCEL_URL}` || "http://localhost:3000"
  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded",
    redirect_on_completion: "if_required",
    return_url: `${baseUrl}/sklep/zamowienie/powrot?session_id={CHECKOUT_SESSION_ID}`,
    line_items: lineItems,
    mode: "payment",
    payment_method_types: ["card", "blik", "p24"],
    metadata: {
      order_id: order.id,
      order_number: orderNumber,
    },
    customer_email: customer.email,
  })

  // Update order with stripe session id
  await supabase
    .from("shop_orders")
    .update({ stripe_session_id: session.id })
    .eq("id", order.id)

  return { clientSecret: session.client_secret, orderNumber }
}

export async function getOrderBySessionId(sessionId: string) {
  const session = await stripe.checkout.sessions.retrieve(sessionId)

  if (session.status === "complete") {
    const supabase = await createClient()
    const orderId = session.metadata?.order_id

    if (orderId) {
      await supabase
        .from("shop_orders")
        .update({
          status: "paid",
          stripe_payment_intent: session.payment_intent as string,
          updated_at: new Date().toISOString(),
        })
        .eq("id", orderId)

      const { data: order } = await supabase
        .from("shop_orders")
        .select("*")
        .eq("id", orderId)
        .single()

      return order
    }
  }

  return null
}
