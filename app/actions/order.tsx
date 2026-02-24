"use server"

import { createClient } from "@/lib/supabase/server"

interface OrderFormData {
  name: string
  phone: string
  email: string
  address: string
  message: string
  services: string
  preferredDate: string
  preferredTime: string
  urgency: string
  totalEstimate: string
}

export async function submitOrderForm(data: OrderFormData) {
  try {
    const supabase = await createClient()

    // Zapisz do bazy danych
    const { error } = await supabase.from("bookings").insert({
      customer_name: data.name,
      customer_phone: data.phone,
      customer_email: data.email || null,
      service: data.services,
      message: `[Zamówienie z formularza]\nAdres: ${data.address}\nPilność: ${data.urgency}\nOrientacyjna kwota: ${data.totalEstimate}\n\n${data.message || "Brak dodatkowego opisu"}`,
      preferred_date: data.preferredDate || null,
      preferred_time: data.preferredTime || null,
      status: "pending",
    })

    if (error) {
      console.error("Supabase error:", error)
      return { success: false, error: "Nie udało się zapisać zamówienia." }
    }

    // Wyślij email z powiadomieniem
    try {
      const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000"

      const emailResponse = await fetch(`${baseUrl}/api/send-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "order",
          name: data.name,
          phone: data.phone,
          email: data.email || undefined,
          service: data.services,
          message: data.message,
          address: data.address,
          preferredDate: data.preferredDate,
          preferredTime: data.preferredTime,
          urgency: data.urgency,
          totalEstimate: data.totalEstimate,
        }),
      })

      if (!emailResponse.ok) {
        console.error("[Order] Email notification failed")
      }
    } catch (emailErr) {
      console.error("[Order] Email error:", emailErr)
    }

    return { success: true }
  } catch (error) {
    console.error("Order form error:", error)
    return { success: false, error: "Wystąpił błąd serwera." }
  }
}
