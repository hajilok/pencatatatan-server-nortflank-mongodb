/**
 * Mock Dashboard Data
 * 
 * This file contains mock data for development and testing.
 * In production, these functions will be replaced with real API calls
 * to the backend, MongoDB, and Northflank API.
 */

import { DashboardData, ChartDataPoint, User } from "@/types/dashboard";

async function fetchDashboardDataFromApi(): Promise<DashboardData | null> {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");

  if (!apiBaseUrl) {
    return null;
  }

  const response = await fetch(`${apiBaseUrl}/dashboard`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Backend API returned ${response.status}`);
  }

  return response.json();
}

/**
 * Generate mock chart data for the last 24 hours
 */
function generateChartData(): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hour = time.getHours().toString().padStart(2, "0");
    const minute = time.getMinutes().toString().padStart(2, "0");

    data.push({
      timestamp: time.toISOString(),
      time: `${hour}:${minute}`,
      cpu: Math.floor(Math.random() * 40 + 20), // 20-60%
      memory: Math.floor(Math.random() * 35 + 35), // 35-70%
    });
  }

  return data;
}

/**
 * Generate mock recent users data
 */
function generateRecentUsers(): User[] {
  const firstNames = [
    "John",
    "Jane",
    "Michael",
    "Sarah",
    "David",
    "Emma",
    "Robert",
    "Lisa",
    "James",
    "Maria",
  ];
  const lastNames = [
    "Smith",
    "Johnson",
    "Williams",
    "Brown",
    "Jones",
    "Garcia",
    "Miller",
    "Davis",
    "Rodriguez",
    "Martinez",
  ];

  const users: User[] = [];
  const now = new Date();

  for (let i = 0; i < 10; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const signupDate = new Date(
      now.getTime() - Math.random() * 24 * 60 * 60 * 1000
    );

    users.push({
      id: `user_${i + 1}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
      name: `${firstName} ${lastName}`,
      signupDate: signupDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: Math.random() > 0.2 ? "active" : "inactive",
    });
  }

  return users;
}

/**
 * Mock dashboard summary
 */
const mockDashboardSummary = {
  totalUsers: 1542,
  activeToday: 287,
  signupToday: 34,
  totalApiKeyClaims: 156,
  cpuUsagePercent: 42,
  memoryUsagePercent: 58,
  serviceStatus: "healthy" as const,
};

/**
 * Fetch dashboard data with mock data
 * Simulates network delay for realistic UX testing
 *
 * This function will be replaced with actual API calls when backend is ready:
 * ```
 * export async function fetchDashboardData(): Promise<DashboardData> {
 *   const response = await fetch(
 *     `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/dashboard`
 *   );
 *   if (!response.ok) throw new Error('Failed to fetch dashboard data');
 *   return response.json();
 * }
 * ```
 */
export async function fetchDashboardData(): Promise<DashboardData> {
  const apiData = await fetchDashboardDataFromApi();

  if (apiData) {
    return apiData;
  }

  // Simulate network delay (500ms)
  await new Promise((resolve) => setTimeout(resolve, 500));

  const chartData = generateChartData();
  const recentUsers = generateRecentUsers();

  return {
    summary: mockDashboardSummary,
    chartData,
    recentUsers,
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Fetch dashboard data with potential error
 * Used for testing error states
 */
export async function fetchDashboardDataWithError(): Promise<DashboardData> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  throw new Error("Failed to fetch dashboard data");
}
