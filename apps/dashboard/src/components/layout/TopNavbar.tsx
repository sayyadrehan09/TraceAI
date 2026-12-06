import { useState } from "react";
import { Bell, ChevronDown, Menu, Search, User } from "lucide-react";
import { ENVIRONMENTS, TIME_RANGES, TIME_RANGE_LABELS } from "@traceai/shared";
import { useWorkspace } from "../../context/WorkspaceContext";
import { Link } from "react-router-dom";

interface TopNavbarProps {
  onOpenMobileMenu: () => void;
}

export function TopNavbar({ onOpenMobileMenu }: TopNavbarProps) {
  const {
    project,
    setProject,
    environment,
    setEnvironment,
    timeRange,
    setTimeRange,
    searchQuery,
    setSearchQuery,
    socketConnected,
    notifications,
    clearNotifications,
  } = useWorkspace();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-borderSubtle bg-surface/95 px-4 backdrop-blur-sm">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden rounded-md p-1.5 text-slate-400 hover:bg-elevated hover:text-slate-100"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Project Selector */}
        <div className="relative">
          <select
            aria-label="Select project"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            className="appearance-none rounded-md border border-borderSubtle bg-elevated pl-3 pr-8 py-1.5 text-xs font-medium text-slate-200 focus:border-sky-500 focus:outline-none"
          >
            <option value="all-applications">All Applications (0 registered)</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        </div>

        {/* Environment Selector */}
        <div className="relative hidden sm:block">
          <select
            aria-label="Select environment"
            value={environment}
            onChange={(e) => setEnvironment(e.target.value as (typeof ENVIRONMENTS)[number])}
            className="appearance-none rounded-md border border-borderSubtle bg-elevated pl-3 pr-8 py-1.5 text-xs font-medium text-slate-200 capitalize focus:border-sky-500 focus:outline-none"
          >
            {ENVIRONMENTS.map((envItem) => (
              <option key={envItem} value={envItem}>
                {envItem}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      {/* Global Search */}
      <div className="hidden md:flex flex-1 max-w-md items-center">
        <div className="relative w-full">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search traces, logs, services, incidents..."
            className="w-full rounded-md border border-borderSubtle bg-canvas pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Time Range Selector */}
        <div className="relative">
          <select
            aria-label="Select time range"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as (typeof TIME_RANGES)[number])}
            className="appearance-none rounded-md border border-borderSubtle bg-elevated pl-3 pr-7 py-1.5 text-xs font-mono text-slate-200 focus:border-sky-500 focus:outline-none"
          >
            {TIME_RANGES.map((range) => (
              <option key={range} value={range} title={TIME_RANGE_LABELS[range]}>
                {range}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        </div>

        {/* Socket Status Indicator */}
        <div
          className="hidden sm:flex items-center gap-1.5 rounded-md border border-borderSubtle bg-canvas px-2.5 py-1.5 text-[11px] font-mono"
          title={socketConnected ? "Socket.IO stream connected" : "Socket.IO stream disconnected"}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              socketConnected ? "bg-emerald-400" : "bg-amber-400"
            }`}
          />
          <span className="text-slate-400">{socketConnected ? "LIVE" : "OFFLINE"}</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotificationsOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            className="relative rounded-md border border-borderSubtle bg-elevated p-1.5 text-slate-300 hover:border-borderStrong hover:text-white"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {notifications.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-sky-500 text-[10px] font-bold text-slate-950">
                {notifications.length}
              </span>
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-lg border border-borderSubtle bg-surface p-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-borderSubtle pb-2">
                <span className="text-xs font-semibold text-slate-200">Notifications</span>
                {notifications.length > 0 && (
                  <button
                    type="button"
                    onClick={clearNotifications}
                    className="text-[11px] text-sky-400 hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <div className="mt-2 max-h-60 space-y-2 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-500">
                    No live alerts or incidents yet.
                  </p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className="rounded-md border border-borderSubtle bg-canvas p-2 text-xs"
                    >
                      <div className="font-medium text-slate-200">{n.title}</div>
                      <div className="mt-0.5 text-slate-400">{n.detail}</div>
                      <div className="mt-1 font-mono text-[10px] text-slate-500">
                        {new Date(n.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2 rounded-md border border-borderSubtle bg-elevated px-2.5 py-1.5 text-xs text-slate-200 hover:border-borderStrong"
          >
            <User className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden sm:inline">Developer</span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-lg border border-borderSubtle bg-surface p-2 shadow-xl">
              <div className="border-b border-borderSubtle px-2 py-2">
                <p className="text-xs font-semibold text-slate-200">Local Workspace</p>
                <p className="text-[11px] text-slate-500">Auth activates in Phase 2</p>
              </div>
              <div className="mt-1 space-y-1">
                <Link
                  to="/app/settings"
                  onClick={() => setProfileOpen(false)}
                  className="block rounded px-2 py-1.5 text-xs text-slate-300 hover:bg-elevated"
                >
                  Workspace Settings
                </Link>
                <Link
                  to="/login"
                  onClick={() => setProfileOpen(false)}
                  className="block rounded px-2 py-1.5 text-xs text-slate-300 hover:bg-elevated"
                >
                  Login / Account
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

