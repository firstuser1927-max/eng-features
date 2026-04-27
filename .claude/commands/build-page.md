# /build-page command
# Usage: /build-page dashboard
# Builds a complete Next.js page with layout, loading state, and error handling

Build the **$ARGUMENTS** page for Engineered Futures.

Follow these rules:
- Use App Router (app/ directory)
- Use TypeScript
- Use Tailwind CSS only
- Add a loading.tsx file alongside the page
- Add an error.tsx file alongside the page
- Fetch data from Supabase server-side where possible
- Match the design system defined in CLAUDE.md exactly
- Make it mobile responsive (works at 375px width)
- After building, tell me which Vercel URL path to test it on
