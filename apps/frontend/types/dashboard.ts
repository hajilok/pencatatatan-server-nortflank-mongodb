/**
 * Dashboard Summary - Main metrics data structure
 * This type will be used for API integration in the future
 */
export type ServiceStatus = "healthy" | "warning" | "down" | "unknown";

export interface DashboardSummary {
  totalUsers: number;
  activeToday: number;
  signupToday: number;
  totalApiKeyClaims: number | null;
  cpuUsagePercent: number | null;
  memoryUsagePercent: number | null;
  serviceStatus: ServiceStatus;
}

/**
 * Chart Data - For CPU/RAM historical data
 * Represents metrics over time (hourly)
 */
export interface ChartDataPoint {
  timestamp: string; // ISO string or formatted time
  cpu: number; // percentage 0-100
  memory: number; // percentage 0-100
}

/**
 * User Data - For recent users table
 */
export interface User {
  id: string;
  email: string;
  name: string;
  signupDate: string; // ISO string
  status: "active" | "inactive";
}

/**
 * Dashboard Page Data - Complete dashboard state
 */
export interface DashboardData {
  summary: DashboardSummary;
  chartData: ChartDataPoint[];
  recentUsers: User[];
  lastUpdated: string; // ISO string
}

/**
 * API Response types for future backend integration
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}
