# Nortflank Monitoring Dashboard - Frontend

A modern monitoring dashboard built with **Next.js 15+**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui** for tracking Nortflank infrastructure and application metrics.

## Features

### Dashboard Metrics
- **Total Users** - Count of all registered users
- **Active Today** - Users active in the last 24 hours
- **Signup Today** - New user signups in the last 24 hours
- **API Key Claims** - Total API keys claimed (when available)
- **CPU Usage** - Current CPU usage percentage
- **Memory Usage** - Current memory usage percentage
- **Service Status** - Health status indicator (Healthy/Warning/Down)

### Visualizations
- **24-Hour Resource Chart** - CPU and memory usage trends using Recharts
- **Recent Signups Table** - List of the 10 most recent user signups
- **Loading States** - Skeleton loading indicators during data fetch
- **Error States** - User-friendly error messages with retry functionality

## Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/) (strict mode)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Project Structure

```
apps/frontend/
├── app/                              # Next.js App Router
│   ├── dashboard/
│   │   └── page.tsx                 # Dashboard page
│   ├── layout.tsx                   # Root layout with metadata
│   ├── page.tsx                     # Root page (redirects to /dashboard)
│   └── globals.css                  # Global Tailwind styles
├── components/
│   ├── dashboard/
│   │   ├── summary-cards.tsx         # Metric cards component
│   │   ├── metrics-chart.tsx         # CPU/Memory chart component
│   │   ├── recent-users-table.tsx    # Recent users table component
│   │   ├── dashboard-skeleton.tsx    # Loading state skeleton
│   │   └── empty-error-state.tsx     # Empty and error state UI
│   └── ui/                           # shadcn/ui components
├── types/
│   └── dashboard.ts                 # TypeScript interfaces for data contract
├── lib/
│   ├── mock-dashboard.ts            # Mock data generator
│   └── utils.ts                     # Utility functions
├── public/                           # Static assets
├── package.json
├── tsconfig.json                    # TypeScript configuration
├── tailwind.config.ts               # Tailwind CSS configuration
├── next.config.ts                   # Next.js configuration
├── components.json                  # shadcn/ui configuration
└── .env.example                     # Environment variables template
```

## Prerequisites

- **Node.js 18+** (recommended: 20 LTS)
- **npm**, **yarn**, **pnpm**, or **bun** for package management

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/hajilok/pencatatatan-server-nortflank-mongodb.git
cd pencatatatan-server-nortflank-mongodb/apps/frontend
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### 3. Set Environment Variables

Create a `.env.local` file based on `.env.example`:

```bash
cp .env.example .env.local
```

Edit `.env.local` if you want to customize the app name or API base URL (for future backend integration).

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

The app automatically redirects to `/dashboard` where you can see the monitoring dashboard with mock data.

## Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Run ESLint and fix issues
npm run lint -- --fix
```

## TypeScript Interfaces

The project uses well-defined TypeScript interfaces for type safety. Key interfaces are defined in `types/dashboard.ts`:

```typescript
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

Currently, the dashboard uses mock data for development and testing. The `fetchDashboardData()` function in `lib/mock-dashboard.ts`:

- Simulates a 500ms network delay
- Generates 24-hour CPU/memory metrics with random data
- Creates 10 sample user records
- Can be easily replaced with real API calls

### Replace Mock Data with Real API

When the backend is ready, replace the mock data function:

```typescript
// Before (current - in lib/mock-dashboard.ts)
export async function fetchDashboardData(): Promise<DashboardData> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockDashboardData;
}

// After (future - with backend)
export async function fetchDashboardData(): Promise<DashboardData> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/dashboard`
  );
  if (!response.ok) throw new Error('Failed to fetch dashboard data');
  return response.json();
}
```

## Responsive Design

The dashboard is fully responsive with optimizations for:

- **Mobile** (320px - 640px)
- **Tablet** (641px - 1024px)
- **Desktop** (1025px+)

All components use Tailwind's responsive breakpoints (`sm:`, `md:`, `lg:`, `xl:`).

## Environment Variables

### `.env.example` (Template)

```bash
# Application name
NEXT_PUBLIC_APP_NAME="Nortflank Monitoring Dashboard"

# API Base URL (for future backend integration)
# NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

**Important Notes:**
- Variables prefixed with `NEXT_PUBLIC_` are accessible in the browser
- Do NOT expose sensitive data (API keys, tokens, connection strings) to the frontend
- Backend-only secrets like `MONGODB_URI` and `NORTHFLANK_API_TOKEN` should never be added here
- These should be stored in the backend `.env.local`

## Future Backend Integration

The frontend is prepared for seamless integration with the backend when ready.

### Expected API Endpoint

The backend should provide a `/api/dashboard` endpoint that returns:

```json
{
  "summary": {
    "totalUsers": 1542,
    "activeToday": 287,
    "signupToday": 34,
    "totalApiKeyClaims": 156,
    "cpuUsagePercent": 42,
    "memoryUsagePercent": 58,
    "serviceStatus": "healthy"
  },
  "chartData": [
    {
      "timestamp": "2026-05-08T12:00:00Z",
      "time": "12:00",
      "cpu": 42,
      "memory": 58
    }
    // ... more data points for 24 hours
  ],
  "recentUsers": [
    {
      "id": "user_1",
      "email": "john.doe@example.com",
      "name": "John Doe",
      "signupDate": "May 8, 14:30",
      "status": "active"
    }
    // ... up to 10 users
  ],
  "lastUpdated": "2026-05-08T14:35:00Z"
}
```

### Integration Steps

1. Update `NEXT_PUBLIC_API_BASE_URL` in `.env.local`
2. Modify `lib/mock-dashboard.ts` to call the real API
3. The dashboard components will work without any changes

### Northflank API Reference
- [Northflank API Documentation](https://northflank.com/docs/v1/api/introduction)

### MongoDB Reference
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- Database: `bai_farm`
- Collections: `users` (and others)

## Acceptance Criteria - Completed ✅

- ✅ Next.js frontend runs locally with `npm run dev`
- ✅ TypeScript with strict mode enabled
- ✅ Tailwind CSS and shadcn/ui installed and configured
- ✅ Dashboard has responsive layout (mobile/tablet/desktop)
- ✅ Displays mock data for all key metrics
- ✅ CPU/RAM chart with 24-hour historical data
- ✅ Recent users table with 10 sample users
- ✅ Loading states with skeleton components
- ✅ Empty state and error state UI with retry functionality
- ✅ TypeScript interfaces defined for future backend integration
- ✅ `.env.example` created without sensitive data
- ✅ ESLint configured and no errors
- ✅ Production build succeeds without errors
- ✅ No real MongoDB or Northflank API connections in this phase
- ✅ No secrets or tokens exposed to frontend

## Out of Scope (Current Phase)

The following features are intentionally deferred for future development:

- MongoDB real data integration
- Northflank API real data integration
- Authentication/Authorization (admin login)
- Real-time WebSocket monitoring
- Alerting and notifications
- Production deployment
- Advanced analytics and reporting
- Data write/update operations

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:

```bash
npm run dev -- -p 3001
```

### Build Errors

Clear the `.next` cache and rebuild:

```bash
rm -rf .next
npm run build
```

### Import Errors

Ensure you're running the dev server from the correct directory:

```bash
cd apps/frontend
npm run dev
```

## Contributing

When contributing to the frontend:

1. Follow TypeScript strict mode rules
2. Use Tailwind CSS utility classes for styling
3. Keep components small and focused
4. Add proper error handling and loading states
5. Test responsive design across all breakpoints
6. Run `npm run lint` before committing
7. Run `npm run build` to verify production build

## Documentation References

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [shadcn/ui Installation](https://ui.shadcn.com/docs/installation/next)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Recharts Documentation](https://recharts.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Lucide Icons](https://lucide.dev/)

## Support

For issues, questions, or feature requests:

1. Check [GitHub Issues](https://github.com/hajilok/pencatatatan-server-nortflank-mongodb/issues)
2. Review the documentation in this README
3. Check the `/lib/mock-dashboard.ts` to understand the data flow
4. Review `/types/dashboard.ts` for data contracts

## Getting Started Checklist

- [ ] Clone the repository
- [ ] Navigate to `apps/frontend`
- [ ] Install dependencies: `npm install`
- [ ] Copy `.env.example` to `.env.local`: `cp .env.example .env.local`
- [ ] Run development server: `npm run dev`
- [ ] Open [http://localhost:3000](http://localhost:3000) in your browser
- [ ] Verify dashboard displays with mock data
- [ ] Review component structure in `components/dashboard/`
- [ ] Review data contract in `types/dashboard.ts`
- [ ] Review mock data generator in `lib/mock-dashboard.ts`
- [ ] Run `npm run lint` to check for any linting issues
- [ ] Run `npm run build` to verify production build

## Version History

### v1.0.0 (May 8, 2026) - Frontend Foundation
- Initial frontend setup with Next.js, TypeScript, Tailwind CSS, and shadcn/ui
- Dashboard page with mock data
- Summary cards for key metrics
- 24-hour resource usage chart
- Recent signups table
- Loading, empty, and error states
- Fully responsive design
- Production build configuration
- TypeScript interfaces for backend integration

---

**Project Status**: Phase 1 - Frontend Foundation ✅ Complete

**Next Phase**: Backend Integration (MongoDB & Northflank API)

**Last Updated**: May 8, 2026
