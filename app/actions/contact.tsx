"use server"

import { createClient } from "@/lib/supabase/server"

interface ContactFormData {
  name: string
  phone: string
  email: string
  service: string
  message: string
}

export async function submitContactForm(data: ContactFormData) {
  try {
    const supabase = await createClient()

    const serviceLabels: Record<string, string> = {
      hydraulika: "Usługi hydrauliczne",
      elektryka: "Usługi elektryczne",
      "zlota-raczka": "Złota rączka / Drobne naprawy",
      remonty: "Drobne remonty",
      montaz: "Montaż mebli i sprzętów",
      awarie: "Awarie / Pilne naprawy",
      inne: "Inne",
    }

    const serviceLabel = serviceLabels[data.service] || data.service

    // Zapisz do bazy danych
    const { error } = await supabase.from("contact_submissions").insert({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      service: serviceLabel,
      message: data.message,
    })

    if (error) {
      console.error("Supabase error:", error)
      return { success: false, error: "Nie udało się zapisać wiadomości." }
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
        // Kontynuuj mimo błędu email - wiadomość została zapisana
      }
    } catch (emailErr) {
      console.error("[Contact] Email error:", emailErr)
      // Kontynuuj mimo błędu email
    }

    return { success: true }
  } catch (error) {
    console.error("Contact form error:", error)
    return { success: false, error: "Wystąpił błąd serwera." }
  }
}
