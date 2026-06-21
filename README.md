# Alexandria Tyre Management

Industrial Fleet Tyre Management System built with Next.js 14, TypeScript, Tailwind CSS, Prisma, and Supabase.

![Dashboard Preview](https://via.placeholder.com/800x400?text=Alexandria+Tyre+Management)

## Features

- **Dashboard** - Real-time metrics, workshop overview, maintenance alerts
- **Workshop** - Unit details with chassis visualization, tyre inventory
- **Daily Entry** - HM/KM reading log with validation
- **Master Data** - Tyre, Unit, and User management with CRUD operations
- **Realtime** - Live updates using Supabase Realtime

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase PostgreSQL |
| ORM | Prisma |
| UI | shadcn/ui + Radix UI |
| Charts | Recharts |
| Forms | React Hook Form + Zod |
| Realtime | Supabase Realtime |
| Hosting | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy environment variables:

```bash
cp .env.local.example .env.local
```

4. Fill in your Supabase credentials in `.env.local`

5. Push schema to database:

```bash
npm run db:push
```

6. (Optional) Seed sample data:

```bash
npm run db:seed
```

7. Start development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── dashboard/          # Dashboard page
│   ├── workshop/           # Workshop pages
│   ├── daily-entry/       # Daily entry page
│   └── master-data/        # Master data page
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Layout components
│   ├── dashboard/         # Dashboard-specific components
│   └── workshop/          # Workshop-specific components
└── lib/
    ├── prisma.ts         # Prisma client
    ├── supabase.ts       # Supabase client
    ├── utils.ts          # Utility functions
    └── validators.ts     # Zod schemas
```

## Deployment

See [VERCEL_DEPLOY.md](VERCEL_DEPLOY.md) for detailed deployment instructions.

Quick deploy:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio |

## License

MIT
