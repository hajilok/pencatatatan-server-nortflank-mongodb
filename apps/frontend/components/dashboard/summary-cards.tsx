/**
 * Summary Cards Component
 *
 * Displays key metrics in a card grid layout
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DashboardSummary } from "@/types/dashboard";
import {
  Users,
  UserPlus,
  Key,
  Cpu,
  HardDrive,
  Activity,
} from "lucide-react";

interface SummaryCardsProps {
  summary: DashboardSummary;
  loading?: boolean;
}

/**
 * Get status color for service status badge
 */
function getStatusColor(status: DashboardSummary["serviceStatus"]): string {
  switch (status) {
    case "healthy":
      return "bg-green-100 text-green-800";
    case "warning":
      return "bg-yellow-100 text-yellow-800";
    case "down":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

/**
 * Get status label
 */
function getStatusLabel(status: DashboardSummary["serviceStatus"]): string {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

/**
 * Metric card component for reusability
 */
interface MetricCardComponentProps {
  title: string;
  value: string | number | null;
  unit?: string;
  icon: React.ReactNode;
  loading?: boolean;
}

function MetricCard({
  title,
  value,
  unit,
  icon,
  loading,
}: MetricCardComponentProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-gray-500">{icon}</div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-8 w-20 bg-gray-200 rounded animate-pulse" />
        ) : (
          <div className="text-2xl font-bold">
            {value === null ? "—" : value}
            {unit && <span className="text-sm font-normal ml-1">{unit}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function SummaryCards({ summary, loading }: SummaryCardsProps) {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Users */}
        <MetricCard
          title="Total Users"
          value={summary.totalUsers}
          icon={<Users className="h-4 w-4" />}
          loading={loading}
        />

        {/* Active Today */}
        <MetricCard
          title="Active Today"
          value={summary.activeToday}
          icon={<Activity className="h-4 w-4" />}
          loading={loading}
        />

        {/* Signup Today */}
        <MetricCard
          title="Signup Today"
          value={summary.signupToday}
          icon={<UserPlus className="h-4 w-4" />}
          loading={loading}
        />

        {/* API Key Claims */}
        <MetricCard
          title="API Keys Claimed"
          value={summary.totalApiKeyClaims ?? "—"}
          icon={<Key className="h-4 w-4" />}
          loading={loading}
        />
      </div>

      {/* Infrastructure Metrics */}
      <div className="grid gap-4 md:grid-cols-3 mt-4">
        {/* CPU Usage */}
        <MetricCard
          title="CPU Usage"
          value={summary.cpuUsagePercent ?? "—"}
          unit="%"
          icon={<Cpu className="h-4 w-4" />}
          loading={loading}
        />

        {/* Memory Usage */}
        <MetricCard
          title="Memory Usage"
          value={summary.memoryUsagePercent ?? "—"}
          unit="%"
          icon={<HardDrive className="h-4 w-4" />}
          loading={loading}
        />

        {/* Service Status */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Service Status</CardTitle>
            <Activity className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-8 w-24 bg-gray-200 rounded animate-pulse" />
            ) : (
              <Badge
                className={`${getStatusColor(summary.serviceStatus)} border-0`}
              >
                {getStatusLabel(summary.serviceStatus)}
              </Badge>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
