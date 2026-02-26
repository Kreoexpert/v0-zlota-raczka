"use server"

import { stripe } from "@/lib/stripe"
import { createClient } from "@/lib/supabase/server"
// Inline shipping logic to avoid shared module issues with client components
const SHIPPING_PRICES: Record<string, { price: number; courier: string; name: string; type: string }> = {
  "orlen-punkt": { price: 11.97, courier: "Orlen Paczka", name: "Punkt-Punkt", type: "point" },
  "dpd-pickup": { price: 13.10, courier: "DPD", name: "Pickup Punkt-Punkt", type: "point" },
  "pocztex-kurier": { price: 16.47, courier: "Pocztex", name: "Kurier Drzwi-Drzwi", type: "door" },
  "inpost-kurier": { price: 16.53, courier: "InPost", name: "Kurier", type: "door" },
  "dhl-pop": { price: 16.74, courier: "DHL", name: "POP Do punktu", type: "point" },
  "gls-drzwi": { price: 17.76, courier: "GLS", name: "Drzwi-Drzwi", type: "door" },
  "dhl-parcel": { price: 21.86, courier: "DHL", name: "Parcel Kurier", type: "door" },
  "fedex-kurier": { price: 22.68, courier: "FedEx", name: "Kurier", type: "door" },
  "ups-standard": { price: 32.75, courier: "UPS", name: "Standard Kurier", type: "door" },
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
  const shippingOptionId = customer.shippingOptionId || "orlen-punkt"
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

  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded",
    redirect_on_completion: "never",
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
