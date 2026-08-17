# Yash Mane Portfolio + Admin CMS

The existing animated portfolio, TORA assistant, research article, responsive layouts and visual design are preserved. A protected CMS now manages identity/hero, skills, projects, journey, achievements, blogs/research, social links, GitHub settings and TORA knowledge.

## Start locally

Requirements: Node.js 20+, npm, and PostgreSQL (Neon works well).

```powershell
npm install
Copy-Item .env.example .env
npm run admin:hash
npm run db:generate
npx prisma migrate deploy
npm run cms:seed
npm run dev
```

Place the Base64 bcrypt value printed by `admin:hash` in `ADMIN_PASSWORD_HASH_B64`. Set a random session secret of at least 64 characters. Never add `VITE_` to server secrets.

```dotenv
DATABASE_URL="postgresql://..."
ADMIN_USERNAME="admin"
ADMIN_PASSWORD_HASH_B64="..."
SESSION_SECRET="at-least-64-random-characters"
GEMINI_API_KEY="..."
```

Open the portfolio at `http://localhost:3000/`, login at `http://localhost:3000/admin/login`, use the dashboard at `/admin`, and view the protected draft at `/admin/preview`.

Draft changes are stored separately. **Publish** copies the stored draft to published content. The public portfolio and TORA use only published content. If PostgreSQL is unavailable, the public site uses bundled content while the dashboard presents an explicitly disabled fallback state.

## Admin utilities

```powershell
npm run admin:check
npm run admin:verify
npm run db:migrate:status
```

`admin:check` validates configuration without printing secrets. `admin:verify` checks a password against the configured hash. `cms:seed` creates the singleton snapshot without overwriting existing content.

## Vercel deployment

1. Create a PostgreSQL/Neon database and copy its pooled connection URL.
2. Add all five server variables above in **Vercel → Project Settings → Environment Variables**. Optional public variables are documented in `.env.example`.
3. Run `npx prisma migrate deploy` and `npm run cms:seed` against production, or run equivalent protected deployment jobs.
4. Deploy. Vercel serves `/api` as functions and the SPA rewrite handles client routes.
5. Verify `/api/portfolio-content`, then log in, save a draft, preview it, publish it and confirm the public page changes.

## Validation and security

```powershell
npm run lint
npm run build
npm run admin:check
```

The password hash, database URL, session secret and Gemini key are server-only. Authentication uses an eight-hour signed `HttpOnly`, `SameSite=Lax` cookie (`Secure` in production); login is rate-limited and responses never expose the hash.

## Portrait TODO

Add Yash Mane's approved portrait and replace the labeled placeholder in `src/components/sections/Education.jsx` while preserving its crop, frame, grayscale, hover and parallax treatment.
