import { NextResponse } from "next/server"

// Using CountAPI - free counter service, no database needed
const NAMESPACE = "zlota-raczka-dambud"
const KEY = "visits"

export async function GET() {
  try {
    const res = await fetch(`https://api.countapi.xyz/get/${NAMESPACE}/${KEY}`)
    const data = await res.json()
    return NextResponse.json({ count: data.value || 0 })
  } catch {
    return NextResponse.json({ count: 0 })
  }
}

export async function POST() {
  try {
    const res = await fetch(`https://api.countapi.xyz/hit/${NAMESPACE}/${KEY}`)
    const data = await res.json()
    return NextResponse.json({ count: data.value || 0 })
  } catch {
    return NextResponse.json({ count: 0 })
  }
}
