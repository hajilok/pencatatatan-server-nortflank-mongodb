import { getUserDashboardMetrics } from "./mongodb-dashboard.js";
import { getInfrastructureMetrics } from "./northflank-dashboard.js";
import type { DashboardData } from "../types.js";

export async function getDashboardData(): Promise<DashboardData> {
  const [users, infrastructure] = await Promise.all([
    getUserDashboardMetrics(),
    getInfrastructureMetrics(),
  ]);

  return {
    summary: {
      totalUsers: users.totalUsers,
      activeToday: users.activeToday,
      signupToday: users.signupToday,
      totalApiKeyClaims: users.totalApiKeyClaims,
      cpuUsagePercent: infrastructure.cpuUsagePercent,
      memoryUsagePercent: infrastructure.memoryUsagePercent,
      serviceStatus: infrastructure.serviceStatus,
    },
    chartData: infrastructure.chartData,
    recentUsers: users.recentUsers,
    lastUpdated: new Date().toISOString(),
  };
}
