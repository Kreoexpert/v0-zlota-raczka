import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const supabase = await createClient()
    
    // Get current count
    const { data, error } = await supabase
      .from("visitor_counter")
      .select("visit_count")
      .eq("page_path", "/")
      .single()
    
    if (error && error.code !== "PGRST116") {
      // Return 0 if table doesn't exist yet
      return NextResponse.json({ count: 0 })
    }
    
    return NextResponse.json({ count: data?.visit_count || 0 })
  } catch {
    return NextResponse.json({ count: 0 })
  }
}

export async function POST() {
  try {
    const supabase = await createClient()
    
    // Try to increment using RPC function
    const { data: rpcData, error: rpcError } = await supabase
      .rpc("increment_visit_count", { p_page_path: "/" })
    
    if (!rpcError && rpcData !== null) {
      return NextResponse.json({ count: rpcData })
    }
    
    // Fallback: try direct upsert if RPC doesn't exist
    const { data: existingData } = await supabase
      .from("visitor_counter")
      .select("visit_count")
      .eq("page_path", "/")
      .single()
    
    const newCount = (existingData?.visit_count || 0) + 1
    
    const { error: upsertError } = await supabase
      .from("visitor_counter")
      .upsert({ 
        page_path: "/", 
        visit_count: newCount,
        updated_at: new Date().toISOString()
      }, { 
        onConflict: "page_path" 
      })
    
    if (upsertError) {
      return NextResponse.json({ count: 0 })
    }
    
    return NextResponse.json({ count: newCount })
  } catch {
    return NextResponse.json({ count: 0 })
  }
}
