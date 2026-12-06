import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  Database,
  RefreshCw,
  Server,
  Wifi,
} from "lucide-react";
import { TIME_RANGE_LABELS } from "@traceai/shared";
import { useWorkspace } from "../context/WorkspaceContext";
import { fetchHealthStatus, fetchSystemInfo } from "../lib/api";

const ROADMAP_PHASES = [
  { phase: 1, title: "Monorepo, React Dashboard, Express API, PostgreSQL & Docker", status: "Active" },
  { phase: 2, title: "Authentication, Application Registration & API Key Management", status: "Next" },
  { phase: 3, title: "OTLP Telemetry Ingestion & OpenTelemetry Collector", status: "Planned" },
  { phase: 4, title: "@traceai/node-sdk & ShopX Demo App with Fault Injection", status: "Planned" },
  { phase: 5, title: "Overview Metrics, Trace Waterfall & Log Explorer", status: "Planned" },
  { phase: 6, title: "Python Anomaly Detection Engine & Incident Management", status: "Planned" },
  { phase: 7, title: "Gemini AI Root Cause Analysis & Historical Retrieval", status: "Planned" },
];

export function OverviewPage() {
  const { project, environment, timeRange, searchQuery, socketConnected } = useWorkspace();

  const healthQuery = useQuery({
    queryKey: ["system-health"],
    queryFn: fetchHealthStatus,
    refetchInterval: 15_000,
    retry: 1,
  });

  const systemInfoQuery = useQuery({
    queryKey: ["system-info"],
    queryFn: fetchSystemInfo,
    retry: 1,
  });

  const health = healthQuery.data;
  const dbStatus = health?.dependencies.database;
  const redisStatus = health?.dependencies.redis;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-white">Overview</h1>
          <p className="mt-1 text-xs text-slate-400">
            Live backend infrastructure health and workspace telemetry status for{" "}
            <span className="font-mono text-slate-200">{environment}</span> ({TIME_RANGE_LABELS[timeRange]}).
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            void healthQuery.refetch();
            void systemInfoQuery.refetch();
          }}
          className="inline-flex items-center gap-2 self-start rounded-md border border-borderSubtle bg-surface px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-borderStrong transition-colors"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${healthQuery.isFetching ? "animate-spin text-sky-400" : "text-slate-400"}`}
          />
          <span>Refresh Health</span>
        </button>
      </div>

      {/* Live Infrastructure Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Express API */}
        <div className="rounded-lg border border-borderSubtle bg-surface p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Express API</span>
            <Server className="h-4 w-4 text-sky-400" />
          </div>
          <div className="mt-3 flex items-center gap-2">
            {healthQuery.isError ? (
              <>
                <AlertCircle className="h-4 w-4 text-rose-400" />
                <span className="text-sm font-semibold text-rose-300">Unreachable</span>
              </>
            ) : healthQuery.isLoading ? (
              <span className="text-sm font-mono text-slate-400">Checking...</span>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span className="text-sm font-semibold text-slate-100">
                  {health?.status === "ok" ? "Operational" : "Degraded"}
                </span>
              </>
            )}
          </div>
          <p className="mt-2 font-mono text-[11px] text-slate-500">
            {health
              ? `v${health.version} • uptime ${health.uptimeSeconds}s`
              : "Waiting for /api/health"}
          </p>
        </div>

        {/* PostgreSQL */}
        <div className="rounded-lg border border-borderSubtle bg-surface p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>PostgreSQL (Prisma)</span>
            <Database className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                dbStatus?.status === "connected"
                  ? "bg-emerald-400"
                  : dbStatus?.status === "disconnected"
                    ? "bg-rose-400"
                    : "bg-slate-500"
              }`}
            />
            <span className="text-sm font-semibold capitalize text-slate-100">
              {dbStatus?.status ?? (healthQuery.isError ? "API offline" : "Checking...")}
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-slate-500 truncate" title={dbStatus?.message}>
            {dbStatus?.latencyMs !== null && dbStatus?.latencyMs !== undefined
              ? `Query latency: ${dbStatus.latencyMs} ms`
              : dbStatus?.message || "Start Postgres via docker compose up -d"}
          </p>
        </div>

        {/* Redis */}
        <div className="rounded-lg border border-borderSubtle bg-surface p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Redis Cache / Queue</span>
            <Activity className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                redisStatus?.status === "connected"
                  ? "bg-emerald-400"
                  : redisStatus?.status === "not_configured"
                    ? "bg-amber-400"
                    : "bg-rose-400"
              }`}
            />
            <span className="text-sm font-semibold capitalize text-slate-100">
              {redisStatus?.status.replace("_", " ") ?? "Checking..."}
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-slate-500 truncate" title={redisStatus?.message}>
            {redisStatus?.latencyMs !== null && redisStatus?.latencyMs !== undefined
              ? `PING latency: ${redisStatus.latencyMs} ms`
              : redisStatus?.message || "Used for BullMQ workers in Phase 3"}
          </p>
        </div>

        {/* Socket.IO */}
        <div className="rounded-lg border border-borderSubtle bg-surface p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Socket.IO Stream</span>
            <Wifi className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                socketConnected ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            <span className="text-sm font-semibold text-slate-100">
              {socketConnected ? "Connected" : "Disconnected"}
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-slate-500">
            Real-time incident &amp; anomaly channel
          </p>
        </div>
      </section>

      {/* Honest Zero-State Telemetry Summary */}
      <section className="rounded-lg border border-borderSubtle bg-surface p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-borderSubtle pb-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">Telemetry Summary</h2>
            <p className="mt-0.5 text-xs text-slate-400">
              No synthetic or hardcoded metrics are shown. Real figures populate once OTLP ingestion is enabled in Phase 3.
            </p>
          </div>
          <div className="font-mono text-[11px] text-slate-400">
            Scope: <span className="text-slate-200">{project}</span> •{" "}
            <span className="text-slate-200">{environment}</span> •{" "}
            <span className="text-slate-200">{timeRange}</span>
            {searchQuery ? ` • filter="${searchQuery}"` : ""}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Total Requests", value: "0", note: "Awaiting ingestion" },
            { label: "Error Rate", value: "--", note: "No spans recorded" },
            { label: "Avg Latency", value: "--", note: "No spans recorded" },
            { label: "P95 Latency", value: "--", note: "No spans recorded" },
            { label: "Active Incidents", value: "0", note: "Detector pending Phase 6" },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-md border border-borderSubtle bg-canvas/70 p-3.5"
            >
              <div className="text-xs text-slate-400">{metric.label}</div>
              <div className="mt-2 font-mono text-2xl font-semibold text-slate-200">
                {metric.value}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">{metric.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Build Progress Roadmap */}
      <section className="rounded-lg border border-borderSubtle bg-surface p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">
              Platform Build Roadmap
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Incremental engineering phases reported by{" "}
              <code className="font-mono text-slate-300">/api/v1/system/info</code>
              {systemInfoQuery.data ? ` (Current Phase: ${systemInfoQuery.data.phase})` : ""}.
            </p>
          </div>
          <Clock className="h-4 w-4 text-slate-500" />
        </div>

        <div className="mt-4 divide-y divide-borderSubtle">
          {ROADMAP_PHASES.map((item) => (
            <div key={item.phase} className="flex items-center justify-between py-2.5 text-xs">
              <div className="flex items-center gap-3">
                <span className="font-mono text-slate-500">P{item.phase}</span>
                <span className="text-slate-200">{item.title}</span>
              </div>
              <span
                className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                  item.status === "Active"
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                    : item.status === "Next"
                      ? "bg-sky-500/15 text-sky-300 border border-sky-500/30"
                      : "bg-elevated text-slate-400"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

