import { sql, queryMany } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const slots = await queryMany(
      sql`SELECT * FROM availability_slots ORDER BY date ASC, start_time ASC`
    )
    return NextResponse.json(slots)
  } catch (error) {
    console.error('Error fetching slots:', error)
    return NextResponse.json([])
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    if (Array.isArray(body)) {
      // Multiple slots
      for (const slot of body) {
        await sql`
          INSERT INTO availability_slots (date, start_time, end_time, is_available)
          VALUES (${slot.date}, ${slot.start_time}, ${slot.end_time}, true)
        `
      }
    } else {
      // Single slot
      await sql`
        INSERT INTO availability_slots (date, start_time, end_time, is_available)
        VALUES (${body.date}, ${body.start_time}, ${body.end_time}, true)
      `
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error creating slot:', error)
    return NextResponse.json({ error: 'Failed to create slot' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    
    await sql`DELETE FROM availability_slots WHERE id = ${id}`
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting slot:', error)
    return NextResponse.json({ error: 'Failed to delete slot' }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { id, is_available } = body
    
    await sql`
      UPDATE availability_slots 
      SET is_available = ${is_available}
      WHERE id = ${id}
    `
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating slot:', error)
    return NextResponse.json({ error: 'Failed to update slot' }, { status: 500 })
  }
}
