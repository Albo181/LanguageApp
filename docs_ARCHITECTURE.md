# FluentForge Implementation Plan

## Milestone Plan (8 steps)
1. Establish architecture + design tokens + route skeletons.
2. Upgrade auth flows (register/login/forgot placeholder), validation, and rate limiting UX.
3. Redesign public marketing homepage with sticky nav, feature cards, social proof, FAQ accordion, and footer.
4. Add pricing page and monetisation-ready free/pro gating copy and CTAs.
5. Expand Prisma schema for exercises, attempts, activity, bookmarks, and scenario packs.
6. Build reusable exercise engine with level filter, instant feedback/explanations, report item, and optional timer.
7. Build dashboard + business mode (packs, useful phrase bookmarks, recent activity, continue recommendation).
8. Seed high-quality exercise content (60 general + 40 business), refresh README and run checks.

## Database Schema Outline
- User: id, email, passwordHash, role, tier, xp, level, streak, dailyXp, lastStudyAt.
- Exercise: id, type, prompt, answer, explanation, options, sentenceParts, cefr, skill, grammarPoint, topic, tags, isBusiness, scenarioPack.
- Attempt: id, userId, exerciseId, response, correct, timeSpentSec, xpAwarded, createdAt.
- SkillProgress: id, userId, skill, attempts, correct, accuracy.
- Activity: id, userId, label, metadata, createdAt.
- PhraseBookmark: id, userId, phrase, category, createdAt.
- ReportedItem: id, userId, exerciseId, reason, createdAt.

## Route Map
### Public
- /
- /pricing
- /login
- /register
- /forgot-password

### Authenticated
- /app
- /app/practice
- /app/business

### API
- /api/auth/register
- /api/auth/login
- /api/auth/logout
- /api/auth/forgot-password (placeholder)
- /api/exercises
- /api/attempt
- /api/report
- /api/bookmarks
- /api/progress

## Component + Style Guide
- Color tokens:
  - `brand` (primary indigo), `mint` (success), `amber` (streak), `slate` neutrals.
- Typography:
  - Headline: `font-extrabold`/`font-black`
  - Body: `text-slate-600` with comfortable line-height
- Spacing:
  - Sections use `.section` + 80–112px vertical rhythm
  - Cards use 24px padding and 16px internal spacing
- Components:
  - `SiteHeader`, `SiteFooter`, `FaqAccordion`, `ModeCard`, `ProgressRing`, `ExerciseEngine`
- Motion:
  - subtle `hover:-translate-y-0.5`, soft shadow transitions, animated progress bars.
