"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartDataPoint } from "@/types/dashboard";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Line,
} from "recharts";

interface MetricsChartProps {
  data: ChartDataPoint[];
  title?: string;
  description?: string;
}

export function MetricsChart({
  data,
  title = "CPU & Memory Usage (24 Hours)",
  description = "Real-time monitoring of system resources",
}: MetricsChartProps) {
  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-4">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="timestamp"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              label={{ value: "Percentage (%)", angle: -90, position: "insideLeft" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                border: "none",
                borderRadius: "8px",
                padding: "12px",
              }}
              formatter={(value) => {
                if (typeof value === "number") {
                  return [`${value.toFixed(1)}%`, ""];
                }
                return value;
              }}
              labelStyle={{ color: "#fff" }}
              cursor={{ strokeDasharray: "3 3" }}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => {
                if (value === "cpu") return "CPU Usage";
                if (value === "memory") return "Memory Usage";
                return value;
              }}
            />
            <Line
              type="monotone"
              dataKey="cpu"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
              name="CPU"
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="memory"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              name="Memory"
              isAnimationActive={true}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
