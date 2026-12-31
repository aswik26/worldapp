# QUERYA – Government Services Platform

QUERYA is a community-based government services information platform where citizens can explore government services, ask questions, receive simplified explanations, connect with community experts, and track their requests.

> **Disclaimer:** QUERYA is an independent community information and assistance platform. It is not an official government portal.

## Tech Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Lucide React
- **Backend / Database / Auth / Realtime:** Supabase (PostgreSQL, Auth, Realtime)
- **Deployment:** Vercel

## Installation & Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Database Configuration (Supabase)
1. Open your Supabase project's **SQL Editor**.
2. Run the migration script in `supabase/migrations/001_initial_schema.sql`.
3. Verify that Row Level Security (RLS) is enabled on all 13 tables (see `supabase/DATABASE.md`).

## Secure Administrator Account Setup
1. Register a user account normally via `/register` or create it in **Supabase Dashboard → Authentication → Users**.
2. In Supabase **SQL Editor**, assign the `admin` role in `user_roles` and user metadata—never hardcode admin credentials in frontend code.

## Deployment (Vercel)
1. Import the repository into Vercel.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Project Settings → Environment Variables**.
3. `vercel.json` is included to handle client-side SPA routing.
