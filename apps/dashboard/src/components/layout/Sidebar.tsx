import {
  Activity,
  AlertTriangle,
  Boxes,
  FileText,
  GitBranch,
  LayoutDashboard,
  Radar,
  Settings,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", to: "/app", icon: LayoutDashboard, end: true },
  { label: "Applications", to: "/app/applications", icon: Boxes },
  { label: "Services", to: "/app/services", icon: GitBranch },
  { label: "Traces", to: "/app/traces", icon: Activity },
  { label: "Logs", to: "/app/logs", icon: FileText },
  { label: "Incidents", to: "/app/incidents", icon: AlertTriangle },
  { label: "Anomaly Detection", to: "/app/anomalies", icon: Radar },
  { label: "AI Investigation", to: "/app/investigations", icon: Sparkles },
  { label: "Settings", to: "/app/settings", icon: Settings },
];

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const navContent = (
    <div className="flex h-full flex-col bg-surface border-r border-borderSubtle w-64">
      <div className="flex h-14 items-center justify-between px-4 border-b border-borderSubtle">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-500/15 border border-sky-400/30 text-sky-400">
            <Activity className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-slate-100 group-hover:text-sky-300 transition-colors">
              TraceAI
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
              Observability
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden rounded-md p-1.5 text-slate-400 hover:bg-elevated hover:text-slate-100"
          aria-label="Close navigation"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sky-500/10 text-sky-300 border border-sky-500/20"
                    : "text-slate-400 hover:bg-elevated hover:text-slate-200 border border-transparent",
                ].join(" ")
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-borderSubtle p-3">
        <div className="rounded-md bg-elevated/60 border border-borderSubtle px-3 py-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">Phase 1 Foundation</span>
            <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
              v0.1.0
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Auth &amp; Ingestion arrive in Phases 2–3.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{navContent}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10">{navContent}</div>
        </div>
      )}
    </>
  );
}

