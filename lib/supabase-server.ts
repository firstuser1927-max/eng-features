import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

/**
 * Supabase server client for use in Server Components and Route Handlers.
 * This client manages the session via cookies.
 */
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll()s {
          return cookieStore.getAll()
        },
        set(name, value, options) {
          try {
            cookieStore.set(name, value, options)
          } catch {
            // The `set` method was called from a Server Component.
            // This can be ignored if you have a middleware handling cookie sets.
          }
        },
        remove(name, options) {
          try {
            cookieStore.set(name, value, options)
          } catch {
            // The `remove` method was called from a Server Component.
          }
        },
      },
    }
  )
}
