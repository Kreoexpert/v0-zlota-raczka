import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

// Admin password - should match the one in admin/sklep/page.tsx
const ADMIN_PASSWORD = "zlota2024admin"

// Create Supabase client with service role for admin operations
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get("id")
    const adminPassword = request.headers.get("x-admin-password")

    // Verify admin password
    if (adminPassword !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Brak autoryzacji" }, { status: 401 })
    }

    if (!orderId) {
      return NextResponse.json({ error: "Brak ID zamówienia" }, { status: 400 })
    }

    const { error } = await supabaseAdmin
      .from("shop_orders")
      .delete()
      .eq("id", orderId)

    if (error) {
      console.error("[v0] Delete order error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("[v0] Delete order exception:", err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Błąd serwera" },
      { status: 500 }
    )
  }
}
