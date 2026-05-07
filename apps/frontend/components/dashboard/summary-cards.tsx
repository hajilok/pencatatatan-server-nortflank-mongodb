"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  TrendingUp,
  LogIn,
  Key,
  Cpu,
  BarChart3,
} from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    label: string;
    isPositive: boolean;
  };
  unit?: string;
}

export function MetricCard({
  title,
  value,
  icon,
  trend,
  unit = "",
}: MetricCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="h-8 w-8 text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {value}
          {unit && <span className="text-lg ml-1">{unit}</span>}
        </div>
        {trend && (
          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
            <span
              className={trend.isPositive ? "text-green-600" : "text-red-600"}
            >
              {trend.isPositive ? "+" : "-"}
              {trend.value}%
            </span>
            <span>{trend.label}</span>
          </p>
        )}
      </CardContent>
    </Card>
  );
}

interface SummaryCardsProps {
  totalUsers: number;
  activeToday: number;
  signupToday: number;
  totalApiKeyClaims: number | null;
  cpuUsagePercent: number | null;
  memoryUsagePercent: number | null;
}

export function SummaryCards({
  totalUsers,
  activeToday,
  signupToday,
  totalApiKeyClaims,
  cpuUsagePercent,
  memoryUsagePercent,
}: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      <MetricCard
        title="Total Users"
        value={totalUsers.toLocaleString()}
        icon={<Users className="w-full h-full" />}
        trend={{ value: 12, label: "this month", isPositive: true }}
      />

      <MetricCard
        title="Active Today"
        value={activeToday}
        icon={<TrendingUp className="w-full h-full" />}
        trend={{ value: 8, label: "vs yesterday", isPositive: true }}
      />

      <MetricCard
        title="Signup Today"
        value={signupToday}
        icon={<LogIn className="w-full h-full" />}
        trend={{ value: 3, label: "vs yesterday", isPositive: true }}
      />

      <MetricCard
        title="API Key Claims"
        value={totalApiKeyClaims ?? "N/A"}
        icon={<Key className="w-full h-full" />}
      />

      <MetricCard
        title="CPU Usage"
        value={cpuUsagePercent ?? "N/A"}
        unit="%"
        icon={<Cpu className="w-full h-full" />}
      />

      <MetricCard
        title="Memory Usage"
        value={memoryUsagePercent ?? "N/A"}
        unit="%"
        icon={<BarChart3 className="w-full h-full" />}
      />
    </div>
  );
}
