import { cookies } from 'next/headers'
import { sql, queryOne } from './db'
import bcrypt from 'bcryptjs'
import { SignJWT, jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'your-secret-key-change-in-production'
)

export interface User {
  id: string
  email: string
  full_name: string | null
  phone: string | null
  created_at: string
}

export interface Session {
  user: User
  expires: Date
}

// Hash password using bcrypt
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

// Verify password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Create JWT token
export async function createToken(userId: string): Promise<string> {
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET)
  return token
}

// Verify JWT token
export async function verifyToken(token: string): Promise<{ userId: string } | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return { userId: payload.userId as string }
  } catch {
    return null
  }
}

// Create session cookie
export async function createSession(userId: string): Promise<void> {
  const token = await createToken(userId)
  const cookieStore = await cookies()
  
  cookieStore.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  })
}

// Get current session
export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth-token')?.value

  if (!token) {
    return null
  }

  const payload = await verifyToken(token)
  if (!payload) {
    return null
  }

  const user = await queryOne<User>(
    sql`SELECT id, email, full_name, phone, created_at FROM users WHERE id = ${payload.userId}`
  )

  if (!user) {
    return null
  }

  return {
    user,
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  }
}

// Get current user
export async function getUser(): Promise<User | null> {
  const session = await getSession()
  return session?.user || null
}

// Clear session (logout)
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete('auth-token')
}

// Sign up user
export async function signUp(data: {
  email: string
  password: string
  fullName: string
  phone?: string
}): Promise<{ user: User | null; error: string | null }> {
  try {
    // Check if user already exists
    const existingUser = await queryOne<{ id: string }>(
      sql`SELECT id FROM users WHERE email = ${data.email.toLowerCase()}`
    )

    if (existingUser) {
      return { user: null, error: 'Ten email jest juz zarejestrowany' }
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password)

    // Create user
    const result = await sql`
      INSERT INTO users (email, password_hash, full_name, phone)
      VALUES (${data.email.toLowerCase()}, ${hashedPassword}, ${data.fullName}, ${data.phone || null})
      RETURNING id, email, full_name, phone, created_at
    `

    const user = result[0] as User

    // Create profile with initial loyalty points
    await sql`
      INSERT INTO profiles (id, full_name, phone, loyalty_points, total_spent)
      VALUES (${user.id}, ${data.fullName}, ${data.phone || null}, 0, 0)
    `

    // Create session
    await createSession(user.id)

    return { user, error: null }
  } catch (error) {
    console.error('Sign up error:', error)
    return { user: null, error: 'Wystapil blad podczas rejestracji' }
  }
}

// Sign in user
export async function signIn(data: {
  email: string
  password: string
}): Promise<{ user: User | null; error: string | null }> {
  try {
    const result = await sql`
      SELECT id, email, password_hash, full_name, phone, created_at 
      FROM users 
      WHERE email = ${data.email.toLowerCase()}
    `

    const userWithPassword = result[0] as (User & { password_hash: string }) | undefined

    if (!userWithPassword) {
      return { user: null, error: 'Nieprawidlowy email lub haslo' }
    }

    const isValid = await verifyPassword(data.password, userWithPassword.password_hash)

    if (!isValid) {
      return { user: null, error: 'Nieprawidlowy email lub haslo' }
    }

    // Create session
    await createSession(userWithPassword.id)

    const { password_hash: _, ...user } = userWithPassword
    return { user, error: null }
  } catch (error) {
    console.error('Sign in error:', error)
    return { user: null, error: 'Wystapil blad podczas logowania' }
  }
}

// Sign out user
export async function signOut(): Promise<void> {
  await clearSession()
}
