# EthicsReview IRB

A full-stack **Research Ethics Review System (IRB)** built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Supabase** (PostgreSQL + Auth + RLS), and configured for **Vercel** production deployment.

## Features

- **Ethics Dashboard (`/`)**: KPI overview, search, and filtering by status (`Submitted`, `Under Review`, `Revisions Required`, `Approved`, `Rejected`) and review type (`Exempt`, `Expedited`, `Full Board`).
- **Protocol Submission (`/submit`)**: Structured IRB application form covering investigator details, study population, informed consent, and data privacy safeguards.
- **Review & Decision Workspace (`/protocols/[id]`)**:
  - Committee reviewers can submit structured ethical evaluations and recommendations.
  - IRB Chairs/Admins can transition protocol status and record decisions.
  - Automatic chronological **Audit Trail** for every submission, review, and status change.
- **Interactive Demo Mode + Live Supabase Mode**: Works immediately out of the box with a role switcher (`Researcher`, `Reviewer`, `Chair`) and automatically switches to live Supabase Auth & PostgreSQL once environment variables are set.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`.

## Vercel Production Deployment

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [vercel.com/new](https://vercel.com/new).
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel **Environment Variables**.
4. Deploy (`vercel.json` is preconfigured with security headers and Next.js framework settings).
