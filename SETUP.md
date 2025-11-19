# Grossist AI - Setup Guide

## Prerequisites
- Node.js 18+
- Clerk Account (for Authentication)
- Convex Account (for Database)

## 1. Environment Setup

1. Copy the example environment file:
   ```bash
   cp .env.local.example .env.local
   ```

2. Fill in the Clerk keys in `.env.local`:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`

## 2. Convex & Clerk Integration

1. Run Convex initialization:
   ```bash
   npx convex dev
   ```
   - Log in or create an account.
   - Create a new project.
   - This will generate `convex/_generated/` folder.

2. Configure Clerk JWT for Convex:
   - Go to Clerk Dashboard -> JWT Templates.
   - Create a new template using "Convex" preset.
   - Name it `convex`.
   - Copy the "Issuer" URL.
   - Add it to `.env.local` as `CLERK_JWT_ISSUER_DOMAIN` (and update `convex/auth.config.ts` if needed, though it uses the env var).
   - **Important**: You must also set `CLERK_JWT_ISSUER_DOMAIN` in the **Convex Dashboard** environment variables.

## 3. Final Code Enablement

1. Open `src/app/page.tsx`.
2. Uncomment the `useQuery` and `api` imports.
3. Replace `MOCK_TERMS` with the real `terms` data from the query.

## 4. Running the App

```bash
npm run dev
```

## 5. Seeding Data

You can use the Convex dashboard to manually add terms to the `terms` table, or create a seed script.
