/**
 * Dashboard Data Types
 * 
 * These interfaces define the contract for dashboard data.
 * They are designed to be easily replaced with real API responses
 * when the backend integration is ready.
 */

/**
 * Summary metrics for the dashboard
 */
export interface DashboardSummary {
  totalUsers: number;
  activeToday: number;
  signupToday: number;
  totalApiKeyClaims: number | null;
  cpuUsagePercent: number | null;
  memoryUsagePercent: number | null;
  serviceStatus: "healthy" | "warning" | "down" | "unknown";
}

/**
 * Data point for historical metrics (CPU, RAM, etc.)
 */
export interface ChartDataPoint {
  timestamp: string;
  time: string;
  cpu: number;
  memory: number;
}

/**
 * User record for recent signups table
 */
export interface User {
  id: string;
  email: string;
  name: string;
  signupDate: string;
  status: "active" | "inactive";
}

/**
 * Complete dashboard data response
 */
export interface DashboardData {
  summary: DashboardSummary;
  chartData: ChartDataPoint[];
  recentUsers: User[];
  lastUpdated: string;
}

/**
 * Status badge type
 */
export type StatusType = "healthy" | "warning" | "down" | "unknown";

/**
 * Card metric configuration for reusability
 */
export interface MetricCardConfig {
  title: string;
  value: string | number | null;
  unit?: string;
  icon: React.ReactNode;
  status?: StatusType;
  loading?: boolean;
  error?: boolean;
}
