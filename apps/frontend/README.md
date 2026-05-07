# Nortflank Monitoring Dashboard - Frontend

A modern, real-time monitoring dashboard built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui for monitoring Nortflank infrastructure and application metrics.

## 🎯 Quick Start

### Prerequisites

- Node.js 18+ (recommended: 20 LTS)
- npm, yarn, pnpm, or bun

### Installation

1. **Navigate to frontend directory**

```bash
cd apps/frontend
```

2. **Install dependencies**

```bash
npm install
```

3. **Run development server**

```bash
npm run dev
```

4. **Open in browser**

Navigate to [http://localhost:3000](http://localhost:3000)

The dashboard will automatically load with mock data showing:
- 6 summary cards (Users, CPU, Memory, etc.)
- 24-hour CPU/Memory usage chart
- Recent user signups table
- Service health status indicator

## 📚 Project Structure

```
apps/frontend/
├── app/
│   ├── dashboard/
│   │   └── page.tsx              # Main dashboard page
│   ├── layout.tsx                # Root layout with header/footer
│   ├── page.tsx                  # Root redirect to /dashboard
│   └── globals.css               # Global Tailwind styles
├── components/
│   ├── dashboard/
│   │   ├── summary-cards.tsx         # Metric cards component
│   │   ├── metrics-chart.tsx         # CPU/Memory chart
│   │   ├── recent-users-table.tsx    # Users table
│   │   ├── service-status-badge.tsx  # Status indicator
│   │   ├── dashboard-skeleton.tsx    # Loading skeletons
│   │   └── empty-error-state.tsx     # Error handling
│   └── ui/                       # shadcn/ui components
├── types/
│   └── dashboard.ts              # TypeScript interfaces
├── lib/
│   ├── mock-dashboard.ts         # Mock data generator
│   └── utils.ts                  # Utility functions
├── public/                        # Static assets
├── .env.example                  # Environment template
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json
```

## 🚀 Development

### Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Lint and fix issues
npm run lint -- --fix
```

### Development Notes

**Windows Users**: You might see a warning about `@next/swc-win32-x64-msvc` bindings. This is harmless - Next.js automatically falls back to WASM bindings which work perfectly. The dev server runs normally.

```
⚠ Attempted to load @next/swc-win32-x64-msvc... 
  → This is OK, WASM bindings are being used instead
✓ Ready in 359ms
```

## 📊 Features

### Dashboard Metrics

- **Total Users** - Count of all registered users
- **Active Today** - Users active in the last 24 hours
- **Signup Today** - New user signups
- **API Key Claims** - (Coming soon)
- **CPU Usage** - Current CPU usage percentage
- **Memory Usage** - Current memory usage percentage
- **Service Status** - Health indicator (Healthy/Warning/Down)

### UI Components

- 6 responsive summary cards with trends
- 24-hour CPU & Memory usage chart (Recharts)
- Recent users table (max 10 users)
- Loading states with skeleton components
- Error state with retry functionality
- Empty state handling
- Responsive design (mobile/tablet/desktop)

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **Linting**: ESLint

## 📁 Configuration Files

### `.env.example`

Template for environment variables. Create `.env.local` for local development:

```env
NEXT_PUBLIC_APP_NAME="Nortflank Monitoring Dashboard"
# Future: NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

**Important**: Do not commit sensitive data. Use `.env.local` for local secrets.

## 🔄 Mock Data

The dashboard currently uses mock data from `lib/mock-dashboard.ts`:

```typescript
// Generate 24-hour CPU/Memory metrics
generateMockChartData()

// Generate 10 sample users
generateMockUsers()

// Main dashboard data
mockDashboardData
```

### Replacing Mock Data with Real API

When the backend is ready, update `lib/mock-dashboard.ts`:

```typescript
// Current (mock)
export async function fetchDashboardData(): Promise<DashboardData> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockDashboardData;
}

// Future (real API)
export async function fetchDashboardData(): Promise<DashboardData> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/dashboard`
  );
  if (!response.ok) throw new Error('Failed to fetch dashboard data');
  return response.json();
}
```

## 📱 Responsive Design

The dashboard is fully responsive:

- **Mobile** (320px - 640px) - Single column, stacked layouts
- **Tablet** (641px - 1024px) - 2-3 column grids
- **Desktop** (1025px+) - Full 6-column grid

All components use Tailwind's responsive breakpoints (`sm:`, `md:`, `lg:`, `xl:`).

## 🔐 Environment Variables

Create `.env.local` file in `apps/frontend/`:

```bash
# Frontend public variables (safe to expose)
NEXT_PUBLIC_APP_NAME="Nortflank Monitoring Dashboard"

# Future backend integration (uncomment when ready)
# NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

**Security Note**: 
- Only variables prefixed with `NEXT_PUBLIC_` are exposed to browser
- Sensitive data (tokens, API keys) MUST NOT be in frontend
- Use backend-only environment variables for secrets

## 🔗 Integration Roadmap

### Phase 1: Frontend Foundation ✅
- Dashboard UI with mock data
- TypeScript type definitions
- Component library setup
- Responsive design

### Phase 2: Backend Integration (Upcoming)
- Connect to MongoDB for user metrics
- Integrate Northflank API for infrastructure data
- Create API endpoints for dashboard
- Real-time data fetching

### Phase 3: Advanced Features (Future)
- WebSocket for real-time updates
- Alerting and notifications
- Advanced analytics
- Admin authentication

## 📚 Documentation & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Recharts Docs](https://recharts.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🐛 Troubleshooting

### Dev Server Won't Start

**Issue**: Port 3000 already in use
```bash
# Use different port
npm run dev -- -p 3001
```

**Issue**: Module not found errors
```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install
```

### SWC Warning on Windows

**Issue**: `Attempted to load @next/swc-win32-x64-msvc`

This is a harmless warning. Next.js automatically uses WASM bindings instead.
Development works normally - the warning can be safely ignored.

## 📄 License

Part of the Nortflank Monitoring Initiative.

## 🤝 Contributing

When contributing:

1. Follow TypeScript strict mode
2. Use Tailwind CSS for styling
3. Keep components small and focused
4. Add proper error handling
5. Update documentation

## 📞 Support

For issues or questions:
- Check this README first
- Review code comments and types
- Check GitHub Issues: https://github.com/hajilok/pencatatatan-server-nortflank-mongodb/issues

---

**Status**: ✅ Production-ready (frontend foundation)  
**Last Updated**: May 8, 2026  
**Version**: 1.0.0
