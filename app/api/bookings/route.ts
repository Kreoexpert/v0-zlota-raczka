import { sql } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      customer_name,
      customer_phone,
      customer_email,
      service,
      message,
      preferred_date,
      preferred_time,
    } = body

    await sql`
      INSERT INTO bookings (customer_name, customer_phone, customer_email, service, message, preferred_date, preferred_time, status)
      VALUES (
        ${customer_name},
        ${customer_phone},
        ${customer_email || null},
        ${service},
        ${message || null},
        ${preferred_date || null},
        ${preferred_time || null},
        'pending'
      )
    `

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error creating booking:', error)
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
  }
}
