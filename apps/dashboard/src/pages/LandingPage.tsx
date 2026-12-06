import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Cpu,
  Database,
  GitBranch,
  Radar,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Link } from "react-router-dom";

const FEATURES = [
  {
    icon: Activity,
    title: "Distributed OpenTelemetry Tracing",
    description:
      "Inspect end-to-end HTTP, service, and database spans with interactive waterfall timelines and slow-operation highlighting.",
  },
  {
    icon: Radar,
    title: "Statistical & ML Anomaly Detection",
    description:
      "Combine Z-score baselines, moving averages, and Scikit-learn Isolation Forest models to surface real regressions without alert fatigue.",
  },
  {
    icon: Sparkles,
    title: "Evidence-Based AI Investigation",
    description:
      "Gemini-powered root cause analysis strictly grounded in captured traces, logs, and anomalies—separating observed facts from hypotheses.",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Secret SDK Integration",
    description:
      "Drop-in @traceai/node-sdk with project-scoped API keys, OTLP streaming, sampling, and automatic redaction of sensitive fields.",
  },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Instrument with @traceai/node-sdk",
    detail:
      "Initialize OpenTelemetry auto-instrumentation in your Node.js/Express services in three lines of code.",
  },
  {
    step: "02",
    title: "Stream OTLP Telemetry",
    detail:
      "Traces, metrics, and correlated logs flow into TraceAI via OTLP/HTTP with project-scoped key verification.",
  },
  {
    step: "03",
    title: "Detect & Investigate Incidents",
    detail:
      "Python anomaly detectors flag latency or error spikes, and Gemini synthesizes an evidence-backed root cause report.",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-canvas text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-borderSubtle bg-canvas/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-500/15 border border-sky-400/30 text-sky-400">
              <Activity className="h-4 w-4" />
            </div>
            <span className="text-base font-semibold tracking-tight">TraceAI</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <a href="#features" className="hover:text-slate-100 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-slate-100 transition-colors">
              How It Works
            </a>
            <a href="#architecture" className="hover:text-slate-100 transition-colors">
              Architecture
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="rounded-md border border-borderStrong bg-elevated px-3.5 py-1.5 text-sm font-medium text-slate-100 hover:border-sky-500/60 transition-colors"
            >
              Create account
            </Link>
            <Link
              to="/app"
              className="inline-flex items-center gap-1.5 rounded-md bg-sky-500 px-3.5 py-1.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
            >
              <span>Open Console</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-mono text-sky-300">
            <span>OpenTelemetry-Native Observability</span>
            <span className="text-slate-500">•</span>
            <span>Evidence-Based AI RCA</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl leading-tight">
            Understand why production slowed down—backed by traces, not guesses.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed">
            TraceAI unifies OpenTelemetry distributed tracing, structured logs, statistical anomaly
            detection, and Gemini-powered root cause analysis so backend teams isolate failing
            services and slow queries in minutes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/app"
              className="inline-flex items-center gap-2 rounded-md bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
            >
              <span>Launch Observability Console</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-md border border-borderStrong bg-surface px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 transition-colors"
            >
              Create Account
            </Link>
          </div>
        </motion.div>

        {/* SDK Quick Preview */}
        <div className="mt-12 rounded-lg border border-borderSubtle bg-surface p-5">
          <div className="flex items-center justify-between border-b border-borderSubtle pb-3">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-sky-400" />
              <span>@traceai/node-sdk — Target Integration (Phase 4)</span>
            </div>
            <span className="rounded bg-elevated px-2 py-0.5 font-mono text-[11px] text-slate-400">
              TypeScript / OTLP
            </span>
          </div>
          <pre className="mt-4 overflow-x-auto font-mono text-xs sm:text-sm text-slate-300 leading-relaxed">
{`import { TraceAI } from "@traceai/node-sdk";

TraceAI.init({
  apiKey: process.env.TRACEAI_API_KEY,
  serviceName: "shopx-orders-api",
  environment: "production",
  endpoint: process.env.TRACEAI_ENDPOINT,
});`}
          </pre>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-borderSubtle bg-surface/40 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Built for backend engineers debugging real systems
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Every signal—traces, logs, metrics, and anomaly baselines—feeds a single investigative timeline.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-lg border border-borderSubtle bg-surface p-5 hover:border-borderStrong transition-colors"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-sky-500/20 bg-sky-500/10 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-100">{feature.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-t border-borderSubtle py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-white">How TraceAI works</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PIPELINE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-borderSubtle bg-surface p-5"
              >
                <span className="font-mono text-xs font-semibold text-sky-400">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-base font-semibold text-slate-100">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Overview */}
      <section id="architecture" className="border-t border-borderSubtle bg-surface/40 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Modular Observability Architecture
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Designed cleanly across Node.js, PostgreSQL + pgvector, Redis, OpenTelemetry Collector, and Python ML.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-borderSubtle bg-surface p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <GitBranch className="h-4 w-4 text-sky-400" />
                <span>OTLP Ingestion &amp; Express API</span>
              </div>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                Validates project-scoped API keys, redacts sensitive payloads, and streams real-time events via Socket.IO.
              </p>
            </div>
            <div className="rounded-lg border border-borderSubtle bg-surface p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Database className="h-4 w-4 text-indigo-400" />
                <span>PostgreSQL + Redis + BullMQ</span>
              </div>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                Stores relational apps, traces, spans, logs, and pgvector embeddings with Redis-backed job queues.
              </p>
            </div>
            <div className="rounded-lg border border-borderSubtle bg-surface p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Cpu className="h-4 w-4 text-emerald-400" />
                <span>Python Anomaly &amp; Gemini RCA</span>
              </div>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                Computes statistical baselines, runs Isolation Forest, and generates schema-validated Gemini root cause reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-borderSubtle py-8 text-center text-xs text-slate-500">
        TraceAI — Built incrementally from Phase 1 to full evidence-based observability.
      </footer>
    </div>
  );
}

