"use server"

import { sql } from "@/lib/db"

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
    const description = `[Zamowienie z formularza]\nAdres: ${data.address}\nPilnosc: ${data.urgency}\nOrientacyjna kwota: ${data.totalEstimate}\n\n${data.message || "Brak dodatkowego opisu"}`

    // Zapisz do bazy danych Neon
    await sql`
      INSERT INTO bookings (name, email, phone, address, city, service_type, description, preferred_date, preferred_time, urgency, status)
      VALUES (
        ${data.name}, 
        ${data.email || null}, 
        ${data.phone}, 
        ${data.address},
        'Warszawa',
        ${data.services},
        ${description},
        ${data.preferredDate || null},
        ${data.preferredTime || null},
        ${data.urgency || 'normal'},
        'pending'
      )
    `

    // Wyslij email z powiadomieniem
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
    return { success: false, error: "Wystapil blad serwera." }
  }
}
