import { signUp } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { email, password, fullName, phone } = await request.json()

    if (!email || !password || !fullName) {
      return NextResponse.json(
        { error: 'Email, haslo i imie sa wymagane' },
        { status: 400 }
      )
    }

    const { user, error } = await signUp({ email, password, fullName, phone })

    if (error) {
      return NextResponse.json({ error }, { status: 400 })
    }

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Register error:', error)
    return NextResponse.json(
      { error: 'Wystapil blad podczas rejestracji' },
      { status: 500 }
    )
  }
}
