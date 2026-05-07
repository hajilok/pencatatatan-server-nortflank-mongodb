# Nortflank Monitoring Dashboard - Frontend

This is the frontend foundation for the Nortflank monitoring dashboard. It uses mock data only. Real MongoDB and Northflank integration is intentionally deferred to a later backend phase.

## Features

- Dashboard summary cards for total users, active users, signups, API key claims, CPU, memory, and service status
- 24-hour mock CPU and memory chart
- Recent signups table with mock users
- Loading state with shadcn skeletons
- Empty and error states
- TypeScript interfaces for the future backend contract
- `.env.example` with frontend-safe placeholder values

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Recharts
- Lucide React

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000) and redirects to `/dashboard`.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Environment Variables

`.env.example` contains only frontend-safe placeholders:

```env
NEXT_PUBLIC_APP_NAME="Nortflank Monitoring Dashboard"
# NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

Do not add backend secrets to frontend env files. `MONGODB_URI`, `NORTHFLANK_API_TOKEN`, connection strings, and private API keys must stay in backend-only env files.

## Project Structure

```text
app/
  dashboard/page.tsx
  layout.tsx
  page.tsx
  globals.css
components/
  dashboard/
    dashboard-skeleton.tsx
    empty-error-state.tsx
    metrics-chart.tsx
    recent-users-table.tsx
    summary-cards.tsx
  ui/
lib/
  mock-dashboard.ts
  utils.ts
types/
  dashboard.ts
.env.example
```

## Data Contract

The mock data is shaped to match the future backend response.

```ts
interface DashboardSummary {
  totalUsers: number;
  activeToday: number;
  signupToday: number;
  totalApiKeyClaims: number | null;
  cpuUsagePercent: number | null;
  memoryUsagePercent: number | null;
  serviceStatus: "healthy" | "warning" | "down" | "unknown";
}

interface ChartDataPoint {
  timestamp: string;
  time: string;
  cpu: number;
  memory: number;
}

interface User {
  id: string;
  email: string;
  name: string;
  signupDate: string;
  status: "active" | "inactive";
}

interface DashboardData {
  summary: DashboardSummary;
  chartData: ChartDataPoint[];
  recentUsers: User[];
  lastUpdated: string;
}
```

## Mock Data

Mock data lives in `lib/mock-dashboard.ts`. It simulates a short loading delay, generates 24 hours of CPU and memory points, and creates 10 recent users.

When the backend is ready, replace `fetchDashboardData()` with a fetch to the backend endpoint. Keep the backend responsible for MongoDB and Northflank secrets.

## Future Backend Integration

Out of scope for this frontend phase:

- MongoDB real integration
- Northflank API real integration
- Backend dashboard endpoint
- Auth
- Realtime monitoring
- Alerts
- Production deployment

Expected future backend data sources:

- MongoDB database `bai_farm`, collection `users`
- Northflank API for infrastructure metrics

## Verification

```bash
npm run lint
npm run build
```

Both commands should pass before pushing changes.
