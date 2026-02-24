'use client'

import React from "react"

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowLeft, UserPlus } from 'lucide-react'

export default function Page() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    repeatPassword: '',
    fullName: '',
    phone: '',
  })
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    if (formData.password !== formData.repeatPassword) {
      setError('Hasła nie są identyczne')
      setIsLoading(false)
      return
    }

    if (formData.password.length < 8) {
      setError('Hasło musi mieć minimum 8 znaków')
      setIsLoading(false)
      return
    }

    if (!/[A-Z]/.test(formData.password)) {
      setError('Hasło musi zawierać co najmniej jedną dużą literę')
      setIsLoading(false)
      return
    }

    if (!/[0-9]/.test(formData.password)) {
      setError('Hasło musi zawierać co najmniej jedną cyfrę')
      setIsLoading(false)
      return
    }

    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(formData.password)) {
      setError('Hasło musi zawierać co najmniej jeden znak specjalny (np. !@#$%)')
      setIsLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ||
            `${window.location.origin}/auth/callback?next=/strefa-klienta`,
          data: {
            full_name: formData.fullName,
            phone: formData.phone,
          },
        },
      })
      if (error) throw error
      router.push('/auth/rejestracja-sukces')
    } catch (error: unknown) {
      if (error instanceof Error) {
        if (error.message.includes('already registered')) {
          setError('Ten email jest już zarejestrowany')
        } else {
          setError(error.message)
        }
      } else {
        setError('Wystąpił błąd podczas rejestracji')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <div className="container mx-auto px-4 py-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Powrót do strony głównej
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Card className="border-0 shadow-xl">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <UserPlus className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Załóż konto</CardTitle>
              <CardDescription>
                Dołącz do programu lojalnościowego i zarządzaj swoimi zleceniami
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignUp}>
                <div className="flex flex-col gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="fullName">Imię i nazwisko</Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Jan Kowalski"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="h-11"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="jan.kowalski@email.pl"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="h-11"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Telefon</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+48 123 456 789"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="h-11"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password">Hasło</Label>
                    <Input
                      id="password"
                      type="password"
                      autoComplete="new-password"
                      inputMode="text"
                      required
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      className="h-11"
                    />
                    <p className="text-xs text-muted-foreground">
                      Min. 8 znaków, duża litera, cyfra i znak specjalny
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="repeat-password">Powtórz hasło</Label>
                    <Input
                      id="repeat-password"
                      type="password"
                      autoComplete="new-password"
                      inputMode="text"
                      required
                      value={formData.repeatPassword}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          repeatPassword: e.target.value,
                        })
                      }
                      className="h-11"
                    />
                  </div>
                  {error && (
                    <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                      <p className="text-sm text-destructive">{error}</p>
                    </div>
                  )}
                  <Button
                    type="submit"
                    className="w-full h-11 text-base mt-2"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Tworzenie konta...' : 'Załóż konto'}
                  </Button>
                </div>
                <div className="mt-6 text-center text-sm text-muted-foreground">
                  Masz już konto?{' '}
                  <Link
                    href="/auth/logowanie"
                    className="text-primary font-medium hover:underline"
                  >
                    Zaloguj się
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
