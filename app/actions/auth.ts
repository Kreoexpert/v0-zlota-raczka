'use server'

import { signIn, signUp, signOut } from '@/lib/auth'
import { redirect } from 'next/navigation'

export async function loginAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await signIn({ email, password })

  if (error) {
    return { error }
  }

  redirect('/strefa-klienta')
}

export async function registerAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('fullName') as string
  const phone = formData.get('phone') as string | undefined

  const { error } = await signUp({ email, password, fullName, phone })

  if (error) {
    return { error }
  }

  redirect('/strefa-klienta')
}

export async function logoutAction() {
  await signOut()
  redirect('/')
}
