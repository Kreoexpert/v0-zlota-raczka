import { sql, queryMany } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const date = searchParams.get('date')

  if (!date) {
    return NextResponse.json({ bookedTimes: [] })
  }

  try {
    const bookings = await queryMany<{ preferred_time: string | null }>(
      sql`SELECT preferred_time FROM bookings WHERE preferred_date = ${date} AND status IN ('pending', 'confirmed')`
    )

    const bookedTimes = bookings
      .map(b => b.preferred_time)
      .filter((t): t is string => t !== null)

    return NextResponse.json({ bookedTimes })
  } catch (error) {
    console.error('Error fetching booked times:', error)
    return NextResponse.json({ bookedTimes: [] })
  }
}
