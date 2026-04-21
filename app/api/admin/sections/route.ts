import { sql, queryMany } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const sections = await queryMany(
      sql`SELECT * FROM page_sections ORDER BY sort_order ASC`
    )
    return NextResponse.json(sections)
  } catch (error) {
    console.error('Error fetching sections:', error)
    return NextResponse.json([])
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { id, title, subtitle, description, is_visible, sort_order, extra_data } = body
    const now = new Date().toISOString()
    
    await sql`
      UPDATE page_sections 
      SET title = ${title},
          subtitle = ${subtitle || null},
          description = ${description || null},
          is_visible = ${is_visible},
          sort_order = ${sort_order},
          extra_data = ${extra_data ? JSON.stringify(extra_data) : null},
          updated_at = ${now}
      WHERE id = ${id}
    `
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating section:', error)
    return NextResponse.json({ error: 'Failed to update section' }, { status: 500 })
  }
}
