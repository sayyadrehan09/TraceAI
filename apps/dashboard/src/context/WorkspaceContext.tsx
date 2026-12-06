import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { io } from "socket.io-client";
import type { Environment, TimeRange } from "@traceai/shared";

export interface SystemNotification {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
}

interface WorkspaceContextValue {
  project: string;
  setProject: (project: string) => void;
  environment: Environment;
  setEnvironment: (env: Environment) => void;
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  socketConnected: boolean;
  notifications: SystemNotification[];
  clearNotifications: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

const WS_URL = import.meta.env.VITE_WS_URL || "http://localhost:4000";

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [project, setProject] = useState<string>("all-applications");
  const [environment, setEnvironment] = useState<Environment>("development");
  const [timeRange, setTimeRange] = useState<TimeRange>("1h");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [socketConnected, setSocketConnected] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);

  useEffect(() => {
    const socket = io(WS_URL, {
      transports: ["websocket", "polling"],
      reconnectionAttempts: 5,
      timeout: 5000,
    });

    socket.on("connect", () => {
      setSocketConnected(true);
    });

    socket.on("disconnect", () => {
      setSocketConnected(false);
    });

    socket.on("system:connected", (payload: { message: string; timestamp: string }) => {
      setNotifications((prev) => [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: "Real-time stream connected",
          detail: payload.message,
          timestamp: payload.timestamp,
        },
        ...prev.slice(0, 9),
      ]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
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
      clearNotifications: () => setNotifications([]),
    }),
    [project, environment, timeRange, searchQuery, socketConnected, notifications],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return ctx;
}

