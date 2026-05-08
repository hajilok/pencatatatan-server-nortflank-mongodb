# Nortflank Monitoring Dashboard

Dashboard monitoring project Nortflank dan metrik user aplikasi. Frontend tetap bisa memakai mock data, dan backend sekarang menyediakan API awal untuk membaca metrik MongoDB serta Northflank saat environment server sudah diisi.

## Current Status

Phase 2: Backend API integration foundation - in progress.

Included:

- Next.js App Router frontend in `apps/frontend`
- TypeScript data contract for dashboard responses
- Tailwind CSS and shadcn/ui components
- Mock dashboard summary cards
- Mock CPU and memory chart
- Mock recent users table
- Loading, empty, and error states
- `.env.example` without backend secrets
- Backend API in `apps/backend`
- API response contract aligned with frontend `DashboardData`
- MongoDB dashboard metrics from `bai_farm.users`
- Northflank CPU, memory, and service status integration via server env

Pending:

- Confirm real MongoDB user schema field names
- Confirm total API key claim source field or collection
- Add production deployment config
- Authentication

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Recharts
- Lucide React
- Express
- MongoDB Node.js driver

## Frontend Setup

```bash
cd apps/frontend
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app redirects to `/dashboard`.

If `NEXT_PUBLIC_API_BASE_URL` is set, the frontend loads `/api/dashboard` from the backend. If it is not set, the frontend keeps using local mock data.

## Backend Setup

```bash
cd apps/backend
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:3001/health](http://localhost:3001/health) to check the API.

The dashboard endpoint is:

```text
GET http://localhost:3001/api/dashboard
```

## Northflank Deployment

Use the root [Dockerfile](./Dockerfile) for the backend API service.

Recommended Northflank settings:

```text
Build context: .
Dockerfile path: Dockerfile
Internal port: 3001
Health check path: /health
```

Set these server-side environment variables in Northflank:

```env
PORT=3001
CORS_ORIGIN=https://your-frontend-domain.example
REPORTING_TIMEZONE=Asia/Jakarta
MONGODB_URI=your-real-mongodb-uri
MONGODB_DB_NAME=bai_farm
MONGODB_USERS_COLLECTION=users
MONGODB_USER_SIGNUP_DATE_FIELD=createdAt
MONGODB_USER_LAST_ACTIVE_FIELD=lastActiveAt
NORTHFLANK_API_TOKEN=your-real-northflank-token
NORTHFLANK_PROJECT_ID=your-project-id
NORTHFLANK_SERVICE_ID=your-service-id
```

Do not add those values to the repository. Keep them only in Northflank environment variables or a local ignored `.env`.

## Scripts

Run these from `apps/frontend`:

```bash
npm run dev
npm run lint
npm run build
npm run start
```

Run these from `apps/backend`:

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
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

Do not put `MONGODB_URI`, `NORTHFLANK_API_TOKEN`, connection strings, API keys, or other secrets in the frontend. Those belong in backend-only environment files.

Backend env example:

```env
PORT=3001
CORS_ORIGIN=http://localhost:3000
REPORTING_TIMEZONE=Asia/Jakarta
MONGODB_URI=mongodb+srv://user:password@cluster.example.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB_NAME=bai_farm
MONGODB_USERS_COLLECTION=users
MONGODB_USER_SIGNUP_DATE_FIELD=createdAt
MONGODB_USER_LAST_ACTIVE_FIELD=lastActiveAt
NORTHFLANK_API_TOKEN=replace-with-server-token
NORTHFLANK_PROJECT_ID=replace-with-project-id
NORTHFLANK_SERVICE_ID=replace-with-service-id
```

Optional backend env:

```env
MONGODB_API_KEY_CLAIMS_COLLECTION=api_key_claims
MONGODB_API_KEY_CLAIM_FIELD=apiKeyClaimedAt
NORTHFLANK_TEAM_ID=replace-with-team-id
```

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

apps/backend/
  src/
    services/
      dashboard.ts
      mongodb-dashboard.ts
      northflank-dashboard.ts
    config.ts
    date-utils.ts
    server.ts
    types.ts
  .env.example
  package.json
```

## Backend Contract

The frontend consumes the backend response shaped like this:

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

Current backend behavior:

- Without `MONGODB_URI`, user counts return `0`, API key claims return `null`, and recent users returns `[]`.
- Without Northflank env, CPU/RAM return `null`, service status returns `unknown`, and chart data returns `[]`.
- API key claim totals are intentionally configurable because the issue does not define the final schema yet.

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

Before pushing backend changes:

```bash
cd apps/backend
npm run lint
npm run build
```
