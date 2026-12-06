import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useWorkspace } from "../context/WorkspaceContext";

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
  targetPhase: number;
  icon: LucideIcon;
  plannedEndpoints: string[];
}

export function ModulePlaceholderPage({
  title,
  description,
  targetPhase,
  icon: Icon,
  plannedEndpoints,
}: ModulePlaceholderPageProps) {
  const { environment, timeRange, searchQuery } = useWorkspace();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-white">{title}</h1>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>
        <span className="self-start rounded-md border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-300">
          Scheduled: Phase {targetPhase}
        </span>
      </div>

      <div className="rounded-lg border border-borderSubtle bg-surface p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-borderStrong bg-elevated text-sky-400">
          <Icon className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-slate-100">
          No {title.toLowerCase()} data ingested yet
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-xs text-slate-400 leading-relaxed">
          TraceAI strictly displays live backend data rather than simulated placeholders. Active workspace
          scope is <span className="font-mono text-slate-200">{environment}</span> ({timeRange})
          {searchQuery ? ` with query "${searchQuery}"` : ""}.
        </p>

        <div className="mx-auto mt-6 max-w-md rounded-md border border-borderSubtle bg-canvas p-4 text-left">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
            Planned Backend Endpoints
          </div>
          <ul className="mt-2 space-y-1 font-mono text-xs text-slate-300">
            {plannedEndpoints.map((endpoint) => (
              <li key={endpoint}>• {endpoint}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <Link
            to="/app"
            className="inline-flex items-center rounded-md border border-borderStrong bg-elevated px-4 py-2 text-xs font-medium text-slate-200 hover:border-sky-500/50 transition-colors"
          >
            Return to Live Overview
          </Link>
        </div>
      </div>
    </div>
  );
}

