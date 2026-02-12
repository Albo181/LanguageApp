# FluentForge

A Duolingo-inspired (but visually distinct) English practice platform for adult learners, built with **Next.js App Router + TypeScript + Tailwind + Prisma**.

## What’s built

### Public experience
- `/` marketing homepage with sticky nav, hero, feature cards, dashboard preview, social proof, FAQ accordion, and footer.
- `/pricing` with free vs pro structure and upgrade CTAs.
- `/login`, `/register`, `/forgot-password` pages.

### Auth + security
- Email/password registration and login with `bcryptjs` password hashing.
- Cookie-based JWT session (`httpOnly`, `sameSite=lax`, secure in production).
- Server-side route protection for `/app/*`.
- In-memory rate limiting for auth endpoints (dev-friendly baseline).

### Learning app
- `/app` dashboard with:
  - level, XP, streak, accuracy summary
  - continue/recommended CTA
  - mode cards
  - skill map progress bars
  - recent activity list
- `/app/practice` reusable exercise engine:
  - Gap-fill
  - Correct-form MCQ
  - Sentence ordering
  - Dictation (Web Speech synthesis fallback)
  - Mini-dialogue text response
- `/app/business` scenario packs for meetings, presentations, email writing, negotiation, small talk.
- Phrase bookmark feature for useful professional expressions.

### Progression + data
- XP, level, streak, daily XP cap for Free users.
- Attempts persisted with response + time spent.
- Per-skill accuracy tracking.
- Exercise reporting (`Report item`).
- 100 seeded exercises:
  - 60 General English (A2–C1)
  - 40 Business English (B1–C1)

## Database models (high-level)
- `User`
- `Exercise`
- `Attempt`
- `SkillStats`
- `Activity`
- `PhraseBookmark`
- `ReportedItem`

## Fastest start (one command)
```bash
npm run dev:easy
```
This will:
- create `.env` from `.env.example` (if needed)
- install dependencies (if needed)
- run Prisma schema push + seed
- start the app at `http://localhost:3000`

You can also click **Try demo** on the homepage/header for instant login.

## Local setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file:
   ```bash
   cp .env.example .env
   ```
3. Create DB schema:
   ```bash
   npm run db:push
   ```
4. Seed demo user + exercises:
   ```bash
   npm run seed
   ```
5. Start app:
   ```bash
   npm run dev
   ```

Demo account:
- `demo@fluentforge.dev`
- `password123`

## Environment variables
- `DATABASE_URL` (default SQLite file)
- `JWT_SECRET`

## What’s next
- Proper drag-and-drop sentence ordering interactions.
- Real password reset flow with email tokens.
- Rich analytics and goal-setting dashboards.
- Production-grade distributed rate limiter.
- Payments + subscription backend for Pro.
