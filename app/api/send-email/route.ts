import { NextResponse } from 'next/server'

const WEB3FORMS_ACCESS_KEY = "688dae4c-1fdd-43b7-8bd1-2c824d52529e"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { type, name, phone, email, service, message } = body

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `[Powiadomienie serwer] ${type === 'contact' ? 'Nowe zgloszenie' : 'Nowa wiadomosc'}: ${service || 'Kontakt'} - ${name}`,
        from_name: "Zlota Raczka - Serwer",
        name: name,
        phone: phone,
        email: email || "Nie podano",
        service: service || "Nie wybrano",
        message: message || "Brak wiadomosci",
        source: "server-side-notification",
      }),
    })

    const result = await response.json()

    if (result.success) {
      return NextResponse.json({ success: true })
    } else {
      console.error("[send-email] Web3Forms error:", result)
      return NextResponse.json({ success: false, error: "Email sending failed" }, { status: 500 })
    }
  } catch (error) {
    console.error("[send-email] Error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
