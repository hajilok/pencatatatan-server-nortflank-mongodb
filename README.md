# Nortflank Monitoring Dashboard

Frontend dashboard untuk preview monitoring project Nortflank dan metrik user aplikasi. Phase saat ini hanya membuat fondasi frontend dengan mock data. Integrasi MongoDB dan Northflank akan dikerjakan di backend phase berikutnya.

## Current Status

Phase 1: Frontend Foundation - complete after review fixes.

Included:

- Next.js App Router frontend in `apps/frontend`
- TypeScript data contract for dashboard responses
- Tailwind CSS and shadcn/ui components
- Mock dashboard summary cards
- Mock CPU and memory chart
- Mock recent users table
- Loading, empty, and error states
- `.env.example` without backend secrets

Pending:

- Backend API
- MongoDB integration for `bai_farm.users`
- Northflank API integration for CPU, memory, and service status
- Authentication
- Production deployment

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Recharts
- Lucide React

## Frontend Setup

```bash
cd apps/frontend
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app redirects to `/dashboard`.

## Scripts

Run these from `apps/frontend`:

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Environment Variables

Frontend env example:

```env
NEXT_PUBLIC_APP_NAME="Nortflank Monitoring Dashboard"
# NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

Do not put `MONGODB_URI`, `NORTHFLANK_API_TOKEN`, connection strings, API keys, or other secrets in the frontend. Those belong in backend-only environment files.

## Project Structure

```text
apps/frontend/
  app/
    dashboard/page.tsx
    layout.tsx
    page.tsx
    globals.css
  components/
    dashboard/
    ui/
  lib/
    mock-dashboard.ts
    utils.ts
  types/
    dashboard.ts
  .env.example
  package.json
```

## Future Backend Contract

The frontend is prepared to consume a future backend response shaped like this:

```ts
interface DashboardData {
  summary: DashboardSummary;
  chartData: ChartDataPoint[];
  recentUsers: User[];
  lastUpdated: string;
}
```

Backend phase should provide data from:

- MongoDB database `bai_farm`, collection `users`
- Northflank API for CPU, memory, and service status

References:

- [Northflank API Documentation](https://northflank.com/docs/v1/api/introduction)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [shadcn/ui Next.js Setup](https://ui.shadcn.com/docs/installation/next)

## Verification

Before pushing frontend changes:

```bash
cd apps/frontend
npm run lint
npm run build
```
