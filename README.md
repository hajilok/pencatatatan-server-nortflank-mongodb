# Nortflank Monitoring Dashboard

A modern, real-time monitoring dashboard built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui for monitoring Nortflank infrastructure and application metrics.

## 🎯 Project Overview

This is a monorepo project that contains:

- **Frontend** (`/apps/frontend`) - Next.js dashboard application
- **Backend** (`/apps/backend`) - Coming soon - Node.js/Express API (future integration)

### Current Status

✅ **Phase 1: Frontend Foundation** - Complete
- Dashboard UI with mock data
- Real-time metrics visualization
- User signup tracking
- Infrastructure monitoring interface
- Ready for backend API integration

⏳ **Phase 2: Backend Integration** - Pending
- MongoDB integration for user data
- Nortflank API integration for infrastructure metrics
- API endpoints for dashboard data

## 📋 Features

### Dashboard Metrics

The dashboard displays the following metrics:

- **Total Users** - Count of all registered users
- **Active Today** - Users active in the last 24 hours
- **Signup Today** - New user signups in the last 24 hours
- **API Key Claims** - Total API keys claimed (when available)
- **CPU Usage** - Current CPU usage percentage from Nortflank
- **Memory Usage** - Current memory usage percentage from Nortflank
- **Service Status** - Health status indicator (Healthy/Warning/Down)

### Charts & Visualizations

- **24-Hour Resource Chart** - CPU and memory usage trends over the last 24 hours
- **Recent Signups Table** - List of the 10 most recent user signups
- **Loading States** - Skeleton loading indicators during data fetch
- **Error States** - User-friendly error messages with retry functionality

## 🛠️ Tech Stack

### Frontend

- **Framework**: [Next.js 15+](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Future Backend Integration

- **Runtime**: Node.js
- **Database**: MongoDB
- **API**: RESTful API with Nortflank integration
- **Containerization**: Docker & Docker Compose

## 📦 Installation

### Prerequisites

- Node.js 18+ (recommended: 20 LTS)
- npm, yarn, pnpm, or bun

### Frontend Setup

1. **Clone the repository**

```bash
git clone https://github.com/hajilok/pencatatatan-server-nortflank-mongodb.git
cd pencatatatan-server-nortflank-mongodb
```

2. **Navigate to frontend directory**

```bash
cd apps/frontend
```

3. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

4. **Run development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. **Open in browser**

Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

The app will automatically redirect to `/dashboard` where you can see the monitoring dashboard with mock data.

## 🚀 Development

### Project Structure

```
apps/frontend/
├── app/                          # Next.js App Router
│   ├── dashboard/
│   │   └── page.tsx              # Dashboard page
│   ├── layout.tsx                # Root layout with header/footer
│   ├── page.tsx                  # Root page (redirects to dashboard)
│   └── globals.css               # Global Tailwind styles
├── components/
│   ├── dashboard/
│   │   ├── summary-cards.tsx      # Summary metrics cards
│   │   ├── metrics-chart.tsx      # CPU/Memory chart
│   │   ├── recent-users-table.tsx # Recent users table
│   │   ├── dashboard-skeleton.tsx # Loading states
│   │   └── empty-error-state.tsx  # Empty & error states
│   └── ui/                        # shadcn/ui components
├── types/
│   └── dashboard.ts              # TypeScript interfaces
├── lib/
│   ├── mock-dashboard.ts         # Mock data generator
│   └── utils.ts                  # Utility functions
├── public/                        # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── .env.example                  # Environment variables template
```

### Development Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Lint and fix
npm run lint -- --fix
```

### TypeScript Interfaces

The project uses well-defined TypeScript interfaces for type safety. Check `types/dashboard.ts` for the data contract:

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
```

### Mock Data

Mock data is generated in `lib/mock-dashboard.ts`. The `fetchDashboardData()` function:

- Simulates a 500ms network delay
- Generates 24-hour CPU/memory metrics
- Creates 10 sample users
- Can be easily replaced with real API calls

**To replace mock data with real API:**

```typescript
// Before (current)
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

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:

- **Mobile** (320px - 640px)
- **Tablet** (641px - 1024px)
- **Desktop** (1025px+)

Components use Tailwind's responsive breakpoints (`sm:`, `md:`, `lg:`, `xl:`) for optimal layout adaptation.

## 🔐 Environment Variables

Create a `.env.local` file in `apps/frontend/` for local development:

```bash
# Local environment variables (not committed)
NEXT_PUBLIC_APP_NAME="Nortflank Monitoring Dashboard"
# NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

**Important Notes:**

- Prefix `NEXT_PUBLIC_` makes variables accessible in the browser
- Do NOT expose sensitive data (tokens, API keys, connection strings) to the frontend
- Sensitive variables like `MONGODB_URI` and `NORTHFLANK_API_TOKEN` must be backend-only
- See `.env.example` for all available options

## 🔗 Future Backend Integration

When the backend is ready, the frontend will integrate with:

### Northflank API

- [Northflank API Documentation](https://northflank.com/docs/v1/api/introduction)
- Used to fetch CPU, memory, and service status
- Requires Nortflank project ID and API token (backend-stored)

### MongoDB

- [MongoDB Documentation](https://www.mongodb.com/docs/)
- Database: `bai_farm`
- Collections: `users` (and others)
- Used to fetch user metrics (total, active, signups)

### API Response Contract

The backend API should return data matching this structure:

```typescript
interface DashboardData {
  summary: DashboardSummary;
  chartData: ChartDataPoint[];
  recentUsers: User[];
  lastUpdated: string;
}
```

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Installation](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [shadcn/ui Installation](https://ui.shadcn.com/docs/installation/next)
- [Recharts Documentation](https://recharts.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## ✅ Acceptance Criteria - Completed

- ✅ Next.js frontend runs locally with `npm run dev`
- ✅ Tailwind CSS and shadcn/ui installed and working
- ✅ Dashboard has responsive layout (mobile/tablet/desktop)
- ✅ Displays mock data for all key metrics
- ✅ CPU/RAM chart with 24-hour historical data
- ✅ Recent users table with 10 sample users
- ✅ Loading states with skeleton components
- ✅ Empty state and error state UI
- ✅ TypeScript interfaces defined for data contract
- ✅ `.env.example` created without sensitive data
- ✅ README documentation added
- ✅ Build and lint without errors
- ✅ No real MongoDB or Northflank connections in this phase
- ✅ No secrets exposed to frontend

## 🚧 Out of Scope (Current Phase)

- MongoDB real integration
- Northflank API real integration
- Admin/dashboard authentication
- Realtime WebSocket monitoring
- Alerting and notifications
- Production deployment
- Advanced analytics
- Data write/update operations

These features will be implemented in future phases when the backend infrastructure is ready.

## 🤝 Contributing

When contributing to this project:

1. Follow the TypeScript strict mode rules
2. Use Tailwind CSS utility classes for styling
3. Keep components small and focused
4. Add proper error handling
5. Update documentation for new features
6. Test responsive design across breakpoints

## 📄 License

This project is part of the Nortflank Monitoring Initiative.

## 📞 Support

For issues, questions, or feature requests, please open an issue on GitHub:
[GitHub Issues](https://github.com/hajilok/pencatatatan-server-nortflank-mongodb/issues)

## 🎉 Getting Started Checklist

- [ ] Clone the repository
- [ ] Install dependencies with `npm install`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000 in browser
- [ ] Explore the dashboard with mock data
- [ ] Review the code structure and TypeScript types
- [ ] Check `components/dashboard/` for UI components
- [ ] Read through `lib/mock-dashboard.ts` to understand data flow
- [ ] Review `types/dashboard.ts` for data contracts
- [ ] Plan backend integration when ready

---

**Last Updated**: May 8, 2026
**Version**: 1.0.0 (Frontend Foundation)
