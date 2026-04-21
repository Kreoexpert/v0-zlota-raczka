import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const result = await sql`
      SELECT visit_count FROM visitor_counter WHERE page_path = '/'
    `
    return NextResponse.json({ count: result[0]?.visit_count || 0 })
  } catch {
    return NextResponse.json({ count: 0 })
  }
}

export async function POST() {
  try {
    const result = await sql`
      INSERT INTO visitor_counter (page_path, visit_count, updated_at)
      VALUES ('/', 1, NOW())
      ON CONFLICT (page_path)
      DO UPDATE SET 
        visit_count = visitor_counter.visit_count + 1,
        updated_at = NOW()
      RETURNING visit_count
    `
    return NextResponse.json({ count: result[0]?.visit_count || 0 })
  } catch {
    return NextResponse.json({ count: 0 })
  }
}
