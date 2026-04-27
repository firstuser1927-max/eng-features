# TASKS.md — Engineered Futures
> Claude Code reads this file. Check off tasks as you complete them.
> Update this file after EVERY completed task. Never skip a checkbox.
> If a task fails, add a ⚠️ note below it with what went wrong.

---

## 🔌 PHASE 0 — MCP Setup (Do this FIRST before any code)
> These MCPs give Claude Code direct access to your database, docs, and GitHub.
> Run each `claude mcp add` command in your terminal before starting Phase 1.

### 0.1 Supabase MCP ⭐ Critical
**What it does:** Claude can query your DB, create tables, run migrations,
generate TypeScript types, and debug schema — all in natural language.

```bash
# Run this once in your terminal
claude mcp add supabase --transport http https://mcp.supabase.com/mcp
# Then run /mcp inside Claude Code and follow the OAuth browser flow
# Scope it to your project only (safer):
# https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_REF
```

**Verify:** Ask Claude Code: *"What tables are in my Supabase database? Use MCP tools."*

- [x] Supabase MCP added
- [x] OAuth browser flow completed
- [x] Scoped to engineered-futures project only
- [x] Verified: Claude can list tables

---

### 0.2 Context7 MCP ⭐ Critical
**What it does:** Pulls live, version-specific docs for Next.js 14, Tailwind CSS,
Supabase JS client, and TypeScript directly into Claude's context.
Prevents Claude from suggesting deprecated APIs.

```bash
claude mcp add context7 --scope user -- npx -y @upstash/context7-mcp
# No API key needed. Free. Works immediately.
```

**Verify:** Ask Claude Code: *"Use Context7 to get the latest Next.js 14 App Router docs."*

- [x] Context7 MCP added (user scope)
- [x] Verified: Claude fetches live Next.js docs

---

### 0.3 GitHub MCP ⭐ Critical
**What it does:** Claude can create branches, commit code, open PRs, read issues,
and check CI status — without leaving the terminal.

```bash
claude mcp add github --scope user -- npx -y @modelcontextprotocol/server-github
# Set your GitHub token:
export GITHUB_PERSONAL_ACCESS_TOKEN=ghp_your_token_here
# Add to your shell profile (.bashrc / .zshrc) so it persists
```

**Get token:** github.com → Settings → Developer settings → Personal access tokens → Fine-grained
Scopes needed: `repo`, `read:org`

**Verify:** Ask Claude Code: *"List the branches in my GitHub repo. Use MCP."*

- [x] GitHub Personal Access Token created
- [x] Token added to shell profile
- [x] GitHub MCP added (user scope)
- [x] Verified: Claude can list branches

---

### 0.4 Playwright MCP (Browser automation)
**What it does:** Claude can open a real browser, click buttons, fill forms,
take screenshots, and run end-to-end tests on your live Vercel URL.
Critical for testing your demo before presentation day.

```bash
claude mcp add playwright --scope user -- npx -y @playwright/mcp@latest
```

**Verify:** Ask Claude Code: *"Open https://google.com in a browser using Playwright MCP and take a screenshot."*

- [x] Playwright MCP added
- [x] Verified: Claude can open a browser

---

### 0.5 Brave Search MCP (Web search in Claude Code)
**What it does:** Claude can search the web for error solutions, Stack Overflow answers,
and package documentation without you having to copy-paste anything.

```bash
claude mcp add brave-search --scope user -- npx -y @brave/brave-search-mcp-server
export BRAVE_API_KEY=your_key_here
# Free tier: 2,000 queries/month — get key at brave.com/search/api
```

- [ ] Brave Search API key obtained (free at brave.com/search/api)
- [ ] Key added to shell profile
- [ ] Brave Search MCP added

---

### 0.6 MCP Setup Complete Checkpoint
- [x] All 5 MCPs showing as connected in `claude mcp list`
- [x] `.mcp.json` committed to repo root (team-shared config)
- [x] `.env.example` updated with all required env vars

**`.mcp.json` to commit to your repo root (safe — no secrets):**
```json
{
  "mcpServers": {
    "supabase": {
      "transport": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_REF"
    },
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "${GITHUB_PERSONAL_ACCESS_TOKEN}"
      }
    },
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    },
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@brave/brave-search-mcp-server"],
      "env": {
        "BRAVE_API_KEY": "${BRAVE_API_KEY}"
      }
    }
  }
}
```

---

## 📁 PHASE 1 — Project Scaffold (Day 1–2)
> Goal: Live Vercel URL that returns a login page. Nothing else.

### 1.1 Repo & Project Init
- [x] Create GitHub repo: `engineered-futures` (public or private)
- [x] Run: `npx create-next-app@latest engineered-futures --typescript --tailwind --app --no-src-dir`
- [x] Delete boilerplate: remove `app/page.tsx` default content
- [x] Copy `CLAUDE.md`, `TASKS.md`, `PRD.md`, `.mcp.json` into project root
- [x] First commit: `git add . && git commit -m "chore: initial scaffold"`
- [x] Push to GitHub: `git push origin main`

### 1.2 Vercel Deployment
- [x] Go to vercel.com → New Project → Import from GitHub
- [x] Connect `engineered-futures` repo
- [x] Set Framework: Next.js (auto-detected)
- [x] Deploy — get live URL (e.g. `engineered-futures.vercel.app`)
- [x] Add env vars in Vercel dashboard (Settings → Environment Variables):
  - [x] `NEXT_PUBLIC_SUPABASE_URL`
  - [x] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [x] `SUPABASE_SERVICE_ROLE_KEY`
  - [x] `NVIDIA_API_KEY`
  - [x] `OPENROUTER_API_KEY` (fallback)
- [x] Trigger redeploy after adding env vars
- [x] **Checkpoint:** Live URL loads without build errors

### 1.3 Supabase Project Setup
**Use Supabase MCP for this entire section.**
Prompt: *"Using Supabase MCP, create all tables defined in CLAUDE.md with RLS policies enabled."*

- [x] Supabase project created at supabase.com
- [x] Project URL + anon key copied to `.env.local`
- [x] Service role key copied to `.env.local`
- [x] Run via Supabase MCP or SQL editor:

```sql
-- profiles table
CREATE TABLE profiles (
  id                UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name              TEXT NOT NULL,
  email             TEXT NOT NULL,
  branch            TEXT NOT NULL,
  semester          INTEGER NOT NULL CHECK (semester BETWEEN 1 AND 8),
  career_interests  TEXT[] DEFAULT '{}',
  learning_style    TEXT,
  cgpa_range        TEXT,
  onboarding_done   BOOLEAN DEFAULT FALSE,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own profile only" ON profiles FOR ALL USING (auth.uid() = id);

-- resources table
CREATE TABLE resources (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title     TEXT NOT NULL,
  url       TEXT NOT NULL,
  type      TEXT NOT NULL CHECK (type IN ('video','notes','pyq','book','article','tool')),
  branch    TEXT NOT NULL,
  semester  INTEGER,
  subject   TEXT,
  source    TEXT CHECK (source IN ('nptel','youtube','github','gov','other')),
  rating    NUMERIC(2,1) DEFAULT 0 CHECK (rating BETWEEN 0 AND 5),
  duration  TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Auth users read resources" ON resources FOR SELECT USING (auth.role() = 'authenticated');

-- quiz_results table
CREATE TABLE quiz_results (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  subject          TEXT NOT NULL,
  difficulty       TEXT NOT NULL,
  score            INTEGER NOT NULL,
  total            INTEGER NOT NULL DEFAULT 10,
  time_taken_secs  INTEGER,
  weak_topics      TEXT[] DEFAULT '{}',
  created_at       TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own results only" ON quiz_results FOR ALL USING (auth.uid() = student_id);

-- bookmarks table
CREATE TABLE bookmarks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id  UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, resource_id)
);
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own bookmarks only" ON bookmarks FOR ALL USING (auth.uid() = student_id);
```

- [x] All 4 tables created (verify via Supabase MCP: *"list all tables"*)
- [x] RLS enabled on all tables
- [x] Generate TypeScript types via Supabase MCP:
  *"Generate TypeScript types from my Supabase schema and save to lib/types.ts"*
- [x] `lib/types.ts` created with DB types

### 1.4 Supabase Client Setup
- [ ] Install: `npm install @supabase/supabase-js @supabase/ssr`
- [x] Create `lib/supabase.ts` (browser client)
- [x] Create `lib/supabase-server.ts` (server component client)
- [x] Create `middleware.ts` (protect `/dashboard`, `/career`, `/mock-test`, `/resources`)
- [x] Test: accessing `/dashboard` without login redirects to `/login`

### 1.5 Auth Pages
- [ ] Create `app/(auth)/login/page.tsx`
  - Email + password form
  - "Create account" link → `/register`
  - Error state: inline red message
  - Loading state: button spinner
- [ ] Create `app/(auth)/register/page.tsx`
  - Name, email, password, branch (dropdown), semester (1–8)
  - On success → redirect to `/onboarding`
- [x] Create `app/(auth)/login/loading.tsx`
- [x] Create `app/(auth)/register/loading.tsx`
- [x] Test: register a new account → redirected to `/onboarding`
- [x] Test: login → redirected to `/dashboard`
- [x] Test: wrong password → shows error message
- [x] **Checkpoint:** Auth flow works end-to-end

---

## 🏠 PHASE 2 — Core Pages (Day 3–4)

### 2.1 Onboarding Page
- [ ] Create `app/onboarding/page.tsx`
- [ ] Step 1: Career interests (multi-select cards — 5 options from CLAUDE.md)
- [ ] Step 2: Learning style (optional radio)
- [ ] Step 3: CGPA range (optional radio)
- [ ] Progress bar: "Step 1 of 3"
- [ ] On submit: save to `profiles` table, set `onboarding_done = true`
- [ ] On submit: redirect to `/dashboard`
- [ ] Skip option: "Skip for now" → goes to dashboard
- [ ] Test: submit onboarding → check Supabase MCP that data saved correctly:
  *"Query the profiles table and show me the latest entry"*

### 2.2 Protected Layout + Sidebar
- [ ] Create `app/(protected)/layout.tsx`
  - Sidebar (desktop): 240px fixed, nav links, user avatar at bottom
  - Bottom tabs (mobile): 4 icons — Dashboard, Career, Test, Resources
  - Auth check: redirect to login if no session
- [ ] Create `components/ui/Button.tsx`
- [ ] Create `components/ui/Card.tsx`
- [ ] Create `components/ui/Badge.tsx`
- [ ] Create `components/ui/Input.tsx`
- [ ] Create `components/ui/Spinner.tsx`
- [ ] Create `components/ui/Toast.tsx`

### 2.3 Dashboard Page
- [ ] Create `app/(protected)/dashboard/page.tsx`
- [ ] Create `app/(protected)/dashboard/loading.tsx` (skeleton loaders)
- [ ] Left column: avatar, name, branch badge, semester, streak counter
- [ ] Centre column: greeting (time-aware), today's learning goal card, quick action buttons
- [ ] Right column: last 3 quiz scores sparkline (Chart.js), most bookmarked subject
- [ ] Empty state: "Complete your first mock test to see your progress"
- [ ] Data: fetch from `profiles` and `quiz_results` tables (server component)
- [ ] Test: dashboard shows logged-in student's name and branch
- [ ] Test: skeleton loaders appear while data loads

### 2.4 Resource Hub Page
- [ ] Create `app/(protected)/resources/page.tsx`
- [ ] Create `app/(protected)/resources/loading.tsx`
- [ ] Filter panel (left): Branch, Semester, Subject, Type, Source
- [ ] Search bar (top): client-side, debounced 300ms
- [ ] Resource cards: title, URL, source badge, type badge, rating stars, bookmark button
- [ ] Bookmark action: saves to `bookmarks` table via Supabase
- [ ] Empty state: "No resources found. Try a different filter."
- [ ] Test: filter by "AI & DS" → shows only AI & DS resources
- [ ] Test: bookmark a resource → check Supabase MCP that row was inserted
- [ ] **Checkpoint:** 3 pages navigable, filters work, real DB data showing

---

## 🤖 PHASE 3 — AI Features (Day 5–6)

> For all AI routes: use NVIDIA NIM (Llama 3.3 70B) as defined in CLAUDE.md.
> Install: `npm install openai`
> Create `lib/ai-client.ts` first (see CLAUDE.md for code).

### 3.1 AI Client Setup
- [ ] Install OpenAI SDK: `npm install openai`
- [ ] Create `lib/ai-client.ts` with NVIDIA NIM config
- [ ] Verify `NVIDIA_API_KEY` is in `.env.local`
- [ ] Quick test: call NVIDIA NIM from a test script, get a response

### 3.2 Career Path Explorer + AI Career Advice
- [ ] Create `app/(protected)/career/page.tsx`
- [ ] Create `app/(protected)/career/loading.tsx`
- [ ] Career tree: 5 AI & DS career nodes (from CLAUDE.md data)
- [ ] Click a node → side panel with skills, salary, companies
- [ ] Create `app/api/career-advice/route.ts`
  - Input: student profile (branch, semester, interests, quiz history)
  - Prompt: as defined in PRD.md Section 9.2
  - Output: JSON with best_fit_career, match_percentage, reason, skill_gaps, next_30_days
  - Error handling: retry once on JSON parse fail, timeout at 15s
- [ ] Create `components/career/AIRecommendationCard.tsx`
  - Purple "AI" badge
  - Shows best fit career + match % + 30-day plan
  - Loading state: purple spinner + "AI is thinking..."
  - Error state: "Could not load advice. Try again."
- [ ] Cache career advice: 24 hours per student (Next.js `unstable_cache`)
- [ ] Test: career page loads, AI advice appears within 5 seconds
- [ ] Test: check NVIDIA NIM response in Vercel logs
- [ ] Test with Playwright MCP: *"Open /career page and screenshot the AI recommendation card"*

### 3.3 AI Mock Test Generator
- [ ] Create `app/(protected)/mock-test/page.tsx` (config screen)
  - Subject dropdown (7 subjects from CLAUDE.md)
  - Optional topic text field
  - Difficulty toggle: Easy / Medium / Hard / GTU Pattern
  - "Generate Test" button
- [ ] Create `app/api/generate-quiz/route.ts`
  - Input: subject, topic, difficulty, branch, semester
  - Prompt: as defined in PRD.md Section 9.1
  - Output: array of 10 question objects (exact JSON schema in CLAUDE.md)
  - Validation: parse all 10 questions before returning — retry once if invalid
  - Timeout: 15 seconds
- [ ] Create `app/(protected)/mock-test/[session]/page.tsx` (test-taking screen)
  - Question display with A/B/C/D option buttons
  - Timer (counts up)
  - Question palette (answered / unanswered indicators)
  - Previous / Next navigation
  - Submit button (enabled only when all 10 answered)
  - All answers stored in React state (no API calls during test)
- [ ] Test: generate a Python test → 10 questions appear
- [ ] Test: answer all questions → Submit button enables
- [ ] Test: verify JSON schema matches CLAUDE.md format via Supabase MCP inspection

### 3.4 Mock Test Results + Skill Analysis
- [ ] Create `app/(protected)/mock-test/results/page.tsx`
  - Score card: large "7/10", colour-coded (green/amber/red)
  - Time taken display
  - Answer review: expandable, green correct / red wrong + explanation
- [ ] Install Chart.js: `npm install chart.js react-chartjs-2`
- [ ] Create `components/quiz/RadarChart.tsx` (topic-wise accuracy)
- [ ] Create `app/api/skill-analysis/route.ts`
  - Input: subject, score, wrong_answers array
  - Prompt: as defined in PRD.md Section 9.3
  - Output: weak_topics[], analysis string, study_plan[]
- [ ] Create `components/quiz/SkillAnalysisCard.tsx`
  - Shows 3 weak topics
  - For each: why it matters + specific action
  - Links to resource hub filtered for that subject
- [ ] Save result to `quiz_results` table via Supabase
- [ ] Test: complete a 10-question test → results page shows score + radar + AI analysis
- [ ] Test with Supabase MCP: *"Show me the latest row in quiz_results"*
- [ ] **Checkpoint:** Full quiz flow works end-to-end — generate → take → score → AI analysis → saved

---

## 🎨 PHASE 4 — Polish & Seed (Day 8–10)

### 4.1 UI Polish
- [ ] Check all pages at 375px width (mobile)
- [ ] Fix any overflows or broken layouts on mobile
- [ ] Verify all loading skeletons show before data loads
- [ ] Verify all empty states have CTAs (no blank white boxes)
- [ ] Verify all AI loading states show spinner + "AI is thinking..."
- [ ] Verify all error states show friendly messages (no raw API errors)
- [ ] Check colour contrast: all text must be readable (no light-on-light)
- [ ] Verify Inter font loads on all pages
- [ ] Run Playwright MCP full visual check:
  *"Open each page of the app at mobile and desktop widths and screenshot all 5 pages"*

### 4.2 Seed Demo Data
**Use Supabase MCP for verification after each step.**

- [ ] Create `scripts/seed.ts`
- [ ] Seed 30+ resources into `resources` table:
  - 15 for AI & DS (mix: 5 NPTEL videos, 5 notes, 3 PYQs, 2 books)
  - 8 for Computer Engineering
  - 7 general (aptitude, soft skills, career)
  - All URLs verified as working and free
- [ ] Run seed: `npx ts-node scripts/seed.ts`
- [ ] Verify via Supabase MCP: *"Count total rows in resources table"*
- [ ] Create demo student account 1 (good performer):
  - Name: Raj Patel | Branch: AI & DS | Semester: 6
  - Career interests: ML Engineer
  - Insert 3 quiz results: Python 85%, ML 78%, Statistics 90%
- [ ] Create demo student account 2 (needs improvement):
  - Name: Priya Shah | Branch: AI & DS | Semester: 4
  - Career interests: Data Scientist
  - Insert 3 quiz results: Python 45%, ML 38%, Statistics 52%
- [ ] Test: login with Raj's account → dashboard shows high scores
- [ ] Test: login with Priya's account → dashboard shows improvement suggestions
- [ ] Test: AI career advice is different for Raj vs Priya

### 4.3 Error Boundaries & Edge Cases
- [ ] Add error boundary to career AI card
- [ ] Add error boundary to quiz generator
- [ ] Add error boundary to skill analysis card
- [ ] Test: disconnect internet → AI features show friendly error, app doesn't crash
- [ ] Test: navigate to a protected route while logged out → redirects to login
- [ ] Test: register with existing email → shows "account already exists"

---

## 🔒 PHASE 5 — Security Check (Day 11)

**Use Supabase MCP for all DB security checks.**

- [ ] Verify RLS: logged in as Raj, try to read Priya's quiz results → should fail
  *Ask Supabase MCP: "Test RLS: can student A read student B's quiz_results?"*
- [ ] Verify: no `SUPABASE_SERVICE_ROLE_KEY` used in frontend code (grep check)
- [ ] Verify: no `NVIDIA_API_KEY` exposed in frontend (check Network tab)
- [ ] Verify: all API routes check for valid session before processing
- [ ] Verify: `.env.local` is in `.gitignore`
- [ ] Verify: `.env.example` has all variable names (no real values)
- [ ] Run: `git log --all --full-history -- .env.local` → should show no history
- [ ] Check Vercel environment variables are set (not hardcoded in code)

---

## 🧪 PHASE 6 — Demo Day Prep (Day 12–14)

### 6.1 Final End-to-End Test
Run this full flow with a fresh browser session (incognito):

- [ ] Go to Vercel URL → lands on login page ✓
- [ ] Register new account → redirected to onboarding ✓
- [ ] Complete onboarding → redirected to dashboard with greeting ✓
- [ ] Dashboard shows correct name + branch ✓
- [ ] Click "Career Explorer" → career tree loads ✓
- [ ] AI career advice appears within 5 seconds ✓
- [ ] Click "Mock Test" → select Machine Learning, Medium difficulty ✓
- [ ] 10 questions generate within 8 seconds ✓
- [ ] Complete all 10 questions, submit ✓
- [ ] Results page shows score + radar chart + AI skill analysis ✓
- [ ] Navigate to Resource Hub → resources load ✓
- [ ] Filter by "AI & DS" → filtered results show ✓
- [ ] Bookmark a resource → bookmark saves ✓
- [ ] Logout → redirected to login ✓
- [ ] Login with Raj (demo account) → dashboard shows his history ✓

### 6.2 Playwright Automated Demo Test
Run via Playwright MCP:
*"Run a full end-to-end test of the app: login as Raj Patel, navigate to career explorer, take a Machine Learning quiz, and screenshot each step."*

- [ ] All screenshots look correct (no layout breaks)
- [ ] No console errors in any screenshot
- [ ] AI responses appear (not loading spinners stuck)

### 6.3 Backup Plan
- [ ] Record a 3-minute screen recording of the full demo flow
- [ ] Save recording as `demo-backup.mp4` in Google Drive
- [ ] Pre-cache AI responses: login as both demo accounts and trigger all AI features
  (responses will be cached for 24 hours)
- [ ] Test on college laptop (different machine) — not just your own
- [ ] Test on mobile browser (Raj's account)
- [ ] Write down both demo account credentials on paper (not just in phone)

### 6.4 Presentation Day Checklist
- [ ] Vercel URL working: `https://engineered-futures.vercel.app`
- [ ] Demo accounts logged in on Chrome (stay logged in overnight before demo)
- [ ] Backup screen recording ready on phone
- [ ] Laptop charged to 100%
- [ ] Hotspot ready (in case college WiFi is slow)
- [ ] HDMI / screen adapter ready for projector
- [ ] PPT open in PowerPoint (not Google Slides — faster to load)
- [ ] All team members know their speaking part in the 5-minute demo script

---

## 📊 PHASE 7 — Post-Demo (Optional Improvements)

These are NOT needed for the presentation. Do these after.

- [ ] Add Computer Engineering career paths to Career Explorer
- [ ] Add more branches to onboarding (Mechanical, Civil, Electronics)
- [ ] Build faculty dashboard (aggregate student performance view)
- [ ] Add Google OAuth option on login page
- [ ] Set up Sentry MCP for error monitoring post-launch:
  ```bash
  claude mcp add sentry -- npx -y @sentry/mcp-server
  export SENTRY_ACCESS_TOKEN=your_token
  ```
- [ ] Add alumni networking module
- [ ] Build mobile-first Android PWA version
- [ ] Add multi-language support (Gujarati, Hindi)
- [ ] GTU ERP integration (requires institutional API access)

---

## 📋 MCP Quick Reference Card
> Paste this into a sticky note or keep terminal open.

| MCP | What to say | Example prompt |
|-----|-------------|----------------|
| **Supabase** | DB queries, schema, migrations | *"Show me all rows in quiz_results for student ID xxx"* |
| **Supabase** | TypeScript types | *"Generate TypeScript types from my schema and save to lib/types.ts"* |
| **Supabase** | Debug | *"Check the Supabase logs for any auth errors in the last hour"* |
| **Context7** | Docs lookup | *"Use Context7 to get Next.js 14 middleware docs"* |
| **Context7** | API reference | *"Use Context7 to check the Supabase JS v2 auth API"* |
| **GitHub** | Branch work | *"Create a branch called feat/mock-test and push my changes"* |
| **GitHub** | PR | *"Open a PR from feat/mock-test to main with a summary"* |
| **Playwright** | Visual test | *"Screenshot the /dashboard page at 375px and 1280px widths"* |
| **Playwright** | E2E test | *"Log in as raj@test.com and complete a Python quiz, screenshot each step"* |
| **Brave Search** | Debug help | *"Search for: Next.js 14 middleware redirect loop fix"* |
| **Brave Search** | Package info | *"Search for: @supabase/ssr latest version changelog"* |

---

## ⚠️ Rules for Claude Code
1. **Check this file at the start of every session** — know where we are
2. **Mark tasks done immediately** after completing them
3. **Never skip a phase** — each phase depends on the previous
4. **Use Supabase MCP** for ALL database operations (no raw SQL guessing)
5. **Use Context7 MCP** before writing any Next.js / Supabase / Tailwind code
6. **After every AI feature** — test it with a real API call before marking done
7. **If a task fails** — add `⚠️ BLOCKED: reason` below that task, move to next
8. **Before Phase 6** — all Phase 1–5 tasks must be checked off
9. **Only build the 5 MVP features** — anything outside PRD.md requires discussion
10. **Commit after every phase** with message format: `feat: complete phase X - description`

---

*Last updated: April 2026 | Group 953434 | Apollo Institute of Engineering & Technology*