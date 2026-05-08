import { config } from "../config.js";
import { formatChartTime } from "../date-utils.js";
import type {
  ChartDataPoint,
  InfrastructureMetrics,
  ServiceStatus,
} from "../types.js";

type NorthflankMetricPoint = {
  value: number;
  ts: string;
};

type NorthflankMetric = {
  values?: Array<{
    data?: NorthflankMetricPoint[];
  }>;
};

type NorthflankMetricsResponse = {
  data?: {
    cpu?: NorthflankMetric;
    memory?: NorthflankMetric;
  };
};

function hasNorthflankConfig(): boolean {
  return Boolean(
    config.northflank.token &&
      config.northflank.projectId &&
      config.northflank.serviceId
  );
}

function servicePath(path = ""): string {
  const project = encodeURIComponent(config.northflank.projectId ?? "");
  const service = encodeURIComponent(config.northflank.serviceId ?? "");

  if (config.northflank.teamId) {
    const team = encodeURIComponent(config.northflank.teamId);
    return `/teams/${team}/projects/${project}/services/${service}${path}`;
  }

  return `/projects/${project}/services/${service}${path}`;
}

async function northflankGet<T>(path: string): Promise<T> {
  const baseUrl = config.northflank.baseUrl.replace(/\/$/, "");
  const response = await fetch(`${baseUrl}${path}`, {
    headers: {
      Authorization: `Bearer ${config.northflank.token}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Northflank API returned ${response.status}`);
  }

  return response.json() as Promise<T>;
}

function flattenMetric(metric: NorthflankMetric | undefined): NorthflankMetricPoint[] {
  return (
    metric?.values?.flatMap((valueSet) =>
      (valueSet.data ?? []).filter(
        (point) =>
          typeof point.value === "number" &&
          typeof point.ts === "string" &&
          !Number.isNaN(new Date(point.ts).getTime())
      )
    ) ?? []
  );
}

function latestValue(points: NorthflankMetricPoint[]): number | null {
  const latest = [...points].sort(
    (a, b) => new Date(b.ts).getTime() - new Date(a.ts).getTime()
  )[0];

  return latest ? Math.round(latest.value) : null;
}

function bucketMetrics(
  cpuPoints: NorthflankMetricPoint[],
  memoryPoints: NorthflankMetricPoint[]
): ChartDataPoint[] {
  const buckets = new Map<string, { cpu: number[]; memory: number[] }>();

  function addPoint(kind: "cpu" | "memory", point: NorthflankMetricPoint) {
    const date = new Date(point.ts);
    date.setUTCMinutes(0, 0, 0);
    const key = date.toISOString();
    const bucket = buckets.get(key) ?? { cpu: [], memory: [] };
    bucket[kind].push(point.value);
    buckets.set(key, bucket);
  }

  cpuPoints.forEach((point) => addPoint("cpu", point));
  memoryPoints.forEach((point) => addPoint("memory", point));

  return [...buckets.entries()]
    .sort(([left], [right]) => new Date(left).getTime() - new Date(right).getTime())
    .slice(-24)
    .map(([timestamp, bucket]) => ({
      timestamp,
      time: formatChartTime(timestamp, config.reportingTimezone),
      cpu: average(bucket.cpu),
      memory: average(bucket.memory),
    }));
}

function average(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }

  return Math.round(
    values.reduce((total, current) => total + current, 0) / values.length
  );
}

function inferServiceStatus(servicePayload: unknown): ServiceStatus {
  const statusText = JSON.stringify(servicePayload).toLowerCase();

  if (
    ["failed", "failure", "error", "crashed", "crashloop", "stopped"].some(
      (status) => statusText.includes(status)
    )
  ) {
    return "down";
  }

  if (
    ["deploying", "building", "pending", "paused", "warning"].some((status) =>
      statusText.includes(status)
    )
  ) {
    return "warning";
  }

  if (
    ["running", "ready", "healthy", "success", "deployed"].some((status) =>
      statusText.includes(status)
    )
  ) {
    return "healthy";
  }

  return servicePayload ? "healthy" : "unknown";
}

export async function getInfrastructureMetrics(): Promise<InfrastructureMetrics> {
  if (!hasNorthflankConfig()) {
    return {
      cpuUsagePercent: null,
      memoryUsagePercent: null,
      serviceStatus: "unknown",
      chartData: [],
    };
  }

  const metricsUrl = new URLSearchParams({
    queryType: "range",
    duration: String(24 * 60 * 60),
  });
  metricsUrl.append("metricTypes", "cpu");
  metricsUrl.append("metricTypes", "memory");

  const [service, metrics] = await Promise.all([
    northflankGet<unknown>(servicePath()),
    northflankGet<NorthflankMetricsResponse>(
      servicePath(`/metrics?${metricsUrl.toString()}`)
    ),
  ]);

  const cpuPoints = flattenMetric(metrics.data?.cpu);
  const memoryPoints = flattenMetric(metrics.data?.memory);

  return {
    cpuUsagePercent: latestValue(cpuPoints),
    memoryUsagePercent: latestValue(memoryPoints),
    serviceStatus: inferServiceStatus(service),
    chartData: bucketMetrics(cpuPoints, memoryPoints),
  };
}
