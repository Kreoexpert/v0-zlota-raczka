import { put, del } from '@vercel/blob'
import { type NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'Nie przesłano pliku' }, { status: 400 })
    }

    // Sprawdź typ pliku
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Niedozwolony typ pliku. Dozwolone: JPG, PNG, GIF, WebP' }, { status: 400 })
    }

    // Sprawdź rozmiar (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'Plik jest za duży. Maksymalny rozmiar to 5MB' }, { status: 400 })
    }

    // Generuj unikalną nazwę pliku
    const folder = (formData.get("folder") as string) || "blog"
    const timestamp = Date.now()
    const extension = file.name.split('.').pop()
    const filename = `${folder}/${timestamp}-${Math.random().toString(36).substring(7)}.${extension}`

    // Upload do Vercel Blob
    const blob = await put(filename, file, {
      access: 'public',
    })

    return NextResponse.json({
      url: blob.url,
      filename: file.name,
      size: file.size,
      type: file.type,
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: 'Błąd podczas przesyłania pliku' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json({ error: "Brak URL" }, { status: 400 })
    }

    await del(url)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete error:", error)
    return NextResponse.json({ error: "Blad podczas usuwania" }, { status: 500 })
  }
}
