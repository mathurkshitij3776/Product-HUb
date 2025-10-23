// In a real Next.js app, this file would be located at /lib/actions/auth.ts
// These are Server Actions that can be called from client or server components.
'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '../supabase/server'
import { type Provider } from '@supabase/supabase-js'

export async function signInWithOAuth(provider: Provider) {
  const supabase = createClient()
  const origin = process.env.NEXT_PUBLIC_APP_URL!
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${origin}/auth/callback`,
    },
  })

  if (error) {
    console.error('OAuth Error:', error)
    return redirect('/login?message=Could not authenticate with provider')
  }
  
  // The user is redirected to the provider's login page.
  // After successful authentication, they are redirected back to the `redirectTo` URL.
  return redirect(data.url)
}


export async function signIn(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const supabase = createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return redirect('/login?message=Could not authenticate user')
  }

  revalidatePath('/', 'layout')
  return redirect('/')
}

export async function signUp(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const supabase = createClient()
  const origin = process.env.NEXT_PUBLIC_APP_URL!

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // In a real app, you might want to get more user data
      // and add it to emailRedirectTo or user_metadata.
      emailRedirectTo: `${origin}/auth/callback`,
    },
  })

  if (error) {
    return redirect('/login?message=Could not authenticate user')
  }

  // A confirmation email is sent. You might want to show a message for this.
  return redirect('/login?message=Check email to continue sign in process')
}

export async function signOut() {
  const supabase = createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  return redirect('/')
}