# Engineered Futures — Project Brain for Claude Code

## What This Project Is
An AI-powered web platform for engineering students in Tier-2/Tier-3 colleges
in India (especially GTU-affiliated colleges in Gujarat). The platform solves
the problem that 80% of engineering graduates are not job-ready because they
lack personalized career guidance, quality resources, and structured learning plans.

This is an MVP being built for a college Design Engineering presentation.
It must look professional, work end-to-end, and be live on Vercel.

---

## The 5 Core Features (build ONLY these for MVP)
1. **Onboarding** — Student fills name, branch, semester, career interests
2. **Dashboard** — Shows today's goal, progress ring, quick access cards
3. **Career Path Explorer** — AI-powered career recommendations for their branch
4. **Mock Test Engine** — Claude generates MCQs, student attempts, sees score + analysis
5. **Resource Hub** — Filterable library of free learning resources

Do NOT build anything outside these 5 features unless explicitly asked.

---

## Tech Stack (strict — do not change without asking)
- **Framework**: Next.js 14 (App Router, not Pages Router)
- **Styling**: Tailwind CSS only (no other CSS frameworks)
- **Database + Auth**: Supabase (free tier)
- **AI**: Anthropic Claude API (claude-haiku-3-5-20251001 for cost efficiency)
- **Charts**: Chart.js (for performance analytics)
- **Deployment**: Vercel (auto-deploy from GitHub main branch)
- **Language**: TypeScript throughout

---

## Project Structure
```
engineered-futures/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (protected)/
│   │   ├── dashboard/page.tsx
│   │   ├── career/page.tsx
│   │   ├── mock-test/page.tsx
│   │   └── resources/page.tsx
│   ├── onboarding/page.tsx
│   ├── api/
│   │   ├── career-advice/route.ts
│   │   ├── generate-quiz/route.ts
│   │   └── skill-analysis/route.ts
│   ├── layout.tsx
│   └── page.tsx  (landing page → redirects to login)
├── components/
│   ├── ui/           (reusable: Button, Card, Badge, Input)
│   ├── dashboard/    (DashboardHeader, ProgressRing, QuickCard)
│   ├── career/       (CareerTree, CareerNode, SkillList)
│   ├── quiz/         (QuizCard, ResultCard, RadarChart)
│   └── resources/    (ResourceCard, FilterPanel, SearchBar)
├── lib/
│   ├── supabase.ts   (client + server Supabase instances)
│   ├── anthropic.ts  (Anthropic client setup)
│   └── types.ts      (all TypeScript interfaces)
├── CLAUDE.md         (this file)
└── .env.local        (never commit this)
```

---

## Database Schema (Supabase)

### Table: profiles
```sql
id          uuid references auth.users primary key
name        text not null
email       text not null
branch      text not null
semester    integer not null (1-8)
career_interests  text[]  (array of strings)
created_at  timestamp default now()
```

### Table: resources
```sql
id          uuid primary key default gen_random_uuid()
title       text not null
url         text not null
type        text not null  ('video' | 'notes' | 'pyq' | 'book')
branch      text not null
semester    integer
subject     text
source      text  ('nptel' | 'youtube' | 'github' | 'other')
rating      numeric default 0
created_at  timestamp default now()
```

### Table: quiz_results
```sql
id          uuid primary key default gen_random_uuid()
student_id  uuid references profiles(id)
subject     text not null
score       integer not null
total       integer not null
weak_topics text[]
created_at  timestamp default now()
```

---

## Environment Variables needed in .env.local
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
ANTHROPIC_API_KEY=your_anthropic_api_key
```

---

## Design System (follow strictly)

### Colors
- Primary blue: #1E40AF (buttons, headings, active states)
- Accent purple: #7C3AED (AI-powered features badge)
- Success green: #059669 (scores, completed)
- Warning amber: #D97706 (medium priority)
- Danger red: #DC2626 (weak topics, failing)
- Background: #F8FAFC (page bg), #FFFFFF (cards)
- Text: #1E293B (primary), #64748B (secondary)

### Component Style Rules
- All cards: white bg, rounded-xl, shadow-sm, p-6
- All primary buttons: bg-blue-700 text-white rounded-lg px-4 py-2 hover:bg-blue-800
- All AI-feature badges: bg-purple-100 text-purple-700 text-xs rounded-full px-2 py-0.5
- Page max width: max-w-6xl mx-auto px-4
- Sidebar width: 240px fixed on desktop, bottom nav on mobile
- Font: Inter (from Google Fonts)

---

## Key User Flows

### Flow 1: New Student
Register → Onboarding form → Dashboard (with AI career summary auto-generated)

### Flow 2: Take a Mock Test
Dashboard → Mock Test → Select subject → 10 AI-generated MCQs → Submit →
Score page with radar chart → Weak topic suggestions (AI) → Resource recommendations

### Flow 3: Explore Career
Dashboard → Career Path Explorer → Click career node →
See required skills + % match with student profile + recommended resources

---

## Claude API Usage Rules
- Model: claude-haiku-3-5-20251001 (fast + cheap for demo)
- Max tokens: 1000 per call
- Always handle API errors gracefully (show friendly error message, never crash)
- Every AI response must stream if possible (use Vercel AI SDK streaming)
- Career advice prompt: see /app/api/career-advice/route.ts
- Quiz generation: must return valid JSON (array of question objects)
- Skill analysis: returns 3 weak topics with specific resource recommendations

### Quiz Question JSON format (Claude must return this exactly)
```json
[
  {
    "id": 1,
    "question": "What is...",
    "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
    "correct": "A",
    "explanation": "Because..."
  }
]
```

---

## Branch + Career Data (hardcoded for MVP)

### AI & Data Science careers (our demo branch)
```
Data Scientist      → Skills: Python, ML, Statistics, SQL
ML Engineer         → Skills: PyTorch, MLOps, Python, Docker
NLP Engineer        → Skills: Transformers, Python, NLP, BERT
Data Analyst        → Skills: SQL, Excel, Tableau, Python
AI Product Manager  → Skills: Product thinking, ML basics, Agile
```

### Other branches (simplified)
- Computer Engineering → Software Dev, DevOps, Cybersecurity
- Electronics & Comm  → VLSI, Embedded, Signal Processing
- Mechanical          → CAD, Simulation, Manufacturing
- Civil               → Structural, GIS, Project Management

---

## Seed Data for Demo (run before presentation)

Create these 2 demo student accounts in Supabase:

**Student 1 (good performer)**
- Name: Raj Patel | Branch: AI & DS | Semester: 6
- Career interest: ML Engineer
- Quiz scores: Python 85%, ML 78%, Statistics 90%

**Student 2 (needs improvement)**
- Name: Priya Shah | Branch: AI & DS | Semester: 4
- Career interest: Data Scientist
- Quiz scores: Python 45%, ML 38%, Statistics 52%

---

## Rules Claude Code Must Follow
1. Never use Pages Router — always App Router only
2. Never hardcode API keys — always use environment variables
3. Never build outside the 5 MVP features unless asked
4. Always add loading states to AI calls (spinner + "AI is thinking...")
5. Always add error boundaries around AI feature components
6. Mobile responsive is required (test at 375px width)
7. Every page must work without JavaScript as a fallback (SSR)
8. Use TypeScript strictly — no `any` types allowed
9. Comment every API route with what it does and what it returns
10. After every feature is built, remind me to test it on the live Vercel URL

---

## What to Say When Stuck
If I ask you to build something that is outside the 5 MVP features or 
conflicts with the tech stack, say: "This is outside our MVP scope. 
Should we add it after the presentation?"

---

## Demo Day Checklist (Day 14)
- [ ] Login with demo student accounts works
- [ ] Onboarding form saves to Supabase
- [ ] Dashboard shows real data from DB
- [ ] Career advice AI response appears in < 5 seconds
- [ ] Mock test generates 10 questions (Claude API)
- [ ] Score + radar chart shows after quiz
- [ ] Resource hub shows filtered results
- [ ] Vercel URL is live and shareable
- [ ] Backup screen recording exists in case of internet failure
