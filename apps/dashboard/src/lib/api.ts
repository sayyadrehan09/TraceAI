import type { HealthCheckResponse } from "@traceai/shared";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export interface SystemInfoResponse {
  name: string;
  version: string;
  phase: number;
  capabilities: {
    auth: boolean;
    applications: boolean;
    otlpIngestion: boolean;
    anomalyDetection: boolean;
    aiInvestigation: boolean;
  };
  timestamp: string;
}

export async function fetchHealthStatus(): Promise<HealthCheckResponse> {
  const response = await fetch(`${API_BASE_URL}/api/health`);
  // /api/health returns 200 (ok) or 503 (degraded) with valid JSON diagnostics
  if (response.status !== 200 && response.status !== 503) {
    throw new Error(`Health endpoint returned unexpected status ${response.status}`);
  }
  return (await response.json()) as HealthCheckResponse;
}

export async function fetchSystemInfo(): Promise<SystemInfoResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/system/info`);
  if (!response.ok) {
    throw new Error(`System info endpoint failed with status ${response.status}`);
  }
  return (await response.json()) as SystemInfoResponse;
}

