import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Activity,
  AlertTriangle,
  Boxes,
  FileText,
  GitBranch,
  Radar,
  Settings,
  Sparkles,
} from "lucide-react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { WorkspaceProvider } from "./context/WorkspaceContext";
import { AuthPlaceholderPage } from "./pages/AuthPlaceholderPage";
import { LandingPage } from "./pages/LandingPage";
import { ModulePlaceholderPage } from "./pages/ModulePlaceholderPage";
import { OverviewPage } from "./pages/OverviewPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10_000,
      refetchOnWindowFocus: false,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WorkspaceProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<AuthPlaceholderPage mode="login" />} />
            <Route path="/signup" element={<AuthPlaceholderPage mode="signup" />} />

            <Route path="/app" element={<AppShell />}>
              <Route index element={<OverviewPage />} />
              <Route
                path="applications"
                element={
                  <ModulePlaceholderPage
                    title="Applications"
                    description="Register monitored services, manage project-scoped API keys, and track connection health."
                    targetPhase={2}
                    icon={Boxes}
                    plannedEndpoints={[
                      "POST /api/applications",
                      "GET /api/applications",
                      "POST /api/applications/:id/keys",
                    ]}
                  />
                }
              />
              <Route
                path="services"
                element={
                  <ModulePlaceholderPage
                    title="Services"
                    description="Inspect per-service throughput, error rates, and latency distributions."
                    targetPhase={5}
                    icon={GitBranch}
                    plannedEndpoints={["GET /api/metrics/overview", "GET /api/traces"]}
                  />
                }
              />
              <Route
                path="traces"
                element={
                  <ModulePlaceholderPage
                    title="Traces"
                    description="Search distributed traces, inspect parent-child span waterfalls, and locate slow queries."
                    targetPhase={5}
                    icon={Activity}
                    plannedEndpoints={["POST /v1/traces", "GET /api/traces", "GET /api/traces/:traceId"]}
                  />
                }
              />
              <Route
                path="logs"
                element={
                  <ModulePlaceholderPage
                    title="Logs"
                    description="Filter structured OTLP logs by severity, service, and correlated trace ID."
                    targetPhase={5}
                    icon={FileText}
                    plannedEndpoints={["POST /v1/logs", "GET /api/logs"]}
                  />
                }
              />
              <Route
                path="incidents"
                element={
                  <ModulePlaceholderPage
                    title="Incidents"
                    description="Track severity, assign responders, inspect timelines, and link supporting traces."
                    targetPhase={6}
                    icon={AlertTriangle}
                    plannedEndpoints={["GET /api/incidents", "GET /api/incidents/:id"]}
                  />
                }
              />
              <Route
                path="anomalies"
                element={
                  <ModulePlaceholderPage
                    title="Anomaly Detection"
                    description="Review statistical Z-score and Isolation Forest anomalies across latency, errors, and traffic."
                    targetPhase={6}
                    icon={Radar}
                    plannedEndpoints={["POST /v1/metrics", "GET /api/anomalies"]}
                  />
                }
              />
              <Route
                path="investigations"
                element={
                  <ModulePlaceholderPage
                    title="AI Investigation Center"
                    description="Run evidence-backed Gemini root cause analysis grounded in captured spans, logs, and anomalies."
                    targetPhase={7}
                    icon={Sparkles}
                    plannedEndpoints={["POST /api/incidents/:id/investigate"]}
                  />
                }
              />
              <Route
                path="settings"
                element={
                  <ModulePlaceholderPage
                    title="Settings"
                    description="Configure user profile, data retention policies, and SDK integration settings."
                    targetPhase={2}
                    icon={Settings}
                    plannedEndpoints={["GET /api/auth/me", "PATCH /api/settings"]}
                  />
                }
              />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </WorkspaceProvider>
    </QueryClientProvider>
  );
}

