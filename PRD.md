# PRD — Engineered Futures
**Product Requirements Document**
Version 1.0 | April 2026 | AI & Data Science, Sem 6 | Group ID: 953434

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Goals & Success Metrics](#3-goals--success-metrics)
4. [Users & Personas](#4-users--personas)
5. [Scope — MVP vs Future](#5-scope--mvp-vs-future)
6. [Feature Specifications](#6-feature-specifications)
   - 6.1 Authentication & Onboarding
   - 6.2 Student Dashboard
   - 6.3 Career Path Explorer
   - 6.4 AI Mock Test Engine
   - 6.5 Resource Hub
   - 6.6 Skill Gap Analyzer
7. [Technical Architecture](#7-technical-architecture)
8. [Database Schema](#8-database-schema)
9. [API Specifications](#9-api-specifications)
10. [UI/UX Requirements](#10-uiux-requirements)
11. [AI Model Strategy](#11-ai-model-strategy)
12. [Non-Functional Requirements](#12-non-functional-requirements)
13. [Risks & Mitigations](#13-risks--mitigations)
14. [Timeline & Milestones](#14-timeline--milestones)
15. [Open Questions](#15-open-questions)

---

## 1. Executive Summary

**Engineered Futures** is an AI-powered web platform for engineering students
in Tier-2 and Tier-3 colleges across India. It provides personalized career
roadmaps, branch-specific learning resources, AI-generated mock tests, and
skill gap analysis — all in one place, for free.

The platform targets the core problem that approximately 80% of engineering
graduates from Tier-2/Tier-3 institutions are not job-ready at graduation,
primarily due to lack of structured guidance, poor access to quality resources,
and zero personalization in their academic journey.

**This PRD covers the MVP** — a working prototype to be built in 14 days and
demonstrated at a college Design Engineering (GTU) presentation.

| Attribute        | Value                                      |
|------------------|--------------------------------------------|
| Product Name     | Engineered Futures                         |
| Type             | Web Application (MVP)                      |
| Target Users     | Engineering students, Tier-2/Tier-3 India  |
| Primary Branch   | AI & Data Science (demo scope)             |
| Build Duration   | 14 days                                    |
| Tech Stack       | Next.js 14, Supabase, NVIDIA NIM API       |
| Deployment       | Vercel (free tier)                         |
| Team Size        | 6 members                                  |

---

## 2. Problem Statement

### 2.1 The Core Problem

India produces approximately 1.5 million engineering graduates every year.
NASSCOM reports that nearly 80% are not industry-ready at graduation. This gap
is significantly worse at Tier-2/Tier-3 colleges, where students face:

- **No personalized guidance**: Career counseling is rare, generic, and
  one-time. No system adapts to individual student profiles.
- **Fragmented resources**: Students rely on WhatsApp forwards, random YouTube
  videos, and Telegram groups — no curated, verified, or syllabus-aligned
  content.
- **Zero skill gap awareness**: Students don't know what they're missing until
  placement season — too late to fix.
- **Information overload**: Hundreds of platforms exist (NPTEL, Coursera,
  CollegeDunia) but none are integrated, personalized, or free end-to-end.
- **Branch blindness**: Most students don't know what jobs their branch leads to,
  what skills those jobs require, or what companies hire from their college.

### 2.2 Evidence

A baseline survey conducted by the team across 45 students in 3 Tier-2 colleges
in Ahmedabad revealed:

| Finding                                                           | %   |
|-------------------------------------------------------------------|-----|
| Don't know which skills their target companies require            | 72% |
| Rely primarily on YouTube/WhatsApp for exam preparation           | 67% |
| Want a single platform for academic + career guidance             | 81% |
| Have never accessed NPTEL or structured online learning           | 77% |
| Feel anxious about placement readiness in their current semester  | 69% |

### 2.3 Why Existing Solutions Fail

| Platform      | What it does                  | What it misses                             |
|---------------|-------------------------------|--------------------------------------------|
| CollegeDunia  | College discovery             | No post-admission guidance, no AI          |
| NPTEL         | Video lectures                | Not personalized, no career mapping        |
| Coursera      | Professional courses          | Paywalled, not GTU-syllabus aligned        |
| Internshala   | Internship listings           | No skill building, no gap diagnosis        |
| ChatGPT       | General Q&A                   | No student data, no structured roadmap     |
| LinkedIn      | Networking                    | Not academic, no branch-specific guidance  |

**Gap**: No platform combines AI personalization + free access + GTU alignment
+ career guidance + skill gap analysis in one place.

---

## 3. Goals & Success Metrics

### 3.1 MVP Goals (14-day build)

| Goal                                              | Definition of Done                              |
|---------------------------------------------------|-------------------------------------------------|
| Working authentication system                     | Student can register, login, and stay logged in |
| Personalized onboarding                           | Profile data saved to Supabase after form       |
| AI career advice generation                       | NVIDIA NIM returns career summary in < 5s       |
| AI mock test generation                           | 10 MCQs generated per subject request           |
| Resource hub with filter                          | 20+ resources filterable by branch/subject      |
| Skill gap analyzer                                | Score-based weak topic identification by AI     |
| Live deployment                                   | Vercel URL accessible from any device           |

### 3.2 Demo Day Success Criteria

- [ ] Login with demo accounts works without errors
- [ ] AI career advice appears in under 5 seconds
- [ ] Mock test generates and scores correctly
- [ ] Radar chart renders after quiz submission
- [ ] Resource filter returns correct results
- [ ] App works on both laptop and mobile browser
- [ ] No crashes during a 5-minute live demo

### 3.3 Post-MVP Metrics (future, not MVP scope)

| Metric                        | Target (3 months post-launch) |
|-------------------------------|-------------------------------|
| Registered students           | 500+                          |
| Daily active users            | 100+                          |
| Avg mock tests per user/month | 4+                            |
| Resource bookmarks per user   | 10+                           |
| NPS score                     | > 40                          |

---

## 4. Users & Personas

### 4.1 Primary Persona — The Lost Student

**Name**: Arjun Patel
**Year**: 3rd year, AI & DS, Tier-2 college in Gujarat
**Pain**: "I know I need to prepare for placements but I don't know where to
start. I watch YouTube but nothing is structured."
**Goal**: Get a clear roadmap of what to study and what job to target
**Device**: Android phone (primary), college laptop (secondary)
**Behaviour**: Checks phone 40+ times/day, uses WhatsApp heavily, has tried
3+ platforms but abandoned all within a week
**How Engineered Futures helps**: Onboarding generates a personalized career
path → daily dashboard shows exactly what to do today → mock test measures
progress → resource hub gives the right material

### 4.2 Secondary Persona — The Anxious Final Year

**Name**: Sneha Mehta
**Year**: 4th year, AI & DS, 2 months before placement drive
**Pain**: "I've had 2 rejections. I don't know what I'm doing wrong."
**Goal**: Identify skill gaps before the next placement round
**Device**: Laptop (primary)
**Behaviour**: High urgency, needs actionable feedback fast, responds well
to specific data ("you scored 38% in ML — here's what to fix")
**How Engineered Futures helps**: Skill gap analyzer pinpoints exact weak
areas → AI gives specific study plan → resource hub links directly to
remediation material

### 4.3 Tertiary Persona — The Faculty Coordinator

**Name**: Prof. Priyanka Shah
**Role**: Placement coordinator, AI & DS department
**Pain**: "I can't track 60 students' readiness manually. I only find out
who's struggling after they fail an interview."
**Goal**: Monitor student progress at scale, intervene early
**How Engineered Futures helps (post-MVP)**: Admin dashboard with aggregate
performance data, at-risk student alerts

> **MVP Note**: Faculty persona is NOT in scope for the 14-day build.
> The platform serves students only in v1.

---

## 5. Scope — MVP vs Future

### 5.1 In Scope (Build in 14 days)

| Feature                    | Priority | Notes                                    |
|----------------------------|----------|------------------------------------------|
| Email/password auth        | P0       | Via Supabase Auth                        |
| Student onboarding form    | P0       | Branch, semester, interests              |
| Student dashboard          | P0       | Today's task, progress, quick nav        |
| Career Path Explorer       | P0       | AI & DS branch only (demo scope)         |
| AI career advice           | P0       | NVIDIA NIM, Llama 3.3 70B               |
| Mock test engine           | P0       | AI-generated MCQs, 10 per session        |
| Score page + radar chart   | P0       | Chart.js, topic-wise breakdown           |
| Skill gap analysis (AI)    | P0       | Post-quiz, weak topic identification     |
| Resource hub               | P0       | 20+ seeded resources, filter by branch   |
| Vercel deployment          | P0       | Live URL, auto-deploy from GitHub        |
| Mobile responsive UI       | P0       | Works at 375px width minimum             |

### 5.2 Out of Scope for MVP (Future versions)

| Feature                         | Why deferred                             |
|---------------------------------|------------------------------------------|
| Faculty/admin dashboard         | Needs more backend complexity            |
| Alumni networking module        | Requires user-generated content system  |
| Virtual labs                    | High build effort, low demo impact       |
| Multi-branch support            | Can extend after demo with same codebase |
| Push notifications              | Not needed for 14-day demo               |
| Social features (peer groups)   | Needs moderation, too risky for MVP      |
| Mobile app (Android/iOS)        | Web-first MVP, app later                 |
| Payment / premium tier          | Free for MVP, monetization is post-v1   |
| GTU ERP integration             | Requires institutional API access       |
| AI question paper generator     | Complex, deferrable                      |

---

## 6. Feature Specifications

---

### 6.1 Authentication & Onboarding

#### 6.1.1 Registration

**What it does**: Creates a new student account with email + password.

**User flow**:
1. User lands on `/` → redirected to `/login`
2. Clicks "Create account" → goes to `/register`
3. Fills: Full name, Email, Password (min 8 chars), Branch (dropdown),
   Semester (1–8)
4. Submits → Supabase creates auth user → profile row inserted
5. Redirected to `/onboarding`

**Validation rules**:
- Email: must be valid format, not already registered
- Password: minimum 8 characters
- Branch: must be selected from predefined list
- Semester: must be 1–8

**Error states**:
- Email already exists → "An account with this email already exists"
- Weak password → "Password must be at least 8 characters"
- Network error → "Something went wrong. Please try again."

#### 6.1.2 Login

**What it does**: Authenticates returning student.

**User flow**:
1. User enters email + password
2. Supabase validates credentials
3. On success → redirect to `/dashboard`
4. On failure → inline error message, stay on login page

**Session handling**: Supabase handles JWT tokens. Session persists for 7 days.
Protected routes check session server-side via middleware.

#### 6.1.3 Onboarding Form

**What it does**: Collects career interests to power AI personalization.
Runs once after first registration.

**Fields**:
- Career interests (multi-select cards): Data Scientist, ML Engineer,
  NLP Engineer, Data Analyst, AI Product Manager, Research, Other
- Learning style (optional): Videos, Notes, Practice problems, Mixed
- Current CGPA range (optional): < 6.0, 6.0–7.5, 7.5–9.0, > 9.0

**Behaviour after submit**:
- Data saved to `profiles` table
- AI career advice API called immediately in background
- User redirected to `/dashboard` with "Your roadmap is ready!" toast

**Skip option**: User can skip onboarding — redirect to dashboard with
default empty state shown.

---

### 6.2 Student Dashboard

**Route**: `/dashboard`
**Auth**: Required (redirect to login if not authenticated)

**Purpose**: Central hub showing today's learning goal, progress, and quick
access to all 4 core features.

#### Layout (desktop — 3-column grid)

**Left column — Profile + progress**:
- Avatar (initials-based, auto-generated)
- Student name + branch + semester badge
- "Days active" streak counter
- Semester progress ring (% of learning plan completed — calculated from
  quiz scores and bookmarks)

**Centre column — Today's focus**:
- "Good morning, [Name]!" greeting (time-aware)
- Today's learning goal card: one specific task generated from career path
  (e.g., "Practice 10 Python MCQs | Est. 20 min")
- Last mock test score (if any): subject + score + date
- Quick action buttons: "Take a test", "Browse resources", "Explore careers"

**Right column — Stats**:
- Last 5 quiz scores: sparkline chart (Chart.js)
- Most bookmarked subject
- "Skill strength" bar: top 3 subjects from quiz history

#### Empty state (new user)
- "Welcome! Complete your first mock test to see your progress."
- Big CTA button: "Take your first test →"

#### Loading state
- Skeleton loaders for all cards (gray animated placeholders)
- No content flash — SSR where possible

---

### 6.3 Career Path Explorer

**Route**: `/career`
**Auth**: Required

**Purpose**: Lets students explore career paths for their branch, understand
required skills, and get AI-powered "best fit" recommendation.

#### 6.3.1 Career Tree View

A visual tree showing the student's branch expanding into career domains.

**For AI & DS branch (MVP scope)**:

```
AI & Data Science
├── Data Scientist
│   ├── Skills: Python, ML, Statistics, SQL, Tableau
│   ├── Salary: ₹6–18 LPA (entry level)
│   └── Top companies: Flipkart, Jio, TCS, Infosys Analytics
├── ML Engineer
│   ├── Skills: PyTorch, MLOps, Python, Docker, AWS
│   ├── Salary: ₹8–20 LPA (entry level)
│   └── Top companies: Google, Microsoft, Startups
├── NLP Engineer
│   ├── Skills: Transformers, BERT, Python, HuggingFace
│   ├── Salary: ₹7–15 LPA (entry level)
│   └── Top companies: Sarvam AI, Krutrim, OpenAI India
├── Data Analyst
│   ├── Skills: SQL, Excel, Power BI, Python basics
│   ├── Salary: ₹4–10 LPA (entry level)
│   └── Top companies: Deloitte, KPMG, Amazon
└── AI Product Manager
    ├── Skills: Product thinking, ML basics, Agile, Communication
    ├── Salary: ₹8–22 LPA (entry level)
    └── Top companies: Razorpay, Zepto, Meesho
```

**Interaction**: Clicking any career node expands a side panel showing:
- Full skill list with "You have / You need" split (based on quiz scores)
- Skill match percentage (calculated from quiz history)
- "Build roadmap for this career" CTA button

#### 6.3.2 AI Career Recommendation

**Trigger**: On page load, if user has onboarding data.
**What it shows**: A highlighted "Best fit for you" badge on the most
suitable career node, based on:
- Student's stated career interests (from onboarding)
- Quiz performance history (subjects with highest scores)
- Semester (later semesters → more specific recommendations)

**AI call**: `POST /api/career-advice` — see Section 9 for full spec.

**Display**: A card below the tree:
> "Based on your profile, **ML Engineer** is your strongest career match.
> You already have 4 of 8 required skills. Focus on MLOps and Docker next."

---

### 6.4 AI Mock Test Engine

**Route**: `/mock-test`
**Auth**: Required

**Purpose**: Generate AI-powered MCQ tests aligned to GTU syllabus, score
them, and show detailed analysis.

#### 6.4.1 Test Configuration Screen

**Fields**:
- Subject (dropdown — populated based on student's branch + semester)
- Topic (optional text field — e.g., "Neural Networks")
- Difficulty (toggle): Easy | Medium | Hard | GTU Pattern (mixed)
- Number of questions: 10 (fixed for MVP)

**Subject list for AI & DS, Sem 5–6 (MVP)**:
- Machine Learning
- Python Programming
- Data Structures
- Statistics & Probability
- Database Management
- Computer Networks
- Natural Language Processing

#### 6.4.2 Test Taking Screen

**Layout**:
- Question number indicator: "Question 3 of 10"
- Timer: counts up (no time limit in MVP — just records time taken)
- Question text (large, readable)
- 4 option buttons (A, B, C, D) — click to select, click again to deselect
- "Previous" / "Next" navigation
- "Submit Test" button (disabled until all 10 answered OR after question 10)
- Question palette: small numbered grid showing answered/unanswered at a glance

**State management**: All answers stored in React state (no API calls mid-test).

#### 6.4.3 Results Screen

Shown immediately after submission.

**Components**:

**Score card** (top):
- Large score: "7 / 10" with color coding (green ≥ 7, amber 5–6, red < 5)
- Subject + date/time
- Time taken
- "Share score" button (copies text to clipboard)

**Radar chart** (Chart.js):
- Topic-wise accuracy if questions span multiple topics
- For single-topic test: show a bar chart of question-by-question correctness

**Answer review** (expandable):
- Each question listed with: student's answer, correct answer, explanation
- Wrong answers highlighted in red, correct in green

**AI skill analysis** (below chart):
- Calls `POST /api/skill-analysis` after test submission
- Shows: "Your 3 weakest areas: [topic1], [topic2], [topic3]"
- For each weak topic: 1 specific resource link from the resource hub
- CTA: "Start studying [weakest topic] →" links to resource hub filtered
  for that topic

**Actions**:
- "Retake test" (same subject, new questions generated)
- "Go to resources" (pre-filtered to quiz subject)
- "Back to dashboard"

#### 6.4.4 Quiz Result Storage

After every completed test, save to `quiz_results` table:
- student_id, subject, score, total, time_taken_seconds,
  weak_topics (array), created_at

This powers the dashboard progress chart and career skill match calculation.

---

### 6.5 Resource Hub

**Route**: `/resources`
**Auth**: Required

**Purpose**: A curated, filterable library of free learning resources aligned
to GTU engineering syllabi.

#### 6.5.1 Filter Panel (left sidebar)

- **Branch** (single select — defaults to student's branch)
- **Semester** (1–8, multi-select)
- **Subject** (multi-select — changes based on branch selection)
- **Resource type** (multi-select): Video, Notes, PYQ, Book, Article, Tool
- **Source** (multi-select): NPTEL, YouTube, GitHub, Government Portal, Other

Filters apply instantly (client-side filtering on pre-fetched data).

#### 6.5.2 Resource Cards

Each resource displayed as a card with:
- **Title** (clickable — opens URL in new tab)
- **Source badge**: NPTEL (blue), YouTube (red), GitHub (gray), etc.
- **Type badge**: Video | Notes | PYQ | Book
- **Branch + Subject tags**
- **Quality rating**: 1–5 stars (crowd-sourced, read-only in MVP)
- **Bookmark button**: saves to student's profile in Supabase
- **Duration/pages** (if known): "45 min" or "32 pages"

#### 6.5.3 Search

- Search bar at top: searches title + subject + tags
- Client-side search on pre-loaded data (no API call per keystroke)
- Debounced at 300ms

#### 6.5.4 AI Pick of the Week

- Section at top of results (above filter)
- 3 resources highlighted with a "⭐ AI recommended" badge
- Based on: student's career interests + weakest quiz topics
- Called once on page load, cached for session

#### 6.5.5 Seed Data (minimum for MVP demo)

Must have at least 30 resources seeded before demo day:

| Branch       | Count | Types                            |
|--------------|-------|----------------------------------|
| AI & DS      | 15    | 5 videos, 5 notes, 3 PYQs, 2 books |
| Comp. Eng.   | 8     | Mix of videos and notes          |
| General Eng. | 7     | Career, aptitude, soft skills    |

All resources must be free, publicly accessible, and verified working links.

---

### 6.6 Skill Gap Analyzer

**Not a separate page** — integrated into the mock test results screen
and the dashboard.

**Dashboard widget** (after ≥ 1 test completed):
- "Your skill profile" section
- Horizontal bar chart: top 5 subjects, bar length = average quiz score %
- Red bars for < 50%, amber for 50–70%, green for > 70%
- Clickable: clicking a subject bar → goes to resource hub filtered for
  that subject

**Post-quiz analysis** (on results page):
- AI-generated paragraph: "You struggled with [topic]. This is important
  for [career path]. Here's what to do: [specific action]."
- 2–3 resource links directly from the resource table

---

## 7. Technical Architecture

### 7.1 System Overview

```
Browser (Next.js SSR + React)
        |
        | HTTPS
        |
Vercel Edge Network
        |
Next.js App Router (API Routes)
        |
    ┌───┴────────────────┐
    │                    │
Supabase            NVIDIA NIM API
(Postgres + Auth)   (Llama 3.3 70B)
```

### 7.2 Project Folder Structure

```
engineered-futures/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx
│   │   └── register/
│   │       ├── page.tsx
│   │       └── loading.tsx
│   ├── (protected)/
│   │   ├── layout.tsx           ← sidebar + auth check
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx
│   │   ├── career/
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx
│   │   ├── mock-test/
│   │   │   ├── page.tsx         ← config screen
│   │   │   ├── [session]/
│   │   │   │   └── page.tsx     ← test taking screen
│   │   │   └── results/
│   │   │       └── page.tsx     ← results + analysis
│   │   └── resources/
│   │       ├── page.tsx
│   │       └── loading.tsx
│   ├── onboarding/
│   │   └── page.tsx
│   ├── api/
│   │   ├── career-advice/
│   │   │   └── route.ts
│   │   ├── generate-quiz/
│   │   │   └── route.ts
│   │   └── skill-analysis/
│   │       └── route.ts
│   ├── layout.tsx               ← root layout, Inter font, metadata
│   ├── globals.css
│   └── page.tsx                 ← redirects to /login
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Input.tsx
│   │   ├── Spinner.tsx
│   │   └── Toast.tsx
│   ├── dashboard/
│   │   ├── DashboardHeader.tsx
│   │   ├── ProgressRing.tsx
│   │   ├── QuickCard.tsx
│   │   └── ScoreSparkline.tsx
│   ├── career/
│   │   ├── CareerTree.tsx
│   │   ├── CareerNode.tsx
│   │   ├── CareerDetailPanel.tsx
│   │   └── AIRecommendationCard.tsx
│   ├── quiz/
│   │   ├── QuizConfig.tsx
│   │   ├── QuizQuestion.tsx
│   │   ├── QuizPalette.tsx
│   │   ├── ResultCard.tsx
│   │   ├── RadarChart.tsx
│   │   └── AnswerReview.tsx
│   └── resources/
│       ├── ResourceCard.tsx
│       ├── FilterPanel.tsx
│       └── SearchBar.tsx
├── lib/
│   ├── supabase.ts              ← browser client
│   ├── supabase-server.ts       ← server client (RSC)
│   ├── ai-client.ts             ← NVIDIA NIM / OpenRouter client
│   └── types.ts                 ← all TypeScript interfaces
├── middleware.ts                ← auth protection for /protected routes
├── scripts/
│   └── seed.ts                  ← demo data seeder
├── CLAUDE.md
├── PRD.md                       ← this file
├── .env.local                   ← never commit
├── .env.example                 ← commit this (no real values)
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

### 7.3 Middleware (auth protection)

`middleware.ts` at project root intercepts all requests to `/(protected)/*`
routes. If no valid Supabase session found in cookies, redirects to `/login`.
Onboarding check: if `onboarding_completed = false` in profile, redirect
to `/onboarding` even from dashboard.

### 7.4 Data Flow — Mock Test (end to end)

```
1. Student selects subject + difficulty on /mock-test
2. Frontend POST /api/generate-quiz { subject, difficulty }
3. API route calls NVIDIA NIM with prompt → returns JSON array of 10 questions
4. Frontend stores questions in React state, renders quiz UI
5. Student answers all questions, clicks Submit
6. Frontend calculates score locally (no API call needed)
7. Frontend POST /api/skill-analysis { subject, wrong_answers[], score }
8. API route calls NVIDIA NIM → returns weak topics + recommendations
9. Frontend saves result to Supabase: quiz_results table
10. Frontend renders results page with Chart.js radar + AI analysis
```

---

## 8. Database Schema

### 8.1 Table: profiles

Extends Supabase's built-in `auth.users` table.

```sql
CREATE TABLE profiles (
  id                  UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name                TEXT NOT NULL,
  email               TEXT NOT NULL,
  branch              TEXT NOT NULL,
  semester            INTEGER NOT NULL CHECK (semester BETWEEN 1 AND 8),
  career_interests    TEXT[] DEFAULT '{}',
  learning_style      TEXT,
  cgpa_range          TEXT,
  onboarding_done     BOOLEAN DEFAULT FALSE,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- RLS: students can only read/write their own profile
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own profile only"
  ON profiles FOR ALL
  USING (auth.uid() = id);
```

### 8.2 Table: resources

```sql
CREATE TABLE resources (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT NOT NULL,
  url         TEXT NOT NULL,
  type        TEXT NOT NULL CHECK (type IN ('video','notes','pyq','book','article','tool')),
  branch      TEXT NOT NULL,
  semester    INTEGER,
  subject     TEXT,
  source      TEXT CHECK (source IN ('nptel','youtube','github','gov','other')),
  rating      NUMERIC(2,1) DEFAULT 0 CHECK (rating BETWEEN 0 AND 5),
  duration    TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- RLS: all authenticated users can read resources
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Any authenticated user can read"
  ON resources FOR SELECT
  USING (auth.role() = 'authenticated');
```

### 8.3 Table: quiz_results

```sql
CREATE TABLE quiz_results (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id        UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  subject           TEXT NOT NULL,
  difficulty        TEXT NOT NULL,
  score             INTEGER NOT NULL,
  total             INTEGER NOT NULL DEFAULT 10,
  time_taken_secs   INTEGER,
  weak_topics       TEXT[] DEFAULT '{}',
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- RLS: students see only their own results
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own results only"
  ON quiz_results FOR ALL
  USING (auth.uid() = student_id);
```

### 8.4 Table: bookmarks

```sql
CREATE TABLE bookmarks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id  UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, resource_id)
);

-- RLS: own bookmarks only
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own bookmarks only"
  ON bookmarks FOR ALL
  USING (auth.uid() = student_id);
```

---

## 9. API Specifications

All API routes are Next.js Route Handlers in `/app/api/`.
All routes require a valid Supabase session (verified server-side).
All routes return `Content-Type: application/json`.

---

### 9.1 POST /api/generate-quiz

**Purpose**: Generate 10 MCQ questions for a given subject.

**Request body**:
```json
{
  "subject": "Machine Learning",
  "topic": "Neural Networks",
  "difficulty": "medium",
  "branch": "AI & Data Science",
  "semester": 6
}
```

**System prompt sent to NVIDIA NIM**:
```
You are a GTU (Gujarat Technological University) exam question paper setter
for engineering students in India. Generate exactly 10 MCQ questions for the
subject: {subject}, topic: {topic}, difficulty: {difficulty}.

Return ONLY a valid JSON array. No markdown, no explanation, no preamble.
Format:
[
  {
    "id": 1,
    "question": "Question text here",
    "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
    "correct": "A",
    "explanation": "Brief explanation of why A is correct"
  }
]

Rules:
- Questions must be factually accurate
- Difficulty medium = university exam level
- Include a mix of conceptual and application questions
- Explanations must be concise (1-2 sentences)
```

**Success response** (200):
```json
{
  "questions": [
    {
      "id": 1,
      "question": "Which activation function is most commonly used in hidden layers of deep neural networks?",
      "options": ["A) Sigmoid", "B) ReLU", "C) Tanh", "D) Softmax"],
      "correct": "B",
      "explanation": "ReLU (Rectified Linear Unit) is preferred because it avoids the vanishing gradient problem and is computationally efficient."
    }
    // ... 9 more
  ]
}
```

**Error response** (500):
```json
{
  "error": "Failed to generate quiz. Please try again.",
  "code": "AI_ERROR"
}
```

**Notes**:
- If AI returns invalid JSON, retry once before returning error
- Parse and validate all 10 questions before returning to frontend
- Timeout: 15 seconds (NVIDIA NIM is fast; if > 15s, return error)

---

### 9.2 POST /api/career-advice

**Purpose**: Generate personalized career guidance based on student profile.

**Request body**:
```json
{
  "name": "Arjun Patel",
  "branch": "AI & Data Science",
  "semester": 6,
  "career_interests": ["ML Engineer", "Data Scientist"],
  "quiz_history": [
    { "subject": "Machine Learning", "avg_score": 72 },
    { "subject": "Python", "avg_score": 85 },
    { "subject": "Statistics", "avg_score": 45 }
  ]
}
```

**System prompt**:
```
You are an expert career counselor for engineering students in India,
specifically for GTU-affiliated Tier-2 colleges. Be specific, honest,
and encouraging. Do not be generic.

Based on the student profile provided, give personalized career advice
in exactly this JSON format:
{
  "best_fit_career": "ML Engineer",
  "match_percentage": 72,
  "reason": "2-3 sentence explanation of why this career fits",
  "current_strengths": ["strength1", "strength2"],
  "skill_gaps": ["gap1", "gap2", "gap3"],
  "next_30_days": "Specific action plan for next 30 days",
  "motivational_note": "One encouraging sentence personalized to them"
}

Return ONLY valid JSON, no markdown, no extra text.
```

**Success response** (200):
```json
{
  "advice": {
    "best_fit_career": "ML Engineer",
    "match_percentage": 72,
    "reason": "Your strong Python skills (85%) and ML knowledge (72%) are exactly what ML Engineering roles require. Your interest aligns well with current industry demand.",
    "current_strengths": ["Python programming", "Machine Learning fundamentals"],
    "skill_gaps": ["MLOps & deployment", "Docker/Kubernetes", "Statistics (your weakest at 45%)"],
    "next_30_days": "Focus on Statistics this week using Khan Academy. Then build one end-to-end ML project on GitHub. Deploy it using Railway (free). This alone will differentiate your resume.",
    "motivational_note": "Arjun, with your Python foundation, you're closer than you think — most students at your stage have never deployed a single model."
  }
}
```

**Caching**: Cache response per student for 24 hours (store in Supabase or
use Next.js `unstable_cache`). AI career advice doesn't need to regenerate
every page load.

---

### 9.3 POST /api/skill-analysis

**Purpose**: Analyze quiz results and identify weak topics with specific
remediation recommendations.

**Request body**:
```json
{
  "subject": "Machine Learning",
  "score": 4,
  "total": 10,
  "wrong_answers": [
    {
      "question": "What is the purpose of dropout in neural networks?",
      "student_answer": "A",
      "correct_answer": "C",
      "explanation": "Dropout randomly deactivates neurons to prevent overfitting"
    }
  ]
}
```

**System prompt**:
```
You are an academic tutor analyzing a student's quiz performance.
Based on the wrong answers provided, identify the student's 3 weakest
sub-topics and give specific study recommendations.

Return ONLY this JSON:
{
  "weak_topics": ["topic1", "topic2", "topic3"],
  "analysis": "2-sentence honest assessment of performance",
  "study_plan": [
    {
      "topic": "topic1",
      "why_important": "one sentence",
      "what_to_do": "specific action (not vague like 'study more')"
    }
  ]
}
```

**Success response** (200):
```json
{
  "analysis": {
    "weak_topics": ["Regularization techniques", "Neural network architecture", "Backpropagation"],
    "analysis": "You scored 40% — the pattern shows conceptual gaps in how neural networks learn, not just memorization issues. Focus on understanding, not just formulas.",
    "study_plan": [
      {
        "topic": "Regularization techniques",
        "why_important": "This appears in every ML interview and GTU exam paper",
        "what_to_do": "Watch 3Blue1Brown's neural networks playlist (free, YouTube). Then solve 5 GTU PYQ questions on regularization from 2022–2024."
      }
    ]
  }
}
```

---

## 10. UI/UX Requirements

### 10.1 Design Tokens

```css
/* Colors */
--primary:       #1E40AF;   /* blue-700 — main actions */
--primary-hover: #1E3A8A;   /* blue-800 */
--ai-purple:     #7C3AED;   /* purple-600 — AI features */
--success:       #059669;   /* green-600 */
--warning:       #D97706;   /* amber-600 */
--danger:        #DC2626;   /* red-600 */
--bg-page:       #F8FAFC;   /* slate-50 */
--bg-card:       #FFFFFF;
--text-primary:  #1E293B;   /* slate-800 */
--text-muted:    #64748B;   /* slate-500 */
--border:        #E2E8F0;   /* slate-200 */

/* Typography */
font-family: 'Inter', sans-serif;
--text-xs:   0.75rem;
--text-sm:   0.875rem;
--text-base: 1rem;
--text-lg:   1.125rem;
--text-xl:   1.25rem;
--text-2xl:  1.5rem;
--text-3xl:  1.875rem;

/* Spacing: use Tailwind defaults (4px base unit) */

/* Radius */
--radius-sm: 0.375rem;   /* rounded */
--radius-md: 0.5rem;     /* rounded-lg */
--radius-lg: 0.75rem;    /* rounded-xl */
```

### 10.2 Component Standards

**Cards**: All content cards use `bg-white rounded-xl shadow-sm p-6 border border-slate-100`

**Buttons**:
- Primary: `bg-blue-700 text-white rounded-lg px-4 py-2 hover:bg-blue-800 font-medium`
- Secondary: `bg-white text-blue-700 border border-blue-700 rounded-lg px-4 py-2`
- Danger: `bg-red-50 text-red-700 border border-red-200 rounded-lg px-4 py-2`
- Disabled: `opacity-50 cursor-not-allowed`

**AI feature badge**: `bg-purple-100 text-purple-700 text-xs rounded-full px-2.5 py-1 font-medium`
Used on any card/button that triggers the AI API.

**Loading states**:
- Skeleton loaders: `bg-slate-200 animate-pulse rounded` for all data cards
- Spinner for AI calls: purple spinner + "AI is thinking..." text
- Minimum 400ms artificial delay on loading states (prevents flash)

**Empty states**: All lists/tables must have an illustrated empty state with
a call to action. Never show a blank white box.

**Error states**: Inline error messages in red below form fields. Toast
notifications for API errors (top-right, auto-dismiss after 4 seconds).

### 10.3 Responsive Breakpoints

- Mobile: 375px+ (bottom navigation bar, single column)
- Tablet: 768px+ (collapsible sidebar, 2-column grid)
- Desktop: 1024px+ (fixed sidebar 240px, multi-column grids)

**Navigation**:
- Desktop: fixed left sidebar with nav links + user profile at bottom
- Mobile: bottom tab bar with 4 icons (Dashboard, Career, Test, Resources)

### 10.4 Navigation Structure

```
Sidebar (desktop) / Bottom tabs (mobile):
├── 🏠 Dashboard     → /dashboard
├── 🗺️ Career         → /career
├── 📝 Mock Test     → /mock-test
└── 📚 Resources     → /resources

Top bar:
├── Page title (left)
└── User avatar + name (right, dropdown: Profile, Logout)
```

### 10.5 Accessibility Minimum

- All form inputs must have visible labels (not just placeholders)
- All buttons must have accessible text or `aria-label`
- Color is never the only indicator of state (use icons + text too)
- Tab order must be logical on all pages
- Focus rings must be visible on keyboard navigation

---

## 11. AI Model Strategy

### 11.1 Primary: NVIDIA NIM

| Attribute    | Value                                        |
|--------------|----------------------------------------------|
| Model        | `meta/llama-3.3-70b-instruct`                |
| Base URL     | `https://integrate.api.nvidia.com/v1`        |
| API key env  | `NVIDIA_API_KEY`                             |
| Free credits | 1,000 on signup (no credit card required)    |
| Rate limit   | 40 requests/minute                           |
| SDK          | OpenAI SDK (compatible API format)           |

### 11.2 Fallback: OpenRouter (free tier)

If NVIDIA NIM credits run low before demo day, switch fallback:

| Attribute    | Value                                          |
|--------------|------------------------------------------------|
| Model        | `meta-llama/llama-3.3-70b-instruct:free`       |
| Base URL     | `https://openrouter.ai/api/v1`                 |
| API key env  | `OPENROUTER_API_KEY`                           |
| Cost         | Free (50 req/day without top-up)               |
| SDK          | Same OpenAI SDK — only 2 lines change          |

**Switching**: Change `baseURL` and `apiKey` in `lib/ai-client.ts`.
No other code changes needed anywhere.

### 11.3 AI Client Code

```typescript
// lib/ai-client.ts
import OpenAI from "openai";

export const aiClient = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY!,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

export const AI_MODEL = "meta/llama-3.3-70b-instruct";
export const AI_MAX_TOKENS = 1000;

// Fallback (uncomment if NIM credits run out):
// apiKey: process.env.OPENROUTER_API_KEY!,
// baseURL: "https://openrouter.ai/api/v1",
// AI_MODEL = "meta-llama/llama-3.3-70b-instruct:free"
```

### 11.4 AI Error Handling Policy

All AI API routes must:
1. Wrap the entire call in `try/catch`
2. On JSON parse error: retry once with explicit "return ONLY valid JSON" suffix
3. On timeout (> 15s): return `{ error: "AI is taking too long. Try again." }`
4. On rate limit (429): return `{ error: "Too many requests. Wait 1 minute." }`
5. Never expose raw API error messages to the frontend
6. Log all errors with `console.error` (Vercel captures these in logs)

### 11.5 Prompt Engineering Rules

- Always end every prompt with: **"Return ONLY valid JSON. No markdown code blocks. No explanation before or after."**
- Always specify the exact JSON schema in the prompt
- Always include the student's branch and context (GTU, India, Tier-2)
- Keep prompts under 500 tokens to stay fast and cheap
- Test every prompt manually in NVIDIA's playground before shipping

---

## 12. Non-Functional Requirements

### 12.1 Performance

| Metric                          | Target        |
|---------------------------------|---------------|
| Page load (dashboard)           | < 2 seconds   |
| AI career advice response       | < 5 seconds   |
| Quiz generation response        | < 8 seconds   |
| Skill analysis response         | < 5 seconds   |
| Resource hub filter response    | < 200ms       |
| Time to interactive (Vercel)    | < 3 seconds   |

### 12.2 Reliability

- Application must not crash during a 5-minute uninterrupted demo
- All AI features must show a fallback UI if the API fails
- Supabase free tier uptime: 99.5% (acceptable for MVP)
- All critical flows must work offline-gracefully (show cached data or clear error)

### 12.3 Security

- All API routes validate user session before processing (no unauthenticated calls)
- Supabase Row Level Security (RLS) enabled on all tables
- Never expose `NVIDIA_API_KEY` or `SUPABASE_SERVICE_ROLE_KEY` to the frontend
- Environment variables: `NEXT_PUBLIC_` prefix only for safe-to-expose values
- No student data sent to AI (only anonymized subject + question text)

### 12.4 Browser Support

- Chrome 110+ (primary)
- Firefox 110+
- Safari 16+ (iOS Safari for mobile)
- Edge 110+
- No IE11 support needed

### 12.5 Deployment

- Platform: Vercel (free Hobby tier)
- GitHub integration: auto-deploy on push to `main` branch
- Preview deployments: every PR gets a preview URL
- Environment variables: set in Vercel dashboard (not committed to repo)
- Custom domain: not required for MVP (Vercel `.vercel.app` URL is fine)

---

## 13. Risks & Mitigations

| Risk                                      | Likelihood | Impact | Mitigation                                                              |
|-------------------------------------------|------------|--------|-------------------------------------------------------------------------|
| NVIDIA NIM credits run out before demo    | Medium     | High   | Set up OpenRouter free as backup. 2-line switch in code.               |
| AI returns invalid JSON, breaks UI        | Medium     | High   | Validate + retry logic in every API route. Never crash on bad JSON.    |
| Internet slow/down during college demo    | Medium     | High   | Record backup screen recording. Pre-cache AI responses for demo accounts.|
| Supabase free tier goes offline           | Low        | High   | Export demo data locally. Have screenshots as last resort.              |
| Team member unavailable in final 3 days   | Medium     | Medium | P0 features built in Week 1. Week 2 is polish, not new features.       |
| Evaluator asks for features not in MVP    | High       | Medium | Prepare "Future scope" slide. Never over-promise live features.        |
| Vercel cold start makes first load slow   | Low        | Low    | Use Vercel warmup cron or visit the URL before the presentation.       |
| Tailwind build fails on Vercel            | Low        | Medium | Test `vercel build` locally before demo day.                           |

---

## 14. Timeline & Milestones

### Week 1: Build the Foundation

| Day   | Tasks                                                        | Owner        | Done when                              |
|-------|--------------------------------------------------------------|--------------|----------------------------------------|
| 1–2   | Scaffold Next.js + Supabase + auth + Vercel deploy           | Raj + Meet   | Live URL returns login page            |
| 1–2   | Onboarding form + profile save to Supabase                   | Het + Utsav  | Form data visible in Supabase dashboard|
| 3–4   | Dashboard page (skeleton + real data from DB)                | Het + Utsav  | Dashboard shows student name + branch  |
| 3–4   | Resource Hub page (filter + cards from Supabase)             | Raj + Meet   | Filter returns resources from DB       |
| 5–6   | Career Path Explorer + AI career advice API                  | Yug + Kunj   | AI response shows on career page       |
| 5–6   | Mock Test — config + generation + taking screens             | Het + Utsav  | Student can complete a 10-question test|
| 7     | Results page + radar chart + skill analysis AI               | All          | Full quiz flow works end-to-end        |

**Week 1 milestone**: Full user journey works — register → onboard →
dashboard → career → mock test → results.

### Week 2: Polish & Demo Prep

| Day   | Tasks                                                        | Owner        |
|-------|--------------------------------------------------------------|--------------|
| 8–9   | UI polish — spacing, colors, loading states, empty states    | Het + Utsav  |
| 8–9   | Seed 30+ resources into Supabase                             | Raj + Meet   |
| 10    | Mobile responsive fixes (test at 375px)                      | All          |
| 11    | Seed demo student accounts + test full flow on fresh account | Yug + Kunj   |
| 12    | Bug fixes from full run-through                              | All          |
| 13    | Demo script rehearsal, PPT preparation                       | Yug + Kunj   |
| 14    | 🎓 College presentation                                      | All          |

**Week 2 milestone**: App is polished, demo data is ready, URL is shareable,
backup recording exists.

---

## 15. Open Questions

These must be resolved before or during Week 1:

| # | Question                                                          | Owner       | Deadline |
|---|-------------------------------------------------------------------|-------------|----------|
| 1 | Which Supabase project to use? (new vs existing)                  | Raj         | Day 1    |
| 2 | Do we need Google OAuth or email-only auth is fine for demo?      | Team        | Day 1    |
| 3 | Should quiz results be visible to the faculty evaluator?          | Team        | Day 2    |
| 4 | What's our fallback if NVIDIA NIM is slow during live demo?       | Yug         | Day 3    |
| 5 | Do we need a landing page or can we go straight to login?         | Het         | Day 1    |
| 6 | Will the evaluator want to create their own account or use demo?  | Kunj        | Day 7    |
| 7 | What subjects to include for non-AI&DS branches in resource hub?  | Meet        | Day 3    |

---

## Appendix A — Environment Variables

```bash
# .env.local (NEVER commit this file)

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...  # server-side only, for seeding

# AI Provider — Primary (NVIDIA NIM)
NVIDIA_API_KEY=nvapi-xxxx

# AI Provider — Fallback (OpenRouter)
OPENROUTER_API_KEY=sk-or-xxxx
```

---

## Appendix B — Demo Day Script (5 minutes)

```
0:00 – 0:30  Problem statement (1 slide)
             "80% of engineering graduates not job-ready. Here's why."

0:30 – 1:00  Solution overview (1 slide)
             "Engineered Futures — one platform, AI-powered, free."

1:00 – 2:00  Live demo — new student flow
             Register → Onboarding → Dashboard → "Your roadmap is ready"
             Show AI career advice appearing in real time

2:00 – 3:00  Live demo — mock test flow
             Select Machine Learning → Take 5 questions → Submit →
             Show radar chart → Show AI skill analysis ("your weak areas")

3:00 – 3:30  Resource Hub
             Filter by branch → Show resource cards → Bookmark one

3:30 – 4:00  Technical highlights (1 slide)
             "Built in 14 days. NVIDIA NIM AI. Vercel. Supabase. Live URL."

4:00 – 5:00  Q&A
             Prepared answers for: "How is AI used?" / "What's the tech stack?"
             / "How would you scale this?" / "What's next?"
```

---

*PRD authored by: Engineered Futures Team, Group ID 953434*
*Apollo Institute of Engineering & Technology | AI & DS, Sem 6*
*GTU Design Engineering — II B (3160001) | Academic Year 2025–26*
