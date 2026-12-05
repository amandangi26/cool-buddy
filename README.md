# AI Study Buddy — Your Personal AI Learning Companion

**Product Brand:** Vasudev AI  
**Current Release:** Phase 0 (Foundation) & Phase 1 (Student Onboarding, Dashboard & Settings)

AI Study Buddy is an incremental, serverless Next.js learning platform designed to help students move from passive reading to active learning.

---

## Implemented Scope (Phase 0 & Phase 1)

- **Landing Page (`/`)**: Introduces AI Study Buddy, the 6-step active learning cycle, and clearly shows Phase 1 capabilities.
- **Student Onboarding (`/onboarding`)**: Quick 3-step setup for optional display name, education level, optional class/grade, preferred language, learning style, and subjects.
- **Student Dashboard (`/dashboard`)**: Welcome section, learning profile summary, upcoming Phase 2–6 quick action cards, real activity milestones, and honest empty states (zero fabricated metrics).
- **Settings & Privacy (`/settings`)**: Edit preferences, manage subjects, review privacy information, sign out (when Supabase Auth is active), and delete saved profile data via confirmation dialog.
- **Serverless API Routes**:
  - `GET /api/health` — Service health & persistence mode status (no secrets exposed).
  - `GET /api/profile` — Fetch current student profile.
  - `PATCH /api/profile` — Zod-validated profile updates with Guest Mode HTTP-only cookie or Supabase PostgreSQL persistence.
  - `DELETE /api/profile` — Clear saved profile data.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 + accessible CSS design tokens
- **Validation:** Zod
- **Icons:** Lucide React
- **Database / Auth (optional in Phase 1):** Supabase PostgreSQL + `@supabase/ssr`
- **Testing:** Vitest + React Testing Library

---

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   - Without Supabase credentials, the app runs out of the box in **Guest Mode** using HTTP-only cookies.
   - To enable Supabase PostgreSQL persistence, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, then apply the SQL migration in `supabase/migrations/0001_phase1_profiles.sql`.

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000`.

---

## Verification & Checks

Run all required checks:

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

---

## Vercel Deployment

The application uses Next.js serverless route handlers with zero local filesystem persistence or in-memory user state, making it ready for Vercel deployment:

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Configure any desired environment variables from `.env.example`.
4. Deploy and verify `GET /api/health`.
# cool-buddy
