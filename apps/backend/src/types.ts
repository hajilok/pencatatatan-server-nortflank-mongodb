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

export interface ChartDataPoint {
  timestamp: string;
  time: string;
  cpu: number;
  memory: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  signupDate: string;
  status: "active" | "inactive";
}

export interface DashboardData {
  summary: DashboardSummary;
  chartData: ChartDataPoint[];
  recentUsers: User[];
  lastUpdated: string;
}

export interface UserDashboardMetrics {
  totalUsers: number;
  activeToday: number;
  signupToday: number;
  totalApiKeyClaims: number | null;
  recentUsers: User[];
}

export interface InfrastructureMetrics {
  cpuUsagePercent: number | null;
  memoryUsagePercent: number | null;
  serviceStatus: ServiceStatus;
  chartData: ChartDataPoint[];
}
