/**
 * Metrics Chart Component
 *
 * Displays CPU and Memory usage over 24 hours using Recharts
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartDataPoint } from "@/types/dashboard";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface MetricsChartProps {
  data: ChartDataPoint[];
  loading?: boolean;
}

export function MetricsChart({ data, loading }: MetricsChartProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>24-Hour Resource Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 bg-gray-100 rounded animate-pulse" />
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>24-Hour Resource Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 flex items-center justify-center text-gray-500">
            No data available
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>24-Hour Resource Usage</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="time"
              stroke="#888888"
              style={{ fontSize: "12px" }}
            />
            <YAxis
              stroke="#888888"
              style={{ fontSize: "12px" }}
              domain={[0, 100]}
              label={{ value: "Usage %", angle: -90, position: "insideLeft" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #ccc",
                borderRadius: "8px",
              }}
              formatter={(value) => [`${value}%`, ""]}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="cpu"
              stroke="#3b82f6"
              name="CPU"
              dot={false}
              strokeWidth={2}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="memory"
              stroke="#ef4444"
              name="Memory"
              dot={false}
              strokeWidth={2}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
