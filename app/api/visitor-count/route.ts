import { NextResponse } from "next/server"

// Simple in-memory counter - resets on server restart
// For production with persistence, use Vercel KV or a database
let visitorCount = 1247 // Starting with a reasonable initial number

export async function GET() {
  return NextResponse.json({ count: visitorCount })
}

export async function POST() {
  visitorCount++
  return NextResponse.json({ count: visitorCount })
}
