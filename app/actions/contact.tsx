"use server"

import { sql } from "@/lib/db"

interface ContactFormData {
  name: string
  phone: string
  email: string
  service: string
  message: string
}

export async function submitContactForm(data: ContactFormData) {
  try {
    const serviceLabels: Record<string, string> = {
      hydraulika: "Usługi hydrauliczne",
      elektryka: "Usługi elektryczne",
      "fachowiec": "Fachowiec / Drobne naprawy",
      remonty: "Drobne remonty",
      montaz: "Montaż mebli i sprzętów",
      awarie: "Awarie / Pilne naprawy",
      inne: "Inne",
    }

    const serviceLabel = serviceLabels[data.service] || data.service

    // Zapisz do bazy danych
    await sql`
      INSERT INTO contact_messages (name, email, phone, message, status)
      VALUES (
        ${data.name},
        ${data.email || null},
        ${data.phone},
        ${`[${serviceLabel}] ${data.message}`},
        'new'
      )
    `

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
          type: "contact",
          name: data.name,
          phone: data.phone,
          email: data.email || undefined,
          service: serviceLabel,
          message: data.message,
        }),
      })

      if (!emailResponse.ok) {
        console.error("[Contact] Email notification failed")
      }
    } catch (emailErr) {
      console.error("[Contact] Email error:", emailErr)
    }

    return { success: true }
  } catch (error) {
    console.error("Contact form error:", error)
    return { success: false, error: "Wystąpił błąd serwera." }
  }
}
