# 🎓 IIT Discovery — College Predictor & Discovery Platform

A college discovery and JEE Advanced rank predictor built with Next.js. Browse 23 IITs, explore branch-wise JOSAA cutoffs, predict your chances by rank and category, compare colleges side by side, and bookmark your favorites — **no account or login required**.

![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7.8-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-336791?logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)

**🚀 Live Demo:** [https://college-predictor-sepia.vercel.app](https://college-predictor-sepia.vercel.app)

---

## Homepage

<img width="1905" height="904" alt="IIT Discovery homepage" src="https://github.com/user-attachments/assets/53d45860-5445-4768-9732-5782b9c5997a" />

---

## ✨ Features

### 🔍 College Discovery
- Browse and search **23 IITs** with detailed profiles
- Filter by institute type and NIRF ranking
- Campus facilities, highlights, placement statistics, fees and official links
- Student reviews and category-wise ratings

### 🎯 College Predictor
- Enter a **JEE Advanced rank** and category to find reachable IITs and branches
- Categories: General (OPEN), OBC-NCL, SC, ST, EWS
- Opening/closing ranks for every branch from JOSAA data
- Chance indicators (Low / Moderate / High) based on cutoff margins

### ⚖️ College Comparison
- Compare colleges side by side
- Fees, placements, rankings, packages and key metrics in one table

### 🔖 Save & Bookmark — No Account Needed
- Tap the bookmark icon on any college card or detail page
- Saved colleges are stored in **`localStorage`** in the visitor's own browser
- Dedicated **Saved Colleges** page, with instant add/remove and reload persistence
- No sign-up, no login, no server-side user data

### 📊 Reviews & Ratings
- Seeded student reviews with academics, placements, infrastructure, faculty and campus-life ratings

## 🧱 Tech Stack

**Frontend:** Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, shadcn/ui + Radix UI, React Icons / lucide-react

**Backend:** Next.js Route Handlers (`app/api/*`), Prisma ORM 7 with the PostgreSQL driver adapter, PostgreSQL

**Data:** JOSAA Round 1 & Round 5 CSV files (~3,000 course/cutoff entries), parsed with `csv-parse` and loaded by the seed script

## 📁 Project Structure

```
college-predictor/
├── app/
│   ├── api/
│   │   ├── colleges/        # College list + detail endpoints
│   │   ├── compare/         # Comparison endpoint
│   │   └── predict/         # Rank prediction endpoint
│   ├── colleges/[slug]/     # College detail pages
│   ├── compare/             # Compare page
│   ├── predictor/           # Rank predictor page
│   ├── saved-colleges/      # Local-bookmarks page
│   ├── lib/prisma.ts        # Prisma client (pg adapter)
│   └── generated/prisma/    # Generated Prisma client (gitignored)
├── components/
│   ├── ui/                  # shadcn/ui primitives + SaveButton
│   ├── layout/Navbar.tsx    # Navbar (Home / Predictor / Compare / Saved)
│   ├── college/             # Detail-page sections
│   ├── comparison/          # Comparison UI
│   ├── discovery/           # Listing, filters, cards
│   └── predictor/           # Predictor form/results
├── lib/
│   ├── saved-store.ts       # localStorage bookmark store + React hook
│   └── utils.ts
├── prisma/
│   ├── schema.prisma        # College / Course / Review / User models
│   ├── migrations/          # Initial migration
│   └── seed.ts              # Colleges, courses (CSV), users, reviews
├── data/                    # JOSAA CSV source data
├── public/                  # Campus images and assets
└── start-local.sh           # One-command local DB + dev server launcher
```

> The Prisma schema still contains `User` and `SavedCollege` models from the
> original version. Users now only exist as seeded review authors; the app no
> longer performs authentication and bookmarks are kept in the browser.

## 🚀 Quick Start (this machine)

The fastest way to run the project locally — no system PostgreSQL or Docker
required. The launcher starts an embedded user-space PostgreSQL and the Next.js
dev server on **http://localhost:3002**:

```bash
cd college-predictor
./start-local.sh
```

- Database data is stored permanently in `~/.local/share/college-predictor-pg`
- Logs: `/tmp/opencode/cp-pg.log` (database) and `/tmp/opencode/cp-dev.log` (app)
- Run the same command again any time — it detects services that are already running

## 🛠️ Standard Setup (your own PostgreSQL)

### Prerequisites
- Node.js 20+
- PostgreSQL 14+ (local or hosted: Neon, Supabase, Railway, …)

### 1. Clone and install

```bash
git clone https://github.com/afrozbadra1234-temp/college-predictor.git
cd college-predictor
npm install
```

The `postinstall` script generates the Prisma client.

### 2. Configure environment

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/college_predictor?schema=public"
DIRECT_URL="postgresql://user:password@localhost:5432/college_predictor?schema=public"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

No authentication secrets are required — the app has no login system.

### 3. Create tables and seed data

```bash
npx prisma migrate deploy   # or: npm run prisma:migrate
npm run db:seed             # 23 IITs, ~810 courses / 3,000+ cutoff rows, reviews
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📜 Available Scripts

```bash
./start-local.sh          # Start embedded Postgres + dev server on :3002
npm run dev               # Start Next.js dev server
npm run build             # Generate Prisma client + production build
npm start                 # Run the production build
npm run lint              # Run ESLint
npm run prisma:generate   # Generate the Prisma client
npm run prisma:migrate    # Run migrations in dev
npm run prisma:studio     # Open Prisma Studio
npm run db:seed           # Seed colleges, courses and reviews
```

## 📊 Data Sources

- **JOSAA** — Joint Seat Allocation Authority opening/closing ranks (Round 1 & Round 5 CSVs in `data/`)
- **NIRF** — National Institutional Ranking Framework engineering rankings
- College metadata, facilities and placement figures from official institute websites

## 🌐 Deployment (Vercel + hosted PostgreSQL)

1. Create a PostgreSQL database (Neon / Supabase / Railway) and copy the connection strings.
2. Import the repository into Vercel.
3. Set these environment variables:

   | Variable | Description |
   |----------|-------------|
   | `DATABASE_URL` | Pooled PostgreSQL connection string |
   | `DIRECT_URL` | Direct connection string for migrations |
   | `NEXT_PUBLIC_APP_URL` | Your deployed URL (used by server-side fetches) |

4. The build runs `prisma generate && next build`.
5. After the first deploy, run migrations and the seed against the production database:

   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```

> The seed script is idempotent for colleges/users and can be safely re-run.

## 🔒 Privacy

All bookmarked colleges stay in `localStorage` in the visitor's browser under the
key `iit-discovery:saved-college-ids`. The app sets no authentication cookies and
collects no personal data.

## 📄 License

[MIT](LICENSE)

## 🙏 Acknowledgments

- **JOSAA** and **NIRF** for the public admission and ranking data
- **shadcn/ui** and **Radix UI** for accessible component primitives
- The Next.js / Prisma / Tailwind communities

## 👤 Author

**Afroz Badra**

- GitHub: [afrozbadra1234-temp](https://github.com/afrozbadra1234-temp)
- LinkedIn: [afrozbadra](https://www.linkedin.com/in/afrozbadra/)
