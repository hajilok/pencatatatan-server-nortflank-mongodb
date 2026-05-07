"use client";

import { useState, useEffect, useCallback } from "react";
import { fetchDashboardData } from "@/lib/mock-dashboard";
import { DashboardData } from "@/types/dashboard";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { MetricsChart } from "@/components/dashboard/metrics-chart";
import { RecentUsersTable } from "@/components/dashboard/recent-users-table";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { ErrorState } from "@/components/dashboard/empty-error-state";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const dashboardData = await fetchDashboardData();
      setData(dashboardData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <ErrorState
            title="Failed to Load Dashboard"
            description={error}
            onRetry={loadData}
          />
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <DashboardSkeleton />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <ErrorState
            title="No Data Available"
            description="Unable to load dashboard data. Please refresh the page."
            onRetry={loadData}
          />
        </div>
      </div>
    );
  }

  const lastUpdatedTime = new Date(data.lastUpdated).toLocaleString();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Monitoring Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Real-time monitoring of Nortflank infrastructure and application metrics
          </p>
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-gray-500">
              Last updated: {lastUpdatedTime}
            </p>
            <Button
              onClick={loadData}
              variant="outline"
              size="sm"
            >
              Refresh
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8">
          <SummaryCards summary={data.summary} />
        </div>

        {/* Charts and Table */}
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <MetricsChart data={data.chartData} />
          </div>
          <div>
            <RecentUsersTable users={data.recentUsers} />
          </div>
        </div>
      </div>
    </div>
  );
}
