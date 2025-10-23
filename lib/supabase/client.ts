// In a real Next.js app, this file would be located at /lib/supabase/client.ts
// It's used to create a Supabase client for browser environments.

import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  // The client needs NEXT_PUBLIC_ prefixed variables to be exposed to the browser.
  // These are stored in your .env.local file.
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
