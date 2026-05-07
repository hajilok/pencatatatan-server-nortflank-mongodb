"use client";

import { useState, useEffect } from "react";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { MetricsChart } from "@/components/dashboard/metrics-chart";
import { RecentUsersTable } from "@/components/dashboard/recent-users-table";
import {
  SummaryCardsSkeleton,
  MetricsChartSkeleton,
  RecentUsersTableSkeleton,
} from "@/components/dashboard/dashboard-skeleton";
import { ErrorState } from "@/components/dashboard/empty-error-state";
import { ServiceStatusBadge } from "@/components/dashboard/service-status-badge";
import { fetchDashboardData } from "@/lib/mock-dashboard";
import { DashboardData } from "@/types/dashboard";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const dashboardData = await fetchDashboardData();
        setData(dashboardData);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Failed to load dashboard data";
        setError(message);
        console.error("Dashboard error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    const retryLoad = async () => {
      try {
        const dashboardData = await fetchDashboardData();
        setData(dashboardData);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Failed to load dashboard data";
        setError(message);
      } finally {
        setLoading(false);
      }
    };
    retryLoad();
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-muted-foreground">
            Welcome to your Nortflank monitoring dashboard. Real-time metrics and
            insights for your infrastructure.
          </p>
        </div>
        {data?.summary && (
          <ServiceStatusBadge status={data.summary.serviceStatus} />
        )}
      </div>

      {/* Error State */}
      {error && <ErrorState message={error} onRetry={handleRetry} />}

      {/* Loading State */}
      {loading ? (
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Key Metrics</h3>
            <SummaryCardsSkeleton />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <MetricsChartSkeleton />
            <RecentUsersTableSkeleton />
          </div>
        </div>
      ) : data ? (
        <>
          {/* Summary Cards */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Key Metrics</h3>
            <SummaryCards
              totalUsers={data.summary.totalUsers}
              activeToday={data.summary.activeToday}
              signupToday={data.summary.signupToday}
              totalApiKeyClaims={data.summary.totalApiKeyClaims}
              cpuUsagePercent={data.summary.cpuUsagePercent}
              memoryUsagePercent={data.summary.memoryUsagePercent}
            />
          </div>

          {/* Charts and Recent Users */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <MetricsChart
              data={data.chartData}
              title="CPU & Memory Usage (24 Hours)"
              description="Real-time monitoring of system resources over the last 24 hours"
            />
            <RecentUsersTable
              users={data.recentUsers}
              title="Recent Signups"
              description={`Latest ${data.recentUsers.length} users who signed up`}
            />
          </div>

          {/* Last Updated Info */}
          <div className="text-xs text-muted-foreground text-center pt-4 border-t">
            Last updated:{" "}
            {new Date(data.lastUpdated).toLocaleString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: true,
            })}
          </div>
        </>
      ) : null}
    </div>
  );
}
