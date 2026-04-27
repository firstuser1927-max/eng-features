# Engineered Futures - AI Career Guidance Platform

AI-powered web platform for engineering students in Tier-2/Tier-3 colleges in India (especially GTU-affiliated colleges in Gujarat).

## Features (MVP)

1. **Onboarding** - Student fills name, branch, semester, career interests
2. **Dashboard** - Shows today's goal, progress ring, quick access cards
3. **Career Path Explorer** - AI-powered career recommendations for their branch
4. **Mock Test Engine** - Claude generates MCQs, student attempts, sees score + analysis
5. **Resource Hub** - Filterable library of free learning resources

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database + Auth**: Supabase (free tier)
- **AI**: Anthropic Claude API (`claude-haiku-3-5-20251001`)
- **Deployment**: Vercel

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variables

Create `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
ANTHROPIC_API_KEY=your_anthropic_api_key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
engineered-futures/
├── app/
│   ├── (auth)/          # Login, Register
│   ├── (protected)/     # Dashboard, Career, Mock Test, Resources
│   ├── onboarding/      # Student onboarding flow
│   └── api/             # AI API routes
├── components/
│   ├── ui/              # Reusable: Button, Card, Badge, Input
│   ├── dashboard/       # Dashboard widgets
│   └── navigation/      # Sidebar, MobileNav
├── lib/
│   ├── supabase.ts      # Database client
│   ├── anthropic.ts     # Claude API client
│   └── types.ts         # TypeScript interfaces
└── CLAUDE.md            # Project documentation
```

## Database Schema

See `CLAUDE.md` for the complete database schema (profiles, resources, quiz_results tables).

## Environment Variables Required

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key (server-side)
- `ANTHROPIC_API_KEY` - Your Anthropic API key

## License

MIT
