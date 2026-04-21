import { signIn } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email i haslo sa wymagane' },
        { status: 400 }
      )
    }

    const { user, error } = await signIn({ email, password })

    if (error) {
      return NextResponse.json({ error }, { status: 401 })
    }

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Wystapil blad podczas logowania' },
      { status: 500 }
    )
  }
}
