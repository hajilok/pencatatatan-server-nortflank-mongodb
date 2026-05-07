import { DashboardData, ChartDataPoint, User } from "@/types/dashboard";

/**
 * Generate mock chart data for the last 24 hours
 * Returns hourly data points
 */
function generateMockChartData(): ChartDataPoint[] {
  const now = new Date();
  const data: ChartDataPoint[] = [];

  // Generate 24 hourly data points
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hour = time.getHours();

    // Generate realistic-looking CPU and memory usage
    // Higher usage during business hours
    const baselineCpu = 20 + Math.random() * 20;
    const baselineMemory = 40 + Math.random() * 20;

    const cpuVariation = hour >= 9 && hour <= 17 ? 30 : 10; // Business hours have more variation
    const memoryVariation = hour >= 9 && hour <= 17 ? 20 : 10;

    const cpu = Math.min(
      100,
      Math.max(
        5,
        baselineCpu + (Math.random() - 0.5) * cpuVariation
      )
    );
    const memory = Math.min(
      100,
      Math.max(
        10,
        baselineMemory + (Math.random() - 0.5) * memoryVariation
      )
    );

    data.push({
      timestamp: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      cpu: Math.round(cpu * 10) / 10,
      memory: Math.round(memory * 10) / 10,
    });
  }

  return data;
}

/**
 * Generate mock recent users data
 * Returns max 10 users
 */
function generateMockUsers(): User[] {
  const names = [
    "John Doe",
    "Jane Smith",
    "Michael Johnson",
    "Sarah Williams",
    "Robert Brown",
    "Emily Davis",
    "David Wilson",
    "Lisa Anderson",
    "James Martinez",
    "Jennifer Taylor",
  ];

  const users: User[] = names.map((name, index) => {
    const signupDate = new Date();
    signupDate.setDate(signupDate.getDate() - Math.floor(Math.random() * 30));

    return {
      id: `user_${index + 1}`,
      name,
      email: `${name.toLowerCase().replace(" ", ".")}@example.com`,
      signupDate: signupDate.toISOString(),
      status: Math.random() > 0.3 ? "active" : "inactive",
    };
  });

  return users;
}

/**
 * Mock dashboard data
 * This data will be replaced with real API calls when backend is ready
 */
export const mockDashboardData: DashboardData = {
  summary: {
    totalUsers: 1250,
    activeToday: 342,
    signupToday: 28,
    totalApiKeyClaims: null, // Will be filled when data is available
    cpuUsagePercent: 45,
    memoryUsagePercent: 62,
    serviceStatus: "healthy",
  },
  chartData: generateMockChartData(),
  recentUsers: generateMockUsers(),
  lastUpdated: new Date().toISOString(),
};

/**
 * Simulate fetching dashboard data
 * This function structure allows easy replacement with real API call
 *
 * Future: Replace this with actual API call
 * const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/dashboard`);
 */
export async function fetchDashboardData(): Promise<DashboardData> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return mockDashboardData;
}

/**
 * Simulate fetching with error state
 * Useful for testing error handling UI
 */
export async function fetchDashboardDataWithError(): Promise<DashboardData> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  throw new Error("Failed to fetch dashboard data");
}
