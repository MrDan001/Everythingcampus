# Everything Campus

**Your Campus. Everything You Need.**

Everything Campus is a student-powered marketplace for Nigerian tertiary institutions. Students can request physical errands, discover student-provided services, and earn by helping others.

## Product principles
- One student account can both request and earn.
- Campus-local discovery is enforced by the backend, not just the interface.
- Errands and professional student services are first-class marketplace categories.
- Negotiated or provider-set pricing is supported.
- The platform commission is 10% of eligible service fees; reimbursable shopping expenses are excluded.
- Student verification, safe task rules, dispute handling and auditable payments are core requirements.

## Stack
- Next.js App Router, React and TypeScript
- Tailwind CSS 4
- Supabase (Postgres, Auth, Storage and Realtime)
- Vercel hosting
- Nigerian payment provider to be selected after confirming marketplace settlement and payout support

## Getting started
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add Supabase project URL and anon key when the backend project is ready.
5. Run `npm run dev`.

## Current build status
The first commit establishes the responsive public landing page and app foundation. Authentication, database migrations, student verification, transactional payments, messaging and admin tools are subsequent implementation milestones. No real payments or wallet balances are enabled in this initial scaffold.

## Financial safety
Do not treat an in-app balance as a bank account or regulated escrow. Payment collection, marketplace settlement, refunds and student payouts must be confirmed with the selected provider and reviewed for applicable Nigerian regulatory requirements before production launch.
