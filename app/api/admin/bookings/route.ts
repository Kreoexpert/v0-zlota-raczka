import { sql, queryMany } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const bookings = await queryMany(
      sql`SELECT * FROM bookings ORDER BY created_at DESC`
    )
    return NextResponse.json(bookings)
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return NextResponse.json([])
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { id, status, slot_id } = body
    
    await sql`UPDATE bookings SET status = ${status}, updated_at = NOW() WHERE id = ${id}`
    
    if (slot_id) {
      if (status === 'confirmed') {
        await sql`UPDATE availability_slots SET is_available = false WHERE id = ${slot_id}`
      } else if (status === 'cancelled') {
        await sql`UPDATE availability_slots SET is_available = true WHERE id = ${slot_id}`
      }
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating booking:', error)
    return NextResponse.json({ error: 'Failed to update booking' }, { status: 500 })
  }
}
